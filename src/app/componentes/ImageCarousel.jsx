export default function ImageCarousel({ images, currentIndex, onPrev, onNext }) {
  return (
    <div className="relative w-full h-[200px] bg-gray-100 overflow-hidden">
      <img
        src={images[currentIndex]}
        alt={`Imagen ${currentIndex + 1}`}
        className="w-full h-full object-cover transition-all duration-300"
        onError={(e) => {
          console.log("Error al cargar imagen en ImageCarousel:", images[currentIndex]);
          e.target.src = "/propiedades/casa.png";
        }}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={onPrev}
            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-1 shadow hover:bg-opacity-100 transition"
          >
            ◀
          </button>
          <button
            onClick={onNext}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-1 shadow hover:bg-opacity-100 transition"
          >
            ▶
          </button>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <span
                key={index}
                className={`h-2 w-2 rounded-full ${
                  index === currentIndex ? "bg-white" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}