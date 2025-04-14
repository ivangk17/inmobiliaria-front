"use client";

// Hooks
import { usePropiedad } from "../hooks/usePropiedad";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyDetails from "@/app/componentes/PropertyDetails";
import ImageModal from "@/app/componentes/ImageModal";
import ContactFormModal from "@/app/componentes/ContactFormModal";
import Button from "@/app/componentes/Button";

// URL base del backend
const url =  "https://inmobiliaria-back.onrender.com/"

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

  const getImageSrc = (img) => {
    console.log("Ruta de imagen recibida:", img); // Añadimos depuración
    if (!img || typeof img !== "string") {
      console.log("Imagen no válida, usando predeterminada");
      return "/propiedades/casa.png";
    }
    if (img.startsWith("/propiedades/")) {
      return img;
    }
    if (img.startsWith("/uploads/")) {
      return `${url}${img}`; // Usamos directamente el puerto 3000 sin /api
    }
    console.log("Ruta no reconocida, usando predeterminada");
    return "/propiedades/casa.png";
  };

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
          <PropertyDetails
            propiedad={propiedad}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
          <div className="lg:w-1/2 w-full flex flex-col items-center">
            <img
              alt="Propiedad"
              className="lg:w-full w-full lg:h-auto h-64 object-cover object-center rounded mb-4 cursor-pointer"
              src={getImageSrc(propiedad.imagen)}
              onError={(e) => {
                console.log("Error al cargar imagen principal:", propiedad.imagen); // Añadimos depuración
                e.target.src = "/propiedades/casa.png";
              }}
              onClick={() => openImageModal(0)}
            />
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
                      src={getImageSrc(img)}
                      onError={(e) => {
                        console.log("Error al cargar imagen secundaria:", img); // Añadimos depuración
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
              <Button onClick={() => setShowModal(true)} variant="blue" className="mt-4">
                Contactar
              </Button>
            </div>
          </div>
        </div>
      </div>
      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        images={allImages}
        currentIndex={currentImageIndex}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
        // Eliminamos backendUrl, ya que no lo necesitamos con el cambio en ImageModal
      />
      <ContactFormModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        contactForm={contactForm}
        handleContactChange={handleContactChange}
        handleContactSubmit={handleContactSubmit}
        loading={loading}
        status={status}
      />
    </section>
  );
}