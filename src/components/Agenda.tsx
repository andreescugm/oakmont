import { useEffect, useRef } from 'react'
import { CAL_URL, EMAIL_CONTACTO, WHATSAPP_NUMBER } from '../config'
import { track } from '../analytics'

/* Calendario de Cal.com embebido. Acepta la URL completa en config y de ahí
   saca el origen y el enlace, así que vale igual para cal.com o autoalojado. */

interface CalApi { (...args: unknown[]): void; loaded?: boolean; ns?: Record<string, unknown>; q?: unknown[] }
interface VentanaCal extends Window { Cal?: CalApi }

function partes(url: string): { origen: string; enlace: string } | null {
  try {
    const u = new URL(url)
    const enlace = u.pathname.replace(/^\/+|\/+$/g, '')
    return enlace ? { origen: u.origin, enlace } : null
  } catch { return null }
}

/** Reproduce el cargador oficial de Cal: encola las llamadas hasta que carga. */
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

export default function Agenda() {
  const caja = useRef<HTMLDivElement>(null)
  const cfg = CAL_URL ? partes(CAL_URL) : null

  useEffect(() => {
    if (!cfg || !caja.current) return
    const Cal = prepararCal()
    Cal('init', { origin: cfg.origen })
    Cal('inline', {
      elementOrSelector: '#cal-contesta',
      calLink: cfg.enlace,
      layout: 'month_view',
    })
    Cal('on', {
      action: 'bookingSuccessful',
      callback: () => track('agenda-llamada'),
    })
  }, [cfg])

  useEffect(() => { track('abre-agenda') }, [])

  if (!cfg) {
    return (
      <div style={{
        background: 'var(--bg-surface)', border: '1px dashed var(--border-mid)',
        padding: '26px 24px',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.6,
          color: 'var(--text-primary)', margin: '0 0 14px',
        }}>
          El calendario todavía no está conectado. Mientras tanto, escríbeme y te doy hora yo mismo:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {WHATSAPP_NUMBER && (
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
              onClick={() => track('abre-whatsapp')}
              style={{
                fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2,
                textTransform: 'uppercase', background: 'var(--copper)', color: '#fff', padding: '13px 20px',
              }}>WhatsApp →</a>
          )}
          <a href={`mailto:${EMAIL_CONTACTO}`} style={{
            fontFamily: 'var(--font-caps)', fontSize: 10, fontWeight: 600, letterSpacing: 2,
            textTransform: 'uppercase', color: 'var(--text-primary)',
            borderBottom: '2px solid var(--copper)', paddingBottom: 3, alignSelf: 'center',
          }}>{EMAIL_CONTACTO}</a>
        </div>
      </div>
    )
  }

  return (
    <div
      id="cal-contesta"
      ref={caja}
      style={{ width: '100%', minHeight: 620, overflow: 'auto', background: 'var(--bg-surface)' }}
    />
  )
}
