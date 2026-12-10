import { useState, useEffect, lazy, Suspense } from 'react'
import ChatDemo from '../chat/ChatDemo'
import AvisoDueno from '../chat/AvisoDueno'
import { RESTAURANTE, CONCESIONARIO } from '../chat/escenarios'
import type { Escenario, Notificacion } from '../chat/tipos'
import { Seccion, H2, Lead, Nota, irA } from '../ui/ui'
import { track } from '../analytics'

const VoiceDemo = lazy(() => import('../components/demos/VoiceDemo'))

type Tab = 'concesionario' | 'restaurante' | 'voz'

const PESTANAS: { id: Tab; label: string }[] = [
  { id: 'concesionario', label: 'Chat de concesionario' },
  { id: 'restaurante', label: 'Chat de restaurante' },
  { id: 'voz', label: 'Agente de voz' },
]

function DemoChat({ escenario, explica }: { escenario: Escenario; explica: string }) {
  const [aviso, setAviso] = useState<Notificacion | null>(null)
  return (
    <div className="demo-chat">
      <div style={{ display: 'flex', justifyContent: 'center', minWidth: 0 }}>
        <ChatDemo
          key={escenario.id}
          escenario={escenario}
          alto={560}
          onPaso={() => setAviso(null)}
          onFin={d => { setAviso(escenario.notificacion(d)); track('termina-demo', { demo: escenario.id }) }}
        />
      </div>
      <div style={{ minWidth: 0 }}>
        <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 10px' }}>
          Lo que le llega al dueño
        </h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 20px', maxWidth: '46ch' }}>
          {explica}
        </p>
        <AvisoDueno aviso={aviso} />
        <Nota>{escenario.negocio} es un negocio inventado para esta demo. Pulsa las opciones o escribe como lo haría un cliente.</Nota>
      </div>
    </div>
  )
}

export default function Demos() {
  const [tab, setTab] = useState<Tab>('concesionario')

  useEffect(() => {
    const ir = (e: Event) => {
      const t = (e as CustomEvent<string>).detail
      if (t === 'concesionario' || t === 'restaurante' || t === 'voz') setTab(t)
    }
    window.addEventListener('demo-tab', ir)
    return () => window.removeEventListener('demo-tab', ir)
  }, [])

  return (
    <Seccion id="demos">
      <H2 ancho="18ch">No te lo contamos. Pruébalo.</H2>
      <Lead>Ponte en el lugar de tu cliente. Pregunta lo que preguntaría él y mira qué le llega al dueño cuando termina.</Lead>

      <div style={{ marginTop: 36 }}>
        <div className="tabs" role="tablist" aria-label="Demos">
          {PESTANAS.map(p => (
            <button key={p.id} role="tab" id={`tab-${p.id}`} aria-selected={tab === p.id} aria-controls={`panel-${p.id}`}
              className="tab" onClick={() => { setTab(p.id); track('escucha-demo', { tab: p.id }) }}>
              {p.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'concesionario' && (
            <DemoChat escenario={CONCESIONARIO}
              explica="El chat no se limita a responder. Detecta qué coche quiere, qué le preocupa y cuándo puede venir, y deja el seguimiento en marcha sin que nadie lo haga a mano." />
          )}
          {tab === 'restaurante' && (
            <DemoChat escenario={RESTAURANTE}
              explica="Cuando el cliente confirma la reserva, el dueño recibe al momento un WhatsApp con todo apuntado. Nadie ha tenido que coger el teléfono." />
          )}
          {tab === 'voz' && (
            <div>
              <Suspense fallback={<div className="phone voz-phone" style={{ minHeight: 460 }} aria-busy="true" />}>
                <VoiceDemo />
              </Suspense>
              <Nota>En tu negocio contesta con tu nombre, tus horarios y tus precios, y te manda un resumen de cada llamada por WhatsApp.</Nota>
            </div>
          )}
        </div>
      </div>

      <div className="tras-demo">
        <div>
          <p className="tras-demo-t">¿Te lo imaginas con el nombre de tu negocio?</p>
          <p className="tras-demo-d">En la auditoría te lo enseñamos configurado con tus servicios, tus horarios y tus precios.</p>
        </div>
        <a href="#cierre" onClick={e => { track('cta-tras-demo'); irA('cierre')(e) }} className="btn btn-prim">Pide tu auditoría gratis</a>
      </div>
    </Seccion>
  )
}
