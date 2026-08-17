import ContactoClient from "./ContactoClient";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Contacto | Fiore j. Folino Propiedades - Inmobiliaria San Fernando",
  description: "Contacta con Fiore j. Folino Propiedades en San Fernando, Buenos Aires. Tel: 4746-2042. Consulta gratuita y asesoramiento personalizado en venta y alquiler.",
  keywords: "contacto inmobiliaria San Fernando, consulta gratuita propiedades, Fiore Folino teléfono, inmobiliaria Buenos Aires",
  alternates: {
    canonical: `${SITE_URL}/contacto`,
  },
  openGraph: {
    title: "Contacto - Fiore j. Folino Propiedades | Inmobiliaria San Fernando",
    description: "Contacta con nuestra inmobiliaria en San Fernando. Consulta gratuita y asesoramiento personalizado. Tel: 4746-2042.",
    url: `${SITE_URL}/contacto`,
    siteName: "Fiore j. Folino Propiedades",
    locale: "es_AR",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title: "Contacto - Fiore j. Folino Propiedades",
    description: "Contacta con nuestra inmobiliaria en San Fernando. Consulta gratuita.",
  },
};

export default function ContactoPage() {
  return <ContactoClient />;
}
