"use client";

import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        <p className="section-eyebrow justify-center mb-4">Algo salió mal</p>
        <h1 className="font-display text-3xl font-bold text-[#1c1917] mb-3">
          No pudimos cargar esta página
        </h1>
        <p className="font-body text-sm text-[#78716c] mb-8 leading-relaxed">
          Puede ser un problema temporal de conexión. Probá de nuevo en unos
          segundos; si sigue fallando, escribinos y te ayudamos.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={reset} className="btn-primary text-sm">
            Reintentar
          </button>
          <Link href="/propiedades" className="btn-secondary text-sm">
            Ver propiedades
          </Link>
          <Link href="/contacto" className="btn-secondary text-sm">
            Contacto
          </Link>
        </div>
      </div>
    </main>
  );
}
