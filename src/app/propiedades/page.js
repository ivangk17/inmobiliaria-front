// app/propiedades/page.js
import { Suspense } from "react";
import PropiedadesContent from "./PropiedadesContent";

// Metadatos para SEO
export const metadata = {
  title: "Propiedades en Venta y Alquiler San Fernando - Fiore j. Folino | Inmobiliaria Buenos Aires",
  description: "🏠 Descubre casas, departamentos y locales en San Fernando, Buenos Aires. +20 años de experiencia inmobiliaria. Propiedades verificadas. Consulta gratuita 📞 4746-2042",
  keywords: "propiedades San Fernando, casas venta San Fernando, departamentos alquiler Buenos Aires, terrenos venta, inmobiliaria San Fernando, Fiore Folino propiedades",
  openGraph: {
    title: "Propiedades en San Fernando - Fiore j. Folino Inmobiliaria",
    description: "Encuentra tu hogar ideal en San Fernando, Buenos Aires. Más de 20 años conectando familias con su casa soñada.",
    url: "https://www.fiorejfolinopropiedades.ar/propiedades",
    siteName: "Fiore j. Folino Propiedades",
    type: "website"
  }
};

export default function PropiedadesPage() {
  return (
    <>
      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListingPage",
            "name": "Propiedades en Venta y Alquiler - San Fernando, Buenos Aires",
            "description": "Descubre casas, departamentos y terrenos en San Fernando, Buenos Aires.",
            "url": "https://www.fiorejfolinopropiedades.ar/propiedades",
            "provider": {
              "@type": "RealEstateAgent",
              "name": "Fiore j. Folino Propiedades",
              "telephone": "+54-11-4746-2042",
              "email": "Fiorefolino_inmobiliaria@hotmail.com"
            }
          })
        }}
      />
    <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">Propiedades</h2>
        <p className="mt-2 text-gray-500">Explora nuestras opciones de propiedades.</p>
      </header>
      <Suspense fallback={<p className="text-center text-gray-600 py-12">Cargando propiedades...</p>}>
        <PropiedadesContent />
      </Suspense>
    </div>
      </>
  );
}

