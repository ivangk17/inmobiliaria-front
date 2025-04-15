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
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.9775949837476!2d-58.40232212428318!3d-34.6047280575515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccaeb7b13e7e9%3A0x9f5a2871576f6c98!2sWhite%20House!5e0!3m2!1ses!2sar!4v1744682612300!5m2!1ses!2sar"
        />
        <div className="bg-white relative flex flex-wrap py-6 rounded shadow-md">
          <div className="lg:w-1/2 px-6">
            <h2 className="font-semibold text-gray-900 tracking-widest text-xs">
              DIRECCIÓN
            </h2>
            <p className="mt-1">
           Direccion x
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