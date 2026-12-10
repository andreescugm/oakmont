import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { track } from '../analytics'

export const WRAP: CSSProperties = { maxWidth: 1140, margin: '0 auto', padding: '0 clamp(20px,5vw,56px)' }

export function Seccion({ id, children, tono = 'base', style }: {
  id?: string; children: ReactNode; tono?: 'base' | 'surface'; style?: CSSProperties
}) {
  const ref = useRef<HTMLElement>(null)
  // Retención: cuántas visitas llegan a cada sección.
  useEffect(() => {
    const el = ref.current
    if (!id || !el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { track('ve-seccion', { id }); io.disconnect() }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [id])
  return (
    <section ref={ref} id={id} style={{
      background: tono === 'surface' ? 'var(--bg-surface)' : 'var(--bg-base)',
      borderTop: '1px solid var(--border-subtle)', padding: 'clamp(72px,10vh,120px) 0',
      scrollMarginTop: 64, ...style,
    }}>
      <div style={WRAP}>{children}</div>
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, letterSpacing: '.02em',
      color: 'var(--accent-text)', margin: '0 0 16px',
    }}>{children}</p>
  )
}

export function H2({ children, ancho = '22ch', centro = false }: { children: ReactNode; ancho?: string; centro?: boolean }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 'clamp(30px,4.6vw,48px)', fontWeight: 400,
      lineHeight: 1.1, letterSpacing: '-0.022em', color: 'var(--text-primary)',
      margin: centro ? '0 auto 18px' : '0 0 18px', maxWidth: ancho, textWrap: 'balance',
      textAlign: centro ? 'center' : 'left',
    }}>{children}</h2>
  )
}

export function Lead({ children, ancho = '60ch' }: { children: ReactNode; ancho?: string }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)', fontSize: 'clamp(17.5px,2vw,20px)', lineHeight: 1.6,
      color: 'var(--text-secondary)', margin: '0 0 8px', maxWidth: ancho,
    }}>{children}</p>
  )
}

export function P({ children, ancho = '60ch', style }: { children: ReactNode; ancho?: string; style?: CSSProperties }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)', fontSize: 'clamp(16.5px,1.8vw,17.5px)', lineHeight: 1.65,
      color: 'var(--text-secondary)', margin: '0 0 14px', maxWidth: ancho, ...style,
    }}>{children}</p>
  )
}

export function Nota({ children }: { children: ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.65, color: 'var(--text-muted)',
      margin: '18px 0 0', maxWidth: '76ch',
    }}>{children}</p>
  )
}

/** Entrada al hacer scroll. Visible en reposo si el usuario reduce el movimiento. */
export function Revela({ children, retraso = 0, style }: { children: ReactNode; retraso?: number; style?: CSSProperties }) {
  const reducir = useReducedMotion()
  if (reducir) return <div style={style}>{children}</div>
  return (
    <m.div
      style={style}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: retraso, ease: [0.16, 1, 0.3, 1] }}
    >{children}</m.div>
  )
}

export const irA = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault()
  if (window.location.hash) history.replaceState(null, '', ' ')
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
