export default function PropertyDetails({ propiedad, activeTab, setActiveTab }) {
  return (
    <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
      <h2 className="text-sm title-font text-gray-500 tracking-widest">
        PROPIEDAD
      </h2>
      <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">
        {propiedad.titulo}
      </h1>
      <div className="flex mb-4">
        <button
          onClick={() => setActiveTab("descripcion")}
          className={`flex-grow py-2 text-lg px-1 ${
            activeTab === "descripcion"
              ? "text-indigo-500 border-b-2 border-indigo-500"
              : "border-b-2 border-gray-300"
          }`}
        >
          Descripción
        </button>
        <button
          onClick={() => setActiveTab("detalles")}
          className={`flex-grow py-2 text-lg px-1 ${
            activeTab === "detalles"
              ? "text-indigo-500 border-b-2 border-indigo-500"
              : "border-b-2 border-gray-300"
          }`}
        >
          Detalles
        </button>
      </div>
      {activeTab === "descripcion" ? (
        <p className="leading-relaxed mb-4">
          {propiedad.descripcion ||
            `Esta propiedad es ideal para quienes buscan ${propiedad.tipo} en ${propiedad.ubicacion}. Cuenta con todas las comodidades necesarias.`}
        </p>
      ) : (
        <div>
          <div className="flex border-t border-gray-200 py-2">
            <span className="text-gray-500">Habitaciones</span>
            <span className="ml-auto text-gray-900">{propiedad.habitaciones}</span>
          </div>
          <div className="flex border-t border-gray-200 py-2">
            <span className="text-gray-500">Baños</span>
            <span className="ml-auto text-gray-900">{propiedad.banos}</span>
          </div>
          <div className="flex border-t border-gray-200 py-2">
            <span className="text-gray-500">Garage</span>
            <span className="ml-auto text-gray-900">
              {propiedad.garage ? "Sí" : "No"}
            </span>
          </div>
          <div className="flex border-t border-gray-200 py-2">
            <span className="text-gray-500">Superficie</span>
            <span className="ml-auto text-gray-900">{propiedad.superficie} m²</span>
          </div>
          <div className="flex border-t border-gray-200 py-2">
            <span className="text-gray-500">Precio</span>
            <span className="ml-auto text-gray-900">
              {propiedad.precio !== undefined && propiedad.precio !== null
                ? `$${propiedad.precio.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : "Consultar"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}