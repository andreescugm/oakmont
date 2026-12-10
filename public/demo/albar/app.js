/* Albar Motor · demo de Contesta. Todo funciona en el navegador, sin servidor. */
(() => {
  const TIN = 0.0799
  const eur = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
  const km = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' km'
  const cuota = (capital, meses) => {
    if (capital <= 0) return 0
    const r = TIN / 12
    return capital * r / (1 - Math.pow(1 + r, -meses))
  }
  const desde = p => eur(cuota(p * 0.85, 72))
  const $ = s => document.querySelector(s)
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

  const COCHES = [
    { id: 'crv', img: 'honda-crv', marca: 'Honda', modelo: 'CR-V', version: '1.6 i-DTEC Elegance 4x2', tipo: 'SUV', anio: 2016, km: 96000, comb: 'Diésel', cambio: 'Manual', cv: 120, etiqueta: 'C', precio: 16900, equipo: ['Cámara trasera', 'Navegador', 'Bluetooth', 'Climatizador bizona', 'Sensores de aparcamiento'] },
    { id: 'polo', img: 'vw-polo', marca: 'Volkswagen', modelo: 'Polo', version: '1.2 TSI Advance', tipo: 'Compacto', anio: 2017, km: 72000, comb: 'Gasolina', cambio: 'Manual', cv: 90, etiqueta: 'C', precio: 11400, equipo: ['Pantalla táctil', 'Apple CarPlay', 'Control de crucero', 'Llantas 15"'] },
    { id: 'tesla', img: 'tesla-model-3', marca: 'Tesla', modelo: 'Model 3', version: 'Gran Autonomía AWD', tipo: 'Eléctrico', anio: 2021, km: 38000, comb: 'Eléctrico', cambio: 'Automático', cv: 440, etiqueta: 'CERO', precio: 27900, equipo: ['Autopilot', 'Techo panorámico', 'Asientos calefactados', '614 km WLTP', 'Bomba de calor'] },
    { id: 'camry', img: 'toyota-camry', marca: 'Toyota', modelo: 'Camry', version: '2.5 Hybrid Luxury', tipo: 'Berlina', anio: 2020, km: 61000, comb: 'Híbrido', cambio: 'Automático', cv: 218, etiqueta: 'ECO', precio: 26400, equipo: ['Cuero', 'Head-up display', 'JBL', 'Control de crucero adaptativo'] },
    { id: 'bmw4', img: 'bmw-serie4', marca: 'BMW', modelo: 'Serie 4 Coupé', version: '420d M Sport', tipo: 'Coupé', anio: 2018, km: 83000, comb: 'Diésel', cambio: 'Automático', cv: 190, etiqueta: 'C', precio: 24900, equipo: ['Paquete M', 'Faros LED', 'Navegador Professional', 'Asientos deportivos'] },
    { id: 'rrs', img: 'range-rover-sport', marca: 'Land Rover', modelo: 'Range Rover Sport', version: '3.0 SDV6 HSE', tipo: 'SUV', anio: 2019, km: 68000, comb: 'Diésel', cambio: 'Automático', cv: 306, etiqueta: 'C', precio: 44900, equipo: ['Tracción total', 'Suspensión neumática', 'Meridian', 'Techo panorámico', 'Cámara 360°'] },
    { id: 'gle', img: 'mercedes-gle-coupe', marca: 'Mercedes-Benz', modelo: 'GLE Coupé', version: '350 d 4MATIC AMG Line', tipo: 'SUV', anio: 2020, km: 54000, comb: 'Diésel', cambio: 'Automático', cv: 272, etiqueta: 'C', precio: 58900, equipo: ['AMG Line', 'MBUX', 'Burmester', 'Airmatic', 'Cámara 360°'] },
    { id: 'pana', img: 'porsche-panamera', marca: 'Porsche', modelo: 'Panamera', version: '4 E-Hybrid', tipo: 'Berlina', anio: 2018, km: 59000, comb: 'Híbrido enchufable', cambio: 'Automático', cv: 462, etiqueta: 'CERO', precio: 69900, equipo: ['Sport Chrono', 'Bose', 'Suspensión neumática', 'Faros matriciales'] },
    { id: 'm5', img: 'bmw-m5', marca: 'BMW', modelo: 'M5', version: 'Competition xDrive', tipo: 'Berlina', anio: 2019, km: 41000, comb: 'Gasolina', cambio: 'Automático', cv: 625, etiqueta: 'C', precio: 79900, equipo: ['Paquete Competition', 'Frenos carbocerámicos', 'Bowers & Wilkins', 'Head-up display'] },
  ]

  /* ── stock: filtros, orden y tarjetas ── */
  const TIPOS = ['Todos', 'SUV', 'Berlina', 'Compacto', 'Eléctrico', 'Coupé']
  const estado = { tipo: '', max: 0, orden: 'precio-asc' }
  const filtrados = () => COCHES
    .filter(c => (!estado.tipo || c.tipo === estado.tipo) && (!estado.max || c.precio <= estado.max))
    .sort((a, b) => estado.orden === 'precio-asc' ? a.precio - b.precio : estado.orden === 'precio-desc' ? b.precio - a.precio : a.km - b.km)

  const filtros = $('#filtros')
  filtros.innerHTML = TIPOS.map(t => `<button class="chip" type="button" data-t="${t === 'Todos' ? '' : t}" aria-pressed="${t === 'Todos'}">${t}</button>`).join('') +
    `<label class="orden" for="orden">Ordenar <select id="orden"><option value="precio-asc">Precio: de menor a mayor</option><option value="precio-desc">Precio: de mayor a menor</option><option value="km">Menos kilómetros</option></select></label>`
  filtros.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return
    estado.tipo = b.dataset.t; pintar()
  })
  $('#orden').addEventListener('change', e => { estado.orden = e.target.value; pintar() })

  const etq = c => c.etiqueta === 'CERO' ? '<span class="badge cero">Etiqueta CERO</span>' : c.etiqueta === 'ECO' ? '<span class="badge eco">Etiqueta ECO</span>' : ''
  function pintar() {
    filtros.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === estado.tipo)))
    const lista = filtrados()
    $('#cuenta').textContent = `${lista.length} ${lista.length === 1 ? 'coche' : 'coches'}${estado.tipo ? ' · ' + estado.tipo : ''}${estado.max ? ' · hasta ' + eur(estado.max) : ''}`
    $('#grid').innerHTML = lista.length ? lista.map(c => `
      <button class="card" type="button" data-id="${c.id}" aria-label="${esc(c.marca + ' ' + c.modelo)}, ${eur(c.precio)}. Ver ficha">
        <div class="card-img"><img src="img/${c.img}-sm.webp" alt="" loading="lazy" width="760" height="507">${etq(c)}</div>
        <div class="card-b">
          <h3>${esc(c.marca)} ${esc(c.modelo)}</h3>
          <span class="v">${esc(c.version)}</span>
          <div class="specs"><span>${c.anio}</span><span>${km(c.km)}</span><span>${c.comb}</span><span>${c.cambio}</span></div>
          <div class="precio"><b>${eur(c.precio)}</b><small>o desde ${desde(c.precio)}/mes</small></div>
        </div>
      </button>`).join('')
      : `<div class="vacio">No hay coches con esos filtros ahora mismo. <button class="chip" type="button" id="reset" style="margin-left:8px">Ver todos</button></div>`
    const r = $('#reset'); if (r) r.onclick = () => { estado.tipo = ''; estado.max = 0; pintar() }
  }

  /* ── buscador del hero ── */
  const bTipo = $('#b-tipo'), bPrecio = $('#b-precio'), bGo = $('#b-go')
  const contar = () => {
    const n = COCHES.filter(c => (!bTipo.value || c.tipo === bTipo.value) && (!bPrecio.value || c.precio <= +bPrecio.value)).length
    bGo.textContent = n ? `Ver ${n} ${n === 1 ? 'coche' : 'coches'}` : 'Ver todo el stock'
  }
  bTipo.addEventListener('change', contar); bPrecio.addEventListener('change', contar)
  $('#buscador').addEventListener('submit', e => {
    e.preventDefault()
    estado.tipo = bTipo.value; estado.max = +bPrecio.value || 0
    if (!filtrados().length) { estado.tipo = ''; estado.max = 0 }
    pintar(); $('#stock').scrollIntoView({ behavior: 'smooth' })
  })
  $('#kicker-n').textContent = `${COCHES.length} coches disponibles hoy`

  /* ── ficha ── */
  const ficha = $('#ficha')
  function abrirFicha(id) {
    const c = COCHES.find(x => x.id === id); if (!c) return
    const entrada = Math.round(c.precio * 0.15 / 500) * 500
    ficha.innerHTML = `
      <button class="cerrar" type="button" aria-label="Cerrar la ficha">×</button>
      <div class="ficha-g">
        <img src="img/${c.img}.webp" alt="${esc(c.marca + ' ' + c.modelo)}" width="1400" height="933">
        <div class="ficha-b">
          <div><span class="v" style="color:var(--muted)">${esc(c.marca)} · ${c.tipo}</span><h2 id="ficha-t">${esc(c.modelo)}</h2><span style="color:var(--muted)">${esc(c.version)}</span></div>
          <b style="font-size:34px;font-weight:800;font-stretch:112%">${eur(c.precio)}</b>
          <table><tbody>
            <tr><td>Año</td><td>${c.anio}</td></tr><tr><td>Kilómetros</td><td>${km(c.km)}</td></tr>
            <tr><td>Combustible</td><td>${c.comb}</td></tr><tr><td>Cambio</td><td>${c.cambio}</td></tr>
            <tr><td>Potencia</td><td>${c.cv} CV</td></tr><tr><td>Etiqueta DGT</td><td>${c.etiqueta}</td></tr>
            <tr><td>Garantía</td><td>24 meses</td></tr>
          </tbody></table>
          <div class="equipo">${c.equipo.map(x => `<span>${esc(x)}</span>`).join('')}</div>
          <div class="ficha-cuota">Con ${eur(entrada)} de entrada: <b>${eur(cuota(c.precio - entrada, 72))}/mes</b> a 72 meses</div>
          <button class="btn btn-a" type="button" data-prueba="${c.id}">Reservar una prueba</button>
        </div>
      </div>`
    ficha.showModal()
  }
  ficha.addEventListener('click', e => {
    if (e.target === ficha || e.target.closest('.cerrar')) ficha.close()
    const p = e.target.closest('[data-prueba]')
    if (p) { const c = COCHES.find(x => x.id === p.dataset.prueba); ficha.close(); chat.abrir({ coche: `${c.marca} ${c.modelo} (${c.anio})`, precio: c.precio }, 'prueba') }
  })
  document.addEventListener('click', e => {
    const card = e.target.closest('[data-id]')
    if (card && !ficha.contains(card)) abrirFicha(card.dataset.id)
  })

  /* ── financiación ── */
  const fP = $('#f-precio'), fE = $('#f-entrada'), PLAZOS = [36, 48, 60, 72, 84]
  let plazo = 72
  $('#plazos').innerHTML = PLAZOS.map(m => `<button class="chip" type="button" data-m="${m}" aria-pressed="${m === plazo}">${m} meses</button>`).join('')
  $('#plazos').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { plazo = +b.dataset.m; calc() } })
  function calc() {
    if (+fE.value > +fP.value * 0.6) fE.value = Math.floor(fP.value * 0.6 / 500) * 500
    $('#o-precio').textContent = eur(+fP.value); $('#o-entrada').textContent = eur(+fE.value); $('#o-plazo').textContent = plazo + ' meses'
    $('#plazos').querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === plazo)))
    $('#o-cuota').textContent = eur(cuota(fP.value - fE.value, plazo))
  }
  fP.addEventListener('input', calc); fE.addEventListener('input', calc)

  /* ── tasación ── */
  const anio = $('#t-anio'), y = new Date().getFullYear()
  for (let i = y; i >= y - 20; i--) anio.insertAdjacentHTML('beforeend', `<option>${i}</option>`)
  $('#f-tasa').addEventListener('submit', e => {
    e.preventDefault()
    const err = $('#t-err'), v = id => $(id).value.trim()
    const fallo = !v('#t-marca') || !v('#t-modelo') ? 'Dinos la marca y el modelo.' : !v('#t-anio') ? 'Elige el año.' : !/^\d{1,7}$/.test(v('#t-km').replace(/\./g, '')) ? 'Escribe los kilómetros en números.' : !/^(\+?34)?[6789]\d{8}$/.test(v('#t-tel').replace(/\s/g, '')) ? 'Revisa el móvil: 9 cifras.' : ''
    if (fallo) { err.textContent = fallo; err.hidden = false; return }
    e.target.innerHTML = `<div class="ok" role="status"><b>Recibido.</b>Te llamamos en menos de 24 horas con una oferta por tu ${esc(v('#t-marca'))} ${esc(v('#t-modelo'))}. (En esta demo no se envía nada.)</div>`
  })

  /* ── chat de ventas: el mismo guion que la demo de andreescuoakmont.com ── */
  const NODOS = {
    hola: { bot: () => ['Hola, soy el asistente de Albar Motor. ¿Qué coche estás buscando?'], ops: [
      ['Un SUV para la familia', 'suv', { coche: 'Honda CR-V 1.6 i-DTEC (2016)', precio: 16900 }, ['suv', 'familia', 'grande']],
      ['Algo pequeño para ciudad', 'compacto', { coche: 'Volkswagen Polo 1.2 TSI (2017)', precio: 11400 }, ['pequeño', 'ciudad', 'compacto']],
      ['Un eléctrico', 'electrico', { coche: 'Tesla Model 3 Gran Autonomía (2021)', precio: 27900 }, ['electr', 'enchuf']]] },
    suv: { bot: () => ['Te enseño el que más se está moviendo:', 'Honda CR-V Elegance · 2016 · 96.000 km\nDiésel, 5 plazas, garantía 24 meses\n16.900 €', '¿Qué quieres saber de él?'], ops: [['¿Cuánto pagaría al mes?', 'fin_', {}, ['mes', 'cuota', 'financ']], ['Quiero probarlo', 'prueba', {}, ['prueba', 'probar']]] },
    compacto: { bot: () => ['Tengo uno que encaja muy bien en ciudad:', 'Volkswagen Polo Advance · 2017 · 72.000 km\nGasolina, etiqueta C, garantía 24 meses\n11.400 €', '¿Qué quieres saber de él?'], ops: [['¿Cuánto pagaría al mes?', 'fin_', {}, ['mes', 'cuota', 'financ']], ['Quiero probarlo', 'prueba', {}, ['prueba', 'probar']]] },
    electrico: { bot: () => ['Este es el que más preguntan:', 'Tesla Model 3 Gran Autonomía · 2021 · 38.000 km\n614 km de autonomía WLTP, etiqueta CERO\n27.900 €', '¿Qué quieres saber de él?'], ops: [['¿Cuánto pagaría al mes?', 'fin_', {}, ['mes', 'cuota', 'financ']], ['Quiero probarlo', 'prueba', {}, ['prueba', 'probar']]] },
    fin_: { bot: d => [`Con 3.000 € de entrada te sale por unos ${eur(cuota(d.precio - 3000, 72))} al mes a 72 meses (TIN 7,99 %).`, 'Es una simulación: la cuota final te la confirma un asesor. ¿Quieres verlo en persona?'], ops: [['Quiero probarlo', 'prueba', {}, ['si', 'sí', 'prueba', 'vale']]] },
    prueba: { bot: d => [`Perfecto${d.coche ? ', te reservo el ' + d.coche : ''}. ¿Cuándo te viene mejor pasar?`], ops: [['Jueves por la tarde', 'nombre', { prueba: 'jueves por la tarde' }, ['jueves']], ['Sábado por la mañana', 'nombre', { prueba: 'sábado por la mañana' }, ['sábado', 'sabado']]] },
    nombre: { bot: () => ['¿Cómo te llamas?'], campo: 'nombre', next: 'tel' },
    tel: { bot: d => [`Encantado, ${d.nombre}. ¿Un móvil para confirmarte la prueba?`], campo: 'tel', next: 'fin' },
    fin: { bot: d => [`Listo, ${d.nombre}. Te dejo apuntado para el ${d.prueba}.`, 'Un asesor te escribe por WhatsApp en un minuto para confirmarlo.'], fin: true },
  }
  const chat = (() => {
    const caja = $('#chat'), msgs = $('#chat-m'), btn = $('#chat-btn'), input = $('#chat-i')
    let d = {}, nodo = null, iniciado = false, ocupado = false
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
    const espera = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms))
    const burbuja = (t, cls) => { const b = document.createElement('div'); b.className = 'b ' + cls; b.textContent = t; msgs.appendChild(b); msgs.scrollTop = msgs.scrollHeight }
    async function ir(id) {
      ocupado = true; nodo = NODOS[id]; msgs.querySelector('.ops')?.remove()
      for (const t of nodo.bot(d)) {
        const ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<span></span><span></span><span></span>'; msgs.appendChild(ty); msgs.scrollTop = msgs.scrollHeight
        await espera(500 + Math.min(t.length * 12, 900)); ty.remove(); burbuja(t, 'bot')
      }
      if (nodo.fin) { await espera(600); burbuja(`Aviso enviado al comercial: ${d.nombre} quiere probar el ${d.coche ?? 'coche'} el ${d.prueba}.`, 'sis') }
      if (nodo.ops) {
        const o = document.createElement('div'); o.className = 'ops'
        nodo.ops.forEach(([label]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => elegir(label); o.appendChild(b) })
        msgs.appendChild(o); msgs.scrollTop = msgs.scrollHeight
      }
      input.placeholder = nodo.campo === 'tel' ? 'Tu móvil' : nodo.campo ? 'Tu nombre' : 'Escribe o elige una opción'
      input.type = nodo.campo === 'tel' ? 'tel' : 'text'
      ocupado = false
    }
    function elegir(label) {
      const op = nodo.ops.find(o => o[0] === label); if (!op || ocupado) return
      burbuja(label, 'yo'); Object.assign(d, op[2]); ir(op[1])
    }
    $('#chat-f').addEventListener('submit', e => {
      e.preventDefault(); const t = input.value.trim(); if (!t || ocupado || !nodo) return
      input.value = ''
      if (nodo.campo) { burbuja(t, 'yo'); d[nodo.campo] = t; ir(nodo.next); return }
      if (nodo.ops) {
        const bajo = t.toLowerCase(), op = nodo.ops.find(o => o[0].toLowerCase() === bajo || o[3].some(k => bajo.includes(k)))
        if (op) { elegir(op[0]); return }
      }
      burbuja(t, 'yo')
      burbuja(nodo.fin ? 'Hecho. Si necesitas algo más, escríbeme cuando quieras.' : 'En esta demo te guío con las opciones de abajo. En un concesionario real lo entrenamos con su stock y sus preguntas.', 'bot')
    })
    const mostrar = v => { caja.classList.toggle('open', v); btn.setAttribute('aria-expanded', String(v)); if (v) input.focus({ preventScroll: true }) }
    btn.onclick = () => { const v = !caja.classList.contains('open'); mostrar(v); if (v && !iniciado) { iniciado = true; ir('hola') } }
    $('#chat-x').onclick = () => mostrar(false)
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && caja.classList.contains('open') && !ficha.open) mostrar(false) })
    return {
      abrir(datos, desdeNodo) { mostrar(true); msgs.innerHTML = ''; d = { ...datos }; iniciado = true; burbuja(`Quiero probar el ${datos.coche}`, 'yo'); ir(desdeNodo) },
    }
  })()

  pintar(); contar(); calc()
})()
