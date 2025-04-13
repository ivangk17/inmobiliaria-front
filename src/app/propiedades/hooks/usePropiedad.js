import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchPropiedad, enviarMensajeContacto } from "../services/propiedadesService";
import Swal from "sweetalert2";

export const usePropiedad = () => {
  const { id } = useParams();
  const [propiedad, setPropiedad] = useState(null);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [showModal, setShowModal] = useState(false);
  const [contactForm, setContactForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  // Estado para el carrusel de imágenes
  const [showImageModal, setShowImageModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [allImages, setAllImages] = useState([]);

  // Cargar la propiedad
  useEffect(() => {
    const loadPropiedad = async () => {
      try {
        const data = await fetchPropiedad(id);
        setPropiedad(data);

        // Combinar la imagen principal y las imágenes adicionales en un solo array
        const images = [];
        if (data.imagen) {
          images.push(data.imagen);
        }
        if (data.imagenes && data.imagenes.length > 0) {
          images.push(...data.imagenes);
        }
        setAllImages(images);
      } catch (error) {
        console.error("Error al cargar la propiedad:", error);
      }
    };

    loadPropiedad();
  }, [id]);

  // Funciones para navegar en el carrusel
  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? allImages.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === allImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Función para abrir el modal del carrusel al hacer clic en una imagen
  const openImageModal = (index) => {
    setCurrentImageIndex(index);
    setShowImageModal(true);
  };

  // Funciones para el formulario de contacto
  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = async () => {
    if (!contactForm.nombre || !contactForm.email || !contactForm.telefono) {
      setStatus("Por favor, completa todos los campos.");
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      // Construimos el mensaje sin incluir el teléfono (ya que lo enviamos como campo separado)
      const message = `Estoy interesado/a en la propiedad "${propiedad.titulo}" ubicada en ${propiedad.ubicacion}.\n${
        propiedad.descripcion ? `Descripción: ${propiedad.descripcion}` : ""
      }`;

      const mensaje = await enviarMensajeContacto({
        name: contactForm.nombre,
        email: contactForm.email,
        telefono: contactForm.telefono, // Añadimos el campo telefono
        message: message,
      });

      await Swal.fire({
        title: "Mensaje enviado",
        text: mensaje,
        icon: "success",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });

      setStatus(mensaje);
      setTimeout(() => {
        setShowModal(false);
        setContactForm({ nombre: "", email: "", telefono: "" });
        setStatus(null);
      }, 2000);
    } catch (err) {
      const errorMessage = err.message || "Hubo un error al enviar el mensaje ❌";
      Swal.fire({
        title: "Error",
        text: errorMessage,
        icon: "error",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });
      setStatus(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    propiedad,
    activeTab,
    setActiveTab,
    showModal,
    setShowModal,
    contactForm,
    loading,
    status,
    showImageModal,
    setShowImageModal,
    currentImageIndex,
    allImages,
    handlePrevImage,
    handleNextImage,
    openImageModal,
    handleContactChange,
    handleContactSubmit,
  };
};