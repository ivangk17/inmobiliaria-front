import FormField from "./FormField";
import Button from "./Button";
import { useFormValidation } from "../admin/hooks/useFormValidation";

export default function PropiedadForm({
  formData,
  handleChange,
  handleSubmit,
  loading,
  tiposPropiedad,
  estadoOptions,
  imagenPrincipalPreview,
  imagenesAdicionalesPreviews,
  handleImagenPrincipalChange,
  handleImagenesAdicionalesChange,
  handleRemoveImagenPrincipal,
  handleRemoveImagenAdicional,
  openModal,
  submitText = "Crear Propiedad",
  imagenesLabel = "Imagen Principal",
  imagenesAdicionalesLabel = "Imágenes Adicionales (máximo 5)",
}) {
  const { errors, validateForm } = useFormValidation();

  const onSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length === 0) {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <FormField
        label="Título"
        name="titulo"
        value={formData.titulo}
        onChange={handleChange}
        required
        error={errors.titulo}
      />
      <FormField
        label="Tipo de Propiedad"
        name="tipo"
        type="select"
        value={formData.tipo}
        onChange={handleChange}
        options={tiposPropiedad}
        required
        error={errors.tipo}
      />
      <div className="grid grid-cols-2 gap-4">
        <FormField
          label="Habitaciones"
          name="habitaciones"
          type="number"
          value={formData.habitaciones}
          onChange={handleChange}
          required
          min="0"
          max="10"
          error={errors.habitaciones}
        />
        <FormField
          label="Baños"
          name="banos"
          type="number"
          value={formData.banos}
          onChange={handleChange}
          required
          min="0"
          max="10"
          error={errors.banos}
        />
      </div>
      <FormField
        label="Garage"
        name="garage"
        type="checkbox"
        checked={formData.garage}
        onChange={handleChange}
      />
      <FormField
        label="Superficie (m²)"
        name="superficie"
        type="number"
        value={formData.superficie}
        onChange={handleChange}
        required
        min="0"
        max="10000"
        error={errors.superficie}
      />
      <FormField
        label="Ubicación"
        name="ubicacion"
        value={formData.ubicacion}
        onChange={handleChange}
        required
        error={errors.ubicacion}
      />
      <FormField
        label="Estado"
        name="enVenta"
        type="select"
        value={formData.enVenta}
        onChange={handleChange}
        options={estadoOptions}
        required
        error={errors.enVenta}
      />
      <FormField
        label="Descripción"
        name="descripcion"
        type="textarea"
        value={formData.descripcion}
        onChange={handleChange}
        rows="4"
        error={errors.descripcion}
      />
      <FormField
        label={imagenesLabel}
        name="imagenPrincipal"
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleImagenPrincipalChange}
      />
      {imagenPrincipalPreview && (
        <div className="mt-2 relative">
          <img
            src={imagenPrincipalPreview}
            alt="Vista previa de la imagen principal"
            className="w-48 h-48 object-cover rounded-lg cursor-pointer"
            onClick={() => openModal(imagenPrincipalPreview)}
          />
          <Button
            type="button"
            onClick={handleRemoveImagenPrincipal}
            variant="danger"
            className="absolute top-0 right-0 rounded-full p-1 text-xs"
          >
            ✕
          </Button>
        </div>
      )}
      <FormField
        label={imagenesAdicionalesLabel}
        name="imagenesAdicionales"
        type="file"
        accept="image/jpeg,image/png"
        multiple
        onChange={handleImagenesAdicionalesChange}
      />
      {imagenesAdicionalesPreviews?.length > 0 && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {imagenesAdicionalesPreviews.map((preview, index) => (
            <div key={index} className="relative">
              <img
                src={preview}
                alt={`Vista previa de la imagen adicional ${index + 1}`}
                className="w-24 h-24 object-cover rounded-lg cursor-pointer"
                onClick={() => openModal(preview)}
              />
              <Button
                type="button"
                onClick={() => handleRemoveImagenAdicional(index)}
                variant="danger"
                className="absolute top-0 right-0 rounded-full p-1 text-xs"
              >
                ✕
              </Button>
            </div>
          ))}
        </div>
      )}
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Procesando..." : submitText}
      </Button>
    </form>
  );
}