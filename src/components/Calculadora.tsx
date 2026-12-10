import { useMemo, useState } from 'react'
import { PRECIO_MES, PRECIO_ALTA } from '../config'

/* La pieza que construye el valor: no afirma nada, calcula con los números
   que mete el dueño. La aritmética se ve entera, a propósito. */

const SE_VAN = 0.65   // de los que no te encuentran, los que llaman a otro

const eur = (n: number) =>
  n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

interface DialProps {
  etiqueta: string
  valor: number
  min: number
  max: number
  paso: number
  formato: (n: number) => string
  onChange: (n: number) => void
  id: string
}

function Dial({ etiqueta, valor, min, max, paso, formato, onChange, id }: DialProps) {
  return (
    <div style={{ marginBottom: 26 }}>
      <label htmlFor={id} style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
        marginBottom: 10,
      }}>
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: 15.5, color: 'var(--text-secondary)', minWidth: 0,
        }}>{etiqueta}</span>
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: 19, fontWeight: 500,
          color: 'var(--copper-soft)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap',
        }}>{formato(valor)}</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={paso}
        value={valor}
        onChange={e => onChange(Number(e.target.value))}
        className="dial"
        style={{ width: '100%', display: 'block' }}
      />
    </div>
  )
}

export default function Calculadora() {
  const [perdidas, setPerdidas] = useState(3)
  const [valor, setValor] = useState(1200)
  const [deCada10, setDeCada10] = useState(3)
  const cierre = deCada10 * 10

  const { clientes, euros, coste } = useMemo(() => {
    const c = perdidas * 52 * SE_VAN * (cierre / 100)
    return {
      clientes: c,
      euros: c * valor,
      coste: PRECIO_ALTA + PRECIO_MES * 12,
    }
  }, [perdidas, valor, cierre])

  const veces = euros > 0 ? euros / coste : 0

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 'clamp(24px,4vw,56px)',
      alignItems: 'start',
    }}>
      {/* mandos */}
      <div>
        <Dial
          id="c-perdidas" etiqueta="Llamadas de clientes nuevos que pierdes a la semana"
          valor={perdidas} min={1} max={20} paso={1}
          formato={n => `${n}`} onChange={setPerdidas}
        />
        <Dial
          id="c-valor" etiqueta="Lo que te deja un cliente nuevo de media"
          valor={valor} min={200} max={12000} paso={100}
          formato={eur} onChange={setValor}
        />
        <Dial
          id="c-cierre" etiqueta="De cada 10 que atiendes, cuántos acaban comprando"
          valor={deCada10} min={1} max={8} paso={1}
          formato={n => `${n} de 10`} onChange={setDeCada10}
        />
      </div>

      {/* resultado */}
      <div style={{
        background: 'var(--bg-raised)', border: '1px solid var(--border-soft)',
        borderLeft: '3px solid var(--copper)', padding: 'clamp(22px,3vw,32px)',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-secondary)',
          margin: '0 0 6px',
        }}>Al año se te escapan</p>

        <p style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(42px,8vw,72px)', fontWeight: 400,
          lineHeight: 1, letterSpacing: '-0.03em', color: 'var(--copper-soft)',
          margin: '0 0 6px', fontVariantNumeric: 'tabular-nums',
        }}>{eur(euros)}</p>

        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 16, color: 'var(--text-primary)', margin: '0 0 22px',
        }}>
          Unos <strong style={{ fontWeight: 600 }}>{Math.round(clientes)} clientes</strong> que llamaron,
          no te encontraron y se fueron con otro.
        </p>

        <div style={{
          borderTop: '1px solid var(--border-soft)', paddingTop: 18,
          fontFamily: 'var(--font-sans)', fontSize: 14.5, lineHeight: 1.7, color: 'var(--text-secondary)',
        }}>
          <p style={{ margin: '0 0 10px' }}>
            Contestar te costaría <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{eur(coste)}</strong> el
            primer año, alta incluida.
          </p>
          {veces >= 1.5 && (
            <p style={{ margin: 0, color: 'var(--text-primary)' }}>
              Recuperando <strong style={{ fontWeight: 600 }}>{Math.ceil(coste / Math.max(valor, 1))}</strong> de
              esos clientes ya lo has pagado.
            </p>
          )}
        </div>
      </div>

      {/* la cuenta, a la vista */}
      <p style={{
        gridColumn: '1 / -1', fontFamily: 'var(--font-sans)', fontSize: 13.5, lineHeight: 1.7,
        color: 'var(--text-muted)', margin: 0, maxWidth: '72ch',
      }}>
        La cuenta, para que la puedas discutir: {perdidas} llamadas por semana son {perdidas * 52} al año.
        Doy por hecho que 65 de cada 100 que no te encuentran llaman al siguiente de la lista, y aplico tu
        tasa de cierre. Es una estimación con tus cifras, no una promesa.
      </p>
    </div>
  )
}
