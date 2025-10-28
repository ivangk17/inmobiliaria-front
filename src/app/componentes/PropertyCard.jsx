import Link from "next/link";
import ImageCarousel from "./ImageCarousel";
import StyledLink from "./StyledLink";
import Button from "./Button";

export default function PropertyCard({
  propiedad,
  currentIndex,
  onPrevImage,
  onNextImage,
  images,
  token,
  onDelete,
  onToggleDestacada,
}) {
  // Función para renderizar los precios
  const renderPrices = () => {
    const hasARG = propiedad.precioARG && propiedad.precioARG > 0;
    const hasDOL = propiedad.precioDOL && propiedad.precioDOL > 0;
    const hasLegacyPrice = propiedad.precio && propiedad.precio > 0;

    // Si no tiene ningún precio, mostrar "Consultar"
    if (!hasARG && !hasDOL && !hasLegacyPrice) {
      return (
        <p className="text-lg font-bold text-blue-600 mt-2">💬 Consultar</p>
      );
    }

    // Si tiene ambos precios
    if (hasARG && hasDOL) {
      return (
        <div className="mt-2 space-y-1">
          <p className="text-base font-bold text-green-600">
            💰 ${propiedad.precioARG.toLocaleString("es-AR")} ARS
          </p>
          <p className="text-base font-bold text-blue-600">
            💵 U$S {propiedad.precioDOL.toLocaleString("es-AR")} USD
          </p>
        </div>
      );
    }

    // Si solo tiene precio en ARS
    if (hasARG) {
      return (
        <p className="text-lg font-bold text-green-600 mt-2">
          💰 ${propiedad.precioARG.toLocaleString("es-AR")} ARS
        </p>
      );
    }

    // Si solo tiene precio en USD
    if (hasDOL) {
      return (
        <p className="text-lg font-bold text-blue-600 mt-2">
          💵 U$S {propiedad.precioDOL.toLocaleString("es-AR")} USD
        </p>
      );
    }

    // Si solo tiene precio legacy
    if (hasLegacyPrice) {
      return (
        <p className="text-lg font-bold text-green-600 mt-2">
          💲 ${propiedad.precio.toLocaleString("es-AR")}
        </p>
      );
    }

    // Fallback
    return (
      <p className="text-lg font-bold text-blue-600 mt-2">💬 Consultar</p>
    );
  };

  return (
    <div className="block rounded-lg shadow-md bg-white overflow-hidden hover:shadow-lg hover:scale-105 transition-transform relative flex flex-col">
      <Link
        href={`/propiedades/${propiedad._id}`}
        className="flex flex-col flex-grow"
      >
        <ImageCarousel
          images={images}
          currentIndex={currentIndex}
          onPrev={onPrevImage}
          onNext={onNextImage}
        />
        <div className="p-4 flex flex-col flex-grow overflow-hidden">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {propiedad.titulo}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-1">
            {propiedad.tipo}
          </p>

          {/* SECCIÓN DE PRECIOS ACTUALIZADA */}
          {renderPrices()}

          <div className="mt-3 text-sm text-gray-500 space-y-1 flex-grow overflow-hidden">
            {propiedad.habitaciones > 0 && (
              <p className="line-clamp-1">
                🏠 {propiedad.habitaciones} habitaciones
              </p>
            )}
            {propiedad.banos > 0 && (
              <p className="line-clamp-1">🛁 {propiedad.banos} baños</p>
            )}
            {propiedad.garage && (
              <p className="line-clamp-1">
                🚗 {propiedad.garage ? "Tiene garage" : "Sin garage"}
              </p>
            )}
            {propiedad.superficie > 0 && (
              <p className="line-clamp-1">📏 {propiedad.superficie} m²</p>
            )}
            <p className="line-clamp-1">
              {/* Mostrar según tipoOperacion si existe, si no usar el legacy enVenta boolean */}
              {propiedad.tipoOperacion ? (
                propiedad.tipoOperacion.toLowerCase() === 'venta' ? '💰 En venta' :
                propiedad.tipoOperacion.toLowerCase() === 'alquiler' ? '🏠 En alquiler' :
                propiedad.tipoOperacion.toLowerCase() === 'fondo_comercio' ? '🏬 Fondo de Comercio' : null
              ) : (
                // Legacy fallback
                propiedad.enVenta !== undefined ? (propiedad.enVenta ? '💰 En venta' : '🏠 En alquiler') : null
              )}
            </p>
            <p className="line-clamp-1">📍 {propiedad.ubicacion}</p>
          </div>
        </div>
      </Link>

      {/* Botones de administración */}
      {token && onDelete && onToggleDestacada && (
        <div className="p-4 flex flex-wrap gap-3 ml-2 justify-start">
          <StyledLink href={`/admin/editar/${propiedad._id}`} variant="blue">
            Editar
          </StyledLink>
          <Button
            onClick={() => onDelete?.(propiedad._id)}
            variant="danger"
            disabled={!onDelete}
          >
            Eliminar
          </Button>
          <Button
            onClick={() =>
              onToggleDestacada?.(propiedad._id, propiedad.destacada)
            }
            variant={propiedad.destacada ? "warning" : "success"}
            disabled={!onToggleDestacada}
          >
            {propiedad.destacada ? "Desmarcar" : "Destacar"}
          </Button>
        </div>
      )}

      {/* Badge de destacada */}
      {propiedad.destacada && (
        <span className="absolute top-2 right-2 bg-yellow-200 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
          Destacada
        </span>
      )}
    </div>
  );
}