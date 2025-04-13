"use client";

// Hooks
import { useAdminStats } from "./hooks/useAdminStats";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import StatCard from "@/app/componentes/StatCard";
import Button from "@/app/componentes/Button";
import StyledLink from "@/app/componentes/StyledLink";

export default function AdminPage() {
  const { stats, loading, error, token, isLoading, handleLogout } = useAdminStats();

  if (isLoading || loading) {
    return <LoadingAndError loading={true} loadingClassName="text-center py-12" />;
  }
  if (!token) return null;

  return (
    <section className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">
            Panel de Administración - Estadísticas
          </h1>
          <Button onClick={handleLogout} variant="danger">
            Cerrar Sesión
          </Button>
        </div>
        <LoadingAndError error={error} errorClassName="text-center text-red-600" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StatCard title="Total de Propiedades" value={stats.totalPropiedades} />
          <StatCard title="Casas" value={stats.casas} />
          <StatCard title="Departamentos" value={stats.departamentos} />
          <StatCard title="Terrenos" value={stats.terrenos} />
          <StatCard title="En Venta" value={stats.enVenta} />
          <StatCard title="En Alquiler" value={stats.enAlquiler} />
          <StatCard title="Propiedades Destacadas" value={stats.destacadas} />
        </div>
        <div className="mt-8 flex items-center gap-4">
          <h2 className="text-xl font-semibold text-gray-900">Crear Propiedad</h2>
          <StyledLink href="/admin/crear">Ir al Formulario</StyledLink>
        </div>
      </div>
    </section>
  );
}