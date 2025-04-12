"use client";

// Hooks
import { useContacto } from "./hooks/useContacto";

export default function ContactoPage() {
  const { formData, loading, status, handleChange, handleSubmit } = useContacto();

  return (
    <section className="text-gray-600 relative">
      <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
        {/* Sección del Mapa y Datos de Contacto */}
        <div className="lg:w-2/3 md:w-1/2 bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
          <iframe
            width="100%"
            height="100%"
            className="absolute inset-0"
            frameBorder="0"
            title="map"
            marginHeight="0"
            marginWidth="0"
            scrolling="no"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d822.6088011089273!2d-58.55660823223418!3d-34.44109885659965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bca562501a5cf3%3A0x3419514810f86870!2sConstituci%C3%B3n%201100%2C%20B1646CXV%20San%20Fernando%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1744227980355!5m2!1ses!2sar"
            style={{ filter: "grayscale(1) contrast(1.2) opacity(0.4)" }}
          />
          <div className="bg-white relative flex flex-wrap py-6 rounded shadow-md">
            <div className="lg:w-1/2 px-6">
              <h2 className="font-semibold text-gray-900 tracking-widest text-xs">
                DIRECCIÓN
              </h2>
              <p className="mt-1">
                Av. Siempre Viva 123, Mar del Plata, Argentina
              </p>
            </div>
            <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
              <h2 className="font-semibold text-gray-900 tracking-widest text-xs">
                EMAIL
              </h2>
              <a
                href="mailto:contacto@miinmobiliaria.com"
                className="text-indigo-500 leading-relaxed"
              >
                contacto@miinmobiliaria.com
              </a>
              <h2 className="font-semibold text-gray-900 tracking-widest text-xs mt-4">
                TELÉFONO
              </h2>
              <p className="leading-relaxed">(123) 456-7890</p>
            </div>
          </div>
        </div>

        {/* Formulario de Contacto */}
        <div className="lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0">
          <h2 className="text-gray-900 text-lg mb-1 font-medium">
            Contáctanos
          </h2>
          <p className="leading-relaxed mb-5 text-gray-600">
            Envíanos un mensaje y te responderemos lo antes posible.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="relative mb-4">
              <label
                htmlFor="name"
                className="leading-7 text-sm text-gray-600"
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                required
              />
            </div>
            <div className="relative mb-4">
              <label
                htmlFor="email"
                className="leading-7 text-sm text-gray-600"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                required
              />
            </div>
            <div className="relative mb-4">
              <label
                htmlFor="telefono"
                className="leading-7 text-sm text-gray-600"
              >
                Teléfono
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                required
              />
            </div>
            <div className="relative mb-4">
              <label
                htmlFor="message"
                className="leading-7 text-sm text-gray-600"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"
                required
              />
            </div>
            <button
              type="submit"
              className={`text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none rounded text-lg ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-600"
              }`}
              disabled={loading}
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>
            {status && (
              <p className="text-xs text-gray-500 mt-3">{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}