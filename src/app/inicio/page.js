import InicioClient from "./InicioClient";
import { SITE_URL } from "@/lib/site";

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

export default function InicioPage() {
  return <InicioClient />;
}
