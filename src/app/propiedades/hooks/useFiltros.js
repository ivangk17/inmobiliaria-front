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
    precioMin: "",
    precioMax: "",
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
      precioMin: searchParams.get("precioMin") || "",
      precioMax: searchParams.get("precioMax") || "",
    };
    setFilters(initialFilters);
  }, [searchParams]);

  const handleTipoChange = (valor) => {
    setFilters((prev) => ({ ...prev, tipo: valor }));
  };

  const handleHabitacionesChange = (valor) => {
    setFilters((prev) => {
      const habitaciones = Array.isArray(prev.habitaciones) ? [...prev.habitaciones] : [];
      const index = habitaciones.indexOf(valor);
      
      if (index > -1) {
        habitaciones.splice(index, 1); // Remover si ya existe
      } else {
        habitaciones.push(valor); // Agregar si no existe
      }
      
      return { ...prev, habitaciones };
    });
  };

  const handleBanosChange = (valor) => {
    setFilters((prev) => {
      const banos = Array.isArray(prev.banos) ? [...prev.banos] : [];
      const index = banos.indexOf(valor);
      
      if (index > -1) {
        banos.splice(index, 1); // Remover si ya existe
      } else {
        banos.push(valor); // Agregar si no existe
      }
      
      return { ...prev, banos };
    });
  };

  const handleEnVentaChange = (valor) => {
    setFilters((prev) => {
      const enVenta = Array.isArray(prev.enVenta) ? [...prev.enVenta] : [];
      const index = enVenta.indexOf(valor);
      
      if (index > -1) {
        enVenta.splice(index, 1); // Remover si ya existe
      } else {
        enVenta.push(valor); // Agregar si no existe
      }
      
      return { ...prev, enVenta };
    });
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
    if (value < 0) return;
    setFilters((prev) => ({ ...prev, precioMin: value }));
  };

  const handlePrecioMaxChange = (e) => {
    const value = e.target.value;
    if (value < 0) return;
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
    handlePrecioMinChange,
    handlePrecioMaxChange,
    clearFilters,
  };
};