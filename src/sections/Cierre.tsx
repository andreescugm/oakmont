import { useState } from 'react'
import { Seccion, H2, Lead } from '../ui/ui'
import { CAL_URL, EMAIL_CONTACTO, WHATSAPP_NUMBER } from '../config'
import { track } from '../analytics'

const INTERESES = ['No lo sé aún, quiero la auditoría', 'Web nueva o mejorar la que tengo', 'Chat y WhatsApp', 'Agente que coja el teléfono']

export default function Cierre() {
  const [enviado, setEnviado] = useState<string | null>(null)
  const [error, setError] = useState('')

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nombre = String(f.get('nombre') || '').trim()
    const negocio = String(f.get('negocio') || '').trim()
    const movil = String(f.get('movil') || '').replace(/\s+/g, '')
    const interes = String(f.get('interes') || '')
    if (!nombre || !negocio) { setError('Dinos tu nombre y el de tu negocio.'); return }
    if (!/^(\+?34)?[6789]\d{8}$/.test(movil)) { setError('Revisa el móvil: tiene que ser un número español de 9 cifras.'); return }
    if (!f.get('consiento')) { setError('Necesitamos tu permiso para escribirte por WhatsApp.'); return }
    setError('')

    const texto = `Hola, soy ${nombre} de ${negocio}. Quiero la auditoría gratis. Me interesa: ${interes}.`
    const wa = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}` : ''
    if (wa) { window.open(wa, '_blank', 'noopener'); track('abre-whatsapp') }

    // Copia por correo, por si no se llega a enviar el WhatsApp.
    fetch(`https://formsubmit.co/ajax/${EMAIL_CONTACTO}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: `Auditoría: ${negocio}`, nombre, negocio, movil, interes, _template: 'table' }),
    }).catch(() => { /* el WhatsApp ya va abierto */ })

    setEnviado(wa)
  }

  return (
    <Seccion id="cierre">
      <div className="cierre">
        <div>
          <H2 ancho="14ch">Pide tu auditoría gratis.</H2>
          <Lead ancho="44ch">Cuatro datos y seguimos por WhatsApp. Te contestamos en el día laborable y fijamos la videollamada cuando te venga bien.</Lead>
          <ul className="peldano-lista" style={{ gridTemplateColumns: '1fr', marginTop: 24 }}>
            <li>Sin compromiso y sin llamadas de venta</li>
            <li>Sales con un plan aunque no nos contrates</li>
            <li>Hablas con quien lo construye</li>
          </ul>
        </div>

        <div className="cierre-caja">
          {enviado === null ? (
            <form onSubmit={enviar} noValidate>
              <div className="campo">
                <label htmlFor="c-nombre">Tu nombre</label>
                <input id="c-nombre" name="nombre" autoComplete="given-name" required />
              </div>
              <div className="campo">
                <label htmlFor="c-negocio">Tu negocio</label>
                <input id="c-negocio" name="negocio" autoComplete="organization" required />
              </div>
              <div className="campo">
                <label htmlFor="c-movil">Móvil con WhatsApp</label>
                <input id="c-movil" name="movil" type="tel" inputMode="tel" autoComplete="tel" placeholder="600 000 000" required />
              </div>
              <div className="campo">
                <label htmlFor="c-interes">Qué te interesa</label>
                <select id="c-interes" name="interes" defaultValue={INTERESES[0]}>
                  {INTERESES.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <label className="consiento">
                <input type="checkbox" name="consiento" required />
                <span>Acepto que Contesta me escriba por WhatsApp sobre esta auditoría. Puedo pedir que paren cuando quiera. <a href="#privacidad">Privacidad</a>.</span>
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-prim" style={{ width: '100%', marginTop: 6 }}>
                {WHATSAPP_NUMBER ? 'Seguir por WhatsApp' : 'Pedir mi auditoría'}
              </button>
            </form>
          ) : (
            <div role="status">
              <p className="ok-titulo">Recibido.</p>
              <p className="ok-texto">
                {enviado
                  ? 'Se ha abierto WhatsApp con tu mensaje listo. Solo tienes que enviarlo.'
                  : 'Te escribimos por WhatsApp en el día laborable.'}
              </p>
              {enviado && <a className="btn btn-prim" href={enviado} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>}
              <p className="ok-texto" style={{ marginTop: 18 }}>
                ¿Prefieres elegir tú el hueco ya? <a className="enlace" href={CAL_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('abre-agenda')}>Reserva la videollamada</a>.
              </p>
            </div>
          )}
        </div>
      </div>

      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65, color: 'var(--text-primary)',
        margin: '56px 0 0', paddingTop: 24, borderTop: '1px solid var(--border-mid)', maxWidth: '62ch',
      }}>
        <strong style={{ fontWeight: 600 }}>P.D.</strong> Mientras lees esto, alguien puede estar escribiendo a tu negocio o llamándote.
        Si nadie le contesta, no va a esperar. Va a llamar al siguiente.
      </p>
    </Seccion>
  )
}
