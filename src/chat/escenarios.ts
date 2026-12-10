import type { Escenario } from './tipos'

/** Cuota mensual a TIN 7,99 %, redondeada al euro. Misma fórmula que la web de la demo. */
const cuota = (capital: number, meses: number) => {
  const r = 0.0799 / 12
  return Math.round(capital * r / (1 - Math.pow(1 + r, -meses)))
}

/* Negocios ficticios. Cualquier parecido con uno real es casualidad,
   y la página lo dice junto a cada demo. */

export const RESTAURANTE: Escenario = {
  id: 'restaurante',
  negocio: 'Casa Lumbre',
  sector: 'Restaurante',
  iniciales: 'CL',
  inicio: 'hola',
  guion: ['Quiero reservar mesa', 'Somos 4', 'Este sábado', '21:30', 'Marta', '611 204 873'],
  nodos: {
    hola: {
      bot: () => ['Hola, soy el asistente de Casa Lumbre. ¿En qué te ayudo?'],
      opciones: [
        { label: '¿Qué tenéis de carta?', next: 'carta', claves: ['carta', 'menu', 'menú', 'comer', 'platos'] },
        { label: '¿A qué hora abrís?', next: 'horarios', claves: ['horario', 'abrís', 'abris', 'hora', 'abierto'] },
        { label: 'Quiero reservar mesa', next: 'personas', claves: ['reserv', 'mesa', 'cenar', 'comida'] },
      ],
    },
    carta: {
      bot: () => [
        'Lo que más se pide esta semana:',
        'Croquetas de jamón · 9 €\nPulpo a la brasa · 19 €\nArroz meloso de setas · 17 €\nTorrija caramelizada · 7 €',
        '¿Te reservo mesa?',
      ],
      opciones: [
        { label: 'Sí, resérvame', next: 'personas', claves: ['si', 'sí', 'reserv', 'vale'] },
        { label: '¿A qué hora abrís?', next: 'horarios', claves: ['horario', 'hora'] },
      ],
    },
    horarios: {
      bot: () => ['Abrimos de martes a domingo, de 13:00 a 16:00 y de 20:30 a 23:30. Los lunes cerramos.'],
      opciones: [
        { label: 'Quiero reservar mesa', next: 'personas', claves: ['reserv', 'mesa', 'si', 'sí'] },
        { label: '¿Qué tenéis de carta?', next: 'carta', claves: ['carta', 'menu', 'menú'] },
      ],
    },
    personas: {
      bot: () => ['Perfecto. ¿Para cuántas personas?'],
      opciones: [
        { label: 'Somos 2', next: 'dia', set: { personas: '2' }, claves: ['2', 'dos'] },
        { label: 'Somos 4', next: 'dia', set: { personas: '4' }, claves: ['4', 'cuatro'] },
        { label: 'Somos 6', next: 'dia', set: { personas: '6' }, claves: ['6', 'seis'] },
      ],
    },
    dia: {
      bot: () => ['¿Qué día te viene bien?'],
      opciones: [
        { label: 'Mañana', next: 'hora', set: { dia: 'mañana' }, claves: ['mañana', 'manana'] },
        { label: 'Este sábado', next: 'hora', set: { dia: 'este sábado' }, claves: ['sabado', 'sábado'] },
        { label: 'Este domingo', next: 'hora', set: { dia: 'este domingo' }, claves: ['domingo'] },
      ],
    },
    hora: {
      bot: d => [`Para ${d.personas} el ${d.dia} me quedan estas horas:`],
      opciones: [
        { label: '14:00', next: 'nombre', set: { hora: '14:00' }, claves: ['14', '2'] },
        { label: '21:00', next: 'nombre', set: { hora: '21:00' }, claves: ['21:00', '9'] },
        { label: '21:30', next: 'nombre', set: { hora: '21:30' }, claves: ['21:30', '930', 'nueve y media'] },
      ],
    },
    nombre: {
      bot: () => ['¿A nombre de quién la pongo?'],
      entrada: { campo: 'nombre', placeholder: 'Tu nombre', next: 'tel' },
    },
    tel: {
      bot: d => [`Gracias, ${d.nombre}. ¿Un móvil para mandarte la confirmación?`],
      entrada: { campo: 'tel', placeholder: 'Tu móvil', next: 'fin', tipo: 'tel' },
    },
    fin: {
      bot: d => [
        `Hecho. Mesa para ${d.personas} el ${d.dia} a las ${d.hora}, a nombre de ${d.nombre}.`,
        'Te acabo de mandar la confirmación por WhatsApp. ¡Nos vemos!',
      ],
      fin: true,
    },
  },
  notificacion: d => ({
    titulo: 'Nueva reserva · Casa Lumbre',
    lineas: [
      `${d.nombre ?? 'Cliente'} · ${d.personas ?? '-'} personas`,
      `${(d.dia ?? '').replace(/^\w/, c => c.toUpperCase())} a las ${d.hora ?? '-'}`,
      `Móvil: ${d.tel ?? '-'}`,
      'Origen: chat de la web',
    ],
    automatico: [
      'Confirmación enviada al cliente por WhatsApp',
      'Recordatorio programado 24 horas antes',
      'Reserva anotada en tu agenda',
    ],
  }),
}

export const CONCESIONARIO: Escenario = {
  id: 'concesionario',
  negocio: 'Albar Motor',
  sector: 'Concesionario',
  iniciales: 'AM',
  inicio: 'hola',
  guion: ['Un SUV para la familia', '¿Cuánto pagaría al mes?', 'Quiero probarlo', 'Sábado por la mañana', 'Javier', '622 918 400'],
  nodos: {
    hola: {
      bot: () => ['Hola, soy el asistente de Albar Motor. ¿Qué coche estás buscando?'],
      opciones: [
        { label: 'Un SUV para la familia', next: 'suv', set: { coche: 'Honda CR-V 1.6 i-DTEC (2016)', precio: '16900' }, claves: ['suv', 'familiar', 'grande', 'todoterreno'] },
        { label: 'Algo pequeño para ciudad', next: 'compacto', set: { coche: 'Volkswagen Polo 1.2 TSI (2017)', precio: '11400' }, claves: ['compacto', 'pequeño', 'ciudad', 'utilitario'] },
        { label: 'Un eléctrico', next: 'electrico', set: { coche: 'Tesla Model 3 Gran Autonomía (2021)', precio: '27900' }, claves: ['electrico', 'eléctrico', 'enchufable'] },
      ],
    },
    suv: {
      bot: () => [
        'Te enseño el que más se está moviendo:',
        'Honda CR-V Elegance · 2016 · 96.000 km\nDiésel, 5 plazas, garantía 24 meses\n16.900 €',
        '¿Qué quieres saber de él?',
      ],
      opciones: [
        { label: '¿Cuánto pagaría al mes?', next: 'financiacion', set: { interes: 'financiación' }, claves: ['financ', 'cuota', 'mes', 'plazos', 'pagar'] },
        { label: '¿Lo tenéis ya para verlo?', next: 'disponible', set: { interes: 'disponibilidad' }, claves: ['dispon', 'stock', 'ver', 'cuando'] },
        { label: 'Quiero probarlo', next: 'prueba', claves: ['prueba', 'probar', 'conducir'] },
      ],
    },
    compacto: {
      bot: () => [
        'Tengo uno que encaja muy bien en ciudad:',
        'Volkswagen Polo Advance · 2017 · 72.000 km\nGasolina, etiqueta C, garantía 24 meses\n11.400 €',
        '¿Qué quieres saber de él?',
      ],
      opciones: [
        { label: '¿Cuánto pagaría al mes?', next: 'financiacion', set: { interes: 'financiación' }, claves: ['financ', 'cuota', 'mes', 'plazos'] },
        { label: 'Quiero probarlo', next: 'prueba', claves: ['prueba', 'probar'] },
      ],
    },
    electrico: {
      bot: () => [
        'Este es el que más preguntan:',
        'Tesla Model 3 Gran Autonomía · 2021 · 38.000 km\n614 km de autonomía WLTP, etiqueta CERO\n27.900 €',
        '¿Qué quieres saber de él?',
      ],
      opciones: [
        { label: '¿Cuánto pagaría al mes?', next: 'financiacion', set: { interes: 'financiación' }, claves: ['financ', 'cuota', 'mes'] },
        { label: 'Quiero probarlo', next: 'prueba', claves: ['prueba', 'probar'] },
      ],
    },
    financiacion: {
      bot: d => [
        `Con 3.000 € de entrada te sale por unos ${cuota(Number(d.precio ?? 16900) - 3000, 72)} € al mes a 72 meses (TIN 7,99 %).`,
        'Es una simulación: la cuota final te la confirma un asesor según tu caso. ¿Quieres verlo en persona?',
      ],
      opciones: [
        { label: 'Quiero probarlo', next: 'prueba', claves: ['si', 'sí', 'prueba', 'ver', 'vale'] },
        { label: '¿Lo tenéis ya para verlo?', next: 'disponible', set: { interes: 'financiación y disponibilidad' }, claves: ['dispon'] },
      ],
    },
    disponible: {
      bot: () => ['Está en exposición y lo puedes ver esta misma semana. ¿Te reservo una prueba?'],
      opciones: [
        { label: 'Quiero probarlo', next: 'prueba', claves: ['si', 'sí', 'prueba', 'vale'] },
      ],
    },
    prueba: {
      bot: () => ['¿Cuándo te viene mejor pasar a probarlo?'],
      opciones: [
        { label: 'Jueves por la tarde', next: 'nombre', set: { prueba: 'jueves por la tarde' }, claves: ['jueves'] },
        { label: 'Sábado por la mañana', next: 'nombre', set: { prueba: 'sábado por la mañana' }, claves: ['sabado', 'sábado'] },
      ],
    },
    nombre: {
      bot: () => ['¿Cómo te llamas?'],
      entrada: { campo: 'nombre', placeholder: 'Tu nombre', next: 'tel' },
    },
    tel: {
      bot: d => [`Encantado, ${d.nombre}. ¿Un móvil para confirmarte la prueba?`],
      entrada: { campo: 'tel', placeholder: 'Tu móvil', next: 'fin', tipo: 'tel' },
    },
    fin: {
      bot: d => [
        `Listo, ${d.nombre}. Te dejo apuntado para el ${d.prueba ?? 'día que elegiste'}.`,
        'Un asesor te escribe por WhatsApp en un minuto para confirmarlo y resolver lo que necesites.',
      ],
      fin: true,
    },
  },
  notificacion: d => ({
    titulo: 'Lead caliente · Albar Motor',
    lineas: [
      `${d.nombre ?? 'Cliente'} · ${d.tel ?? '-'}`,
      `Interesado en: ${d.coche ?? '-'}`,
      d.interes ? `Ha preguntado por: ${d.interes}` : 'Ha pedido prueba directamente',
      `Prueba: ${d.prueba ?? '-'}`,
    ],
    automatico: [
      'WhatsApp al cliente en menos de un minuto',
      'Seguimiento programado: día 1, 3 y 7',
      'Aviso al comercial: quiere probarlo',
    ],
  }),
}
