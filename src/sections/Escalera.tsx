import { Seccion, H2, Lead, Revela, irA } from '../ui/ui'

const PASOS = [
  {
    paso: 'Paso 1 · Atraer',
    titulo: 'Una web que convence en cinco segundos.',
    resuelve: 'El cliente del martes a las 22:10.',
    incluye: ['Diseño a la altura de tu negocio', 'Textos pensados para que te pidan presupuesto', 'Rápida y perfecta en el móvil', 'Ficha de Google y SEO básico'],
    resultado: 'Quien entra sabe en cinco segundos qué haces, cuánto cuesta y cómo pedírtelo.',
    demo: 'Ver webs que hemos hecho', ancla: 'portfolio', tab: '',
  },
  {
    paso: 'Paso 2 · Responder',
    titulo: 'Cada mensaje, contestado en menos de un minuto.',
    resuelve: 'El presupuesto del jueves a las 23:40.',
    incluye: ['Chatbot entrenado con tus preguntas', 'WhatsApp al cliente en menos de un minuto', 'Seguimiento automático de 14 días', 'Aviso cuando hay un cliente caliente'],
    resultado: 'Ningún mensaje sin respuesta, aunque estés durmiendo.',
    demo: 'Probar el chat ahora', ancla: 'demos', tab: 'concesionario',
  },
  {
    paso: 'Paso 3 · Atender',
    titulo: 'Cada llamada, cogida aunque estés ocupado.',
    resuelve: 'La llamada del viernes a las 12:15.',
    incluye: ['Contesta con el nombre de tu empresa', 'Agenda citas en tu calendario', 'Resumen de cada llamada por WhatsApp', 'Te pasa a ti lo que necesita una persona'],
    resultado: 'Cada llamada atendida, a cualquier hora, sin contratar a nadie.',
    demo: 'Llamar al agente ahora', ancla: 'demos', tab: 'voz',
  },
]

export default function Escalera() {
  return (
    <Seccion id="servicios" tono="surface">
      <Revela>
        <H2 ancho="22ch">El Sistema 60 segundos: ningún cliente se queda sin respuesta.</H2>
        <Lead>Esto tiene arreglo, y no pasa por contratar a nadie. Son tres piezas que trabajan juntas. Empiezas por la que más te duele y sumas las otras cuando tenga sentido.</Lead>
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
                <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Resuelve:</strong> {p.resuelve}
              </p>
              <ul className="peldano-lista">
                {p.incluye.map(x => <li key={x}>{x}</li>)}
              </ul>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-primary)', margin: '18px 0 16px' }}>
                {p.resultado}
              </p>
              <a href={`#${p.ancla}`} onClick={e => { if (p.tab) window.dispatchEvent(new CustomEvent('demo-tab', { detail: p.tab })); irA(p.ancla)(e) }} className="enlace" style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500 }}>
                {p.demo}
              </a>
            </article>
          </Revela>
        ))}
      </div>
    </Seccion>
  )
}
