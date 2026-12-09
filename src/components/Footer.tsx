const legal: { label: string; href: string }[] = [
  { label: 'Privacidad',      href: '#privacidad' },
  { label: 'Cookies',         href: '#cookies' },
  { label: 'Términos de uso', href: '#terminos' },
  { label: 'Aviso legal',     href: '#aviso-legal' },
]

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '52px 0 0',
    }}>
      <div className="footer-grid" style={{
        maxWidth: 940, margin: '0 auto', padding: '0 clamp(22px,5vw,48px)',
        display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 36, marginBottom: 40,
      }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-caps)', fontSize: 14, fontWeight: 600, letterSpacing: 4,
            textTransform: 'uppercase', color: 'var(--copper-soft)', display: 'block', marginBottom: 6,
          }}>Contesta</span>
          <span style={{
            fontFamily: 'var(--font-caps)', fontSize: 6.5, letterSpacing: 2.2,
            textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: 16,
          }}>Un servicio de Andreescu Oakmont S.L.</span>
          <p style={{
            fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 300, fontStyle: 'italic',
            lineHeight: 1.75, color: 'var(--text-muted)', maxWidth: 300, margin: 0,
          }}>
            Contestamos las llamadas y los mensajes que tu negocio no coge.
            Talavera de la Reina · Toledo · Madrid.
          </p>
        </div>

        <div>
          <h4 style={{
            fontFamily: 'var(--font-caps)', fontSize: 7, fontWeight: 600, letterSpacing: 2.8,
            textTransform: 'uppercase', color: 'var(--copper-soft)', opacity: 0.7, margin: '0 0 16px',
          }}>Contacto</h4>
          <a href="mailto:ceo@andreescuoakmont.com" style={{
            fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 300, fontStyle: 'italic',
            color: 'var(--text-muted)',
          }}>ceo@andreescuoakmont.com</a>
        </div>
      </div>

      <div className="footer-bottom" style={{
        borderTop: '1px solid var(--border-subtle)', padding: '20px clamp(22px,5vw,48px)',
        maxWidth: 940, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 14,
        fontFamily: 'var(--font-caps)', fontSize: 6.5, letterSpacing: 1.8,
        textTransform: 'uppercase', color: 'var(--text-muted)',
      }}>
        <span>© 2026 Andreescu Oakmont S.L.</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
          {legal.map(l => (
            <a key={l.href} href={l.href} style={{ color: 'var(--text-muted)' }}>{l.label}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
