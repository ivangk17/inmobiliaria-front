"use client";

import Link from "next/link";
import { useInicio } from "./hooks/useInicio";
import { useCarrusel } from "@/lib/useCarrusel";
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyCard from "@/app/componentes/PropertyCard";
import { tiposPropiedad, operacionOptions } from "./utils/filtrosConfig";
import { SITE_URL } from "@/lib/site";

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

export default function InicioClient({ destacadasIniciales = null }) {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio(destacadasIniciales);
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedadesDestacadas);

  return (
    <main>
      {/* Schema.org JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        "name": "Fiore j. Folino Propiedades",
        "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
        "url": SITE_URL,
        "address": { "@type": "PostalAddress", "streetAddress": "Constitución 1100", "addressLocality": "San Fernando", "addressRegion": "Buenos Aires", "addressCountry": "AR" },
        "telephone": ["4746-2042", "47445787"],
        "email": "Fiorefolino_inmobiliaria@hotmail.com",
        "priceRange": "$$"
      }) }} />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Fondo de marca (navy + brillo azul + textura sutil) */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(65% 85% at 88% 8%, rgba(31,111,168,.34), transparent 58%), linear-gradient(120deg, #22405d 0%, #1a2e44 50%, #0f1e2e 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,.035) 0, rgba(255,255,255,.035) 1px, transparent 0, transparent 26px)",
          }}
        />

        <div className="relative z-[2] mx-auto max-w-screen-xl px-6 pt-24 pb-36 sm:pt-28">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-6 !text-white [&::before]:!bg-white/70 [&::after]:!bg-white/70">
              Más de 50 años en San Fernando
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Encontrá tu{" "}
              <em className="not-italic relative whitespace-nowrap">
                hogar ideal
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#1f6fa8] rounded-full" />
              </em>
              {" "}en Buenos Aires
            </h1>

            <p className="font-body text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
              Especialistas en <strong className="text-white font-semibold">venta y alquiler</strong> en San Fernando
              y zona norte. Asesoramiento personalizado y propiedades verificadas desde 1970.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/propiedades" className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold bg-white text-[#1a2e44] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,.18)]">
                Ver propiedades
              </Link>
              <Link href="/contacto" className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold bg-transparent text-white border border-white/50 transition hover:border-white hover:bg-white/10">
                Consulta gratuita
              </Link>
            </div>
          </div>
        </div>

        {/* Search bar (flotante, superpuesta) */}
        <div className="relative z-[2] mx-auto max-w-screen-xl px-6 -mt-24">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#e7e0d5] shadow-[0_18px_50px_rgba(26,46,68,.16)] p-5">
            <p className="font-display text-base font-semibold text-[#1c1917] mb-4">Búsqueda rápida</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="col-span-2 sm:col-span-1 lg:col-span-2">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#736b63] mb-1">Ubicación</label>
                <input
                  className="form-input"
                  name="ubicacion"
                  placeholder="San Fernando, Beccar, Victoria..."
                  value={filters.ubicacion || ""}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#736b63] mb-1">Tipo</label>
                <select className="form-input" name="tipo" value={filters.tipo || ""} onChange={handleInputChange}>
                  {tiposPropiedad.map(({ value, label, disabled }) => (
                    <option key={value} value={value} disabled={disabled}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#736b63] mb-1">Habitaciones</label>
                <input className="form-input" name="habitaciones" type="number" min="1" placeholder="Ej: 3" value={filters.habitaciones || ""} onChange={handleInputChange} />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#736b63] mb-1">Operación</label>
                <select className="form-input" name="operacion" value={filters.operacion || ""} onChange={handleInputChange}>
                  {operacionOptions.map(({ value, label, disabled }) => (
                    <option key={value} value={value} disabled={disabled}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button type="submit" className="btn-primary w-full justify-center">Buscar</button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="bg-[#1a2e44] text-white">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {[
              { value: "+50", label: "Años de trayectoria" },
              { value: "100%", label: "Propiedades verificadas" },
              { value: "San Fernando", label: "Zona de especialidad" },
            ].map(({ value, label }) => (
              <div key={label} className="py-7 text-center">
                <p className="font-display text-2xl font-bold text-white">{value}</p>
                <p className="font-body text-xs text-white/60 mt-1 tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Propiedades Destacadas ──────────────────────────── */}
      <section className="py-20 bg-[#f6f3ee]">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="text-center mb-12">
            <p className="section-eyebrow mb-4 justify-center">Selección especial</p>
            <h2 className="font-display text-4xl font-bold text-[#1c1917] mb-3">
              Propiedades Destacadas
            </h2>
            <p className="font-body text-[#736b63] max-w-xl mx-auto text-sm leading-relaxed">
              Una selección cuidada de las mejores oportunidades disponibles en San Fernando y alrededores.
            </p>
          </div>

          <LoadingAndError loading={loadingDestacadas} error={errorDestacadas} loadingClassName="text-center text-[#736b63] py-12" errorClassName="text-center text-red-600 py-12" />

          {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
            <div className="text-center py-12">
              <p className="font-body text-[#736b63] mb-4">Próximamente nuevas propiedades destacadas</p>
              <Link href="/propiedades" className="btn-primary">Ver todas las propiedades</Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedadesDestacadas.map((propiedad, index) => {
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
                  priority={index === 0}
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
                <em className="text-[#1f6fa8]">tu inmobiliaria de confianza</em>
              </h2>
              <p className="font-body text-[#736b63] leading-relaxed mb-6 text-sm">
                Con más de <strong className="text-[#1c1917]">50 años de experiencia</strong> en el mercado
                inmobiliario de Buenos Aires, conectamos familias con su hogar ideal.
                Cada propiedad que gestionamos pasa por un riguroso proceso de verificación.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Más de 50 años de trayectoria en zona norte",
                  "Atención personalizada en cada etapa",
                  "Propiedades verificadas y asesoramiento legal",
                  "Zona de especialidad: San Fernando y alrededores",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-[#1c1917]">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#1f6fa8] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path d="M5 12l5 5 9-9" />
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

            <div className="bg-[#1a2e44] rounded-2xl p-8 lg:p-10 flex flex-col gap-6">
              {[
                { value: "+50", label: "Años de trayectoria", sub: "Desde 1970 en el mercado" },
                { value: "100%", label: "Propiedades verificadas", sub: "Proceso de control riguroso" },
                { value: "San Fernando", label: "Zona de especialidad", sub: "y alrededores de Buenos Aires" },
              ].map(({ value, label, sub }) => (
                <div key={label} className="flex items-start gap-5 pb-6 border-b border-white/10 last:border-0 last:pb-0">
                  <p className="font-display text-3xl font-bold text-[#3b8fc9] w-24 flex-shrink-0 leading-none pt-1">{value}</p>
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
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(90% 140% at 100% 0%, rgba(31,111,168,.4), transparent 60%)", opacity: 0.7 }}
        />
        <div className="relative mx-auto max-w-screen-xl px-6 text-center">
          <p className="section-eyebrow mb-5 justify-center">Estamos para ayudarte</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            ¿Buscás tu próxima propiedad?
          </h2>
          <p className="font-body text-white/60 mb-10 max-w-xl mx-auto text-sm leading-relaxed">
            Contactanos hoy. Nuestro equipo te guía en cada paso del proceso, sin compromiso.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-10">
            {[
              { title: "Visitanos", desc: "Constitución 1100, San Fernando" },
              { title: "Llamanos", desc: "4746-2042 / 4744-5787" },
              { title: "Escribinos", desc: "Fiorefolino_inmobiliaria@hotmail.com" },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-xl border border-white/10 bg-white/[0.06] p-5">
                <p className="font-body text-sm font-semibold text-white mb-0.5">{title}</p>
                <p className="font-body text-xs text-white/55 break-words">{desc}</p>
              </div>
            ))}
          </div>
          <Link href="/contacto" className="btn-gold">
            Solicitar consulta gratuita
          </Link>
        </div>
      </section>
    </main>
  );
}
