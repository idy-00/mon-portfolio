import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SERVICES, servicePath } from '../data/services'
import { SERVICE_ART } from '../data/serviceArt'
import { BY_SLUG, CONTACT } from '../lib/site'
import { gsap, REDUCE } from '../lib/motion'
import { usePageMotion } from '../lib/usePageMotion'
import ServiceFrame from '../components/ServiceFrame'
import ServiceTitle from '../components/ServiceTitle'
import NextPage from '../components/NextPage'
import NotFoundPage from './NotFoundPage'

function ServicePage({ service }) {
  const ref = useRef(null)
  const art = SERVICE_ART[service.slug]
  const project = BY_SLUG[art.projectSlug]
  const examples = service.projects.map((slug) => BY_SLUG[slug]).filter(Boolean)
  const message = `Bonjour Idrissa, je souhaite échanger sur votre prestation : ${service.label}.`
  usePageMotion(ref, ({ q, revealed }) => {
    if (REDUCE) return
    revealed(() => {
      gsap.from(q('.detail-intro,.detail-actions,.detail-tags'), { opacity: 0, y: 18, duration: .75, stagger: .08, ease: 'power3.out' })
      gsap.from(q('.detail-art'), { opacity: 0, y: 32, duration: .9, ease: 'power3.out' })
    })
  }, [service.slug])
  return (
    <div className="services-design service-design-page" data-service={service.slug} ref={ref}>
      <section className="detail-hero wrap" aria-labelledby="service-page-title">
        <nav className="breadcrumb mono" aria-label="Fil d’Ariane"><Link to="/">ACCUEIL</Link><span aria-hidden="true">/</span><Link to="/services">SERVICES</Link><span aria-hidden="true">/</span><span>{art.number}</span></nav>
        <div className="detail-grid"><div className="detail-copy"><p className="eyebrow mono">DAKAR, SÉNÉGAL · À DISTANCE AUSSI</p><ServiceTitle as="h1" id="service-page-title" className="detail-title" label={service.heading} lines={art.title} /><p className="detail-intro">{art.intro}</p><div className="detail-actions"><Link className="primary-link" to="/contact">Parlons de votre projet <span aria-hidden="true">↗</span></Link><a className="secondary-link" href="#approche">Découvrir l’approche <span aria-hidden="true">↓</span></a></div><div className="detail-tags mono">{art.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="detail-art"><div className="art-meta mono"><span>EN IMAGE · {project?.name.toUpperCase()}</span><span>DESIGN → CODE</span></div><ServiceFrame service={service} detail /><div className="art-caption"><span className="caption-line" aria-hidden="true" /><p>{art.case}</p></div></div></div>
        <div className="hero-bottom mono"><span>DU PREMIER ÉCHANGE À LA MISE EN LIGNE</span><a href="#approche">DÉFILER POUR EXPLORER <span aria-hidden="true">↓</span></a></div>
      </section>
      <section className="approach wrap" id="approche" aria-labelledby="approach-title"><div className="approach-heading"><p className="eyebrow mono">{service.heading}</p><h2 className="display-small" id="approach-title">Le fond.<br />Et la forme.</h2><p>{service.intro}</p></div><div className="approach-grid">{service.sections.map(([title, text], index) => <article key={title}><span className="mono approach-index">0{index + 1} / LE PROJET</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      {project && <section className="detail-project wrap" aria-labelledby="featured-project"><div className="case-title"><p className="eyebrow mono">LA PREUVE PAR LE PROJET</p><h2 className="display-small" id="featured-project">{project.name}.</h2><p>{art.story}</p><span className="mono">{art.stack}</span><Link className="secondary-link" to={`/projets/${project.slug}`}>Explorer le projet <span aria-hidden="true">↗</span></Link></div><Link className={`case-image${art.mode === 'phone' ? ' case-image--phone' : ''}`} to={`/projets/${project.slug}`} aria-label={`Voir le projet ${project.name}`}><img src={project.image} alt={`Réalisation ${project.name}`} width={art.mode === 'phone' ? 780 : 1440} height={art.mode === 'phone' ? 1688 : 900} loading="lazy" decoding="async" /></Link></section>}
      <section className="scope-section wrap" aria-labelledby="scope-title"><div><p className="eyebrow mono">UN PÉRIMÈTRE CLAIR</p><h2 className="display-small" id="scope-title">Ce que nous<br />cadrons ensemble.</h2></div><div><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul><p>Le devis précise le périmètre, les livrables, les délais et le suivi.</p></div></section>
      <section className="service-examples wrap" aria-labelledby="service-examples-title"><h2 className="display-small" id="service-examples-title">Des projets à explorer</h2><div className="service-example-grid">{examples.filter((item) => item.slug !== project?.slug).map((item) => <Link className="service-example" to={`/projets/${item.slug}`} key={item.slug}>{item.image && <img src={item.image} alt={`Aperçu de ${item.name}`} loading="lazy" decoding="async" width="640" height="400" />}<h3>{item.name} ↗</h3><p>{item.summary}</p></Link>)}</div></section>
      <section className="service-faq wrap" aria-labelledby="service-faq-title"><h2 className="display-small" id="service-faq-title">Vos questions</h2>{service.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      <nav className="service-related wrap" aria-label="Autres prestations"><h2 className="display-small">Autres prestations</h2>{SERVICES.filter((item) => item.slug !== service.slug).map((item) => <Link key={item.slug} to={servicePath(item)}>{SERVICE_ART[item.slug].name}<span aria-hidden="true">↗</span></Link>)}</nav>
      <section className="contact-banner wrap"><p className="eyebrow mono">LE PROCHAIN PROJET</p><div><h2 className="display-small">Et si on donnait<br />forme au vôtre ?</h2><Link className="contact-orbit" to="/contact" aria-label="Parlons de votre projet"><span aria-hidden="true">↗</span></Link></div><p>Un premier échange pour parler du besoin.<br />Un devis pour savoir où nous allons.</p><a className="secondary-link" href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Écrire sur WhatsApp ↗</a></section>
      <NextPage to="/contact" kicker="Votre projet · Premier échange gratuit" title="Parlons-en" />
    </div>
  )
}

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const service = SERVICES.find((item) => item.slug === serviceSlug)
  return service ? <ServicePage key={service.slug} service={service} /> : <NotFoundPage />
}
