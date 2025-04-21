"use client";

// Hooks
import { useInicio } from "./hooks/useInicio";
import { useCarrusel } from "./hooks/useCarrusel";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import PropertyCard from "@/app/componentes/PropertyCard";
import StyledLink from "@/app/componentes/StyledLink";
import Divider from "@/app/componentes/Divider";
import FormField from "@/app/componentes/FormField";
import Button from "@/app/componentes/Button";

// Utilidades
import { tiposPropiedad, operacionOptions } from "./utils/filtrosConfig";

// URL base del backend
const url = "https://inmobiliaria-back.onrender.com/";

export default function PageInicio() {
  const { filters, propiedadesDestacadas, loadingDestacadas, errorDestacadas, handleInputChange, handleSubmit } = useInicio();
  const { currentImageIndices, handleNextImage, handlePrevImage } = useCarrusel(propiedadesDestacadas);

  const getImages = (propiedad) => {
    const images = [];
    if (propiedad.imagen && typeof propiedad.imagen === "string") {
      console.log(`🚩 Imagen principal de propiedad destacada ${propiedad._id}: ${propiedad.imagen}`);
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
          console.log(`🚩 Imagen adicional ${index} de propiedad destacada ${propiedad._id}: ${img}`);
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
      console.log(`🚩 No se encontraron imágenes para propiedad destacada ${propiedad._id}, usando predeterminada`);
      images.push("/propiedades/casa.png");
    }
    return images;
  };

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
            <FormField
              label="Ubicación"
              name="ubicacion"
              placeholder="Ej: San isidro"
              value={filters.ubicacion}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex-1 min-w-[180px]">
            <FormField
              label="Tipo"
              name="tipo"
              type="select"
              value={filters.tipo}
              onChange={handleInputChange}
              options={tiposPropiedad}
            />
          </div>
          <div className="flex-1 min-w-[120px]">
            <FormField
              label="Habitaciones"
              name="habitaciones"
              type="number"
              min="1"
              placeholder="Ej: 3"
              value={filters.habitaciones}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex-1 min-w-[120px]">
            <FormField
              label="Baños"
              name="banos"
              type="number"
              min="1"
              placeholder="Ej: 2"
              value={filters.banos}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex-1 min-w-[180px]">
            <FormField
              label="Operación"
              name="operacion"
              type="select"
              value={filters.operacion}
              onChange={handleInputChange}
              options={operacionOptions}
            />
          </div>
          <div className="flex-1 min-w-[120px] mt-6">
            <Button type="submit" className="w-full">
              Buscar
            </Button>
          </div>
        </form>
      </div>
      <Divider />
      <section className="py-12">
        <div className="mx-auto max-w-screen-xl px-4">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
            Propiedades Destacadas
          </h2>
          <LoadingAndError
            loading={loadingDestacadas}
            error={errorDestacadas}
            loadingClassName="text-center text-gray-600 py-12"
            errorClassName="text-center text-red-600 py-12"
          />
          {propiedadesDestacadas.length === 0 && !loadingDestacadas && !errorDestacadas && (
            <p className="text-center text-gray-600 py-12">
              No hay propiedades destacadas para mostrar.
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {propiedadesDestacadas.map((propiedad) => {
              const images = getImages(propiedad);
              const currentIndex = currentImageIndices[propiedad._id] || 0;

              return (
                <PropertyCard
                  key={propiedad._id}
                  propiedad={propiedad}
                  images={images}
                  currentIndex={currentIndex}
                  onPrevImage={(e) => {
                    e.preventDefault();
                    handlePrevImage(propiedad._id, images.length);
                  }}
                  onNextImage={(e) => {
                    e.preventDefault();
                    handleNextImage(propiedad._id, images.length);
                  }}
                />
              );
            })}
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
            <StyledLink href="/propiedades" className="text-lg">
              Ver Todas las Propiedades
            </StyledLink>
            <StyledLink href="/contacto" variant="secondary" className="ml-4 text-lg">
              Contáctanos
            </StyledLink>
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
      <Divider />
    </section>
  );
}