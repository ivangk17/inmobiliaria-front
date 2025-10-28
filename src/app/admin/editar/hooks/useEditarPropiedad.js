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
        console.log("Datos cargados de la propiedad:", data); // Debug
        
        setFormData({
          titulo: data.titulo || "",
          tipo: data.tipo || "",
          habitaciones: data.habitaciones !== undefined ? data.habitaciones.toString() : "",
          banos: data.banos !== undefined ? data.banos.toString() : "",
          garage: data.garage || false,
          superficie: data.superficie !== undefined ? data.superficie.toString() : "",
          ubicacion: data.ubicacion || "",
          tipoOperacion: data.tipoOperacion !== undefined ? String(data.tipoOperacion) : (data.enVenta !== undefined ? (data.enVenta ? 'venta' : 'alquiler') : 'venta'),
          descripcion: data.descripcion || "",
          destacada: data.destacada || false,
          // NUEVOS CAMPOS DE PRECIO
          precioARG: data.precioARG !== undefined && data.precioARG !== null ? data.precioARG.toString() : "",
          precioDOL: data.precioDOL !== undefined && data.precioDOL !== null ? data.precioDOL.toString() : "",
          // Campo legacy para compatibilidad
          precio: data.precio !== undefined && data.precio !== null ? data.precio.toString() : "",
        });
        
        // Almacenar las imágenes iniciales
        setInitialImages({
          imagenPrincipal: data.imagen || null,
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

    if (!formData.titulo || formData.titulo.length < 4 || formData.titulo.length > 50) {
      errors.push("El título debe tener entre 4 y 50 caracteres");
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

    if (!formData.ubicacion || formData.ubicacion.length < 3 || formData.ubicacion.length > 60) {
      errors.push("La ubicación debe tener entre 3 y 60 caracteres");
    }

    if (formData.tipoOperacion === undefined || formData.tipoOperacion === "" || formData.tipoOperacion === null) {
      errors.push("Debe especificar el tipo de operación (venta, alquiler o fondo_comercio)");
    } else if (typeof formData.tipoOperacion !== 'string' || !["venta","alquiler","fondo_comercio"].includes(formData.tipoOperacion.toLowerCase())) {
      errors.push("El tipo de operación debe ser: venta, alquiler o fondo_comercio");
    }

    if (formData.descripcion && (formData.descripcion.length < 10 || formData.descripcion.length > 500)) {
      errors.push("La descripción debe tener entre 10 y 500 caracteres");
    }

    if (formData.garage === undefined || formData.garage === null) {
      errors.push("El campo de garage debe estar definido");
    } else if (typeof formData.garage !== "boolean") {
      errors.push("El campo de garage debe ser un valor booleano");
    }

    // VALIDACIÓN ACTUALIZADA PARA NUEVOS CAMPOS DE PRECIO
    if (formData.precioARG && formData.precioARG !== "" && isNaN(formData.precioARG)) {
      errors.push("El precio en ARS debe ser un número válido si se proporciona");
    } else if (formData.precioARG && formData.precioARG !== "") {
      const precioARG = parseFloat(formData.precioARG);
      if (precioARG < 0) {
        errors.push("El precio en ARS no puede ser negativo");
      }
    }

    if (formData.precioDOL && formData.precioDOL !== "" && isNaN(formData.precioDOL)) {
      errors.push("El precio en USD debe ser un número válido si se proporciona");
    } else if (formData.precioDOL && formData.precioDOL !== "") {
      const precioDOL = parseFloat(formData.precioDOL);
      if (precioDOL < 0) {
        errors.push("El precio en USD no puede ser negativo");
      }
    }

    // VALIDACIÓN ACTUALIZADA: Permitir que todos los precios estén vacíos (mostrará "Consultar")
    // Solo validar si hay al menos un precio cuando no están todos vacíos
    const hasAnyPrice = (formData.precioARG && formData.precioARG !== "") || 
                        (formData.precioDOL && formData.precioDOL !== "") || 
                        (formData.precio && formData.precio !== "");
    
    if (!hasAnyPrice) {
      // Permitir que no tenga precios - mostrará "Consultar"
      console.log("No hay precios definidos - se mostrará 'Consultar'");
    }

    // Validación para precio legacy (opcional)
    if (formData.precio && formData.precio !== "" && isNaN(formData.precio)) {
      errors.push("El precio debe ser un número válido si se proporciona");
    } else if (formData.precio && formData.precio !== "") {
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
      if (imagenesAdicionales.length > 20) {
        return "No puedes subir más de 20 imágenes adicionales";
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
  data.append("tipoOperacion", formData.tipoOperacion);
    data.append("descripcion", formData.descripcion);
    data.append("destacada", formData.destacada);
    
    // NUEVOS CAMPOS DE PRECIO - MANEJO DE CAMPOS VACÍOS
    // Si está vacío, enviar null para que se borre del backend
    if (formData.precioARG !== undefined && formData.precioARG !== "") {
      data.append("precioARG", formData.precioARG);
    } else {
      data.append("precioARG", ""); // Enviar vacío para borrar
    }
    
    if (formData.precioDOL !== undefined && formData.precioDOL !== "") {
      data.append("precioDOL", formData.precioDOL);
    } else {
      data.append("precioDOL", ""); // Enviar vacío para borrar
    }
    
    // Campo legacy para compatibilidad
    if (formData.precio !== undefined && formData.precio !== "") {
      data.append("precio", formData.precio);
    } else {
      data.append("precio", ""); // Enviar vacío para borrar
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
    initialImages,
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  };
};