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
          }}>Para negocios que viven de que les llamen y les escriban</p>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(38px,5.6vw,70px)', fontWeight: 400,
            lineHeight: 1.06, letterSpacing: '-0.03em', color: 'var(--text-primary)',
            margin: '0 0 24px', maxWidth: '15ch', textWrap: 'balance', paddingBottom: 4,
          }}>
            Esta semana alguien quiso comprarte.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-text)' }}>Y acabó comprándole a otro.</em>
          </h1>

          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(17.5px,2vw,20px)', lineHeight: 1.6,
            color: 'var(--text-secondary)', margin: '0 0 34px', maxWidth: '40ch',
          }}>
            No porque fuera mejor que tú, sino porque le contestó antes. Hoy gana quien
            responde primero, y eso tiene arreglo.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#cierre" onClick={irA('cierre')} className="btn btn-prim">Pide tu auditoría gratis</a>
            <a href="#calculadora" onClick={irA('calculadora')} className="btn btn-sec">Calcula cuánto pierdes</a>
          </div>
        </div>

        <div className="hero-phone">
          <ChatDemo escenario={RESTAURANTE} modo="auto" alto={540} />
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.55, color: 'var(--text-muted)',
            margin: '16px 0 0', maxWidth: 380, textAlign: 'center',
          }}>
            Son las 23:40 y el dueño está cenando, pero el negocio sigue reservando mesas. No es un vídeo: es el chat funcionando.
          </p>
        </div>
      </div>
    </section>
  )
}
