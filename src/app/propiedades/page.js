"use client";

import { useEffect, useState } from "react";
import { fetchPropiedades } from "./services/propiedadesService";
export default function PropiedadesPage() {
  const [propiedades, setPropiedades] = useState([]);

  useEffect(() => {
    const loadPropiedades = async () => {
      const data = await fetchPropiedades();
      setPropiedades(data);
    };
    loadPropiedades();
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">Propiedades</h2>
        <p className="mt-2 text-gray-500">Explora nuestras opciones de propiedades.</p>
      </header>

      <div className="lg:grid lg:grid-cols-4 lg:gap-8">
        <aside className="hidden lg:block space-y-4">
          <div>
            <label htmlFor="SortBy" className="block text-xs font-medium text-gray-700">
              Ordenar por
            </label>
            <select id="SortBy" className="mt-1 w-full rounded border-gray-300 text-sm">
              <option value="title-desc">Título (Desc)</option>
              <option value="title-asc">Título (Asc)</option>
              <option value="price-desc">Precio (Desc)</option>
              <option value="price-asc">Precio (Asc)</option>
            </select>
          </div>

          <div>
            <p className="block text-xs font-medium text-gray-700">Tipo de Propiedad</p>
            <div className="mt-1 space-y-2">
              {["Casa", "Departamento", "Terreno"].map((tipo) => (
                <label key={tipo} className="flex items-center gap-2">
                  <input type="checkbox" className="size-5 rounded border-gray-300" />
                  <span className="text-sm font-medium text-gray-700">{tipo}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="block text-xs font-medium text-gray-700">Habitaciones</p>
            <div className="mt-1 space-y-2">
              {[1, 2, 3, 4, "5+"].map((n) => (
                <label key={n} className="flex items-center gap-2">
                  <input type="checkbox" className="size-5 rounded border-gray-300" />
                  <span className="text-sm font-medium text-gray-700">{n} habitaciones</span>
                </label>
              ))}
            </div>
          </div>
         
        </aside>

        {/* 🔹 Lista de propiedades a la derecha */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedades.map((propiedad) => (
              <a
                key={propiedad._id}
                href={`/propiedades/${propiedad._id}`} 
                className="block rounded-lg shadow-md bg-white overflow-hidden hover:shadow-lg hover:scale-105 transition-transform"
              >
                <img
                  alt="property image"
                  src="/propiedades/casa.png"
                  className="h-40 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{propiedad.titulo}</h3>
                  <p className="text-sm text-gray-600">{propiedad.tipo}</p>

                  <div className="mt-3 text-sm text-gray-500">
                    <p>🏠 {propiedad.habitaciones} habitaciones</p>
                    <p>🛁 {propiedad.baños} baños</p>
                    <p>🚗 {propiedad.garage ? "Tiene garage" : "Sin garage"}</p>
                    <p>📏 {propiedad.superficie} m²</p>
                    <p>💰 {propiedad.enVenta ? "En venta" : "En alquiler"}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
