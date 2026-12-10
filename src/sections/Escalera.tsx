import { Seccion, H2, Lead, Revela, irA } from '../ui/ui'

const PASOS = [
  {
    paso: 'Paso 1',
    titulo: 'Una web que vende, no un folleto.',
    resuelve: 'La gente entra, no entiende qué haces y se va.',
    incluye: ['Diseño a la altura de tu negocio', 'Textos pensados para que te pidan presupuesto', 'Rápida y perfecta en el móvil', 'Ficha de Google y SEO básico'],
    resultado: 'Quien entra sabe en cinco segundos qué haces, cuánto cuesta y cómo pedírtelo.',
    demo: 'Ver webs',
  },
  {
    paso: 'Paso 2',
    titulo: 'Chat y WhatsApp que contestan solos.',
    resuelve: 'Te escriben a las once de la noche y contestas al día siguiente.',
    incluye: ['Chatbot entrenado con tus preguntas', 'WhatsApp al cliente en menos de un minuto', 'Seguimiento automático de 14 días', 'Aviso cuando hay un cliente caliente'],
    resultado: 'Ningún mensaje sin respuesta, aunque estés durmiendo.',
    demo: 'Probar el chat',
  },
  {
    paso: 'Paso 3',
    titulo: 'Un agente que coge el teléfono.',
    resuelve: 'Suena cuando no puedes cogerlo y salta el buzón.',
    incluye: ['Contesta con el nombre de tu empresa', 'Agenda citas en tu calendario', 'Resumen de cada llamada por WhatsApp', 'Te pasa a ti lo que necesita una persona'],
    resultado: 'Cada llamada atendida, a cualquier hora, sin contratar a nadie.',
    demo: 'Escuchar al agente',
  },
]

export default function Escalera() {
  return (
    <Seccion id="servicios" tono="surface">
      <Revela>
        <H2 ancho="16ch">Tres pasos. Empiezas por el que te haga falta.</H2>
        <Lead>Cada paso cierra una de las fugas. Puedes quedarte en el primero o subir hasta el tercero cuando tenga sentido para tu negocio.</Lead>
      </Revela>

      <div className="escalera">
        {PASOS.map((p, i) => (
          <Revela key={p.paso} retraso={i * 0.08}>
            <article className="peldano" style={{ marginLeft: `calc(${i} * var(--sangria))` }}>
              <p className="peldano-n">{p.paso}</p>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(25px,3vw,34px)', fontWeight: 400,
                lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 12px', letterSpacing: '-0.015em',
              }}>{p.titulo}</h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 18px' }}>
                <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Lo que resuelve:</strong> {p.resuelve}
              </p>
              <ul className="peldano-lista">
                {p.incluye.map(x => <li key={x}>{x}</li>)}
              </ul>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-primary)', margin: '18px 0 16px' }}>
                {p.resultado}
              </p>
              <a href="#demos" onClick={irA('demos')} className="enlace" style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500 }}>
                {p.demo}
              </a>
            </article>
          </Revela>
        ))}
      </div>
    </Seccion>
  )
}
