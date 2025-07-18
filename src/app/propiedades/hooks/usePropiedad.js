"use client";

import { useEffect, useState } from "react";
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

  // Cargar la propiedad
  useEffect(() => {
    const loadPropiedad = async () => {
      try {
        const response = await fetch(
          `https://inmobiliaria-back.onrender.com/api/propiedades/listarPropiedades/${id}`
        );

        if (!response.ok) {
          throw new Error("Error al cargar la propiedad");
        }

        const data = await response.json();
        console.log("Propiedad cargada:", data); // Debug para ver los nuevos campos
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

    if (id) {
      loadPropiedad();
    }
  }, [id]);

  const allImages = propiedad
    ? [propiedad.imagen, ...(propiedad.imagenes || [])].filter(Boolean)
    : [];

  // Funciones para navegar en el carrusel
  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1
    );
  };

  // Función para abrir el modal del carrusel al hacer clic en una imagen
  const openImageModal = (index) => {
    setCurrentImageIndex(index);
    setShowImageModal(true);
  };

  // Funciones para el formulario de contacto
  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      // Aquí puedes enviar el formulario de contacto al backend
      // Por ahora, simulamos el envío
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setStatus("¡Mensaje enviado exitosamente!");
      setContactForm({
        nombre: "",
        email: "",
        telefono: "",
        mensaje: "",
      });

      setTimeout(() => {
        setShowModal(false);
        setStatus("");
      }, 2000);
    } catch (error) {
      setStatus("Error al enviar el mensaje. Intenta nuevamente.");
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