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
      {/* Mobile toggle */}
      <div className="lg:hidden mb-4 flex gap-2">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn-primary text-xs flex items-center gap-2 flex-1 sm:flex-none justify-center"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 12.414V19a1 1 0 01-.447.894l-4 3A1 1 0 018 22v-9.586L3.293 6.707A1 1 0 013 6V4z"
            />
          </svg>
          {showFilters ? "Ocultar filtros" : "Filtros"}
        </button>
        <button onClick={clearFilters} className="btn-secondary text-xs flex-1 sm:flex-none">
          Limpiar
        </button>
      </div>

      {/* Panel */}
      <aside
        className={`${
          showFilters ? "block" : "hidden"
        } lg:block space-y-5 bg-white p-6 rounded-lg border border-[#e7e0d5] lg:border-0 lg:bg-transparent lg:p-2 mb-6 lg:mb-0`}
      >
        <div className="flex justify-between items-center">
          <p className="font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c]">
            Filtros
          </p>
          <button
            onClick={clearFilters}
            className="hidden lg:block font-body text-xs text-[#1a2e44] hover:text-[#1f6fa8] transition-colors"
          >
            Limpiar todo
          </button>
        </div>

        {/* Ubicación */}
        <div>
          <FormField
            label="Ubicación"
            name="ubicacion"
            placeholder="Ej: San Isidro"
            value={filters.ubicacion || ""}
            onChange={handleUbicacionChange}
          />
        </div>

        {/* Tipo de propiedad */}
        <div>
          <label htmlFor="tipo" className="block font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">
            Tipo de propiedad
          </label>
          <select
            id="tipo"
            name="tipo"
            className="form-input"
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

        {/* Superficie */}
        <div>
          <p className="font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-1">
            Superficie (m²)
          </p>
          <div className="flex gap-2">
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

        {/* Habitaciones + Baños */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-2">
              Habitaciones
            </p>
            <div className="space-y-2">
              {habitacionesOptions.map((n) => (
                <label key={n} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-[#e7e0d5] accent-[#1a2e44] flex-shrink-0"
                    checked={filters.habitaciones.includes(n.toString())}
                    onChange={() => handleHabitacionesChange(n.toString())}
                  />
                  <span className="font-body text-xs text-[#1c1917] whitespace-nowrap">
                    {n} hab.
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-2">
              Baños
            </p>
            <div className="space-y-2">
              {banosOptions.map((n) => (
                <label key={n} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-[#e7e0d5] accent-[#1a2e44] flex-shrink-0"
                    checked={filters.banos.includes(n.toString())}
                    onChange={() => handleBanosChange(n.toString())}
                  />
                  <span className="font-body text-xs text-[#1c1917] whitespace-nowrap">
                    {n} baño{n !== 1 ? "s" : ""}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Operación */}
        <div>
          <p className="font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c] mb-2">
            Operación
          </p>
          <div className="space-y-2">
            {estadoOptions.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#e7e0d5] accent-[#1a2e44]"
                  checked={(filters.tipoOperacion || []).includes(value)}
                  onChange={() => handleTipoOperacionChange(value)}
                />
                <span className="font-body text-xs text-[#1c1917]">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Mobile close */}
        <div className="lg:hidden pt-2">
          <button onClick={() => setShowFilters(false)} className="btn-secondary w-full text-xs">
            Cerrar filtros
          </button>
        </div>
      </aside>
    </>
  );
}
