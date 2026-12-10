import Calculadora from '../components/Calculadora'
import { Seccion, H2, Lead, Revela } from '../ui/ui'

const FUGAS = [
  {
    donde: 'En tu web',
    cuando: 'Martes, 22:10',
    que: 'Alguien entra en tu web desde el móvil. Tarda en cargar, no ve qué haces ni cuánto cuesta, y vuelve a Google. La siguiente web sí se lo explica.',
    remate: 'Si tu web se hizo con prisas y nunca te ha traído un cliente, el problema no es tu negocio.',
  },
  {
    donde: 'En tus mensajes',
    cuando: 'Jueves, 23:40',
    que: 'Te piden presupuesto por WhatsApp. Lo ves a la mañana siguiente y contestas con todo el cariño del mundo.',
    remate: 'Pero esa noche escribió a tres negocios más, y uno le contestó en dos minutos.',
  },
  {
    donde: 'En tu teléfono',
    cuando: 'Viernes, 12:15',
    que: 'Estás con un cliente y suena el teléfono. Cinco tonos y salta el buzón.',
    remate: 'Nadie deja mensaje en un buzón. Cuelga y llama al siguiente de la lista.',
  },
]

export default function Fugas() {
  return (
    <Seccion id="problema">
      <Revela>
        <H2 ancho="18ch">Tres sitios por donde se te escapan clientes que ya eran tuyos.</H2>
        <Lead>No es que no te busquen. Es que te encuentran y algo falla en el último metro. ¿Te suena alguno de estos?</Lead>
      </Revela>

      <div style={{ marginTop: 44 }}>
        {FUGAS.map((f, i) => (
          <Revela key={f.donde} retraso={i * 0.06}>
            <div className="fuga">
              <div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--accent-text)', margin: '0 0 6px', fontVariantNumeric: 'tabular-nums' }}>{f.cuando}</p>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontSize: 'clamp(23px,2.6vw,30px)', fontWeight: 400,
                  color: 'var(--text-primary)', margin: 0, lineHeight: 1.2,
                }}>{f.donde}</h3>
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{
                  fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65,
                  color: 'var(--text-secondary)', margin: '0 0 8px', maxWidth: '58ch',
                }}>{f.que}</p>
                <p style={{
                  fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65,
                  color: 'var(--text-primary)', fontWeight: 500, margin: 0, maxWidth: '58ch',
                }}>{f.remate}</p>
              </div>
            </div>
          </Revela>
        ))}
      </div>

      <Revela>
        <div style={{ marginTop: 64, maxWidth: '62ch' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3.4vw,38px)', fontWeight: 400,
            color: 'var(--text-primary)', margin: '0 0 14px', lineHeight: 1.15, letterSpacing: '-0.015em',
          }}>Y lo peor es que no te enteras.</h3>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65, color: 'var(--text-secondary)', margin: '0 0 12px' }}>
            No llega ninguna factura que diga «este mes has perdido seis clientes por no contestar». Solo notas que el mes ha ido flojo y no sabes muy bien por qué.
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65, color: 'var(--text-primary)', margin: 0 }}>
            Y ese cliente ya te había costado dinero: en anuncios, en portales o en años haciendo las cosas bien para que alguien te recomendara.
          </p>
        </div>
      </Revela>

      <Revela>
        <div id="calculadora" style={{
          scrollMarginTop: 80, marginTop: 48, padding: 'clamp(26px,4vw,48px)', background: 'var(--bg-surface)',
          border: '1px solid var(--border-soft)',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,34px)', fontWeight: 400,
            color: 'var(--text-primary)', margin: '0 0 8px', lineHeight: 1.15,
          }}>¿Cuánto es eso en tu negocio?</h3>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)',
            margin: '0 0 30px', maxWidth: '56ch',
          }}>Empieza por el teléfono, que es lo más fácil de contar. Mueve los tres mandos con tus cifras.</p>
          <Calculadora />
        </div>
      </Revela>
    </Seccion>
  )
}
