import Calculadora from '../components/Calculadora'
import { Seccion, H2, Lead, Revela } from '../ui/ui'

const FUGAS = [
  { cuando: 'Martes, 22:10', donde: 'En tu web', que: 'Entra desde el móvil, no ve qué haces ni cuánto cuesta y vuelve a Google.', remate: 'La siguiente web sí se lo explica.' },
  { cuando: 'Jueves, 23:40', donde: 'En tus mensajes', que: 'Te pide presupuesto por WhatsApp. Lo ves a la mañana siguiente.', remate: 'Esa noche escribió a tres negocios más. Uno contestó en dos minutos.' },
  { cuando: 'Viernes, 12:15', donde: 'En tu teléfono', que: 'Estás con un cliente y suena. Cinco tonos y salta el buzón.', remate: 'Nadie deja mensaje. Cuelga y llama al siguiente.' },
]

export default function Fugas() {
  return (
    <Seccion id="problema">
      <Revela>
        <H2 ancho="18ch">Tres sitios por donde se te escapan clientes que ya eran tuyos.</H2>
        <Lead>No es que no te busquen. Es que te encuentran y algo falla en el último metro. ¿Te suena alguno?</Lead>
      </Revela>

      <div className="swipe" style={{ marginTop: 32 }}>
        {FUGAS.map(f => (
          <article key={f.donde} className="fuga-c">
            <span className="cuando">{f.cuando}</span>
            <h3>{f.donde}</h3>
            <p>{f.que}</p>
            <p className="remate">{f.remate}</p>
          </article>
        ))}
      </div>
      <p className="swipe-pista" aria-hidden>Desliza para ver las tres</p>

      <div className="agita">
        <strong>Y lo peor es que no te enteras.</strong>
        <p>No llega ninguna factura que diga «este mes has perdido seis clientes». Solo notas que el mes ha ido flojo.</p>
      </div>

      <Calculadora />
    </Seccion>
  )
}
