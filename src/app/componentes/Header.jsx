"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Header() {
  const { token, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.push("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_2px_20px_rgba(26,46,68,0.08)]"
          : "bg-white/90 backdrop-blur-md border-b border-[#e7e0d5]"
      }`}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
        <div className="flex h-[88px] items-center justify-between">

          {/* Logo — usar el recortado /logo-trim.png (sin margen transparente) */}
          <Link href="/" className="flex-shrink-0" onClick={() => setIsOpen(false)}>
            <Image
              src="/logo-trim.png"
              alt="Fiore j. Folino Propiedades"
              width={234}
              height={64}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="nav-link">Inicio</Link>
            <Link href="/propiedades" className="nav-link">Propiedades</Link>
            <Link href="/contacto" className="nav-link">Contacto</Link>

            {token && (
              <>
                <Link href="/admin" className="nav-link">Panel</Link>
                <Link href="/admin/crear" className="nav-link">Crear</Link>
              </>
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {token ? (
              <button onClick={handleLogout} className="btn-secondary text-xs">
                Cerrar sesión
              </button>
            ) : (
              <Link href="/contacto" className="btn-primary text-xs">
                Contacto
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="menu-movil"
          >
            <span
              className={`block h-0.5 w-6 bg-[#1a2e44] transition-all duration-300 ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[#1a2e44] transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[#1a2e44] transition-all duration-300 ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer — `inert` cuando está cerrado: sin él, los links siguen
          siendo tabulables aunque no se vean */}
      <div
        id="menu-movil"
        inert={!isOpen}
        aria-hidden={!isOpen}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 border-t border-[#e7e0d5]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1 bg-white">
          {[
            { href: "/", label: "Inicio" },
            { href: "/propiedades", label: "Propiedades" },
            { href: "/contacto", label: "Contacto" },
            ...(token
              ? [
                  { href: "/admin", label: "Panel de Administración" },
                  { href: "/admin/crear", label: "Crear Propiedad" },
                ]
              : []),
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="py-3 text-sm font-medium text-[#1c1917] border-b border-[#e7e0d5] last:border-0 hover:text-[#1f6fa8] hover:pl-1 transition-all"
            >
              {label}
            </Link>
          ))}

          <div className="pt-3">
            {token ? (
              <button onClick={handleLogout} className="btn-secondary w-full text-xs">
                Cerrar sesión
              </button>
            ) : (
              <Link href="/contacto" className="btn-primary w-full text-xs text-center" onClick={() => setIsOpen(false)}>
                Contacto
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
