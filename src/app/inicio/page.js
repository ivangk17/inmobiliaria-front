import InicioClient from "./InicioClient";
import { SITE_URL } from "@/lib/site";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;

export const metadata = {
  title: "Inicio | Fiore j. Folino Propiedades - Inmobiliaria San Fernando",
  description: "Encuentra casas, departamentos y terrenos en San Fernando, Buenos Aires. Más de 50 años de experiencia en venta y alquiler de propiedades. Consulta gratuita.",
  keywords: "inmobiliaria San Fernando, propiedades venta alquiler, casas departamentos Buenos Aires, Fiore Folino propiedades",
  alternates: {
    canonical: `${SITE_URL}/inicio`,
  },
  openGraph: {
    title: "Fiore j. Folino Propiedades | Inmobiliaria San Fernando",
    description: "Encuentra tu hogar ideal en San Fernando, Buenos Aires. Más de 50 años conectando familias con su casa soñada.",
    url: `${SITE_URL}/inicio`,
    siteName: "Fiore j. Folino Propiedades",
    locale: "es_AR",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiore j. Folino Propiedades - Inmobiliaria San Fernando",
    description: "Encuentra tu hogar ideal en San Fernando, Buenos Aires. Más de 50 años de experiencia.",
  },
};

// Las destacadas se piden en el server para que salgan en el HTML inicial.
// Si el backend está dormido (Render free) devolvemos [] y el cliente reintenta,
// así un backend caído no rompe el build ni la página.
async function getDestacadas() {
  try {
    const res = await fetch(`${BACKEND_URL}/propiedades/destacadas`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function InicioPage() {
  const destacadasIniciales = await getDestacadas();
  return <InicioClient destacadasIniciales={destacadasIniciales} />;
}
