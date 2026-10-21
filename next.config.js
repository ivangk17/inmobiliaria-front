const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.fiorejfolinopropiedades.com.ar';
const SITE_HOST = new URL(SITE_URL).host;            // www.dominio
const APEX_HOST = SITE_HOST.replace(/^www\./, '');   // dominio

/** @type {import('next').NextConfig} */
const nextConfig = {
  // /propiedades es dinámica y por defecto el router no la cachea en el
  // cliente: ir y volver la re-renderizaba en el server cada vez.
  experimental: {
    staleTimes: { dynamic: 30 },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      // Imágenes legacy servidas por el backend en /uploads/. Sin esto,
      // next/image las rechaza con 400.
      {
        protocol: "https",
        hostname: new URL(process.env.NEXT_PUBLIC_URL_API ?? "https://inmobiliaria-back.onrender.com").hostname,
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/inicio',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: APEX_HOST }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/favicon-16x16.png',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/favicon-32x32.png',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/apple-touch-icon.png',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
      // Va después del catch-all a propósito: la última regla que matchea
      // gana para una misma cabecera. El panel no debe indexarse.
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig