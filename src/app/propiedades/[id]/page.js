import { notFound } from "next/navigation";
import PropiedadClient from "./PropiedadClient";
import { SITE_URL } from "@/lib/site";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;

export async function generateMetadata({ params }) {
  try {
    const res = await fetch(
      `${BACKEND_URL}/propiedades/listarPropiedades/${params.id}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) throw new Error("Not found");

    const propiedad = await res.json();

    const precio = propiedad.precioARG
      ? `$${propiedad.precioARG.toLocaleString("es-AR")} ARS`
      : propiedad.precioDOL
      ? `U$S ${propiedad.precioDOL.toLocaleString("es-AR")} USD`
      : "Consultar precio";

    const descripcion =
      propiedad.descripcion ||
      `${propiedad.tipo} en ${propiedad.ubicacion}. ${propiedad.habitaciones} habitaciones, ${propiedad.banos} baños, ${propiedad.superficie} m². ${precio}.`;

    const title = `${propiedad.titulo} | ${propiedad.tipo} en ${propiedad.ubicacion} - Fiore j. Folino`;
    const url = `${SITE_URL}/propiedades/${params.id}`;

    return {
      title,
      description: descripcion,
      alternates: { canonical: url },
      openGraph: {
        title: `${propiedad.titulo} - Fiore j. Folino Propiedades`,
        description: `${propiedad.tipo} en ${propiedad.ubicacion}. ${precio}.`,
        url,
        siteName: "Fiore j. Folino Propiedades",
        locale: "es_AR",
        type: "website",
        images: propiedad.imagen ? [{ url: propiedad.imagen, alt: propiedad.titulo }] : [],
      },
      twitter: {
        card: "summary_large_image",
        title: `${propiedad.titulo} - Fiore j. Folino`,
        description: `${propiedad.tipo} en ${propiedad.ubicacion}. ${precio}.`,
        images: propiedad.imagen ? [propiedad.imagen] : [],
      },
    };
  } catch {
    return {
      title: "Propiedad | Fiore j. Folino Propiedades",
      description: "Detalles de propiedad en venta o alquiler en San Fernando, Buenos Aires.",
    };
  }
}

export default async function PropiedadPage({ params }) {
  let propiedad;

  // Sin timeout, un backend dormido (Render free) deja la request colgada; sin
  // try/catch, un error de red devuelve 500 en vez de 404.
  try {
    const res = await fetch(
      `${BACKEND_URL}/propiedades/listarPropiedades/${params.id}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) notFound();
    propiedad = await res.json();
  } catch (error) {
    // notFound() lanza una excepción propia de Next: no hay que tragarla
    if (error?.digest === "NEXT_NOT_FOUND") throw error;
    notFound();
  }

  return <PropiedadClient propiedadInicial={propiedad} />;
}
