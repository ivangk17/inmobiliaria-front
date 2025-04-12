"use client";

// Hooks
import { useAdminStats } from "./hooks/useAdminStats";

// Componentes
import Link from "next/link";

export default function AdminPage() {
  const { stats, loading, error, token, isLoading, handleLogout } = useAdminStats();

  if (isLoading || loading) {
    return <p className="text-center py-12">Cargando...</p>;
  }
  if (!token) return null;

  return (
    <section className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">
            Panel de Administración - Estadísticas
          </h1>
          <div className="flex gap-4">
            {/* Botón de Cerrar Sesión */}
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {error && <p className="text-center text-red-600">{error}</p>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Tarjeta: Total de Propiedades */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Total de Propiedades
            </h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.totalPropiedades}</p>
          </div>

          {/* Tarjeta: Casas */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Casas</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.casas}</p>
          </div>

          {/* Tarjeta: Departamentos */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Departamentos</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.departamentos}</p>
          </div>

          {/* Tarjeta: Terrenos */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Terrenos</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.terrenos}</p>
          </div>

          {/* Tarjeta: En Venta */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">En Venta</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.enVenta}</p>
          </div>

          {/* Tarjeta: En Alquiler */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">En Alquiler</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.enAlquiler}</p>
          </div>

          {/* Tarjeta: Destacadas */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Propiedades Destacadas</h2>
            <p className="text-3xl font-bold text-indigo-600">{stats.destacadas}</p>
          </div>
        </div>

        {/* Sección de Crear Propiedad debajo de las estadísticas */}
        <div className="mt-8 flex items-center gap-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Crear Propiedad
          </h2>
          <Link
            href="/admin/crear"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Ir al Formulario
          </Link>
        </div>
      </div>
    </section>
  );
}