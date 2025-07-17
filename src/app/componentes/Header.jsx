"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Header() {
  const { user, token, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Manejar el logout y redirigir
  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.push("/"); // Redirigir al inicio después de cerrar sesión
  };

  return (
    <>
      {/* Schema.org JSON-LD para el header */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Fiore j. Folino Propiedades",
            "alternateName": "Fiore Folino Inmobiliaria",
            "url": "https://www.fiorejfolinopropiedades.ar/",
            "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.fiorejfolinopropiedades.ar/propiedades?q={search_term_string}",
              "query-input": "required name=search_term_string"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Fiore j. Folino Propiedades",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.fiorejfolinopropiedades.ar/logo.png"
              }
            }
          })
        }}
      />

      <header 
        className="bg-white border-b border-gray-200 shadow-lg sticky top-0 z-50" 
        itemScope 
        itemType="https://schema.org/WPHeader"
      >
        <div className="container mx-auto px-4 h-20 flex justify-between items-center">
          
          {/* Logo y nombre de la empresa */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            itemProp="url"
          >
            <Image
              src="/logo.png" 
              alt="Logo de Fiore j. Folino Propiedades - Inmobiliaria en San Fernando, Buenos Aires"
              width={200} 
              height={40} 
              className="h-10 w-auto"
              priority
              itemProp="logo"
            />
          </Link>

          {/* Información de contacto rápido - Desktop */}
          <div className="hidden lg:flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <span>📍</span>
              <span itemProp="address">San Fernando, Buenos Aires</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>📞</span>
              <a 
                href="tel:47462042" 
                className="hover:text-blue-600 transition"
                itemProp="telephone"
              >
                4746-2042
              </a>
            </div>
          </div>

          {/* Botón hamburguesa para móviles */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menú de navegación"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>

          {/* Navegación principal */}
          <nav
            className={`${
              isOpen ? "block" : "hidden"
            } md:flex absolute md:static top-20 left-0 w-full md:w-auto bg-white md:bg-transparent shadow-xl md:shadow-none border-t md:border-t-0 border-gray-200 z-40`}
            itemScope
            itemType="https://schema.org/SiteNavigationElement"
          >
            <div className="flex flex-col md:flex-row md:items-center md:space-x-8 p-6 md:p-0">
              
              {/* Enlaces de navegación públicos */}
              <Link
                href="/"
                className="block py-3 md:py-2 text-gray-700 hover:text-blue-600 transition font-medium border-b md:border-b-0 border-gray-100"
                onClick={() => setIsOpen(false)}
                itemProp="url"
              >
                🏠 Inicio
              </Link>
              
              <Link
                href="/propiedades"
                className="block py-3 md:py-2 text-gray-700 hover:text-blue-600 transition font-medium border-b md:border-b-0 border-gray-100"
                onClick={() => setIsOpen(false)}
                itemProp="url"
              >
                🏘️ Propiedades
              </Link>
              
              <Link
                href="/contacto"
                className="block py-3 md:py-2 text-gray-700 hover:text-blue-600 transition font-medium border-b md:border-b-0 border-gray-100"
                onClick={() => setIsOpen(false)}
                itemProp="url"
              >
                📞 Contacto
              </Link>

              {/* Botón de acción principal */}
              <div className="mt-4 md:mt-0">
                <Link
                  href="/contacto"
                  className="block md:inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-center shadow-md hover:shadow-lg"
                  onClick={() => setIsOpen(false)}
                >
                  💬 Consulta Gratis
                </Link>
              </div>

              {/* Enlaces de administración (solo para usuarios autenticados) */}
              {token && (
                <div className="mt-6 md:mt-0 pt-6 md:pt-0 border-t md:border-t-0 border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0">
                    <Link
                      href="/admin"
                      className="block py-2 px-4 text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      🛠️ Panel Admin
                    </Link>
                    
                    <Link
                      href="/admin/crear"
                      className="block py-2 px-4 text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      ➕ Crear Propiedad
                    </Link>
                    
                    <button
                      onClick={handleLogout}
                      className="block w-full md:w-auto py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-medium"
                    >
                      🚪 Cerrar Sesión
                    </button>
                  </div>
                </div>
              )}

              {/* Información de contacto móvil */}
              <div className="mt-6 pt-6 border-t border-gray-200 md:hidden">
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <span>📍</span>
                    <span>Constitución 1100, San Fernando</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>📞</span>
                    <a 
                      href="tel:47462042" 
                      className="hover:text-blue-600 transition"
                    >
                      4746-2042 / 47445787
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>📧</span>
                    <a 
                      href="mailto:Fiorefolino_inmobiliaria@hotmail.com" 
                      className="hover:text-blue-600 transition text-xs"
                    >
                      Fiorefolino_inmobiliaria@hotmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>

        {/* Overlay para cerrar menú móvil */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-25 z-30 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </header>
    </>
  );
}