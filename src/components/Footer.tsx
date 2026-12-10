import { EMAIL_CONTACTO } from '../config'

const legal: { label: string; href: string }[] = [
  { label: 'Privacidad', href: '#privacidad' },
  { label: 'Cookies', href: '#cookies' },
  { label: 'Términos de uso', href: '#terminos' },
  { label: 'Aviso legal', href: '#aviso-legal' },
]

const T = { fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.6, color: 'var(--text-secondary)' } as const

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)', padding: '56px 0 0' }}>
      <div className="footer-grid" style={{
        maxWidth: 1140, margin: '0 auto', padding: '0 clamp(20px,5vw,56px)',
        display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 36, marginBottom: 40,
      }}>
        <div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 19, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px' }}>Contesta</p>
          <p style={{ ...T, color: 'var(--text-muted)', fontSize: 14, margin: '0 0 14px' }}>Un servicio de Andreescu Oakmont S.L.</p>
          <p style={{ ...T, maxWidth: 360, margin: 0 }}>
            Webs, chatbots y agentes de voz para pymes. Ningún cliente sin respuesta.
            Talavera de la Reina, Toledo y Madrid.
          </p>
        </div>
        <div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 10px' }}>Contacto</p>
          <a href={`mailto:${EMAIL_CONTACTO}`} className="enlace" style={{ ...T }}>{EMAIL_CONTACTO}</a>
        </div>
      </div>

      <div className="footer-bottom" style={{
        borderTop: '1px solid var(--border-subtle)', padding: '20px clamp(20px,5vw,56px)',
        maxWidth: 1140, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 14, ...T, fontSize: 14, color: 'var(--text-muted)',
      }}>
        <span>© 2026 Andreescu Oakmont S.L.</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {legal.map(l => <a key={l.href} href={l.href} style={{ color: 'var(--text-muted)' }}>{l.label}</a>)}
        </div>
      </div>
    </footer>
  )
}
