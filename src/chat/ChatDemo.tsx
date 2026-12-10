import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import type { Datos, Escenario, Nodo } from './tipos'

interface Msg { de: 'bot' | 'yo'; texto: string }

interface Props {
  escenario: Escenario
  modo?: 'interactivo' | 'auto'
  onFin?: (d: Datos) => void
  onPaso?: () => void
  alto?: number
}

/* Un solo motor para el hero (modo auto) y para las demos (interactivo).
   Lo que el visitante ve arriba es exactamente lo que puede probar abajo. */
export default function ChatDemo({ escenario, modo = 'interactivo', onFin, onPaso, alto = 540 }: Props) {
  const reducir = useReducedMotion()
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [nodoId, setNodoId] = useState<string | null>(null)
  const [, setDatos] = useState<Datos>({})
  const [escribiendo, setEscribiendo] = useState(false)
  const [listo, setListo] = useState(false)     // opciones o entrada visibles
  const [texto, setTexto] = useState('')
  const [vueltas, setVueltas] = useState(0)
  const [parado, setParado] = useState(false)

  const cuerpo = useRef<HTMLDivElement>(null)
  const marco = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const pasoGuion = useRef(0)
  const datosRef = useRef<Datos>({})
  const visible = useInView(marco, { amount: 0.35 })

  const t = (ms: number) => (reducir ? 0 : ms)
  const limpiar = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const despues = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }

  // baja el scroll del chat, nunca el de la página
  useEffect(() => {
    const el = cuerpo.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reducir ? 'auto' : 'smooth' })
  }, [msgs, escribiendo, listo, reducir])

  const entrar = useCallback((id: string, d: Datos) => {
    const nodo: Nodo = escenario.nodos[id]
    setNodoId(id)
    setListo(false)
    const lineas = nodo.bot(d)
    let espera = 0
    lineas.forEach((linea, i) => {
      espera += t(i === 0 ? 450 : 700)
      despues(() => setEscribiendo(true), espera)
      espera += t(Math.min(1100, 380 + linea.length * 14))
      despues(() => { setEscribiendo(false); setMsgs(m => [...m, { de: 'bot', texto: linea }]) }, espera)
    })
    despues(() => {
      setListo(true)
      if (nodo.fin) onFin?.(d)
    }, espera + t(120))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [escenario, reducir])

  const arrancar = useCallback(() => {
    limpiar()
    pasoGuion.current = 0
    datosRef.current = {}
    setMsgs([]); setDatos({}); setTexto('')
    entrar(escenario.inicio, {})
  }, [escenario, entrar])

  // modo interactivo: arranca al montar. Modo auto: cuando se ve.
  useEffect(() => {
    if (modo === 'interactivo') arrancar()
    return limpiar
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [escenario.id])

  const autoIniciado = useRef(false)
  useEffect(() => {
    if (modo !== 'auto' || autoIniciado.current || !visible) return
    autoIniciado.current = true
    arrancar()
  }, [modo, visible, arrancar])

  const elegir = (label: string) => {
    if (!nodoId) return
    const nodo = escenario.nodos[nodoId]
    const op = nodo.opciones?.find(o => o.label === label)
    if (!op) return
    const d = { ...datosRef.current, ...(op.set ?? {}) }
    datosRef.current = d
    setDatos(d)
    setListo(false)
    setMsgs(m => [...m, { de: 'yo', texto: label }])
    onPaso?.()
    entrar(op.next, d)
  }

  const enviarTexto = (valor: string) => {
    const v = valor.trim()
    if (!v || !nodoId) return
    const nodo = escenario.nodos[nodoId]
    setTexto('')
    if (nodo.entrada) {
      const d = { ...datosRef.current, [nodo.entrada.campo]: v }
      datosRef.current = d
      setDatos(d)
      setListo(false)
      setMsgs(m => [...m, { de: 'yo', texto: v }])
      onPaso?.()
      entrar(nodo.entrada.next, d)
      return
    }
    if (nodo.opciones) {
      const bajo = v.toLowerCase()
      const op = nodo.opciones.find(o =>
        o.label.toLowerCase() === bajo || (o.claves ?? []).some(c => bajo.includes(c)))
      if (op) { elegir(op.label); return }
      setMsgs(m => [...m, { de: 'yo', texto: v }])
      setListo(false)
      despues(() => setEscribiendo(true), t(300))
      despues(() => {
        setEscribiendo(false)
        setMsgs(m => [...m, { de: 'bot', texto: 'En esta demo te guío con las opciones de abajo. En tu negocio, lo entrenamos con tus propias preguntas.' }])
        setListo(true)
      }, t(1000))
    }
  }

  // piloto automático del hero
  useEffect(() => {
    if (modo !== 'auto' || !listo || !nodoId || parado) return
    const nodo = escenario.nodos[nodoId]
    if (nodo.fin) {
      if (vueltas >= 1) { despues(() => setParado(true), t(2600)); return }
      despues(() => { setVueltas(v => v + 1); arrancar() }, t(5200))
      return
    }
    const siguiente = escenario.guion[pasoGuion.current]
    if (!siguiente) return
    pasoGuion.current += 1
    despues(() => {
      if (nodo.entrada) enviarTexto(siguiente)
      else elegir(siguiente)
    }, t(1150))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, listo, nodoId, parado])

  const nodo = nodoId ? escenario.nodos[nodoId] : null
  const interactivo = modo === 'interactivo'

  return (
    <div ref={marco} className="phone" style={{ height: alto }}>
      <div className="phone-head">
        <span className="phone-avatar" aria-hidden>{escenario.iniciales}</span>
        <span style={{ minWidth: 0 }}>
          <strong>{escenario.negocio}</strong>
          <small>{escribiendo ? 'escribiendo…' : 'en línea · responde al momento'}</small>
        </span>
      </div>

      <div ref={cuerpo} className="phone-body" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`burbuja ${m.de === 'bot' ? 'ellos' : 'yo'}`}>{m.texto}</div>
        ))}
        {escribiendo && <div className="burbuja ellos tecleando" aria-label="escribiendo"><i /><i /><i /></div>}

        {listo && nodo?.opciones && (
          <div className="chips">
            {nodo.opciones.map(o => (
              <button key={o.label} type="button" disabled={!interactivo}
                onClick={() => elegir(o.label)} className="chip">{o.label}</button>
            ))}
          </div>
        )}

        {parado && (
          <div className="chips">
            <button type="button" className="chip" onClick={() => { setParado(false); setVueltas(0); arrancar() }}>
              Repetir
            </button>
          </div>
        )}

        {interactivo && listo && nodo?.fin && (
          <div className="chips">
            <button type="button" className="chip" onClick={arrancar}>Empezar de nuevo</button>
          </div>
        )}
      </div>

      {interactivo && (
        <form className="phone-input" onSubmit={e => { e.preventDefault(); enviarTexto(texto) }}>
          <label className="sr-only" htmlFor={`in-${escenario.id}`}>Escribe tu mensaje</label>
          <input
            id={`in-${escenario.id}`}
            value={texto}
            onChange={e => setTexto(e.target.value)}
            inputMode={nodo?.entrada?.tipo === 'tel' ? 'tel' : 'text'}
            placeholder={nodo?.entrada?.placeholder ?? 'Escribe o elige una opción'}
            disabled={!listo || !!nodo?.fin}
            autoComplete="off"
          />
          <button type="submit" disabled={!listo || !texto.trim()} aria-label="Enviar">Enviar</button>
        </form>
      )}
    </div>
  )
}
