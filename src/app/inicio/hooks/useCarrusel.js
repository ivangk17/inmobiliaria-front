// hooks/useCarrusel.js
import { useState, useEffect } from "react";

export const useCarrusel = (propiedades) => {
  const [currentImageIndices, setCurrentImageIndices] = useState({});

  // Inicializar los índices de las imágenes para cada propiedad
  useEffect(() => {
    const initialIndices = {};
    propiedades.forEach((prop) => {
      initialIndices[prop._id] = 0;
    });
    setCurrentImageIndices(initialIndices);
  }, [propiedades]);

  const handleNextImage = (propiedadId, totalImages) => {
    setCurrentImageIndices((prevIndices) => ({
      ...prevIndices,
      [propiedadId]:
        (prevIndices[propiedadId] + 1) % totalImages || 0,
    }));
  };

  const handlePrevImage = (propiedadId, totalImages) => {
    setCurrentImageIndices((prevIndices) => ({
      ...prevIndices,
      [propiedadId]:
        (prevIndices[propiedadId] - 1 + totalImages) % totalImages || 0,
    }));
  };

  return {
    currentImageIndices,
    handleNextImage,
    handlePrevImage,
  };
};