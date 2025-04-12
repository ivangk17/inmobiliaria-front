import { useState, useEffect } from "react";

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
      const nextIndex = (currentIndex + 1) % totalImages;
      return { ...prev, [propiedadId]: nextIndex };
    });
  };

  const handlePrevImage = (propiedadId, totalImages) => {
    setCurrentImageIndices((prev) => {
      const currentIndex = prev[propiedadId] || 0;
      const prevIndex = (currentIndex - 1 + totalImages) % totalImages;
      return { ...prev, [propiedadId]: prevIndex };
    });
  };

  return {
    currentImageIndices,
    handleNextImage,
    handlePrevImage,
  };
};