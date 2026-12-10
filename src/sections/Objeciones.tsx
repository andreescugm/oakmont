import { Seccion, H2 } from '../ui/ui'

const QA: [string, string][] = [
  ['Si es tan barato, ¿dónde está el truco?', 'En lo que no pagas: oficina, comerciales y horas de reuniones. El trabajo es el mismo. Mira las demos de arriba y júzgalo tú.'],
  ['Ya tengo web. ¿Tengo que tirarla?', 'No. En la auditoría te decimos si basta con arreglarla o si conviene rehacerla. Muchas veces el chat o el agente de voz se instalan sobre la web que ya tienes.'],
  ['¿Mis clientes van a notar que hablan con una máquina?', 'Sí, y deben saberlo: el agente lo dice al empezar, porque así lo exige la ley. Lo que notan es que les contestan al momento, que es lo que quieren. Lo que necesita una persona te lo pasa a ti.'],
  ['¿Y si el chatbot dice algo que no debe?', 'Solo responde con la información que tú apruebas: tu carta, tus precios, tus horarios. Si no sabe algo, toma los datos y te avisa. No se inventa nada.'],
  ['¿Cuánto tiempo me va a quitar a mí?', 'Una videollamada de 20 minutos para la auditoría y otra de 30 para revisar el primer diseño o el guion. Lo demás lo hacemos nosotros.'],
  ['¿Hay permanencia?', 'No. La web es tuya al pagarla. Las cuotas de chat y voz se cancelan con un aviso de 30 días.'],
  ['¿Quién está detrás?', 'Andreescu Oakmont S.L., una empresa de Talavera de la Reina. Gabriel Andreescu atiende la auditoría en persona.'],
]

export default function Objeciones() {
  return (
    <Seccion id="preguntas" tono="surface">
      <H2 ancho="18ch">Lo que nos preguntan antes de decir que sí.</H2>
      <div className="faq">
        {QA.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Seccion>
  )
}
