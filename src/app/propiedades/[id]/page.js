"use client";

// Hooks
import { usePropiedad } from "../hooks/usePropiedad";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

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
    return <p className="text-center text-gray-600">Cargando...</p>;
  }

  return (
    <section className="text-gray-600 body-font overflow-hidden relative">
      <button
        onClick={() => window.history.back()}
        className="absolute top-4 left-4 bg-gray-200 hover:bg-gray-300 p-2 rounded-full shadow-md"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 12H3M3 12L10 5M3 12L10 19"
            stroke="#000000"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">
              PROPIEDAD
            </h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">
              {propiedad.titulo}
            </h1>

            <div className="flex mb-4">
              <button
                onClick={() => setActiveTab("descripcion")}
                className={`flex-grow py-2 text-lg px-1 ${
                  activeTab === "descripcion"
                    ? "text-indigo-500 border-b-2 border-indigo-500"
                    : "border-b-2 border-gray-300"
                }`}
              >
                Descripción
              </button>
              <button
                onClick={() => setActiveTab("detalles")}
                className={`flex-grow py-2 text-lg px-1 ${
                  activeTab === "detalles"
                    ? "text-indigo-500 border-b-2 border-indigo-500"
                    : "border-b-2 border-gray-300"
                }`}
              >
                Detalles
              </button>
            </div>

            {activeTab === "descripcion" ? (
              <p className="leading-relaxed mb-4">
                {propiedad.descripcion ||
                  `Esta propiedad es ideal para quienes buscan ${propiedad.tipo} en ${propiedad.ubicacion}. Cuenta con todas las comodidades necesarias.`}
              </p>
            ) : (
              <div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Habitaciones</span>
                  <span className="ml-auto text-gray-900">
                    {propiedad.habitaciones}
                  </span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Baños</span>
                  <span className="ml-auto text-gray-900">{propiedad.banos}</span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Garage</span>
                  <span className="ml-auto text-gray-900">
                    {propiedad.garage ? "Sí" : "No"}
                  </span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Superficie</span>
                  <span className="ml-auto text-gray-900">
                    {propiedad.superficie} m²
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:w-1/2 w-full flex flex-col items-center">
            <img
              alt="Propiedad"
              className="lg:w-full w-full lg:h-auto h-64 object-cover object-center rounded mb-4 cursor-pointer"
              src={
                propiedad.imagen &&
                typeof propiedad.imagen === "string" &&
                propiedad.imagen.startsWith("/propiedades/")
                  ? propiedad.imagen
                  : propiedad.imagen && typeof propiedad.imagen === "string"
                  ? `${BACKEND_URL}${propiedad.imagen}`
                  : "/propiedades/casa.png"
              }
              onError={(e) => {
                e.target.src = "/propiedades/casa.png";
              }}
              onClick={() => openImageModal(0)}
            />

            {/* Galería de Imágenes Adicionales */}
            {propiedad.imagenes && propiedad.imagenes.length > 0 && (
              <div className="w-full max-w-md mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Galería de Imágenes
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {propiedad.imagenes.map((img, index) => (
                    <img
                      key={index}
                      alt={`Imagen adicional ${index + 1}`}
                      className="w-full h-24 object-cover object-center rounded cursor-pointer"
                      src={
                        img &&
                        typeof img === "string" &&
                        img.startsWith("/propiedades/")
                          ? img
                          : img && typeof img === "string"
                          ? `${BACKEND_URL}${img}`
                          : "/propiedades/casa.png"
                      }
                      onError={(e) => {
                        e.target.src = "/propiedades/casa.png";
                      }}
                      onClick={() => openImageModal(index + 1)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between w-full max-w-md">
              <span className="title-font font-medium text-2xl text-gray-900">
                {propiedad.enVenta ? "En venta" : "En alquiler"}
              </span>
              <button
                onClick={() => setShowModal(true)}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              >
                Contactar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal del Carrusel de Imágenes */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full max-w-4xl">
            {/* Botón para cerrar el modal */}
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 focus:outline-none"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Imagen activa */}
            <img
              alt={`Imagen ${currentImageIndex + 1}`}
              className="w-full h-[70vh] object-contain rounded-lg"
              src={
                allImages[currentImageIndex] &&
                typeof allImages[currentImageIndex] === "string" &&
                allImages[currentImageIndex].startsWith("/propiedades/")
                  ? allImages[currentImageIndex]
                  : allImages[currentImageIndex] &&
                    typeof allImages[currentImageIndex] === "string"
                  ? `${BACKEND_URL}${allImages[currentImageIndex]}`
                  : "/propiedades/casa.png"
              }
              onError={(e) => {
                e.target.src = "/propiedades/casa.png";
              }}
            />

            {/* Botones de navegación */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 focus:outline-none"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 focus:outline-none"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}

            {/* Indicador de imágenes */}
            {allImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {allImages.map((_, index) => (
                  <span
                    key={index}
                    className={`h-3 w-3 rounded-full ${
                      index === currentImageIndex ? "bg-white" : "bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal de Contacto */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">
                Contactar por esta propiedad
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  placeholder="Tu nombre"
                  value={contactForm.nombre}
                  onChange={handleContactChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-colors duration-200"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Tu correo electrónico"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-colors duration-200"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Teléfono</label>
                <input
                  type="tel"
                  name="telefono"
                  placeholder="Tu teléfono"
                  value={contactForm.telefono}
                  onChange={handleContactChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-colors duration-200"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleContactSubmit}
                className={`px-4 py-2 bg-indigo-600 text-white rounded-lg transition ${
                  loading ? "bg-indigo-400 cursor-not-allowed" : "hover:bg-indigo-700"
                }`}
                disabled={loading}
              >
                {loading ? "Enviando..." : "Enviar"}
              </button>
            </div>

            {status && (
              <p
                className={`mt-4 text-center text-sm ${
                  status.includes("éxito") ? "text-green-600" : "text-red-600"
                }`}
              >
                {status}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}