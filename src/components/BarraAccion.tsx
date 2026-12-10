import { useEffect, useState } from 'react'
import { track } from '../analytics'

/* Barra fija solo en móvil: el siguiente paso siempre a un pulgar de distancia.
   El texto cambia según lo que la persona está viendo. */

const TEXTOS: Record<string, string> = {
  problema: '¿Cuánto se te escapa a ti?',
  servicios: 'Te decimos por dónde empezar',
  demos: '¿Lo quieres en tu negocio?',
  portfolio: '¿Quieres una web así?',
  molde: 'Calidad sin precio de agencia',
  precios: 'Empieza sin pagar nada',
  preguntas: 'Lo que falte, en 20 minutos',
}

export default function BarraAccion() {
  const [visible, setVisible] = useState(false)
  const [texto, setTexto] = useState('Te decimos cuánto pierdes, gratis')

  useEffect(() => {
    let enCierre = false
    const actualizar = () => setVisible(window.scrollY > window.innerHeight * 0.9 && !enCierre)
    const ioCierre = new IntersectionObserver(([e]) => { enCierre = e.isIntersecting; actualizar() }, { threshold: 0.05 })
    const cierre = document.getElementById('cierre')
    if (cierre) ioCierre.observe(cierre)
    const ioSec = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting && TEXTOS[e.target.id]) setTexto(TEXTOS[e.target.id])
    }, { rootMargin: '-45% 0px -50% 0px' })
    Object.keys(TEXTOS).forEach(id => { const el = document.getElementById(id); if (el) ioSec.observe(el) })
    window.addEventListener('scroll', actualizar, { passive: true })
    actualizar()
    return () => { ioCierre.disconnect(); ioSec.disconnect(); window.removeEventListener('scroll', actualizar) }
  }, [])

  return (
    <div className={'barra-accion' + (visible ? ' on' : '')} aria-hidden={!visible}>
      <span className="barra-texto">{texto}</span>
      <a href="#cierre" className="btn btn-prim" tabIndex={visible ? 0 : -1}
        onClick={e => { e.preventDefault(); track('cta-barra'); document.getElementById('cierre')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
        Auditoría gratis
      </a>
    </div>
  )
}
