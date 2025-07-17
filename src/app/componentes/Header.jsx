"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Header() {
  const { user, token, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Manejar el logout y redirigir
  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.push("/"); // Redirigir al inicio después de cerrar sesión
  };

  return (
    <header className="bg-gray-100 text-gray-800 py-0 shadow-md h-[80px] flex items-center">
  <div className="container mx-auto px-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold flex items-center gap-2">
      <Image
            src="/logo.png" 
            alt="Logo de Fiore j. Folino propiedades"
            width={200} 
            height={40} 
            className="mr-2" 
             />
            
        </Link>

        {/* Botón de Menú para Móviles */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>

        {/* Navegación */}
        <nav
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex flex-col md:flex-row gap-4 md:gap-6 items-center absolute md:static top-16 left-0 w-full md:w-auto bg-indigo-600 md:bg-transparent p-6 md:p-0 shadow-md md:shadow-none z-10`}
        >
          <Link
            href="/"
            className="block py-2 text-center hover:text-indigo-200 transition text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            Inicio
          </Link>
          <Link
            href="/propiedades"
            className="block py-2 text-center hover:text-indigo-200 transition text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            Propiedades
          </Link>
          <Link
            href="/contacto"
            className="block py-2 text-center hover:text-indigo-200 transition text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            Contacto
          </Link>

          {/* Opciones solo para usuarios autenticados */}
          {token && (
            <>
              <Link
                href="/admin"
                className="block py-2 text-center hover:text-indigo-200 transition text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                Panel de Administración
              </Link>
              <Link
                href="/admin/crear"
                className="block py-2 text-center hover:text-indigo-200 transition text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                Crear Propiedades
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full py-2 px-4 mt-2 bg-red-600 rounded-lg hover:bg-red-700 transition text-lg font-medium"
              >
                Cerrar Sesión
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}