"use client";

// Hooks
import { useEditarPropiedad } from "../hooks/useEditarPropiedad";
import { useImagenes } from "../hooks/useImagenes";

// Componentes
import ProtectedRoute from "@/app/componentes/ProtectedRoute";

// Utilidades
import { tiposPropiedad, estadoOptions } from "../utils/formConfig";

export default function EditarPropiedadPage() {
  const {
    formData,
    error,
    loading,
    isLoading,
    token,
    handleChange,
    handleSubmit,
  } = useEditarPropiedad();

  const {
    imagenPrincipal,
    imagenesAdicionales,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
  } = useImagenes();

  // Mostrar un mensaje de carga mientras se verifica la autenticación
  if (isLoading) {
    return <p className="text-center text-gray-600">Cargando...</p>;
  }

  // Si no hay token, no renderizamos el formulario (ya se redirigió en el useEffect)
  if (!token) {
    return null;
  }

  // Mostrar mensaje de carga mientras se obtienen los datos de la propiedad
  if (!formData) {
    return <p className="text-center text-gray-600">Cargando datos de la propiedad...</p>;
  }

  return (
    <ProtectedRoute>
      <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl mb-6">
          Editar Propiedad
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
            <label className="block text-sm font-medium text-gray-700">Imagen Principal (dejar en blanco para mantener la actual)</label>
            <input
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImagenPrincipalChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Imágenes Adicionales (dejar en blanco para mantener las actuales, máximo 5)</label>
            <input
              type="file"
              accept="image/jpeg,image/png"
              multiple
              onChange={handleImagenesAdicionalesChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:bg-indigo-400"
            disabled={loading}
          >
            {loading ? "Actualizando..." : "Actualizar Propiedad"}
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
}