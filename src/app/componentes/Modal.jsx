"use client";

import { useDialog } from "@/lib/useDialog";

export default function Modal({
  isOpen,
  onClose,
  children,
  className = "",
  closeOnBackdropClick = true,
  ariaLabel = "Diálogo",
}) {
  const [ref, onDialogClose] = useDialog(isOpen, onClose);

  // El contenido llena el <dialog>, así que un clic cuyo target es el propio
  // <dialog> solo puede venir del ::backdrop.
  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-label={ariaLabel}
      onClose={onDialogClose}
      onClick={handleBackdropClick}
      className="w-full max-w-md bg-transparent p-0 backdrop:bg-black/50"
    >
      {isOpen && (
        <div className={`bg-white p-8 rounded-xl shadow-2xl ${className}`}>
          {children}
        </div>
      )}
    </dialog>
  );
}
