/* Cómo funciona la evolución (31-12-2026): predicción, población para experimentar y respuestas. Nada se guarda ni se envía. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; };

  // --- Predicción y vuelta
  $$('#pred input').forEach(i => i.addEventListener('change', () => {
    $('#ev-antes').textContent = 'Al principio eligió: «' + i.parentElement.textContent.trim() + '»';
  }));
  $$('.ev-op[data-ok]').forEach(f => f.addEventListener('change', e => {
    $$('.ev-fb', f.nextElementSibling).forEach(p => {
      p.hidden = p.dataset.v !== e.target.value;
      p.classList.toggle('bien', p.dataset.v === f.dataset.ok);
    });
  }));

  // --- Población: cada descendiente hereda de un progenitor elegido por sorteo; la ventaja da más papeletas.
  const FIN = 60, MAX = 8;
  let N = 10, s = 0, pob = [], serie = [], previas = [], hechos = [];
  const rombos = () => pob.reduce((a, b) => a + b, 0);
  const pct = v => Math.round(100 * v) + ' %';
  const acabado = () => { const k = rombos(); return k === 0 || k === N || serie.length > FIN; };
  function empezar() { pob = Array.from({ length: N }, (_, i) => i % 2); serie = [0.5]; pintar(); }
  function generacion() {
    if (acabado()) return;
    const k = rombos(), p = k * (1 + s) / (k * (1 + s) + (N - k));
    pob = pob.map(() => (Math.random() < p ? 1 : 0));
    serie.push(rombos() / N);
    if (acabado()) {
      hechos.push(N + ' individuos, ' + (s ? 'con ventaja' : 'sin ventaja') + ': ' + desenlace() + '.');
      const ol = $('#ev-ensayos ol'); ol.textContent = '';
      hechos.slice(-10).forEach(t => { const li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
      ol.start = Math.max(1, hechos.length - 9);
      $('#ev-ensayos').hidden = false;
    }
  }
  function desenlace() {
    const k = rombos(), g = serie.length - 1;
    return k === N ? 'solo quedan rombos desde la generación ' + g : k === 0 ? 'solo quedan círculos desde la generación ' + g : 'tras ' + g + ' generaciones siguen las dos, con un ' + pct(k / N) + ' de rombos';
  }
  const linea = a => a.map((v, i) => (i ? 'L' : 'M') + (40 + i * 270 / FIN).toFixed(1) + ' ' + (140 - v * 125).toFixed(1)).join('');
  function pintar() {
    const c = $('#ev-pob'); c.textContent = '';
    const col = N === 10 ? 5 : N === 40 ? 10 : 20, fil = N / col, w = 200 / col, h = 100 / fil, r = Math.min(w, h) * .36;
    pob.forEach((v, i) => {
      const x = (i % col + .5) * w, y = (Math.floor(i / col) + .5) * h;
      c.appendChild(v ? svg('path', { class: 'ev-r', d: `M${x} ${y - r * 1.2}L${x + r * 1.2} ${y}L${x} ${y + r * 1.2}L${x - r * 1.2} ${y}Z` }) : svg('circle', { class: 'ev-c', cx: x, cy: y, r: r * .9 }));
    });
    const k = rombos();
    c.setAttribute('aria-label', 'Población de ' + N + ' individuos: ' + k + ' rombos y ' + (N - k) + ' círculos');
    const g = $('#ev-graf'); g.textContent = '';
    [[0, '0 %'], [.5, '50 %'], [1, '100 %']].forEach(([v, t]) => {
      g.appendChild(svg('path', { class: 'ev-eje', d: `M40 ${140 - v * 125}H310` }));
      g.appendChild(svg('text', { class: 'ev-t', x: 35, y: 144 - v * 125, 'text-anchor': 'end' }, t));
    });
    [0, 20, 40, 60].forEach(v => g.appendChild(svg('text', { class: 'ev-t', x: 40 + v * 270 / FIN, y: 155, 'text-anchor': 'middle' }, String(v))));
    g.appendChild(svg('text', { class: 'ev-t', x: 175, y: 168, 'text-anchor': 'middle' }, 'Generaciones'));
    previas.forEach(a => g.appendChild(svg('path', { class: 'ev-l', d: linea(a) })));
    g.appendChild(svg('path', { class: 'ev-l actual', d: linea(serie) }));
    const u = serie[serie.length - 1];
    g.appendChild(svg('circle', { class: 'ev-r', cx: 40 + (serie.length - 1) * 270 / FIN, cy: 140 - u * 125, r: 4.5 }));
    g.setAttribute('aria-label', 'Gráfica del ensayo: en la generación ' + (serie.length - 1) + ' hay un ' + pct(u) + ' de rombos' + (previas.length ? '. En gris, ' + previas.length + (previas.length === 1 ? ' ensayo anterior' : ' ensayos anteriores') : ''));
    const fin = acabado(), d = desenlace();
    $('#ev-estado').textContent = fin ? 'Fin del ensayo: ' + d + '. Pulse «Nuevo ensayo» para repetir.' : 'Generación ' + (serie.length - 1) + ': ' + k + ' rombos y ' + (N - k) + ' círculos.';
    ['#ev-una', '#ev-todo'].forEach(x => $(x).setAttribute('aria-disabled', String(fin)));
  }
  function otra() { if (serie.length > 1) previas = previas.concat([serie]).slice(-MAX); empezar(); }
  $('#ev-una').addEventListener('click', () => { generacion(); pintar(); });
  $('#ev-todo').addEventListener('click', () => { while (!acabado()) generacion(); pintar(); });
  $('#ev-otra').addEventListener('click', otra);
  const grupo = (sel, f) => $$(sel).forEach(b => b.addEventListener('click', () => {
    $$(sel).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    f(b); previas = []; empezar(); // las curvas de otra condición no se mezclan; la lista de ensayos se conserva
  }));
  grupo('#ev-lab [data-n]', b => { N = +b.dataset.n; });
  grupo('#ev-lab [data-s]', b => { s = +b.dataset.s; });
  $('#ev-lab').hidden = false; $('#ev-sin-js').hidden = true;
  empezar();
}());
