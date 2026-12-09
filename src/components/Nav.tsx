import { PRECIO_MES } from '../config'

type Theme = 'dark' | 'light'

interface Props {
  theme: Theme
  onToggle: (t: Theme) => void
  scrollY: number
}

export default function Nav({ theme, onToggle, scrollY }: Props) {
  const elevated = scrollY > 60

  const irALlamada = (e: React.MouseEvent) => {
    e.preventDefault()
    if (window.location.hash) window.location.hash = ''
    requestAnimationFrame(() => {
      document.getElementById('tel-hero')?.focus()
      document.getElementById('llamada')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: elevated ? '11px 0' : '14px 0',
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: `1px solid ${elevated ? 'var(--border-soft)' : 'var(--border-subtle)'}`,
      transition: 'padding 0.3s ease, border-color 0.3s ease',
    }}>
      <div style={{
        maxWidth: 940, margin: '0 auto', padding: '0 clamp(22px,5vw,48px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
      }}>
        <a href="#" className="nav-brand" onClick={e => { e.preventDefault(); window.location.hash = ''; window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{
            fontFamily: 'var(--font-caps)', fontSize: 15, fontWeight: 600, letterSpacing: 4,
            textTransform: 'uppercase', color: 'var(--text-primary)',
            display: 'inline-flex', alignItems: 'center', gap: 10, minWidth: 0,
          }}>
          <span className="star-shape" aria-hidden />
          Contesta
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => onToggle(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            style={{
              background: 'var(--bg-raised)', border: '1px solid var(--border-soft)',
              color: 'var(--text-secondary)', cursor: 'pointer',
              padding: '8px 12px', fontSize: 13, lineHeight: 1,
            }}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <a href="#llamada" className="nav-cta" onClick={irALlamada} style={{
            fontFamily: 'var(--font-caps)', fontSize: 7.5, fontWeight: 600, letterSpacing: 2.2,
            textTransform: 'uppercase', background: 'var(--copper)', color: '#fff',
            padding: '11px 18px', whiteSpace: 'nowrap',
          }}>
            <span className="nav-precio">{PRECIO_MES} €/mes · </span>Probarlo
          </a>
        </div>
      </div>
    </nav>
  )
}
