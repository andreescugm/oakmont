import { useState } from 'react'
import { LEAD_WEBHOOK_URL, LEAD_FALLBACK_EMAIL } from '../config'
import { leerOrigen, track } from '../analytics'

type Estado = 'idle' | 'enviando' | 'ok' | 'error'

/** Normaliza a 9 dígitos españoles. Devuelve null si no lo parece. */
function normalizar(bruto: string): string | null {
  const d = bruto.replace(/[^\d]/g, '').replace(/^0+/, '')
  const sin34 = d.startsWith('34') && d.length === 11 ? d.slice(2) : d
  return /^[6789]\d{8}$/.test(sin34) ? sin34 : null
}

interface Props {
  /** 'hero' es el de arriba del todo; 'inline' los repetidos por la página. */
  variante?: 'hero' | 'inline'
  id: string
}

export default function PhoneCapture({ variante = 'inline', id }: Props) {
  const [valor, setValor] = useState('')
  const [estado, setEstado] = useState<Estado>('idle')
  const [error, setError] = useState<string | null>(null)
  const grande = variante === 'hero'

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const tel = normalizar(valor)
    if (!tel) {
      setError('Escribe un móvil español de 9 dígitos.')
      setEstado('error')
      return
    }
    setError(null)
    setEstado('enviando')
    track('deja-numero')

    const origen = leerOrigen()
    const payload = {
      telefono: `+34${tel}`,
      origen: origen?.utm ?? {},
      procedencia: origen?.ref ?? 'directo',
      entrada: origen?.entrada ?? '/',
      enviado: new Date().toISOString(),
      _subject: `Contesta · nuevo número: +34${tel}`,
      _template: 'table',
      _captcha: 'false',
    }

    const destino = LEAD_WEBHOOK_URL || `https://formsubmit.co/ajax/${LEAD_FALLBACK_EMAIL}`

    try {
      const res = await fetch(destino, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(String(res.status))
      setEstado('ok')
    } catch {
      setEstado('error')
      setError('No ha salido. Prueba por WhatsApp y lo arreglamos.')
    }
  }

  if (estado === 'ok') {
    return (
      <div style={{
        background: 'var(--bg-raised)', border: '1px solid var(--copper-dim)',
        padding: grande ? '22px 26px' : '18px 20px',
      }}>
        <p style={{
          fontFamily: 'var(--font-caps)', fontSize: 8, fontWeight: 600, letterSpacing: 2.2,
          textTransform: 'uppercase', color: 'var(--copper-soft)', marginBottom: 8,
        }}>Número recibido</p>
        <p style={{
          fontFamily: 'var(--font-serif)', fontSize: grande ? 18 : 16, fontWeight: 300,
          lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0,
        }}>
          {LEAD_WEBHOOK_URL
            ? 'Te llamo en menos de 60 segundos. Coge el teléfono: quien habla es el agente.'
            : 'Te llamo enseguida y oirás al agente en la misma llamada.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor={id} style={{
        display: 'block', fontFamily: 'var(--font-caps)', fontSize: 7.5, fontWeight: 600,
        letterSpacing: 2.2, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 10,
      }}>
        Tu móvil
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <input
          id={id}
          name="telefono"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="600 000 000"
          value={valor}
          onChange={ev => { setValor(ev.target.value); if (estado === 'error') { setEstado('idle'); setError(null) } }}
          onFocus={() => track('pide-llamada')}
          aria-invalid={estado === 'error'}
          style={{
            flex: '1 1 190px', minWidth: 0,
            fontFamily: 'var(--font-sans)', fontSize: grande ? 19 : 17,
            padding: grande ? '17px 18px' : '15px 16px',
            background: 'var(--bg-base)', color: 'var(--text-primary)',
            border: `1px solid ${estado === 'error' ? 'var(--copper)' : 'var(--border-mid)'}`,
            borderRadius: 0, outlineOffset: 2,
          }}
        />
        <button
          type="submit"
          disabled={estado === 'enviando'}
          style={{
            flex: '1 1 190px', minWidth: 0,
            fontFamily: 'var(--font-caps)', fontSize: grande ? 9.5 : 8.5, fontWeight: 600,
            letterSpacing: 2.4, textTransform: 'uppercase',
            background: 'var(--copper)', color: '#fff', border: 'none',
            padding: grande ? '18px 26px' : '16px 22px',
            cursor: estado === 'enviando' ? 'wait' : 'pointer',
            opacity: estado === 'enviando' ? 0.65 : 1,
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => { if (estado !== 'enviando') (e.currentTarget as HTMLElement).style.background = '#a86830' }}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--copper)'}
        >
          {estado === 'enviando' ? 'Enviando…' : 'Que me llame ahora →'}
        </button>
      </div>

      <p style={{
        fontFamily: 'var(--font-serif)', fontSize: 13.5, fontStyle: 'italic',
        color: error ? 'var(--copper-soft)' : 'var(--text-muted)', marginTop: 11, marginBottom: 0,
      }}>
        {error ?? 'Sin formularios, sin reunión, sin tarjeta. Solo el teléfono.'}
      </p>
    </form>
  )
}
