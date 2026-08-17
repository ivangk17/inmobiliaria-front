/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.fiorejfolinopropiedades.com.ar',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/', disallow: ['/admin/', '/propiedades?*'] },
    ],
  },
  exclude: ['/admin', '/admin/*'],
  additionalPaths: async () => {
    try {
      const res = await fetch(
        'https://inmobiliaria-back.onrender.com/api/propiedades/listarPropiedades'
      );
      if (!res.ok) return [];
      // Respuesta paginada del backend: { items, total, page }.
      // ⚠️ PAGINACIÓN: límite de 50 por página, se pide solo la primera. Al
      // pasar de 50 propiedades el sitemap va a quedar incompleto: hay que
      // recorrer las páginas usando `total`. No está implementado.
      const data = await res.json();
      const propiedades = Array.isArray(data) ? data : data.items ?? [];

      return propiedades.map((prop) => ({
        loc: `/propiedades/${prop._id}`,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: prop.updatedAt || new Date().toISOString(),
      }));
    } catch {
      return [];
    }
  },
  transform: async (config, path) => {
    const priorities = {
      '/inicio': 1.0,
      '/propiedades': 0.9,
      '/contacto': 0.7,
    };
    return {
      loc: path,
      changefreq: path.includes('/propiedades/') ? 'weekly' : 'monthly',
      priority: priorities[path] ?? 0.8,
      lastmod: new Date().toISOString(),
    };
  },
};
