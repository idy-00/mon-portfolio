import { PROJECTS, CONTACT } from './site.js'
import { SERVICES, serviceFor, servicePath } from '../data/services.js'

export const ORIGIN = 'https://ikdev.tech'
export const SOCIAL_IMAGE = `${ORIGIN}/images/portfolio.jpg`

const STATIC = {
  '/': ['Développeur web et mobile à Dakar, Sénégal | Idrissa Kane', 'Idrissa Kane, développeur freelance à Dakar : sites web, applications Flutter, SaaS Laravel et paiements mobile money. Projets au Sénégal et à distance.'],
  '/services': ['Création de solutions digitales — Web et mobile | IKDev', 'Sites web, applications mobiles, SaaS, e-commerce et paiements Wave ou Orange Money. Découvrez les prestations d’Idrissa Kane, développeur à Dakar.'],
  '/projets': ['Réalisations web, mobile et SaaS — Idrissa Kane | IKDev', 'Découvrez mes réalisations : sites e-commerce, applications Flutter, plateformes Laravel et outils de gestion développés au Sénégal.'],
  '/a-propos': ['Idrissa Kane — Informaticien et développeur à Dakar | IKDev', 'Informaticien développeur full stack basé à Dakar : mon parcours, ma méthode et mes compétences en React, Laravel, Flutter et paiements mobile money.'],
  '/contact': ['Contacter Idrissa Kane — Devis web et mobile | IKDev', 'Parlons de votre site web, application mobile ou logiciel métier. Contactez Idrissa Kane à Dakar par WhatsApp ou email. Premier échange gratuit.'],
  '/insights': ['Insights — IKDev', 'Tableau de bord du portfolio.'],
}

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

export function seoFor(pathname) {
  const path = normalizePath(pathname)
  const service = serviceFor(path)
  const project = PROJECTS.find((p) => `/projets/${p.slug}` === path)
  const known = Boolean(STATIC[path] || service || project)
  const [title, description] = service ? [service.title, service.description]
    : project ? [`${project.title} — Réalisation | IKDev`, project.summary || `Découvrez le projet ${project.name}, développé par Idrissa Kane.`]
      : STATIC[path] || ['Page introuvable | IKDev', 'Cette page n’existe pas. Retrouvez les services et réalisations d’Idrissa Kane.']
  return { path, title, description, url: `${ORIGIN}${path === '/' ? '/' : path}`, noindex: !known || path === '/insights', service, project }
}

export function structuredData(pathname) {
  const seo = seoFor(pathname)
  const person = {
    '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'Idrissa Kane', alternateName: 'IKDev',
    url: `${ORIGIN}/`, image: `${ORIGIN}/images/profil-crop.webp`, jobTitle: 'Développeur web et mobile freelance',
    email: CONTACT.email, telephone: CONTACT.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Dakar', addressCountry: 'SN' },
    sameAs: [CONTACT.github, CONTACT.linkedin, CONTACT.tiktok],
    knowsAbout: ['Développement web', 'Flutter', 'Laravel', 'React', 'Paiement mobile money'],
  }
  const graph = [person, {
    '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'IKDev — Idrissa Kane',
    inLanguage: 'fr', publisher: { '@id': person['@id'] },
  }, {
    '@type': 'WebPage', '@id': `${seo.url}#webpage`, url: seo.url, name: seo.title, description: seo.description,
    inLanguage: 'fr', isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': person['@id'] },
  }]
  if (seo.service) graph.push({
    '@type': 'Service', '@id': `${seo.url}#service`, name: seo.service.label,
    description: seo.service.description, url: seo.url, provider: { '@id': person['@id'] },
    areaServed: ['Sénégal', 'Afrique francophone', 'France'], availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${ORIGIN}/contact` },
  })
  if (seo.path !== '/' && !seo.noindex) {
    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: `${ORIGIN}/` }]
    if (seo.service) crumbs.push({ '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services` })
    if (seo.project) crumbs.push({ '@type': 'ListItem', position: 2, name: 'Projets', item: `${ORIGIN}/projets` })
    crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: seo.service?.label || seo.project?.name || seo.title.split(' — ')[0], item: seo.url })
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export const serializeSchema = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
export const publicPaths = () => [...Object.keys(STATIC).filter((path) => path !== '/insights'), ...SERVICES.map(servicePath), ...PROJECTS.map((p) => `/projets/${p.slug}`)]

export function applyMeta(pathname) {
  const seo = seoFor(pathname)
  document.title = seo.title
  const set = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value)
  set('meta[name="description"]', 'content', seo.description)
  set('meta[name="robots"]', 'content', seo.noindex ? 'noindex, follow' : 'index, follow')
  set('link[rel="canonical"]', 'href', seo.url)
  set('meta[property="og:url"]', 'content', seo.url)
  set('meta[property="og:title"]', 'content', seo.title)
  set('meta[property="og:description"]', 'content', seo.description)
  set('meta[property="og:image"]', 'content', SOCIAL_IMAGE)
  set('meta[name="twitter:title"]', 'content', seo.title)
  set('meta[name="twitter:description"]', 'content', seo.description)
  set('meta[name="twitter:image"]', 'content', SOCIAL_IMAGE)
  const script = document.querySelector('#structured-data')
  if (script) script.textContent = serializeSchema(structuredData(pathname))
}
