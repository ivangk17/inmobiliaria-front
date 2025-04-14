"use client";

// Hooks
import { useAuth } from "@/context/AuthContext";
import { usePropiedades } from "./hooks/usePropiedades";
import { useCarrusel } from "./hooks/useCarrusel";
import { useFiltros } from "./hooks/useFiltros";
import { useModals } from "./hooks/useModals";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

// Componentes
import Link from "next/link";
import Swal from "sweetalert2";

// Servicios
import { deletePropiedad, toggleDestacada } from "./services/propiedadesService";

// Utilidades
import { tiposPropiedad, habitacionesOptions, banosOptions, estadoOptions } from "./utils/filtrosConfig";

// URL base del backend
const BACKEND_URL = process.env.NEXT_PUBLIC_URL_API || "http://localhost:3000";

export default function PropiedadesPage() {
  const { token } = useAuth();
  const { filters, setFilters, handleTipoChange, handleHabitacionesChange, handleBanosChange, handleEnVentaChange, handleUbicacionChange, handleSuperficieMinChange, handleSuperficieMaxChange, clearFilters } = useFiltros();
  const { propiedades, setPropiedades, loading, error } = usePropiedades(filters);
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedades);
  const { showFilters, setShowFilters } = useModals();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Actualizar la URL cuando cambian los filtros
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.tipo.length > 0) params.set("tipo", filters.tipo.join(","));
    if (filters.habitaciones.length > 0) params.set("habitaciones", filters.habitaciones.join(","));
    if (filters.banos.length > 0) params.set("banos", filters.banos.join(","));
    if (filters.enVenta.length > 0) params.set("enVenta", filters.enVenta.join(","));
    if (filters.superficieMin) params.set("superficieMin", filters.superficieMin);
    if (filters.superficieMax) params.set("superficieMax", filters.superficieMax);
    if (filters.ubicacion) params.set("ubicacion", filters.ubicacion);

    router.push(`/propiedades?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "¡Esta acción no se puede deshacer!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deletePropiedad(id, token);
        setPropiedades(propiedades.filter((prop) => prop._id !== id));
        Swal.fire({
          title: "¡Eliminada!",
          text: "La propiedad ha sido eliminada.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (err) {
        Swal.fire({
          title: "Error",
          text: err.message || "No se pudo eliminar la propiedad.",
          icon: "error",
          confirmButtonColor: "#4f46e5",
          confirmButtonText: "OK",
        });
      }
    }
  };

  const handleToggleDestacada = async (id, destacada) => {
    try {
      const updatedPropiedad = await toggleDestacada(id, destacada, token);
      setPropiedades(
        propiedades.map((prop) =>
          prop._id === id ? { ...prop, destacada: updatedPropiedad.destacada } : prop
        )
      );
      await Swal.fire({
        title: updatedPropiedad.destacada ? "Propiedad destacada" : "Propiedad desmarcada",
        text: updatedPropiedad.destacada
          ? "La propiedad ahora está destacada."
          : "La propiedad ya no está destacada.",
        icon: "success",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.message,
        icon: "error",
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">Propiedades</h2>
        <p className="mt-2 text-gray-500">Explora nuestras opciones de propiedades.</p>
      </header>

      {error && <p className="text-center text-red-600 mb-4">{error}</p>}

      <div className="lg:grid lg:grid-cols-4 lg:gap-8">
        {/* Botón para mostrar los filtros en pantallas pequeñas */}
        <div className="lg:hidden mb-4 flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition w-full sm:w-auto"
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
          </button>
          <button
            onClick={clearFilters}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition w-full sm:w-auto"
          >
            Limpiar Filtros
          </button>
        </div>

        {/* Filtros */}
        <aside
          className={`${
            showFilters ? "block" : "hidden"
          } lg:block space-y-4 bg-white p-6 rounded-lg shadow-md lg:shadow-none lg:p-0 mb-6 lg:mb-0 transition-all duration-300`}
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
            <p className="block text-xs font-medium text-gray-700">Ubicación</p>
            <input
              type="text"
              placeholder="Ej: San fernando"
              value={filters.ubicacion}
              onChange={handleUbicacionChange}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
            />
          </div>

          <div>
            <p className="block text-xs font-medium text-gray-700">Tipo de Propiedad</p>
            <div className="mt-1 space-y-2">
              {tiposPropiedad.map((tipo) => (
                <label key={tipo} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-5 rounded border-gray-300"
                    checked={filters.tipo.includes(tipo)}
                    onChange={() => handleTipoChange(tipo)}
                  />
                  <span className="text-sm font-medium text-gray-700">{tipo}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="block text-xs font-medium text-gray-700">Superficie (m²)</p>
            <div className="mt-2 flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.superficieMin}
                onChange={handleSuperficieMinChange}
                min="0"
                className="w-1/2 rounded border-gray-300 px-2 py-1 text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.superficieMax}
                onChange={handleSuperficieMaxChange}
                min="0"
                className="w-1/2 rounded border-gray-300 px-2 py-1 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="block text-xs font-medium text-gray-700">Habitaciones</p>
              <div className="mt-1 space-y-2">
                {habitacionesOptions.map((n) => (
                  <label key={n} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="size-5 rounded border-gray-300"
                      checked={filters.habitaciones.includes(n.toString())}
                      onChange={() => handleHabitacionesChange(n.toString())}
                    />
                    <span className="text-sm font-medium text-gray-700">{n} habitaciones</span>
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
                      className="size-5 rounded border-gray-300"
                      checked={filters.banos.includes(n.toString())}
                      onChange={() => handleBanosChange(n.toString())}
                    />
                    <span className="text-sm font-medium text-gray-700">{n} baños</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="block text-xs font-medium text-gray-700">Estado</p>
            <div className="mt-1 space-y-2">
              {estadoOptions.map(({ value, label }) => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-5 rounded border-gray-300"
                    checked={filters.enVenta.includes(value)}
                    onChange={() => handleEnVentaChange(value)}
                  />
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:hidden mt-4">
            <button
              onClick={() => setShowFilters(false)}
              className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Cerrar Filtros
            </button>
          </div>
        </aside>

        <div className="lg:col-span-3">
        {loading ? (
          <p className="text-center text-gray-600 py-12">Cargando propiedades...</p>
        ) : error ? (
          <p className="text-center text-red-600 py-12">{error}</p>
        ) : propiedades.length === 0 ? (
          <p className="text-center text-gray-600 py-12">No se encontraron propiedades.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedades.map((propiedad) => {
              const images = [];
              if (propiedad.imagen && typeof propiedad.imagen === "string") {
                console.log("Ruta de imagen principal:", propiedad.imagen);
                images.push(
                  propiedad.imagen.startsWith("/propiedades/")
                    ? propiedad.imagen
                    : propiedad.imagen.startsWith("/uploads/")
                    ? `http://localhost:3000${propiedad.imagen}` // Usamos directamente el puerto 3000 sin /api
                    : "/propiedades/casa.png"
                );
              }
              if (propiedad.imagenes && Array.isArray(propiedad.imagenes)) {
                propiedad.imagenes.forEach((img) => {
                  if (img && typeof img === "string") {
                    console.log("Ruta de imagen secundaria:", img);
                    images.push(
                      img.startsWith("/propiedades/")
                        ? img
                        : img.startsWith("/uploads/")
                        ? `http://localhost:3000${img}` // Usamos directamente el puerto 3000 sin /api
                        : "/propiedades/casa.png"
                    );
                  }
                });
              }
              if (images.length === 0) {
                console.log("No se encontraron imágenes, usando predeterminada");
                images.push("/propiedades/casa.png");
              }

              const currentIndex = currentImageIndices[propiedad._id] || 0;

              return (
                <div
                  key={propiedad._id}
                  className="block rounded-lg shadow-md bg-white overflow-hidden hover:shadow-lg hover:scale-105 transition-transform relative"
                >
                  <Link href={`/propiedades/${propiedad._id}`}>
                    <div className="relative h-40 w-full">
                      <img
                        src={images[currentIndex]}
                        alt={`Imagen de ${propiedad.titulo}`}
                        className="h-40 w-full object-cover"
                        onError={(e) => {
                          console.log("Error al cargar imagen:", images[currentIndex]);
                          e.target.src = "/propiedades/casa.png";
                        }}
                        />
                        {images.length > 1 && (
                          <>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                handlePrevImage(propiedad._id, images.length);
                              }}
                              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
                            >
                              ❮
                            </button>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                handleNextImage(propiedad._id, images.length);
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
                      <div className="p-4">
                        <h3 className="text-lg font-semibold">{propiedad.titulo}</h3>
                        <p className="text-sm text-gray-600">{propiedad.tipo}</p>
                        <div className="mt-3 text-sm text-gray-500">
                          <p>🏠 {propiedad.habitaciones} habitaciones</p>
                          <p>🛁 {propiedad.banos} baños</p>
                          <p>🚗 {propiedad.garage ? "Tiene garage" : "Sin garage"}</p>
                          <p>📏 {propiedad.superficie} m²</p>
                          <p>💰 {propiedad.enVenta ? "En venta" : "En alquiler"}</p>
                          <p>📍 {propiedad.ubicacion}</p>
                        </div>
                      </div>
                    </Link>
                    {token && (
                      <div className="p-4 flex flex-wrap gap-3 ml-2 justify-start">
                        <Link
                          href={`/admin/editar/${propiedad._id}`}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() => handleDelete(propiedad._id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                        >
                          Eliminar
                        </button>
                        <button
                          onClick={() => handleToggleDestacada(propiedad._id, propiedad.destacada)}
                          className={`px-4 py-2 rounded-lg text-white transition ${
                            propiedad.destacada
                              ? "bg-yellow-600 hover:bg-yellow-700"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {propiedad.destacada ? "Desmarcar" : "Destacar"}
                        </button>
                      </div>
                    )}
                    {propiedad.destacada && (
                      <span className="absolute top-2 right-2 bg-yellow-200 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
                        Destacada
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}