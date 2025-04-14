import { useState } from "react";

export function useFormValidation() {
  const [errors, setErrors] = useState({});

  const validateForm = (formData) => {
    const newErrors = {};

    // Validar título
    if (!formData.titulo || formData.titulo === "") {
      newErrors.titulo = "El título es obligatorio";
    } else if (typeof formData.titulo !== "string" || formData.titulo.length < 4 || formData.titulo.length > 20) {
      newErrors.titulo = "El título debe ser una cadena de texto y tener entre 4 y 20 caracteres";
    }

    // Validar tipo
    if (!formData.tipo || formData.tipo === "") {
      newErrors.tipo = "El tipo de propiedad es obligatorio";
    } else if (typeof formData.tipo !== "string") {
      newErrors.tipo = "El tipo de propiedad debe ser una cadena de texto";
    }

    // Validar habitaciones
    if (formData.habitaciones === undefined || formData.habitaciones === null || formData.habitaciones === "") {
      newErrors.habitaciones = "El número de habitaciones es obligatorio";
    } else if (isNaN(parseInt(formData.habitaciones)) || typeof formData.habitaciones !== "string") {
      newErrors.habitaciones = "El número de habitaciones debe ser un número válido";
    } else {
      const habitaciones = parseInt(formData.habitaciones);
      if (habitaciones < 0 || habitaciones > 10) {
        newErrors.habitaciones = "El número de habitaciones debe estar entre 0 y 10";
      }
    }

    // Validar baños
    if (formData.banos === undefined || formData.banos === null || formData.banos === "") {
      newErrors.banos = "El número de baños es obligatorio";
    } else if (isNaN(parseInt(formData.banos)) || typeof formData.banos !== "string") {
      newErrors.banos = "El número de baños debe ser un número válido";
    } else {
      const banos = parseInt(formData.banos);
      if (banos < 0 || banos > 10) {
        newErrors.banos = "El número de baños debe estar entre 0 y 10";
      }
    }

    // Validar superficie
    if (formData.superficie === undefined || formData.superficie === null || formData.superficie === "") {
      newErrors.superficie = "La superficie es obligatoria";
    } else if (isNaN(parseInt(formData.superficie)) || typeof formData.superficie !== "string") {
      newErrors.superficie = "La superficie debe ser un número válido";
    } else {
      const superficie = parseInt(formData.superficie);
      if (superficie < 0 || superficie > 10000) {
        newErrors.superficie = "La superficie debe estar entre 0 y 10000 m²";
      }
    }

    // Validar ubicación
    if (!formData.ubicacion || formData.ubicacion === "") {
      newErrors.ubicacion = "La ubicación es obligatoria";
    } else if (typeof formData.ubicacion !== "string" || formData.ubicacion.length < 3 || formData.ubicacion.length > 50) {
      newErrors.ubicacion = "La ubicación debe ser una cadena de texto y tener entre 3 y 50 caracteres";
    }

    // Validar enVenta
    if (formData.enVenta === undefined || formData.enVenta === null || formData.enVenta === "") {
      newErrors.enVenta = "Debe especificar si está en venta o alquiler";
    } else if (formData.enVenta !== "true" && formData.enVenta !== "false") {
      newErrors.enVenta = "El estado de venta debe ser 'true' o 'false'";
    }

    // Validar descripción
    if (formData.descripcion && typeof formData.descripcion === "string") {
      if (formData.descripcion.length < 10 || formData.descripcion.length > 500) {
        newErrors.descripcion = "La descripción debe tener entre 10 y 500 caracteres";
      }
    } else if (formData.descripcion && typeof formData.descripcion !== "string") {
      newErrors.descripcion = "La descripción debe ser una cadena de texto";
    }

    // Validar garage
    if (formData.garage === undefined || formData.garage === null) {
      newErrors.garage = "El campo de garage debe estar definido";
    } else if (typeof formData.garage !== "boolean") {
      newErrors.garage = "El campo de garage debe ser un valor booleano";
    }

    setErrors(newErrors);
    return newErrors;
  };

  return { errors, validateForm };
}