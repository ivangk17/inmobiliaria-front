import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";

// Valores iniciales por defecto
const initialFilters = {
  ubicacion: "",
  tipo: "", // Cambiado de [] a ""
  habitaciones: [],
  banos: [],
  enVenta: [],
  superficieMin: "",
  superficieMax: "",
  sortBy: "",
};

export const useFiltros = () => {
  const searchParams = useSearchParams();

  // Inicializar los filtros desde los parámetros de la URL
  const getInitialFilters = () => {
    return {
      ubicacion: searchParams.get("ubicacion") || "",
      tipo: searchParams.get("tipo") || "", // Cambiado de split(",") a string
      habitaciones: searchParams.get("habitaciones") ? searchParams.get("habitaciones").split(",") : [],
      banos: searchParams.get("banos") ? searchParams.get("banos").split(",") : [],
      enVenta: searchParams.get("enVenta") ? searchParams.get("enVenta").split(",") : [],
      superficieMin: searchParams.get("superficieMin") || "",
      superficieMax: searchParams.get("superficieMax") || "",
      sortBy: searchParams.get("sortBy") || "",
    };
  };

  const [filters, setFilters] = useState(getInitialFilters);

  // Actualizar los filtros cuando cambian los parámetros de la URL
  useEffect(() => {
    setFilters(getInitialFilters());
  }, [searchParams]);

  // Handlers para cada campo
  const handleTipoChange = useCallback((value) => {
    setFilters((prev) => ({
      ...prev,
      tipo: value,
    }));
  }, []);

  const handleHabitacionesChange = useCallback((habitaciones) => {
    setFilters((prev) => {
      const newHabitaciones = prev.habitaciones.includes(habitaciones)
        ? prev.habitaciones.filter((h) => h !== habitaciones)
        : [...prev.habitaciones, habitaciones];
      return { ...prev, habitaciones: newHabitaciones };
    });
  }, []);

  const handleBanosChange = useCallback((banos) => {
    setFilters((prev) => {
      const newBanos = prev.banos.includes(banos)
        ? prev.banos.filter((b) => b !== banos)
        : [...prev.banos, banos];
      return { ...prev, banos: newBanos };
    });
  }, []);

  const handleEnVentaChange = useCallback((enVenta) => {
    setFilters((prev) => {
      const newEnVenta = prev.enVenta.includes(enVenta)
        ? prev.enVenta.filter((e) => e !== enVenta)
        : [...prev.enVenta, enVenta];
      return { ...prev, enVenta: newEnVenta };
    });
  }, []);

  const handleUbicacionChange = useCallback((e) => {
    setFilters((prev) => ({ ...prev, ubicacion: e.target.value }));
  }, []);

  const handleSuperficieMinChange = useCallback((e) => {
    const value = e.target.value;
    // Solo permitir valores >= 0 o vacíos
    if (value === "" || (Number(value) >= 0 && !isNaN(value))) {
      setFilters((prev) => ({ ...prev, superficieMin: value }));
    }
  }, []);

  const handleSuperficieMaxChange = useCallback((e) => {
    const value = e.target.value;
    // Solo permitir valores >= 0 o vacíos
    if (value === "" || (Number(value) >= 0 && !isNaN(value))) {
      setFilters((prev) => ({ ...prev, superficieMax: value }));
    }
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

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
};