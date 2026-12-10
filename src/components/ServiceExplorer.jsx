import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICES, servicePath } from '../data/services'
import { SERVICE_ART } from '../data/serviceArt'
import { BY_SLUG } from '../lib/site'
import { gsap, REDUCE } from '../lib/motion'
import ServiceFrame from './ServiceFrame'
import ServiceTitle from './ServiceTitle'

const promises = ['Une présence qui vous ressemble.', 'Votre service, à portée de main.', 'Des outils qui suivent votre métier.', 'Du premier regard à la commande.', 'Wave, Orange Money. Le bon parcours.']

export default function ServiceExplorer() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const service = SERVICES[active]
  const art = SERVICE_ART[service.slug]
  const project = BY_SLUG[art.projectSlug]
  useLayoutEffect(() => {
    if (REDUCE || !ref.current) return
    const ctx = gsap.context(() => { gsap.fromTo('.preview-stage', { opacity: .3, y: 9 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out', overwrite: true }) }, ref)
    return () => ctx.revert()
  }, [active])
  return (
    <div className="services-design">
      <section className="expertise wrap" aria-label="Prestations web et mobile">
        <div className="section-heading"><div><p className="eyebrow mono"><span className="tiny-square" aria-hidden="true" />CE QUE NOUS ALLONS CONSTRUIRE</p><ServiceTitle className="display" lines={['Du besoin', 'au concret.']} /></div><div className="section-intro"><span className="mono small-index">01 — 05</span><p>Votre idée mérite une forme.<br />Explorons celle qui lui correspond.</p><span className="intro-rule" aria-hidden="true" /></div></div>
        <div className="expertise-grid">
          <nav className="service-list" aria-label="Choisir une prestation">{SERVICES.map((item, index) => {
            const itemArt = SERVICE_ART[item.slug]
            const example = BY_SLUG[itemArt.projectSlug]
            return <Link className={`service-row${active === index ? ' is-active' : ''}`} key={item.slug} to={servicePath(item)} onPointerEnter={(event) => { if (event.pointerType !== 'touch') setActive(index) }} onFocus={() => setActive(index)}><span className="service-number mono">0{index + 1}</span><span className="service-label"><span className="service-name">{itemArt.name}</span><span className="service-description">{promises[index]}</span></span><span className="row-arrow" aria-hidden="true">↗</span>{example?.image && <figure className={`mobile-preview${itemArt.mode === 'phone' ? ' mobile-preview--phone' : ''}`}><img src={example.image} alt={`Aperçu de ${example.name}`} width={itemArt.mode === 'phone' ? 780 : 1440} height={itemArt.mode === 'phone' ? 1688 : 900} loading="lazy" decoding="async" /><figcaption className="mono">{example.name} · {itemArt.type}</figcaption></figure>}</Link>
          })}</nav>
          <aside className="project-preview" ref={ref} aria-label="Aperçu de réalisation"><div className="preview-top mono"><span>EXPLORER LA PRESTATION</span><span>{art.number} / 05</span></div><Link className="preview-link" to={servicePath(service)} aria-label={`Découvrir ${art.name}`}><ServiceFrame service={service} /><span className="preview-invite">Découvrir <span aria-hidden="true">↗</span></span></Link><div className="preview-caption"><div><span className="mono preview-kicker">UNE RÉALISATION, DÉJÀ CONCRÈTE</span><h3>{project?.name}</h3></div><span className="mono preview-type">{art.type}<br />{art.location}</span></div></aside>
        </div>
        <div className="section-foot mono"><span>CINQ EXPERTISES. UN SEUL INTERLOCUTEUR.</span><Link to="/contact">PARLONS DE VOTRE PROJET <span aria-hidden="true">↗</span></Link></div>
      </section>
    </div>
  )
}
