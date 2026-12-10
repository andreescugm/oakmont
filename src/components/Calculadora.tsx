import { useEffect, useMemo, useRef, useState } from 'react'
import { PRECIO_MES, PRECIO_ALTA } from '../config'
import { eur } from '../lib/formato'

/* El resultado se ve sin tocar nada. Los mandos, a un toque: en móvil
   empiezan plegados para que la página no pese. */

const SE_VAN = 0.65   // de los que no te encuentran, los que llaman a otro

function Dial({ etiqueta, valor, min, max, paso, formato, onChange, id }: {
  etiqueta: string; valor: number; min: number; max: number; paso: number
  formato: (n: number) => string; onChange: (n: number) => void; id: string
}) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label htmlFor={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-secondary)', minWidth: 0 }}>{etiqueta}</span>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: 'var(--accent-text)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{formato(valor)}</span>
      </label>
      <input id={id} type="range" min={min} max={max} step={paso} value={valor}
        onChange={e => onChange(Number(e.target.value))} className="dial" style={{ width: '100%', display: 'block' }} />
    </div>
  )
}

export default function Calculadora() {
  const [perdidas, setPerdidas] = useState(3)
  const [valor, setValor] = useState(1200)
  const [deCada10, setDeCada10] = useState(3)
  const plegable = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    if (plegable.current && window.matchMedia('(min-width: 761px)').matches) plegable.current.open = true
  }, [])

  const { clientes, euros } = useMemo(() => {
    const c = perdidas * 52 * SE_VAN * (deCada10 / 10)
    return { clientes: c, euros: c * valor }
  }, [perdidas, valor, deCada10])
  const coste = PRECIO_ALTA + PRECIO_MES * 12
  const paraPagarlo = Math.ceil(coste / Math.max(valor, 1))

  return (
    <div className="calc2" id="calculadora" style={{ scrollMarginTop: 80 }}>
      <div className="calc2-res" aria-live="polite">
        <div>
          <h3>¿Cuánto es eso en tu negocio?</h3>
          <p className="calc2-sub">
            Con {perdidas} {perdidas === 1 ? 'llamada perdida' : 'llamadas perdidas'} a la semana, unos <strong style={{ color: 'var(--text-primary)' }}>{Math.round(clientes)} clientes</strong> al año acaban comprándole a otro.
          </p>
        </div>
        <div className="calc2-cifra">{eur(euros)}<span style={{ fontSize: '0.4em', color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}> al año</span></div>
      </div>

      <details ref={plegable}>
        <summary>Ajústalo con tus números</summary>
        <div className="calc2-mandos">
          <Dial id="c-perdidas" etiqueta="Llamadas perdidas a la semana" valor={perdidas} min={1} max={20} paso={1} formato={n => `${n}`} onChange={setPerdidas} />
          <Dial id="c-valor" etiqueta="Lo que te deja un cliente" valor={valor} min={200} max={12000} paso={100} formato={eur} onChange={setValor} />
          <Dial id="c-cierre" etiqueta="De cada 10, cuántos compran" valor={deCada10} min={1} max={8} paso={1} formato={n => `${n} de 10`} onChange={setDeCada10} />
        </div>
        <div className="calc2-pie">
          Que conteste por ti cuesta {eur(coste)} el primer año. Recuperando {paraPagarlo} {paraPagarlo === 1 ? 'cliente' : 'clientes'} ya está pagado.
          <small>La cuenta: {perdidas} llamadas por semana son {perdidas * 52} al año. Damos por hecho que 65 de cada 100 llaman a otro, y aplicamos tu tasa de cierre. Es una estimación con tus cifras.</small>
        </div>
      </details>
    </div>
  )
}
