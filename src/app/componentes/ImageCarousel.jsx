export default function ImageCarousel({
    images,
    currentIndex,
    onPrev,
    onNext,
    imageClassName = "h-40 w-full object-cover",
    containerClassName = "relative h-40 w-full",
  }) {
    return (
      <div className={containerClassName}>
        <img
          src={images[currentIndex]}
          alt={`Imagen ${currentIndex + 1}`}
          className={imageClassName}
          onError={(e) => (e.target.src = "/propiedades/casa.png")}
        />
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                onPrev();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
            >
              ❮
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onNext();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
            >
              ❯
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