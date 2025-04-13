const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

export const crearPropiedad = async (formData, token) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/crearPropiedad`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(
        errorData.message || `Error al crear la propiedad (Código: ${res.status})`
      );
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al crear la propiedad");
  }
};