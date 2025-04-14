const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API

export const fetchPropiedadesDestacadas = async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/destacadas`);
    if (!res.ok) throw new Error("Error al cargar las propiedades destacadas");
    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Error al cargar las propiedades destacadas");
  }
};