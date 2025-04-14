// app/propiedades/page.js
import { Suspense } from "react";
import PropiedadesContent from "./PropiedadesContent";

export default function PropiedadesPage() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">Propiedades</h2>
        <p className="mt-2 text-gray-500">Explora nuestras opciones de propiedades.</p>
      </header>
      <Suspense fallback={<p className="text-center text-gray-600 py-12">Cargando propiedades...</p>}>
        <PropiedadesContent />
      </Suspense>
    </div>
  );
}