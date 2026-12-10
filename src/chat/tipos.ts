export interface Datos {
  nombre?: string
  tel?: string
  personas?: string
  dia?: string
  hora?: string
  coche?: string
  precio?: string
  interes?: string
  prueba?: string
}

export interface Opcion {
  label: string
  next: string
  set?: Partial<Datos>
  /** palabras que, escritas a mano, eligen esta opción */
  claves?: string[]
}

export interface Nodo {
  bot: (d: Datos) => string[]
  opciones?: Opcion[]
  entrada?: { campo: keyof Datos; placeholder: string; next: string; tipo?: 'text' | 'tel' }
  fin?: boolean
}

export interface Notificacion {
  titulo: string
  lineas: string[]
  automatico: string[]
}

export interface Escenario {
  id: string
  negocio: string
  sector: string
  iniciales: string
  inicio: string
  nodos: Record<string, Nodo>
  notificacion: (d: Datos) => Notificacion
  /** respuestas que usa el modo automático del hero, en orden */
  guion: string[]
}
