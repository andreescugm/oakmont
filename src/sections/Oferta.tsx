import { eur } from '../lib/formato'
import { Seccion, H2, Lead, Nota, Revela, irA } from '../ui/ui'
import { PRECIOS as P } from '../config'
import { track } from '../analytics'
import { useEffect, useRef } from 'react'


const AUDITORIA = [
  ['Revisamos tu web', 'Velocidad, móvil, textos y por qué la gente se va sin escribirte.'],
  ['Hacemos de cliente', 'Te escribimos y te llamamos como lo haría uno de verdad, y medimos cuánto tardas en contestar.'],
  ['Te ponemos la cifra', 'Cuántos clientes se te escapan al mes y lo que valen, con tus números.'],
  ['Te damos el plan', 'Qué paso hacer primero y qué puedes arreglar tú solo, sin contratarnos.'],
]

type Plan = { nombre: string; para: string; precio: string; detalle: string; destacado?: boolean }
const BLOQUES: { paso: string; titulo: string; planes: Plan[]; garantia: string }[] = [
  {
    paso: 'Paso 1', titulo: 'Web',
    planes: [
      { nombre: 'Esencial', para: 'Negocio local que necesita estar bien en Google', precio: eur(P.webEsencial), detalle: 'Una página, lista en 7 días' },
      { nombre: 'Profesional', para: 'Negocio con varios servicios que quiere presupuestos', precio: eur(P.webProfesional), detalle: 'Hasta 6 páginas, textos de venta, 15 días', destacado: true },
      { nombre: 'A medida', para: 'Tienda online, reservas o integraciones', precio: 'desde ' + eur(P.webMedidaDesde), detalle: 'Te damos el precio cerrado en la auditoría' },
    ],
    garantia: 'Si el primer diseño no te convence, te devolvemos la señal.',
  },
  {
    paso: 'Paso 2', titulo: 'Chat y WhatsApp',
    planes: [
      { nombre: 'Responde', para: 'Quieres que nadie se quede sin respuesta', precio: `${eur(P.chatRespuestaMes)}/mes`, detalle: `Alta ${eur(P.chatAlta)}. Chat en tu web y WhatsApp` },
      { nombre: 'Responde y sigue', para: 'Vendes algo que se piensa: coches, reformas, clínicas', precio: `${eur(P.chatSeguimientoMes)}/mes`, detalle: `Alta ${eur(P.chatAlta)}. Más seguimiento de 14 días`, destacado: true },
    ],
    garantia: 'Si un contacto tarda más de 60 segundos en recibir respuesta, ese mes no lo pagas.',
  },
  {
    paso: 'Paso 3', titulo: 'Agente de voz',
    planes: [
      { nombre: 'Hasta 100 llamadas', para: 'Te llaman unas pocas veces al día', precio: `${eur(P.voz100Mes)}/mes`, detalle: `Alta ${eur(P.vozAlta)}` },
      { nombre: 'Hasta 300 llamadas', para: 'El teléfono no para', precio: `${eur(P.voz300Mes)}/mes`, detalle: `Alta ${eur(P.vozAlta)}`, destacado: true },
    ],
    garantia: 'Prueba de 30 días: si no te convence, te devolvemos la primera cuota.',
  },
]

export default function Oferta() {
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
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '22px 0 0', maxWidth: '62ch' }}>
        ¿Por qué gratis? Porque cuando ves tus números delante, la decisión es fácil. Y si no tiene sentido para ti, te lo decimos.
      </p>
      <a href="#cierre" onClick={irA('cierre')} className="btn btn-prim" style={{ marginTop: 26 }}>Pide tu auditoría gratis</a>

      <div ref={ref} style={{ marginTop: 'clamp(64px,9vh,96px)' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3.4vw,36px)', fontWeight: 400,
          lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 10px', letterSpacing: '-0.015em',
        }}>Y si después quieres que lo hagamos, esto cuesta.</h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 30px', maxWidth: '62ch' }}>
          Cada paso se contrata por separado. Sin permanencia en las cuotas mensuales: te quedas porque funciona.
        </p>

        <div className="precios">
          {BLOQUES.map(b => (
            <section key={b.paso} className="precio-bloque" aria-label={`${b.paso}: ${b.titulo}`}>
              <p className="peldano-n" style={{ margin: 0 }}>{b.paso}</p>
              <h4>{b.titulo}</h4>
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
