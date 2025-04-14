import { useState, useEffect } from "react";

export const useImagenes = () => {
  const [imagenPrincipal, setImagenPrincipal] = useState(null);
  const [imagenPrincipalPreview, setImagenPrincipalPreview] = useState(null);
  const [imagenesAdicionales, setImagenesAdicionales] = useState([]);
  const [imagenesAdicionalesPreviews, setImagenesAdicionalesPreviews] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [error, setError] = useState(null);

  // Liberar URLs solo cuando el componente se desmonta
  useEffect(() => {
    return () => {
      if (imagenPrincipalPreview) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      imagenesAdicionalesPreviews.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, []);

  const validateImage = (file, index = null) => {
    const maxFileSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      return index !== null
        ? `La imagen adicional ${index + 1} debe ser JPEG o PNG`
        : "La imagen principal debe ser JPEG o PNG";
    }
    if (file.size > maxFileSize) {
      return index !== null
        ? `La imagen adicional ${index + 1} no debe exceder 5MB`
        : "La imagen principal no debe exceder 5MB";
    }
    return null;
  };

  const handleImagenPrincipalChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validationError = validateImage(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      if (imagenPrincipalPreview) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      setError(null);
      setImagenPrincipal(file);
      const previewUrl = URL.createObjectURL(file);
      setImagenPrincipalPreview(previewUrl);
    } else {
      setImagenPrincipal(null);
      if (imagenPrincipalPreview) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      setImagenPrincipalPreview(null);
    }
  };

  const handleImagenesAdicionalesChange = (e) => {
    const file = e.target.files[0]; // Solo tomamos la primera imagen (ya que no usamos multiple)
    if (!file) return; // Si no se selecciona ninguna imagen, salimos

    // Verificar el límite de 5 imágenes
    if (imagenesAdicionales.length >= 5) {
      setError("No puedes subir más de 5 imágenes adicionales");
      return;
    }

    // Validar la nueva imagen
    const validationError = validateImage(file, imagenesAdicionales.length);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    // Añadir la nueva imagen a las listas existentes
    const newImagenesAdicionales = [...imagenesAdicionales, file];
    const newPreview = URL.createObjectURL(file);
    const newImagenesAdicionalesPreviews = [...imagenesAdicionalesPreviews, newPreview];

    setImagenesAdicionales(newImagenesAdicionales);
    setImagenesAdicionalesPreviews(newImagenesAdicionalesPreviews);

    // Limpiar el input después de subir la imagen
    e.target.value = null;
  };

  const handleRemoveImagenPrincipal = () => {
    if (imagenPrincipalPreview) {
      URL.revokeObjectURL(imagenPrincipalPreview);
    }
    setImagenPrincipal(null);
    setImagenPrincipalPreview(null);
  };

  const handleRemoveImagenAdicional = (index) => {
    const updatedFiles = imagenesAdicionales.filter((_, i) => i !== index);
    const updatedPreviews = imagenesAdicionalesPreviews.filter((_, i) => i !== index);

    // Liberar la URL de la imagen eliminada
    URL.revokeObjectURL(imagenesAdicionalesPreviews[index]);

    setImagenesAdicionales(updatedFiles);
    setImagenesAdicionalesPreviews(updatedPreviews);
  };

  const openModal = (imageUrl, index) => {
    setSelectedImage(imageUrl);
    setSelectedImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setSelectedImageIndex(null);
  };

  return {
    imagenPrincipal,
    imagenPrincipalPreview,
    imagenesAdicionales,
    imagenesAdicionalesPreviews,
    selectedImage,
    selectedImageIndex,
    error,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  };
};