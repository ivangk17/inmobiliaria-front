"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK = "/propiedades/casa.png";

// `priority` solo para las primeras tarjetas de la grilla (candidatas a LCP):
// marcarlas todas haría que Next precargue decenas de imágenes.
export default function ImageCarousel({ images, currentIndex, onPrev, onNext, altText, priority = false }) {
  const [fallidas, setFallidas] = useState({});
  const src = fallidas[currentIndex] ? FALLBACK : images[currentIndex];

  return (
    <div className="relative w-full h-[200px] bg-gray-100 overflow-hidden">
      <Image
        src={src}
        alt={altText ? `${altText} - foto ${currentIndex + 1}` : `Imagen ${currentIndex + 1}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-all duration-300"
        priority={priority}
        onError={() => setFallidas((prev) => ({ ...prev, [currentIndex]: true }))}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onPrev();
            }}
            aria-label="Imagen anterior"
            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-1 shadow hover:bg-opacity-100 transition z-10"
          >
            ◀
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onNext();
            }}
            aria-label="Imagen siguiente"
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-1 shadow hover:bg-opacity-100 transition z-10"
          >
            ▶
          </button>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10" aria-hidden="true">
            {images.map((_, index) => (
              <span
                key={index}
                className={`h-2 w-2 rounded-full ${index === currentIndex ? "bg-white" : "bg-gray-400"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
