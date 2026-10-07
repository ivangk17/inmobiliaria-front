"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK = "/propiedades/casa.png";

// `priority` solo para las primeras tarjetas de la grilla (candidatas a LCP):
// marcarlas todas haría que Next precargue decenas de imágenes.
export default function ImageCarousel({ images, currentIndex, onPrev, onNext, altText, priority = false }) {
  const [fallidas, setFallidas] = useState({});
  const src = fallidas[currentIndex] ? FALLBACK : images[currentIndex];

  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#1a2e44] shadow-[0_4px_14px_rgba(15,30,46,.18)] backdrop-blur transition duration-200 hover:bg-white active:scale-95 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/carousel:opacity-100";
  const stop = (fn) => (e) => {
    e.stopPropagation();
    e.preventDefault();
    fn();
  };

  return (
    <div className="group/carousel relative h-full w-full overflow-hidden bg-[#e7e0d5]">
      <Image
        src={src}
        alt={altText ? `${altText} - foto ${currentIndex + 1}` : `Imagen ${currentIndex + 1}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
        priority={priority}
        onError={() => setFallidas((prev) => ({ ...prev, [currentIndex]: true }))}
      />
      {images.length > 1 && (
        <>
          <button onClick={stop(onPrev)} aria-label="Imagen anterior" className={`${arrow} left-3`}>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button onClick={stop(onNext)} aria-label="Imagen siguiente" className={`${arrow} right-3`}>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div className="absolute bottom-3 right-3 z-10 flex gap-1" aria-hidden="true">
            {images.slice(0, 6).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? "w-4 bg-white" : "w-1.5 bg-white/55"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
