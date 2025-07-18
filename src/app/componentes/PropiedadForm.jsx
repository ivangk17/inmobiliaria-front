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
  imagenesAdicionalesLabel = "Imágenes Adicionales",
}) {
  const { errors, validateForm } = useFormValidation();

  const onSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length === 0) {
      handleSubmit(e);
    }
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "habitaciones" || name === "banos") {
      const numValue = parseInt(value);
      if (numValue < 0) newValue = "0";
      if (numValue > 10) newValue = "10";
    }
    if (name === "superficie") {
      const numValue = parseInt(value);
      if (numValue < 0) newValue = "0";
      if (numValue > 10000) newValue = "10000";
    }
    // Actualizado para manejar ambos campos de precio
    if (name === "precio" || name === "precioARG" || name === "precioDOL") {
      const numValue = parseFloat(value);
      if (numValue < 0) newValue = ""; // Permitimos vaciar el campo si el valor es negativo
    }

    handleChange({ target: { name, value: newValue } });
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
          onChange={handleNumberChange}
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
          onChange={handleNumberChange}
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
        onChange={handleNumberChange}
        required
        min="0"
        max="10000"
        error={errors.superficie}
      />
      
      {/* NUEVOS CAMPOS DE PRECIO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="💰 Precio en Pesos Argentinos (ARS)"
          name="precioARG"
          type="number"
          value={formData.precioARG}
          onChange={handleNumberChange}
          placeholder="Ej: 150000000"
          step="0.01"
          min="0"
          error={errors.precioARG}
        />
        <FormField
          label="💵 Precio en Dólares (USD)"
          name="precioDOL"
          type="number"
          value={formData.precioDOL}
          onChange={handleNumberChange}
          placeholder="Ej: 125000"
          step="0.01"
          min="0"
          error={errors.precioDOL}
        />
      </div>

      {/* CAMPO PRECIO ORIGINAL - MANTENIDO POR COMPATIBILIDAD */}
      <FormField
        label="Precio (Campo Legacy)"
        name="precio"
        type="number"
        value={formData.precio}
        onChange={handleNumberChange}
        placeholder="Ej: 100000"
        step="0.01"
        min="0"
        error={errors.precio}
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
        label="Operación"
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
        <div className="mt-2 relative group inline-block w-48 h-48 overflow-hidden rounded-lg">
          <img
            src={imagenPrincipalPreview}
            alt="Vista previa de la imagen principal"
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => openModal(imagenPrincipalPreview, 0)}
          />
          <button
            type="button"
            onClick={handleRemoveImagenPrincipal}
            className="absolute top-2 right-2 bg-red-600 text-white text-sm w-6 h-6 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            ✕
          </button>
        </div>
      )}

      <FormField
        label={imagenesAdicionalesLabel}
        name="imagenesAdicionales"
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleImagenesAdicionalesChange}
      />
      {imagenesAdicionalesPreviews?.length > 0 && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {imagenesAdicionalesPreviews.map((preview, index) => (
            <div
              key={index}
              className="relative group w-24 h-24 overflow-hidden rounded-lg"
            >
              <img
                src={preview}
                alt={`Vista previa de la imagen adicional ${index + 1}`}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => openModal(preview, index + (imagenPrincipalPreview ? 1 : 0))}
              />
              <button
                type="button"
                onClick={() => handleRemoveImagenAdicional(index)}
                className="absolute top-1 right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                ✕
              </button>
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