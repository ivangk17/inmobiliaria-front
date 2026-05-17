"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Swal from "sweetalert2";

export function usePropiedad(propiedadInicial) {
  const { id } = useParams();
  const [propiedad, setPropiedad] = useState(propiedadInicial ?? null);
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
    // Solo fetchear si no se recibió dato del server (navegación client-side)
    if (!propiedadInicial && id) {
      fetchPropiedad();
    }
  }, [id]);

  const fetchPropiedad = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://inmobiliaria-back.onrender.com/api/propiedades/listarPropiedades/${id}`
      );

      if (response.status === 404 || response.status === 400) {
        // Propiedad no encontrada: redirigir a página 404
        window.location.href = "/404";
        return;
      }

      if (!response.ok) {
        throw new Error("Error al cargar la propiedad");
      }

      const data = await response.json();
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

  // FUNCIÓN PARA ABRIR EL MODAL
  const openImageModal = (index) => {
    if (allImages.length > 0 && index >= 0 && index < allImages.length) {
      setCurrentImageIndex(index);
      setShowImageModal(true);
    }
  };

  const handlePrevImage = () => {
    const newIndex =
      currentImageIndex === 0
        ? allImages.length - 1
        : currentImageIndex - 1;
    setCurrentImageIndex(newIndex);
  };

  const handleNextImage = () => {
    const newIndex =
      currentImageIndex === allImages.length - 1
        ? 0
        : currentImageIndex + 1;
    setCurrentImageIndex(newIndex);
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // NUEVA FUNCIÓN: Construir mensaje completo (agregar después de handleContactChange)
  const construirMensajeCompleto = () => {
    const mensajeUsuario = contactForm.mensaje?.trim();

    // Información de la propiedad
    let mensajePropiedad = `🏠 CONSULTA SOBRE PROPIEDAD:
📍 ${propiedad?.titulo || "Propiedad sin título"}
💰 Precio: ${obtenerPrecioFormateado()}
📋 Tipo: ${propiedad?.tipo || "No especificado"}
🌍 Ubicación: ${propiedad?.ubicacion || "No especificada"}
🔗 ID: ${propiedad?.id || propiedad?._id || "No disponible"}

---`;

    // Combinar con mensaje del usuario
    if (mensajeUsuario) {
      return `${mensajePropiedad}

💬 MENSAJE DEL CLIENTE:
${mensajeUsuario}`;
    } else {
      return `${mensajePropiedad}

💬 El cliente está interesado en esta propiedad y solicita más información.`;
    }
  };

  // FUNCIÓN AUXILIAR: Obtener precio formateado
  const obtenerPrecioFormateado = () => {
    if (propiedad?.precioARG && propiedad?.precioDOL) {
      return `$${propiedad.precioARG.toLocaleString()} ARS / U$S ${propiedad.precioDOL.toLocaleString()}`;
    } else if (propiedad?.precioARG) {
      return `$${propiedad.precioARG.toLocaleString()} ARS`;
    } else if (propiedad?.precioDOL) {
      return `U$S ${propiedad.precioDOL.toLocaleString()}`;
    } else if (propiedad?.precio) {
      return `$${propiedad.precio.toLocaleString()}`;
    } else {
      return "Consultar";
    }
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
        message: construirMensajeCompleto(),
      };

      // ENVIAR AL BACKEND
      const response = await fetch(
        "https://inmobiliaria-back.onrender.com/api/contacto",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(dataToSend),
        }
      );

      const result = await response.json();

      if (response.ok) {
        // ÉXITO
        setStatus(
          "✅ ¡Mensaje enviado exitosamente! Nos contactaremos contigo pronto."
        );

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

      if (error.name === "TypeError" && error.message.includes("fetch")) {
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