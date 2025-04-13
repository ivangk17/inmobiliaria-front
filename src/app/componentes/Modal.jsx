export default function Modal({ isOpen, onClose, children, className = "" }) {
    if (!isOpen) return null;
  
    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        onClick={onClose}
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