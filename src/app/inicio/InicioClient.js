"use client";

import Link from "next/link";
import Image from "next/image";
import { useInicio } from "./hooks/useInicio";
import { useCarrusel } from "@/lib/useCarrusel";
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

const VALORES = [
  { n: "01", title: "Trayectoria", desc: "Más de 50 años en el mercado inmobiliario de San Fernando, Beccar, Victoria y alrededores." },
  { n: "02", title: "Atención personal", desc: "Te atiende siempre alguien del equipo, en la oficina o por teléfono, de principio a fin." },
  { n: "03", title: "Propiedades verificadas", desc: "Revisamos la documentación de cada propiedad antes de publicarla y te asesoramos en lo legal." },
  { n: "04", title: "Conocimiento local", desc: "Sabemos qué se vende, a qué precio y en cuánto tiempo en cada zona del partido." },
];

const CONTACTO = [
  { title: "Oficina", desc: "Constitución 1100, San Fernando", href: "https://maps.google.com/?q=Constituci%C3%B3n+1100,+San+Fernando,+Buenos+Aires" },
  { title: "Teléfono", desc: "4746-2042 · 4744-5787", href: "tel:47462042" },
  { title: "Email", desc: "Fiorefolino_inmobiliaria@hotmail.com", href: "mailto:Fiorefolino_inmobiliaria@hotmail.com" },
];

function Arrow() {
  return (
    <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
  );
}

export default function InicioClient({ destacadasIniciales = null }) {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio(destacadasIniciales);
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedadesDestacadas);
  const heroProp = propiedadesDestacadas[0];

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
      <section className="relative overflow-hidden bg-[#0f1e2e]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 80% at 85% 10%, rgba(31,111,168,.38), transparent 60%), linear-gradient(160deg, #1d3550 0%, #12243a 55%, #0b1724 100%)",
          }}
        />

        <div className="relative mx-auto max-w-screen-xl px-6 pt-14 pb-40 sm:pt-20 lg:pt-20 lg:pb-44">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="animate-fade-up font-body text-sm text-white/70 mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#3b8fc9]" />
                San Fernando · desde 1970
              </p>

              <h1 className="animate-fade-up-2 font-display text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-semibold text-white leading-[1.02] tracking-[-0.03em] mb-7">
                Encontrá tu hogar en <em className="font-normal italic text-[#8cc4ea]">zona norte</em>
              </h1>

              <p className="animate-fade-up-3 font-body text-lg text-white/75 leading-relaxed mb-10 max-w-[34rem]">
                Venta y alquiler de casas, departamentos y locales en San Fernando y alrededores.
                Más de 50 años asesorando familias, con atención directa en nuestra oficina.
              </p>

              <div className="animate-fade-up-3 flex flex-col sm:flex-row gap-3">
                <Link href="/propiedades" className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold bg-white text-[#0f1e2e] transition duration-200 hover:bg-[#eef5fb] active:scale-[0.97]">
                  Ver propiedades
                  <Arrow />
                </Link>
                <a href="tel:47462042" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white border border-white/25 transition duration-200 hover:border-white/60 hover:bg-white/[0.06] active:scale-[0.97]">
                  Llamar al 4746-2042
                </a>
              </div>
            </div>

            {/* Foto del frente de la oficina (public/hero.jpg) */}
            <div className="lg:col-span-6 relative animate-fade-in">
              <div className="relative aspect-[4/3] rounded-[1.75rem] overflow-hidden ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
                <Image
                  src="/hero.jpg"
                  alt="Frente de la oficina de Fiore J. Folino Propiedades en Constitución 1100, San Fernando"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[50%_35%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1724]/50 via-transparent to-transparent" />
              </div>

              {heroProp && (
                <Link
                  href={`/propiedades/${heroProp._id}`}
                  className="group absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 rounded-2xl bg-white/95 backdrop-blur p-4 shadow-[0_20px_40px_-12px_rgba(11,23,36,.45)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="font-body text-xs text-[#736b63] mb-1 truncate">Destacada · {heroProp.ubicacion}</p>
                  <p className="font-display text-base font-semibold text-[#1c1917] leading-snug line-clamp-1 mb-1">{heroProp.titulo}</p>
                  <p className="font-body text-sm font-semibold text-[#1f6fa8] flex items-center gap-1">
                    Ver propiedad <Arrow />
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Búsqueda rápida (superpuesta al hero) ─────────────── */}
      <section className="relative z-[2] mx-auto max-w-screen-xl px-6 -mt-20" aria-label="Búsqueda rápida">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_30px_60px_-20px_rgba(15,30,46,.28),0_0_0_1px_rgba(26,46,68,.06)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-4 items-end">
            <div className="col-span-2 sm:col-span-3 lg:col-span-4">
              <label htmlFor="q-ubicacion" className="block text-xs font-medium text-[#57534e] mb-1.5">Ubicación</label>
              <input
                id="q-ubicacion"
                className="form-input !py-2.5"
                name="ubicacion"
                placeholder="San Fernando, Beccar, Victoria…"
                value={filters.ubicacion || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="q-tipo" className="block text-xs font-medium text-[#57534e] mb-1.5">Tipo</label>
              <select id="q-tipo" className="form-input !py-2.5" name="tipo" value={filters.tipo || ""} onChange={handleInputChange}>
                {tiposPropiedad.map(({ value, label, disabled }) => (
                  <option key={value} value={value} disabled={disabled}>{label}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="q-hab" className="block text-xs font-medium text-[#57534e] mb-1.5">Habitaciones</label>
              <input id="q-hab" className="form-input !py-2.5" name="habitaciones" type="number" min="1" placeholder="Ej: 3" value={filters.habitaciones || ""} onChange={handleInputChange} />
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="q-op" className="block text-xs font-medium text-[#57534e] mb-1.5">Operación</label>
              <select id="q-op" className="form-input !py-2.5" name="operacion" value={filters.operacion || ""} onChange={handleInputChange}>
                {operacionOptions.map(({ value, label, disabled }) => (
                  <option key={value} value={value} disabled={disabled}>{label}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-2">
              <button type="submit" className="btn-primary w-full justify-center !py-2.5">Buscar</button>
            </div>
          </div>
        </form>
      </section>

      {/* ── Propiedades Destacadas ──────────────────────────── */}
      <section className="pt-24 pb-24">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="section-eyebrow mb-4">Selección del mes</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1c1917] leading-[1.05]">
                Propiedades destacadas
              </h2>
            </div>
            <Link href="/propiedades" className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-[#1a2e44] hover:text-[#1f6fa8] transition-colors">
              Ver todo el catálogo <Arrow />
            </Link>
          </div>

          {loadingDestacadas && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Cargando propiedades destacadas">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-white ring-1 ring-[#1a2e44]/[0.06]">
                  <div className="skeleton aspect-[4/3]" />
                  <div className="p-5 space-y-3">
                    <div className="skeleton h-3 w-1/2 rounded" />
                    <div className="skeleton h-5 w-4/5 rounded" />
                    <div className="skeleton h-4 w-1/3 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {errorDestacadas && !loadingDestacadas && (
            <p className="font-body text-sm text-[#736b63] py-10" role="alert">
              No pudimos cargar las destacadas ahora mismo.{" "}
              <Link href="/propiedades" className="font-semibold text-[#1a2e44] underline underline-offset-4">Ver el catálogo completo</Link>
            </p>
          )}

          {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
            <div className="rounded-2xl border border-dashed border-[#cabfb0] py-14 px-6 text-center">
              <p className="font-display text-xl text-[#1c1917] mb-2">Estamos sumando nuevas destacadas</p>
              <p className="font-body text-sm text-[#736b63] mb-6">Mientras tanto, el catálogo completo está disponible.</p>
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
                  onPrevImage={() => handlePrevImage(propiedad._id, images.length)}
                  onNextImage={() => handleNextImage(propiedad._id, images.length)}
                  priority={index === 0}
                />
              );
            })}
            {propiedadesDestacadas.length > 0 && propiedadesDestacadas.length < 3 && (
              <Link
                href="/propiedades"
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#0f1e2e] p-8 min-h-[22rem] ${propiedadesDestacadas.length === 1 ? "sm:col-span-1 lg:col-span-2" : ""}`}
              >
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-80 group-hover:opacity-100"
                  style={{ background: "radial-gradient(80% 90% at 100% 0%, rgba(31,111,168,.45), transparent 65%)" }}
                />
                <p className="relative font-body text-sm text-white/60">Catálogo completo</p>
                <div className="relative">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-white leading-[1.05] mb-4 max-w-md">
                    Casas, departamentos, locales y terrenos en zona norte
                  </p>
                  <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#8cc4ea]">
                    Explorar propiedades <Arrow />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Sobre Nosotros ──────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <p className="section-eyebrow mb-5">Quiénes somos</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1c1917] leading-[1.05] mb-6">
                Una inmobiliaria de barrio, <em className="font-normal italic text-[#1f6fa8]">con medio siglo</em> de oficio
              </h2>
              <p className="font-body text-[#57534e] leading-relaxed mb-8 max-w-md">
                Desde 1970 trabajamos en San Fernando y zona norte. Conocemos cada barrio y a muchas
                de las familias que confiaron en nosotros para comprar, vender o alquilar.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/contacto" className="btn-primary">Hablemos</Link>
                <Link href="/propiedades" className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-[#1a2e44] hover:text-[#1f6fa8] transition-colors">
                  Ver propiedades <Arrow />
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-7 divide-y divide-[#e7e0d5] border-y border-[#e7e0d5]">
              {VALORES.map(({ n, title, desc }) => (
                <li key={n} className="group grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_1fr] gap-4 py-8">
                  <span className="font-display text-2xl sm:text-3xl text-[#cabfb0] transition-colors duration-300 group-hover:text-[#1f6fa8] [font-variant-numeric:tabular-nums]">{n}</span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1c1917] mb-2">{title}</h3>
                    <p className="font-body text-[#57534e] leading-relaxed max-w-lg">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── CTA Final ───────────────────────────────────────── */}
      <section className="py-24 bg-[#0f1e2e] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(70% 120% at 100% 0%, rgba(31,111,168,.35), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-screen-xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.05] mb-5">
                ¿Buscás tu próxima propiedad?
              </h2>
              <p className="font-body text-white/65 leading-relaxed max-w-md mb-8">
                Contanos qué necesitás y te armamos una búsqueda a medida. La primera consulta no tiene costo.
              </p>
              <Link href="/contacto" className="btn-gold !px-7 !py-3.5">
                Solicitar consulta gratuita
              </Link>
            </div>

            <ul className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
              {CONTACTO.map(({ title, desc, href }) => (
                <li key={title}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-5 transition-colors duration-200"
                  >
                    <span className="font-body text-sm text-white/50">{title}</span>
                    <span className="font-body text-base font-medium text-white break-all sm:break-normal group-hover:text-[#8cc4ea] transition-colors">{desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
