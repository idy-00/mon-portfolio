import { BY_SLUG } from '../lib/site'
import { SERVICE_ART } from '../data/serviceArt'

export default function ServiceFrame({ service, detail = false }) {
  const art = SERVICE_ART[service.slug]
  const project = BY_SLUG[art.projectSlug]
  if (!project?.image) return null
  return (
    <div className={`${detail ? 'detail-stage' : 'preview-stage'} stage-${art.mode}`}>
      <div className="stage-grid" aria-hidden="true" /><span className="stage-watermark" aria-hidden="true">IK</span>
      {art.mode === 'phone' ? <><span className="phone-note" aria-hidden="true">FLUTTER — IOS / ANDROID</span><div className="device"><img src={project.image} alt={`Écran de ${project.name}`} width="780" height="1688" decoding="async" /></div><div className="phone-card"><span className="mono">LE SERVICE, PARTOUT</span><strong>Un terrain. Un créneau.</strong><span>Une réservation à portée de main.</span></div></> : <div className="browser-frame"><div className="browser-bar" aria-hidden="true"><span className="browser-dots"><i /><i /><i /></span><span className="browser-url">{project.liveHost || project.name}</span><span>↗</span></div><div className="browser-screen"><img src={project.image} alt={`Réalisation ${project.name}`} width="1440" height="900" decoding="async" /></div></div>}
      {art.mode === 'payments' && <div className="payment-flow" aria-hidden="true"><span>COMMANDE</span><b>→</b><span>PAIEMENT</span><b>→</b><span>CONFIRMATION</span></div>}
    </div>
  )
}
