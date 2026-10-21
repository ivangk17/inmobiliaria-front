// Va dentro del grupo (lista) y no en propiedades/ para no envolver a
// propiedades/[id]: ver la nota en app/contacto/loading.js sobre soft 404.
// /propiedades es dinámica (lee searchParams); sin este loading la navegación
// se queda en la página anterior hasta que el server termina de renderizar.
export default function Loading() {
  return (
    <div className="mx-auto max-w-screen-xl px-6 pt-14 pb-10 sm:pt-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Cargando propiedades…</span>
      <div className="skeleton h-3 w-32 rounded mb-4" />
      <div className="skeleton h-12 w-2/3 sm:w-1/2 rounded mb-14" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
    </div>
  );
}
