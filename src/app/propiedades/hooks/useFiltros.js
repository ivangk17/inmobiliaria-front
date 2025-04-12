import { useState } from "react";
import { useSearchParams } from "next/navigation";

export const useFiltros = () => {
  const searchParams = useSearchParams();

  // Inicializar los filtros desde los query parameters
  const initialFilters = {
    sortBy: "",
    tipo: searchParams.get("tipo") ? [searchParams.get("tipo")] : [],
    habitaciones: searchParams.get("habitaciones")
      ? [searchParams.get("habitaciones")]
      : [],
    banos: searchParams.get("banos") ? [searchParams.get("banos")] : [],
    enVenta: searchParams.get("enVenta") ? [searchParams.get("enVenta")] : [],
    superficieMin: searchParams.get("superficieMin") || "",
    superficieMax: searchParams.get("superficieMax") || "",
    ubicacion: searchParams.get("ubicacion") || "",
  };

  const [filters, setFilters] = useState(initialFilters);

  const handleTipoChange = (tipo) => {
    setFilters((prev) => {
      const newTipos = prev.tipo.includes(tipo)
        ? prev.tipo.filter((t) => t !== tipo)
        : [...prev.tipo, tipo];
      return { ...prev, tipo: newTipos };
    });
  };

  const handleHabitacionesChange = (habitaciones) => {
    setFilters((prev) => {
      const newHabitaciones = prev.habitaciones.includes(habitaciones)
        ? prev.habitaciones.filter((h) => h !== habitaciones)
        : [...prev.habitaciones, habitaciones];
      return { ...prev, habitaciones: newHabitaciones };
    });
  };

  const handleBanosChange = (banos) => {
    setFilters((prev) => {
      const newBanos = prev.banos.includes(banos)
        ? prev.banos.filter((b) => b !== banos)
        : [...prev.banos, banos];
      return { ...prev, banos: newBanos };
    });
  };

  const handleEnVentaChange = (value) => {
    setFilters((prev) => {
      const newEnVenta = prev.enVenta.includes(value)
        ? prev.enVenta.filter((v) => v !== value)
        : [...prev.enVenta, value];
      return { ...prev, enVenta: newEnVenta };
    });
  };

  const handleUbicacionChange = (e) => {
    setFilters((prev) => ({ ...prev, ubicacion: e.target.value }));
  };

  return {
    filters,
    setFilters,
    handleTipoChange,
    handleHabitacionesChange,
    handleBanosChange,
    handleEnVentaChange,
    handleUbicacionChange,
  };
};