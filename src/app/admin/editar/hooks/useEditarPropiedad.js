import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { fetchPropiedad, actualizarPropiedad } from "../services/editarPropiedadService";

export const useEditarPropiedad = () => {
  const { id } = useParams();
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Proteger la ruta y redirigir si no está autenticado o al desloguearse
  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/"); // Redirigir al inicio si no hay token
    }
  }, [token, isLoading, router]);

  // Cargar los datos de la propiedad
  useEffect(() => {
    const loadPropiedad = async () => {
      if (!token) return;

      try {
        const data = await fetchPropiedad(id);
        setFormData({
          titulo: data.titulo || "",
          tipo: data.tipo || "",
          habitaciones: data.habitaciones || "",
          banos: data.banos || "",
          garage: data.garage || false,
          superficie: data.superficie || "",
          ubicacion: data.ubicacion || "",
          enVenta: data.enVenta || true,
          descripcion: data.descripcion || "",
          destacada: data.destacada || false,
        });
      } catch (err) {
        setError(err.message);
      }
    };
    loadPropiedad();
  }, [id, token]);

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
    if (Array.isArray(imagenesAdicionales)) {
      imagenesAdicionales.forEach((imagen) => {
        data.append("imagenesAdicionales", imagen);
      });
    }

    try {
      await actualizarPropiedad(id, data, token);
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