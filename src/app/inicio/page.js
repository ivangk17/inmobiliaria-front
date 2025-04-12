"use client";

// Hooks
import { useInicio } from "./hooks/useInicio";

// Componentes
import Link from "next/link";

// Utilidades
import { tiposPropiedad, operacionOptions } from "./utils/filtrosConfig";

// URL base del backend
const BACKEND_URL = "http://localhost:3000";

export default function PageInicio() {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio();

  return (
    <section className="bg-white lg:grid lg:place-content-upward lg:gap-8">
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

        <form onSubmit={handleSubmit} className="mt-6 mx-auto max-w-5xl flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Ubicación</label>
            <input
              type="text"
              name="ubicacion"
              placeholder="Ej: Mar del Plata"
              value={filters.ubicacion}
              onChange={handleInputChange}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Tipo</label>
            <select
              name="tipo"
              value={filters.tipo}
              onChange={handleInputChange}
              className="w-full mt-1 p-2 border rounded-lg"
            >
              {tiposPropiedad.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[120px]">
            <label className="block text-gray-700 font-medium">Habitaciones</label>
            <input
              type="number"
              name="habitaciones"
              min="1"
              placeholder="Ej: 3"
              value={filters.habitaciones}
              onChange={handleInputChange}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div className="flex-1 min-w-[120px]">
            <label className="block text-gray-700 font-medium">Baños</label>
            <input
              type="number"
              name="baños"
              min="1"
              placeholder="Ej: 2"
              value={filters.baños}
              onChange={handleInputChange}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div className="flex-1 min-w-[180px]">
            <label className="block text-gray-700 font-medium">Operación</label>
            <select
              name="operacion"
              value={filters.operacion}
              onChange={handleInputChange}
              className="w-full mt-1 p-2 border rounded-lg"
            >
              {operacionOptions.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[120px] mt-6">
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
            >
              Buscar
            </button>
          </div>
        </form>
      </div>

      <span className="flex items-center">
        <span className="h-px flex-1 bg-gray-300"></span>
        <span className="h-px flex-1 bg-gray-300"></span>
      </span>

      <section className="py-12">
        <div className="mx-auto max-w-screen-xl px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
            Propiedades Destacadas
          </h2>

          {loadingDestacadas && (
            <p className="text-center text-gray-600 py-12">Cargando...</p>
          )}
          {errorDestacadas && (
            <p className="text-center text-red-600 py-12">{errorDestacadas}</p>
          )}
          {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
            <p className="text-center text-gray-600 py-12">
              No hay propiedades destacadas para mostrar.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedadesDestacadas.map((propiedad) => (
              <div
                key={propiedad._id}
                className="block rounded-lg shadow-md bg-white overflow-hidden hover:shadow-lg hover:scale-105 transition-transform relative max-w-sm mx-auto"
              >
                <Link href={`/propiedades/${propiedad._id}`}>
                  <div className="relative aspect-w-4 aspect-h-3">
                    <img
                      alt="property image"
                      src={
                        propiedad.imagen && typeof propiedad.imagen === "string" && propiedad.imagen.startsWith("/propiedades/")
                          ? propiedad.imagen
                          : propiedad.imagen && typeof propiedad.imagen === "string"
                          ? `${BACKEND_URL}${propiedad.imagen}`
                          : "/propiedades/casa.png"
                      }
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/propiedades/casa.png";
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold line-clamp-1">{propiedad.titulo}</h3>
                    <p className="text-sm text-gray-600">{propiedad.tipo}</p>
                    <div className="mt-3 text-sm text-gray-500 space-y-1">
                      <p>🏠 {propiedad.habitaciones} habitaciones</p>
                      <p>🛁 {propiedad.baños} baños</p>
                      <p>
                        🚗 {propiedad.garage ? "Tiene garage" : "Sin garage"}
                      </p>
                      <p>📏 {propiedad.superficie} m²</p>
                      <p>
                        💰 {propiedad.enVenta ? "En venta" : "En alquiler"}
                      </p>
                      <p className="line-clamp-1">📍 {propiedad.ubicacion}</p>
                    </div>
                  </div>
                </Link>
                <span className="absolute top-2 right-2 bg-yellow-200 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
                  Destacada
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-screen-xl flex flex-col md:flex-row items-center px-5 py-24">
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <h1 className="text-3xl sm:text-4xl font-medium text-gray-900 mb-4">
            Descubre las Mejores Propiedades
            <br className="hidden lg:inline-block" />
            en Nuestra Inmobiliaria
          </h1>
          <p className="mb-8 leading-relaxed text-gray-600">
            Encuentra casas, departamentos y terrenos que se ajusten a tus necesidades. Nuestro equipo está listo para ayudarte a encontrar el hogar de tus sueños con un servicio personalizado y transparente.
          </p>
          <div className="flex justify-center md:justify-start">
            <Link
              href="/propiedades"
              className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg transition"
            >
              Ver Todas las Propiedades
            </Link>
            <Link
              href="/contacto"
              className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg transition"
            >
              Contáctanos
            </Link>
          </div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img
            className="object-cover object-center rounded"
            alt="Propiedad destacada"
            src="/propiedades/casa2.jpg"
          />
        </div>
      </div>

      <span className="flex items-center">
        <span className="h-px flex-1 bg-gray-300"></span>
        <span className="h-px flex-1 bg-gray-300"></span>
      </span>
    </section>
  );
}