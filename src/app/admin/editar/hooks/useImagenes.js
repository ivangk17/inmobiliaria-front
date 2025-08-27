import { useState, useEffect } from "react";

export const useImagenes = ({
  initialImagenPrincipal = null,
  initialImagenesAdicionales = [],
} = {}) => {
  const [imagenPrincipal, setImagenPrincipal] = useState(null);
  const [imagenPrincipalPreview, setImagenPrincipalPreview] = useState(
    initialImagenPrincipal
  );
  const [imagenesAdicionales, setImagenesAdicionales] = useState([]);
  const [imagenesAdicionalesPreviews, setImagenesAdicionalesPreviews] = useState(
    initialImagenesAdicionales
  );
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [error, setError] = useState(null);

  // Liberar URLs solo cuando el componente se desmonta (solo para URLs blob creadas localmente)
  useEffect(() => {
    return () => {
      if (imagenPrincipalPreview && imagenPrincipalPreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      imagenesAdicionalesPreviews.forEach((preview) => {
        if (preview.startsWith("blob:")) {
          URL.revokeObjectURL(preview);
        }
      });
    };
  }, []);

  // Actualizar previews si las imágenes iniciales cambian (por ejemplo, al cargar la página)
  useEffect(() => {
    setImagenPrincipalPreview(initialImagenPrincipal);
    setImagenesAdicionalesPreviews(initialImagenesAdicionales);
  }, [initialImagenPrincipal, initialImagenesAdicionales]);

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
      // Liberar la URL anterior si es un blob
      if (imagenPrincipalPreview && imagenPrincipalPreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      setError(null);
      setImagenPrincipal(file);
      const previewUrl = URL.createObjectURL(file);
      setImagenPrincipalPreview(previewUrl);
    } else {
      // Si no se selecciona un archivo, mantenemos la imagen inicial
      setImagenPrincipal(null);
      setImagenPrincipalPreview(initialImagenPrincipal);
    }
  };

  const handleImagenesAdicionalesChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (imagenesAdicionales.length >= 20) {
      setError("No puedes subir más de 20 imágenes adicionales");
      return;
    }

    const validationError = validateImage(file, imagenesAdicionales.length);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    const newImagenesAdicionales = [...imagenesAdicionales, file];
    const newPreview = URL.createObjectURL(file);
    const newImagenesAdicionalesPreviews = [...imagenesAdicionalesPreviews, newPreview];

    setImagenesAdicionales(newImagenesAdicionales);
    setImagenesAdicionalesPreviews(newImagenesAdicionalesPreviews);

    e.target.value = null;
  };

  const handleRemoveImagenPrincipal = () => {
    if (imagenPrincipalPreview && imagenPrincipalPreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagenPrincipalPreview);
    }
    setImagenPrincipal(null);
    setImagenPrincipalPreview(null);
  };

  const handleRemoveImagenAdicional = (index) => {
    const updatedFiles = imagenesAdicionales.filter((_, i) => i !== index);
    const updatedPreviews = imagenesAdicionalesPreviews.filter((_, i) => i !== index);

    // Liberar la URL si es un blob
    if (imagenesAdicionalesPreviews[index].startsWith("blob:")) {
      URL.revokeObjectURL(imagenesAdicionalesPreviews[index]);
    }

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