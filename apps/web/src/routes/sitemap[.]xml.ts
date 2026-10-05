import { createFileRoute } from '@tanstack/react-router'

// TODO: confirm the production domain before launch
const SITE_URL = 'https://basaerfoundation.org'

const routes = [
  '',
  '/about',
  '/programs',
  '/challenges',
  '/observatory',
  '/partnerships',
  '/media',
]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const lastModified = new Date().toISOString()
        const urls = routes
          .map(
            (route) =>
              `  <url>\n` +
              `    <loc>${SITE_URL}${route}</loc>\n` +
              `    <lastmod>${lastModified}</lastmod>\n` +
              `    <changefreq>monthly</changefreq>\n` +
              `    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n` +
              `  </url>`,
          )
          .join('\n')

        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          `${urls}\n` +
          `</urlset>\n`

        return new Response(xml, {
          headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        })
      },
    },
  },
})
