"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Payload del JWT, o null si el token no tiene forma de JWT legible
function getTokenPayload(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

// Devuelve el timestamp de expiración (en ms) del JWT, o null si no se puede leer
function getTokenExpiration(token) {
  const payload = getTokenPayload(token);
  return typeof payload?.exp === "number" ? payload.exp * 1000 : null;
}

function isTokenExpired(token) {
  const exp = getTokenExpiration(token);
  return exp !== null && exp <= Date.now();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      // Un token que no es un JWT legible no se acepta, y el user se parsea
      // ANTES de tocar el estado: si no, un user corrupto dejaba la sesión
      // activa en memoria aunque se limpiara localStorage.
      const tokenUsable =
        storedToken && getTokenPayload(storedToken) !== null && !isTokenExpired(storedToken);

      if (tokenUsable && storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    setIsLoading(false);
  }, []);

  // Cerrar sesión automáticamente cuando el token expira
  useEffect(() => {
    if (!token) return;
    const exp = getTokenExpiration(token);
    if (exp === null) return;
    const timeout = setTimeout(() => logout(), Math.max(exp - Date.now(), 0));
    return () => clearTimeout(timeout);
  }, [token]);

  const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API

  const login = async (email, password) => {
    try {
      const res = await fetch(`${BACKEND_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Error al iniciar sesión");
      }

      const data = await res.json();
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user)); // Persistir el user
    } catch (err) {
      throw new Error(err.message);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}