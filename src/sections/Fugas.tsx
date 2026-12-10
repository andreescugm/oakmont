import Calculadora from '../components/Calculadora'
import { Seccion, H2, Lead, Revela, irA } from '../ui/ui'

const FUGAS = [
  {
    donde: 'En tu web',
    que: 'Entran, no entienden en cinco segundos qué haces ni cuánto cuesta, y se van. Si la web se hizo con prisas, por ejemplo con el Kit Digital, y nunca te ha traído un cliente, sabes de qué hablo.',
    paso: 'Lo arregla el paso 1',
  },
  {
    donde: 'En tus mensajes',
    que: 'Te escriben por la web o por WhatsApp a las once de la noche. Contestas a la mañana siguiente, con todo el cariño del mundo. Para entonces ya han hablado con otro.',
    paso: 'Lo arregla el paso 2',
  },
  {
    donde: 'En tu teléfono',
    que: 'Suena mientras atiendes a otro cliente. Cinco tonos y salta el buzón. Nadie deja mensaje en un buzón: cuelgan y llaman al siguiente.',
    paso: 'Lo arregla el paso 3',
  },
]

export default function Fugas() {
  return (
    <Seccion id="problema">
      <Revela>
        <H2 ancho="18ch">Tres sitios por donde se te escapan clientes que ya eran tuyos.</H2>
        <Lead>No es que no te busquen. Es que llegan hasta ti y algo falla en el último metro.</Lead>
      </Revela>

      <div style={{ marginTop: 44 }}>
        {FUGAS.map((f, i) => (
          <Revela key={f.donde} retraso={i * 0.06}>
            <div className="fuga">
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(23px,2.6vw,30px)', fontWeight: 400,
                color: 'var(--text-primary)', margin: 0, lineHeight: 1.2,
              }}>{f.donde}</h3>
              <div style={{ minWidth: 0 }}>
                <p style={{
                  fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65,
                  color: 'var(--text-secondary)', margin: '0 0 10px', maxWidth: '58ch',
                }}>{f.que}</p>
                <a href="#servicios" onClick={irA('servicios')} className="enlace" style={{
                  fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
                }}>{f.paso}</a>
              </div>
            </div>
          </Revela>
        ))}
      </div>

      <Revela>
        <div style={{
          marginTop: 72, padding: 'clamp(26px,4vw,48px)', background: 'var(--bg-surface)',
          border: '1px solid var(--border-soft)',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,34px)', fontWeight: 400,
            color: 'var(--text-primary)', margin: '0 0 8px', lineHeight: 1.15,
          }}>Ponle números a la fuga del teléfono.</h3>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)',
            margin: '0 0 30px', maxWidth: '56ch',
          }}>Mueve los tres mandos con las cifras de tu negocio.</p>
          <Calculadora />
        </div>
      </Revela>
    </Seccion>
  )
}
