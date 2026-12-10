import { useState, useRef, useEffect } from 'react'
import * as VapiModule from '@vapi-ai/web'
import { VAPI_PUBLIC_KEY, VAPI_ASSISTANT_ID, VAPI_DEMO_URL } from '../../config'
import { track } from '../../analytics'

type VapiClient = InstanceType<typeof import('@vapi-ai/web').default>
type VapiCtor = new (publicKey: string) => VapiClient
const Vapi = ((VapiModule.default as unknown as { default?: VapiCtor }).default ?? VapiModule.default) as VapiCtor

// Lo primero que oye quien llama: quién es, que es una IA y que se graba (AI Act art. 50).
const SALUDO = 'Hola, has llamado a la demo de Contesta. Soy Aria, un agente de inteligencia artificial, y esta llamada se graba para mejorar el servicio. ¿En qué te puedo ayudar?'

const PRUEBA = ['Pide una cita para el jueves', 'Pregunta cuánto cuesta', 'Pregunta si tenéis hueco esta semana', 'Pide que te llame el encargado']

type Estado = 'idle' | 'connecting' | 'live'

export default function VoiceDemo() {
  const [estado, setEstado] = useState<Estado>('idle')
  const [volumen, setVolumen] = useState(0)
  const [segundos, setSegundos] = useState(0)
  const [fallo, setFallo] = useState(false)
  const vapiRef = useRef<VapiClient | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current)
    vapiRef.current?.stop()
  }, [])

  const getVapi = () => {
    if (!vapiRef.current) {
      const v = new Vapi(VAPI_PUBLIC_KEY)
      v.on('call-start', () => {
        setEstado('live'); setSegundos(0)
        timer.current = setInterval(() => setSegundos(s => s + 1), 1000)
      })
      v.on('call-end', () => { setEstado('idle'); setVolumen(0); if (timer.current) clearInterval(timer.current) })
      v.on('error', (err: unknown) => {
        console.error('[Vapi]', err)
        setEstado('idle'); setFallo(true)
        if (timer.current) clearInterval(timer.current)
      })
      v.on('volume-level', (l: number) => setVolumen(l))
      vapiRef.current = v
    }
    return vapiRef.current
  }

  const pulsar = async () => {
    const v = getVapi()
    if (estado !== 'idle') { v.stop(); return }
    track('escucha-demo', { demo: 'voz' })
    setFallo(false); setEstado('connecting')
    try {
      await v.start(VAPI_ASSISTANT_ID, { firstMessage: SALUDO })
    } catch (err) {
      console.error('[Vapi start]', err)
      setEstado('idle'); setFallo(true)
    }
  }

  const mmss = `${String(Math.floor(segundos / 60)).padStart(2, '0')}:${String(segundos % 60).padStart(2, '0')}`
  const escala = estado === 'live' ? 1 + Math.min(volumen, 1) * 0.3 : 1

  return (
    <div className="voz">
      <div className="phone voz-phone">
        <div className="phone-head">
          <span className="phone-avatar" aria-hidden>CT</span>
          <span style={{ minWidth: 0 }}>
            <strong style={{ display: 'block', fontSize: 15.5 }}>Demo de Contesta</strong>
            <small style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              {estado === 'live' ? `En llamada · ${mmss}` : estado === 'connecting' ? 'Conectando…' : 'Agente de voz con IA'}
            </small>
          </span>
        </div>
        <div className="voz-cuerpo">
          <div className={'voz-orbe' + (estado === 'connecting' ? ' voz-llamando' : '')}
            style={{ transform: `scale(${escala})` }} aria-hidden />
          <p className="voz-estado" aria-live="polite">
            {estado === 'idle' && 'Pulsa y habla con el agente. Necesita micrófono.'}
            {estado === 'connecting' && 'Llamando…'}
            {estado === 'live' && 'Háblale con normalidad. Te escucha.'}
          </p>
          <button onClick={pulsar} className={'btn ' + (estado === 'idle' ? 'btn-prim' : 'btn-colgar')} style={{ minWidth: 200 }}>
            {estado === 'idle' ? 'Llamar al agente' : estado === 'connecting' ? 'Cancelar' : 'Colgar'}
          </button>
          {fallo && (
            <p className="voz-estado" style={{ fontSize: 14 }}>
              No se pudo conectar desde aquí. <a className="enlace" href={VAPI_DEMO_URL} target="_blank" rel="noopener noreferrer">Ábrelo en otra pestaña</a>.
            </p>
          )}
        </div>
      </div>

      <div style={{ minWidth: 0 }}>
        <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 12px' }}>
          Cosas que puedes probarle
        </h3>
        <ul className="peldano-lista" style={{ gridTemplateColumns: '1fr' }}>
          {PRUEBA.map(p => <li key={p}>{p}</li>)}
        </ul>
        <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', margin: '28px 0 12px' }}>
          Lo que haría en tu negocio
        </h3>
        <ul className="peldano-lista" style={{ gridTemplateColumns: '1fr' }}>
          <li>Contesta con tu nombre cuando tú no puedes</li>
          <li>Recoge nombre, teléfono y motivo de la llamada</li>
          <li>Deja la cita en tu calendario</li>
          <li>Te pasa la llamada si necesita una persona</li>
          <li>Te manda el resumen por WhatsApp al colgar</li>
        </ul>
      </div>
    </div>
  )
}
