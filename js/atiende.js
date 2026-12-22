(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const NUMERO = '<numero>';
  const plata = n => '$\u00a0' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const espera = ms => new Promise(r => setTimeout(r, quieto.matches ? Math.min(ms, 60) : ms));
  const dibujo = id => `<svg viewBox="0 0 120 120" aria-hidden="true"><use href="img/dibujos.svg#${id}"/></svg>`;

  const BILLETES = [50000, 20000, 10000, 5000, 2000, 1000, 500];
  const P = (id, nombre, precio) => ({ id, nombre, precio });

  /* El tercer cliente siempre usa un módulo que el perfil del POS enciende para ese negocio. */
  const NEGOCIOS = {
    panaderia: { boton: 'Panadería', rotulo: 'Panadería', color: '#FFBE1A',
      prods: [P('pan', 'Pan', 1500), P('pandebono', 'Pandebono', 2500), P('torta', 'Torta', 7000), P('tinto', 'Tinto', 2000)],
      pedidos: [['Buenas, ¿me regala dos panes y un pandebono?', [0, 0, 1]], ['Vecino, una torta y un tinto, por favor.', [2, 3]], ['¿Un pandebono y dos tintos, y me los fía hasta el viernes?', [1, 3, 3]]],
      modulo: 'Fiado y cartera', accion: 'Dejar fiado', hecho: 'Queda fiado, con nombre y fecha.', linea: 'Fiado a Yuli' },
    ferreteria: { boton: 'Ferretería', rotulo: 'Ferretería', color: '#FF7A33',
      prods: [P('martillo', 'Martillo', 32000), P('bombillo', 'Bombillo', 8500), P('brocha', 'Brocha', 9000), P('candado', 'Candado', 24000)],
      pedidos: [['Buenas, ¿me regala dos bombillos y una brocha?', [1, 1, 2]], ['Vecino, un candado y un bombillo.', [3, 1]], ['¿Me cotiza un martillo y dos brochas? Es para una obra.', [0, 2, 2]]],
      modulo: 'Cotizaciones', accion: 'Guardar cotización', hecho: 'Cotización lista para cuando vuelva.', linea: 'Cotización a Yuli' },
    drogueria: { boton: 'Droguería', rotulo: 'Droguería', color: '#35C795',
      prods: [P('jarabe', 'Jarabe', 18500), P('curas', 'Curas', 4500), P('crema', 'Crema', 12000), P('termometro', 'Termómetro', 15000)],
      pedidos: [['Buenas, ¿me regala dos curas y una crema?', [1, 1, 2]], ['Vecino, un termómetro y unas curas.', [3, 1]], ['¿Me lleva un jarabe y una crema a la casa?', [0, 2]]],
      modulo: 'Domicilios', accion: 'Mandar a domicilio', hecho: 'Sale a domicilio para donde Yuli.', linea: 'Domicilio a Yuli' },
    boutique: { boton: 'Boutique', rotulo: 'Boutique', color: '#FF8FBC',
      prods: [P('camiseta', 'Camiseta', 45000), P('gorra', 'Gorra', 38000), P('medias', 'Medias', 12000), P('jean', 'Jean', 95000)],
      pedidos: [['Buenas, ¿me regala una camiseta y dos medias?', [0, 2, 2]], ['Una gorra y unas medias, por favor.', [1, 2]], ['Ese jean y esa camiseta me encantan. ¿Me los aparta?', [3, 0]]],
      modulo: 'Apartados', accion: 'Apartar', hecho: 'Apartado a nombre de Yuli.', linea: 'Apartado de Yuli' },
    restaurante: { boton: 'Restaurante', rotulo: 'Restaurante', color: '#F4574C',
      prods: [P('almuerzo', 'Almuerzo', 18000), P('arepa', 'Arepa', 5000), P('sopa', 'Sopa', 9000), P('jugo', 'Jugo', 6000)],
      pedidos: [['Buenas, ¿me regala un almuerzo y dos arepas?', [0, 1, 1]], ['Una sopa y un jugo, por favor.', [2, 3]], ['Dos almuerzos y un jugo. Estamos en la mesa 4.', [0, 0, 3]]],
      modulo: 'Mesas y comandas', accion: 'Dejar en la mesa 4', hecho: 'Queda en la mesa 4. La cocina ya lo sabe.', linea: 'Mesa 4, Yuli' },
    barberia: { boton: 'Barbería', rotulo: 'Barbería', color: '#6C9DFF',
      prods: [P('corte', 'Corte', 20000), P('barba', 'Barba', 12000), P('cera', 'Cera', 18000), P('locion', 'Loción', 25000)],
      pedidos: [['Buenas, ¿me cobra dos cortes y una cera?', [0, 0, 2]], ['Vecino, corte y barba.', [0, 1]], ['¿Me agenda un corte para el sábado? Y me llevo una loción.', [0, 3]]],
      modulo: 'Citas', accion: 'Agendar cita', hecho: 'Cita agendada para el sábado.', linea: 'Cita de Yuli' },
  };

  /* ---------- Letra a la medida: el nombre cabe siempre en el ancho, primero se angosta y luego baja de tamaño ---------- */
  const regla = document.createElement('span');
  regla.setAttribute('aria-hidden', 'true');
  regla.style.cssText = 'position:absolute;left:-9999px;top:0;white-space:nowrap;visibility:hidden;font:700 100px/1 Bricolage;letter-spacing:-.045em';
  document.body.append(regla);
  const largo = (texto, w) => { regla.textContent = texto; regla.style.fontVariationSettings = `"wdth" ${w}`; return regla.getBoundingClientRect().width; };
  function ajustar(el, W, base) {
    const texto = el.textContent.trim() || ' ', pide = W / base * 100, a = largo(texto, 100), b = largo(texto, 75);
    const w = pide >= a ? 100 : pide <= b ? 75 : 75 + 25 * (pide - b) / (a - b);
    el.style.fontVariationSettings = `"wdth" ${w.toFixed(1)}`;
    el.style.fontSize = Math.min(base, W / largo(texto, w) * 98).toFixed(2) + 'px';
  }
  const anchoUtil = () => {
    const c = getComputedStyle($('.letrero'));
    return $('.letrero').clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight);
  };

  /* ---------- Sonido ---------- */
  let audio, suena = true;
  function tono(f, d = .08, v = .045, tipo = 'square', cuando = 0) {
    if (!suena) return;
    try {
      audio ||= new AudioContext();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + cuando;
      o.type = tipo; o.frequency.value = f;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
    } catch { suena = false; }
  }
  $('#sonido').onclick = e => { suena = !suena; e.currentTarget.setAttribute('aria-pressed', suena); tono(1400); };

  /* ---------- Resorte: lo que sueltas conserva la velocidad de tu mano ---------- */
  function resorte(el, de, a, { v = { x: 0, y: 0 }, k = 260, c = 24, escala = [1, 1] } = {}) {
    return new Promise(fin => {
      if (quieto.matches) return fin();
      let x = de.x, y = de.y, vx = v.x, vy = v.y, antes = performance.now();
      const largo = Math.hypot(a.x - de.x, a.y - de.y) || 1;
      const paso = ahora => {
        const dt = Math.min(.032, (ahora - antes) / 1000); antes = ahora;
        for (let i = 0; i < 4; i++) {
          const h = dt / 4;
          vx += (-k * (x - a.x) - c * vx) * h; vy += (-k * (y - a.y) - c * vy) * h;
          x += vx * h; y += vy * h;
        }
        const falta = Math.min(1, Math.hypot(a.x - x, a.y - y) / largo);
        el.style.transform = `translate3d(${x}px,${y}px,0) scale(${escala[1] + (escala[0] - escala[1]) * falta}) rotate(${Math.max(-18, Math.min(18, vx * .012))}deg)`;
        if (Math.hypot(a.x - x, a.y - y) < 3 && Math.hypot(vx, vy) < 60) fin(); else requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  /* ---------- Estado ---------- */
  const el = { local: $('#local'), rotulo: $('#rotulo'), frase: $('#frase'), escena: $('#escena'), cliente: $('#cliente'), globo: $('#globo'), productos: $('#productos'), lector: $('#lector'), pos: $('#pos'), pista: $('#pista'), cobrar: $('#cobrar'), renglones: $('#renglones'), pago: $('#pago'), cajon: $('#cajon'), platico: $('#platico'), router: $('#router'), bolsa: $('#bolsa'), tiquete: $('#tiquete'), cierre: $('#cierre') };
  let clave = 'panaderia', nombre = '', ronda = 0, turno, ventas, venta, inicio, sinRed = false, primera = true;
  const N = () => NEGOCIOS[clave];
  const comoSeLlama = () => nombre || N().rotulo;

  function rotular(vivo) {
    el.rotulo.classList.toggle('vivo', !!vivo);
    el.rotulo.textContent = nombre || N().rotulo.toLowerCase();
    el.frase.textContent = nombre ? 'El punto de venta que se ajusta a' : 'El punto de venta que se ajusta a tu';
    const W = anchoUtil();
    ajustar(el.rotulo, W, W < 700 ? W * .235 : Math.min(W * .15, innerHeight * .21));
    const f = $('#rotulo-final');
    f.textContent = nombre || 'tu ' + N().rotulo.toLowerCase();
    ajustar(f, W, W < 700 ? W * .2 : Math.min(W * .12, 150));
    $('#pos-negocio').textContent = comoSeLlama();
    const marca = $('.marca-f');
    if (marca) { marca.textContent = comoSeLlama(); ajustar(marca, marca.clientWidth, 56); }
    const texto = nombre ? `Hola, mi negocio es ${nombre} (${N().rotulo}). Quiero saber más de HGprok` : `Hola, tengo un negocio de tipo ${N().rotulo}. Quiero saber más de HGprok`;
    $('#enviar').href = $('#enviar2').href = $('#enviar0').href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`;
  }

  /* ---------- La fractura del emblema ---------- */
  function romper(cambiar) {
    if (quieto.matches || !el.local.getBoundingClientRect().width) return cambiar();
    $$('.astilla').forEach(a => a.remove());
    const caja = el.local.getBoundingClientRect(), W = caja.width;
    const mesa = el.escena.hidden ? caja.height : $('.mostrador').getBoundingClientRect().top - caja.top;
    const H = Math.max(mesa, 260), viejo = getComputedStyle(el.local).backgroundColor;
    const letrero = $('.letrero'), l = letrero.getBoundingClientRect();
    const cx = W * .62, cy = H * .52, borde = [];
    const azar = (a, b) => a + Math.random() * (b - a);
    [[0, 0], [.3, 0], [.58, 0], [.82, 0], [1, 0], [1, .45], [1, 1], [.74, 1], [.5, 1], [.22, 1], [0, 1], [0, .55]].forEach(([x, y]) => {
      const esquina = (x === 0 || x === 1) && (y === 0 || y === 1);
      borde.push([esquina || y % 1 ? x * W : x * W + azar(-.05, .05) * W, esquina || x % 1 ? y * H : y * H + azar(-.1, .1) * H]);
    });
    const medio = borde.map(([x, y]) => { const t = azar(.34, .6); return [cx + (x - cx) * t + azar(-18, 18), cy + (y - cy) * t + azar(-14, 14)]; });
    const piezas = [];
    borde.forEach((p, i) => { const j = (i + 1) % borde.length; piezas.push([[cx, cy], medio[i], medio[j]], [medio[i], p, borde[j], medio[j]]); });
    const astillas = piezas.map(pts => {
      const d = document.createElement('div');
      d.className = 'astilla'; d.setAttribute('aria-hidden', 'true');
      const copia = letrero.cloneNode(true);
      $$('[id]', copia).forEach(n => n.removeAttribute('id'));
      copia.style.cssText = `left:${l.left - caja.left}px;top:${l.top - caja.top}px;width:${l.width}px`;
      d.append(copia);
      const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      Object.assign(d.style, { width: W + 'px', height: H + 'px', background: viejo, clipPath: `polygon(${pts.map(p => p.map(n => n.toFixed(1) + 'px').join(' ')).join(',')})`, transformOrigin: `${mx}px ${my}px` });
      el.local.append(d);
      return { d, mx, my };
    });
    cambiar();
    tono(2600, .05, .03, 'triangle'); tono(1900, .12, .03, 'triangle', .05); tono(3200, .16, .018, 'triangle', .09);
    astillas.forEach(({ d, mx, my }) => {
      const dx = (mx - cx) / W, dy = (my - cy) / H, lejos = Math.hypot(dx, dy);
      const a = d.animate([
        { transform: 'none', easing: 'cubic-bezier(.2,.9,.3,1)' },
        { transform: `translate(${dx * 26}px,${dy * 20}px) scale(.985)`, offset: .2, easing: 'cubic-bezier(.45,0,.9,.55)' },
        { transform: `translate(${dx * W * .45}px,${H * (.95 + azar(0, .5))}px) rotate(${azar(-70, 70)}deg) scale(.8)` },
      ], { duration: 820 + lejos * 240, fill: 'forwards' });
      a.onfinish = () => d.remove();
      setTimeout(() => d.remove(), 1500);
    });
  }

  /* ---------- Clientes ---------- */
  const cara = c => { el.cliente.dataset.cara = c; };
  const mirar = (x, y) => [el.cliente, $('#vigila'), $('#pregunton'), $('#paisano')].forEach(quien => {
    const ojos = $('.ojos', quien), r = quien.getBoundingClientRect();
    if (!ojos || r.bottom < 0 || r.top > innerHeight) return;
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * .4), d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160);
    ojos.setAttribute('transform', `translate(${(dx / d * 5 * f).toFixed(1)} ${(dy / d * 4 * f).toFixed(1)})`);
  });
  addEventListener('pointermove', e => mirar(e.clientX, e.clientY), { passive: true });

  async function decir(texto, quien = true) {
    el.globo.classList.add('fuera');
    await espera(130);
    el.globo.textContent = '';
    if (quien) { const b = document.createElement('b'); b.textContent = PERSONAS[turno].nombre; el.globo.append(b); }
    el.globo.append(texto);
    el.globo.classList.remove('fuera');
  }
  const pista = t => { if (el.pista.textContent !== t) el.pista.textContent = t; };
  function camina(entra) {
    if (quieto.matches) return Promise.resolve();
    const d = innerWidth < 900 ? 190 : 420, pasos = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6; pasos.push({ transform: `translate(${entra ? -d * (1 - t) : -d * t}px,${i % 2 ? -9 : 0}px) rotate(${i % 6 ? (i % 2 ? 2 : -2) : 0}deg)` }); }
    return el.cliente.animate(pasos, { duration: entra ? 720 : 560, easing: entra ? 'cubic-bezier(.3,.6,.4,1)' : 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).finished.catch(() => {});
  }

  /* ---------- Venta ---------- */
  const faltan = () => { const f = [...venta.pide]; venta.lleva.forEach(i => { const k = f.indexOf(i); if (k >= 0) f.splice(k, 1); }); return f; };
  const sobran = () => { const f = [...venta.pide]; return venta.lleva.filter(i => { const k = f.indexOf(i); if (k >= 0) { f.splice(k, 1); return false; } return true; }); };
  const suma = () => venta.lleva.reduce((s, i) => s + N().prods[i].precio, 0);

  function pintarVenta() {
    const cuenta = new Map();
    venta.lleva.forEach(i => cuenta.set(i, (cuenta.get(i) || 0) + 1));
    const hay = new Map($$('li[data-i]', el.renglones).map(l => [+l.dataset.i, l]));
    $('.vacio', el.renglones)?.remove();
    hay.forEach((l, i) => { if (!cuenta.has(i)) l.remove(); });
    cuenta.forEach((c, i) => {
      const p = N().prods[i];
      let l = hay.get(i);
      if (!l) {
        l = document.createElement('li'); l.dataset.i = i;
        l.innerHTML = '<span></span><span></span><button type="button"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button>';
        $('button', l).setAttribute('aria-label', 'Quitar ' + p.nombre);
        $('button', l).onclick = () => { venta.lleva.splice(venta.lleva.lastIndexOf(i), 1); pintarVenta(); revisar(); };
        el.renglones.append(l);
      }
      l.children[0].textContent = `${c} ${p.nombre}`; l.children[1].textContent = plata(c * p.precio);
    });
    if (!cuenta.size) { const l = document.createElement('li'); l.className = 'vacio'; l.textContent = 'Todavía no hay productos'; el.renglones.append(l); }
    $('#total').textContent = plata(suma());
    const f = faltan();
    $$('.producto').forEach((b, i) => b.classList.toggle('pedido', primera && !venta.lleva.length && f[0] === i));
    el.cobrar.disabled = !!(f.length || sobran().length);
  }
  function revisar() {
    const s = sobran(), f = faltan();
    if (s.length) { cara('duda'); decir(`${N().prods[s[0]].nombre} no pedí. ¿Lo quita?`); pista('Quítalo de la venta con la X.'); return; }
    if (el.cliente.dataset.cara === 'duda') { cara('seria'); decir(venta.frase); }
    if (!f.length) pista(turno === 2 ? `Tu ${N().boton.toLowerCase()} tiene ${N().modulo.toLowerCase()}. Úsalo.` : 'Eso es todo. Cóbrale.');
    else if (!venta.lleva.length) pista('Pásalo por el lector.');
    else pista(f.length === 1 ? 'Falta uno.' : `Faltan ${f.length}.`);
  }

  async function atender(t) {
    const mia = ++ronda;
    turno = t;
    const [frase, pide] = N().pedidos[t];
    venta = { frase, pide, lleva: [], fase: 'venta' };
    el.pago.hidden = el.cajon.hidden = el.platico.hidden = true;
    el.renglones.hidden = el.productos.hidden = el.lector.hidden = false;
    el.escena.classList.remove('imprime');
    el.renglones.textContent = ''; el.tiquete.getAnimations().forEach(a => a.cancel());
    $('#total-rotulo').textContent = 'Total';
    el.cobrar.hidden = false; el.cobrar.textContent = t === 2 ? N().accion : 'Cobrar';
    $('#pos-turno').textContent = `Cliente ${t + 1} de 3`;
    el.cliente.innerHTML = PERSONAS[t].svg; cara('seria');
    pintarVenta();
    pista(t === 0 ? 'Arrastra al lector lo que te piden. O tócalo.' : 'Pásalo por el lector.');
    el.globo.classList.add('fuera');
    await camina(true);
    if (mia !== ronda) return;
    decir(frase);
  }
  async function escanear(i, volador, desde, v) {
    if (venta.fase !== 'venta') { volador?.remove(); return; }
    primera = false;
    const mia = ronda, r = el.lector.getBoundingClientRect(), t = 56;
    if (volador && desde) await resorte(volador, desde, { x: r.left + r.width / 2 - t, y: r.top + r.height / 2 - t }, { v, k: 420, c: 34, escala: [1, .86] });
    if (mia !== ronda || venta.fase !== 'venta') { volador?.remove(); return; }
    el.lector.classList.remove('leyo'); void el.lector.offsetWidth; el.lector.classList.add('leyo');
    tono(1960, .09);
    venta.lleva.push(i); pintarVenta(); revisar();
    if (turno === 1 && venta.lleva.length === 1 && !sinRed) setTimeout(() => { if (mia === ronda) cortar(true, true); }, quieto.matches ? 50 : 650);
    if (volador) {
      const b = el.bolsa.getBoundingClientRect();
      await resorte(volador, { x: r.left + r.width / 2 - t, y: r.top + r.height / 2 - t }, { x: b.left + b.width / 2 - t, y: b.top + 12 - t }, { v: { x: -200, y: -900 }, k: 190, c: 22, escala: [.86, .34] });
      volador.remove();
      if (!quieto.matches) el.bolsa.animate([{ transform: 'none' }, { transform: 'scale(1.09,.92)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
    }
  }

  function ponerProductos() {
    el.productos.textContent = '';
    N().prods.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'producto';
      b.innerHTML = `${dibujo(p.id)}<strong>${p.nombre}</strong><span>${plata(p.precio)}</span>`;
      let arrastre = null, reciente = 0;
      const crear = () => { const c = document.createElement('div'); c.className = 'volando'; c.innerHTML = dibujo(p.id); document.body.append(c); return c; };
      const lugar = () => { const s = $('svg', b).getBoundingClientRect(); return { x: s.left + s.width / 2 - 56, y: s.top + s.height / 2 - 56 }; };
      b.onpointerdown = e => { if (e.button || venta.fase !== 'venta') return; b.setPointerCapture(e.pointerId); const o = lugar(); arrastre = { px: e.clientX, py: e.clientY, o, x: o.x, y: o.y, vx: 0, vy: 0, t: e.timeStamp, c: null }; };
      b.onpointermove = e => {
        const a = arrastre; if (!a) return;
        const dx = e.clientX - a.px, dy = e.clientY - a.py;
        if (!a.c) { if (Math.hypot(dx, dy) < 6) return; a.c = crear(); b.classList.add('en-mano'); pista('Suéltalo en el lector.'); }
        const nx = a.o.x + dx, ny = a.o.y + dy, dt = Math.max(1, e.timeStamp - a.t) / 1000;
        a.vx = a.vx * .6 + (nx - a.x) / dt * .4; a.vy = a.vy * .6 + (ny - a.y) / dt * .4;
        a.x = nx; a.y = ny; a.t = e.timeStamp;
        a.c.style.transform = `translate3d(${nx}px,${ny}px,0)`;
        el.lector.classList.toggle('cerca', sobre(a.x + 56, a.y + 56));
      };
      const soltar = async e => {
        const a = arrastre; arrastre = null; if (!a || !a.c) return;
        reciente = performance.now(); el.lector.classList.remove('cerca');
        if (e.timeStamp - a.t > 90) a.vx = a.vy = 0;
        const v = { x: a.vx, y: a.vy };
        if (e.type === 'pointerup' && (sobre(a.x + 56, a.y + 56) || sobre(a.x + 56 + v.x * .14, a.y + 56 + v.y * .14))) { b.classList.remove('en-mano'); escanear(i, a.c, a, v); }
        else { await resorte(a.c, a, a.o, { v }); a.c.remove(); b.classList.remove('en-mano'); revisar(); }
      };
      b.onpointerup = b.onpointercancel = soltar;
      b.onclick = () => { if (performance.now() - reciente < 250 || venta.fase !== 'venta') return; const c = crear(), o = lugar(); c.style.transform = `translate3d(${o.x}px,${o.y}px,0)`; escanear(i, c, o, { x: 0, y: -700 }); };
      el.productos.append(b);
    });
  }
  const sobre = (x, y) => { const r = el.lector.getBoundingClientRect(), g = 34; return x > r.left - g && x < r.right + g && y > r.top - g && y < r.bottom + g; };

  /* ---------- Internet ---------- */
  function cortar(corte, solo) {
    sinRed = corte;
    el.router.setAttribute('aria-pressed', corte);
    $('#router-texto').textContent = corte ? 'Sin internet' : 'Internet';
    tono(corte ? 220 : 880, .18, .04, 'sine');
    if (corte) { ventas.corte = true; pista(solo ? 'Se fue el internet. Tú sigue vendiendo.' : 'Sin internet. HGprok vende igual.'); }
    else pista('Volvió el internet.');
    if (!quieto.matches) el.router.animate([{ transform: 'none' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 240 });
  }
  el.router.onclick = () => cortar(!sinRed, false);

  /* ---------- Cobrar y dar las vueltas ---------- */
  const conCuanto = t => [10000, 20000, 50000, 100000].find(b => b > t) || Math.ceil((t + 1) / 50000) * 50000;
  const ficha = (n, tag = 'button') => { const b = document.createElement(tag); b.className = `plata p${n}${n <= 1000 ? ' moneda' : ''}`; b.textContent = n >= 1000 ? n / 1000 + ' mil' : n; if (tag === 'button') b.type = 'button'; return b; };

  el.cobrar.onclick = () => {
    if (el.cobrar.disabled || venta.fase !== 'venta') return;
    if (turno === 2) return terminar(true);
    venta.fase = 'cobro'; venta.total = suma(); venta.recibe = conCuanto(venta.total); venta.dadas = [];
    tono(720, .1, .05, 'triangle'); tono(1080, .22, .05, 'triangle', .08);
    el.productos.hidden = el.lector.hidden = el.renglones.hidden = true; el.cobrar.hidden = true;
    el.cajon.hidden = el.platico.hidden = el.pago.hidden = false;
    el.platico.textContent = '';
    let resto = venta.recibe;
    [100000, 50000, 20000, 10000].forEach(b => { while (resto >= b) { resto -= b; const f = ficha(b, 'span'); el.platico.append(f); acomodar(f, el.platico.children.length - 1, true); } });
    decir('Tenga, le pago con ' + plata(venta.recibe) + '.');
    pista('Dale las vueltas: toca los billetes.');
    pintarPago();
  };
  function acomodar(f, i, llega) {
    const giro = [-6, 5, -2, 8, -9, 3][i % 6], x = (i % 3) * 22, y = i * 9;
    f.style.transform = `translate(${x}px,${y}px) rotate(${giro}deg)`;
    if (!quieto.matches) f.animate([{ transform: `translate(${x + (llega ? -160 : -90)}px,${y + (llega ? -130 : 60)}px) rotate(${giro - 30}deg)`, opacity: 0 }, { transform: f.style.transform, opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' });
  }
  const dado = () => venta.dadas.reduce((s, n) => s + n, 0);
  function pintarPago(mal) {
    const vueltas = venta.recibe - venta.total, falta = vueltas - dado();
    $('#total-rotulo').textContent = 'Vueltas'; $('#total').textContent = plata(vueltas);
    el.pago.innerHTML = `<p><span>Total</span><span>${plata(venta.total)}</span></p><p><span>Recibido</span><span>${plata(venta.recibe)}</span></p><p class="falta${mal ? ' mal' : ''}"><span>${mal ? 'Te pasas por' : 'Te falta entregar'}</span><span>${plata(mal || falta)}</span></p>`;
  }
  BILLETES.forEach(n => {
    const b = ficha(n); b.setAttribute('aria-label', 'Dar ' + plata(n));
    b.onclick = () => {
      if (venta.fase !== 'cobro') return;
      const falta = venta.recibe - venta.total - dado();
      if (n > falta) {
        ventas.pasadas++; pintarPago(n - falta); cara('duda'); tono(170, .16, .05, 'sawtooth'); pista('Con ese te pasas. Prueba uno más chico.');
        if (!quieto.matches) b.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 200 });
        return;
      }
      if (!venta.dadas.length) el.platico.textContent = '';
      venta.dadas.push(n); cara('seria'); tono(n <= 1000 ? 2300 : 620, .06, .04, 'triangle');
      const f = ficha(n, 'span'); el.platico.append(f); acomodar(f, el.platico.children.length - 1);
      pintarPago(); pista('Dale las vueltas: toca los billetes.');
      if (dado() === venta.recibe - venta.total) terminar(false);
    };
    $('#billetes').append(b);
  });

  async function terminar(modulo) {
    const mia = ronda;
    venta.fase = 'fin'; venta.total ||= suma();
    ventas.hechas.push({ quien: PERSONAS[turno].nombre, total: venta.total, modulo, sinRed });
    cara('feliz'); el.cobrar.hidden = true;
    tono(880, .1, .05, 'triangle'); tono(1175, .1, .05, 'triangle', .09); tono(1568, .24, .05, 'triangle', .18);
    decir(modulo ? '¡Qué belleza! Muchas gracias.' : ['¡Exactas! Dios le pague.', '¿Y sin internet? Tan bueno.'][turno] || 'Gracias.');
    pista(modulo ? N().hecho : (sinRed ? 'Venta registrada, sin internet.' : 'Venta registrada.'));
    const lineas = [...new Set(venta.lleva)].map(i => `<p><span>${venta.lleva.filter(x => x === i).length} ${N().prods[i].nombre}</span><span>${plata(venta.lleva.filter(x => x === i).length * N().prods[i].precio)}</span></p>`).join('');
    el.tiquete.innerHTML = `<b></b>${lineas}<p><strong>${modulo ? N().linea : 'Total'}</strong><strong>${plata(venta.total)}</strong></p>`;
    $('b', el.tiquete).textContent = comoSeLlama();
    el.escena.classList.add('imprime');
    if (!modulo) $('.falta', el.pago).innerHTML = '<span>Venta registrada</span>';
    if (!quieto.matches) {
      const h = el.tiquete.offsetHeight - 22;
      const sube = [0, .22, .24, .5, .52, .78, .8, 1].map((o, i) => ({ transform: `translateY(${-h * [0, .3, .3, .62, .62, .85, .85, 1][i]}px)`, visibility: 'visible', offset: o }));
      await el.tiquete.animate(sube, { duration: 780, fill: 'forwards' }).finished.catch(() => {});
    }
    await espera(1250);
    if (mia !== ronda) return;
    if (!quieto.matches) {
      const c = el.cliente.getBoundingClientRect(), t = el.tiquete.getBoundingClientRect(), y = -(el.tiquete.offsetHeight - 22);
      el.tiquete.animate([{ transform: `translateY(${y}px)`, visibility: 'visible' }, { transform: `translate(${c.left + c.width / 2 - t.left - t.width / 2}px,${c.top + c.height * .6 - t.top - t.height / 2 + y}px) scale(.2) rotate(-14deg)`, opacity: .2, visibility: 'visible' }], { duration: 420, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'forwards' });
      await espera(360);
    }
    el.globo.classList.add('fuera');
    await camina(false);
    if (mia !== ronda) return;
    if (turno === 1 && sinRed) cortar(false);
    if (turno < 2) atender(turno + 1); else cerrar();
  }

  /* ---------- Cierre ---------- */
  function cerrar() {
    ronda++;
    const s = Math.round((performance.now() - inicio) / 1000), cont = ventas.hechas.filter(v => !v.modulo).reduce((a, v) => a + v.total, 0), t = ventas.hechas[2];
    romper(() => {
      el.escena.hidden = true; el.cierre.hidden = false;
      $('#factura').innerHTML = `<b class="marca-f"></b><p class="sub">Cierre de caja, de ejemplo</p>
        ${ventas.hechas.map(v => `<p class="r"><span>${v.quien}${v.modulo ? '' : v.sinRed ? ', sin internet' : ''}</span><span>${plata(v.total)}</span></p>`).join('')}
        <p class="r t"><span>En caja</span><span>${plata(cont)}</span></p>
        <p class="r"><span>${N().linea}</span><span>${plata(t.total)}</span></p>
        <p class="r"><span>Descuadre</span><span>$&nbsp;0</span></p>
        <p class="nota">${ventas.pasadas ? `HGprok te avisó ${ventas.pasadas === 1 ? 'una vez' : ventas.pasadas + ' veces'} antes de dar vueltas de más.` : 'Vueltas exactas a la primera.'} Tres clientes en ${s} segundos.</p>`;
      $('#cierre-texto').textContent = `Vendiste ${ventas.corte ? 'sin internet, ' : ''}diste las vueltas exactas y usaste ${N().modulo.toLowerCase()}, que HGprok le enciende a tu tipo de negocio. Así de fácil es un día normal.`;
      rotular();
    });
    if (!quieto.matches) $('#factura').animate([{ clipPath: 'inset(0 -60px 100% -60px)', transform: 'translateY(-16px)' }, { clipPath: 'inset(0 -60px -80px -60px)', transform: 'none' }], { duration: 1100, delay: 420, easing: 'steps(14)', fill: 'backwards' });
    $('#cierre-titulo').focus({ preventScroll: true });
  }

  function empezar(k, sinRomper) {
    ronda++;
    const cambiar = () => {
      clave = k;
      document.documentElement.style.setProperty('--c', N().color);
      $('meta[name="theme-color"]').content = N().color;
      $$('#locales button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      el.escena.hidden = false; el.cierre.hidden = true;
      $$('.volando').forEach(v => v.remove());
      ponerProductos(); rotular(); encender($(`#estante [data-jugar="${k}"]`));
      ventas = { hechas: [], pasadas: 0, corte: false }; inicio = performance.now();
      if (sinRed) { sinRed = false; el.router.setAttribute('aria-pressed', false); $('#router-texto').textContent = 'Internet'; }
      turno = 0; atender(0);
    };
    if (sinRomper) cambiar(); else romper(cambiar);
  }

  Object.entries(NEGOCIOS).forEach(([k, n]) => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = n.boton;
    b.onclick = () => { if (k !== clave || !el.cierre.hidden) { empezar(k); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } };
    $('#locales').append(b);
  });
  const campos = [$('#nombre'), $('#nombre2')];
  campos.forEach(c => { c.oninput = () => { nombre = c.value.trim(); campos.forEach(o => { if (o !== c) o.value = c.value; }); rotular(true); }; });
  $('#otra').onclick = () => { const ks = Object.keys(NEGOCIOS); empezar(ks[(ks.indexOf(clave) + 1) % ks.length]); el.local.scrollIntoView(); };

  /* ---------- Guardar la factura como imagen ---------- */
  $('#guardar').onclick = async e => {
    const boton = e.currentTarget, W = 1080, H = 1230, c = document.createElement('canvas'), x = c.getContext('2d');
    await document.fonts.ready;
    c.width = W; c.height = H;
    x.fillStyle = N().color; x.fillRect(0, 0, W, H);
    x.fillStyle = '#fff'; x.fillRect(110, 90, W - 220, H - 230);
    x.fillStyle = '#111315'; x.textBaseline = 'alphabetic';
    const texto = comoSeLlama(), ancho = W - 340;
    x.letterSpacing = '-3px'; x.font = '700 100px Bricolage';
    x.font = `700 ${Math.min(120, ancho / x.measureText(texto).width * 96)}px Bricolage`; x.fillText(texto, 170, 270); x.letterSpacing = '0px';
    let y = 350;
    const linea = (a, b, f, alto) => { x.font = f; x.textAlign = 'left'; x.fillText(a, 170, y); x.textAlign = 'right'; x.fillText(b, W - 170, y); x.textAlign = 'left'; y += alto; };
    linea('Cierre de caja, de ejemplo', '', '400 34px Bricolage', 40); x.fillRect(170, y, W - 340, 5); y += 70;
    ventas.hechas.forEach(v => linea(v.quien + (v.sinRed ? ', sin internet' : ''), plata(v.total), '500 40px Bricolage', 68));
    x.fillRect(170, y - 20, W - 340, 5); y += 60;
    linea('En caja', plata(ventas.hechas.filter(v => !v.modulo).reduce((a, v) => a + v.total, 0)), '700 56px Bricolage', 84);
    linea(N().linea, plata(ventas.hechas[2].total), '500 40px Bricolage', 68); linea('Descuadre', '$ 0', '500 40px Bricolage', 68);
    x.font = '700 44px Bricolage'; x.fillText('HGprok', 110, H - 62); x.font = '500 34px Bricolage'; x.textAlign = 'right'; x.fillText('Se ajusta a tu negocio', W - 110, H - 62);
    c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mi-factura-hgprok.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); boton.textContent = 'Factura guardada'; setTimeout(() => { boton.textContent = 'Guardar mi factura'; }, 2400); });
  };

  /* ---------- Por dentro: qué le enciende el perfil a cada negocio ---------- */
  const grupos = $$('.grupo'), lado = $('#equipo-lado');
  function abrirGrupo(i, foco) {
    grupos.forEach((g, k) => { g.hidden = k !== i; g.classList.toggle('entra', k === i); });
    $$('button', lado).forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && foco) { b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'center' }); } });
  }
  grupos.forEach((g, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'tab-' + i; b.textContent = $('h3', g).textContent;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', g.id);
    g.setAttribute('role', 'tabpanel'); g.setAttribute('aria-labelledby', b.id);
    b.onclick = () => abrirGrupo(i, true);
    b.onkeydown = e => { const p = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); abrirGrupo((i + p + grupos.length) % grupos.length, true); } };
    lado.append(b);
  });
  abrirGrupo(0);
  function encender(puesto) {
    const tiene = new Set(puesto.dataset.claves.split(' ')), todos = $$('.grupo li');
    todos.forEach(li => li.classList.toggle('apagado', !!li.dataset.usa && !li.dataset.usa.split(' ').some(c => tiene.has(c))));
    const barra = $('#equipo-barra'), n = document.createElement('strong'), son = todos.filter(li => !li.classList.contains('apagado')).length;
    n.textContent = puesto.dataset.nombre;
    barra.replaceChildren(n, `${son} de ${todos.length} funciones encendidas`); barra.hidden = false;
  }

  /* ---------- La estantería de los 40 ---------- */
  const estante = $('#estante'), orden = $$('.puesto', estante);
  let puestos = orden;
  function guardarGaveta(ya) {
    $$('.gaveta', estante).forEach(g => { g.classList.remove('abierta'); if (ya || quieto.matches) g.remove(); else setTimeout(() => g.remove(), 340); });
    $$('[aria-expanded="true"]', estante).forEach(b => b.setAttribute('aria-expanded', 'false'));
  }
  $$('.fam').forEach(f => { f.onclick = () => {
    const si = f.getAttribute('aria-pressed') !== 'true';
    $$('.fam').forEach(o => o.setAttribute('aria-pressed', o === f && si));
    const antes = new Map(orden.map(p => [p, p.getBoundingClientRect()]));
    guardarGaveta(true);
    if (si) estante.dataset.ver = f.dataset.f; else delete estante.dataset.ver;
    orden.forEach(p => p.classList.toggle('si', si && p.dataset.f === f.dataset.f));
    /* La familia elegida pasa al primer estante */
    puestos = si ? [...orden.filter(p => p.dataset.f === f.dataset.f), ...orden.filter(p => p.dataset.f !== f.dataset.f)] : orden;
    estante.append(...puestos);
    if (!quieto.matches) puestos.forEach(p => {
      const a = antes.get(p), b = p.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      if (dx || dy) $('svg', p).animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' });
    });
  }; });
  orden.forEach(p => {
    const b = $('button', p), d = b.dataset;
    b.onclick = () => {
      const abrir = b.getAttribute('aria-expanded') !== 'true', vieja = $('.gaveta', estante), i = puestos.indexOf(p);
      const columnas = getComputedStyle(estante).gridTemplateColumns.split(' ').length, ultimo = puestos[Math.min(puestos.length, (Math.floor(i / columnas) + 1) * columnas) - 1];
      const misma = abrir && vieja && vieja.previousElementSibling === ultimo;
      guardarGaveta(misma);
      if (!abrir) return;
      b.setAttribute('aria-expanded', 'true'); tono(1200, .06, .03, 'triangle'); encender(b);
      const g = document.createElement('li'), sg = encodeURIComponent(`Hola, mi negocio es: ${d.nombre}. Quiero saber más de HGprok`);
      g.className = `gaveta fam-${p.dataset.f}`;
      g.innerHTML = `<div><div class="gaveta-in"><h3>${d.nombre}<small>Vende por ${d.unidad}.</small></h3>
        <ul class="mods">${d.modulos.split('|').map(m => `<li><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m1.500 6.500 3 3 6-7" fill="none" stroke="#111315" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>${m}</li>`).join('')}</ul>
        <p class="imp">Más caja, inventario, clientes, compras y reportes. ${d.impuestos.split('|').join(', ')}.</p>
        <div class="acciones">${d.jugar ? '<button class="boton oscuro" type="button">Atiéndelo ahora</button>' : `<a class="boton wa" href="https://wa.me/${NUMERO}?text=${sg}" rel="noopener">Lo quiero</a>`}<a class="boton borde" href="#dentro">Verlo por dentro</a></div></div></div>`;
      ultimo.after(g);
      $('button', g)?.addEventListener('click', () => { el.local.scrollIntoView(); setTimeout(() => empezar(d.jugar), quieto.matches ? 0 : 500); });
      if (misma) g.classList.add('abierta'); else requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('abierta')));
      setTimeout(() => { const r = g.getBoundingClientRect(); if (r.bottom > innerHeight) scrollBy({ top: Math.min(r.bottom - innerHeight + 20, b.getBoundingClientRect().top - 20), behavior: quieto.matches ? 'auto' : 'smooth' }); }, quieto.matches ? 30 : 360);
    };
  });

  /* ---------- Bitácora, asistente y preguntas ---------- */
  const vigila = $('#vigila'), curiosa = $('#pregunton'), reg = $('#reg14');
  vigila.innerHTML = PERSONAS[1].svg; vigila.dataset.cara = 'seria'; curiosa.innerHTML = PERSONAS[2].svg; curiosa.dataset.cara = 'duda';
  $('#alterar').onclick = e => {
    const borra = !reg.classList.contains('tocado');
    reg.classList.toggle('tocado', borra); vigila.dataset.cara = borra ? 'duda' : 'feliz';
    $('#aviso-bitacora').textContent = borra ? 'La bitácora delata que alguien cambió el registro 14.' : 'Todo como estaba. Cada registro cuadra con el anterior.';
    e.currentTarget.textContent = borra ? 'Dejarlo como estaba' : 'Borrarlo a escondidas';
    tono(borra ? 180 : 880, .2, .05, borra ? 'sawtooth' : 'triangle');
    if (borra && !quieto.matches) vigila.animate([{ transform: 'none' }, { transform: 'translateY(-8px)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  };
  let charla = 0;
  $$('.preguntar button').forEach(b => { b.onclick = async () => {
    const mia = ++charla, caja = $('#charla'), tu = document.createElement('p'), hg = document.createElement('p');
    tu.className = 'tu'; tu.textContent = b.textContent; hg.className = 'hg'; hg.textContent = b.dataset.r;
    caja.replaceChildren(tu); await espera(520); if (mia === charla) { caja.append(hg); tono(1100, .08, .03, 'triangle'); }
  }; });
  $$('.lista details').forEach(d => d.addEventListener('toggle', () => { curiosa.dataset.cara = $('.lista details[open]') ? 'feliz' : 'duda'; }));

  /* ---------- Nosotros: carnés que se mecen y el letrero de Boyacá ---------- */
  $$('.carne').forEach((c, i) => {
    let a = 0, v = 0, vivo = false, antes = 0;
    const paso = t => {
      const h = Math.min(.03, (t - antes) / 1000); antes = t;
      v += (-34 * a - 1.900 * v) * h; a += v * h;
      c.style.transform = `rotate(${a.toFixed(3)}deg)`;
      if (Math.abs(a) + Math.abs(v) > .08) requestAnimationFrame(paso); else { vivo = false; c.style.transform = ''; }
    };
    const empuja = f => { if (quieto.matches) return; v = Math.max(-20, Math.min(20, v + f)); if (!vivo) { vivo = true; antes = performance.now(); requestAnimationFrame(paso); } };
    c.addEventListener('pointerenter', e => empuja(e.movementX ? Math.sign(e.movementX) * Math.min(18, 8 + Math.abs(e.movementX)) : 12), { passive: true });
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(() => empuja(i % 2 ? -11 : 11), i * 70); } }, { threshold: .4 }).observe(c);
  });

  /* Municipios con soporte confirmado por el equipo. Mientras esté vacía, el letrero muestra el marcador. */
  /* Municipios con soporte y su departamento. Los mismos van en el letrero de index.html. */
  const CON_SOPORTE = { 'Tunja': 'Boyacá', 'Ráquira': 'Boyacá', 'Paz de Ariporo': 'Casanare', 'Tame': 'Arauca' };
  const paisano = $('#paisano'), lugar = $('#via-lugar'), respuesta = $('#respuesta'), llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const municipios = new Map($$('#municipios option').map(o => [llano(o.value), o.value])), saludo = respuesta.textContent;
  paisano.innerHTML = PERSONAS[1].svg; paisano.dataset.cara = 'seria';
  const ponLetrero = () => { if (lugar.offsetParent) ajustar(lugar, $('.via').clientWidth - 48, innerWidth < 900 ? 44 : 62); };
  let puesto = '';
  $('#municipio').oninput = e => {
    const m = municipios.get(llano(e.target.value)) || '';
    if (m === puesto) return;
    puesto = m;
    const dep = CON_SOPORTE[m] || 'Boyacá';
    $('#via-destinos').hidden = !!m; $('#via-uno').hidden = !m;
    lugar.textContent = m; $('#via-dep').textContent = dep; $('#via-lista').textContent = CON_SOPORTE[m] ? 'Aquí damos soporte' : 'Escríbenos y lo miramos'; ponLetrero();
    paisano.dataset.cara = m ? 'feliz' : 'seria';
    respuesta.textContent = !m ? saludo : CON_SOPORTE[m] ? `Sí, damos soporte en ${m}. Escríbenos.` : `Todavía no tenemos gente en ${m}. Escríbenos y te decimos cómo te podemos acompañar.`;
    $('#enviar3').href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(m ? `Hola, mi negocio queda en ${m}, ${dep}. ¿Dan soporte allá?` : 'Hola, quiero saber si dan soporte en mi municipio')}`;
    $('#enviar3').textContent = m ? `Pregunta por ${m}` : 'Pregunta por tu municipio';
    if (m) { tono(660, .1, .04, 'triangle'); tono(990, .18, .04, 'triangle', .08); if (!quieto.matches) $('.via').animate([{ transform: 'none' }, { transform: 'rotate(-1.600deg)' }, { transform: 'rotate(1deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
  };

  /* ---------- Menú del celular ---------- */
  const menu = $('#menu'), abreMenu = $('#abrir-menu');
  const ponMenu = si => { menu.classList.toggle('abierto', si); abreMenu.setAttribute('aria-expanded', si); };
  abreMenu.onclick = () => ponMenu(!menu.classList.contains('abierto'));
  menu.onclick = () => ponMenu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { ponMenu(false); abreMenu.focus(); } });
  addEventListener('pointerdown', e => { if (!menu.contains(e.target) && !abreMenu.contains(e.target)) ponMenu(false); });

  /* ---------- Videos ---------- */
  $$('.cartel-abrir').forEach(b => { b.onclick = () => $$('.cartel').forEach(c => { const si = c.contains(b); c.classList.toggle('abierto', si); $('.cartel-abrir', c).setAttribute('aria-expanded', si); }); });

  /* ---------- Arranque ---------- */
  let ancho = innerWidth;
  addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; rotular(); guardarGaveta(true); ponLetrero(); });
  document.fonts.load('700 100px Bricolage').then(() => { empezar('panaderia', true); ponLetrero(); });
})();
