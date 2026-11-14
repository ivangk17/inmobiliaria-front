"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useDialog } from "@/lib/useDialog";

export default function ImageModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onPrev,
  onNext,
}) {
  const [fallidas, setFallidas] = useState({});
  const abierto = isOpen && images?.length > 0;
  const [ref, onDialogClose] = useDialog(abierto, onClose);

  // Navegación con flechas (propia de la galería)
  useEffect(() => {
    if (!abierto) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [abierto, onPrev, onNext]);

  const currentImage = fallidas[currentIndex]
    ? "/propiedades/casa.png"
    : images?.[currentIndex];

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      ref={ref}
      aria-label="Galería de imágenes"
      onClose={onDialogClose}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
    >
      {abierto && (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90"
      onClick={handleBackdropClick}
    >
      {/* Botón cerrar */}
      <button
        onClick={onClose}
        aria-label="Cerrar galería"
        className="absolute top-4 right-4 z-60 text-white hover:text-gray-300 transition-colors"
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Navegación izquierda */}
      {images.length > 1 && (
        <button
          onClick={onPrev}
          aria-label="Imagen anterior"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-60 text-white hover:text-gray-300 transition-colors"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {/* Imagen */}
      <div className="relative w-full h-full max-w-4xl max-h-[85vh] m-4">
        <Image
          src={currentImage}
          alt={`Imagen ${currentIndex + 1} de ${images.length}`}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-contain rounded-lg"
          onError={() => setFallidas((prev) => ({ ...prev, [currentIndex]: true }))}
        />
      </div>

      {/* Navegación derecha */}
      {images.length > 1 && (
        <button
          onClick={onNext}
          aria-label="Imagen siguiente"
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-60 text-white hover:text-gray-300 transition-colors"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}

      {/* Contador de imágenes */}
      {images.length > 1 && (
        <div
          aria-live="polite"
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm"
        >
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
      )}
    </dialog>
  );
}
