import { useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";

// Valores iniciales por defecto
const initialFilters = {
  ubicacion: "",
  tipo: [],
  habitaciones: [],
  banos: [],
  tipoOperacion: [],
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
      tipo: searchParams.get("tipo") ? searchParams.get("tipo").split(",") : [],
      habitaciones: searchParams.get("habitaciones") ? searchParams.get("habitaciones").split(",") : [],
      banos: searchParams.get("banos") ? searchParams.get("banos").split(",") : [],
      // Compatibilidad: preferir tipoOperacion, si no existe mapear desde enVenta (legacy)
      tipoOperacion: (searchParams.get("tipoOperacion")
        ? searchParams.get("tipoOperacion").split(",")
        : (searchParams.get("enVenta") ? searchParams.get("enVenta").split(",").map(v => v === 'true' ? 'venta' : 'alquiler') : [])),
      superficieMin: searchParams.get("superficieMin") || "",
      superficieMax: searchParams.get("superficieMax") || "",
      sortBy: searchParams.get("sortBy") || "",
    };
  };

  const [filters, setFilters] = useState(getInitialFilters);

  // Handlers para cada campo
  const handleTipoChange = useCallback((tipo) => {
    setFilters((prev) => {
      const newTipos = prev.tipo.includes(tipo)
        ? prev.tipo.filter((t) => t !== tipo)
        : [...prev.tipo, tipo];
      return { ...prev, tipo: newTipos };
    });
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

  const handleTipoOperacionChange = useCallback((operacion) => {
    setFilters((prev) => {
      const newOperaciones = prev.tipoOperacion.includes(operacion)
        ? prev.tipoOperacion.filter((e) => e !== operacion)
        : [...prev.tipoOperacion, operacion];
      return { ...prev, tipoOperacion: newOperaciones };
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
    handleTipoOperacionChange,
    handleUbicacionChange,
    handleSuperficieMinChange,
    handleSuperficieMaxChange,
    clearFilters,
  };
};