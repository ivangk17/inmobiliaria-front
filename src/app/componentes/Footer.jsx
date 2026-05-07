import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-[#1a2e44] text-white"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <div className="mx-auto max-w-screen-xl px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">

          {/* Col 1 – Brand */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/logo.png"
                alt="Fiore j. Folino Propiedades"
                width={160}
                height={32}
                className="h-8 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="font-body text-sm text-white/55 leading-relaxed max-w-xs" itemProp="description">
              <span itemProp="name">Fiore j. Folino Propiedades</span> — tu inmobiliaria de
              confianza en San Fernando. Más de 50&nbsp;años conectando familias con su hogar ideal.
            </p>
          </div>

          {/* Col 2 – Contact */}
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.12em] uppercase text-[#d4a843] mb-5">
              Contacto
            </p>
            <div
              className="space-y-3 font-body text-sm text-white/60"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <p>
                <span itemProp="streetAddress">Constitución 1100</span>,{" "}
                <span itemProp="addressLocality">San Fernando</span>,{" "}
                <span itemProp="addressRegion">Buenos Aires</span>
              </p>
              <p>
                <a
                  href="tel:47462042"
                  className="hover:text-[#d4a843] transition-colors"
                  itemProp="telephone"
                >
                  4746-2042
                </a>
                {" "}·{" "}
                <a
                  href="tel:47445787"
                  className="hover:text-[#d4a843] transition-colors"
                  itemProp="telephone"
                >
                  47445787
                </a>
              </p>
              <p>
                <a
                  href="mailto:Fiorefolino_inmobiliaria@hotmail.com"
                  className="hover:text-[#d4a843] transition-colors break-all"
                  itemProp="email"
                >
                  Fiorefolino_inmobiliaria@hotmail.com
                </a>
              </p>
              <p className="text-white/40 text-xs pt-1">Lun–Vie 9–18 h · Sáb 9–13 h</p>
            </div>
          </div>

          {/* Col 3 – Links */}
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.12em] uppercase text-[#d4a843] mb-5">
              Navegación
            </p>
            <nav className="space-y-2.5 font-body text-sm text-white/60">
              {[
                { href: "/", label: "Inicio" },
                { href: "/propiedades", label: "Propiedades" },
                { href: "/contacto", label: "Contacto" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block hover:text-[#d4a843] transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-body text-xs text-white/35">
            © {new Date().getFullYear()} <span itemProp="name">Fiore j. Folino Propiedades</span>. Todos los derechos reservados.
          </p>
          <p className="font-body text-xs text-white/30">
            Inmobiliaria matriculada · San Fernando, Buenos Aires
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.fiorejfolinopropiedades.ar/#organization",
            "name": "Fiore j. Folino Propiedades",
            "alternateName": "Fiore Folino Inmobiliaria",
            "description": "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires",
            "url": "https://www.fiorejfolinopropiedades.ar/",
            "logo": "https://www.fiorejfolinopropiedades.ar/logo.png",
            "image": "https://www.fiorejfolinopropiedades.ar/logo.png",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Constitución 1100",
              "addressLocality": "San Fernando",
              "addressRegion": "Buenos Aires",
              "postalCode": "1646",
              "addressCountry": "AR"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": -34.4414,
              "longitude": -58.5586
            },
            "telephone": ["+54-11-4746-2042", "+54-11-4744-5787"],
            "email": "Fiorefolino_inmobiliaria@hotmail.com",
            "priceRange": "$$",
            "openingHours": "Mo-Fr 09:00-18:00, Sa 09:00-13:00",
            "areaServed": "Buenos Aires, Argentina",
            "makesOffer": [
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Venta de Propiedades" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Alquiler de Propiedades" } }
            ],
            "sameAs": ["https://www.fiorejfolinopropiedades.ar/"]
          })
        }}
      />
    </footer>
  );
}
