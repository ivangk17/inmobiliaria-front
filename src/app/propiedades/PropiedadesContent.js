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
import { SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/jsonLd";

// Servicios
import { deletePropiedad, toggleDestacada } from "./services/propiedadesService";

// Utilidades
import { tiposPropiedad, habitacionesOptions, banosOptions, estadoOptions } from "./utils/filtrosConfig";

const legacyBackendUrl = process.env.NEXT_PUBLIC_URL_API?.split("/api")[0] ?? "";

export default function PropiedadesContent() {
  const { token } = useAuth();
  const { filters, setFilters, handleTipoChange, handleHabitacionesChange, handleBanosChange, handleTipoOperacionChange, handleUbicacionChange, handleSuperficieMinChange, handleSuperficieMaxChange, handlePrecioMinChange, handlePrecioMaxChange, clearFilters } = useFiltros();
  const { propiedades, setPropiedades, loading, error } = usePropiedades(filters);
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedades);
  const { showFilters, setShowFilters } = useModals();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Generar Schema.org para la lista de propiedades
  const generatePropertyListSchema = () => {
    if (!propiedades || propiedades.length === 0) return null;

    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Propiedades en San Fernando, Buenos Aires",
      "description": "Lista de propiedades disponibles para venta y alquiler en San Fernando",
      "numberOfItems": propiedades.length,
      "itemListElement": propiedades.slice(0, 10).map((propiedad, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "RealEstateListing",
          "@id": `${SITE_URL}/propiedades/${propiedad._id}`,
          "name": `${propiedad.tipo} en ${propiedad.ubicacion}`,
          "description": propiedad.descripcion || `${propiedad.tipo} de ${propiedad.habitaciones} habitaciones en ${propiedad.ubicacion}`,
          "url": `${SITE_URL}/propiedades/${propiedad._id}`,
          "image": propiedad.imagen || "/propiedades/casa.png",
          "offers": {
            "@type": "Offer",
            "priceCurrency": propiedad.precioARG ? "ARS" : "USD",
            "price": propiedad.precioARG || propiedad.precioDOL,
            "availability": "https://schema.org/InStock",
            "seller": {
              "@type": "RealEstateAgent",
              "name": "Fiore j. Folino Propiedades"
            }
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": propiedad.ubicacion,
            "addressRegion": "Buenos Aires",
            "addressCountry": "AR"
          },
          "floorSize": {
            "@type": "QuantitativeValue",
            "value": propiedad.superficie,
            "unitCode": "MTK"
          },
          "numberOfRooms": propiedad.habitaciones,
          "numberOfBathroomsTotal": propiedad.banos
        }
      }))
    };
  };

  // Actualizar la URL cuando cambian los filtros
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.tipo) params.set("tipo", filters.tipo);
    if (filters.habitaciones.length > 0) params.set("habitaciones", filters.habitaciones.join(","));
    if (filters.banos.length > 0) params.set("banos", filters.banos.join(","));
    if (filters.tipoOperacion && filters.tipoOperacion.length > 0) {
      params.set("tipoOperacion", filters.tipoOperacion.join(","));
      // Compatibilidad con URLs antiguas: añadir enVenta cuando corresponda
      const enVentaVals = filters.tipoOperacion
        .filter(t => t === 'venta' || t === 'alquiler')
        .map(t => (t === 'venta' ? 'true' : 'false'));
      if (enVentaVals.length > 0) params.set("enVenta", enVentaVals.join(","));
    }
    if (filters.superficieMin) params.set("superficieMin", filters.superficieMin);
    if (filters.superficieMax) params.set("superficieMax", filters.superficieMax);
    if (filters.ubicacion) params.set("ubicacion", filters.ubicacion);
    if (filters.precioMin) params.set("precioMin", filters.precioMin);
    if (filters.precioMax) params.set("precioMax", filters.precioMax);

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

  // Generar texto descriptivo para filtros activos
  const getActiveFiltersText = () => {
    const activeFilters = [];
    if (filters.tipo) activeFilters.push(filters.tipo);
    if (filters.ubicacion) activeFilters.push(`en ${filters.ubicacion}`);
    if (filters.habitaciones.length > 0) activeFilters.push(`${filters.habitaciones.join(', ')} habitaciones`);
    if (filters.tipoOperacion && filters.tipoOperacion.length > 0) {
      const estados = filters.tipoOperacion.map(e => e);
      activeFilters.push(`en ${estados.join(' y ')}`);
    }
    return activeFilters.length > 0 ? ` - ${activeFilters.join(', ')}` : '';
  };

  const propertyListSchema = generatePropertyListSchema();

  return (
    <>
      {/* Schema.org JSON-LD para la lista de propiedades */}
      {propertyListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(propertyListSchema)
          }}
        />
      )}

      <div itemScope itemType="https://schema.org/ItemList">
        {/* Meta información para SEO */}
        <meta itemProp="numberOfItems" content={propiedades?.length || 0} />
        <meta itemProp="name" content={`Propiedades en San Fernando${getActiveFiltersText()}`} />
        
        {error && (
          <div className="text-center text-red-600 mb-4 p-4 bg-red-50 rounded-lg" role="alert">
            <p>{error}</p>
          </div>
        )}

        <div className="lg:grid lg:grid-cols-5 lg:gap-8">
          {/* Sección de Filtros */}
          <div className="lg:col-span-1 -ml-6">
            <aside aria-label="Filtros de búsqueda">
              <FiltersSection
                filters={filters}
                handleTipoChange={handleTipoChange}
                handleHabitacionesChange={handleHabitacionesChange}
                handleBanosChange={handleBanosChange}
                handleTipoOperacionChange={handleTipoOperacionChange}
                handleUbicacionChange={handleUbicacionChange}
                handleSuperficieMinChange={handleSuperficieMinChange}
                handleSuperficieMaxChange={handleSuperficieMaxChange}
                handlePrecioMinChange={handlePrecioMinChange}
                handlePrecioMaxChange={handlePrecioMaxChange}
                clearFilters={clearFilters}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                tiposPropiedad={tiposPropiedad}
                habitacionesOptions={habitacionesOptions}
                banosOptions={banosOptions}
                estadoOptions={estadoOptions}
              />
            </aside>
          </div>

          {/* Sección de Resultados */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-5xl">
              {loading ? (
                <div className="text-center py-12" aria-live="polite">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a2e44] mb-4"></div>
                  <p className="font-body text-[#78716c] text-sm">Cargando propiedades...</p>
                </div>
              ) : error ? (
                <div className="text-center py-12" role="alert">
                  <p className="font-body text-[#1c1917] text-base">{error}</p>
                  <p className="font-body text-[#78716c] text-sm mt-2">Intentá recargar la página o contactanos</p>
                </div>
              ) : propiedades.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="font-display text-xl font-semibold text-[#1c1917] mb-2">
                    No se encontraron propiedades
                  </h3>
                  <p className="font-body text-[#78716c] text-sm mb-6">
                    No hay propiedades que coincidan con los filtros activos{getActiveFiltersText()}.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button onClick={clearFilters} className="btn-primary text-sm">
                      Limpiar filtros
                    </button>
                    <Link href="/contacto" className="btn-secondary text-sm">
                      Contáctanos para más opciones
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Información de resultados */}
                  <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#1c1917]">
                        {propiedades.length} {propiedades.length === 1 ? 'Propiedad encontrada' : 'Propiedades encontradas'}
                        {getActiveFiltersText()}
                      </h2>
                      <p className="font-body text-sm text-[#78716c] mt-1">
                        Propiedades verificadas en San Fernando y alrededores
                      </p>
                    </div>

                    <div className="mt-3 sm:mt-0">
                      <Link href="/contacto" className="btn-secondary text-xs">
                        Consulta personalizada
                      </Link>
                    </div>
                  </div>

                  {/* Grid de propiedades */}
                  <div 
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    itemScope 
                    itemType="https://schema.org/ItemList"
                  >
                    {propiedades.map((propiedad, index) => {
                      const images = [];
                      if (propiedad.imagen && typeof propiedad.imagen === "string") {
                        images.push(
                          propiedad.imagen.startsWith("https://res.cloudinary.com")
                            ? propiedad.imagen
                            : propiedad.imagen.startsWith("/propiedades/")
                            ? propiedad.imagen
                            : propiedad.imagen.startsWith("/uploads/")
                            ? `${legacyBackendUrl}${propiedad.imagen}`
                            : "/propiedades/casa.png"
                        );
                      }
                      if (propiedad.imagenes && Array.isArray(propiedad.imagenes)) {
                        propiedad.imagenes.forEach((img) => {
                          if (img && typeof img === "string") {
                            images.push(
                              img.startsWith("https://res.cloudinary.com")
                                ? img
                                : img.startsWith("/propiedades/")
                                ? img
                                : img.startsWith("/uploads/")
                                ? `${legacyBackendUrl}${img}`
                                : "/propiedades/casa.png"
                            );
                          }
                        });
                      }
                      if (images.length === 0) {
                        images.push("/propiedades/casa.png");
                      }

                      const currentIndex = currentImageIndices[propiedad._id] || 0;

                      return (
                        <div
                          key={propiedad._id}
                          itemScope
                          itemType="https://schema.org/ListItem"
                          itemProp="itemListElement"
                        >
                          <meta itemProp="position" content={index + 1} />
                          <PropertyCard
                            propiedad={propiedad}
                            currentIndex={currentIndex}
                            onPrevImage={() => handlePrevImage(propiedad._id, images.length)}
                            onNextImage={() => handleNextImage(propiedad._id, images.length)}
                            images={images}
                            token={token}
                            onDelete={handleDelete}
                            onToggleDestacada={handleToggleDestacada}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA final */}
                  <div className="mt-12 text-center bg-[#f5f2ed] rounded-lg border border-[#e7e0d5] p-8">
                    <h3 className="font-display text-xl font-semibold text-[#1c1917] mb-2">
                      ¿No encontraste lo que buscás?
                    </h3>
                    <p className="font-body text-[#78716c] text-sm mb-6">
                      Tenemos más propiedades disponibles. Contáctanos para una búsqueda personalizada.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Link href="/contacto" className="btn-primary text-sm">
                        Consulta gratuita
                      </Link>
                      <a href="tel:47462042" className="btn-secondary text-sm">
                        Llamar: 4746-2042
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}