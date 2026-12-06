import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { publicPaths, seoFor } from '../src/lib/seo.js'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const routes = publicPaths()
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8')
const titles = new Set()
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
for (const route of routes) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`
  const html = fs.readFileSync(path.join(root, file), 'utf8')
  const seo = seoFor(route)
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] || '')
  assert.equal(title, seo.title, `${route}: title`)
  assert.ok(!titles.has(title), `${route}: titre dupliqué`)
  titles.add(title)
  assert.ok(html.includes(`href="${seo.url}"`), `${route}: canonical`)
  assert.equal((html.match(/<link rel="canonical"/g) || []).length, 1, `${route}: canonical unique`)
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route}: un H1 pré-rendu`)
  assert.ok(html.includes('name="robots" content="index, follow"'), `${route}: indexable`)
  assert.ok(sitemap.includes(`<loc>${seo.url}</loc>`), `${route}: présent dans le sitemap`)
  assert.ok(!html.includes('og-preview.jpg'), `${route}: image absente`)
  assert.equal((html.match(/googletagmanager\.com\/gtag\/js\?id=G-RF7SRT05PK/g) || []).length, 1, `${route}: GA4 unique`)
  const schema = JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || '{}')
  assert.ok(schema['@graph'].some((item) => item['@type'] === 'WebPage' && item.url === seo.url), `${route}: schéma de la page`)
  if (seo.service) {
    assert.ok(html.includes(seo.service.heading), `${route}: contenu rendu côté serveur`)
    assert.ok(schema['@graph'].some((item) => item['@type'] === 'Service'), `${route}: schéma service`)
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"?#]*)/g)) {
    if (href.endsWith('.pdf') || href.startsWith('//')) continue
    assert.ok(routes.includes(href), `${route}: lien interne inconnu ${href}`)
  }
}
for (const route of ['insights', '404']) {
  const html = fs.readFileSync(path.join(root, `${route}.html`), 'utf8')
  assert.ok(html.includes('name="robots" content="noindex, follow"'), `${route}: noindex`)
  assert.ok(!sitemap.includes(`/` + route + '<'), `${route}: exclu du sitemap`)
}
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length)
assert.ok(!fs.readFileSync(path.join(root, '_redirects'), 'utf8').includes('/*            /index.html'), 'Pas de fallback 200 pour les pages absentes')
console.log(`✓ ${routes.length} pages : HTML, H1, métadonnées, liens internes, JSON-LD, sitemap et balise GA4 vérifiés. 404 et Insights en noindex.`)
