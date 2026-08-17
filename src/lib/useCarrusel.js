import { useState, useEffect } from "react";

// Índice de imagen visible por propiedad, para las grillas de tarjetas.
export const useCarrusel = (propiedades) => {
  const [currentImageIndices, setCurrentImageIndices] = useState({});

  // Inicializar los índices de las imágenes para cada propiedad
  useEffect(() => {
    const initialIndices = {};
    propiedades.forEach((propiedad) => {
      initialIndices[propiedad._id] = 0;
    });
    setCurrentImageIndices(initialIndices);
  }, [propiedades]);

  const handleNextImage = (propiedadId, totalImages) => {
    setCurrentImageIndices((prev) => {
      const currentIndex = prev[propiedadId] || 0;
      return { ...prev, [propiedadId]: (currentIndex + 1) % totalImages };
    });
  };

  const handlePrevImage = (propiedadId, totalImages) => {
    setCurrentImageIndices((prev) => {
      const currentIndex = prev[propiedadId] || 0;
      return { ...prev, [propiedadId]: (currentIndex - 1 + totalImages) % totalImages };
    });
  };

  return {
    currentImageIndices,
    handleNextImage,
    handlePrevImage,
  };
};
