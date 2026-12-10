import { PRECIO_MES } from '../config'

/* Comparativa por columnas, no tabla de specs con una raya por fila.
   La columna de la persona usa el SMI 2026 real, no una cifra inventada. */

interface Opcion {
  nombre: string
  coste: string
  notaCoste?: string
  puntos: { t: string; si: boolean }[]
  destacada?: boolean
}

const OPCIONES: Opcion[] = [
  {
    nombre: 'Seguir como ahora',
    coste: '0 €',
    notaCoste: 'más lo que se te escapa',
    puntos: [
      { t: 'Contesta cuando puedes', si: false },
      { t: 'Fuera de horario, nadie', si: false },
      { t: 'Agenda las citas', si: false },
      { t: 'Sabes cuántas pierdes', si: false },
    ],
  },
  {
    nombre: 'Alguien a media jornada',
    coste: '~930 €/mes',
    notaCoste: 'coste de empresa al SMI',
    puntos: [
      { t: 'Contesta en su horario', si: true },
      { t: 'Fuera de horario, nadie', si: false },
      { t: 'Agenda las citas', si: true },
      { t: 'Vacaciones y bajas', si: false },
    ],
  },
  {
    nombre: 'Contesta',
    coste: `${PRECIO_MES} €/mes`,
    notaCoste: 'sin permanencia',
    destacada: true,
    puntos: [
      { t: 'Contesta en 60 segundos', si: true },
      { t: 'Noches, findes y agosto', si: true },
      { t: 'Agenda las citas', si: true },
      { t: 'Te dice cuántas entraron', si: true },
    ],
  },
]

export default function Comparativa() {
  return (
    <>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(248px,1fr))', gap: 16,
      }}>
        {OPCIONES.map(o => (
          <div key={o.nombre} style={{
            background: o.destacada ? 'var(--bg-raised)' : 'transparent',
            border: `1px solid ${o.destacada ? 'var(--copper)' : 'var(--border-soft)'}`,
            padding: '26px 24px', display: 'flex', flexDirection: 'column',
          }}>
            <h3 style={{
              fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600,
              color: 'var(--text-primary)', margin: '0 0 14px',
            }}>{o.nombre}</h3>

            <p style={{
              fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 400, lineHeight: 1.05,
              color: o.destacada ? 'var(--copper-soft)' : 'var(--text-primary)',
              margin: '0 0 4px', fontVariantNumeric: 'tabular-nums',
            }}>{o.coste}</p>
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-muted)',
              margin: '0 0 22px', minHeight: '2.6em',
            }}>{o.notaCoste}</p>

            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {o.puntos.map(p => (
                <li key={p.t} style={{
                  display: 'grid', gridTemplateColumns: '20px 1fr', gap: 10, alignItems: 'start',
                  padding: '9px 0', borderTop: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-sans)', fontSize: 14.5, lineHeight: 1.5,
                  color: p.si ? 'var(--text-primary)' : 'var(--text-muted)',
                }}>
                  <span aria-hidden style={{
                    color: p.si ? 'var(--copper)' : 'var(--text-muted)', fontWeight: 600,
                  }}>{p.si ? '✓' : '×'}</span>
                  <span style={{ minWidth: 0 }}>{p.t}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 13.5, lineHeight: 1.7, color: 'var(--text-muted)',
        margin: '20px 0 0', maxWidth: '72ch',
      }}>
        El coste de la media jornada sale del Salario Mínimo Interprofesional de 2026 (1.221 € al mes en
        catorce pagas, Real Decreto 126/2026) a media jornada, más la cotización de empresa. Si pagas por
        encima del mínimo, la diferencia es mayor.
      </p>
    </>
  )
}
