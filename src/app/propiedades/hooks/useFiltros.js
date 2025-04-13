import { useState } from "react";

export function useFiltros() {
  const [filters, setFilters] = useState({
    sortBy: "",
    tipo: [],
    habitaciones: [],
    banos: [],
    enVenta: [],
    superficieMin: "",
    superficieMax: "",
    ubicacion: "",
  });

  const handleTipoChange = (tipo) => {
    setFilters((prev) => ({
      ...prev,
      tipo: prev.tipo.includes(tipo)
        ? prev.tipo.filter((t) => t !== tipo)
        : [...prev.tipo, tipo],
    }));
  };

  const handleHabitacionesChange = (habitaciones) => {
    setFilters((prev) => ({
      ...prev,
      habitaciones: prev.habitaciones.includes(habitaciones)
        ? prev.habitaciones.filter((h) => h !== habitaciones)
        : [...prev.habitaciones, habitaciones],
    }));
  };

  const handleBanosChange = (banos) => {
    setFilters((prev) => ({
      ...prev,
      banos: prev.banos.includes(banos)
        ? prev.banos.filter((b) => b !== banos)
        : [...prev.banos, banos],
    }));
  };

  const handleEnVentaChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      enVenta: prev.enVenta.includes(value)
        ? prev.enVenta.filter((v) => v !== value)
        : [...prev.enVenta, value],
    }));
  };

  const handleUbicacionChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      ubicacion: e.target.value,
    }));
  };

  const handleSuperficieMinChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      superficieMin: e.target.value,
    }));
  };

  const handleSuperficieMaxChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      superficieMax: e.target.value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      sortBy: "",
      tipo: [],
      habitaciones: [],
      banos: [],
      enVenta: [],
      superficieMin: "",
      superficieMax: "",
      ubicacion: "",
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
    clearFilters,
  };
}