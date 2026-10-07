import { useState } from "react";
import { enviarMensaje } from "../services/contactoService";
import Swal from "sweetalert2";

export const useContacto = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telefono: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const mensaje = await enviarMensaje(formData);
      await Swal.fire({
        title: "Mensaje enviado",
        text: mensaje,
        icon: "success",
        confirmButtonColor: "#1a2e44",
        confirmButtonText: "OK",
      });
      setFormData({ name: "", email: "", telefono: "", message: "" }); // Limpiar el formulario
      setStatus(mensaje);
    } catch (error) {
      const errorMessage = error.message || "Error al enviar el mensaje";
      Swal.fire({
        title: "Error",
        text: errorMessage,
        icon: "error",
        confirmButtonColor: "#1a2e44",
        confirmButtonText: "OK",
      });
      setStatus(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    loading,
    status,
    handleChange,
    handleSubmit,
  };
};