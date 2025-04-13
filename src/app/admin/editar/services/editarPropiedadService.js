const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

export const fetchPropiedad = async (id) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/listarPropiedades/${id}`);
    if (!res.ok) {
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
      const errorData = await res.json();
      throw new Error(
        errorData.message || `Error al actualizar la propiedad (Código: ${res.status})`
      );
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al actualizar la propiedad");
  }
};