import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { crearPropiedad } from "../services/crearPropiedadService";
import Swal from "sweetalert2";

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
    enVenta: "true",
    descripcion: "",
    destacada: false,
    precio: "", // Nuevo campo precio, opcional
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/");
    }
  }, [token, isLoading, router]);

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
      if (imagenesAdicionales.length > 10) {
        return "No puedes subir más de 10 imágenes adicionales";
      }
    }

    return null;
  };

  const handleSubmit = async (e, imagenPrincipal, imagenesAdicionales) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validar imágenes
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
    if (formData.precio !== "") { // Solo agregar precio si no está vacío
      data.append("precio", formData.precio);
    }

    if (imagenPrincipal) {
      data.append("imagenPrincipal", imagenPrincipal);
    }
    if (Array.isArray(imagenesAdicionales)) {
      imagenesAdicionales.forEach((imagen) => {
        data.append("imagenesAdicionales", imagen);
      });
    }

    try {
      await crearPropiedad(data, token);
      await Swal.fire({
        title: "Propiedad Creada",
        text: "La propiedad ha sido creada exitosamente.",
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