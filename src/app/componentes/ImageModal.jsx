export default function ImageModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onPrev,
  onNext,
}) {
  if (!isOpen) return null;

  const getImageSrc = (img) => {
    if (!img || typeof img !== "string") {
      console.log("🚩 Imagen no válida, usando predeterminada");
      return "/propiedades/casa.png";
    }
    // Manejar URLs de tipo blob (generadas por URL.createObjectURL)
    if (img.startsWith("blob:")) {
      console.log("🚩 Imagen tipo blob:", img);
      return img;
    }
    // Manejar URLs de Cloudinary
    if (img.startsWith("https://res.cloudinary.com")) {
      console.log("🚩 Imagen de Cloudinary:", img);
      return img;
    }
    // Manejar imágenes locales estáticas
    if (img.startsWith("/propiedades/")) {
      console.log("🚩 Imagen local estática:", img);
      return img;
    }
    // Manejar imágenes antiguas del backend
    if (img.startsWith("/uploads/")) {
      const backendUrl = "https://inmobiliaria-back.onrender.com/";
      console.log("🚩 Imagen antigua del backend:", `${backendUrl}${img}`);
      return `${backendUrl}${img}`;
    }
    console.log("🚩 Imagen no reconocida, usando predeterminada:", img);
    return "/propiedades/casa.png";
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 focus:outline-none"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <img
          alt={`Imagen ${currentIndex + 1}`}
          className="w-full h-[70vh] object-contain rounded-lg"
          src={getImageSrc(images[currentIndex])}
          onError={(e) => {
            console.log("🚩 Error al cargar imagen:", images[currentIndex]);
            e.target.src = "/propiedades/casa.png";
          }}
        />
        {images.length > 1 && (
          <>
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 focus:outline-none"
              disabled={currentIndex === 0}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 focus:outline-none"
              disabled={currentIndex === images.length - 1}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 rounded-full ${
                    index === currentIndex ? "bg-white" : "bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}