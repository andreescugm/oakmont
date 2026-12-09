import type { CSSProperties, ReactNode } from 'react'
import PhoneCapture from './PhoneCapture'
import VoiceDemo from './demos/VoiceDemo'
import { CAL_URL, WHATSAPP_NUMBER, PRECIO_MES, PRECIO_ALTA } from '../config'
import { track } from '../analytics'

/* ── piezas compartidas ─────────────────────────────────────────────── */

const WRAP: CSSProperties = {
  maxWidth: 940, margin: '0 auto', padding: '0 clamp(22px,5vw,48px)',
}

function Seccion({ id, children, alt = false }: { id?: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} style={{
      background: alt ? 'var(--bg-surface)' : 'var(--bg-base)',
      borderTop: '1px solid var(--border-subtle)',
      padding: 'clamp(64px,9vh,104px) 0',
    }}>
      <div style={WRAP}>{children}</div>
    </section>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-caps)', fontSize: 7.5, fontWeight: 600, letterSpacing: 3,
      textTransform: 'uppercase', color: 'var(--copper-soft)',
      display: 'inline-flex', alignItems: 'center', gap: 14, marginBottom: 22,
    }}>
      <span style={{ width: 26, height: 1, background: 'var(--copper)', flexShrink: 0 }} />
      {children}
    </span>
  )
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,4.6vw,44px)', fontWeight: 400,
      lineHeight: 1.14, letterSpacing: '-0.02em', color: 'var(--text-primary)',
      margin: '0 0 22px', maxWidth: '18ch',
    }}>{children}</h2>
  )
}

function P({ children, grande = false }: { children: ReactNode; grande?: boolean }) {
  return (
    <p style={{
      fontFamily: 'var(--font-serif)', fontSize: grande ? 'clamp(17px,2vw,21px)' : 16,
      fontWeight: 300, lineHeight: 1.75, color: 'var(--text-secondary)',
      margin: '0 0 18px', maxWidth: '58ch',
    }}>{children}</p>
  )
}

/* ── página ─────────────────────────────────────────────────────────── */

export default function Landing() {
  const precio = `${PRECIO_ALTA} € de alta + ${PRECIO_MES} €/mes`

  return (
    <>
      {/* 01 · Promesa y captura, sin scroll */}
      <section id="llamada" style={{
        background: 'var(--bg-base)',
        padding: 'clamp(104px,14vh,150px) 0 clamp(56px,8vh,86px)',
      }}>
        <div style={WRAP}>
          <Eyebrow>Contesta · Agente de llamadas 24/7</Eyebrow>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(34px,6.4vw,70px)', fontWeight: 400,
            lineHeight: 1.04, letterSpacing: '-0.03em', color: 'var(--text-primary)',
            margin: '0 0 24px', maxWidth: '15ch',
          }}>
            Tu competencia no te gana por ser mejor.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--copper-soft)' }}>Te gana por coger el teléfono.</em>
          </h1>

          <P grande>
            Contestamos cada llamada y cada mensaje de tu negocio en menos de 60 segundos,
            a cualquier hora, con el nombre de tu empresa — y te dejamos la cita agendada.
          </P>

          <div style={{ maxWidth: 560, margin: '34px 0 18px' }}>
            <PhoneCapture variante="hero" id="tel-hero" />
          </div>

          <p
            onMouseEnter={() => track('ve-precio')}
            style={{
              fontFamily: 'var(--font-caps)', fontSize: 8.5, fontWeight: 600, letterSpacing: 2.2,
              textTransform: 'uppercase', color: 'var(--text-secondary)', margin: 0,
            }}
          >
            {precio} · Sin permanencia · Instalado en 72 h
          </p>
        </div>
      </section>

      {/* 02 · El problema, con sus horas */}
      <Seccion alt>
        <Eyebrow>Lo que ya te está pasando</Eyebrow>
        <H2>El martes a las 20:14. El miércoles a las 14:30. El jueves a las 9:05.</H2>
        <P grande>
          Son las horas a las que llaman los clientes nuevos. Y son exactamente las horas
          a las que estás en una obra, con un cliente delante o cenando.
        </P>
        <P>
          No se quedan esperando. Llaman al siguiente de la lista, que tampoco es mejor que
          tú — solo estaba libre. Cada uno de esos es dinero que ya habías pagado por atraer:
          en anuncios, en portales de presupuestos o en años de reputación.
        </P>
      </Seccion>

      {/* 03 · La demo: el producto sonando */}
      <Seccion>
        <Eyebrow>Pruébalo tú ahora</Eyebrow>
        <H2>No te lo cuento. Escúchalo.</H2>
        <P>
          Esto es el mismo agente que instalaríamos en tu negocio, hablando aquí mismo.
          Si prefieres oírlo con el nombre de tu empresa, deja el móvil arriba y te llama él.
        </P>
        <div style={{ marginTop: 28 }}>
          <VoiceDemo />
        </div>
      </Seccion>

      {/* 04 · Alcance */}
      <Seccion alt>
        <Eyebrow>Qué entra y qué no</Eyebrow>
        <H2>Un producto. No un catálogo.</H2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
          gap: 18, marginTop: 28,
        }}>
          <div style={{ background: 'var(--bg-base)', border: '1px solid var(--border-soft)', padding: '22px 24px' }}>
            <h3 style={{
              fontFamily: 'var(--font-caps)', fontSize: 7.5, fontWeight: 600, letterSpacing: 2.4,
              textTransform: 'uppercase', color: 'var(--text-primary)', margin: '0 0 16px',
            }}>Incluido</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {[
                'Número que contesta por voz, 24/7, con el nombre de tu empresa',
                'WhatsApp y formularios respondidos en menos de 60 segundos',
                'Cita cualificada y agendada en tu calendario',
                'Resumen de cada conversación en tu móvil',
                'Seguimiento automático a quien no responde',
                'Panel mensual: entradas, contestadas, citas',
                'Instalado y funcionando en 72 horas',
              ].map(t => (
                <li key={t} style={{
                  fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 300, lineHeight: 1.6,
                  color: 'var(--text-secondary)', marginBottom: 11, paddingLeft: 18, position: 'relative',
                }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--copper)' }}>·</span>{t}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ background: 'var(--bg-base)', border: '1px solid var(--border-soft)', padding: '22px 24px' }}>
            <h3 style={{
              fontFamily: 'var(--font-caps)', fontSize: 7.5, fontWeight: 600, letterSpacing: 2.4,
              textTransform: 'uppercase', color: 'var(--copper-soft)', margin: '0 0 16px',
            }}>Fuera</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {[
                'Páginas web',
                'SEO, anuncios, redes sociales, branding',
                'Prospección ni llamadas en frío por ti',
                'Integraciones a medida con tu ERP',
                'Presupuestar tus trabajos',
                'Nada “personalizado”: una configuración, no un proyecto',
              ].map(t => (
                <li key={t} style={{
                  fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 300, lineHeight: 1.6,
                  color: 'var(--text-muted)', marginBottom: 11, paddingLeft: 18, position: 'relative',
                }}>
                  <span style={{ position: 'absolute', left: 0 }}>·</span>{t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      {/* 05 · Precio y garantía */}
      <Seccion>
        <Eyebrow>Precio</Eyebrow>
        <H2>{precio}</H2>
        <P grande>Sin permanencia. Sin presupuesto a medida. El mismo precio para todos, publicado aquí.</P>
        <div style={{
          borderLeft: '2px solid var(--copper)', paddingLeft: 22, margin: '30px 0 0', maxWidth: '52ch',
        }}>
          <p style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(17px,2.1vw,22px)', fontStyle: 'italic',
            fontWeight: 300, lineHeight: 1.55, color: 'var(--text-primary)', margin: '0 0 12px',
          }}>
            «Contestamos cada contacto en menos de 60 segundos, las 24 horas.
            Si uno solo se queda sin contestar, ese mes no lo pagas.»
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 300, lineHeight: 1.7,
            color: 'var(--text-muted)', margin: 0,
          }}>
            Lo cumple el sistema, no mi buena voluntad, y lo puedes comprobar en el panel.
            No te garantizo ventas: tu precio y tu trato con el cliente no son cosa mía.
          </p>
        </div>
      </Seccion>

      {/* 06 · Filtro */}
      <Seccion alt>
        <Eyebrow>¿Es para ti?</Eyebrow>
        <H2>Tres preguntas y lo sabes.</H2>
        <ol style={{ listStyle: 'none', margin: '26px 0 24px', padding: 0, maxWidth: '46ch' }}>
          {[
            '¿Te llaman clientes nuevos?',
            '¿Un cliente nuevo vale más de 500 €?',
            '¿Hay alguien contestando a las nueve de la noche?',
          ].map((q, i) => (
            <li key={q} style={{
              display: 'grid', gridTemplateColumns: '2rem 1fr', gap: 14,
              borderTop: '1px solid var(--border-subtle)', padding: '16px 0',
            }}>
              <span style={{
                fontFamily: 'var(--font-caps)', fontSize: 15, color: 'var(--copper-soft)', fontWeight: 600,
              }}>{i + 1}</span>
              <span style={{
                fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 300,
                lineHeight: 1.5, color: 'var(--text-secondary)', minWidth: 0,
              }}>{q}</span>
            </li>
          ))}
        </ol>
        <P grande>Si es <strong>sí, sí y no</strong>, esto es para ti. Si no, te lo digo y no te hago perder el tiempo.</P>
      </Seccion>

      {/* 07 · Cierre */}
      <Seccion>
        <Eyebrow>Empezamos</Eyebrow>
        <H2>Deja el móvil y te llama el agente.</H2>
        <P>Treinta segundos de llamada y sabes si esto te sirve. No hay reunión de una hora.</P>
        <div style={{ maxWidth: 560, marginTop: 28 }}>
          <PhoneCapture id="tel-cierre" />
        </div>

        {(CAL_URL || WHATSAPP_NUMBER) && (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 30,
            borderTop: '1px solid var(--border-subtle)', paddingTop: 22,
          }}>
            {CAL_URL && (
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('abre-reserva')}
                style={{
                  fontFamily: 'var(--font-caps)', fontSize: 8, fontWeight: 600, letterSpacing: 2.2,
                  textTransform: 'uppercase', color: 'var(--text-secondary)',
                  borderBottom: '1px solid var(--border-mid)', paddingBottom: 3,
                }}>
                Prefiero reservar hora →
              </a>
            )}
            {WHATSAPP_NUMBER && (
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                onClick={() => track('abre-whatsapp')}
                style={{
                  fontFamily: 'var(--font-caps)', fontSize: 8, fontWeight: 600, letterSpacing: 2.2,
                  textTransform: 'uppercase', color: 'var(--text-secondary)',
                  borderBottom: '1px solid var(--border-mid)', paddingBottom: 3,
                }}>
                Escríbeme por WhatsApp →
              </a>
            )}
          </div>
        )}
      </Seccion>
    </>
  )
}
