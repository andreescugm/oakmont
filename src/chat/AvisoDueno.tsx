import { m, AnimatePresence } from 'framer-motion'
import type { Notificacion } from './tipos'

/* Lo que le llega al dueño cuando el chat termina. Pinta los datos que el
   visitante ha metido de verdad en la demo, no un texto fijo. */
export default function AvisoDueno({ aviso }: { aviso: Notificacion | null }) {
  return (
    <div className="aviso-hueco" aria-live="polite">
      <AnimatePresence mode="wait">
        {aviso ? (
          <m.div
            key={aviso.titulo + aviso.lineas.join()}
            className="aviso"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          >
            <p className="aviso-cab">WhatsApp · ahora</p>
            <p className="aviso-tit">{aviso.titulo}</p>
            {aviso.lineas.map(l => <p key={l} className="aviso-lin">{l}</p>)}
            <ul className="aviso-auto">
              {aviso.automatico.map(a => <li key={a}><span aria-hidden>✓</span>{a}</li>)}
            </ul>
          </m.div>
        ) : (
          <m.div key="espera" className="aviso-vacio" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p>Termina la conversación y aquí verás el aviso que le llega al dueño por WhatsApp, con los datos que hayas puesto.</p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
