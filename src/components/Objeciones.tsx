import { useState } from 'react'
import { PRECIO_MES } from '../config'

/* Acordeón de objeciones reales. Las que de verdad frenan la compra,
   contestadas sin rodeos. */

const PREGUNTAS: { q: string; a: string }[] = [
  {
    q: '¿Se nota que es una máquina?',
    a: 'Se nota si escuchas con atención, y por eso el agente lo dice al principio. No vamos a engañar a tu cliente: lo que valora no es creer que habla con una persona, es que alguien le coja el teléfono a las diez de la noche en lugar de saltar el buzón. Pruébalo tú arriba y júzgalo con tu oído, no con mi palabra.',
  },
  {
    q: 'Mis clientes quieren hablar conmigo, no con un robot.',
    a: 'Y van a hablar contigo. El agente no sustituye tu conversación: la consigue. Coge los datos, entiende qué necesita y te lo deja agendado para que hables tú cuando puedas atender de verdad. Hoy la alternativa real no eres tú, es el buzón de voz.',
  },
  {
    q: '¿Y si pregunta algo que el agente no sabe?',
    a: 'Lo dice y te pasa el aviso al móvil en ese momento, con el resumen de lo que ha hablado. No se inventa precios ni plazos: lo que no está en su guion, no lo contesta. Esa es una de las cosas que configuramos contigo en la instalación.',
  },
  {
    q: '¿Tengo que cambiar mi número?',
    a: 'No. Tu número sigue siendo el tuyo. Lo que hacemos es que, cuando no lo coges tú, la llamada llegue al agente en lugar de morir en el buzón.',
  },
  {
    q: `¿Por qué ${PRECIO_MES} € y no 1.500 como una agencia?`,
    a: 'Porque no te hago la web, ni el SEO, ni las redes, ni te mando un informe mensual. Hago una cosa sola y la hago igual para todos, así que me cuesta poco montarla. Si quieres una agencia completa, no soy yo.',
  },
  {
    q: '¿Y si quiero dejarlo?',
    a: 'Lo dejas. No hay permanencia ni penalización. Avisas y el mes siguiente no se cobra. El alta no se devuelve porque el trabajo de instalación ya está hecho.',
  },
]

export default function Objeciones() {
  const [abierta, setAbierta] = useState<number | null>(0)

  return (
    <div style={{ borderTop: '1px solid var(--border-soft)' }}>
      {PREGUNTAS.map((p, i) => {
        const open = abierta === i
        return (
          <div key={p.q} style={{ borderBottom: '1px solid var(--border-soft)' }}>
            <button
              onClick={() => setAbierta(open ? null : i)}
              aria-expanded={open}
              style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                display: 'grid', gridTemplateColumns: '1fr 24px', gap: 16, alignItems: 'center',
                padding: '20px 0', textAlign: 'left',
                fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.9vw,18.5px)',
                fontWeight: 500, lineHeight: 1.4, color: 'var(--text-primary)',
              }}
            >
              <span style={{ minWidth: 0 }}>{p.q}</span>
              <span aria-hidden style={{
                color: 'var(--copper)', fontSize: 22, lineHeight: 1,
                transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s ease',
                justifySelf: 'end',
              }}>+</span>
            </button>
            <div style={{
              maxHeight: open ? 420 : 0, overflow: 'hidden',
              transition: 'max-height 0.4s cubic-bezier(0.19,1,0.22,1)',
            }}>
              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.7,
                color: 'var(--text-secondary)', margin: '0 0 22px', maxWidth: '62ch',
              }}>{p.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
