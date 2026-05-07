import ContactoClient from "./ContactoClient";

export const metadata = {
  title: "Contacto | Fiore j. Folino Propiedades - Inmobiliaria San Fernando",
  description: "Contacta con Fiore j. Folino Propiedades en San Fernando, Buenos Aires. Tel: 4746-2042. Consulta gratuita y asesoramiento personalizado en venta y alquiler.",
  keywords: "contacto inmobiliaria San Fernando, consulta gratuita propiedades, Fiore Folino teléfono, inmobiliaria Buenos Aires",
  alternates: {
    canonical: "https://www.fiorejfolinopropiedades.ar/contacto",
  },
  openGraph: {
    title: "Contacto - Fiore j. Folino Propiedades | Inmobiliaria San Fernando",
    description: "Contacta con nuestra inmobiliaria en San Fernando. Consulta gratuita y asesoramiento personalizado. Tel: 4746-2042.",
    url: "https://www.fiorejfolinopropiedades.ar/contacto",
    siteName: "Fiore j. Folino Propiedades",
    locale: "es_AR",
    type: "website",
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
