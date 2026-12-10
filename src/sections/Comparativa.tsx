import { eur } from '../lib/formato'
import { Seccion, H2, Lead, Nota } from '../ui/ui'
import { PRECIOS } from '../config'


const COLS = ['Freelance a ratos', 'Agencia', 'Contesta'] as const
const FILAS: { q: string; v: [string, string, string] }[] = [
  { q: 'Precio de una web', v: ['500 a 3.000 €', '1.500 a 15.000 €', `${eur(PRECIOS.webEsencial)} a ${eur(PRECIOS.webMedidaDesde)}`] },
  { q: 'Plazo habitual', v: ['Depende de su carga', '1 a 3 meses', '7 a 15 días'] },
  { q: 'Precio publicado antes de hablar', v: ['A veces', 'Casi nunca', 'Sí, en esta página'] },
  { q: 'Chat, WhatsApp y teléfono', v: ['Rara vez', 'Otro presupuesto', 'Los mismos que hacen tu web'] },
  { q: 'Seguimiento cada mes', v: ['Si se lo pides', 'Con contrato de mantenimiento', 'Incluido en las cuotas'] },
  { q: 'Garantía por escrito', v: ['Variable', 'Variable', 'En cada servicio'] },
]

export default function Comparativa() {
  return (
    <Seccion id="comparativa" tono="surface">
      <H2 ancho="18ch">Las tres opciones que tienes, sin adornos.</H2>
      <Lead>Hay freelances muy buenos y agencias muy buenas. Esta es la diferencia de modelo, no de talento.</Lead>
      <div className="comp" role="table" aria-label="Comparativa de opciones">
        <div className="comp-fila comp-cab" role="row">
          <span role="columnheader"><span className="sr-only">Criterio</span></span>
          {COLS.map((c, i) => <span key={c} role="columnheader" className={i === 2 ? 'comp-nos' : ''}>{c}</span>)}
        </div>
        {FILAS.map(f => (
          <div key={f.q} className="comp-fila" role="row">
            <span role="rowheader" className="comp-q">{f.q}</span>
            {f.v.map((v, i) => (
              <span key={i} role="cell" className={i === 2 ? 'comp-nos' : ''}>
                <span className="comp-etq" aria-hidden>{COLS[i]}</span>{v}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Nota>Rangos de mercado en España según BierzoSEO (2025). Precios de Contesta sin IVA.</Nota>
    </Seccion>
  )
}
