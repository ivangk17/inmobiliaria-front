import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Swal from "sweetalert2";

export const useLogin = () => {
  const { token, login, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Redirigir a /admin si ya está autenticado, pero solo después de la carga inicial
  useEffect(() => {
    if (!isLoading && token) {
      router.push("/admin");
    }
  }, [token, router, isLoading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e, validateForm) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { email, password } = formData;

    // Validar el formulario (si se implementan validaciones adicionales)
    if (validateForm) {
      const validationErrors = validateForm({ email, password });
      if (validationErrors.email || validationErrors.password) {
        setError("Hay errores en el formulario, corríjalos e intente nuevamente");
        setLoading(false);
        return;
      }
    }

    try {
      await login(email, password);

      await Swal.fire({
        title: "Inicio de sesión exitoso",
        text: "Bienvenido al panel de administración.",
        icon: "success",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });

      router.push("/admin");
    } catch (err) {
      setError(err.message || "Error al iniciar sesión");
      Swal.fire({
        title: "Error",
        text: err.message || "Error al iniciar sesión",
        icon: "error",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    error,
    loading,
    token,
    isLoading,
    handleChange,
    handleSubmit,
  };
};