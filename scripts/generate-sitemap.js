import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { publicPaths, seoFor } from '../src/lib/seo.js'

// Partage les routes du pré-rendu : aucune page de service oubliée lors du sync.
export async function generateSitemap() {
  const urls = publicPaths().map((pathname) => seoFor(pathname).url)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
  fs.writeFileSync(fileURLToPath(new URL('../public/sitemap.xml', import.meta.url)), xml, 'utf8')
  console.log(`✓ sitemap.xml généré — ${urls.length} URLs`)
}
