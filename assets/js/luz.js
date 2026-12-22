(() => {
  'use strict';
  const HORA = 3600e3;
  // Medias orientativas; `noche`: tiene sentido ponerlo de madrugada (lleva temporizador).
  const APARATOS = {
    termo: { n: 'Termo', e: '🚿', kwh: 3.9, h: 2, noche: true, p: 'La media es para calentar 75 litros de 15 a 60 °C.' },
    coche: { n: 'Coche eléctrico', e: '🚗', kwh: 15, h: 4, noche: true, p: 'Pon lo que quieres cargar y lo que tarda tu cargador.' },
    secadora: { n: 'Secadora', e: '🌀', kwh: 1.8, h: 2, noche: false, p: 'La etiqueta dice los kWh por 100 secados: divídelo entre 100.' },
    horno: { n: 'Horno', e: '🥧', kwh: 1, h: 1, noche: false, p: 'La etiqueta dice los kWh por ciclo.' },
    lavadora: { n: 'Lavadora', e: '👕', kwh: 0.8, h: 2, noche: false, p: 'La etiqueta dice los kWh por 100 lavados: divídelo entre 100.' },
    lavavajillas: { n: 'Lavavajillas', e: '🍽️', kwh: 0.9, h: 3, noche: false, p: 'La etiqueta dice los kWh por 100 lavados: divídelo entre 100.' }
  };
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  const leer = () => { try { return JSON.parse(localStorage.getItem('luz')) || {}; } catch { return {}; } };
  const guardar = () => { try { localStorage.setItem('luz', JSON.stringify(ajustes)); } catch { /* sin almacenamiento */ } };
  const fmt = o => { const f = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hourCycle: 'h23', ...o }); return t => f.format(t); };
  const hhmm = fmt({ hour: 'numeric', minute: '2-digit' }), horaDe = (f => t => +f(t))(fmt({ hour: 'numeric' }));
  const diaF = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }), diaDe = t => diaF.format(t);
  const dinero = x => { const c = Math.round(x * 100); return c < 100 ? `${c} ${c === 1 ? 'céntimo' : 'céntimos'}` : x.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }); };

  let precios = [];
  const ajustes = leer(), filas = {}, grupos = {};
  const datos = id => ({ ...APARATOS[id], ...ajustes[id] });

  // Cada hora se compara con las demás de su mismo día: tercio de abajo, barata; tercio de arriba, cara.
  function clasificar() {
    for (const d of new Set(precios.map(p => p.d))) {
      const ps = precios.filter(p => p.d === d), v = ps.map(p => p.v), min = Math.min(...v), r = Math.max(...v) - min;
      ps.forEach(p => { const x = r ? (p.v - min) / r : 0.5; p.nivel = x <= 1 / 3 ? 'barata' : x >= 2 / 3 ? 'cara' : 'normal'; });
    }
  }
  // Coste de empezar en `ini`, repartiendo el gasto por igual. null si faltan precios.
  function coste(ini, a) {
    const fin = ini + a.h * HORA; let total = 0, cubierto = 0;
    for (const p of precios) {
      const ms = Math.min(fin, p.t + HORA) - Math.max(ini, p.t);
      if (ms > 0) { total += p.v * a.kwh * ms / (a.h * HORA); cubierto += ms; }
    }
    return Math.abs(cubierto - a.h * HORA) < 1000 ? total : null;
  }
  const deDia = (ini, a) => { const fin = ini + a.h * HORA; return diaDe(ini) === diaDe(fin) && horaDe(ini) >= 8 && (horaDe(fin) < 23 || hhmm(fin) === '23:00'); };
  const cuando = (t, ya) => (diaDe(t) === diaDe(ya) ? 'hoy' : 'mañana') + ` a las ${hhmm(t)}`;

  const faltaManana = ya => horaDe(ya) >= 21 ? 'El precio de mañana aún no ha salido' : 'El precio de mañana sale sobre las 20:30';

  function pintarYa(ya) {
    const caja = $('luz-ya'), p = precios.find(x => ya >= x.t && ya < x.t + HORA);
    caja.replaceChildren();
    if (!p) { caja.append(el('p', '', 'No tengo el precio de esta hora. Prueba dentro de un rato.')); return; }
    caja.dataset.nivel = p.nivel;
    caja.append(el('p', '', 'Ahora mismo está'), el('p', 'luz-gorda', p.nivel === 'normal' ? 'Normal' : p.nivel === 'cara' ? 'Cara' : 'Barata'));
    let t;
    if (p.nivel === 'barata') {
      const fin = precios.find(x => x.t > ya && x.nivel !== 'barata');
      t = fin ? `Aprovecha: dura hasta las ${hhmm(fin.t)}.` : 'Aprovecha.';
    } else {
      const s = precios.find(x => x.t > ya && x.nivel === 'barata' && horaDe(x.t) >= 8 && horaDe(x.t) < 23);
      const n = precios.find(x => x.t > ya && x.nivel === 'barata');
      const b = p.nivel === 'cara' && precios.find(x => x.t > ya && x.nivel === 'normal');
      t = s ? `De día, estará barata ${cuando(s.t, ya)}.` : n ? `Estará barata ${cuando(n.t, ya)}.` : b ? `Baja un poco ${cuando(b.t, ya)}.` : `${faltaManana(ya)}.`;
    }
    caja.append(el('p', '', t));
  }

  // Reparte cada aparato en su grupo; el detalle (gasto y dinero) solo se ve al tocarlo.
  function pintarFila(id, ya) {
    const a = datos(id), f = filas[id], ahora = coste(ya, a), mio = ajustes[id] && (ajustes[id].kwh || ajustes[id].h);
    const ops = precios.filter(p => p.t >= ya && (a.noche || deDia(p.t, a))).map(p => ({ t: p.t, c: coste(p.t, a) })).filter(o => o.c !== null);
    const m = ops.reduce((x, o) => (!x || o.c < x.c - 1e-9 ? o : x), null), gana = m && ahora !== null ? Math.round((ahora - m.c) * 100) : 0;
    let grupo, h = '', d = `${mio ? 'El tuyo' : 'De media'} gasta ${a.kwh.toLocaleString('es-ES')} kWh.`;
    if (ahora !== null) d += ` Ponerlo ahora cuesta ${dinero(ahora)}.`;
    if (ahora === null && !m) { grupo = 'falta'; }
    else if (ahora === null || gana >= 10) { grupo = 'espera'; h = cuando(m.t, ya); d += ` Si esperas, ${dinero(m.c)}.`; }
    else { grupo = 'ya'; d += gana > 0 ? ` Esperar solo te ahorra ${dinero(gana / 100)}.` : ' Esperar no te ahorra nada.'; }
    f.h.textContent = h; f.d.textContent = d;
    if (f.det.parentNode !== grupos[grupo].lista) grupos[grupo].lista.append(f.det);
  }

  function pintarDias(ya) {
    const g = $('luz-graf'); g.replaceChildren();
    for (const d of new Set(precios.map(p => p.d))) {
      const ps = precios.filter(p => p.d === d), max = Math.max(...ps.map(p => p.v), 0.01), b = el('div', 'luz-barras');
      ps.forEach(p => {
        const i = el('i'); i.dataset.nivel = p.nivel; i.style.height = Math.max(3, p.v / max * 100) + '%';
        i.title = `${hhmm(p.t)}: ${p.nivel}, ${p.v.toLocaleString('es-ES', { maximumFractionDigits: 3 })} €/kWh`;
        if (p.t + HORA <= ya) i.classList.add('pasada'); if (ya >= p.t && ya < p.t + HORA) i.classList.add('ya');
        b.append(i);
      });
      const horas = ps.filter(p => p.nivel === 'barata').map(p => hhmm(p.t)).join(', ');
      b.setAttribute('role', 'img'); b.setAttribute('aria-label', `Horas baratas: ${horas}`);
      const eje = el('div', 'luz-eje'); eje.setAttribute('aria-hidden', 'true');
      ['0 h', '6 h', '12 h', '18 h', '24 h'].forEach(x => eje.append(el('span', '', x)));
      g.append(el('h2', '', d === diaDe(ya) ? 'Hoy, hora a hora' : 'Mañana, hora a hora'), b, eje);
    }
    g.hidden = false;
  }
  function pintar() {
    if (!precios.length) return;
    const ya = Date.now(); pintarYa(ya); pintarDias(ya); Object.keys(APARATOS).forEach(id => pintarFila(id, ya));
    grupos.falta.titulo.textContent = faltaManana(ya);
    Object.values(grupos).forEach(g => { g.caja.hidden = !g.lista.children.length; });
  }

  for (const [k, t] of [['ya', 'Ponlo ya'], ['espera', 'Mejor espera'], ['falta', '']]) {
    const caja = el('section', 'luz-grupo'), titulo = el('h2', '', t), lista = el('div', 'luz-lista');
    caja.dataset.grupo = k; caja.hidden = true; caja.append(titulo, lista); $('luz-filas').append(caja); grupos[k] = { caja, titulo, lista };
  }
  for (const id of Object.keys(APARATOS)) {
    const a = datos(id), det = el('details'), s = el('summary'), h = el('span', 'h'), d = el('p', 'todo luz-det'), c = el('div', 'luz-campos');
    const ico = el('span', 'i', a.e); ico.setAttribute('aria-hidden', 'true');
    s.append(ico, el('span', 'n', a.n), h);
    c.append(d);
    const cambia = (k, v) => { ajustes[id] = { ...ajustes[id], [k]: v }; guardar(); pintar(); };
    [['Gasta (kWh)', 'kwh', 0.1, 100, 0.1], ['Tarda (horas)', 'h', 0.5, 12, 0.5]].forEach(([t, k, min, max, step]) => {
      const l = el('label', '', t), i = el('input'); Object.assign(i, { type: 'number', min, max, step, value: a[k] });
      i.onchange = () => { const v = parseFloat(i.value); if (v >= min && v <= max) cambia(k, v); else i.value = datos(id)[k]; };
      l.append(i); c.append(l);
    });
    const l = el('label', 'todo'), k = el('input'); k.type = 'checkbox'; k.checked = a.noche; k.onchange = () => cambia('noche', k.checked);
    l.append(k, 'También de madrugada'); c.append(l, el('p', 'todo', a.p)); det.append(s, c);
    filas[id] = { det, h, d };
  }

  async function cargar() {
    const ya = Date.now(), url = 'https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real?time_trunc=hour'
      + `&start_date=${diaDe(ya)}T00:00&end_date=${diaDe(ya + 24 * HORA)}T23:59`;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!r.ok) throw new Error(r.status);
      const v = (await r.json()).included.find(x => x.id === '1001').attributes.values;
      const ps = v.map(x => ({ t: Date.parse(x.datetime), v: x.value / 1000 })).filter(p => p.t && isFinite(p.v)).sort((x, y) => x.t - y.t);
      if (!ps.length) throw new Error('vacío');
      ps.forEach(p => { p.d = diaDe(p.t); }); precios = ps; clasificar(); pintar();
    } catch {
      if (!precios.length) $('luz-ya').replaceChildren(el('p', '', 'Red Eléctrica no contesta. Prueba dentro de un rato.'));
    }
  }
  cargar(); setInterval(pintar, 60e3); setInterval(cargar, 30 * 60e3);
})();
