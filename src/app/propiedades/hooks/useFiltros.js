import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export const useFiltros = () => {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    sortBy: "",
    tipo: "",
    habitaciones: [],
    banos: [],
    enVenta: [],
    superficieMin: "",
    superficieMax: "",
    ubicacion: "",
    precioMin: "", // Nuevo campo para precio mínimo
    precioMax: "", // Nuevo campo para precio máximo
  });

  useEffect(() => {
    const initialFilters = {
      sortBy: searchParams.get("sortBy") || "",
      tipo: searchParams.get("tipo") || "",
      habitaciones: searchParams.get("habitaciones")?.split(",") || [],
      banos: searchParams.get("banos")?.split(",") || [],
      enVenta: searchParams.get("enVenta")?.split(",") || [],
      superficieMin: searchParams.get("superficieMin") || "",
      superficieMax: searchParams.get("superficieMax") || "",
      ubicacion: searchParams.get("ubicacion") || "",
      precioMin: searchParams.get("precioMin") || "", // Cargar desde URL
      precioMax: searchParams.get("precioMax") || "", // Cargar desde URL
    };
    setFilters(initialFilters);
  }, [searchParams]);

  const handleTipoChange = (e) => {
    setFilters((prev) => ({ ...prev, tipo: e.target.value }));
  };

  const handleHabitacionesChange = (habitaciones) => {
    setFilters((prev) => ({ ...prev, habitaciones }));
  };

  const handleBanosChange = (banos) => {
    setFilters((prev) => ({ ...prev, banos }));
  };

  const handleEnVentaChange = (enVenta) => {
    setFilters((prev) => ({ ...prev, enVenta }));
  };

  const handleUbicacionChange = (e) => {
    setFilters((prev) => ({ ...prev, ubicacion: e.target.value }));
  };

  const handleSuperficieMinChange = (e) => {
    setFilters((prev) => ({ ...prev, superficieMin: e.target.value }));
  };

  const handleSuperficieMaxChange = (e) => {
    setFilters((prev) => ({ ...prev, superficieMax: e.target.value }));
  };

  const handlePrecioMinChange = (e) => {
    const value = e.target.value;
    if (value < 0) return; // Evitar valores negativos
    setFilters((prev) => ({ ...prev, precioMin: value }));
  };

  const handlePrecioMaxChange = (e) => {
    const value = e.target.value;
    if (value < 0) return; // Evitar valores negativos
    setFilters((prev) => ({ ...prev, precioMax: value }));
  };

  const clearFilters = () => {
    setFilters({
      sortBy: "",
      tipo: "",
      habitaciones: [],
      banos: [],
      enVenta: [],
      superficieMin: "",
      superficieMax: "",
      ubicacion: "",
      precioMin: "",
      precioMax: "",
    });
  };

  return {
    filters,
    setFilters,
    handleTipoChange,
    handleHabitacionesChange,
    handleBanosChange,
    handleEnVentaChange,
    handleUbicacionChange,
    handleSuperficieMinChange,
    handleSuperficieMaxChange,
    handlePrecioMinChange, // Nueva función
    handlePrecioMaxChange, // Nueva función
    clearFilters,
  };
};