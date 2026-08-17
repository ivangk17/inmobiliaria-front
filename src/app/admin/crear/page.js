"use client";

// Hooks
import { useCrearPropiedad } from "./hooks/useCrearPropiedad";
import { useImagenes } from "@/app/admin/hooks/useImagenes";

// Componentes
import ProtectedRoute from "@/app/componentes/ProtectedRoute";
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropiedadForm from "@/app/componentes/PropiedadForm";
import ImageModal from "@/app/componentes/ImageModal";

// Utilidades
import { tiposPropiedad, estadoOptions } from "./utils/formConfig";

export default function CrearPropiedadPage() {
  const {
    formData,
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  } = useCrearPropiedad();

  const {
    imagenPrincipal,
    imagenesAdicionales,
    imagenPrincipalPreview,
    imagenesAdicionalesPreviews,
    selectedImage,
    selectedImageIndex,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  } = useImagenes();

  const allImages = [
    ...(imagenPrincipalPreview ? [imagenPrincipalPreview] : []),
    ...(imagenesAdicionalesPreviews || []),
  ];

  if (isLoading) {
    return <LoadingAndError loading={true} />;
  }

  if (!token) {
    return null;
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-3">
              🏠 Crear Nueva Propiedad
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Completa el formulario para agregar una nueva propiedad a tu catálogo. 
              Asegúrate de incluir toda la información relevante.
            </p>
          </div>

          {/* Error Messages */}
          {error && (
            <div className="mb-8">
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg shadow-sm">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    {Array.isArray(error) ? (
                      <div>
                        <h3 className="text-sm font-medium text-red-800 mb-2">
                          Se encontraron los siguientes errores:
                        </h3>
                        <ul className="text-sm text-red-700 list-disc list-inside space-y-1">
                          {error.map((err, index) => (
                            <li key={index}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="text-sm text-red-700">{error}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                Información de la Propiedad
              </h2>
              <p className="text-blue-100 mt-1">
                Completa todos los campos requeridos para crear la propiedad
              </p>
            </div>

            {/* Form Content */}
            <div className="px-8 py-8">
              <PropiedadForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={(e) => handleSubmit(e, imagenPrincipal, imagenesAdicionales)}
                loading={loading}
                tiposPropiedad={tiposPropiedad}
                estadoOptions={estadoOptions}
                imagenPrincipalPreview={imagenPrincipalPreview}
                imagenesAdicionalesPreviews={imagenesAdicionalesPreviews}
                handleImagenPrincipalChange={handleImagenPrincipalChange}
                handleImagenesAdicionalesChange={handleImagenesAdicionalesChange}
                handleRemoveImagenPrincipal={handleRemoveImagenPrincipal}
                handleRemoveImagenAdicional={handleRemoveImagenAdicional}
                openModal={openModal}
                submitText="🚀 Crear Propiedad"
                imagenesLabel="📷 Imagen Principal *"
                imagenesAdicionalesLabel="🖼️ Imágenes Adicionales (máximo 5)"
              />
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800 mb-2">
                  💡 Consejos para crear una propiedad exitosa:
                </h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Utiliza un título descriptivo y atractivo</li>
                  <li>• Agrega una imagen principal de alta calidad</li>
                  <li>• Incluye imágenes adicionales que muestren diferentes áreas</li>
                  <li>• Escribe una descripción detallada y honesta</li>
                  <li>• Verifica que todos los datos sean correctos antes de guardar</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Image Modal */}
        <ImageModal
          isOpen={!!selectedImage}
          onClose={closeModal}
          images={allImages}
          currentIndex={selectedImageIndex !== null ? selectedImageIndex : 0}
          onPrev={() => {
            if (selectedImageIndex > 0) {
              openModal(allImages[selectedImageIndex - 1], selectedImageIndex - 1);
            }
          }}
          onNext={() => {
            if (selectedImageIndex < allImages.length - 1) {
              openModal(allImages[selectedImageIndex + 1], selectedImageIndex + 1);
            }
          }}
        />
      </main>
    </ProtectedRoute>
  );
}