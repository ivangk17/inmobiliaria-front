"use client";

// Hooks
import { useAdminStats } from "./hooks/useAdminStats";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import StatCard from "@/app/componentes/StatCard";
import StyledLink from "@/app/componentes/StyledLink";

export default function AdminPage() {
  const { stats, loading, error, token, isLoading, handleLogout } = useAdminStats();

  if (isLoading || loading) {
    return <LoadingAndError loading={true} loadingClassName="text-center py-12" />;
  }
  if (!token) return null;

  return (
    <section className="bg-[#f6f3ee] min-h-screen py-12">
      <div className="mx-auto max-w-screen-xl px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="section-eyebrow mb-2">Panel de administración</p>
            <h1 className="font-display text-3xl font-bold text-[#1c1917]">
              Estadísticas
            </h1>
          </div>
          <div className="flex gap-3">
            <StyledLink href="/admin/crear" variant="blue">
              + Nueva propiedad
            </StyledLink>
          </div>
        </div>

        <LoadingAndError error={error} errorClassName="text-center text-red-600 mb-4" />

        {/* Stat grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total de propiedades" value={stats.totalPropiedades} />
          <StatCard title="Casas" value={stats.casas} />
          <StatCard title="Departamentos" value={stats.departamentos} />
          <StatCard title="Terrenos" value={stats.terrenos} />
          <StatCard title="En venta" value={stats.enVenta} />
          <StatCard title="En alquiler" value={stats.enAlquiler} />
          <StatCard title="Destacadas" value={stats.destacadas} />
        </div>

        {/* Acción crear */}
        <div className="mt-10 bg-[#1a2e44] rounded-2xl p-8 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(90% 140% at 100% 0%, rgba(31,111,168,.4), transparent 60%)", opacity: 0.7 }}
          />
          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-1">
                Cargar una nueva propiedad
              </h2>
              <p className="font-body text-sm text-white/60 max-w-md">
                Completá el formulario con fotos, precio y características para publicarla en el sitio.
              </p>
            </div>
            <StyledLink href="/admin/crear" variant="blue" className="flex-shrink-0">
              Ir al formulario
            </StyledLink>
          </div>
        </div>
      </div>
    </section>
  );
}
