import { useState } from 'react'
import { Seccion, H2, Lead, Revela, irA } from '../ui/ui'

const PASOS = [
  {
    id: 'atraer', corto: 'Atraer', titulo: 'Una web que convence en cinco segundos.',
    resuelve: 'El cliente del martes a las 22:10.',
    incluye: ['Diseño a la altura de tu negocio', 'Textos que hacen pedir presupuesto', 'Rápida y perfecta en el móvil', 'Ficha de Google y SEO básico'],
    demo: 'Ver webs que hemos hecho', ancla: 'portfolio', tab: '',
  },
  {
    id: 'responder', corto: 'Responder', titulo: 'Cada mensaje, contestado en menos de un minuto.',
    resuelve: 'El presupuesto del jueves a las 23:40.',
    incluye: ['Chat entrenado con tus preguntas', 'WhatsApp al cliente al momento', 'Seguimiento automático 14 días', 'Aviso cuando hay un cliente caliente'],
    demo: 'Probar el chat ahora', ancla: 'demos', tab: 'concesionario',
  },
  {
    id: 'atender', corto: 'Atender', titulo: 'Cada llamada, cogida aunque estés ocupado.',
    resuelve: 'La llamada del viernes a las 12:15.',
    incluye: ['Contesta con el nombre de tu negocio', 'Agenda citas en tu calendario', 'Te pasa lo que necesita una persona', 'Resumen de cada llamada por WhatsApp'],
    demo: 'Llamar al agente ahora', ancla: 'demos', tab: 'voz',
  },
]

export default function Escalera() {
  const [i, setI] = useState(0)
  const p = PASOS[i]
  return (
    <Seccion id="servicios" tono="surface">
      <Revela>
        <H2 ancho="22ch">El Sistema 60 segundos: ningún cliente se queda sin respuesta.</H2>
        <Lead>Tres piezas que trabajan juntas. Empiezas por la que más te duele y sumas las otras cuando quieras.</Lead>
      </Revela>

      <div className="seg" role="tablist" aria-label="Las tres piezas del sistema" style={{ marginTop: 30 }}>
        {PASOS.map((x, k) => (
          <button key={x.id} role="tab" id={`paso-${x.id}`} aria-selected={k === i} aria-controls="paso-panel" onClick={() => setI(k)}>
            <span className="n">{k + 1}</span>{x.corto}
          </button>
        ))}
      </div>

      <div className="paso-panel" id="paso-panel" role="tabpanel" aria-labelledby={`paso-${p.id}`} key={p.id}>
        <div>
          <h3>{p.titulo}</h3>
          <p className="resuelve"><strong>Resuelve:</strong> {p.resuelve}</p>
          <a href={`#${p.ancla}`} className="btn btn-sec" style={{ marginTop: 18 }}
            onClick={e => { if (p.tab) window.dispatchEvent(new CustomEvent('demo-tab', { detail: p.tab })); irA(p.ancla)(e) }}>
            {p.demo}
          </a>
        </div>
        <ul className="peldano-lista" style={{ gridTemplateColumns: '1fr', alignContent: 'start' }}>
          {p.incluye.map(x => <li key={x}>{x}</li>)}
        </ul>
      </div>
      {i < 2 && (
        <button type="button" className="enlace siguiente-paso" onClick={() => setI(i + 1)}>
          Siguiente: {PASOS[i + 1].corto.toLowerCase()}
        </button>
      )}
    </Seccion>
  )
}
