export default function Modal({
  isOpen,
  onClose,
  children,
  className = "",
  closeOnBackdropClick = true, // Nueva prop con valor por defecto true
}) {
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
        className={`bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}