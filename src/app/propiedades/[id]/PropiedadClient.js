"use client";

import { usePropiedad } from "../hooks/usePropiedad";
import LoadingAndError from "@/app/componentes/LoadingAndError";
import ImageModal from "@/app/componentes/ImageModal";
import ContactFormModal from "@/app/componentes/ContactFormModal";
import Link from "next/link";
import Image from "next/image";
import { SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/jsonLd";

function getImageSrc(img) {
  if (!img || typeof img !== "string") return "/propiedades/casa.png";
  if (img.startsWith("https://res.cloudinary.com") || img.startsWith("/propiedades/")) return img;
  return "/propiedades/casa.png";
}

const TIPO_LABELS = {
  venta: "En Venta",
  alquiler: "En Alquiler",
  fondo_comercio: "Fondo de Comercio",
};

function PriceBlock({ propiedad }) {
  const hasARG = propiedad.precioARG > 0;
  const hasDOL = propiedad.precioDOL > 0;
  const hasLegacy = !hasARG && !hasDOL && propiedad.precio > 0;
  const fmt = (n) => n.toLocaleString("es-AR");

  return (
    <div className="bg-[#0f1e2e] rounded-2xl p-6 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(90% 120% at 100% 0%, rgba(31,111,168,.4), transparent 60%)" }}
      />
      <p className="relative font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50 mb-3">
        Precio
      </p>
      {!hasARG && !hasDOL && !hasLegacy ? (
        <p className="relative font-display text-3xl font-semibold text-white [font-variant-numeric:tabular-nums]">Consultar</p>
      ) : (
        <div className="relative space-y-1">
          {hasARG && (
            <p className="font-display text-3xl font-semibold text-white [font-variant-numeric:tabular-nums]">
              ${fmt(propiedad.precioARG)}{" "}
              <span className="text-sm font-body font-normal text-white/50">ARS</span>
            </p>
          )}
          {hasDOL && (
            <p className="font-display text-3xl font-semibold text-white [font-variant-numeric:tabular-nums]">
              U$S {fmt(propiedad.precioDOL)}{" "}
              <span className="text-sm font-body font-normal text-white/50">USD</span>
            </p>
          )}
          {hasLegacy && (
            <p className="font-display text-3xl font-semibold text-white [font-variant-numeric:tabular-nums]">
              ${fmt(propiedad.precio)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function FeatureGrid({ propiedad }) {
  const tipoOp =
    propiedad.tipoOperacion?.toLowerCase() === "venta" ? "En venta" :
    propiedad.tipoOperacion?.toLowerCase() === "alquiler" ? "En alquiler" :
    propiedad.tipoOperacion?.toLowerCase() === "fondo_comercio" ? "Fondo de Comercio" :
    propiedad.enVenta !== undefined ? (propiedad.enVenta ? "En venta" : "En alquiler") : "—";

  const features = [
    { label: "Tipo", value: propiedad.tipo || "—" },
    { label: "Operación", value: tipoOp },
    { label: "Habitaciones", value: propiedad.habitaciones > 0 ? propiedad.habitaciones : "—" },
    { label: "Baños", value: propiedad.banos > 0 ? propiedad.banos : "—" },
    { label: "Superficie", value: propiedad.superficie > 0 ? `${propiedad.superficie} m²` : "—" },
    { label: "Garage", value: propiedad.garage ? "Sí" : "No" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {features.map(({ label, value }) => (
        <div key={label} className="bg-[#f6f3ee] rounded-xl p-4">
          <p className="font-body text-[10px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">{label}</p>
          <p className="font-body text-sm font-semibold text-[#1c1917]">{value}</p>
        </div>
      ))}
    </div>
  );
}

export default function PropiedadClient({ propiedadInicial }) {
  const {
    propiedad, activeTab, setActiveTab, showModal, setShowModal,
    contactForm, loading, status, showImageModal, setShowImageModal,
    currentImageIndex, allImages, handlePrevImage, handleNextImage,
    openImageModal, handleContactChange, handleContactSubmit,
  } = usePropiedad(propiedadInicial);

  if (!propiedad) return <LoadingAndError loading={true} />;

  const tipoLabel =
    TIPO_LABELS[propiedad.tipoOperacion?.toLowerCase()] ??
    (propiedad.enVenta ? "En Venta" : "En Alquiler");

  const isVenta = propiedad.tipoOperacion?.toLowerCase() === "venta" || propiedad.enVenta === true;

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            "name": propiedad.titulo,
            "description": propiedad.descripcion || `${propiedad.tipo} en ${propiedad.ubicacion}`,
            "url": `${SITE_URL}/propiedades/${propiedad._id}`,
            "image": propiedad.imagen || "/propiedades/casa.png",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": propiedad.ubicacion,
              "addressRegion": "Buenos Aires",
              "addressCountry": "AR",
            },
            "floorSize": { "@type": "QuantitativeValue", "value": propiedad.superficie, "unitCode": "MTK" },
            "numberOfRooms": propiedad.habitaciones,
            "numberOfBathroomsTotal": propiedad.banos,
            "offers": {
              "@type": "Offer",
              "priceCurrency": propiedad.precioARG ? "ARS" : "USD",
              "price": propiedad.precioARG || propiedad.precioDOL,
              "availability": "https://schema.org/InStock",
              "seller": { "@type": "RealEstateAgent", "name": "Fiore j. Folino Propiedades" },
            },
          }),
        }}
      />

      <div className="bg-[#f5f2ed] min-h-screen">
        {/* Back bar */}
        <div className="bg-white border-b border-[#e7e0d5]">
          <div className="mx-auto max-w-screen-xl px-6 py-3">
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-1.5 font-body text-sm text-[#78716c] hover:text-[#1a2e44] transition-colors"
              aria-label="Volver a la lista de propiedades"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Volver a propiedades
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-screen-xl px-6 py-10">
          {/* Title block */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`font-body text-[11px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-md ${
                  isVenta ? "bg-[#1f6fa8] text-white" : "bg-[#1a2e44] text-white"
                }`}
              >
                {tipoLabel}
              </span>
              {propiedad.destacada && (
                <span className="font-body text-[11px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-md bg-white text-[#1a2e44] ring-1 ring-[#e7e0d5]">
                  Destacada
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1c1917] leading-[1.05] mb-3">
              {propiedad.titulo}
            </h1>
            <div className="flex items-center gap-1.5 font-body text-sm text-[#78716c]">
              <svg className="w-4 h-4 flex-shrink-0 text-[#1f6fa8]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>{propiedad.ubicacion}</span>
              <span className="text-[#c8bfb2]">·</span>
              <span className="capitalize">{propiedad.tipo}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Left: Images + Details ───────────────────────── */}
            <div className="lg:col-span-2 space-y-6">
              {/* Main image */}
              <div
                className="relative cursor-pointer rounded-2xl overflow-hidden group"
                onClick={() => openImageModal(0)}
              >
                <div className="relative w-full aspect-[4/3] md:aspect-[16/10]">
                  <Image
                    src={getImageSrc(propiedad.imagen)}
                    alt={`${propiedad.titulo} - imagen principal`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-[#1a2e44]/0 group-hover:bg-[#1a2e44]/10 transition-colors duration-300" />
                {allImages.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-[#1a2e44]/70 text-white font-body text-xs px-3 py-1 rounded-md backdrop-blur-sm">
                    {allImages.length} fotos
                  </div>
                )}
              </div>

              {/* Gallery thumbnails */}
              {propiedad.imagenes?.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {propiedad.imagenes.slice(0, 7).map((img, i) => (
                    <div
                      key={i}
                      className="relative cursor-pointer rounded-xl overflow-hidden group"
                      onClick={() => openImageModal(i + 1)}
                    >
                      <div className="relative w-full aspect-[4/3]">
                        <Image
                          src={getImageSrc(img)}
                          alt={`${propiedad.titulo} - imagen ${i + 2}`}
                          fill
                          sizes="(max-width: 640px) 33vw, 160px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  ))}
                  {propiedad.imagenes.length > 7 && (
                    <div
                      className="relative cursor-pointer rounded-xl bg-[#ece6dc] flex items-center justify-center aspect-[4/3] hover:bg-[#e3dbcf] transition-colors"
                      onClick={() => openImageModal(8)}
                    >
                      <span className="font-body text-sm text-[#78716c] font-medium">+{propiedad.imagenes.length - 7}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Tabs */}
              <div className="bg-white rounded-2xl ring-1 ring-[#1a2e44]/[0.06]">
                <div className="flex border-b border-[#e7e0d5]">
                  {["detalles", "descripcion", "ubicacion"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-3.5 font-body text-sm font-medium transition-colors capitalize ${
                        activeTab === tab
                          ? "text-[#1a2e44] border-b-2 border-[#1f6fa8] -mb-px"
                          : "text-[#78716c] hover:text-[#1c1917]"
                      }`}
                    >
                      {{ detalles: "Detalles", descripcion: "Descripción", ubicacion: "Ubicación" }[tab]}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {activeTab === "detalles" && <FeatureGrid propiedad={propiedad} />}

                  {activeTab === "descripcion" && (
                    <p className="font-body text-sm text-[#1c1917] leading-relaxed">
                      {propiedad.descripcion || "No hay descripción disponible."}
                    </p>
                  )}

                  {activeTab === "ubicacion" && (
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#1f6fa8] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <p className="font-body text-sm font-semibold text-[#1c1917]">{propiedad.ubicacion}</p>
                        <p className="font-body text-xs text-[#78716c] mt-0.5">Buenos Aires, Argentina</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Right: Sidebar ───────────────────────────────── */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-4">
                <PriceBlock propiedad={propiedad} />

                <div className="bg-white rounded-2xl ring-1 ring-[#1a2e44]/[0.06] p-5">
                  <h3 className="font-display text-base font-semibold text-[#1c1917] mb-4">
                    ¿Te interesa?
                  </h3>
                  <p className="font-body text-sm text-[#78716c] mb-4 leading-relaxed">
                    Contactanos para más información sobre esta propiedad.
                  </p>
                  <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary w-full justify-center py-3"
                  >
                    Consultar esta propiedad
                  </button>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <a href="tel:47462042" className="btn-secondary text-xs justify-center py-2.5 text-center">
                      4746-2042
                    </a>
                    <a href="tel:47445787" className="btn-secondary text-xs justify-center py-2.5 text-center">
                      47445787
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e7e0d5] p-5">
                  <p className="font-body text-xs font-semibold uppercase tracking-wide text-[#1f6fa8] mb-3">
                    Nuestra oficina
                  </p>
                  <p className="font-body text-sm text-[#1c1917]">Constitución 1100, San Fernando</p>
                  <p className="font-body text-xs text-[#78716c] mt-1">Lun–Vie 9–18 h · Sáb 9–13 h</p>
                  <Link href="/contacto" className="btn-secondary text-xs inline-flex mt-3 px-4 py-2">
                    Ver cómo llegar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        images={allImages}
        currentIndex={currentImageIndex}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />
      <ContactFormModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        contactForm={contactForm}
        handleContactChange={handleContactChange}
        handleContactSubmit={handleContactSubmit}
        loading={loading}
        status={status}
        propiedad={propiedad}
      />
    </>
  );
}
