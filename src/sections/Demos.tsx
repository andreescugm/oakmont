import { useState, lazy, Suspense } from 'react'
import ChatDemo from '../chat/ChatDemo'
import AvisoDueno from '../chat/AvisoDueno'
import { RESTAURANTE, CONCESIONARIO } from '../chat/escenarios'
import type { Escenario, Notificacion } from '../chat/tipos'
import { Seccion, H2, Lead, Nota } from '../ui/ui'
import { track } from '../analytics'
import imgCendra from '../assets/portfolio/cendra.jpg'
import imgVolea from '../assets/portfolio/volea.jpg'
import imgOakridge from '../assets/portfolio/oakridge.jpg'

const VoiceDemo = lazy(() => import('../components/demos/VoiceDemo'))

type Tab = 'webs' | 'restaurante' | 'concesionario' | 'voz'

const PESTANAS: { id: Tab; label: string }[] = [
  { id: 'webs', label: 'Webs' },
  { id: 'restaurante', label: 'Chat de restaurante' },
  { id: 'concesionario', label: 'Chat de concesionario' },
  { id: 'voz', label: 'Agente de voz' },
]

const WEBS = [
  { img: imgCendra, nombre: 'Cendra', sector: 'Restaurante de alta cocina', url: '/demo/cendra/' },
  { img: imgVolea, nombre: 'Volea', sector: 'Tienda online de pádel', url: 'https://volea-padel.netlify.app/' },
  { img: imgOakridge, nombre: 'Oakridge & Tartan', sector: 'Marca de moda', url: 'https://oakridge-tartan-rebuild.vercel.app/' },
]

function DemoChat({ escenario, explica }: { escenario: Escenario; explica: string }) {
  const [aviso, setAviso] = useState<Notificacion | null>(null)
  return (
    <div className="demo-chat">
      <div style={{ display: 'flex', justifyContent: 'center', minWidth: 0 }}>
        <ChatDemo
          key={escenario.id}
          escenario={escenario}
          alto={580}
          onPaso={() => setAviso(null)}
          onFin={d => { setAviso(escenario.notificacion(d)); track('agenda-llamada', { demo: escenario.id }) }}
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
        <Nota>{escenario.negocio} es un negocio ficticio creado para esta demo. Pruébalo como si fueras un cliente: puedes pulsar las opciones o escribir.</Nota>
      </div>
    </div>
  )
}

export default function Demos() {
  const [tab, setTab] = useState<Tab>('restaurante')

  return (
    <Seccion id="demos">
      <H2 ancho="18ch">No te lo contamos. Pruébalo.</H2>
      <Lead>Todo lo que vendemos funciona en esta página. Elige una demo y úsala como lo haría uno de tus clientes.</Lead>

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
          {tab === 'webs' && (
            <>
              <div className="port-grid">
                {WEBS.map(w => (
                  <a key={w.nombre} href={w.url} target="_blank" rel="noopener noreferrer" className="port">
                    <img src={w.img} alt={`Portada de la web de ${w.nombre}`} loading="lazy" width={1200} height={750} />
                    <span className="port-pie">
                      <strong>{w.nombre}</strong>
                      <small>{w.sector}</small>
                    </span>
                  </a>
                ))}
                <div className="port port-hueco">
                  <span className="port-pie">
                    <strong>Tu web puede ir aquí</strong>
                    <small>Estamos terminando nuevos proyectos</small>
                  </span>
                </div>
              </div>
              <Nota>Proyectos de concepto diseñados y construidos por nosotros para enseñar lo que hacemos. Pulsa cualquiera y navégalo.</Nota>
            </>
          )}

          {tab === 'restaurante' && (
            <DemoChat escenario={RESTAURANTE}
              explica="Cuando el cliente confirma la reserva, el dueño recibe al momento un WhatsApp con todo apuntado. Nadie ha tenido que coger el teléfono." />
          )}

          {tab === 'concesionario' && (
            <DemoChat escenario={CONCESIONARIO}
              explica="El chat no se limita a responder: detecta qué coche le interesa, qué le preocupa y cuándo quiere venir, y pone en marcha el seguimiento sin que nadie lo haga a mano." />
          )}

          {tab === 'voz' && (
            <div>
              <Suspense fallback={<div className="phone voz-phone" style={{ minHeight: 460 }} aria-busy="true" />}>
                <VoiceDemo />
              </Suspense>
              <Nota>Hablas con una inteligencia artificial, y el agente lo dice al empezar la llamada. En tu negocio contesta con tu nombre, tus horarios y tus precios, y te manda un resumen de cada llamada por WhatsApp.</Nota>
            </div>
          )}
        </div>
      </div>
    </Seccion>
  )
}
