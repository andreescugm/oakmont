/** 1900 → "1.900 €". es-ES no agrupa los números de 4 cifras, así que se hace a mano. */
export const eur = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
