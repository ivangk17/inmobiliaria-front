"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useFocusTrap } from "@/lib/useFocusTrap";

export default function ImageModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onPrev,
  onNext,
}) {
  const contenedorRef = useRef(null);
  const [fallidas, setFallidas] = useState({});

  // Escape, bloqueo de scroll, foco atrapado y devuelto al cerrar
  useFocusTrap(isOpen, onClose, contenedorRef);

  // Navegación con flechas (propia de la galería)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onPrev, onNext]);

  if (!isOpen || !images || images.length === 0) {
    return null;
  }

  const currentImage = fallidas[currentIndex]
    ? "/propiedades/casa.png"
    : images[currentIndex];

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={contenedorRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de imágenes, ${currentIndex + 1} de ${images.length}`}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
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
  );
}
