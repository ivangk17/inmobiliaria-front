"use client";

// Hooks
import { useCrearPropiedad } from "./hooks/useCrearPropiedad";
import { useImagenes } from "./hooks/useImagenes";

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
    selectedImageIndex, // Usar el índice directamente
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  } = useImagenes();

  // Combinar todas las imágenes en un solo array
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
      <main>
        <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 sm:text-3xl mb-6">
            Crear Nueva Propiedad
          </h2>
          {error && (
            <div className="mb-4">
              {Array.isArray(error) ? (
                <ul className="text-center text-red-600">
                  {error.map((err, index) => (
                    <li key={index}>{err}</li>
                  ))}
                </ul>
              ) : (
                <LoadingAndError error={error} errorClassName="text-center text-red-600 mb-4" />
              )}
            </div>
          )}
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
            openModal={openModal} // Pasar openModal directamente
          />
          <ImageModal
            isOpen={!!selectedImage}
            onClose={closeModal}
            images={allImages}
            currentIndex={selectedImageIndex !== null ? selectedImageIndex : 0} // Usar selectedImageIndex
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
        </div>
      </main>
    </ProtectedRoute>
  );
}