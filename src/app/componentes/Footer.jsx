import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      {/* Separador visual */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      
      <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white" itemScope itemType="https://schema.org/Organization">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          
          {/* Sección principal del footer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            
            {/* Columna 1: Logo y descripción */}
            <div className="text-center md:text-left">
              <div className="flex justify-center md:justify-start mb-4">
                <Image
                  src="/logo.png"
                  alt="Logo de Fiore j. Folino Propiedades - Inmobiliaria en San Fernando"
                  width={200}
                  height={40}
                  className="filter brightness-0 invert"
                />
              </div>
              <p className="text-gray-300 text-sm leading-relaxed" itemProp="description">
                <strong itemProp="name">Fiore j. Folino Propiedades</strong> - Tu inmobiliaria de confianza en San Fernando, Buenos Aires. 
                Más de 50 años conectando familias con su hogar ideal.
              </p>
            </div>

            {/* Columna 2: Contacto */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold mb-4 text-blue-400">📞 Contacto</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <p className="flex items-center justify-center md:justify-start">
                    <span className="mr-2">📍</span>
                    <span itemProp="streetAddress">Constitución 1100</span>, 
                    <span itemProp="addressLocality"> San Fernando</span>, 
                    <span itemProp="addressRegion"> Buenos Aires</span>
                  </p>
                </div>
                <p className="flex items-center justify-center md:justify-start">
                  <span className="mr-2">📞</span>
                  <a href="tel:47462042" className="hover:text-blue-400 transition" itemProp="telephone">
                    4746-2042
                  </a>
                  <span className="mx-1">/</span>
                  <a href="tel:47445787" className="hover:text-blue-400 transition" itemProp="telephone">
                    47445787
                  </a>
                </p>
                <p className="flex items-center justify-center md:justify-start">
                  <span className="mr-2">📧</span>
                  <a 
                    href="mailto:Fiorefolino_inmobiliaria@hotmail.com" 
                    className="hover:text-blue-400 transition break-all"
                    itemProp="email"
                  >
                    Fiorefolino_inmobiliaria@hotmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Columna 3: Enlaces rápidos */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold mb-4 text-blue-400">🔗 Enlaces Rápidos</h3>
              <nav className="space-y-2 text-sm">
                <Link 
                  href="/inicio" 
                  className="block text-gray-300 hover:text-blue-400 transition"
                >
                  🏠 Inicio
                </Link>
                <Link 
                  href="/propiedades" 
                  className="block text-gray-300 hover:text-blue-400 transition"
                >
                  🏘️ Propiedades
                </Link>
                <Link 
                  href="/contacto" 
                  className="block text-gray-300 hover:text-blue-400 transition"
                >
                  📞 Contacto
                </Link>
                <a 
                  href="https://www.fiorejfolinopropiedades.ar/" 
                  className="block text-gray-300 hover:text-blue-400 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🌐 Sitio Web
                </a>
              </nav>
            </div>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <p className="text-gray-400 text-sm text-center md:text-left">
                © {new Date().getFullYear()} <span itemProp="name">Fiore j. Folino Propiedades</span>. 
                Todos los derechos reservados.
              </p>

              {/* Enlaces legales */}
              <div className="flex space-x-4 text-xs text-gray-400">
                <span>🏢 Inmobiliaria Matriculada</span>
                <span>•</span>
                <span>📍 San Fernando, Buenos Aires</span>
              </div>
            </div>
          </div>

          {/* Schema.org JSON-LD adicional para el footer */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": "https://www.fiorejfolinopropiedades.ar/#organization",
                "name": "Fiore j. Folino Propiedades",
                "alternateName": "Fiore Folino Inmobiliaria",
                "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
                "url": "https://www.fiorejfolinopropiedades.ar/",
                "logo": "https://www.fiorejfolinopropiedades.ar/logo.png",
                "image": "https://www.fiorejfolinopropiedades.ar/logo.png",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Constitución 1100",
                  "addressLocality": "San Fernando",
                  "addressRegion": "Buenos Aires",
                  "postalCode": "1646",
                  "addressCountry": "AR"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": -34.4414,
                  "longitude": -58.5586
                },
                "telephone": ["+54-11-4746-2042", "+54-11-4744-5787"],
                "email": "Fiorefolino_inmobiliaria@hotmail.com",
                "priceRange": "$$",
                "currenciesAccepted": "ARS",
                "paymentAccepted": "Cash, Bank transfer",
                "openingHours": "Mo-Fr 09:00-18:00, Sa 09:00-13:00",
                "areaServed": {
                  "@type": "GeoCircle",
                  "geoMidpoint": {
                    "@type": "GeoCoordinates",
                    "latitude": -34.4414,
                    "longitude": -58.5586
                  },
                  "geoRadius": "50000"
                },
                "serviceArea": "Buenos Aires, Argentina",
                "makesOffer": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Venta de Propiedades",
                      "description": "Servicio de venta de casas, departamentos y terrenos"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Alquiler de Propiedades",
                      "description": "Servicio de alquiler de propiedades residenciales y comerciales"
                    }
                  }
                ],
                "sameAs": [
                  "https://www.fiorejfolinopropiedades.ar/"
                ]
              })
            }}
          />
        </div>
      </footer>
    </>
  );
}
