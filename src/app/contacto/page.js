"use client";

import Link from "next/link";
import Head from "next/head"; 

// Hooks
import { useContacto } from "./hooks/useContacto";

// Componentes
import FormField from "@/app/componentes/FormField.jsx";
import Button from "@/app/componentes/Button.jsx";
import ContactInfo from "@/app/componentes/ContactInfo.jsx";

export default function ContactoPage() {
  const { formData, loading, status, handleChange, handleSubmit } = useContacto();

  return (
    <>
      {/* HEAD con meta tags mejorados - AGREGAR ESTA SECCIÓN */}
      <Head>
        <title>Contacto - Fiore j. Folino Propiedades | Inmobiliaria San Fernando</title>
        <meta name="description" content="Contacta con Fiore j. Folino Propiedades, tu inmobiliaria de confianza en San Fernando, Buenos Aires. Teléfono: 4746-2042. Consulta gratuita." />
        <meta name="keywords" content="contacto, inmobiliaria, San Fernando, consulta gratuita, propiedades, Buenos Aires" />
        <link rel="canonical" href="https://www.fiorejfolinopropiedades.ar/contacto" />
        <meta property="og:title" content="Contacto - Fiore j. Folino Propiedades" />
        <meta property="og:description" content="Contacta con nuestra inmobiliaria en San Fernando. Consulta gratuita y asesoramiento personalizado." />
        <meta property="og:url" content="https://www.fiorejfolinopropiedades.ar/contacto" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Contacto - Fiore j. Folino Propiedades" />
        <meta name="twitter:description" content="Contacta con nuestra inmobiliaria en San Fernando." />
      </Head>

      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contacto - Fiore j. Folino Propiedades",
            "description": "Contacta con Fiore j. Folino Propiedades, tu inmobiliaria de confianza en San Fernando, Buenos Aires. Teléfono: 4746-2042",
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

      <main itemScope itemType="https://schema.org/WebPage">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16" itemProp="mainContentOfPage">
          <div className="container mx-auto px-4 text-center">
            <h1 
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              itemProp="headline"
            >
              📞 Contacta con{" "}
              <span className="text-blue-600">Fiore j. Folino Propiedades</span>
            </h1>
            <p 
              className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
              itemProp="description"
            >
              Tu inmobiliaria de confianza en <strong>San Fernando, Buenos Aires</strong>. 
              Más de 50 años ayudando a familias a encontrar su hogar ideal. 
              <strong>Consulta gratuita</strong> y asesoramiento personalizado.
            </p>
            
            {/* Quick Contact Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:47462042"
                className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl"
                itemProp="telephone"
              >
                📞 Llamar Ahora: 4746-2042
              </a>
              <a 
                href="mailto:Fiorefolino_inmobiliaria@hotmail.com"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
                itemProp="email"
              >
                📧 Enviar Email
              </a>
            </div>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🏢 Información de Contacto
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" itemScope itemType="https://schema.org/PostalAddress">
              {/* Dirección */}
              <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Nuestra Oficina</h3>
                <p className="text-gray-600" itemProp="streetAddress">
                  Constitución 1100
                </p>
                <p className="text-gray-600">
                  <span itemProp="addressLocality">San Fernando</span>, 
                  <span itemProp="addressRegion"> Buenos Aires</span>
                </p>
                <p className="text-gray-600" itemProp="postalCode">1646</p>
                <p className="text-gray-600" itemProp="addressCountry">Argentina</p>
              </div>

              {/* Teléfonos */}
              <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Teléfonos</h3>
                <div className="space-y-2">
                  <a 
                    href="tel:47462042" 
                    className="block text-blue-600 hover:text-blue-800 font-medium transition"
                    itemProp="telephone"
                  >
                    4746-2042
                  </a>
                  <a 
                    href="tel:47445787" 
                    className="block text-blue-600 hover:text-blue-800 font-medium transition"
                    itemProp="telephone"
                  >
                    47445787
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Email</h3>
                <a 
                  href="mailto:Fiorefolino_inmobiliaria@hotmail.com"
                  className="text-blue-600 hover:text-blue-800 font-medium transition break-all"
                  itemProp="email"
                >
                  Fiorefolino_inmobiliaria@hotmail.com
                </a>
                <p className="text-sm text-gray-500 mt-2">
                  Respuesta en menos de 24 horas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-16 bg-gray-50" itemScope itemType="https://schema.org/ContactPoint">
          <div className="container px-5 mx-auto flex sm:flex-nowrap flex-wrap">
            {/* Sección del Mapa y Datos de Contacto */}
            <ContactInfo />

            {/* Formulario de Contacto */}
            <div className="lg:w-2/5 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 px-8 mt-8 md:mt-0 rounded-xl shadow-xl">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  💬 Envíanos un Mensaje
                </h2>
                <p className="text-gray-600">
                  Completa el formulario y te contactaremos para una <strong>consulta gratuita</strong>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" itemScope itemType="https://schema.org/ContactForm">
                <FormField
                  label="Nombre Completo"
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
                  placeholder="Describe tu consulta: tipo de propiedad, zona de interés, presupuesto, etc."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                />
                
                <Button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                >
                  {loading ? "📤 Enviando..." : "📨 Enviar Consulta Gratuita"}
                </Button>
                
                {status && (
                  <div className={`p-3 rounded-lg text-sm ${
                    status.includes('error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {status}
                  </div>
                )}
              </form>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>🔒 Tu privacidad es importante:</strong> Tus datos están protegidos y solo los usaremos para contactarte sobre tu consulta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🏠 ¿Buscas Tu Hogar Ideal en Buenos Aires?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Con más de 50 años de experiencia, somos expertos en el mercado inmobiliario de San Fernando y alrededores
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🏘️</div>
                <h3 className="font-semibold mb-1">Amplio Catálogo</h3>
                <p className="text-blue-100 text-sm">Casas, departamentos y terrenos</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🤝</div>
                <h3 className="font-semibold mb-1">Asesoramiento Personalizado</h3>
                <p className="text-blue-100 text-sm">Te acompañamos en todo el proceso</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💰</div>
                <h3 className="font-semibold mb-1">Mejores Precios</h3>
                <p className="text-blue-100 text-sm">Oportunidades exclusivas</p>
              </div>
            </div>

            <Link 
              href="/propiedades"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
            >
              🔍 Ver Propiedades Disponibles
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}