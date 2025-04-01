export default function Home() {
  return (
    <section className="bg-white lg:grid lg:h-screen lg:place-content-upward lg:gap-8">
      <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-prose text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Encuentra tu  
            <strong className="text-indigo-600"> hogar </strong>
            ideal con nuestra inmobiliaria
          </h1>

          <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
            Explora nuestra selección de propiedades en venta y alquiler. Filtra según tus necesidades y encuentra la casa de tus sueños.
          </p>
        </div>

        {/* 🔹 Filtros en una sola fila 🔹 */}
        <form className="mt-6 mx-auto max-w-5xl flex flex-wrap items-center gap-4">
          
          {/* Ubicación */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Ubicación</label>
            <input
              type="text"
              placeholder="Ej: Mar del Plata"
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          {/* Tipo de Propiedad */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Tipo</label>
            <select className="w-full mt-1 p-2 border rounded-lg">
              <option value="">Selecciona</option>
              <option value="casa">Casa</option>
              <option value="departamento">Departamento</option>
              <option value="terreno">Terreno</option>
            </select>
          </div>

          {/* Habitaciones */}
          <div className="flex-1 min-w-[120px]">
            <label className="block text-gray-700 font-medium">Habitaciones</label>
            <input type="number" min="1" placeholder="Ej: 3" className="w-full mt-1 p-2 border rounded-lg" />
          </div>

          {/* Baños */}
          <div className="flex-1 min-w-[120px]">
            <label className="block text-gray-700 font-medium">Baños</label>
            <input type="number" min="1" placeholder="Ej: 2" className="w-full mt-1 p-2 border rounded-lg" />
          </div>

          {/* Tipo de Operación */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Operación</label>
            <select className="w-full mt-1 p-2 border rounded-lg">
              <option value="">Selecciona</option>
              <option value="venta">Venta</option>
              <option value="alquiler">Alquiler</option>
            </select>
          </div>

          {/* Botón de Buscar */}
          <div className="flex-1 min-w-[120px] mt-6">
            <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition">
              Buscar
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}
