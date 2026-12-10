import { Seccion, H2, Lead, Revela } from '../ui/ui'
import { track } from '../analytics'
import imgJB from '../assets/portfolio/javierbosco.jpg'
import imgAlbar from '../assets/portfolio/albar.jpg'
import imgCendra from '../assets/portfolio/cendra.jpg'

const WEBS = [
  {
    id: 'javierbosco', img: imgJB, nombre: 'Javier Bosco', sector: 'Inmobiliaria off-market de lujo', tipo: 'Proyecto real',
    hecho: 'Web en nueve idiomas con buscador de activos, encargos de búsqueda y captación de vendedores.',
    url: 'https://javierbosco.com/', destacado: true,
  },
  {
    id: 'albar', img: imgAlbar, nombre: 'Albar Motor', sector: 'Concesionario de seminuevos', tipo: 'Concepto navegable',
    hecho: 'Stock filtrable, ficha de cada coche, calculadora de cuota, tasación y el chat de la demo reservando pruebas.',
    url: '/demo/albar/',
  },
  {
    id: 'cendra', img: imgCendra, nombre: 'Cendra', sector: 'Restaurante de alta cocina', tipo: 'Concepto navegable',
    hecho: 'Carta en movimiento, reservas y un maître digital que contesta a cualquier hora.',
    url: '/demo/cendra/',
  },
]

export default function Portfolio() {
  return (
    <Seccion id="portfolio" tono="surface">
      <Revela>
        <H2 ancho="20ch">Webs que hemos diseñado. Ábrelas y navega.</H2>
        <Lead>No son capturas: son webs completas. Úsalas como si fueras su cliente.</Lead>
      </Revela>
      <div className="port-v2 swipe">
        {WEBS.map((w, i) => (
          <Revela key={w.id} retraso={i * 0.06} style={w.destacado ? { gridColumn: '1 / -1' } : undefined}>
            <a href={w.url} target="_blank" rel="noopener noreferrer" className={'pv' + (w.destacado ? ' pv-dest' : '')}
              onClick={() => track('abre-portfolio', { web: w.id })}>
              <span className="pv-img"><img src={w.img} alt={`Portada de la web de ${w.nombre}`} loading="lazy" width={1200} height={750} /></span>
              <span className="pv-pie">
                <span className="pv-tipo">{w.tipo}</span>
                <strong>{w.nombre}</strong>
                <small>{w.sector}</small>
                <span className="pv-hecho">{w.hecho}</span>
                <span className="enlace pv-abrir">Abrir la web</span>
              </span>
            </a>
          </Revela>
        ))}
      </div>
      <p className="swipe-pista" aria-hidden>Desliza para ver las tres</p>
    </Seccion>
  )
}
