import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// `destacadasIniciales` viene del Server Component. Si llegó, no se refetchea:
// solo se pide en cliente cuando el server no pudo traerlas (backend dormido).
export const useInicio = (destacadasIniciales = null) => {
  const router = useRouter();
  const [filters, setFilters] = useState({
    ubicacion: "",
    tipo: "",
    habitaciones: "",
    banos: "",
    operacion: "",
  });
  const [propiedadesDestacadas, setPropiedadesDestacadas] = useState(
    destacadasIniciales ?? []
  );
  const [loadingDestacadas, setLoadingDestacadas] = useState(!destacadasIniciales);
  const [errorDestacadas, setErrorDestacadas] = useState(null);
  const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;

  useEffect(() => {
    if (destacadasIniciales) return;

    let cancelled = false;
    const fetchDestacadas = async () => {
      try {
        setLoadingDestacadas(true);
        const response = await fetch(`${BACKEND_URL}/propiedades/destacadas`);
        if (!response.ok) {
          throw new Error("Error al cargar las propiedades destacadas");
        }
        const data = await response.json();
        if (!cancelled) setPropiedadesDestacadas(data);
      } catch (err) {
        if (!cancelled) setErrorDestacadas(err.message);
      } finally {
        if (!cancelled) setLoadingDestacadas(false);
      }
    };

    fetchDestacadas();
    return () => {
      cancelled = true;
    };
  }, [destacadasIniciales, BACKEND_URL]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value || "", // Aseguramos que el valor nunca sea undefined
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (filters.ubicacion) params.set("ubicacion", filters.ubicacion);
    if (filters.tipo) params.set("tipo", filters.tipo);
    if (filters.habitaciones) params.set("habitaciones", filters.habitaciones);
    if (filters.banos) params.set("banos", filters.banos);
    if (filters.operacion) params.set("tipoOperacion", filters.operacion);

    router.push(`/propiedades?${params.toString()}`);
  };

  return {
    filters,
    propiedadesDestacadas,
    loadingDestacadas,
    errorDestacadas,
    handleInputChange,
    handleSubmit,
  };
};
