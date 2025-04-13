export default function ContactInfo() {
    return (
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
    );
  }