
const BACKEND_URL = "https://inmobiliaria-back.onrender.com/api"; // Hardcode temporal
console.log("BACKEND_URL en propiedadesService:", BACKEND_URL);
//const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API
console.log("BACKEND_URL en propiedadesService:", BACKEND_URL);

// Obtener todas las propiedades con filtros opcionales
export const fetchPropiedades = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams(filters).toString();
    const url = `${BACKEND_URL}/propiedades/propiedadesfiltros?${queryParams}`;
    console.log("URL completa de la solicitud:", url);
    const res = await fetch(url);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || `Error en la respuesta: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || "Error al cargar las propiedades");
  }
};

// Obtener una propiedad específica por ID
export const fetchPropiedad = async (id) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/listarPropiedades/${id}`);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || `Error en la respuesta: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || "Error al cargar la propiedad");
  }
};

// Eliminar una propiedad por ID
export const deletePropiedad = async (id, token) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/borrarPropiedad/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Error al eliminar la propiedad");
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || "Error al eliminar la propiedad");
  }
};

// Cambiar el estado de "destacada" de una propiedad
export const toggleDestacada = async (id, destacada, token) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/cambiarDestacada/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ destacada: !destacada }),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Error al actualizar el estado de destacada");
    }
    return await res.json();
  } catch (error) {
    throw new Error(error.message || "Error al actualizar el estado de destacada");
  }
};

// Enviar mensaje de contacto desde la página de la propiedad
export const enviarMensajeContacto = async (formData) => {
  try {
    const res = await fetch(`${BACKEND_URL}/contacto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Error al enviar el mensaje");
    }

    return "Mensaje enviado con éxito ✅";
  } catch (error) {
    throw new Error(error.message || "Error al enviar el mensaje");
  }
};