import { useEffect, useState } from 'react'
import { CAL_URL, EMAIL_CONTACTO, WHATSAPP_NUMBER } from '../config'
import { track } from '../analytics'

/* Dos pasos, no un calendario desnudo: botón, y al pulsarlo unas pocas horas
   concretas. Cada hora abre Cal.com en ventana, ya puesta en ese día. */

interface CalApi { (...args: unknown[]): void; loaded?: boolean; ns?: Record<string, unknown>; q?: unknown[] }
interface VentanaCal extends Window { Cal?: CalApi }

function partes(url: string): { origen: string; enlace: string } | null {
  try {
    const u = new URL(url)
    const enlace = u.pathname.replace(/^\/+|\/+$/g, '')
    return enlace ? { origen: u.origin, enlace } : null
  } catch { return null }
}

function prepararCal(): CalApi {
  const w = window as VentanaCal
  if (w.Cal) return w.Cal
  const cal = function (...args: unknown[]) {
    const c = w.Cal as CalApi
    if (!c.loaded) {
      c.ns = {}
      c.q = c.q || []
      const s = document.createElement('script')
      s.src = 'https://app.cal.com/embed/embed.js'
      document.head.appendChild(s)
      c.loaded = true
    }
    c.q!.push(args)
  } as CalApi
  cal.q = []
  w.Cal = cal
  return cal
}

const HORAS = ['09:30', '13:00', '19:30']

/** Los dos próximos martes y miércoles, a partir de mañana. */
function proximosDias(): Date[] {
  const hoy = new Date()
  const salida: Date[] = []
  for (let i = 1; i <= 14 && salida.length < 2; i++) {
    const d = new Date(hoy)
    d.setDate(hoy.getDate() + i)
    if (d.getDay() === 2 || d.getDay() === 3) salida.push(d)
  }
  return salida
}

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function Agenda() {
  const [abierto, setAbierto] = useState(false)
  const cfg = CAL_URL ? partes(CAL_URL) : null
  const dias = proximosDias()

  useEffect(() => {
    if (!abierto || !cfg) return
    const Cal = prepararCal()
    Cal('init', { origin: cfg.origen })
    Cal('ui', { hideEventTypeDetails: false, layout: 'month_view' })
  }, [abierto, cfg])

  if (!cfg) {
    return (
      <div style={{
        background: 'var(--bg-raised)', border: '1px dashed var(--border-mid)', padding: '26px 24px',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.6,
          color: 'var(--text-primary)', margin: '0 0 14px',
        }}>
          La agenda todavía no está conectada. Escríbeme y te doy hora yo mismo:
        </p>
        <a href={`mailto:${EMAIL_CONTACTO}`} style={{
          fontFamily: 'var(--font-sans)', fontSize: 16, color: 'var(--copper-soft)',
          borderBottom: '1px solid var(--copper-dim)',
        }}>{EMAIL_CONTACTO}</a>
      </div>
    )
  }

  if (!abierto) {
    return (
      <div>
        <button
          onClick={() => { setAbierto(true); track('abre-agenda') }}
          className="cta-primaria"
          style={{
            fontFamily: 'var(--font-caps)', fontSize: 13, fontWeight: 600, letterSpacing: 2.4,
            textTransform: 'uppercase', background: 'var(--copper)', color: '#fff',
            border: 'none', padding: '20px 36px', cursor: 'pointer',
          }}
        >
          Agenda una auditoría
        </button>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.6,
          color: 'var(--text-secondary)', margin: '14px 0 0', maxWidth: '44ch',
        }}>
          Quince minutos por videollamada. Te enseño el agente contestando con el nombre de tu empresa.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6,
        color: 'var(--text-primary)', margin: '0 0 20px', maxWidth: '48ch',
      }}>
        Elige una hora y te llega la confirmación al momento. Antes de la llamada te escribo por
        WhatsApp.
      </p>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 16,
      }}>
        {dias.map(d => (
          <div key={iso(d)} style={{
            border: '1px solid var(--border-soft)', background: 'var(--bg-raised)', padding: '20px 20px 14px',
          }}>
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600,
              color: 'var(--text-primary)', margin: '0 0 14px',
            }}>
              {(() => {
                const t = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
                return t.charAt(0).toUpperCase() + t.slice(1)
              })()}
            </p>
            {HORAS.map(h => (
              <button
                key={h}
                data-cal-link={cfg.enlace}
                data-cal-config={JSON.stringify({ date: iso(d), month: iso(d).slice(0, 7) })}
                onClick={() => track('agenda-llamada', { dia: iso(d), hora: h })}
                className="hueco"
                style={{
                  display: 'block', width: '100%', marginBottom: 8, cursor: 'pointer',
                  fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 500,
                  fontVariantNumeric: 'tabular-nums',
                  background: 'transparent', color: 'var(--text-primary)',
                  border: '1px solid var(--border-mid)', padding: '13px 16px',
                  transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                }}
              >
                {h}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 22,
        borderTop: '1px solid var(--border-subtle)', paddingTop: 18,
      }}>
        <button
          data-cal-link={cfg.enlace}
          onClick={() => track('abre-agenda')}
          style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: 'var(--font-sans)', fontSize: 15.5, color: 'var(--copper-soft)',
            borderBottom: '1px solid var(--copper-dim)',
          }}
        >
          Ver otros días
        </button>
        {WHATSAPP_NUMBER && (
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
            onClick={() => track('abre-whatsapp')}
            style={{
              fontFamily: 'var(--font-sans)', fontSize: 15.5, color: 'var(--text-secondary)',
              borderBottom: '1px solid var(--border-mid)',
            }}>
            Prefiero escribirte por WhatsApp
          </a>
        )}
      </div>
    </div>
  )
}
