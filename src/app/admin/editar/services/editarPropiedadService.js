const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "https://inmobiliaria-back.onrender.com/api";

export const fetchPropiedad = async (id) => {
  try {
    console.log(`Fetching propiedad from: ${BACKEND_URL}/propiedades/listarPropiedades/${id}`); // Debug
    const res = await fetch(`${BACKEND_URL}/propiedades/listarPropiedades/${id}`);
    
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error("Propiedad no encontrada");
      }
      throw new Error(`Error al cargar la propiedad (Código: ${res.status})`);
    }
    
    const data = await res.json();
    console.log("Datos cargados de la propiedad:", data); // Debug para ver los campos
    return data;
  } catch (err) {
    console.error("Error en fetchPropiedad:", err);
    throw new Error(err.message || "Error al cargar la propiedad");
  }
};

export const actualizarPropiedad = async (id, formData, token) => {
  try {
    console.log(`Actualizando propiedad en: ${BACKEND_URL}/propiedades/actualizarPropiedad/${id}`); // Debug
    
    // Debug: mostrar qué datos se están enviando
    console.log("Datos a enviar:");
    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }
    
    const res = await fetch(`${BACKEND_URL}/propiedades/actualizarPropiedad/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        // NO agregues Content-Type para FormData
      },
      body: formData,
    });

    if (!res.ok) {
      let errorMessage = "Error al actualizar la propiedad";
      
      try {
        const errorData = await res.json();
        errorMessage = errorData.message || errorMessage;
      } catch (jsonError) {
        // Si no puede parsear JSON, intenta obtener texto
        try {
          const errorText = await res.text();
          console.error("Error response text:", errorText);
          errorMessage = `Error del servidor (${res.status}): ${res.statusText}`;
        } catch (textError) {
          errorMessage = `Error del servidor (${res.status}): ${res.statusText}`;
        }
      }
      
      throw new Error(errorMessage);
    }

    const data = await res.json();
    console.log("Propiedad actualizada exitosamente:", data);
    return data;
  } catch (err) {
    console.error("Error en actualizarPropiedad:", err);
    throw new Error(err.message || "Error al actualizar la propiedad");
  }
};