import type { CSSProperties, ReactNode } from 'react'
import Agenda from './Agenda'
import Calculadora from './Calculadora'
import Comparativa from './Comparativa'
import Objeciones from './Objeciones'
import VoiceDemo from './demos/VoiceDemo'
import { PRECIO_MES, PRECIO_ALTA } from '../config'
import { track } from '../analytics'
import imgNoche from '../assets/deliverable-tiempo.jpg'
import imgSala from '../assets/deliverable-equipo.jpg'

const WRAP: CSSProperties = { maxWidth: 1080, margin: '0 auto', padding: '0 clamp(22px,5vw,56px)' }

function Seccion({ id, children, tono = 'base' }: { id?: string; children: ReactNode; tono?: 'base' | 'surface' }) {
  return (
    <section id={id} style={{
      background: tono === 'surface' ? 'var(--bg-surface)' : 'var(--bg-base)',
      borderTop: '1px solid var(--border-subtle)',
      padding: 'clamp(64px,9vh,112px) 0',
    }}>
      <div style={WRAP}>{children}</div>
    </section>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-caps)', fontSize: 11, fontWeight: 600, letterSpacing: 2.6,
      textTransform: 'uppercase', color: 'var(--copper)',
      display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 18,
    }}>
      <span style={{ width: 24, height: 2, background: 'var(--copper)', flexShrink: 0 }} />
      {children}
    </span>
  )
}

function H2({ children, ancho = '20ch' }: { children: ReactNode; ancho?: string }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4.8vw,46px)', fontWeight: 400,
      lineHeight: 1.12, letterSpacing: '-0.022em', color: 'var(--text-primary)',
      margin: '0 0 20px', maxWidth: ancho, textWrap: 'balance',
    }}>{children}</h2>
  )
}

function P({ children, grande = false }: { children: ReactNode; grande?: boolean }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)',
      fontSize: grande ? 'clamp(18px,2.1vw,21px)' : 'clamp(16.5px,1.8vw,18px)',
      fontWeight: 400, lineHeight: 1.65, color: 'var(--text-primary)',
      margin: '0 0 16px', maxWidth: '58ch',
    }}>{children}</p>
  )
}

const B = ({ children }: { children: ReactNode }) => (
  <strong style={{ fontWeight: 600 }}>{children}</strong>
)

const irAAgenda = (e: React.MouseEvent) => {
  e.preventDefault()
  document.getElementById('agenda')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* ── una tarde cualquiera ───────────────────────────────────────────── */

const TARDE: { hora: string; que: string }[] = [
  { hora: '20:14', que: 'Suena tu teléfono. Estás en una obra, con un cliente delante o cenando.' },
  { hora: '20:14', que: 'Cinco tonos y salta el buzón. Nadie deja mensaje en un buzón.' },
  { hora: '20:16', que: 'Marca al siguiente de la lista.' },
  { hora: '20:31', que: 'El siguiente le coge. No era mejor que tú. Estaba libre.' },
]

export default function Landing() {
  return (
    <>
      {/* Portada */}
      <section id="inicio" style={{ position: 'relative', background: 'var(--bg-base)', overflow: 'hidden' }}>
        <img
          src={imgNoche}
          alt="Un despacho a oscuras de noche, con un reloj de latón sobre la mesa"
          loading="eager"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center right', opacity: 0.5,
          }}
        />
        <div aria-hidden style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(100deg, var(--bg-base) 8%, rgba(9,11,20,0.82) 46%, rgba(9,11,20,0.45) 100%)',
        }} />
        <div style={{
          ...WRAP, position: 'relative', zIndex: 1,
          paddingTop: 'clamp(104px,15vh,150px)', paddingBottom: 'clamp(72px,11vh,116px)',
        }}>
          <Eyebrow>Contesta</Eyebrow>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(38px,7vw,78px)', fontWeight: 400,
            lineHeight: 1.03, letterSpacing: '-0.032em', color: 'var(--text-primary)',
            margin: '0 0 22px', maxWidth: '13ch', textWrap: 'balance',
          }}>
            El cliente llamó a las 20:14.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--copper-soft)' }}>No estabas.</em>
          </h1>
          <P grande>
            Contestamos cada llamada y cada mensaje de tu negocio en menos de 60 segundos,
            a cualquier hora.
          </P>
          <a href="#agenda" onClick={irAAgenda} className="cta-primaria" style={{
            display: 'inline-block', marginTop: 12,
            fontFamily: 'var(--font-caps)', fontSize: 13, fontWeight: 600, letterSpacing: 2.4,
            textTransform: 'uppercase', background: 'var(--copper)', color: '#fff', padding: '20px 36px',
          }}>
            Agenda una auditoría
          </a>
        </div>
      </section>

      {/* Franja de precio */}
      <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{
          ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '10px 40px',
          paddingTop: 20, paddingBottom: 20,
          fontFamily: 'var(--font-sans)', fontSize: 15.5, color: 'var(--text-secondary)',
        }}>
          <span><B>{PRECIO_ALTA} €</B> de alta</span>
          <span><B>{PRECIO_MES} €</B> al mes</span>
          <span>Sin permanencia</span>
          <span>Funcionando en 72 horas</span>
        </div>
      </div>

      {/* Una tarde cualquiera */}
      <Seccion>
        <H2 ancho="17ch">Lo que pasó el martes mientras trabajabas.</H2>
        <div style={{ marginTop: 34, maxWidth: 760 }}>
          {TARDE.map((t, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: 'minmax(68px,84px) 1fr', gap: 'clamp(16px,3vw,32px)',
              padding: '20px 0', borderTop: '1px solid var(--border-subtle)', alignItems: 'baseline',
            }}>
              <span style={{
                fontFamily: 'var(--font-sans)', fontSize: 'clamp(17px,2.4vw,22px)', fontWeight: 500,
                color: i === TARDE.length - 1 ? 'var(--copper-soft)' : 'var(--text-muted)',
                fontVariantNumeric: 'tabular-nums',
              }}>{t.hora}</span>
              <span style={{
                fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.9vw,19px)', lineHeight: 1.55,
                color: i === TARDE.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)',
                minWidth: 0,
              }}>{t.que}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 34 }}>
          <P>
            Y lo peor es que no te enteras nunca. No llega ninguna factura que ponga
            «este mes has perdido cuatro clientes por no coger el teléfono». Solo notas que el mes
            ha ido flojo y no sabes muy bien por qué.
          </P>
          <P>
            Ese cliente ya te había costado dinero: en anuncios, en el portal de presupuestos o en
            quince años haciendo las cosas bien para que alguien te recomendara. <B>Pagaste por que te
            llamara y no estabas.</B>
          </P>
        </div>
      </Seccion>

      {/* Calculadora */}
      <Seccion tono="surface">
        <Eyebrow>Tu cuenta</Eyebrow>
        <H2 ancho="19ch">Pon tus números y mira cuánto se te va.</H2>
        <div style={{ marginTop: 34 }}>
          <Calculadora />
        </div>
      </Seccion>

      {/* Cómo funciona */}
      <Seccion>
        <H2 ancho="16ch">Qué pasa cuando alguien te llama.</H2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))',
          gap: 'clamp(20px,3vw,40px)', marginTop: 38,
        }}>
          {[
            ['En 5 tonos', 'Si no lo coges tú, la llamada pasa al agente en lugar de morir en el buzón. Tu número no cambia.'],
            ['En 60 segundos', 'Contesta con el nombre de tu empresa, escucha qué necesita y resuelve lo que está en su guion.'],
            ['Antes de colgar', 'Deja la cita en tu calendario y te manda el resumen al móvil. Tú llamas cuando puedes atender.'],
          ].map(([t, d]) => (
            <div key={t} style={{ borderTop: '2px solid var(--copper)', paddingTop: 18 }}>
              <h3 style={{
                fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 600,
                color: 'var(--text-primary)', margin: '0 0 10px',
              }}>{t}</h3>
              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.6,
                color: 'var(--text-secondary)', margin: 0,
              }}>{d}</p>
            </div>
          ))}
        </div>
      </Seccion>

      {/* Demo */}
      <Seccion tono="surface">
        <H2 ancho="14ch">No te lo cuento. Escúchalo.</H2>
        <P>
          Es el mismo agente que instalaríamos en tu negocio, hablando aquí mismo. Si lo quieres oír
          con el nombre de tu empresa, eso es lo que hacemos en la videollamada.
        </P>
        <div style={{ marginTop: 28 }} onClick={() => track('escucha-demo')}>
          <VoiceDemo />
        </div>
      </Seccion>

      {/* Comparativa */}
      <Seccion>
        <H2 ancho="18ch">Las tres opciones que tienes.</H2>
        <div style={{ marginTop: 34 }}>
          <Comparativa />
        </div>
      </Seccion>

      {/* Precio y garantía, sobre imagen */}
      <section style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border-subtle)' }}>
        <img
          src={imgSala}
          alt="Una sala de juntas en penumbra con documentos sobre la mesa"
          loading="lazy"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', opacity: 0.4,
          }}
        />
        <div aria-hidden style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(80deg, var(--bg-base) 10%, rgba(9,11,20,0.86) 55%, rgba(9,11,20,0.5) 100%)',
        }} />
        <div style={{ ...WRAP, position: 'relative', zIndex: 1, paddingTop: 'clamp(64px,9vh,112px)', paddingBottom: 'clamp(64px,9vh,112px)' }}>
          <H2 ancho="15ch">{PRECIO_ALTA} € de alta y {PRECIO_MES} € al mes.</H2>
          <P grande>
            El mismo precio para todos y lo lees aquí sin tener que pedirlo. Sin permanencia y sin
            presupuesto a medida.
          </P>
          <div style={{
            borderLeft: '3px solid var(--copper)', paddingLeft: 22, marginTop: 30, maxWidth: '52ch',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)', fontSize: 'clamp(20px,2.4vw,26px)', fontStyle: 'italic',
              fontWeight: 400, lineHeight: 1.45, color: 'var(--text-primary)', margin: '0 0 14px',
            }}>
              «Contestamos cada contacto en menos de 60 segundos, las 24 horas. Si uno solo se queda
              sin contestar, ese mes no lo pagas.»
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.65,
              color: 'var(--text-secondary)', margin: 0,
            }}>
              Lo cumple el sistema, no mi buena voluntad, y lo compruebas en tu panel. Lo que no te
              garantizo son ventas: tu precio y tu trato con el cliente no son cosa mía.
            </p>
          </div>
        </div>
      </section>

      {/* Objeciones */}
      <Seccion tono="surface">
        <H2 ancho="16ch">Lo que me preguntan antes de decir que sí.</H2>
        <div style={{ marginTop: 30 }}>
          <Objeciones />
        </div>
      </Seccion>

      {/* Agenda */}
      <Seccion id="agenda">
        <Eyebrow>Siguiente paso</Eyebrow>
        <H2 ancho="15ch">Quince minutos y lo ves funcionando.</H2>
        <div style={{ marginTop: 30 }}>
          <Agenda />
        </div>
        <div style={{
          marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--border-mid)', maxWidth: '58ch',
        }}>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65,
            color: 'var(--text-primary)', margin: 0,
          }}>
            <B>P.D.</B> Mientras lees esto puede estar sonando tu teléfono. Si no lo coges tú no lo
            coge nadie, y ese cliente no va a volver a llamar.
          </p>
        </div>
      </Seccion>
    </>
  )
}
