import { useState, useEffect } from "react";

export const useImagenes = () => {
  const [imagenPrincipal, setImagenPrincipal] = useState(null);
  const [imagenPrincipalPreview, setImagenPrincipalPreview] = useState(null);
  const [imagenesAdicionales, setImagenesAdicionales] = useState([]);
  const [imagenesAdicionalesPreviews, setImagenesAdicionalesPreviews] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    return () => {
      if (imagenPrincipalPreview) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      imagenesAdicionalesPreviews.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, [imagenPrincipalPreview, imagenesAdicionalesPreviews]);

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
      setError(null);
      setImagenPrincipal(file);
      const previewUrl = URL.createObjectURL(file);
      setImagenPrincipalPreview(previewUrl);
    } else {
      setImagenPrincipal(null);
      setImagenPrincipalPreview(null);
    }
  };

  const handleImagenesAdicionalesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      setError("No puedes subir más de 5 imágenes adicionales");
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const validationError = validateImage(files[i], i);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setError(null);
    setImagenesAdicionales(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagenesAdicionalesPreviews(previews);
  };

  const handleRemoveImagenPrincipal = () => {
    setImagenPrincipal(null);
    setImagenPrincipalPreview(null);
  };

  const handleRemoveImagenAdicional = (index) => {
    const updatedFiles = imagenesAdicionales.filter((_, i) => i !== index);
    const updatedPreviews = imagenesAdicionalesPreviews.filter((_, i) => i !== index);
    setImagenesAdicionales(updatedFiles);
    setImagenesAdicionalesPreviews(updatedPreviews);
  };

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return {
    imagenPrincipal,
    imagenPrincipalPreview,
    imagenesAdicionales,
    imagenesAdicionalesPreviews,
    selectedImage,
    error,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  };
};