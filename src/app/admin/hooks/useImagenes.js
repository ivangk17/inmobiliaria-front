import { useState, useEffect, useRef } from "react";

// Hook único para crear y editar. Sin argumentos se comporta como el de crear;
// con `initial*` precarga las previews de la propiedad que se está editando.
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

  // Al desmontar hay que liberar solo los blob: creados acá. Se leen desde un
  // ref para revocar los últimos y no los del primer render.
  const previewsRef = useRef(null);
  previewsRef.current = { imagenPrincipalPreview, imagenesAdicionalesPreviews };

  useEffect(() => {
    return () => {
      const { imagenPrincipalPreview: principal, imagenesAdicionalesPreviews: adicionales } =
        previewsRef.current;
      if (principal?.startsWith("blob:")) URL.revokeObjectURL(principal);
      adicionales.forEach((preview) => {
        if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
      });
    };
  }, []);

  // Cargar las previews de la propiedad a editar cuando llegan del backend.
  // Una sola vez: después manda lo que hizo el usuario, y así un array nuevo
  // en cada render del padre no pisa lo recién agregado.
  const inicialesCargadas = useRef(false);
  useEffect(() => {
    if (inicialesCargadas.current) return;
    if (!initialImagenPrincipal && initialImagenesAdicionales.length === 0) return;
    setImagenPrincipalPreview(initialImagenPrincipal);
    setImagenesAdicionalesPreviews(initialImagenesAdicionales);
    inicialesCargadas.current = true;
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
      if (imagenPrincipalPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagenPrincipalPreview);
      }
      setError(null);
      setImagenPrincipal(file);
      setImagenPrincipalPreview(URL.createObjectURL(file));
    } else {
      // Sin archivo nuevo se vuelve a la imagen inicial (null al crear)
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
    setImagenesAdicionales([...imagenesAdicionales, file]);
    setImagenesAdicionalesPreviews([...imagenesAdicionalesPreviews, URL.createObjectURL(file)]);

    e.target.value = null;
  };

  const handleRemoveImagenPrincipal = () => {
    if (imagenPrincipalPreview?.startsWith("blob:")) {
      URL.revokeObjectURL(imagenPrincipalPreview);
    }
    setImagenPrincipal(null);
    setImagenPrincipalPreview(null);
  };

  const handleRemoveImagenAdicional = (index) => {
    if (imagenesAdicionalesPreviews[index]?.startsWith("blob:")) {
      URL.revokeObjectURL(imagenesAdicionalesPreviews[index]);
    }
    setImagenesAdicionales(imagenesAdicionales.filter((_, i) => i !== index));
    setImagenesAdicionalesPreviews(imagenesAdicionalesPreviews.filter((_, i) => i !== index));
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
