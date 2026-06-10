import { useState, useEffect } from "react";
import { fetchPropiedades } from "../services/propiedadesService";

export const usePropiedades = (filters) => {
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch properties whenever filters change
  useEffect(() => {
    let cancelled = false;

    const loadPropiedades = async () => {
      try {
        setLoading(true);
        setError(null);
        const apiFilters = {};

        if (filters.tipo) {
          apiFilters.tipo = filters.tipo;
        }

        if (filters.habitaciones.length > 0) {
          const habitacionesValues = filters.habitaciones.map((h) =>
            h === "5+" ? 5 : parseInt(h)
          );
          if (filters.habitaciones.includes("5+")) {
            apiFilters.habitacionesMin = 5;
          } else {
            apiFilters.habitaciones = habitacionesValues.join(",");
          }
        }

        if (filters.banos.length > 0) {
          const banosValues = filters.banos.map((b) =>
            b === "5+" ? 5 : parseInt(b)
          );
          if (filters.banos.includes("5+")) {
            apiFilters.banosMin = 5;
          } else {
            apiFilters.banos = banosValues.join(",");
          }
        }

        if (filters.tipoOperacion && filters.tipoOperacion.length > 0) {
          apiFilters.tipoOperacion = filters.tipoOperacion.join(",");
        }

        if (filters.superficieMin) {
          apiFilters.superficieMin = filters.superficieMin;
        }
        if (filters.superficieMax) {
          apiFilters.superficieMax = filters.superficieMax;
        }

        if (filters.ubicacion) {
          apiFilters.ubicacion = filters.ubicacion;
        }

        if (filters.precioMin) {
          apiFilters.precioMin = filters.precioMin;
        }
        if (filters.precioMax) {
          apiFilters.precioMax = filters.precioMax;
        }

        const data = await fetchPropiedades(apiFilters);
        let sortedData = [...data];

        // NUEVO: Ordenamiento por defecto por tipo
        if (filters.sortBy) {
          // Si hay filtro de ordenamiento específico, usarlo
          const [field, order] = filters.sortBy.split("-");
          sortedData.sort((a, b) => {
            if (field === "title") {
              return order === "asc"
                ? a.titulo.localeCompare(b.titulo)
                : b.titulo.localeCompare(a.titulo);
            }
            if (field === "price") {
              const priceA = a.precioARG ?? a.precioDOL ?? 0;
              const priceB = b.precioARG ?? b.precioDOL ?? 0;
              return order === "asc" ? priceA - priceB : priceB - priceA;
            }
            if (field === "type") {
              const tipoA = a.tipo || '';
              const tipoB = b.tipo || '';
              return order === "asc"
                ? tipoA.localeCompare(tipoB)
                : tipoB.localeCompare(tipoA);
            }
            return 0;
          });
        } else {
          // ORDENAMIENTO POR DEFECTO: Por tipo alfabéticamente
          sortedData.sort((a, b) => {
            const tipoA = a.tipo || '';
            const tipoB = b.tipo || '';
            
            // Primero ordenar por tipo
            const tipoComparison = tipoA.localeCompare(tipoB);
            if (tipoComparison !== 0) {
              return tipoComparison;
            }
            
            // Si son del mismo tipo, ordenar por precio (menor a mayor)
            const priceA = a.precioARG ?? a.precioDOL ?? 0;
            const priceB = b.precioARG ?? b.precioDOL ?? 0;
            return priceA - priceB;
          });
        }

        if (!cancelled) setPropiedades(sortedData);
      } catch (error) {
        if (!cancelled) setError("Error al cargar las propiedades");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadPropiedades();

    // Evita pisar el estado con respuestas viejas si los filtros cambian rápido
    return () => {
      cancelled = true;
    };
  }, [filters]);

  return {
    propiedades,
    setPropiedades,
    loading,
    error,
  };
};