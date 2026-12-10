import { eur } from '../lib/formato'
import { Seccion, H2, Lead, Nota, Revela, irA } from '../ui/ui'
import { PRECIOS as P } from '../config'
import { track } from '../analytics'
import { useEffect, useRef, useState } from 'react'


const AUDITORIA = [
  ['Revisamos tu web', 'Por qué la gente se va sin escribirte.'],
  ['Hacemos de cliente', 'Te escribimos y llamamos, y medimos cuánto tardas.'],
  ['Te ponemos la cifra', 'Lo que se te escapa al mes, con tus números.'],
  ['Te damos el plan', 'Qué hacer primero, nos contrates o no.'],
]

type Plan = { nombre: string; para: string; precio: string; detalle: string; destacado?: boolean }
const BLOQUES: { paso: string; titulo: string; corto: string; planes: Plan[]; garantia: string }[] = [
  {
    paso: 'Paso 1', titulo: 'Web', corto: 'Web',
    planes: [
      { nombre: 'Esencial', para: 'Negocio local que necesita estar bien en Google', precio: eur(P.webEsencial), detalle: 'Una página, lista en 7 días' },
      { nombre: 'Profesional', para: 'Negocio con varios servicios que quiere presupuestos', precio: eur(P.webProfesional), detalle: 'Hasta 6 páginas, textos de venta, 15 días', destacado: true },
      { nombre: 'A medida', para: 'Tienda online, reservas o integraciones', precio: 'desde ' + eur(P.webMedidaDesde), detalle: 'Te damos el precio cerrado en la auditoría' },
    ],
    garantia: 'Si el primer diseño no te convence, te devolvemos la señal.',
  },
  {
    paso: 'Paso 2', titulo: 'Chat y WhatsApp', corto: 'Chat y WhatsApp',
    planes: [
      { nombre: 'Responde', para: 'Quieres que nadie se quede sin respuesta', precio: `${eur(P.chatRespuestaMes)}/mes`, detalle: `Alta ${eur(P.chatAlta)}. Chat en tu web y WhatsApp` },
      { nombre: 'Responde y sigue', para: 'Vendes algo que se piensa: coches, reformas, clínicas', precio: `${eur(P.chatSeguimientoMes)}/mes`, detalle: `Alta ${eur(P.chatAlta)}. Más seguimiento de 14 días`, destacado: true },
    ],
    garantia: 'Si un contacto tarda más de 60 segundos en recibir respuesta, ese mes no lo pagas.',
  },
  {
    paso: 'Paso 3', titulo: 'Agente de voz', corto: 'Voz',
    planes: [
      { nombre: 'Hasta 100 llamadas', para: 'Te llaman unas pocas veces al día', precio: `${eur(P.voz100Mes)}/mes`, detalle: `Alta ${eur(P.vozAlta)}` },
      { nombre: 'Hasta 300 llamadas', para: 'El teléfono no para', precio: `${eur(P.voz300Mes)}/mes`, detalle: `Alta ${eur(P.vozAlta)}`, destacado: true },
    ],
    garantia: 'Prueba de 30 días: si no te convence, te devolvemos la primera cuota.',
  },
]

export default function Oferta() {
  const [b, setB] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { track('ve-precio'); io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Seccion id="precios">
      <Revela>
        <H2 ancho="17ch">Empieza por una auditoría gratis. Sin compromiso de verdad.</H2>
        <Lead>Veinte minutos por videollamada. Sales con un plan, lo hagas con nosotros o no.</Lead>
      </Revela>

      <ol className="audit">
        {AUDITORIA.map(([t, d], i) => (
          <li key={t}>
            <span className="audit-n" aria-hidden>{i + 1}</span>
            <div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <a href="#cierre" onClick={irA('cierre')} className="btn btn-prim" style={{ marginTop: 26 }}>Pide tu auditoría gratis</a>

      <div ref={ref} style={{ marginTop: 'clamp(64px,9vh,96px)' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3.4vw,36px)', fontWeight: 400,
          lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 10px', letterSpacing: '-0.015em',
        }}>Y si después quieres que lo hagamos, esto cuesta.</h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 22px', maxWidth: '62ch' }}>
          Cada paso se contrata por separado. Sin permanencia: te quedas porque funciona.
        </p>

        <div className="seg" role="tablist" aria-label="Precios por servicio">
          {BLOQUES.map((x, k) => (
            <button key={x.paso} role="tab" id={`precio-${k}`} aria-selected={k === b} aria-controls="precio-panel" onClick={() => setB(k)}>
              <span className="n">{k + 1}</span>{x.corto}
            </button>
          ))}
        </div>
        <div className="precios">
          {[BLOQUES[b]].map(b => (
            <section key={b.paso} id="precio-panel" role="tabpanel" aria-labelledby={`precio-${BLOQUES.indexOf(b)}`} className="precio-bloque">
              <div className="planes">
                {b.planes.map(p => (
                  <div key={p.nombre} className={'plan' + (p.destacado ? ' plan-dest' : '')}>
                    <div className="plan-cab">
                      <strong>{p.nombre}</strong>
                      <span className="plan-precio">{p.precio}</span>
                    </div>
                    <p className="plan-para">{p.para}</p>
                    <p className="plan-det">{p.detalle}</p>
                  </div>
                ))}
              </div>
              <p className="garantia"><span aria-hidden>✓</span> {b.garantia}</p>
            </section>
          ))}
        </div>
        <Nota>Precios sin IVA. Las cuotas de chat y voz incluyen el consumo de la plataforma y el seguimiento mensual. Si superas el tramo de llamadas, te avisamos antes de cobrarte nada.</Nota>
      </div>
    </Seccion>
  )
}
