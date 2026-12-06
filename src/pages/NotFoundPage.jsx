import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="service-hero wrap">
      <p className="mono">404 · Page introuvable</p>
      <h1 className="h-l">Cette page n’existe pas.</h1>
      <p className="lede">Retrouvez mes prestations web et mobile ou découvrez mes réalisations.</p>
      <div className="service-actions"><Link className="btn btn--solid" to="/services">Voir les services</Link><Link className="btn btn--ghost" to="/projets">Voir les projets</Link></div>
    </section>
  )
}
