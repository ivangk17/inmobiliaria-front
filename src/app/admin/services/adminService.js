const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API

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

    // Respuesta paginada del backend: { items, total, page }.
    // ⚠️ PAGINACIÓN: límite de 50 por página, se pide solo la primera. Las
    // stats del admin van a quedar cortas cuando haya más de 50 propiedades
    // (usar `total`, o paginar). No está implementado.
    const data = await res.json();
    return Array.isArray(data) ? data : data.items ?? [];
  } catch (err) {
    throw new Error(err.message || "Error al cargar las propiedades");
  }
};