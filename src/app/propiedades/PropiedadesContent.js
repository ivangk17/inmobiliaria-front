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
import PropertyCard from "@/app/componentes/PropertyCard";
import FiltersSection from "@/app/componentes/FiltersSection";

// Servicios
import { deletePropiedad, toggleDestacada } from "./services/propiedadesService";

// Utilidades
import { tiposPropiedad, habitacionesOptions, banosOptions, estadoOptions } from "./utils/filtrosConfig";

// URL base del backend
const url = "https://inmobiliaria-back.onrender.com/";

export default function PropiedadesContent() {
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
    if (filters.tipo) params.set("tipo", filters.tipo); // Cambiado de join(",") a string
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
    <div>
      {error && <p className="text-center text-red-600 mb-4">{error}</p>}

      <div className="lg:grid lg:grid-cols-5 lg:gap-8">
        <div className="lg:col-span-1 -ml-6">
          <FiltersSection
            filters={filters}
            handleTipoChange={handleTipoChange}
            handleHabitacionesChange={handleHabitacionesChange}
            handleBanosChange={handleBanosChange}
            handleEnVentaChange={handleEnVentaChange}
            handleUbicacionChange={handleUbicacionChange}
            handleSuperficieMinChange={handleSuperficieMinChange}
            handleSuperficieMaxChange={handleSuperficieMaxChange}
            clearFilters={clearFilters}
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            tiposPropiedad={tiposPropiedad}
            habitacionesOptions={habitacionesOptions}
            banosOptions={banosOptions}
            estadoOptions={estadoOptions}
          />
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-5xl">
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
                    console.log(`🚩 Imagen principal de propiedad ${propiedad._id}: ${propiedad.imagen}`);
                    images.push(
                      propiedad.imagen.startsWith("https://res.cloudinary.com")
                        ? propiedad.imagen // URL de Cloudinary
                        : propiedad.imagen.startsWith("/propiedades/")
                        ? propiedad.imagen // Imagen local estática
                        : propiedad.imagen.startsWith("/uploads/")
                        ? `${url}${propiedad.imagen}` // Imagen antigua en el backend
                        : "/propiedades/casa.png" // Imagen por defecto
                    );
                  }
                  if (propiedad.imagenes && Array.isArray(propiedad.imagenes)) {
                    propiedad.imagenes.forEach((img, index) => {
                      if (img && typeof img === "string") {
                        console.log(`🚩 Imagen adicional ${index} de propiedad ${propiedad._id}: ${img}`);
                        images.push(
                          img.startsWith("https://res.cloudinary.com")
                            ? img // URL de Cloudinary
                            : img.startsWith("/propiedades/")
                            ? img // Imagen local estática
                            : img.startsWith("/uploads/")
                            ? `${url}${img}` // Imagen antigua en el backend
                            : "/propiedades/casa.png" // Imagen por defecto
                        );
                      }
                    });
                  }
                  if (images.length === 0) {
                    console.log(`🚩 No se encontraron imágenes para propiedad ${propiedad._id}, usando predeterminada`);
                    images.push("/propiedades/casa.png");
                  }

                  const currentIndex = currentImageIndices[propiedad._id] || 0;

                  return (
                    <PropertyCard
                      key={propiedad._id}
                      propiedad={propiedad}
                      currentIndex={currentIndex}
                      onPrevImage={() => handlePrevImage(propiedad._id, images.length)}
                      onNextImage={() => handleNextImage(propiedad._id, images.length)}
                      images={images}
                      token={token}
                      onDelete={handleDelete}
                      onToggleDestacada={handleToggleDestacada}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}