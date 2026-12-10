// ── Medición ───────────────────────────────────────────────────────────
// Seis eventos, no cincuenta. Y el origen guardado por lead, que es lo que
// de verdad contesta "¿qué canal me trae clientes?" cuando solo hay 50 leads.

import { UMAMI_SRC, UMAMI_WEBSITE_ID } from './config'

const ORIGEN_KEY = 'ct-origen'

export type Evento =
  | 'llega'          // carga la página
  | 'escucha-demo'   // pulsa la demo de voz
  | 've-precio'      // llega al bloque de precio
  | 'abre-agenda'    // llega al calendario
  | 'agenda-llamada' // reserva confirmada en Cal
  | 'abre-whatsapp'
  | 've-seccion'     // una sección entra en pantalla (retención)
  | 'termina-demo'   // un chat de demo llega al final
  | 'cta-tras-demo'  // botón justo después de las demos
  | 'abre-portfolio' // abre una web del portfolio
  | 'cta-barra'      // barra fija de móvil

export interface Origen {
  utm: Record<string, string>
  ref: string
  entrada: string
  visto: string
}

/** Guarda de dónde vino esta visita la primera vez que llega. */
export function capturarOrigen(): void {
  try {
    if (sessionStorage.getItem(ORIGEN_KEY)) return
    const p = new URLSearchParams(window.location.search)
    const utm: Record<string, string> = {}
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      const v = p.get(k)
      if (v) utm[k] = v
    }
    const origen: Origen = {
      utm,
      ref: document.referrer || 'directo',
      entrada: window.location.pathname + window.location.search,
      visto: new Date().toISOString(),
    }
    sessionStorage.setItem(ORIGEN_KEY, JSON.stringify(origen))
  } catch { /* navegación privada: seguimos sin origen */ }
}

export function leerOrigen(): Origen | null {
  try {
    const raw = sessionStorage.getItem(ORIGEN_KEY)
    return raw ? (JSON.parse(raw) as Origen) : null
  } catch { return null }
}

interface UmamiApi { track: (n: string, d?: Record<string, unknown>) => void }

export function track(evento: Evento, datos?: Record<string, unknown>): void {
  try {
    const u = (window as unknown as { umami?: UmamiApi }).umami
    if (u?.track) u.track(evento, datos)
  } catch { /* la analítica nunca rompe la página */ }
}

/** Carga Umami solo si está configurado. Sin cookies, sin banner. */
export function cargarUmami(): void {
  if (!UMAMI_SRC || !UMAMI_WEBSITE_ID) return
  try {
    if (document.querySelector('script[data-website-id]')) return
    const s = document.createElement('script')
    s.src = UMAMI_SRC
    s.defer = true
    s.setAttribute('data-website-id', UMAMI_WEBSITE_ID)
    document.head.appendChild(s)
  } catch { /* nada */ }
}
