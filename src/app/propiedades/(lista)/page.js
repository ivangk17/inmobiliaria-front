import { Suspense } from "react";
import PropiedadesContent from "../PropiedadesContent";
import { SITE_URL } from "@/lib/site";
import { parseFiltros, filtrosToApiQuery, ordenarPropiedades } from "../utils/filtros";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API;

// El catálogo se resuelve en el server para que salga en el HTML inicial.
// Se pide ya filtrado según la URL: así un link compartido con filtros llega
// renderizado y el cliente no tiene que rehacer el fetch al hidratar.
// Si el backend no responde devolvemos null y el cliente reintenta.
//
// ⚠️ PAGINACIÓN: la respuesta es { items, total, page } con límite de 50 por
// página y acá se pide solo la primera. Con ~18 propiedades alcanza; al pasar
// de 50 el catálogo se trunca sin aviso y hay que implementar paginación real
// en la UI. No está implementado.
async function getPropiedades(filtros) {
  try {
    const res = await fetch(
      `${BACKEND_URL}/propiedades/propiedadesfiltros?${filtrosToApiQuery(filtros)}`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return null;
    // Se acepta el array plano viejo además de { items }: así no importa el
    // orden en que se deployen front y back.
    const data = await res.json();
    return ordenarPropiedades(Array.isArray(data) ? data : data.items ?? [], filtros.sortBy);
  } catch {
    return null;
  }
}

export const metadata = {
  title: "Propiedades en Venta y Alquiler San Fernando - Fiore j. Folino | Inmobiliaria Buenos Aires",
  description: "Casas, departamentos y locales en San Fernando, Buenos Aires. Más de 50 años de experiencia. Propiedades verificadas. Consulta gratuita: 4746-2042",
  keywords: "propiedades San Fernando, casas venta San Fernando, departamentos alquiler Buenos Aires, terrenos venta, inmobiliaria San Fernando, Fiore Folino propiedades",
  alternates: {
    canonical: `${SITE_URL}/propiedades`,
  },
  openGraph: {
    title: "Propiedades en San Fernando - Fiore j. Folino Inmobiliaria",
    description: "Encontrá tu hogar ideal en San Fernando, Buenos Aires. Más de 50 años conectando familias con su casa soñada.",
    url: `${SITE_URL}/propiedades`,
    siteName: "Fiore j. Folino Propiedades",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Propiedades en San Fernando - Fiore j. Folino",
    description: "Casas, departamentos y locales en San Fernando y alrededores.",
  },
};

export default async function PropiedadesPage({ searchParams }) {
  // Leer searchParams vuelve la ruta dinámica: es lo que permite renderizar el
  // listado en el server (con useSearchParams en el cliente, Next se saltea el
  // subárbol del Suspense al prerenderizar y el HTML sale vacío).
  const filtros = parseFiltros(new URLSearchParams(await searchParams).toString());
  const propiedadesIniciales = await getPropiedades(filtros);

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
            "url": `${SITE_URL}/propiedades`,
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
      <section className="border-b border-[#e7e0d5]">
        <div className="mx-auto max-w-screen-xl px-6 pt-14 pb-10 sm:pt-16">
          <p className="section-eyebrow mb-4">Catálogo completo</p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#1c1917] leading-[1.02]">
              Propiedades <em className="font-normal italic text-[#1f6fa8]">disponibles</em>
            </h1>
            <p className="font-body text-[#57534e] max-w-sm sm:text-right">
              Casas, departamentos, locales y terrenos en San Fernando y alrededores.
            </p>
          </div>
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
          <PropiedadesContent propiedadesIniciales={propiedadesIniciales} />
        </Suspense>
      </div>
    </>
  );
}
