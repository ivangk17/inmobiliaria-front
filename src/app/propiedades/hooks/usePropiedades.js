import { useState, useEffect } from "react";
import { fetchPropiedades } from "../services/propiedadesService";

export const usePropiedades = (filters) => {
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch properties whenever filters change
  useEffect(() => {
    const loadPropiedades = async () => {
      try {
        setLoading(true);
        const apiFilters = {};

        if (filters.sortBy) {
          const [field, order] = filters.sortBy.split("-");
          apiFilters.sortField = field;
          apiFilters.sortOrder = order;
        }

        if (filters.tipo) { // Cambiado: verificamos si filters.tipo tiene un valor (string no vacío)
          apiFilters.tipo = filters.tipo; // Usamos directamente el string, no necesitamos join()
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

        if (filters.enVenta.length > 0) {
          apiFilters.enVenta = filters.enVenta.join(",");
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

        const data = await fetchPropiedades(apiFilters);
        let sortedData = [...data];
        if (filters.sortBy) {
          const [field, order] = filters.sortBy.split("-");
          sortedData.sort((a, b) => {
            if (field === "title") {
              return order === "asc"
                ? a.titulo.localeCompare(b.titulo)
                : b.titulo.localeCompare(a.titulo);
            }
            if (field === "price") {
              return order === "asc"
                ? a.superficie - b.superficie
                : b.superficie - a.superficie;
            }
            return 0;
          });
        }
        setPropiedades(sortedData);
      } catch (error) {
        console.error("Error al cargar propiedades:", error);
        setError("Error al cargar las propiedades");
      } finally {
        setLoading(false);
      }
    };
    loadPropiedades();
  }, [filters]);

  return {
    propiedades,
    setPropiedades,
    loading,
    error,
  };
};