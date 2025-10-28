import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { fetchPropiedades } from "../services/adminService";
import Swal from "sweetalert2";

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
      setStats({
        totalPropiedades: 0,
        casas: 0,
        departamentos: 0,
        terrenos: 0,
        enVenta: 0,
        enAlquiler: 0,
        destacadas: 0,
      }); // Limpiar stats si no hay token
      router.push("/");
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
  // Contar por tipoOperacion: 'venta', 'alquiler', 'fondo_comercio'
  // Contar propiedades que estén a la venta: ya sea porque tienen tipoOperacion === 'venta'
  // o por compatibilidad legacy porque tienen enVenta === true
  const enVenta = data.filter((prop) => (prop.tipoOperacion && String(prop.tipoOperacion).toLowerCase() === "venta") || prop.enVenta === true).length;
  const enAlquiler = data.filter((prop) => (prop.tipoOperacion && String(prop.tipoOperacion).toLowerCase() === "alquiler") || prop.enVenta === false).length;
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
          await Swal.fire({
            title: "Sesión Expirada",
            text: "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.",
            icon: "warning",
            confirmButtonColor: "#4f46e5",
            confirmButtonText: "OK",
          });
          logout();
          router.push("/admin/login");
        } else {
          Swal.fire({
            title: "Error",
            text: err.message || "Error al cargar las estadísticas",
            icon: "error",
            confirmButtonColor: "#4f46e5",
            confirmButtonText: "OK",
          });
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
  const handleLogout = async () => {
    await Swal.fire({
      title: "Cerrando Sesión",
      text: "Has cerrado sesión exitosamente.",
      icon: "success",
      confirmButtonColor: "#4f46e5",
      confirmButtonText: "OK",
    });
    logout();
    router.push("/");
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