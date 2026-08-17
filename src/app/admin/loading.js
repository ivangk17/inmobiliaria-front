// Ver la nota en app/contacto/loading.js: los loading van por segmento, no en
// la raíz, para no convertir los 404 de /propiedades/[id] en soft 404.
export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-live="polite">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a2e44] mb-4" />
        <p className="font-body text-[#78716c] text-sm">Cargando panel...</p>
      </div>
    </div>
  );
}
