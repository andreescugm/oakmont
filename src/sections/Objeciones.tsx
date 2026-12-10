import { Seccion, H2 } from '../ui/ui'

const QA: [string, string][] = [
  ['¿Por qué cobráis menos que una agencia?', 'Porque no pagas lo que no se ve: oficina en el centro, comerciales y horas de reuniones. El trabajo es el mismo, y lo tienes delante en las demos y en las webs de esta página.'],
  ['Ya tengo web. ¿Tengo que tirarla?', 'No. En la auditoría te decimos si basta con mejorarla o si conviene rehacerla. Muchas veces el chat o el agente de voz se instalan sobre la web que ya tienes.'],
  ['¿Qué necesito para empezar?', 'Tu teléfono, tu WhatsApp y media hora para contarnos cómo trabajas: servicios, horarios y precios. Lo demás lo montamos nosotros.'],
  ['¿Cuánto tiempo me va a quitar a mí?', 'Veinte minutos para la auditoría y otros treinta para revisar el primer diseño o el guion. Nada más.'],
  ['¿Funciona en mi sector?', 'Si tu negocio vive de que le llamen, le escriban o le pidan cita o presupuesto, sí: clínicas, talleres, concesionarios, reformas, inmobiliarias, restaurantes, despachos.'],
  ['¿Hay permanencia?', 'No. La web es tuya al pagarla. Las cuotas de chat y voz se cancelan con un aviso de 30 días.'],
  ['¿Quién está detrás?', 'Andreescu Oakmont S.L., una empresa de Talavera de la Reina. Gabriel Andreescu hace la auditoría en persona.'],
]

export default function Objeciones() {
  return (
    <Seccion id="preguntas" tono="surface">
      <H2 ancho="18ch">Lo que nos preguntan antes de empezar.</H2>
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
