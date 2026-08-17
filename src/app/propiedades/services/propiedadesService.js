
const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API

// Obtener todas las propiedades. `apiQuery` es el query string que espera el
// backend, ya armado por filtrosToApiQuery().
// Devuelve el array de propiedades: el backend responde paginado
// ({ items, total, page }) y acá se desenvuelve, así los consumidores
// (usePropiedades, etc.) siguen viendo un array plano. Se acepta también el
// array plano viejo para no depender del orden de deploy front/back.
//
// ⚠️ PAGINACIÓN: el backend limita a 50 por página y acá se pide solo la
// primera. Con ~18 propiedades no se nota, pero al pasar de 50 el catálogo
// queda truncado en silencio y hace falta paginación real en la UI
// (leer `total`/`page` y navegar). No está implementado.
export const fetchPropiedades = async (apiQuery = "") => {
  try {
    const url = `${BACKEND_URL}/propiedades/propiedadesfiltros?${apiQuery}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || `Error en la respuesta: ${res.status}`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.items ?? [];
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