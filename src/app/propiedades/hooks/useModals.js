import { useState } from "react";

export const useModals = () => {
  const [showFilters, setShowFilters] = useState(false);

  return {
    showFilters,
    setShowFilters,
  };
};