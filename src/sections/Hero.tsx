import ChatDemo from '../chat/ChatDemo'
import { RESTAURANTE } from '../chat/escenarios'
import { WRAP, irA } from '../ui/ui'

export default function Hero() {
  return (
    <section id="inicio" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-base)' }}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(60% 55% at 78% 42%, rgba(193,123,58,0.14), transparent 70%)',
      }} />
      <div className="hero-grid" style={{
        ...WRAP, position: 'relative',
        paddingTop: 'clamp(104px,14vh,136px)', paddingBottom: 'clamp(64px,9vh,104px)',
      }}>
        <div style={{ minWidth: 0 }}>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600,
            color: 'var(--accent-text)', margin: '0 0 22px',
          }}>Webs, chatbots y agentes de voz para pymes</p>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(38px,5.6vw,70px)', fontWeight: 400,
            lineHeight: 1.06, letterSpacing: '-0.03em', color: 'var(--text-primary)',
            margin: '0 0 24px', maxWidth: '14ch', textWrap: 'balance', paddingBottom: 4,
          }}>
            Nos hicieron creer que lo bueno{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-text)' }}>tenía que ser caro.</em>
          </h1>

          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(17.5px,2vw,20px)', lineHeight: 1.6,
            color: 'var(--text-secondary)', margin: '0 0 34px', maxWidth: '40ch',
          }}>
            Webs, chatbots y agentes de voz con nivel de agencia, a precio de autónomo.
            Pruébalos aquí antes de hablar con nadie.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#cierre" onClick={irA('cierre')} className="btn btn-prim">Pide tu auditoría gratis</a>
            <a href="#demos" onClick={irA('demos')} className="btn btn-sec">Probar las demos</a>
          </div>
        </div>

        <div className="hero-phone">
          <ChatDemo escenario={RESTAURANTE} modo="auto" alto={540} />
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.55, color: 'var(--text-muted)',
            margin: '16px 0 0', maxWidth: 380, textAlign: 'center',
          }}>
            No es un vídeo: es el chatbot funcionando. Más abajo lo pruebas tú.
          </p>
        </div>
      </div>
    </section>
  )
}
