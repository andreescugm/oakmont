import { useState, useEffect, useRef } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'

import Nav from './components/Nav'
import WhatsAppFloat from './components/WhatsAppFloat'
import Landing from './components/Landing'
import Legal from './components/Legal'
import type { LegalPage } from './components/Legal'
import Footer from './components/Footer'
import BarraAccion from './components/BarraAccion'
import { capturarOrigen, cargarUmami, track } from './analytics'

const LEGALES = new Set<LegalPage>(['privacidad', 'cookies', 'terminos', 'aviso-legal'])

function esLegal(h: string): h is LegalPage {
  return LEGALES.has(h as LegalPage)
}

type Theme = 'dark' | 'light'

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try { return (localStorage.getItem('ao-theme') as Theme) || 'dark' } catch { return 'dark' }
  })
  const [scrollY, setScrollY] = useState(0)
  const [legal, setLegal] = useState<LegalPage | null>(null)
  const vueltaA = useRef(0)

  useEffect(() => { document.documentElement.className = theme }, [theme])

  const toggle = (t: Theme) => {
    setTheme(t)
    try { localStorage.setItem('ao-theme', t) } catch { /* nada */ }
  }

  // Medición: origen de la visita y carga de Umami, una sola vez.
  useEffect(() => {
    capturarOrigen()
    cargarUmami()
    track('llega')
  }, [])

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Enrutado por hash: solo para las páginas legales.
  useEffect(() => {
    const aplicar = () => {
      const h = window.location.hash.slice(1)
      setLegal(esLegal(h) ? h : null)
    }
    aplicar()
    window.addEventListener('hashchange', aplicar)
    return () => window.removeEventListener('hashchange', aplicar)
  }, [])

  useEffect(() => {
    if (legal) {
      vueltaA.current = window.scrollY
      window.scrollTo(0, 0)
    } else {
      window.scrollTo(0, vueltaA.current)
    }
  }, [legal])

  return (
    <LazyMotion features={domAnimation} strict>
      <WhatsAppFloat />
      <Nav theme={theme} onToggle={toggle} scrollY={scrollY} />

      {legal ? (
        <>
          <button
            onClick={() => { window.location.hash = '' }}
            style={{
              position: 'fixed', top: 90, left: 24, zIndex: 1001,
              fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
              background: 'var(--bg-raised)', color: 'var(--text-secondary)',
              border: '1px solid var(--border-mid)', padding: '10px 20px', cursor: 'pointer',
            }}
          >
            Volver
          </button>
          <main><Legal page={legal} /></main>
        </>
      ) : (
        <>
          <main><Landing /></main>
          <BarraAccion />
        </>
      )}

      <Footer />
    </LazyMotion>
  )
}
