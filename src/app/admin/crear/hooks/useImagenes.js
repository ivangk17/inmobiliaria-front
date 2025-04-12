import { useState, useEffect } from "react";

export const useImagenes = () => {
  const [imagenPrincipal, setImagenPrincipal] = useState(null);
  const [imagenPrincipalPreview, setImagenPrincipalPreview] = useState(null);
  const [imagenesAdicionales, setImagenesAdicionales] = useState([]);
  const [imagenesAdicionalesPreviews, setImagenesAdicionalesPreviews] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  // Limpiar las URLs temporales al desmontar el componente
  useEffect(() => {
    return () => {
      if (imagenPrincipalPreview) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      imagenesAdicionalesPreviews.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, [imagenPrincipalPreview, imagenesAdicionalesPreviews]);

  const handleImagenPrincipalChange = (e) => {
    const file = e.target.files[0];
    if (file) {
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
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
    handleRemoveImagenPrincipal,
    handleRemoveImagenAdicional,
    openModal,
    closeModal,
  };
};