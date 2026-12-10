// ── Configuración Contesta ─────────────────────────────────────────────
// Todo lo que cambia de un cliente a otro vive aquí. Esta misma estructura
// es la que se clona en cada instalación: no hay nada más que tocar.

// ── Captación ──────────────────────────────────────────────────────────

// Enlace público de Cal.com para la videollamada (ej:
// 'https://cal.com/andreescu/contesta'). Acepta la URL entera: el componente
// saca de ahí el origen y el enlace. Vacío = se muestra el aviso de respaldo.
export const CAL_URL = 'https://cal.com/contesta/agente'

// WhatsApp Business con prefijo, solo dígitos (ej: '34600111222').
// Vacío = el botón flotante no aparece.
export const WHATSAPP_NUMBER = ''

// Correo visible como alternativa a la agenda.
export const EMAIL_CONTACTO = 'ceo@andreescuoakmont.com'

// ── Medición ───────────────────────────────────────────────────────────
// Umami: analítica sin cookies, así que no hace falta banner de consentimiento.
export const UMAMI_SRC = ''          // ej: 'https://cloud.umami.is/script.js'
export const UMAMI_WEBSITE_ID = ''

// ── Precios ────────────────────────────────────────────────────────────
// PROPUESTA pendiente de validar. Todo el contenido de la oferta lee de aquí.
// Supuesto de coste en voz: ~0,15 €/min (plataforma + telefonía), 3 min por
// llamada. Compruébalo en tu panel de Vapi antes de publicar.
export const PRECIOS = {
  webEsencial: 590,
  webProfesional: 1190,
  webMedidaDesde: 1900,
  chatAlta: 290, chatRespuestaMes: 49, chatSeguimientoMes: 99,
  vozAlta: 390, voz100Mes: 149, voz300Mes: 299,
}

// Precios que aún leen componentes antiguos.
export const PRECIO_MES = PRECIOS.voz100Mes
export const PRECIO_ALTA = PRECIOS.vozAlta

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
