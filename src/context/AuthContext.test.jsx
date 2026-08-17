import { describe, test, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";

// JWT falso: solo importa que el payload traiga `exp` (en segundos)
const tokenConExp = (expEnSegundos) =>
  ["header", btoa(JSON.stringify({ exp: expEnSegundos })), "firma"].join(".");

const AHORA = () => Math.floor(Date.now() / 1000);

function Consumidor() {
  const { token, user, isLoading } = useAuth();
  if (isLoading) return <p>cargando</p>;
  return <p>sesión: {token ? `activa (${user?.nombre})` : "ninguna"}</p>;
}

const montar = () =>
  render(
    <AuthProvider>
      <Consumidor />
    </AuthProvider>
  );

describe("expiración del token en AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("descarta y limpia un token ya expirado", async () => {
    localStorage.setItem("token", tokenConExp(AHORA() - 60));
    localStorage.setItem("user", JSON.stringify({ nombre: "Ivan" }));

    montar();

    expect(await screen.findByText("sesión: ninguna")).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });

  test("conserva un token vigente", async () => {
    localStorage.setItem("token", tokenConExp(AHORA() + 3600));
    localStorage.setItem("user", JSON.stringify({ nombre: "Ivan" }));

    montar();

    expect(await screen.findByText("sesión: activa (Ivan)")).toBeInTheDocument();
    expect(localStorage.getItem("token")).not.toBeNull();
  });

  test("cierra la sesión sola cuando el token vence estando abierta", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    localStorage.setItem("token", tokenConExp(AHORA() + 2));
    localStorage.setItem("user", JSON.stringify({ nombre: "Ivan" }));

    montar();
    expect(await screen.findByText("sesión: activa (Ivan)")).toBeInTheDocument();

    // El provider programa un logout para el momento exacto del vencimiento
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500);
    });

    await waitFor(() => expect(screen.getByText("sesión: ninguna")).toBeInTheDocument());
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("un token corrupto no rompe: limpia y sigue sin sesión", async () => {
    localStorage.setItem("token", "esto-no-es-un-jwt");
    localStorage.setItem("user", "{no es json");

    montar();

    expect(await screen.findByText("sesión: ninguna")).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
  });
});
