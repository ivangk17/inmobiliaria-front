// Nota: este loading está por segmento y NO en la raíz a propósito. Un
// loading.js raíz habilita streaming en todas las rutas y hace que
// /propiedades/[id] responda 200 con el cuerpo del 404 (soft 404) en vez de
// un 404 real, que es lo que Google necesita ver en fichas dadas de baja.
export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-live="polite">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a2e44] mb-4" />
        <p className="font-body text-[#78716c] text-sm">Cargando...</p>
      </div>
    </div>
  );
}
