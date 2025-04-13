import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { fetchPropiedad, actualizarPropiedad } from "../services/editarPropiedadService";
import Swal from "sweetalert2";

export const useEditarPropiedad = () => {
  const { id } = useParams();
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/");
    }
  }, [token, isLoading, router]);

  useEffect(() => {
    const loadPropiedad = async () => {
      if (!token) return;

      try {
        const data = await fetchPropiedad(id);
        setFormData({
          titulo: data.titulo || "",
          tipo: data.tipo || "",
          habitaciones: data.habitaciones !== undefined ? data.habitaciones.toString() : "",
          banos: data.banos !== undefined ? data.banos.toString() : "",
          garage: data.garage || false,
          superficie: data.superficie !== undefined ? data.superficie.toString() : "",
          ubicacion: data.ubicacion || "",
          enVenta: data.enVenta !== undefined ? data.enVenta.toString() : "true",
          descripcion: data.descripcion || "",
          destacada: data.destacada || false,
        });
      } catch (err) {
        if (err.message.includes("404")) {
          setError("Propiedad no encontrada");
          router.push("/propiedades");
        } else {
          setError(err.message);
        }
      }
    };
    loadPropiedad();
  }, [id, token, router]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateImages = (imagenPrincipal, imagenesAdicionales) => {
    const maxFileSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ["image/jpeg", "image/png"];

    if (imagenPrincipal) {
      if (!allowedTypes.includes(imagenPrincipal.type)) {
        return "La imagen principal debe ser JPEG o PNG";
      }
      if (imagenPrincipal.size > maxFileSize) {
        return "La imagen principal no debe exceder 5MB";
      }
    }

    if (imagenesAdicionales && Array.isArray(imagenesAdicionales)) {
      for (let i = 0; i < imagenesAdicionales.length; i++) {
        const img = imagenesAdicionales[i];
        if (!allowedTypes.includes(img.type)) {
          return `La imagen adicional ${i + 1} debe ser JPEG o PNG`;
        }
        if (img.size > maxFileSize) {
          return `La imagen adicional ${i + 1} no debe exceder 5MB`;
        }
      }
      if (imagenesAdicionales.length > 5) {
        return "No puedes subir más de 5 imágenes adicionales";
      }
    }

    return null;
  };

  const handleSubmit = async (e, imagenPrincipal, imagenesAdicionales) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const imageError = validateImages(imagenPrincipal, imagenesAdicionales);
    if (imageError) {
      setError(imageError);
      setLoading(false);
      return;
    }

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
      await Swal.fire({
        title: "Propiedad Actualizada",
        text: "La propiedad ha sido actualizada exitosamente.",
        icon: "success",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });
      router.push("/propiedades");
    } catch (err) {
      const errorMessages = err.message.split("; ").filter(Boolean);
      setError(errorMessages.length > 1 ? errorMessages : err.message);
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