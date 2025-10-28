export default function PropertyDetails({ propiedad, activeTab, setActiveTab }) {
  const formatPrice = (price) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('es-AR').format(price);
  };

  const renderPriceSection = () => {
    const hasARG = propiedad.precioARG && propiedad.precioARG > 0;
    const hasDOL = propiedad.precioDOL && propiedad.precioDOL > 0;
    const hasLegacyPrice = propiedad.precio && propiedad.precio > 0;

    // Si no tiene ningún precio, mostrar "Consultar"
    if (!hasARG && !hasDOL && !hasLegacyPrice) {
      return (
        <div className="mb-6">
          <h2 className="text-sm title-font text-gray-500 tracking-widest mb-2">PRECIO</h2>
          <div className="flex items-center">
            <span className="text-3xl font-bold text-blue-600">Consultar</span>
            <span className="ml-2 text-sm text-gray-500">💬 Contactanos</span>
          </div>
        </div>
      );
    }

    return (
      <div className="mb-6">
        <h2 className="text-sm title-font text-gray-500 tracking-widest mb-2">
          {hasARG && hasDOL ? "PRECIOS" : "PRECIO"}
        </h2>
        <div className="space-y-2">
          {/* Precio en Pesos Argentinos */}
          {hasARG && (
            <div className="flex items-center">
              <span className="text-2xl font-bold text-green-600">
                💰 $ {formatPrice(propiedad.precioARG)}
              </span>
              <span className="ml-2 text-sm text-gray-500">ARS</span>
            </div>
          )}
          
          {/* Precio en Dólares */}
          {hasDOL && (
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">
                💵 U$S {formatPrice(propiedad.precioDOL)}
              </span>
              <span className="ml-2 text-sm text-gray-500">USD</span>
            </div>
          )}
          
          {/* Precio Legacy (solo si no hay otros precios) */}
          {hasLegacyPrice && !hasARG && !hasDOL && (
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-700">
                $ {formatPrice(propiedad.precio)}
              </span>
              <span className="ml-2 text-sm text-gray-500">Precio</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
      <h2 className="text-sm title-font text-gray-500 tracking-widest mb-1">
        {propiedad.tipo?.toUpperCase() || "PROPIEDAD"}
      </h2>
      <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">
        {propiedad.titulo}
      </h1>
      
      {/* SECCIÓN DE PRECIOS ACTUALIZADA */}
      {renderPriceSection()}

      {/* Navegación de pestañas */}
      <div className="flex mb-4 border-b border-gray-200">
        <button
          className={`py-2 px-4 text-sm font-medium ${
            activeTab === "detalles"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("detalles")}
        >
          Detalles
        </button>
        <button
          className={`py-2 px-4 text-sm font-medium ${
            activeTab === "descripcion"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("descripcion")}
        >
          Descripción
        </button>
        <button
          className={`py-2 px-4 text-sm font-medium ${
            activeTab === "ubicacion"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("ubicacion")}
        >
          Ubicación
        </button>
      </div>

      {/* Contenido de pestañas */}
      <div className="min-h-[200px]">
        {activeTab === "detalles" && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Características</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <span className="text-2xl mr-2">🏠</span>
                <div>
                  <p className="text-sm text-gray-500">Tipo</p>
                  <p className="font-medium">{propiedad.tipo}</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">🛏️</span>
                <div>
                  <p className="text-sm text-gray-500">Habitaciones</p>
                  <p className="font-medium">{propiedad.habitaciones}</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">🚿</span>
                <div>
                  <p className="text-sm text-gray-500">Baños</p>
                  <p className="font-medium">{propiedad.banos}</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">📐</span>
                <div>
                  <p className="text-sm text-gray-500">Superficie</p>
                  <p className="font-medium">{propiedad.superficie} m²</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">
                  {propiedad.garage ? "🚗" : "🚫"}
                </span>
                <div>
                  <p className="text-sm text-gray-500">Garage</p>
                  <p className="font-medium">
                    {propiedad.garage ? "Sí" : "No"}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">
                    {propiedad.tipoOperacion && propiedad.tipoOperacion.toLowerCase() === 'venta' ? "💰" : propiedad.tipoOperacion && propiedad.tipoOperacion.toLowerCase() === 'alquiler' ? "🏠" : "🏬"}
                  </span>
                  <div>
                    <p className="text-sm text-gray-500">Operación</p>
                    <p className="font-medium">
                      {propiedad.tipoOperacion ? (
                        propiedad.tipoOperacion.toLowerCase() === 'venta' ? 'En venta' :
                        propiedad.tipoOperacion.toLowerCase() === 'alquiler' ? 'En alquiler' :
                        propiedad.tipoOperacion.toLowerCase() === 'fondo_comercio' ? 'Fondo de Comercio' : null
                      ) : (
                        propiedad.enVenta !== undefined ? (propiedad.enVenta ? 'En venta' : 'En alquiler') : null
                      )}
                    </p>
                  </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "descripcion" && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Descripción</h3>
            <p className="text-gray-700 leading-relaxed">
              {propiedad.descripcion || "No hay descripción disponible."}
            </p>
          </div>
        )}

        {activeTab === "ubicacion" && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Ubicación</h3>
            <div className="flex items-center">
              <span className="text-2xl mr-2">📍</span>
              <div>
                <p className="text-lg font-medium">{propiedad.ubicacion}</p>
                <p className="text-sm text-gray-500">
                  Dirección de la propiedad
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}