import FormField from "./FormField.jsx";
import Button from "./Button.jsx";

export default function FiltersSection({
  filters,
  handleTipoChange,
  handleHabitacionesChange,
  handleBanosChange,
  handleTipoOperacionChange,
  handleUbicacionChange,
  handleSuperficieMinChange,
  handleSuperficieMaxChange,
  clearFilters,
  showFilters,
  setShowFilters,
  tiposPropiedad,
  habitacionesOptions,
  banosOptions,
  estadoOptions,
}) {
  return (
    <>
      <div className="lg:hidden mb-4 flex gap-2">
        <Button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 w-full sm:w-auto"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 12.414V19a1 1 0 01-.447.894l-4 3A1 1 0 018 22v-9.586L3.293 6.707A1 1 0 013 6V4z"
            />
          </svg>
          {showFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
        </Button>
        <Button onClick={clearFilters} variant="secondary" className="w-full sm:w-auto">
          Limpiar Filtros
        </Button>
      </div>
      <aside
        className={`${
          showFilters ? "block" : "hidden"
        } lg:block space-y-4 bg-white p-7 rounded-lg shadow-md lg:shadow-none lg:p-2.5 mb-6 lg:mb-0 transition-all duration-300`}
      >
        <div className="flex justify-between items-center">
          <p className="block text-xs font-medium text-gray-900">Filtros</p>
          <button
            onClick={clearFilters}
            className="text-sm text-indigo-600 hover:text-indigo-800 hidden lg:block"
          >
            Limpiar Filtros
          </button>
        </div>
        <div>
          <FormField
            label="Ubicación"
            name="ubicacion"
            placeholder="Ej: San isidro"
            value={filters.ubicacion || ""}
            onChange={handleUbicacionChange}
          />
        </div>
        <div>
          <label htmlFor="tipo" className="block text-xs font-medium text-gray-700">
            Tipo de Propiedad
          </label>
          <select
            id="tipo"
            name="tipo"
            className="mt-1 w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            value={filters.tipo || ""}
            onChange={(e) => handleTipoChange(e.target.value)}
          >
            {tiposPropiedad.map(({ value, label, disabled }) => (
              <option key={value} value={value} disabled={disabled}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className="block text-xs font-medium text-gray-700">Superficie (m²)</p>
          <div className="mt-2 flex gap-2">
            <FormField
              name="superficieMin"
              type="number"
              placeholder="Min"
              min="0"
              value={filters.superficieMin || ""}
              onChange={handleSuperficieMinChange}
              className="w-1/2"
            />
            <FormField
              name="superficieMax"
              type="number"
              placeholder="Max"
              min="0"
              value={filters.superficieMax || ""}
              onChange={handleSuperficieMaxChange}
              className="w-1/2"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-9">
          <div>
            <p className="block text-xs font-medium text-gray-700">Habitaciones</p>
            <div className="mt-1 space-y-2">
              {habitacionesOptions.map((n) => (
                <label key={n} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded border-gray-300 flex-shrink-0"
                    checked={filters.habitaciones.includes(n.toString())}
                    onChange={() => handleHabitacionesChange(n.toString())}
                  />
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    {n} habitación{n !== 1 ? "es" : ""}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="block text-xs font-medium text-gray-700">Baños</p>
            <div className="mt-1 space-y-2">
              {banosOptions.map((n) => (
                <label key={n} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded border-gray-300 flex-shrink-0"
                    checked={filters.banos.includes(n.toString())}
                    onChange={() => handleBanosChange(n.toString())}
                  />
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    {n} baño{n !== 1 ? "s" : ""}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <div>
          <p className="block text-xs font-medium text-gray-700">Operacion</p>
          <div className="mt-1 space-y-2">
            {estadoOptions.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="size-5 rounded border-gray-300"
                  checked={(filters.tipoOperacion || []).includes(value)}
                  onChange={() => handleTipoOperacionChange(value)}
                />
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="lg:hidden mt-4">
          <Button
            onClick={() => setShowFilters(false)}
            variant="secondary"
            className="w-full"
          >
            Cerrar Filtros
          </Button>
        </div>
      </aside>
    </>
  );
}