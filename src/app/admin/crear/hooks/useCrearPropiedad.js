import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { crearPropiedad } from "../services/crearPropiedadService";

export const useCrearPropiedad = () => {
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    titulo: "",
    tipo: "",
    habitaciones: "",
    banos: "",
    garage: false,
    superficie: "",
    ubicacion: "",
    enVenta: true,
    descripcion: "",
    destacada: false,
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Proteger la ruta y redirigir si no está autenticado o al desloguearse
  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/"); // Redirigir al inicio si no hay token
    }
  }, [token, isLoading, router]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e, imagenPrincipal, imagenesAdicionales) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const data = new FormData();
    data.append("titulo", formData.titulo);
    data.append("tipo", formData.tipo);
    data.append("habitaciones", formData.habitaciones);
    data.append("banos", formData.banos);
    data.append("garage", formData.garage);
    data.append("superficie", formData.superficie);
    data.append("ubicacion", formData.ubicacion);
    data.append("enVenta", formData.enVenta);
    data.append("descripcion", formData.descripcion);
    data.append("destacada", formData.destacada);

    if (imagenPrincipal) {
      data.append("imagenPrincipal", imagenPrincipal);
    }
    // Validamos que imagenesAdicionales sea un arreglo antes de usar forEach
    if (Array.isArray(imagenesAdicionales)) {
      imagenesAdicionales.forEach((imagen) => {
        data.append("imagenesAdicionales", imagen);
      });
    }

    try {
      await crearPropiedad(data, token);
      router.push("/propiedades");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  };
};