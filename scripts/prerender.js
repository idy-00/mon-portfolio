import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = path.join(root, 'dist')
const template = await fs.readFile(path.join(out, 'index.html'), 'utf8')
const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const server = await createServer({
  root, configFile: false, plugins: [react()], appType: 'custom',
  server: { middlewareMode: true, watch: null },
  ssr: { noExternal: ['gsap', 'lenis'] },
})

try {
  const { render, publicPaths, seoFor, structuredData, serializeSchema, SOCIAL_IMAGE } = await server.ssrLoadModule('/src/entry-server.js')
  const paths = publicPaths()
  for (const pathname of [...paths, '/insights', '/404']) {
    const seo = seoFor(pathname)
    let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(seo.title)}</title>`)
    const meta = (name, value) => {
      const selector = name.includes(':') ? 'property' : 'name'
      const pattern = new RegExp(`<meta ${selector}="${name}" content="[^"]*"\\s*\\/?>`)
      html = html.replace(pattern, `<meta ${selector}="${name}" content="${escape(value)}" />`)
    }
    meta('description', seo.description)
    meta('robots', seo.noindex ? 'noindex, follow' : 'index, follow')
    meta('og:title', seo.title)
    meta('og:description', seo.description)
    meta('og:url', seo.url)
    meta('og:image', SOCIAL_IMAGE)
    meta('twitter:title', seo.title)
    meta('twitter:description', seo.description)
    meta('twitter:image', SOCIAL_IMAGE)
    html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" id="canonical-link" href="${escape(seo.url)}" />`)
    html = html.replace(/<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="structured-data" type="application/ld+json">${serializeSchema(structuredData(pathname))}</script>`)
    html = html.replace('<div id="root"></div>', `<div id="root">${render(pathname)}</div>`)
    const file = pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`
    await fs.mkdir(path.dirname(path.join(out, file)), { recursive: true })
    await fs.writeFile(path.join(out, file), html)
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((pathname) => `  <url><loc>${escape(seoFor(pathname).url)}</loc></url>`).join('\n')}\n</urlset>\n`
  await fs.writeFile(path.join(out, 'sitemap.xml'), sitemap)
  console.log(`✓ HTML pré-rendu : ${paths.length} pages publiques, /insights en noindex et page 404. Sitemap synchronisé.`)
} finally {
  await server.close()
}
