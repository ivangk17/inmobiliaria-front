"use client";

import Link from "next/link";
import { useInicio } from "./hooks/useInicio";
import { useCarrusel } from "./hooks/useCarrusel";
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyCard from "@/app/componentes/PropertyCard";
import { tiposPropiedad, operacionOptions } from "./utils/filtrosConfig";

function getImages(propiedad) {
  const images = [];
  const addImg = (img) => {
    if (!img || typeof img !== "string") return;
    if (img.startsWith("https://res.cloudinary.com") || img.startsWith("/propiedades/")) {
      images.push(img);
    }
  };
  addImg(propiedad.imagen);
  (propiedad.imagenes || []).forEach(addImg);
  if (images.length === 0) images.push("/propiedades/casa.png");
  return images;
}

export default function InicioClient() {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio();
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedadesDestacadas);

  return (
    <main>
      {/* Schema.org JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        "name": "Fiore j. Folino Propiedades",
        "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
        "url": "https://www.fiorejfolinopropiedades.ar",
        "address": { "@type": "PostalAddress", "streetAddress": "Constitución 1100", "addressLocality": "San Fernando", "addressRegion": "Buenos Aires", "addressCountry": "AR" },
        "telephone": ["4746-2042", "47445787"],
        "email": "Fiorefolino_inmobiliaria@hotmail.com",
        "priceRange": "$$"
      }) }} />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#f0ece4]">
        {/* Fondo decorativo */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, #1a2e44 0, #1a2e44 1px, transparent 0, transparent 50%)", backgroundSize: "24px 24px" }}
        />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#e8e2d8]/60 to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-screen-xl px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl animate-fade-up">
            <p className="section-eyebrow mb-6">50 años de trayectoria</p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1c1917] leading-[1.05] mb-6">
              Encontrá tu{" "}
              <em className="not-italic text-[#1a2e44] relative">
                hogar ideal
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#b8860b] rounded-full" />
              </em>
              {" "}en Buenos Aires
            </h1>

            <p className="font-body text-lg text-[#78716c] leading-relaxed mb-8 max-w-lg">
              Especialistas en <strong className="text-[#1c1917] font-semibold">venta y alquiler</strong> en San Fernando
              y alrededores. Asesoramiento personalizado desde 1970.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up-2">
              <Link href="/propiedades" className="btn-primary">
                Ver propiedades
              </Link>
              <Link href="/contacto" className="btn-secondary">
                Consulta gratuita
              </Link>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-14 animate-fade-up-3">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-[#e7e0d5] shadow-[0_4px_24px_rgba(26,46,68,0.07)] p-5">
              <p className="font-display text-base font-semibold text-[#1c1917] mb-4">Búsqueda rápida</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="col-span-2 sm:col-span-1 lg:col-span-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">Ubicación</label>
                  <input
                    className="form-input"
                    name="ubicacion"
                    placeholder="San Fernando, Vicente López..."
                    value={filters.ubicacion || ""}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">Tipo</label>
                  <select className="form-input" name="tipo" value={filters.tipo || ""} onChange={handleInputChange}>
                    {tiposPropiedad.map(({ value, label, disabled }) => (
                      <option key={value} value={value} disabled={disabled}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">Habitaciones</label>
                  <input className="form-input" name="habitaciones" type="number" min="1" placeholder="Ej: 3" value={filters.habitaciones || ""} onChange={handleInputChange} />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">Operación</label>
                  <select className="form-input" name="operacion" value={filters.operacion || ""} onChange={handleInputChange}>
                    {operacionOptions.map(({ value, label, disabled }) => (
                      <option key={value} value={value} disabled={disabled}>{label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button type="submit" className="btn-primary w-full">Buscar</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="bg-[#1a2e44] text-white">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {[
              { value: "+50", label: "Años de experiencia" },
              { value: "100%", label: "Propiedades verificadas" },
              { value: "San Fernando", label: "Zona de especialidad" },
            ].map(({ value, label }) => (
              <div key={label} className="py-5 text-center">
                <p className="font-display text-2xl font-bold text-[#d4a843]">{value}</p>
                <p className="font-body text-xs text-white/60 mt-0.5 tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Propiedades Destacadas ──────────────────────────── */}
      <section className="py-20 bg-[#f5f2ed]">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="text-center mb-12">
            <p className="section-eyebrow mb-4">Selección especial</p>
            <h2 className="font-display text-4xl font-bold text-[#1c1917] mb-3">
              Propiedades Destacadas
            </h2>
            <p className="font-body text-[#78716c] max-w-xl mx-auto text-sm leading-relaxed">
              Una selección cuidadosa de las mejores opciones disponibles en San Fernando y alrededores.
            </p>
          </div>

          <LoadingAndError loading={loadingDestacadas} error={errorDestacadas} loadingClassName="text-center text-[#78716c] py-12" errorClassName="text-center text-red-600 py-12" />

          {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
            <div className="text-center py-12">
              <p className="font-body text-[#78716c] mb-4">Próximamente nuevas propiedades destacadas</p>
              <Link href="/propiedades" className="btn-primary">Ver todas las propiedades</Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedadesDestacadas.map((propiedad) => {
              const images = getImages(propiedad);
              const currentIndex = currentImageIndices[propiedad._id] || 0;
              return (
                <PropertyCard
                  key={propiedad._id}
                  propiedad={propiedad}
                  images={images}
                  currentIndex={currentIndex}
                  onPrevImage={(e) => { e.preventDefault(); handlePrevImage(propiedad._id, images.length); }}
                  onNextImage={(e) => { e.preventDefault(); handleNextImage(propiedad._id, images.length); }}
                />
              );
            })}
          </div>

          {propiedadesDestacadas.length > 0 && (
            <div className="text-center mt-12">
              <Link href="/propiedades" className="btn-secondary">
                Ver todas las propiedades disponibles
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── Sobre Nosotros ──────────────────────────────────── */}
      <section className="py-20 bg-white border-t border-[#e7e0d5]">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-eyebrow mb-5">Quiénes somos</p>
              <h2 className="font-display text-4xl font-bold text-[#1c1917] leading-tight mb-6">
                Fiore j. Folino Propiedades,{" "}
                <em className="text-[#1a2e44]">tu inmobiliaria de confianza</em>
              </h2>
              <p className="font-body text-[#78716c] leading-relaxed mb-6 text-sm">
                Con más de <strong className="text-[#1c1917]">50 años de experiencia</strong> en el mercado
                inmobiliario de Buenos Aires, nos especializamos en conectar familias con su hogar ideal.
                Cada propiedad que gestionamos pasa por un riguroso proceso de verificación.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Más de 50 años de trayectoria en Buenos Aires",
                  "Atención personalizada en cada etapa",
                  "Propiedades verificadas y asesoramiento legal",
                  "Zona de especialidad: San Fernando y alrededores",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-[#1c1917]">
                    <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-[#b8860b]/15 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-[#b8860b]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/propiedades" className="btn-primary">Ver propiedades</Link>
                <Link href="/contacto" className="btn-secondary">Contactar ahora</Link>
              </div>
            </div>

            <div className="bg-[#1a2e44] rounded-lg p-8 lg:p-10 flex flex-col gap-6">
              {[
                { value: "+50", label: "Años de trayectoria", sub: "Desde 1970 en el mercado" },
                { value: "100%", label: "Propiedades verificadas", sub: "Proceso de control riguroso" },
                { value: "San Fernando", label: "Zona de especialidad", sub: "y alrededores de Buenos Aires" },
              ].map(({ value, label, sub }) => (
                <div key={label} className="flex items-start gap-5 pb-6 border-b border-white/10 last:border-0 last:pb-0">
                  <p className="font-display text-3xl font-bold text-[#d4a843] w-24 flex-shrink-0 leading-none pt-1">{value}</p>
                  <div>
                    <p className="font-body text-sm font-semibold text-white leading-snug">{label}</p>
                    <p className="font-body text-xs text-white/45 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Final ───────────────────────────────────────── */}
      <section className="py-20 bg-[#1a2e44] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: "repeating-linear-gradient(-45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }}
        />
        <div className="relative mx-auto max-w-screen-xl px-6 text-center">
          <p className="section-eyebrow text-[#d4a843] mb-5" style={{ "--tw-ring-color": "#d4a843" }}>
            Estamos para ayudarte
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            ¿Necesitás encontrar tu propiedad ideal?
          </h2>
          <p className="font-body text-white/60 mb-10 max-w-xl mx-auto text-sm leading-relaxed">
            Contáctanos hoy. Nuestro equipo te guiará en cada paso del proceso, sin compromiso.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-10">
            {[
              { icon: "📍", title: "Visitanos", desc: "Constitución 1100, San Fernando" },
              { icon: "📞", title: "Llamanos", desc: "4746-2042 / 47445787" },
              { icon: "📧", title: "Escribinos", desc: "Fiorefolino_inmobiliaria@hotmail.com" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="text-center">
                <p className="text-2xl mb-1">{icon}</p>
                <p className="font-body text-sm font-semibold text-white mb-0.5">{title}</p>
                <p className="font-body text-xs text-white/50">{desc}</p>
              </div>
            ))}
          </div>
          <Link href="/contacto" className="btn-gold">
            Consulta gratuita ahora
          </Link>
        </div>
      </section>
    </main>
  );
}
