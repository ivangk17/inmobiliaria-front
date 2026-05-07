"use client";

import Link from "next/link";
import { useContacto } from "./hooks/useContacto";
import FormField from "@/app/componentes/FormField.jsx";
import Button from "@/app/componentes/Button.jsx";

export default function ContactoClient() {
  const { formData, loading, status, handleChange, handleSubmit } = useContacto();

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contacto - Fiore j. Folino Propiedades",
            "description": "Contacta con Fiore j. Folino Propiedades, tu inmobiliaria de confianza en San Fernando, Buenos Aires.",
            "url": "https://www.fiorejfolinopropiedades.ar/contacto",
            "mainEntity": {
              "@type": "RealEstateAgent",
              "name": "Fiore j. Folino Propiedades",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Constitución 1100",
                "addressLocality": "San Fernando",
                "addressRegion": "Buenos Aires",
                "postalCode": "1646",
                "addressCountry": "AR"
              },
              "telephone": ["+54-11-4746-2042", "+54-11-4744-5787"],
              "email": "Fiorefolino_inmobiliaria@hotmail.com",
              "url": "https://www.fiorejfolinopropiedades.ar/",
              "openingHours": ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"],
              "areaServed": "Buenos Aires, Argentina"
            }
          })
        }}
      />

      <main>
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="relative bg-[#f0ece4] overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, #1a2e44 0, #1a2e44 1px, transparent 0, transparent 50%)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative mx-auto max-w-screen-xl px-6 py-20 sm:py-24 text-center">
            <p className="section-eyebrow mb-5">Estamos para ayudarte</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1c1917] leading-tight mb-5">
              Contactá con{" "}
              <em className="not-italic text-[#1a2e44]">Fiore j. Folino</em>
            </h1>
            <p className="font-body text-[#78716c] max-w-xl mx-auto text-base leading-relaxed mb-8">
              Tu inmobiliaria de confianza en <strong className="text-[#1c1917]">San Fernando, Buenos Aires</strong>.
              Más de 50 años ayudando a familias a encontrar su hogar ideal.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:47462042" className="btn-primary">
                Llamar: 4746-2042
              </a>
              <a href="mailto:Fiorefolino_inmobiliaria@hotmail.com" className="btn-secondary">
                Enviar email
              </a>
            </div>
          </div>
        </section>

        {/* ── Info cards ────────────────────────────────────────── */}
        <section className="py-16 bg-white border-t border-[#e7e0d5]">
          <div className="mx-auto max-w-screen-xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  label: "Oficina",
                  content: (
                    <>
                      <p className="font-body text-sm text-[#1c1917]">Constitución 1100</p>
                      <p className="font-body text-sm text-[#78716c]">San Fernando, Buenos Aires</p>
                      <p className="font-body text-sm text-[#78716c]">CP 1646 · Argentina</p>
                    </>
                  ),
                },
                {
                  label: "Teléfonos",
                  content: (
                    <div className="space-y-1">
                      <a href="tel:47462042" className="block font-body text-sm text-[#1a2e44] hover:text-[#b8860b] transition-colors font-medium">4746-2042</a>
                      <a href="tel:47445787" className="block font-body text-sm text-[#1a2e44] hover:text-[#b8860b] transition-colors font-medium">47445787</a>
                    </div>
                  ),
                },
                {
                  label: "Email",
                  content: (
                    <>
                      <a
                        href="mailto:Fiorefolino_inmobiliaria@hotmail.com"
                        className="font-body text-sm text-[#1a2e44] hover:text-[#b8860b] transition-colors break-all font-medium"
                      >
                        Fiorefolino_inmobiliaria@hotmail.com
                      </a>
                      <p className="font-body text-xs text-[#78716c] mt-2">Respuesta en menos de 24 h</p>
                    </>
                  ),
                },
              ].map(({ label, content }) => (
                <div
                  key={label}
                  className="p-6 bg-[#f5f2ed] rounded-lg border border-[#e7e0d5]"
                >
                  <p className="font-display text-xs font-semibold tracking-[0.12em] uppercase text-[#b8860b] mb-3">
                    {label}
                  </p>
                  {content}
                </div>
              ))}
            </div>

            {/* ── Map + Form ──────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* Map */}
              <div className="lg:col-span-3 rounded-lg overflow-hidden border border-[#e7e0d5] h-80 lg:h-full min-h-[340px]">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  title="Ubicación Fiore j. Folino Propiedades"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3290.4369887843222!2d-58.559115524291144!3d-34.44105354892566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bca562501a5cf3%3A0x3419514810f86870!2sConstituci%C3%B3n%201100%2C%20B1646CXV%20San%20Fernando%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1745108441783!5m2!1ses!2sar"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Form */}
              <div className="lg:col-span-2 bg-white rounded-lg border border-[#e7e0d5] p-7">
                <h2 className="font-display text-2xl font-bold text-[#1c1917] mb-1">
                  Envianos un mensaje
                </h2>
                <p className="font-body text-sm text-[#78716c] mb-6">
                  Completá el formulario y te contactamos para una{" "}
                  <strong className="text-[#1c1917]">consulta gratuita</strong>.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <FormField
                    label="Nombre completo"
                    name="name"
                    placeholder="Ej: Juan Pérez"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <FormField
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Ej: juan@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <FormField
                    label="Teléfono"
                    name="telefono"
                    type="tel"
                    placeholder="Ej: 11-1234-5678"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                  />
                  <FormField
                    label="¿En qué podemos ayudarte?"
                    name="message"
                    type="textarea"
                    placeholder="Tipo de propiedad, zona de interés, presupuesto..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary justify-center text-sm py-3"
                  >
                    {loading ? "Enviando..." : "Enviar consulta gratuita"}
                  </Button>
                  {status && (
                    <div
                      className={`p-3 rounded text-sm font-body ${
                        status.toLowerCase().includes("error")
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-green-50 text-green-700 border border-green-200"
                      }`}
                    >
                      {status}
                    </div>
                  )}
                </form>
                <p className="font-body text-xs text-[#78716c] mt-5">
                  Tu privacidad es importante. Tus datos solo se usan para responder tu consulta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────── */}
        <section className="py-16 bg-[#1a2e44] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(-45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative mx-auto max-w-screen-xl px-6 text-center">
            <p className="section-eyebrow text-[#d4a843] mb-5" style={{ "--tw-ring-color": "#d4a843" }}>
              Catálogo disponible
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              ¿Buscás tu hogar ideal en Buenos Aires?
            </h2>
            <p className="font-body text-white/60 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
              Con más de 50 años de experiencia, somos expertos en el mercado inmobiliario de
              San Fernando y alrededores.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/propiedades" className="btn-gold">
                Ver propiedades disponibles
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
