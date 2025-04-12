const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

export const fetchPropiedades = async (token) => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/listarPropiedades`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Sesión expirada. Por favor, inicia sesión nuevamente.");
      }
      throw new Error("Error al cargar las propiedades");
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al cargar las propiedades");
  }
};