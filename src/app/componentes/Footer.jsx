import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100">
      <div className="mx-auto max-w-5xl px-4 py-0 sm:px-6 lg:px-8"> 
        <div className="flex justify-center">
          {/* Logo */}
          <Image
            src="/logo.png"
            alt="Logo de Fiore j. Folino propiedades"
            width={200}
            height={40}
          />
        </div>

        <p className="mt-2 text-center text-gray-500 text-sm"> 
          © {new Date().getFullYear()} Fiore j. Folino propiedades. Todos los derechos reservados.
        </p>

        <div className="mt-7 text-center text-gray-500 text-sm"> 
          <p>Dirección: Constitución 1100, San Fernando, Buenos Aires, Argentina</p>
          <p>Teléfono: 4746-2042 / 47445787</p>
          <p>Email: Fiorefolino_inmobiliaria@hotmail.com</p>
        </div>

        <div className="mt-7 flex justify-center gap-6 text-sm text-gray-600"> 
          <a href="/propiedades" className="hover:underline">
            Propiedades
          </a>
          <a href="/contacto" className="hover:underline">
            Contacto
          </a>
          {/* <a href="/sobre-nosotros" className="hover:underline">Sobre Nosotros</a> */}
        </div>
      </div>
    </footer>
  );
}