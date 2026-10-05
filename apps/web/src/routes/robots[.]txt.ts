import { createFileRoute } from '@tanstack/react-router'

// TODO: confirm the production domain before launch
const SITE_URL = 'https://basaerfoundation.org'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => {
        const body =
          `User-Agent: *\n` +
          `Allow: /\n\n` +
          `Sitemap: ${SITE_URL}/sitemap.xml\n`

        return new Response(body, {
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        })
      },
    },
  },
})
