import { useState } from "react";

export function useFormValidation() {
  const [errors, setErrors] = useState({});

  const validateForm = (formData) => {
    const newErrors = {};

    // Validar título
    if (!formData.titulo) {
      newErrors.titulo = "El título es obligatorio";
    } else if (formData.titulo.length < 4 || formData.titulo.length > 20) {
      newErrors.titulo = "El título debe tener entre 4 y 20 caracteres";
    }

    // Validar habitaciones
    if (formData.habitaciones === "") {
      newErrors.habitaciones = "El número de habitaciones es obligatorio";
    } else {
      const habitaciones = parseInt(formData.habitaciones);
      if (isNaN(habitaciones) || habitaciones < 0 || habitaciones > 10) {
        newErrors.habitaciones = "El número de habitaciones debe estar entre 0 y 10";
      }
    }

    // Validar baños
    if (formData.banos === "") {
      newErrors.banos = "El número de baños es obligatorio";
    } else {
      const banos = parseInt(formData.banos);
      if (isNaN(banos) || banos < 0 || banos > 10) {
        newErrors.banos = "El número de baños debe estar entre 0 y 10";
      }
    }

    // Validar superficie
    if (formData.superficie === "") {
      newErrors.superficie = "La superficie es obligatoria";
    } else {
      const superficie = parseInt(formData.superficie);
      if (isNaN(superficie) || superficie < 0 || superficie > 10000) {
        newErrors.superficie = "La superficie debe estar entre 0 y 10000 m²";
      }
    }

    // Validar ubicación
    if (!formData.ubicacion) {
      newErrors.ubicacion = "La ubicación es obligatoria";
    } else if (formData.ubicacion.length < 3 || formData.ubicacion.length > 50) {
      newErrors.ubicacion = "La ubicación debe tener entre 3 y 50 caracteres";
    }

    // Validar tipo
    if (!formData.tipo || formData.tipo === "") {
      newErrors.tipo = "El tipo de propiedad es obligatorio";
    }

    // Validar enVenta
    if (formData.enVenta === undefined || formData.enVenta === "" || formData.enVenta === null) {
      newErrors.enVenta = "Debe especificar si está en venta o alquiler";
    }

    // Validar descripción
    if (formData.descripcion && (formData.descripcion.length < 10 || formData.descripcion.length > 500)) {
      newErrors.descripcion = "La descripción debe tener entre 10 y 500 caracteres";
    }

    // Validar garage (opcional)
    if (formData.garage === undefined || formData.garage === null) {
      newErrors.garage = "El campo de garage debe estar definido";
    }

    setErrors(newErrors);
    return newErrors;
  };

  return { errors, validateForm };
}