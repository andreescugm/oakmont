import { Seccion, H2 } from '../ui/ui'

const QA: [string, string][] = [
  ['¿Por qué cobráis menos que una agencia?', 'Porque no pagas oficina en el centro, comerciales ni horas de reuniones. El trabajo es el mismo, y lo tienes delante en esta página.'],
  ['Ya tengo web. ¿Tengo que tirarla?', 'No. En la auditoría te decimos si basta con mejorarla. Muchas veces el chat o el agente se instalan sobre la que ya tienes.'],
  ['¿Qué necesito para empezar?', 'Tu teléfono, tu WhatsApp y media hora para contarnos servicios, horarios y precios. Lo demás lo montamos nosotros.'],
  ['¿Funciona en mi sector?', 'Si tu negocio vive de que le llamen, le escriban o le pidan cita o presupuesto, sí.'],
  ['¿Hay permanencia?', 'No. La web es tuya al pagarla. Las cuotas se cancelan con un aviso de 30 días.'],
  ['¿Quién está detrás?', 'Andreescu Oakmont S.L., de Talavera de la Reina. Gabriel Andreescu hace la auditoría en persona.'],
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
