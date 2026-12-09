import type { CSSProperties, ReactNode } from 'react'
import Agenda from './Agenda'
import VoiceDemo from './demos/VoiceDemo'
import { WHATSAPP_NUMBER, PRECIO_MES, PRECIO_ALTA } from '../config'
import { track } from '../analytics'

/* ── piezas compartidas ──────────────────────────────────────────────────
   Cuerpo de texto en sans a 18px y peso 400 sobre color primario: esto se
   lee en un móvil, al sol y con 55 años. El serif se queda para titulares
   y citas, que es para lo que sirve.                                      */

const WRAP: CSSProperties = { maxWidth: 880, margin: '0 auto', padding: '0 clamp(22px,5vw,48px)' }

function Seccion({ id, children, alt = false }: { id?: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} style={{
      background: alt ? 'var(--bg-surface)' : 'var(--bg-base)',
      borderTop: '1px solid var(--border-subtle)',
      padding: 'clamp(60px,8vh,96px) 0',
    }}>
      <div style={WRAP}>{children}</div>
    </section>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2.4,
      textTransform: 'uppercase', color: 'var(--copper)',
      display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 18,
    }}>
      <span style={{ width: 24, height: 2, background: 'var(--copper)', flexShrink: 0 }} />
      {children}
    </span>
  )
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 'clamp(27px,4.8vw,44px)', fontWeight: 400,
      lineHeight: 1.12, letterSpacing: '-0.02em', color: 'var(--text-primary)',
      margin: '0 0 20px', maxWidth: '20ch',
    }}>{children}</h2>
  )
}

function P({ children, fuerte = false }: { children: ReactNode; fuerte?: boolean }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)',
      fontSize: fuerte ? 'clamp(18px,2.1vw,21px)' : 'clamp(16.5px,1.8vw,18px)',
      fontWeight: 400, lineHeight: 1.65,
      color: 'var(--text-primary)', margin: '0 0 16px', maxWidth: '56ch',
    }}>{children}</p>
  )
}

function Nota({ children }: { children: ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 400, lineHeight: 1.6,
      color: 'var(--text-secondary)', margin: '0 0 16px', maxWidth: '56ch',
    }}>{children}</p>
  )
}

const B = ({ children }: { children: ReactNode }) => (
  <strong style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{children}</strong>
)

/* ── página ──────────────────────────────────────────────────────────── */

const irAAgenda = (e: React.MouseEvent) => {
  e.preventDefault()
  document.getElementById('agenda')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Landing() {
  const precio = `${PRECIO_ALTA} € de alta + ${PRECIO_MES} €/mes`

  return (
    <>
      {/* 01 · Promesa y captura */}
      <section id="llamada" style={{
        background: 'var(--bg-base)', padding: 'clamp(100px,13vh,142px) 0 clamp(52px,7vh,78px)',
      }}>
        <div style={WRAP}>
          <Eyebrow>Contesta · Agente de llamadas 24/7</Eyebrow>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(33px,6.2vw,66px)', fontWeight: 400,
            lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text-primary)',
            margin: '0 0 22px', maxWidth: '15ch',
          }}>
            Tu competencia no te gana por ser mejor.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--copper)' }}>Te gana por coger el teléfono.</em>
          </h1>

          <P fuerte>
            Contestamos cada llamada y cada mensaje de tu negocio en menos de 60 segundos.
            A cualquier hora. Con el nombre de tu empresa. Y te dejamos la cita agendada.
          </P>

          <div style={{ margin: '30px 0 16px' }}>
            <a href="#agenda" onClick={irAAgenda} style={{
              display: 'inline-block',
              fontFamily: 'var(--font-caps)', fontSize: 12, fontWeight: 600, letterSpacing: 2.4,
              textTransform: 'uppercase', background: 'var(--copper)', color: '#fff',
              padding: '19px 32px',
            }}>
              Elegir día y hora →
            </a>
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.6,
              color: 'var(--text-secondary)', margin: '14px 0 0', maxWidth: '46ch',
            }}>
              15 minutos por videollamada. Te enseño el agente funcionando con el nombre
              de tu empresa. Sin presentación y sin compromiso.
            </p>
          </div>

          <p
            onMouseEnter={() => track('ve-precio')}
            style={{
              fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2,
              textTransform: 'uppercase', color: 'var(--text-primary)', margin: 0,
            }}
          >
            {precio} · Sin permanencia · Instalado en 72 h
          </p>
        </div>
      </section>

      {/* 02 · Agitación */}
      <Seccion alt>
        <Eyebrow>Lo que te pasó este mes y no sabes</Eyebrow>
        <H2>Son las 20:14 de un martes y tu teléfono suena cinco veces.</H2>

        <P>
          Alguien que necesita exactamente lo que tú haces acaba de marcar tu número.
          Tú estás en una obra, cenando, o con otro cliente delante.
        </P>
        <P>
          Cuelga. Marca el siguiente de la lista. <B>Ese no era mejor que tú. Solo estaba libre.</B>
        </P>
        <P>
          Y aquí está lo que de verdad jode: tú no te enteras nunca. No llega ninguna factura
          que ponga «este mes has perdido cuatro clientes por no coger el teléfono».
          Solo notas que el mes ha ido flojo y no sabes muy bien por qué.
        </P>
        <P>
          Ese cliente ya te había costado dinero. Lo pagaste en anuncios, en el portal de
          presupuestos, o en quince años haciendo las cosas bien para que alguien te
          recomendara. <B>Pagaste por que te llamara. Y no estabas.</B>
        </P>
      </Seccion>

      {/* 03 · Call-out directo */}
      <Seccion>
        <Eyebrow>Hablo contigo</Eyebrow>
        <H2>Esto es para ti si te suena algo de esto.</H2>
        <ul style={{ listStyle: 'none', margin: '22px 0 20px', padding: 0, maxWidth: '54ch' }}>
          {[
            'Llevas tú la empresa y coges tú el teléfono.',
            'Te llaman justo a las horas en las que te es imposible atender.',
            'Has pagado por contactos y la mitad ya no te coge cuando devuelves la llamada.',
            'Sabes que pierdes clientes, pero no sabrías decir cuántos.',
          ].map(t => (
            <li key={t} style={{
              display: 'grid', gridTemplateColumns: '22px 1fr', gap: 12,
              borderTop: '1px solid var(--border-subtle)', padding: '14px 0',
              fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)',
              lineHeight: 1.55, color: 'var(--text-primary)',
            }}>
              <span style={{ color: 'var(--copper)', fontWeight: 700 }}>✓</span>
              <span style={{ minWidth: 0 }}>{t}</span>
            </li>
          ))}
        </ul>
        <P fuerte>Si has dicho que sí a dos de las cuatro, sigue leyendo. Si no, cierra y no pierdas el rato.</P>
      </Seccion>

      {/* 04 · Demo */}
      <Seccion alt>
        <Eyebrow>Pruébalo tú ahora</Eyebrow>
        <H2>No te lo cuento. Escúchalo.</H2>
        <P>
          Este es el mismo agente que instalaríamos en tu negocio, hablando aquí mismo.
          Si lo quieres oír con el nombre de tu empresa, deja tu móvil y te llama él.
        </P>
        <div style={{ marginTop: 26 }} onClick={() => track('escucha-demo')}><VoiceDemo /></div>
      </Seccion>

      {/* 05 · Alcance */}
      <Seccion>
        <Eyebrow>Qué entra y qué no</Eyebrow>
        <H2>Una cosa sola. No un catálogo.</H2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(255px,1fr))', gap: 16, marginTop: 24,
        }}>
          {([
            ['Incluido', 'var(--text-primary)', [
              'Un número que contesta por voz 24/7, con el nombre de tu empresa',
              'WhatsApp y formularios contestados en menos de 60 segundos',
              'La cita cualificada y metida en tu calendario',
              'El resumen de cada conversación en tu móvil',
              'Seguimiento automático a quien no te contesta',
              'Panel mensual: cuántos entraron, cuántos se contestaron, cuántas citas',
              'Funcionando en 72 horas',
            ]],
            ['Fuera', 'var(--copper)', [
              'Páginas web',
              'SEO, anuncios, redes sociales, branding',
              'Llamar en frío por ti',
              'Integraciones a medida con tu programa de gestión',
              'Presupuestar tus trabajos',
              'Nada «personalizado»: esto es una configuración, no un proyecto',
            ]],
          ] as const).map(([titulo, color, items]) => (
            <div key={titulo} style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', padding: '22px 24px',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2.2,
                textTransform: 'uppercase', color, margin: '0 0 15px',
              }}>{titulo}</h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {items.map(t => (
                  <li key={t} style={{
                    fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 400, lineHeight: 1.55,
                    color: titulo === 'Fuera' ? 'var(--text-secondary)' : 'var(--text-primary)',
                    marginBottom: 11, paddingLeft: 16, position: 'relative',
                  }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--copper)' }}>·</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Seccion>

      {/* 06 · Precio, el porqué, y la garantía */}
      <Seccion alt>
        <Eyebrow>Precio</Eyebrow>
        <H2>{precio}</H2>
        <P fuerte>Sin permanencia. Sin presupuesto a medida. El mismo precio para todos, y lo lees aquí sin tener que pedirlo.</P>
        <P>
          <B>¿Por qué 390 y no 1.500 como una agencia?</B> Porque no te hago la web, ni el SEO,
          ni las redes, ni te mando un informe. Hago una cosa sola. Por eso puedo hacerla
          barata y hacerla bien.
        </P>

        <div style={{ borderLeft: '3px solid var(--copper)', paddingLeft: 20, margin: '28px 0 0', maxWidth: '52ch' }}>
          <p style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(19px,2.3vw,24px)', fontStyle: 'italic',
            fontWeight: 400, lineHeight: 1.45, color: 'var(--text-primary)', margin: '0 0 12px',
          }}>
            «Contestamos cada contacto en menos de 60 segundos, las 24 horas.
            Si uno solo se queda sin contestar, ese mes no lo pagas.»
          </p>
          <Nota>
            Lo cumple el sistema, no mi buena voluntad, y lo compruebas tú en el panel.
            Lo que no te garantizo son ventas: tu precio y tu trato con el cliente no son cosa mía.
          </Nota>
        </div>
      </Seccion>

      {/* 07 · Agenda */}
      <Seccion id="agenda">
        <Eyebrow>Agenda</Eyebrow>
        <H2>Elige tú el día y la hora.</H2>
        <P>
          Quince minutos por videollamada, conmigo. Te enseño el agente funcionando con el
          nombre de tu empresa, en directo, y tú decides.
        </P>
        <P>
          <B>Si veo que no te encaja, te lo digo yo</B> y nos ahorramos el tiempo los dos.
          No tengo comercial ni te va a llamar nadie a insistir.
        </P>
        <Nota>Antes de la llamada te escribo por WhatsApp para confirmar que sigue en pie.</Nota>

        <div style={{ marginTop: 26 }}>
          <Agenda />
        </div>

        {WHATSAPP_NUMBER && (
          <div style={{ marginTop: 24, borderTop: '1px solid var(--border-subtle)', paddingTop: 20 }}>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
              onClick={() => track('abre-whatsapp')}
              style={{
                fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2,
                textTransform: 'uppercase', color: 'var(--text-primary)',
                borderBottom: '2px solid var(--copper)', paddingBottom: 3,
              }}>
              ¿Prefieres escribirme antes? WhatsApp →
            </a>
          </div>
        )}

        <div style={{
          marginTop: 38, paddingTop: 22, borderTop: '1px solid var(--border-mid)', maxWidth: '56ch',
        }}>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', fontWeight: 400,
            lineHeight: 1.65, color: 'var(--text-primary)', margin: 0,
          }}>
            <B>P.D.</B> — Mientras lees esto, puede estar sonando tu teléfono. Si no lo coges tú,
            no lo coge nadie, y ese cliente no va a volver a llamar. Eso es exactamente lo que
            vengo a arreglar, y cuesta {PRECIO_MES} € al mes.
          </p>
        </div>
      </Seccion>
    </>
  )
}
