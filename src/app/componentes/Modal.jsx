"use client";

import { useRef } from "react";
import { useFocusTrap } from "@/lib/useFocusTrap";

export default function Modal({
  isOpen,
  onClose,
  children,
  className = "",
  closeOnBackdropClick = true, // Nueva prop con valor por defecto true
  ariaLabel = "Diálogo",
}) {
  const contenedorRef = useRef(null);

  // Escape, bloqueo de scroll, foco atrapado y devuelto al cerrar
  useFocusTrap(isOpen, onClose, contenedorRef);

  if (!isOpen) return null;

  // Manejador para el clic en el fondo
  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={handleBackdropClick} // Usamos el manejador condicional
    >
      <div
        ref={contenedorRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        className={`bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
