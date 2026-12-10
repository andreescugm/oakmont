type Theme = 'dark' | 'light'

interface Props {
  theme: Theme
  onToggle: (t: Theme) => void
  scrollY: number
}

const LINKS = [['servicios', 'Servicios'], ['demos', 'Demos'], ['precios', 'Precios']] as const

export default function Nav({ theme, onToggle, scrollY }: Props) {
  const elevated = scrollY > 60

  const ir = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    if (window.location.hash) window.location.hash = ''
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <nav aria-label="Principal" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: elevated ? '10px 0' : '14px 0',
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: `1px solid ${elevated ? 'var(--border-soft)' : 'var(--border-subtle)'}`,
      transition: 'padding 0.3s ease, border-color 0.3s ease',
    }}>
      <div style={{
        maxWidth: 1140, margin: '0 auto', padding: '0 clamp(20px,5vw,56px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
      }}>
        <a href="#" className="nav-brand" onClick={e => { e.preventDefault(); window.location.hash = ''; window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{
            fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em',
            color: 'var(--text-primary)', display: 'inline-flex', alignItems: 'center', gap: 10, minWidth: 0,
          }}>
          <span className="star-shape" aria-hidden />
          Contesta
        </a>

        <div className="nav-links">
          {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={ir(id)}>{t}</a>)}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={() => onToggle(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="nav-tema">
            <span className="tema-ico" aria-hidden />
          </button>
          <a href="#cierre" onClick={ir('cierre')} className="btn btn-prim nav-cta-v3">Auditoría gratis</a>
        </div>
      </div>
    </nav>
  )
}
