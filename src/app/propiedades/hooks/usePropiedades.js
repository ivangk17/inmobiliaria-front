import { useEffect, useState } from "react";
import { fetchPropiedades } from "../services/propiedadesService";
import { filtrosToApiQuery, ordenarPropiedades } from "../utils/filtros";

// `propiedadesIniciales` viene del Server Component, ya filtrado y ordenado con
// la misma lógica. Cambiar un filtro navega (router.push), el server vuelve a
// resolver el listado y llega por props: el cliente no repite ese fetch.
// Solo pide al backend cuando el server no pudo (prop en null).
// El efecto depende de `filtersKey` (searchParams.toString()) y no de la
// identidad de `filters`: un fetch por cambio real de la URL, como mucho.
export const usePropiedades = (filters, filtersKey, propiedadesIniciales = null) => {
  const [propiedades, setPropiedades] = useState(propiedadesIniciales ?? []);
  const [loading, setLoading] = useState(!propiedadesIniciales);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (propiedadesIniciales) {
      setPropiedades(propiedadesIniciales);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadPropiedades = async () => {
      try {
        setLoading(true);
        setError(null);
        // fetchPropiedades ya desenvuelve la respuesta paginada del backend
        // ({ items, total, page }) y devuelve el array. Ver el aviso de
        // paginación en propiedadesService.js.
        const data = await fetchPropiedades(filtrosToApiQuery(filters));
        if (!cancelled) setPropiedades(ordenarPropiedades(data, filters.sortBy));
      } catch {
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
  }, [filters, filtersKey, propiedadesIniciales]);

  return {
    propiedades,
    setPropiedades,
    loading,
    error,
  };
};
