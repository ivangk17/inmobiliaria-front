const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;

export const fetchPropiedad = async (id) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/listarPropiedades/${id}`);

    if (!res.ok) {
      if (res.status === 404) throw new Error("Propiedad no encontrada");
      throw new Error(`Error al cargar la propiedad (Código: ${res.status})`);
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al cargar la propiedad");
  }
};

export const actualizarPropiedad = async (id, formData, token) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/actualizarPropiedad/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      let errorMessage = "Error al actualizar la propiedad";
      try {
        const errorData = await res.json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        errorMessage = `Error del servidor (${res.status}): ${res.statusText}`;
      }
      throw new Error(errorMessage);
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al actualizar la propiedad");
  }
};
