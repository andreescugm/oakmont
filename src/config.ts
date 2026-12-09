// ── Configuración Contesta ─────────────────────────────────────────────
// Todo lo que cambia de un cliente a otro vive aquí. Esta misma estructura
// es la que se clona en cada instalación: no hay nada más que tocar.

// ── Captación ──────────────────────────────────────────────────────────

// Webhook que recibe el lead y dispara la llamada del agente (Make, n8n o
// una función serverless). Mientras esté vacío, el lead se envía por correo
// y hay que llamar a mano — que es justo lo que promete no pasar.
export const LEAD_WEBHOOK_URL = ''

// Respaldo mientras no haya webhook.
export const LEAD_FALLBACK_EMAIL = 'ceo@andreescuoakmont.com'

// URL pública de Cal.com. Vacía = se oculta el bloque de reserva.
export const CAL_URL = ''

// WhatsApp Business con prefijo, solo dígitos (ej: '34600111222').
// Vacío = el botón flotante no aparece.
export const WHATSAPP_NUMBER = ''

// ── Medición ───────────────────────────────────────────────────────────
// Umami: analítica sin cookies, así que no hace falta banner de consentimiento.
export const UMAMI_SRC = ''          // ej: 'https://cloud.umami.is/script.js'
export const UMAMI_WEBSITE_ID = ''

// ── Precio ─────────────────────────────────────────────────────────────
export const PRECIO_MES = 390
export const PRECIO_ALTA = 490

// ── Agente de voz (Vapi) ───────────────────────────────────────────────
// Una clave pública de Vapi es visible en el navegador por diseño: acaba en
// el bundle hagas lo que hagas. Esconderla no protege nada. Lo que protege es
// restringir el dominio y poner un límite de gasto en el panel de Vapi.
// La variable de entorno solo sirve para poder rotarla sin tocar el código.
export const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY || '15ab95c0-3760-4129-824a-0f10efc3b251'
export const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID || '23fca808-715f-42df-8157-500a231bb656'
export const VAPI_DEMO_URL = `https://vapi.ai?demo=true&shareKey=${VAPI_PUBLIC_KEY}&assistantId=${VAPI_ASSISTANT_ID}`

// ── Legado (demos antiguas, aún en el repo) ────────────────────────────
export const DEMO_WEB_URL = 'https://oakridge-tartan-rebuild.vercel.app'
