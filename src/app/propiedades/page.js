import { Suspense } from "react";
import PropiedadesContent from "./PropiedadesContent";

export const metadata = {
  title: "Propiedades en Venta y Alquiler San Fernando - Fiore j. Folino | Inmobiliaria Buenos Aires",
  description: "Casas, departamentos y locales en San Fernando, Buenos Aires. Más de 50 años de experiencia. Propiedades verificadas. Consulta gratuita: 4746-2042",
  keywords: "propiedades San Fernando, casas venta San Fernando, departamentos alquiler Buenos Aires, terrenos venta, inmobiliaria San Fernando, Fiore Folino propiedades",
  alternates: {
    canonical: "https://www.fiorejfolinopropiedades.ar/propiedades",
  },
  openGraph: {
    title: "Propiedades en San Fernando - Fiore j. Folino Inmobiliaria",
    description: "Encontrá tu hogar ideal en San Fernando, Buenos Aires. Más de 50 años conectando familias con su casa soñada.",
    url: "https://www.fiorejfolinopropiedades.ar/propiedades",
    siteName: "Fiore j. Folino Propiedades",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propiedades en San Fernando - Fiore j. Folino",
    description: "Casas, departamentos y locales en San Fernando y alrededores.",
  },
};

export default function PropiedadesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListingPage",
            "name": "Propiedades en Venta y Alquiler - San Fernando, Buenos Aires",
            "description": "Casas, departamentos y terrenos en San Fernando, Buenos Aires.",
            "url": "https://www.fiorejfolinopropiedades.ar/propiedades",
            "provider": {
              "@type": "RealEstateAgent",
              "name": "Fiore j. Folino Propiedades",
              "telephone": "+54-11-4746-2042",
              "email": "Fiorefolino_inmobiliaria@hotmail.com",
            },
          }),
        }}
      />

      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="bg-[#1a2e44] py-10">
        <div className="mx-auto max-w-screen-xl px-6">
          <p className="section-eyebrow text-[#d4a843] mb-3" style={{ "--tw-ring-color": "#d4a843" }}>
            Catálogo completo
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            Propiedades disponibles
          </h1>
          <p className="font-body text-white/55 text-sm mt-2">
            Explorá nuestras opciones en San Fernando y alrededores.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-screen-xl px-6 py-10">
        <Suspense
          fallback={
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a2e44] mb-4" />
              <p className="font-body text-[#78716c] text-sm">Cargando propiedades...</p>
            </div>
          }
        >
          <PropiedadesContent />
        </Suspense>
      </div>
    </>
  );
}
