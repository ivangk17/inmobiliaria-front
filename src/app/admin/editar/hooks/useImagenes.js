import { useState } from "react";

export const useImagenes = () => {
  const [imagenPrincipal, setImagenPrincipal] = useState(null);
  const [imagenesAdicionales, setImagenesAdicionales] = useState([]);

  const handleImagenPrincipalChange = (e) => {
    setImagenPrincipal(e.target.files[0]);
  };

  const handleImagenesAdicionalesChange = (e) => {
    setImagenesAdicionales(Array.from(e.target.files));
  };

  return {
    imagenPrincipal,
    imagenesAdicionales,
    handleImagenPrincipalChange,
    handleImagenesAdicionalesChange,
  };
};