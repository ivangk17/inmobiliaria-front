import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchPropiedadesDestacadas } from "../services/inicioService";

export const useInicio = () => {
  const router = useRouter();
  const [filters, setFilters] = useState({
    ubicacion: "",
    tipo: "",
    habitaciones: "",
    baños: "",
    operacion: "",
  });
  const [propiedadesDestacadas, setPropiedadesDestacadas] = useState([]);
  const [loadingDestacadas, setLoadingDestacadas] = useState(true);
  const [errorDestacadas, setErrorDestacadas] = useState(null);

  // Fetch de propiedades destacadas
  useEffect(() => {
    const loadPropiedadesDestacadas = async () => {
      try {
        const data = await fetchPropiedadesDestacadas();
        setPropiedadesDestacadas(data);
      } catch (err) {
        setErrorDestacadas(err.message);
      } finally {
        setLoadingDestacadas(false);
      }
    };

    loadPropiedadesDestacadas();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (filters.ubicacion) queryParams.set("ubicacion", filters.ubicacion);
    if (filters.tipo) queryParams.set("tipo", filters.tipo);
    if (filters.habitaciones) queryParams.set("habitaciones", filters.habitaciones);
    if (filters.baños) queryParams.set("baños", filters.baños);
    if (filters.operacion) {
      const enVenta = filters.operacion === "venta" ? "true" : "false";
      queryParams.set("enVenta", enVenta);
    }
    router.push(`/propiedades?${queryParams.toString()}`);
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