"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const api = process.env.NEXT_PUBLIC_URL_API;

export default function PropiedadPage() {
  const { id } = useParams(); // Obtener el ID de la URL
  const [propiedad, setPropiedad] = useState(null);
  const [activeTab, setActiveTab] = useState("descripcion"); // Estado para manejar la pestaña activa

  useEffect(() => {
    const fetchPropiedad = async () => {
      try {
        const res = await fetch(`${api}/propiedades/listarPropiedades/${id}`);

        if (!res.ok) {
          throw new Error(`Error en la respuesta: ${res.status}`);
        }

        const data = await res.json();
        setPropiedad(data);
      } catch (error) {
        console.error("Error al cargar la propiedad:", error);
      }
    };

    fetchPropiedad();
  }, [id]);

  if (!propiedad) return <p className="text-center text-gray-600">Cargando...</p>;

  return (
    <section className="text-gray-600 body-font overflow-hidden relative">
      {/* Botón de volver atrás */}
      <button 
        onClick={() => window.history.back()}
        className="absolute top-4 left-4 bg-gray-200 hover:bg-gray-300 p-2 rounded-full shadow-md"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 12H3M3 12L10 5M3 12L10 19" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        </svg>
      </button>

      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          {/* Sección de detalles */}
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">PROPIEDAD</h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">{propiedad.titulo}</h1>
            
            {/* Tabs */}
            <div className="flex mb-4">
              <button 
                onClick={() => setActiveTab("descripcion")} 
                className={`flex-grow py-2 text-lg px-1 ${activeTab === "descripcion" ? "text-indigo-500 border-b-2 border-indigo-500" : "border-b-2 border-gray-300"}`}
              >
                Descripción
              </button>
              <button 
                onClick={() => setActiveTab("detalles")} 
                className={`flex-grow py-2 text-lg px-1 ${activeTab === "detalles" ? "text-indigo-500 border-b-2 border-indigo-500" : "border-b-2 border-gray-300"}`}
              >
                Detalles
              </button>
            </div>

            {/* Contenido de las pestañas */}
            {activeTab === "descripcion" ? (
              <p className="leading-relaxed mb-4">Esta propiedad es ideal para quienes buscan {propiedad.tipo} en {propiedad.ubicacion}. Cuenta con todas las comodidades necesarias.</p>
            ) : (
              <div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Habitaciones</span>
                  <span className="ml-auto text-gray-900">{propiedad.habitaciones}</span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Baños</span>
                  <span className="ml-auto text-gray-900">{propiedad.baños}</span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Garage</span>
                  <span className="ml-auto text-gray-900">{propiedad.garage ? "Sí" : "No"}</span>
                </div>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500">Superficie</span>
                  <span className="ml-auto text-gray-900">{propiedad.superficie} m²</span>
                </div>
              </div>
            )}
          </div>

          {/* Sección de la imagen, estado y botón */}
          <div className="lg:w-1/2 w-full flex flex-col items-center">
            <img
              alt="Propiedad"
              className="lg:w-full w-full lg:h-auto h-64 object-cover object-center rounded mb-4"
              src="/propiedades/casa.png"
            />
            <div className="flex items-center justify-between w-full max-w-md">
              <span className="title-font font-medium text-2xl text-gray-900">
                {propiedad.enVenta ? "En venta" : "En alquiler"}
              </span>
              <button className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded">
                Contactar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}