"use client";

// Hooks
import { useEditarPropiedad } from "../hooks/useEditarPropiedad";
import { useImagenes } from "../hooks/useImagenes";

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
      <main>
        <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 sm:text-3xl mb-6">
            Editar Propiedad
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
          {imageError && (
            <div className="mb-4">
              <p className="text-center text-red-600">{imageError}</p>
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
            openModal={openModal}
            imagenesLabel="Imagen Principal (dejar en blanco para mantener la actual)"
            imagenesAdicionalesLabel="Imágenes Adicionales (dejar en blanco para mantener las actuales, máximo 5)"
            submitText="Actualizar Propiedad"
          />
          <ImageModal
            isOpen={!!selectedImage}
            onClose={closeModal}
            images={[
              ...(imagenPrincipalPreview ? [imagenPrincipalPreview] : []),
              ...(imagenesAdicionalesPreviews || []),
            ]}
            currentIndex={selectedImageIndex !== null ? selectedImageIndex : 0}
            onPrev={() => {
              if (selectedImageIndex > 0) {
                openModal(
                  [
                    ...(imagenPrincipalPreview ? [imagenPrincipalPreview] : []),
                    ...(imagenesAdicionalesPreviews || []),
                  ][selectedImageIndex - 1],
                  selectedImageIndex - 1
                );
              }
            }}
            onNext={() => {
              const allImages = [
                ...(imagenPrincipalPreview ? [imagenPrincipalPreview] : []),
                ...(imagenesAdicionalesPreviews || []),
              ];
              if (selectedImageIndex < allImages.length - 1) {
                openModal(
                  allImages[selectedImageIndex + 1],
                  selectedImageIndex + 1
                );
              }
            }}
          />
        </div>
      </main>
    </ProtectedRoute>
  );
}