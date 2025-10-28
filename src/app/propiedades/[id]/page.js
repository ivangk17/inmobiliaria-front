"use client";

// Hooks
import { usePropiedad } from "../hooks/usePropiedad";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyDetails from "@/app/componentes/PropertyDetails";
import ImageModal from "@/app/componentes/ImageModal";
import ContactFormModal from "@/app/componentes/ContactFormModal";
import Button from "@/app/componentes/Button";

export default function PropiedadPage() {
  const {
    propiedad,
    activeTab,
    setActiveTab,
    showModal,
    setShowModal,
    contactForm,
    loading,
    status,
    showImageModal,
    setShowImageModal,
    currentImageIndex,
    allImages,
    handlePrevImage,
    handleNextImage,
    openImageModal,
    handleContactChange,
    handleContactSubmit,
  } = usePropiedad();

  if (!propiedad) {
    return <LoadingAndError loading={true} />;
  }

  // Función para obtener URL de imagen (mantener consistencia)
  const getImageSrc = (img) => {
    if (!img || typeof img !== "string") {
      return "/propiedades/casa.png";
    }
    if (img.startsWith("https://res.cloudinary.com")) {
      return img;
    }
    if (img.startsWith("/propiedades/")) {
      return img;
    }
    if (img.startsWith("/uploads/")) {
      const url = "https://inmobiliaria-back.onrender.com";
      return `${url}${img}`;
    }
    return "/propiedades/casa.png";
  };

  // Función para renderizar los precios
  const renderPriceSection = () => {
    const hasARG = propiedad.precioARG && propiedad.precioARG > 0;
    const hasDOL = propiedad.precioDOL && propiedad.precioDOL > 0;
    const hasLegacyPrice = propiedad.precio && propiedad.precio > 0;

    if (!hasARG && !hasDOL && !hasLegacyPrice) {
      return (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">Precio</h3>
              <p className="text-3xl font-bold">💬 Consultar</p>
              <p className="text-blue-100 text-sm mt-1">
                Contactanos para más información
              </p>
            </div>
            <div className="text-6xl opacity-20">💰</div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 rounded-2xl shadow-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {hasARG && hasDOL ? "Precios" : "Precio"}
            </h3>
            <div className="space-y-1">
              {hasARG && (
                <p className="text-2xl font-bold">
                  💰 ${propiedad.precioARG.toLocaleString("es-AR")} ARS
                </p>
              )}
              {hasDOL && (
                <p className="text-2xl font-bold">
                  💵 U$S {propiedad.precioDOL.toLocaleString("es-AR")} USD
                </p>
              )}
              {hasLegacyPrice && !hasARG && !hasDOL && (
                <p className="text-2xl font-bold">
                  💲 ${propiedad.precio.toLocaleString("es-AR")}
                </p>
              )}
            </div>
          </div>
          <div className="text-6xl opacity-20">💎</div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header con botón de regreso */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => window.history.back()}
            className="group flex items-center gap-2 bg-white hover:bg-gray-50 px-4 py-2 rounded-xl shadow-md border border-gray-200 transition-all duration-200 hover:shadow-lg"
          >
            <svg
              className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-gray-700 group-hover:text-blue-600 font-medium">
              Volver
            </span>
          </button>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                (propiedad.tipoOperacion && String(propiedad.tipoOperacion).toLowerCase() === 'venta') || propiedad.enVenta === true
                  ? "bg-green-100 text-green-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {propiedad.tipoOperacion ? (
                String(propiedad.tipoOperacion).toLowerCase() === 'venta' ? '🏷️ En Venta' :
                String(propiedad.tipoOperacion).toLowerCase() === 'alquiler' ? '🏠 En Alquiler' :
                String(propiedad.tipoOperacion).toLowerCase() === 'fondo_comercio' ? '🏬 Fondo de Comercio' : null
              ) : (
                // Legacy fallback
                propiedad.enVenta !== undefined ? (propiedad.enVenta ? '🏷️ En Venta' : '🏠 En Alquiler') : null
              )}
            </span>
            {propiedad.destacada && (
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                ⭐ Destacada
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            {propiedad.titulo}
          </h1>
          <div className="flex items-center gap-4 text-gray-600">
            <span className="flex items-center gap-1">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              {propiedad.ubicacion}
            </span>
            <span className="text-gray-400">•</span>
            <span className="capitalize font-medium">{propiedad.tipo}</span>
          </div>
        </div>

        {/* Layout principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda - Imágenes */}
          <div className="lg:col-span-2">
            {/* Imagen principal */}
            <div
              className="relative group mb-6 cursor-pointer"
              onClick={() => openImageModal(0)}
            >
              <img
                alt="Propiedad"
                className="w-full h-72 md:h-80 object-cover rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
                src={getImageSrc(propiedad.imagen)}
                onError={(e) => {
                  e.target.src = "/propiedades/casa.png";
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-2xl flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                  Ver imagen completa
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                📸 {allImages.length}{" "}
                {allImages.length === 1 ? "foto" : "fotos"}
              </div>
            </div>

            {/* Galería de imágenes adicionales */}
            {propiedad.imagenes && propiedad.imagenes.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  🖼️ Galería de Imágenes
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {propiedad.imagenes.slice(0, 8).map((img, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer"
                      onClick={() => openImageModal(index + 1)}
                    >
                      <img
                        alt={`Imagen adicional ${index + 1}`}
                        className="w-full h-24 md:h-32 object-cover rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
                        src={getImageSrc(img)}
                        onError={(e) => {
                          e.target.src = "/propiedades/casa.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </div>
                    </div>
                  ))}
                  {propiedad.imagenes.length > 8 && (
                    <div
                      className="w-full h-24 md:h-32 bg-gray-100 rounded-xl shadow-md flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
                      onClick={() => openImageModal(9)}
                    >
                      <span className="text-gray-600 font-medium">
                        +{propiedad.imagenes.length - 8}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Detalles de la propiedad */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <PropertyDetails
                propiedad={propiedad}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            </div>
          </div>

          {/* Columna derecha - Información y contacto */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Sección de precio */}
              {renderPriceSection()}

              {/* Características rápidas */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  🏠 Características
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🛏️</span>
                    <div>
                      <p className="text-sm text-gray-500">Habitaciones</p>
                      <p className="font-semibold">{propiedad.habitaciones}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🚿</span>
                    <div>
                      <p className="text-sm text-gray-500">Baños</p>
                      <p className="font-semibold">{propiedad.banos}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📐</span>
                    <div>
                      <p className="text-sm text-gray-500">Superficie</p>
                      <p className="font-semibold">{propiedad.superficie} m²</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {propiedad.garage ? "🚗" : "🚫"}
                    </span>
                    <div>
                      <p className="text-sm text-gray-500">Garage</p>
                      <p className="font-semibold">
                        {propiedad.garage ? "Sí" : "No"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botón de contacto */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  📞 ¿Te interesa?
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Contactanos para más información sobre esta propiedad
                </p>
                <Button
                  onClick={() => setShowModal(true)}
                  variant="blue"
                  className="w-full py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  💬 Contactar Ahora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modales */}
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
        propiedad={propiedad} // ← AGREGAR ESTA LÍNEA
      />
    </div>
  );
}