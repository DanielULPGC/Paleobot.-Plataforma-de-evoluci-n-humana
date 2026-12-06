/* =====================================================================================================
   95-sistema/ficha.js · ficha de especie como página de manual (PB-GH-11, tanda T4, L2; notas/05 § 9)
   -----------------------------------------------------------------------------------------------------
   La ficha (#detailView) la pinta 002 (showDetail) y la repintan varias capas; este archivo NO la recrea:
   tras cada apertura o repintado (observa la clase y los hijos de #detailView) hace estos ajustes idempotentes:
     1. marca el panel con .pb-ficha (ficha.css: panel lateral de unos 40 rem en escritorio, pantalla completa
        en teléfono, cabecera de manual). La clase «active» la siguen poniendo y quitando los módulos de
        siempre; el gestor de diálogos (dialogos.js) la observa igual que antes.
     2. lleva la figura de la imagen principal (.species-media-figure: copia local de img/taxones/ con su
        crédito y licencia) al principio de la pestaña «General», antes de «Preguntas para reflexionar»;
     3. da al minimapa una alternativa textual: nombre accesible con la región y las coordenadas, y un párrafo
        visible bajo el mapa que dice lo mismo y explica el fondo local de costas cuando no hay teselas;
     4. en teléfono, mide la fila de acciones (para fijar las pestañas debajo) y vuelve al principio al pasar a
        otra especie; al cambiar de pestaña con la ficha desplazada, deja las pestañas arriba.
   No cambia textos académicos ni de la ficha; una escucha de clic en burbuja sobre el panel, ninguna en captura. Revertir: quitar el archivo y
   ficha.css de atlas/index.html.
   ===================================================================================================== */
(function () {
  'use strict';
  if (window.PBFicha) return;
  var panel = null, programado = false, ultimoTitulo = '';
  var TELEFONO = window.matchMedia ? window.matchMedia('(max-width: 47.99rem)') : null;

  function imagenPrimero() {
    var gen = panel.querySelector('#pane-gen');
    var fig = gen && gen.querySelector(':scope > .species-media-figure');
    if (fig && gen.firstElementChild !== fig) gen.insertBefore(fig, gen.firstElementChild);
  }
  function alternativaMapa() {
    var card = panel.querySelector('.detail-map-card');
    if (!card) return;
    var mapa = card.querySelector('.detail-leaflet-map');
    if (!mapa) return;
    var h4 = card.querySelector('.detail-map-card-header h4');
    var region = h4 ? h4.textContent.replace(/\s+/g, ' ').replace(/^\s*Yacimiento:\s*/i, '').trim() : '';
    var c = card.querySelector('.detail-map-coords');
    var coords = c ? c.textContent.trim() : '';
    var id = mapa.id + '-alt';
    var p = document.getElementById(id);
    if (!p) {
      p = document.createElement('p');
      p.id = id;
      p.className = 'pb-ficha-mapa-alt';
      mapa.insertAdjacentElement('afterend', p);
    }
    var texto = 'Ubicación del yacimiento: ' + (region || 'sin región') + (coords ? ' · coordenadas ' + coords + ' (latitud, longitud)' : '') +
      '. Sin conexión con OpenStreetMap, el fondo es un contorno local de costas (Natural Earth, dominio público).';
    if (p.textContent !== texto) p.textContent = texto;
    var nombre = 'Minimapa del yacimiento: ' + (region || '') + (coords ? ', ' + coords : '');
    if (mapa.getAttribute('aria-label') !== nombre) mapa.setAttribute('aria-label', nombre);
    if (mapa.getAttribute('aria-describedby') !== id) mapa.setAttribute('aria-describedby', id);
    if (mapa.getAttribute('role') !== 'region') mapa.setAttribute('role', 'region');
  }
  // Teléfono: la ficha entera se desplaza (ficha.css). Las pestañas se fijan bajo la fila de acciones, cuya
  // altura cambia con el tamaño de letra; al pasar a otra especie («‹ n/50 ›») se vuelve al principio.
  function telefono() {
    if (!TELEFONO || !TELEFONO.matches) return;
    var acc = panel.querySelector('.panel-actions');
    if (acc) {
      var h = Math.ceil(acc.getBoundingClientRect().height) + 'px';
      if (panel.style.getPropertyValue('--pb-ficha-acciones') !== h) panel.style.setProperty('--pb-ficha-acciones', h);
    }
    var t = (document.getElementById('detailViewTitle') || {}).textContent || '';
    if (t !== ultimoTitulo) { ultimoTitulo = t; panel.scrollTop = 0; }
  }
  // Identidad «Estrato» (04-12-2026): ficha como etiqueta de museo. Bajo la cabecera, una barra de rango temporal
  // con la escala de la portada (logarítmica, 23 Ma → presente) leída de la pastilla de fechas que ya pinta 002; si
  // la fecha no se puede leer, no se dibuja. Y coma decimal (norma RAE) en las fechas de la cabecera y de las listas.
  var ESCALA = [[23, '23 Ma'], [7, '7 Ma'], [2, '2 Ma'], [0.5, '500 ka'], [0.1, '100 ka'], [0, 'hoy']];
  function posicion(ma) { // 0 = 23 Ma (izquierda) … 100 = presente (derecha)
    var f = function (x) { return Math.log10(x + 0.05); };
    return Math.max(0, Math.min(100, 100 * (f(23) - f(ma)) / (f(23) - f(0))));
  }
  function leerRango(texto, id) {
    var t = String(texto || '').toLowerCase().replace(/,/g, '.').replace(/[–—−]/g, '-').replace(/\(.*?\)/g, '');
    var re = /(\d+(?:\.\d+)?)\s*(ma|ka)?/g, m, nums = [];
    while ((m = re.exec(t))) nums.push([parseFloat(m[1]), m[2] || '']);
    if (!nums.length) return null;
    var unidadFinal = nums[nums.length - 1][1] || (/ka/.test(t) ? 'ka' : 'ma');
    var aMa = function (n) { var u = n[1] || unidadFinal; return u === 'ka' ? n[0] / 1000 : n[0]; };
    var a = aMa(nums[0]), b = nums.length > 1 ? aMa(nums[1]) : a;
    if (/sapiens$/.test(id || '') || /presente|actual/.test(t)) b = 0;
    if (!(a >= 0 && a <= 30)) return null;
    return { desde: Math.max(a, b), hasta: Math.min(a, b), aproximado: /[~≈≥]/.test(t) };
  }
  function comaDecimal(raiz) {
    (raiz || document).querySelectorAll('.sp-tag, .sp-tags span, .tree-item > div > div:nth-child(2)').forEach(function (e) {
      if (e.children.length) return;
      var t = e.textContent;
      if (/\d\.\d/.test(t) && /(ma|ka)\b/i.test(t)) { var n = t.replace(/(\d)\.(\d)/g, '$1,$2'); if (n !== t) e.textContent = n; }
    });
    /* 06-12-2026 · Auditoría (CI-9): el mapa (coordenadas, focos, lista de yacimientos) y la filogenia (nodos) mostraban
       punto decimal mientras el resto del atlas usa coma. Se recorre el texto visible y se cambia el punto por la coma
       solo en cifras que acompañan a Ma, ka o grados; nunca en DOI, direcciones ni campos de formulario. */
    var raizTexto = raiz || document.body;
    if (!raizTexto || !document.createTreeWalker) return;
    var w = document.createTreeWalker(raizTexto, NodeFilter.SHOW_TEXT, {
      acceptNode: function (nodo) {
        var p = nodo.parentElement;
        if (!p || p.closest('script, style, textarea, input, select, [contenteditable], a[href*="doi"], .references, .references-list, .debate-ref-list, .bibliography, [lang]:not([lang^="es"])')) return NodeFilter.FILTER_REJECT;
        return /\d\.\d/.test(nodo.data) && /(\d\s*(Ma|ka)\b|\d°)/.test(nodo.data) && !/(doi|https?:|\d\.\d+\/)/i.test(nodo.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodos = [], nodo;
    while ((nodo = w.nextNode())) nodos.push(nodo);
    /* Corrección tras la verificación independiente (PR n.º 56, C8): solo la cifra unida a la unidad, o un intervalo
       que termina en ella («1.85-1.78 Ma»); los separadores de millares («3.280 m», «100.000 años») no se tocan. */
    var cifraConUnidad = /(\d+)\.(\d+)(?=(?:\s*(?:[-–]|y|a)\s*\d+(?:[.,]\d+)?)?\s*(?:Ma|ka)\b|\s*°)/g;
    nodos.forEach(function (n) { var nuevo = n.data.replace(cifraConUnidad, '$1,$2'); if (nuevo !== n.data) n.data = nuevo; });
  }
  function barraRango() {
    var meta = panel.querySelector('.panel-header-meta');
    if (!meta) return;
    var pastilla = meta.querySelector('.sp-tag');
    var titulo = (panel.querySelector('.panel-header h2') || {}).textContent || '';
    var debatida = !!meta.querySelector('.badge-debatida, .badge-revision');
    var r = pastilla ? leerRango(pastilla.textContent, /sapiens$/i.test(titulo.trim()) ? 'sapiens' : '') : null;
    var caja = panel.querySelector('.pb-ficha-rango');
    var clave = r ? [r.desde, r.hasta, debatida].join('|') : '';
    if (!r) { if (caja) caja.remove(); return; }
    if (caja && caja.getAttribute('data-clave') === clave) return;
    if (!caja) { caja = document.createElement('figure'); caja.className = 'pb-ficha-rango'; meta.insertAdjacentElement('afterend', caja); }
    caja.setAttribute('data-clave', clave);
    var x0 = posicion(r.desde), x1 = posicion(r.hasta), punto = Math.abs(x1 - x0) < 1.2;
    var marcas = ESCALA.map(function (e) { return '<span class="pb-ficha-rango-marca" style="left:' + posicion(e[0]).toFixed(2) + '%">' + e[1] + '</span>'; }).join('');
    caja.innerHTML = '<figcaption>Lugar en el tiempo <span>(escala logarítmica)</span></figcaption>' +
      '<div class="pb-ficha-rango-eje" aria-hidden="true">' + marcas +
      '<span class="pb-ficha-rango-barra' + (debatida ? ' es-debatida' : '') + (punto ? ' es-punto' : '') + '" style="left:' +
      (punto ? x0 : x0).toFixed(2) + '%;width:' + (punto ? 0 : (x1 - x0)).toFixed(2) + '%"></span></div>';
    var txt = (pastilla.textContent || '').trim();
    caja.setAttribute('aria-label', 'Lugar en el tiempo: ' + txt + (debatida ? ', atribución en debate' : '') + '.');
    caja.setAttribute('role', 'img');
  }

  function ajustar() {
    programado = false;
    comaDecimal(document.getElementById('main-content'));
    if (!panel || !panel.classList.contains('active')) { ultimoTitulo = ''; return; }
    if (!panel.classList.contains('pb-ficha')) panel.classList.add('pb-ficha');
    imagenPrimero();
    comaDecimal(panel);
    barraRango();
    alternativaMapa();
    telefono();
  }
  function programar() {
    if (programado) return;
    programado = true;
    setTimeout(ajustar, 80);
  }
  function iniciar() {
    panel = document.getElementById('detailView');
    if (!panel) return;
    new MutationObserver(programar).observe(panel, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
    var main = document.getElementById('main-content'), comaProg = false;
    if (main) new MutationObserver(function () {
      if (comaProg) return; comaProg = true;
      setTimeout(function () { comaProg = false; comaDecimal(main); }, 120);
    }).observe(main, { childList: true, subtree: true });
    // Teléfono: al cambiar de pestaña con la ficha desplazada, las pestañas quedan arriba y el contenido nuevo
    // empieza a la vista (burbuja; la pestaña la sigue cambiando 017).
    panel.addEventListener('click', function (e) {
      if (!TELEFONO || !TELEFONO.matches || !e.target.closest || !e.target.closest('[role="tab"], .tab-item')) return;
      var tabs = panel.querySelector('.tabs-container');
      var acc = panel.querySelector('.panel-actions');
      if (!tabs) return;
      var y = tabs.offsetTop - (acc ? acc.offsetHeight : 0);
      if (panel.scrollTop > y) panel.scrollTop = y;
    });
    programar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
  window.PBFicha = { ajustar: ajustar };
})();
