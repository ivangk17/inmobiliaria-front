import React from 'react';
export default function Footer() {
return (
<footer className="bg-gray-100">
  <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
    <div className="flex justify-center text-teal-600">
      {/* Logo */}
      <svg className="h-8" viewBox="0 0 118 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* ...todo tu SVG del logo sin modificar... */}
      </svg>
    </div>

    <p className="mt-4 text-center text-gray-500 text-sm">
      © {new Date().getFullYear()} Fiore jose Folino inmobiliaria. Todos los derechos reservados.
    </p>

    <div className="mt-6 text-center text-gray-500 text-sm">
      <p>Dirección: Constitucion 1100, San Fernando, Buenos Aires
      </p>
      <p>Teléfono: TELEFONO</p>
      <p>Email: contacto@miinmobiliaria.com</p>
    </div>

   <div className="mt-6 flex justify-center gap-6 text-sm text-gray-600">
      <a href="/propiedades" className="hover:underline">Propiedades</a>
      <a href="/contacto" className="hover:underline">Contacto</a>     
      {
  /* <a href="/sobre-nosotros" className="hover:underline">Sobre Nosotros</a> */
}
    </div>
  </div>
</footer>
    );
  
}

