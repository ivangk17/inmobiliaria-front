const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

export const enviarMensaje = async (formData) => {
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

    const data = await res.json();
    return data.message || "Mensaje enviado con éxito";
  } catch (error) {
    throw new Error(error.message || "Error al enviar el mensaje");
  }
};