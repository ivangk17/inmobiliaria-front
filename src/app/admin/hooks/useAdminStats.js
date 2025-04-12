import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { fetchPropiedades } from "../services/adminService";

export const useAdminStats = () => {
  const { token, logout, isLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalPropiedades: 0,
    casas: 0,
    departamentos: 0,
    terrenos: 0,
    enVenta: 0,
    enAlquiler: 0,
    destacadas: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Proteger la ruta
  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/"); // Redirigir al inicio si no hay token
    }
  }, [token, router, isLoading]);

  // Cargar las propiedades y calcular estadísticas
  useEffect(() => {
    const loadPropiedades = async () => {
      try {
        const data = await fetchPropiedades(token);

        // Calcular estadísticas
        const totalPropiedades = data.length;
        const casas = data.filter((prop) => prop.tipo === "Casa").length;
        const departamentos = data.filter((prop) => prop.tipo === "Departamento").length;
        const terrenos = data.filter((prop) => prop.tipo === "Terreno").length;
        const enVenta = data.filter((prop) => prop.enVenta).length;
        const enAlquiler = data.filter((prop) => !prop.enVenta).length;
        const destacadas = data.filter((prop) => prop.destacada).length;

        setStats({
          totalPropiedades,
          casas,
          departamentos,
          terrenos,
          enVenta,
          enAlquiler,
          destacadas,
        });
      } catch (err) {
        setError(err.message);
        if (err.message.includes("Sesión expirada")) {
          logout();
          router.push("/admin/login");
        }
      } finally {
        setLoading(false);
      }
    };

    if (isLoading) return;
    if (token) {
      loadPropiedades();
    } else {
      setLoading(false);
    }
  }, [token, router, logout, isLoading]);

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    logout();
    router.push("/"); // Redirigir al inicio después de cerrar sesión
  };

  return {
    stats,
    loading,
    error,
    token,
    isLoading,
    handleLogout,
  };
};