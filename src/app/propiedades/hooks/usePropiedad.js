"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Swal from "sweetalert2";

export function usePropiedad() {
  const { id } = useParams();
  const [propiedad, setPropiedad] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("detalles");
  const [showModal, setShowModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [status, setStatus] = useState("");
  const [contactForm, setContactForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  useEffect(() => {
    if (id) {
      fetchPropiedad();
    }
  }, [id]);

  const fetchPropiedad = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://inmobiliaria-back.onrender.com/api/propiedades/listarPropiedades/${id}`
      );

      if (!response.ok) {
        throw new Error("Error al cargar la propiedad");
      }

      const data = await response.json();
      console.log("Propiedad cargada:", data);
      setPropiedad(data);
    } catch (error) {
      console.error("Error al cargar la propiedad:", error);
      Swal.fire({
        title: "Error",
        text: "No se pudo cargar la propiedad",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Función para obtener la URL correcta de la imagen
  const getImageSrc = (img) => {
    if (!img || typeof img !== "string") {
      return "/propiedades/casa.png";
    }
    if (img.startsWith("https://res.cloudinary.com")) {
      return img;
    }
    if (img.startsWith("/propiedades/")) {
      return img;
    }
    if (img.startsWith("/uploads/")) {
      const url = "https://inmobiliaria-back.onrender.com";
      return `${url}${img}`;
    }
    return "/propiedades/casa.png";
  };

  // CREAR allImages con URLs procesadas
  const allImages = propiedad
    ? [
        getImageSrc(propiedad.imagen),
        ...(propiedad.imagenes || []).map((img) => getImageSrc(img)),
      ].filter(Boolean)
    : [];

  // FUNCIÓN PARA ABRIR EL MODAL CON DEBUG
  const openImageModal = (index) => {
    console.log("🔍 DEBUGGING MODAL:");
    console.log("Índice clickeado:", index);
    console.log("Propiedad completa:", propiedad);
    console.log("Imagen principal:", propiedad?.imagen);
    console.log("Imágenes adicionales:", propiedad?.imagenes);
    console.log("AllImages procesadas:", allImages);
    console.log("URL de imagen en índice", index, ":", allImages[index]);

    if (allImages.length > 0 && index >= 0 && index < allImages.length) {
      setCurrentImageIndex(index);
      setShowImageModal(true);
      console.log("✅ Modal abierto con índice:", index);
    } else {
      console.error("❌ Error: Índice inválido o no hay imágenes");
    }
  };

  const handlePrevImage = () => {
    const newIndex =
      currentImageIndex === 0
        ? allImages.length - 1
        : currentImageIndex - 1;
    console.log("Imagen anterior:", newIndex);
    setCurrentImageIndex(newIndex);
  };

  const handleNextImage = () => {
    const newIndex =
      currentImageIndex === allImages.length - 1
        ? 0
        : currentImageIndex + 1;
    console.log("Imagen siguiente:", newIndex);
    setCurrentImageIndex(newIndex);
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    // Validación básica
    if (!contactForm.nombre.trim()) {
      setStatus("❌ El nombre es obligatorio");
      return;
    }
    if (!contactForm.email.trim()) {
      setStatus("❌ El email es obligatorio");
      return;
    }
    if (!contactForm.telefono.trim()) {
      setStatus("❌ El teléfono es obligatorio");
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactForm.email)) {
      setStatus("❌ Por favor ingresa un email válido");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      // DATOS PARA ENVIAR AL BACKEND
      const dataToSend = {
        name: contactForm.nombre,
        email: contactForm.email,
        telefono: contactForm.telefono,
        message: contactForm.mensaje || `Consulta sobre la propiedad: ${propiedad?.titulo || 'Propiedad'} (ID: ${id})`
      };

      console.log("📤 Enviando formulario de contacto al backend:", dataToSend);

      // ENVIAR AL BACKEND REAL
      const response = await fetch("https://inmobiliaria-back.onrender.com/api/contacto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();
      console.log("📥 Respuesta del backend:", result);

      if (response.ok) {
        // ÉXITO
        setStatus("✅ ¡Mensaje enviado exitosamente! Nos contactaremos contigo pronto.");
        
        // Limpiar formulario
        setContactForm({
          nombre: "",
          email: "",
          telefono: "",
          mensaje: "",
        });
        
        // Cerrar modal después de 3 segundos
        setTimeout(() => {
          setShowModal(false);
          setStatus("");
        }, 3000);
      } else {
        // ERROR DEL SERVIDOR
        setStatus(`❌ ${result.message || "Error al enviar el mensaje"}`);
      }
    } catch (error) {
      console.error("Error al enviar contacto:", error);
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        setStatus("❌ Error de conexión. Verifica tu conexión a internet.");
      } else {
        setStatus("❌ Error al enviar el mensaje. Por favor intenta nuevamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    propiedad,
    loading,
    activeTab,
    setActiveTab,
    showModal,
    setShowModal,
    showImageModal,
    setShowImageModal,
    currentImageIndex,
    allImages,
    openImageModal,
    handlePrevImage,
    handleNextImage,
    contactForm,
    handleContactChange,
    handleContactSubmit,
    status,
  };
}