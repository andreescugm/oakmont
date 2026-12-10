import { Seccion, H2, Lead, Revela } from '../ui/ui'
import imgMesa from '../assets/deliverable-tiempo.jpg'

const RAZONES = [
  { t: 'Solo hacemos esto.', d: 'Webs, chat y voz para pymes. No hacemos logos, ni redes, ni campañas. Lo repetimos tanto que lo hacemos rápido y bien.' },
  { t: 'Sin capas de por medio.', d: 'No hay director de cuentas, ni oficina en el centro, ni reuniones para preparar reuniones. Hablas con quien lo construye.' },
  { t: 'Días, no meses.', d: 'Una web profesional en 7 a 15 días. El chat y el agente de voz, funcionando en una semana.' },
  { t: 'Precio publicado.', d: 'Lo lees en esta página antes de hablar con nadie. Sin presupuesto a medida para lo que no es a medida.' },
  { t: 'Te seguimos después.', d: 'Cada mes revisamos qué ha entrado, qué se ha perdido y qué hay que ajustar. No desaparecemos al cobrar.' },
]

export default function Molde() {
  return (
    <Seccion id="molde" tono="surface">
      <Revela>
        <H2 ancho="20ch">Nos hicieron creer que lo bueno tenía que ser caro. No es verdad.</H2>
        <Lead>Una agencia cobra más porque tiene más gastos, no porque haga mejor tu web. Esto es lo que hacemos distinto para cobrar menos sin hacerlo peor.</Lead>
      </Revela>

      <div className="bento">
        <Revela style={{ gridArea: 'foto' }}>
          <figure className="bento-foto">
            <img src={imgMesa} alt="Escritorio con un reloj de latón y un cuaderno abierto" loading="lazy" width={1721} height={914} />
          </figure>
        </Revela>
        {RAZONES.map((r, i) => (
          <Revela key={r.t} retraso={i * 0.05} style={{ gridArea: `r${i}` }}>
            <div className="bento-celda">
              <h3>{r.t}</h3>
              <p>{r.d}</p>
            </div>
          </Revela>
        ))}
      </div>

      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,18px)', lineHeight: 1.65,
        color: 'var(--text-primary)', margin: '36px 0 0', maxWidth: '62ch',
      }}>
        Las ayudas del Kit Digital han servido a muchos negocios para tener su primera web. Si la tuya
        cumple, perfecto. Si no te trae clientes, lo vemos juntos en la auditoría y te decimos qué
        cambiaríamos, aunque no nos contrates.
      </p>
    </Seccion>
  )
}
