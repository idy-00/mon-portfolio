import { Link, useParams } from 'react-router-dom'
import { SERVICES, servicePath } from '../data/services'
import { BY_SLUG, CONTACT } from '../lib/site'
import NextPage from '../components/NextPage'
import NotFoundPage from './NotFoundPage'

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const service = SERVICES.find((item) => item.slug === serviceSlug)
  if (!service) return <NotFoundPage />
  const examples = service.projects.map((slug) => BY_SLUG[slug]).filter(Boolean)
  const message = `Bonjour Idrissa, je souhaite échanger sur votre prestation : ${service.label}.`
  return (
    <div className="service-detail">
      <header className="service-hero wrap">
        <nav className="mono service-crumbs" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link><span aria-hidden="true">/</span><Link to="/services">Services</Link>
        </nav>
        <p className="mono">Dakar, Sénégal · Accompagnement à distance</p>
        <h1 className="h-l">{service.heading}</h1>
        <p className="lede">{service.intro}</p>
        <div className="service-actions">
          <Link className="btn btn--solid" to="/contact">Parlons de votre projet</Link>
          <a className="btn btn--ghost" href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Écrire sur WhatsApp ↗</a>
        </div>
      </header>
      <div className="service-body wrap">
        <section className="service-copy" aria-label="La prestation">
          {service.sections.map(([title, text]) => <div key={title}><h2 className="h-m">{title}</h2><p>{text}</p></div>)}
        </section>
        <aside className="service-scope">
          <h2 className="h-m">Ce que nous cadrons ensemble</h2>
          <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Premier échange gratuit. Le devis précise le périmètre, les livrables, les délais et le suivi.</p>
          <Link className="btn btn--solid" to="/contact">Demander un devis</Link>
        </aside>
      </div>
      <section className="service-examples wrap" aria-labelledby="service-examples-title">
        <h2 className="h-l" id="service-examples-title">Des projets à explorer</h2>
        <div className="service-example-grid">
          {examples.map((project) => (
            <Link className="service-example" to={`/projets/${project.slug}`} key={project.slug}>
              {project.image && <img src={project.image} alt={`Aperçu de ${project.name}`} loading="lazy" decoding="async" width="640" height="400" />}
              <h3 className="h-m">{project.name} <span aria-hidden="true">↗</span></h3><p>{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="service-faq wrap" aria-labelledby="service-faq-title">
        <h2 className="h-l" id="service-faq-title">Vos questions</h2>
        {service.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
      <nav className="service-related wrap" aria-label="Autres prestations">
        <h2 className="h-m">Autres prestations</h2>
        {SERVICES.filter((item) => item.slug !== service.slug).map((item) => <Link key={item.slug} to={servicePath(item)}>{item.label} <span aria-hidden="true">→</span></Link>)}
      </nav>
      <NextPage to="/contact" kicker="Votre projet · Premier échange gratuit" title="Parlons-en" />
    </div>
  )
}
