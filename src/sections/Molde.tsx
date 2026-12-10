import { Seccion, H2, Lead, Nota, Revela } from '../ui/ui'
import { PRECIOS } from '../config'
import { eur } from '../lib/formato'

const RAZONES = [
  { t: 'Solo hacemos esto', d: 'Webs, chat y voz para pymes. Lo repetimos tanto que sale rápido y bien.' },
  { t: 'Sin capas de por medio', d: 'Ni oficina en el centro ni comerciales. Hablas con quien lo construye.' },
  { t: 'Días, no meses', d: 'Una web en 7 a 15 días. El chat y la voz, en una semana.' },
  { t: 'Precio a la vista', d: 'Lo lees aquí antes de hablar con nadie. Y cada mes revisamos qué ha entrado.' },
]

const FILAS: [string, string, string, string][] = [
  ['Precio de una web', '500 a 3.000 €', '1.500 a 15.000 €', `${eur(PRECIOS.webEsencial)} a ${eur(PRECIOS.webMedidaDesde)}`],
  ['Plazo', 'Según su carga', '1 a 3 meses', '7 a 15 días'],
  ['Precio publicado', 'A veces', 'Casi nunca', 'Sí'],
  ['Chat, WhatsApp y voz', 'Rara vez', 'Aparte', 'El mismo equipo'],
  ['Garantía por escrito', 'Variable', 'Variable', 'En cada servicio'],
]

export default function Molde() {
  return (
    <Seccion id="molde">
      <Revela>
        <H2 ancho="20ch">Nos hicieron creer que lo bueno tenía que ser caro. No es verdad.</H2>
        <Lead>Una agencia cobra más porque tiene más gastos, no porque haga mejor tu web.</Lead>
      </Revela>

      <div className="razones">
        {RAZONES.map((r, i) => (
          <div key={r.t} className="razon">
            <span className="razon-n" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{r.t}</h3><p>{r.d}</p></div>
          </div>
        ))}
      </div>

      <div className="comp2-marco">
        <table className="comp2">
          <caption className="sr-only">Comparativa entre freelance, agencia y Contesta</caption>
          <thead>
            <tr><th scope="col"><span className="sr-only">Criterio</span></th><th scope="col">Freelance</th><th scope="col">Agencia</th><th scope="col" className="nos">Contesta</th></tr>
          </thead>
          <tbody>
            {FILAS.map(f => (
              <tr key={f[0]}><th scope="row">{f[0]}</th><td>{f[1]}</td><td>{f[2]}</td><td className="nos">{f[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Nota>Rangos de mercado en España según BierzoSEO (2025). Precios de Contesta sin IVA. ¿Tu web es del Kit Digital y no te trae clientes? En la auditoría te decimos qué cambiaríamos, aunque no nos contrates.</Nota>
    </Seccion>
  )
}
