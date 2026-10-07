"use client";

// Hooks
import { useAuth } from "@/context/AuthContext";
import { usePropiedades } from "./hooks/usePropiedades";
import { useCarrusel } from "@/lib/useCarrusel";
import { useFiltros } from "./hooks/useFiltros";
import { useModals } from "./hooks/useModals";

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

export default function PropiedadesContent({ propiedadesIniciales = null }) {
  const { token } = useAuth();
  const { filters, filtersKey, filtersUI, handleTipoChange, handleHabitacionesChange, handleBanosChange, handleTipoOperacionChange, handleUbicacionChange, handleSuperficieMinChange, handleSuperficieMaxChange, handlePrecioMinChange, handlePrecioMaxChange, clearFilters } = useFiltros();
  const { propiedades, setPropiedades, loading, error } = usePropiedades(filters, filtersKey, propiedadesIniciales);
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedades);
  const { showFilters, setShowFilters } = useModals();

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

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "¡Esta acción no se puede deshacer!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#b42318",
      cancelButtonColor: "#1a2e44",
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
          confirmButtonColor: "#1a2e44",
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
        confirmButtonColor: "#1a2e44",
        confirmButtonText: "OK",
      });
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.message,
        icon: "error",
        confirmButtonColor: "#1a2e44",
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
          <div className="lg:col-span-1">
            <aside aria-label="Filtros de búsqueda">
              <FiltersSection
                filters={filtersUI}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-live="polite">
                  <span className="sr-only">Cargando propiedades…</span>
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden bg-white ring-1 ring-[#1a2e44]/[0.06]">
                      <div className="skeleton aspect-[4/3]" />
                      <div className="p-5 space-y-3">
                        <div className="skeleton h-3 w-1/2 rounded" />
                        <div className="skeleton h-5 w-4/5 rounded" />
                        <div className="skeleton h-4 w-1/3 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className="text-center py-12" role="alert">
                  <p className="font-body text-[#1c1917] text-base">{error}</p>
                  <p className="font-body text-[#78716c] text-sm mt-2">Intentá recargar la página o contactanos</p>
                </div>
              ) : propiedades.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#cabfb0] text-center py-14 px-6">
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
                            priority={index === 0}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA final */}
                  <div className="mt-16 rounded-2xl bg-[#0f1e2e] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white mb-2">
                        ¿No encontraste lo que buscás?
                      </h3>
                      <p className="font-body text-white/65 text-sm max-w-md">
                        Tenemos propiedades que todavía no están publicadas. Contanos qué necesitás.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                      <Link href="/contacto" className="btn-gold text-sm">
                        Consulta gratuita
                      </Link>
                      <a href="tel:47462042" className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-lg text-white border border-white/25 hover:border-white/60 transition-colors">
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