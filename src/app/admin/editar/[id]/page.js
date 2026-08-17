"use client";

// Hooks
import { useEditarPropiedad } from "../hooks/useEditarPropiedad";
import { useImagenes } from "@/app/admin/hooks/useImagenes";

// Componentes
import ProtectedRoute from "@/app/componentes/ProtectedRoute";
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropiedadForm from "@/app/componentes/PropiedadForm";
import ImageModal from "@/app/componentes/ImageModal";

// Utilidades
import { tiposPropiedad, estadoOptions } from "../utils/formConfig";

export default function EditarPropiedadPage() {
  const {
    formData,
    initialImages,
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  } = useEditarPropiedad();

  const {
    imagenPrincipal,
    imagenPrincipalPreview,
    imagenesAdicionales,
    imagenesAdicionalesPreviews,
    selectedImage,
    selectedImageIndex,
    error: imageError,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  } = useImagenes({
    initialImagenPrincipal: initialImages.imagenPrincipal,
    initialImagenesAdicionales: initialImages.imagenesAdicionales,
  });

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

  if (!formData) {
    return <LoadingAndError loading={true} loadingMessage="Cargando datos de la propiedad..." />;
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-teal-600 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-3">
              ✏️ Editar Propiedad
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Actualiza la información de la propiedad. Los cambios se aplicarán inmediatamente al guardar.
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

          {/* Image Error Messages */}
          {imageError && (
            <div className="mb-8">
              <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg shadow-sm">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-orange-700">{imageError}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-green-600 to-teal-600 px-8 py-6">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                Actualizar Información de la Propiedad
              </h2>
              <p className="text-green-100 mt-1">
                Modifica los campos que desees actualizar y guarda los cambios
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
                submitText="💾 Actualizar Propiedad"
                imagenesLabel="📷 Imagen Principal (dejar vacío para mantener la actual)"
                imagenesAdicionalesLabel="🖼️ Imágenes Adicionales (dejar vacío para mantener las actuales, máximo 5)"
              />
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800 mb-2">
                  💡 Consejos para editar una propiedad:
                </h3>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Solo modifica los campos que necesites cambiar</li>
                  <li>• Las imágenes actuales se mantendrán si no subes nuevas</li>
                  <li>• Verifica que el precio y la ubicación estén actualizados</li>
                  <li>• Actualiza la descripción si hay cambios importantes</li>
                  <li>• Revisa que toda la información sea correcta antes de guardar</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Current Property Info */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800 mb-2">
                  📋 Información actual de la propiedad:
                </h3>
                <div className="text-sm text-blue-700 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <p>• <strong>Título:</strong> {formData.titulo}</p>
                  <p>• <strong>Tipo:</strong> {formData.tipo}</p>
                  <p>• <strong>Ubicación:</strong> {formData.ubicacion}</p>
                  
                  {/* PRECIOS ACTUALIZADOS */}
                  {formData.precioARG && (
                    <p>• <strong>Precio ARS:</strong> ${Number(formData.precioARG).toLocaleString()}</p>
                  )}
                  {formData.precioDOL && (
                    <p>• <strong>Precio USD:</strong> U$S {Number(formData.precioDOL).toLocaleString()}</p>
                  )}
                  {formData.precio && !formData.precioARG && !formData.precioDOL && (
                    <p>• <strong>Precio:</strong> ${Number(formData.precio).toLocaleString()}</p>
                  )}
                  {!formData.precio && !formData.precioARG && !formData.precioDOL && (
                    <p>• <strong>Precio:</strong> Consultar</p>
                  )}
                </div>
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