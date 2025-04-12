"use client";

// Hooks
import { useCrearPropiedad } from "./hooks/useCrearPropiedad";
import { useImagenes } from "./hooks/useImagenes";

// Componentes
import ProtectedRoute from "@/app/componentes/ProtectedRoute";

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
    imagenPrincipal, // Agregamos esta propiedad para pasarla a handleSubmit
    imagenesAdicionales, // Agregamos esta propiedad para pasarla a handleSubmit
    imagenPrincipalPreview,
    imagenesAdicionalesPreviews,
    selectedImage,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  } = useImagenes();

  // Mostrar un mensaje de carga mientras se verifica la autenticación
  if (isLoading) {
    return <p className="text-center text-gray-600">Cargando...</p>;
  }

  // Si no hay token, no renderizamos el formulario (ya se redirigió en el useEffect)
  if (!token) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl mb-6">
          Crear Nueva Propiedad
        </h2>

        {error && <p className="text-center text-red-600 mb-4">{error}</p>}

        <form onSubmit={(e) => handleSubmit(e, imagenPrincipal, imagenesAdicionales)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo de Propiedad</label>
            <select
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              required
            >
              {tiposPropiedad.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Habitaciones</label>
              <input
                type="number"
                name="habitaciones"
                value={formData.habitaciones}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Baños</label>
              <input
                type="number"
                name="banos"
                value={formData.banos}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="garage"
              checked={formData.garage}
              onChange={handleChange}
              className="size-5 rounded border-gray-300"
            />
            <label className="text-sm font-medium text-gray-700">Garage</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Superficie (m²)</label>
            <input
              type="number"
              name="superficie"
              value={formData.superficie}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Ubicación</label>
            <input
              type="text"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Estado</label>
            <select
              name="enVenta"
              value={formData.enVenta}
              onChange={handleChange}
              className="mt-1 p-2 border rounded-lg text-sm"
              required
            >
              {estadoOptions.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Descripción</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              rows="4"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Imagen Principal</label>
            <input
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImagenPrincipalChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
            {imagenPrincipalPreview && (
              <div className="mt-2 relative">
                <img
                  src={imagenPrincipalPreview}
                  alt="Vista previa de la imagen principal"
                  className="w-48 h-48 object-cover rounded-lg cursor-pointer"
                  onClick={() => openModal(imagenPrincipalPreview)}
                />
                <button
                  type="button"
                  onClick={handleRemoveImagenPrincipal}
                  className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1 text-xs"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Imágenes Adicionales (máximo 5)
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png"
              multiple
              onChange={handleImagenesAdicionalesChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
            {imagenesAdicionalesPreviews.length > 0 && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {imagenesAdicionalesPreviews.map((preview, index) => (
                  <div key={index} className="relative">
                    <img
                      src={preview}
                      alt={`Vista previa de la imagen adicional ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-lg cursor-pointer"
                      onClick={() => openModal(preview)}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImagenAdicional(index)}
                      className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:bg-indigo-400"
            disabled={loading}
          >
            {loading ? "Creando..." : "Crear Propiedad"}
          </button>
        </form>

        {/* Modal para mostrar la imagen ampliada */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
            onClick={closeModal}
          >
            <div className="relative max-w-3xl w-full p-4 bg-white rounded-lg">
              <img
                src={selectedImage}
                alt="Imagen ampliada"
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 text-sm"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}