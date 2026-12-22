(() => {
  'use strict';
  const raiz = document.documentElement; raiz.classList.add('js');
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const campo = document.getElementById('buscar'), hallados = document.getElementById('hallados');
  const capitulos = [...document.querySelectorAll('.capitulo')];
  const fichas = [...document.querySelectorAll('.ficha')].map(el => ({ el, texto: llano(el.dataset.busca + ' ' + el.textContent), nombre: llano(el.dataset.busca + ' ' + el.querySelector('b').textContent) }));

  campo.oninput = () => {
    const q = llano(campo.value);
    /* Primero por nombre; si nada se llama así, en todo el texto */
    let donde = 'nombre', van = fichas.filter(f => f.nombre.includes(q));
    if (q && !van.length) { donde = 'texto'; van = fichas.filter(f => f.texto.includes(q)); }
    fichas.forEach(f => { f.el.hidden = !van.includes(f); f.el.open = !!q && van.length <= 2 && van.includes(f); });
    capitulos.forEach(c => { c.hidden = !c.querySelector('.ficha:not([hidden])'); });
    hallados.textContent = !q ? '' : !van.length ? `Nada con "${campo.value.trim()}". Prueba con otra palabra.` : van.length === 1 ? '1 módulo' : `${van.length} módulos`;
  };
  addEventListener('hashchange', () => { if (campo.value) { campo.value = ''; campo.oninput(); document.querySelector(location.hash)?.scrollIntoView(); } });
})();
