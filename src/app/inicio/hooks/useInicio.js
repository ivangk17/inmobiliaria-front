import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export const useInicio = () => {
  const router = useRouter();
  const [filters, setFilters] = useState({
    ubicacion: "",
    tipo: "",
    habitaciones: "",
    banos: "",
    operacion: "",
  });
  const [propiedadesDestacadas, setPropiedadesDestacadas] = useState([]);
  const [loadingDestacadas, setLoadingDestacadas] = useState(true);
  const [errorDestacadas, setErrorDestacadas] = useState(null);
  const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;


  useEffect(() => {
    const fetchDestacadas = async () => {
      try {
        setLoadingDestacadas(true);
        const response = await fetch(`${BACKEND_URL}/propiedades/destacadas`);
                if (!response.ok) {
          throw new Error("Error al cargar las propiedades destacadas");
        }
        const data = await response.json();
        setPropiedadesDestacadas(data);
      } catch (err) {
        setErrorDestacadas(err.message);
      } finally {
        setLoadingDestacadas(false);
      }
    };

    fetchDestacadas();
  }, []);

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
    if (filters.operacion) params.set("enVenta", filters.operacion === "venta" ? "true" : "false");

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