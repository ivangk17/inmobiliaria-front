"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { crearPropiedad } from "../services/crearPropiedadService";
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
  tipoOperacion: "",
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
    if (!formData.tipoOperacion) errors.push("El tipo de operación es requerido");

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

      formDataToSend.append("titulo", formData.titulo);
      formDataToSend.append("tipo", formData.tipo);
      formDataToSend.append("habitaciones", formData.habitaciones);
      formDataToSend.append("banos", formData.banos);
      formDataToSend.append("garage", formData.garage);
      formDataToSend.append("superficie", formData.superficie);
      formDataToSend.append("ubicacion", formData.ubicacion);
      formDataToSend.append("descripcion", formData.descripcion);
      formDataToSend.append("tipoOperacion", String(formData.tipoOperacion).toLowerCase());

      if (formData.precioARG) formDataToSend.append("precioARG", formData.precioARG);
      if (formData.precioDOL) formDataToSend.append("precioDOL", formData.precioDOL);

      if (imagenPrincipal) formDataToSend.append("imagenPrincipal", imagenPrincipal);

      if (imagenesAdicionales && imagenesAdicionales.length > 0) {
        imagenesAdicionales.forEach((imagen) => {
          formDataToSend.append("imagenesAdicionales", imagen);
        });
      }

      await crearPropiedad(formDataToSend, token);

      await Swal.fire({
        title: "¡Propiedad creada exitosamente!",
        text: "La propiedad ha sido agregada a tu catálogo.",
        icon: "success",
        confirmButtonColor: "#1a2e44",
        confirmButtonText: "Ver Propiedades",
        timer: 3000,
        timerProgressBar: true,
      });

      setFormData(initialFormData);
      router.push("/propiedades");
    } catch (err) {
      const errorMessage =
        err.message && err.message !== "Failed to fetch"
          ? err.message
          : "Error al crear la propiedad. Intenta nuevamente.";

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
