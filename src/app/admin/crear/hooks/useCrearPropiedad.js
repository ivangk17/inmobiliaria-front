"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Swal from "sweetalert2";

const initialFormData = {
  titulo: "",
  tipo: "",
  habitaciones: "",
  banos: "",
  garage: false,
  superficie: "",
  precioARG: "",
  precioDOL: "",
  ubicacion: "",
  enVenta: "",
  descripcion: "",
};

export function useCrearPropiedad() {
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");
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

  const validateForm = () => {
    const errors = [];

    if (!formData.titulo.trim()) errors.push("El título es requerido");
    if (!formData.tipo) errors.push("El tipo de propiedad es requerido");
    if (!formData.habitaciones) errors.push("El número de habitaciones es requerido");
    if (!formData.banos) errors.push("El número de baños es requerido");
    if (!formData.superficie) errors.push("La superficie es requerida");
    if (!formData.ubicacion.trim()) errors.push("La ubicación es requerida");
    if (!formData.enVenta) errors.push("El tipo de operación es requerido");

    // Validar que al menos uno de los precios esté presente
    if (!formData.precioARG && !formData.precioDOL) {
      errors.push("Debe ingresar al menos un precio (ARS o USD)");
    }

    return errors;
  };

  const handleSubmit = async (e, imagenPrincipal, imagenesAdicionales) => {
    e.preventDefault();
    setError("");

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(validationErrors);
      return;
    }

    if (!token) {
      setError("No tienes autorización para realizar esta acción");
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();

      // Campos básicos
      formDataToSend.append("titulo", formData.titulo);
      formDataToSend.append("tipo", formData.tipo);
      formDataToSend.append("habitaciones", formData.habitaciones);
      formDataToSend.append("banos", formData.banos);
      formDataToSend.append("garage", formData.garage);
      formDataToSend.append("superficie", formData.superficie);
      formDataToSend.append("ubicacion", formData.ubicacion);
      formDataToSend.append("descripcion", formData.descripcion);
      
      // CONVERTIR enVenta a boolean
      const enVentaBoolean = formData.enVenta === "true";
      formDataToSend.append("enVenta", enVentaBoolean);

      // Campos de precio
      if (formData.precioARG) {
        formDataToSend.append("precioARG", formData.precioARG);
      }
      if (formData.precioDOL) {
        formDataToSend.append("precioDOL", formData.precioDOL);
      }

      // Imágenes - IMPORTANTE: Usar los nombres correctos del backend
      if (imagenPrincipal) {
        formDataToSend.append("imagenPrincipal", imagenPrincipal);
      }

      if (imagenesAdicionales && imagenesAdicionales.length > 0) {
        imagenesAdicionales.forEach((imagen) => {
          formDataToSend.append("imagenesAdicionales", imagen);
        });
      }

      // Debug: Ver qué se está enviando
      console.log("Enviando datos:", {
        titulo: formData.titulo,
        tipo: formData.tipo,
        enVenta: enVentaBoolean,
        precioARG: formData.precioARG,
        precioDOL: formData.precioDOL,
        hasImage: !!imagenPrincipal,
        additionalImages: imagenesAdicionales?.length || 0
      });

      // URL CORRECTA SEGÚN TU BACKEND
      const response = await fetch("https://inmobiliaria-back.onrender.com/api/propiedades/crearPropiedad", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          // NO agregues Content-Type para FormData, el navegador lo manejará
        },
        body: formDataToSend,
      });

      // Manejo correcto de la respuesta
      let responseData;
      const contentType = response.headers.get("content-type");
      
      if (contentType && contentType.includes("application/json")) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        let errorMessage = "Error al crear la propiedad";
        
        if (typeof responseData === 'object' && responseData.message) {
          errorMessage = responseData.message;
        } else if (typeof responseData === 'string') {
          errorMessage = responseData;
        } else {
          errorMessage = `Error del servidor (${response.status}): ${response.statusText}`;
        }
        
        console.error("Error response:", responseData);
        throw new Error(errorMessage);
      }

      console.log("Propiedad creada exitosamente:", responseData);

      // Mostrar mensaje de éxito
      await Swal.fire({
        title: "¡Propiedad creada exitosamente! 🎉",
        text: "La propiedad ha sido agregada a tu catálogo.",
        icon: "success",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "Ver Propiedades",
        timer: 3000,
        timerProgressBar: true,
      });

      // Resetear formulario
      setFormData(initialFormData);

      // Redirigir a la lista de propiedades
      router.push("/admin/propiedades");
      
    } catch (err) {
      console.error("Error completo:", err);
      let errorMessage = "Error al crear la propiedad. Intenta nuevamente.";
      
      if (err.message && err.message !== "Failed to fetch") {
        errorMessage = err.message;
      }
      
      setError(errorMessage);

      Swal.fire({
        title: "Error al crear propiedad",
        text: errorMessage,
        icon: "error",
        confirmButtonColor: "#ef4444",
        confirmButtonText: "Intentar de nuevo",
      });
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
}