"use client";
import Link from "next/link";
import Head from "next/head";

// Hooks
import { useInicio } from "./hooks/useInicio";
import { useCarrusel } from "./hooks/useCarrusel";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyCard from "@/app/componentes/PropertyCard";
import StyledLink from "@/app/componentes/StyledLink";
import Divider from "@/app/componentes/Divider";
import FormField from "@/app/componentes/FormField";
import Button from "@/app/componentes/Button";

// Utilidades
import { tiposPropiedad, operacionOptions } from "./utils/filtrosConfig";

// URL base del backend
const url = "https://inmobiliaria-back.onrender.com/";

export default function PageInicio() {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio();
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedadesDestacadas);

  const getImages = (propiedad) => {
    const images = [];
    if (propiedad.imagen && typeof propiedad.imagen === "string") {
      images.push(
        propiedad.imagen.startsWith("https://res.cloudinary.com")
          ? propiedad.imagen
          : propiedad.imagen.startsWith("/propiedades/")
          ? propiedad.imagen
          : propiedad.imagen.startsWith("/uploads/")
          ? `${url}${propiedad.imagen}`
          : "/propiedades/casa.png"
      );
    }
    if (propiedad.imagenes && Array.isArray(propiedad.imagenes)) {
      propiedad.imagenes.forEach((img, index) => {
        if (img && typeof img === "string") {
          images.push(
            img.startsWith("https://res.cloudinary.com")
              ? img
              : img.startsWith("/propiedades/")
              ? img
              : img.startsWith("/uploads/")
              ? `${url}${img}`
              : "/propiedades/casa.png"
          );
        }
      });
    }
    if (images.length === 0) {
      images.push("/propiedades/casa.png");
    }
    return images;
  };

  return (
    <>
      {/* HEAD con meta tags mejorados */}
      <Head>
        <title>Inicio - Fiore j. Folino Propiedades | Inmobiliaria San Fernando</title>
        <meta name="description" content="Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires. Más de 50 años de experiencia. Encuentra tu hogar ideal." />
        <meta name="keywords" content="inmobiliaria, propiedades, venta, alquiler, San Fernando, Buenos Aires, casas, departamentos" />
        <link rel="canonical" href="https://www.fiorejfolinopropiedades.ar/inicio" />
        <meta property="og:title" content="Fiore j. Folino Propiedades - Inmobiliaria San Fernando" />
        <meta property="og:description" content="Encuentra tu hogar ideal en San Fernando, Buenos Aires. Más de 50 años de experiencia en el mercado inmobiliario." />
        <meta property="og:url" content="https://www.fiorejfolinopropiedades.ar/inicio" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Fiore j. Folino Propiedades - Inmobiliaria San Fernando" />
        <meta name="twitter:description" content="Encuentra tu hogar ideal en San Fernando, Buenos Aires." />
      </Head>

      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateAgent",
            "name": "Fiore j. Folino Propiedades",
            "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
            "url": "https://www.fiorejfolinopropiedades.ar/inicio",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Constitución 1100",
              "addressLocality": "San Fernando",
              "addressRegion": "Buenos Aires",
              "addressCountry": "AR"
            },
            "telephone": ["4746-2042", "47445787"],
            "email": "Fiorefolino_inmobiliaria@hotmail.com",
            "areaServed": "Buenos Aires, Argentina",
            "priceRange": "$$"
          })
        }}
      />

      <main itemScope itemType="https://schema.org/WebPage">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 to-blue-100" itemProp="mainContentOfPage">
          <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-prose text-center">
              <h1 
                className="text-4xl font-bold text-gray-900 sm:text-5xl"
                itemProp="headline"
              >
                🏠 Encuentra tu{" "}
                <strong className="text-blue-600">hogar ideal</strong>{" "}
                en San Fernando, Buenos Aires
              </h1>
              <p 
                className="mt-6 text-lg text-gray-700 sm:text-xl leading-relaxed"
                itemProp="description"
              >
                Especialistas en <strong>venta y alquiler de propiedades</strong> en Buenos Aires. 
                Más de 50 años ayudando a familias a encontrar su hogar perfecto.
              </p>
              
              {/* Call to Action destacado */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <StyledLink 
                  href="/propiedades" 
                  className="text-lg px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  🔍 Ver Propiedades Disponibles
                </StyledLink>
                <StyledLink 
                  href="/contacto" 
                  variant="secondary" 
                  className="text-lg px-8 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  📞 Consulta Gratuita
                </StyledLink>
              </div>
            </div>

            {/* Formulario de búsqueda mejorado */}
            <div className="mt-12 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                🔍 Busca tu Propiedad Ideal
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4">
                <div className="flex-1 min-w-[180px]">
                  <FormField
                    label="📍 Ubicación"
                    name="ubicacion"
                    placeholder="Ej: San Fernando, Vicente López..."
                    value={filters.ubicacion}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex-1 min-w-[180px]">
                  <FormField
                    label="🏠 Tipo de Propiedad"
                    name="tipo"
                    type="select"
                    value={filters.tipo}
                    onChange={handleInputChange}
                    options={tiposPropiedad}
                  />
                </div>
                <div className="flex-1 min-w-[120px]">
                  <FormField
                    label="🛏️ Habitaciones"
                    name="habitaciones"
                    type="number"
                    min="1"
                    placeholder="Ej: 3"
                    value={filters.habitaciones}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex-1 min-w-[120px]">
                  <FormField
                    label="🚿 Baños"
                    name="banos"
                    type="number"
                    min="1"
                    placeholder="Ej: 2"
                    value={filters.banos}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex-1 min-w-[180px]">
                  <FormField
                    label="💰 Operación"
                    name="operacion"
                    type="select"
                    value={filters.operacion}
                    onChange={handleInputChange}
                    options={operacionOptions}
                  />
                </div>
                <div className="flex-1 min-w-[120px]">
                  <Button type="submit" className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700">
                    🔍 Buscar Ahora
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <Divider />

        {/* Sección de Propiedades Destacadas */}
        <section className="py-16 bg-white" itemScope itemType="https://schema.org/ItemList">
          <div className="mx-auto max-w-screen-xl px-4">
            <header className="text-center mb-12">
              <h2 
                className="text-3xl font-bold text-gray-900 mb-4"
                itemProp="name"
              >
                ⭐ Propiedades Destacadas en Buenos Aires
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Descubre nuestra selección de las mejores propiedades disponibles para 
                venta y alquiler, cuidadosamente elegidas por nuestro equipo de expertos.
              </p>
            </header>

            <LoadingAndError
              loading={loadingDestacadas}
              error={errorDestacadas}
              loadingClassName="text-center text-gray-600 py-12"
              errorClassName="text-center text-red-600 py-12"
            />
            
            {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">
                  📋 Próximamente nuevas propiedades destacadas
                </p>
                <StyledLink href="/propiedades">
                  Ver todas las propiedades disponibles
                </StyledLink>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
              {propiedadesDestacadas.map((propiedad, index) => {
                const images = getImages(propiedad);
                const currentIndex = currentImageIndices[propiedad._id] || 0;

                return (
                  <div key={propiedad._id} itemProp="itemListElement" itemScope itemType="https://schema.org/Product">
                    <PropertyCard
                      propiedad={propiedad}
                      images={images}
                      currentIndex={currentIndex}
                      onPrevImage={(e) => {
                        e.preventDefault();
                        handlePrevImage(propiedad._id, images.length);
                      }}
                      onNextImage={(e) => {
                        e.preventDefault();
                        handleNextImage(propiedad._id, images.length);
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {propiedadesDestacadas.length > 0 && (
              <div className="text-center mt-12">
                <StyledLink 
                  href="/propiedades" 
                  className="text-lg px-8 py-3 bg-blue-600 hover:bg-blue-700"
                >
                  Ver Todas las Propiedades ({propiedadesDestacadas.length}+ disponibles)
                </StyledLink>
              </div>
            )}
          </div>
        </section>

        <Divider />

        {/* Sección Sobre Nosotros */}
        <section className="py-16 bg-gray-50" itemScope itemType="https://schema.org/Organization">
          <div className="mx-auto max-w-screen-xl flex flex-col md:flex-row items-center px-6">
            <div className="lg:flex-grow md:w-1/2 lg:pr-12 md:pr-8 flex flex-col md:items-start md:text-left mb-12 md:mb-0 items-center text-center">
              <h2 
                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
                itemProp="name"
              >
                🏢 Fiore j. Folino Propiedades
                <br className="hidden lg:inline-block" />
                <span className="text-blue-600">Tu Inmobiliaria de Confianza</span>
              </h2>
              <div itemProp="description">
                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  Con más de <strong>50 años de experiencia</strong> en el mercado inmobiliario de Buenos Aires, 
                  nos especializamos en conectar a familias con su hogar ideal.
                </p>
                <ul className="mb-8 text-gray-700 space-y-2">
                  <li className="flex items-center">
                    ✅ <span className="ml-2">Más de 50 años de experiencia</span>
                  </li>
                  <li className="flex items-center">
                    ✅ <span className="ml-2">Especialistas en Buenos Aires</span>
                  </li>
                  <li className="flex items-center">
                    ✅ <span className="ml-2">Atención personalizada</span>
                  </li>
                  <li className="flex items-center">
                    ✅ <span className="ml-2">Propiedades verificadas</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <StyledLink 
                  href="/propiedades" 
                  className="text-lg px-6 py-3"
                >
                  🏠 Ver Propiedades
                </StyledLink>
                <StyledLink 
                  href="/contacto" 
                  variant="secondary" 
                  className="text-lg px-6 py-3"
                >
                  📞 Contactar Ahora
                </StyledLink>
              </div>
            </div>
            
            <div className="lg:max-w-lg lg:w-full md:w-1/2 w-full">
              <img
                className="object-cover object-center rounded-2xl shadow-xl w-full h-96"
                alt="Oficina de Fiore j. Folino Propiedades en San Fernando, Buenos Aires"
                src="/propiedades/casa2.jpg"
                loading="lazy"
                width="500"
                height="400"
              />
            </div>
          </div>
        </section>

        {/* Sección de Contacto Rápido */}
        <section className="py-16 bg-blue-600">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              📞 ¿Necesitas Ayuda para Encontrar tu Propiedad?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contáctanos y te ayudaremos a encontrar lo que buscas
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl mb-2">📍</div>
                <p className="text-white font-semibold">Visitanos</p>
                <p className="text-blue-100">Constitución 1100, San Fernando</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📞</div>
                <p className="text-white font-semibold">Llamanos</p>
                <p className="text-blue-100">4746-2042 / 47445787</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📧</div>
                <p className="text-white font-semibold">Escribinos</p>
                <p className="text-blue-100">Fiorefolino_inmobiliaria@hotmail.com</p>
              </div>
            </div>
            
            <Link 
              href="/contacto" 
              className="inline-block text-lg px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              💬 Consulta Gratuita Ahora
            </Link>
          </div>
        </section>

        <Divider />
      </main>
    </>
  );
}