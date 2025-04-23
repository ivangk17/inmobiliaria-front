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
  const [initialImages, setInitialImages] = useState({
    imagenPrincipal: null,
    imagenesAdicionales: [],
  });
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
          precio: data.precio !== undefined && data.precio !== null ? data.precio.toString() : "", // Nuevo campo precio
        });
        // Almacenar las imágenes iniciales
        setInitialImages({
          imagenPrincipal: data.imagen || null, // Ajustado a 'imagen' según el modelo
          imagenesAdicionales: data.imagenes || [],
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

  const validateFormData = (formData) => {
    const errors = [];

    if (!formData.titulo || formData.titulo.length < 4 || formData.titulo.length > 20) {
      errors.push("El título debe tener entre 4 y 20 caracteres");
    }

    if (!formData.tipo) {
      errors.push("El tipo de propiedad es obligatorio");
    }

    const habitaciones = parseInt(formData.habitaciones);
    if (isNaN(habitaciones) || habitaciones < 0 || habitaciones > 10) {
      errors.push("El número de habitaciones debe estar entre 0 y 10");
    }

    const banos = parseInt(formData.banos);
    if (isNaN(banos) || banos < 0 || banos > 10) {
      errors.push("El número de baños debe estar entre 0 y 10");
    }

    const superficie = parseInt(formData.superficie);
    if (isNaN(superficie) || superficie < 0 || superficie > 10000) {
      errors.push("La superficie debe estar entre 0 y 10000 m²");
    }

    if (!formData.ubicacion || formData.ubicacion.length < 3 || formData.ubicacion.length > 50) {
      errors.push("La ubicación debe tener entre 3 y 50 caracteres");
    }

    if (formData.enVenta === undefined || formData.enVenta === "" || formData.enVenta === null) {
      errors.push("Debe especificar si está en venta o alquiler");
    } else if (formData.enVenta !== "true" && formData.enVenta !== "false") {
      errors.push("El estado de venta debe ser 'true' o 'false'");
    }

    if (formData.descripcion && (formData.descripcion.length < 10 || formData.descripcion.length > 500)) {
      errors.push("La descripción debe tener entre 10 y 500 caracteres");
    }

    if (formData.garage === undefined || formData.garage === null) {
      errors.push("El campo de garage debe estar definido");
    } else if (typeof formData.garage !== "boolean") {
      errors.push("El campo de garage debe ser un valor booleano");
    }

    // Validación para precio (opcional)
    if (formData.precio && isNaN(formData.precio)) {
      errors.push("El precio debe ser un número válido si se proporciona");
    } else if (formData.precio) {
      const precio = parseFloat(formData.precio);
      if (precio < 0) {
        errors.push("El precio no puede ser negativo");
      }
    }

    return errors;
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

    const formErrors = validateFormData(formData);
    if (formErrors.length > 0) {
      setError(formErrors);
      setLoading(false);
      return;
    }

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
    if (formData.precio !== undefined && formData.precio !== "") { // Solo agregar precio si no está vacío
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
    initialImages, // Exponemos las imágenes iniciales
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  };
};