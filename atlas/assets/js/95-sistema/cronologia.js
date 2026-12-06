/* =====================================================================================================
   95-sistema/cronologia.js · Cronología: la primera tarjeta en el primer pantallazo (PB-GH-11, T4, L2)
   -----------------------------------------------------------------------------------------------------
   La leyenda metodológica de Cronología (aside.evidence-legend-panel: «Lee cada taxón con cautela
   metodológica», las cinco etiquetas de evidencia y su nota) empujaba la lista de taxones fuera de la
   primera pantalla en teléfono. Se conserva íntegra y se MUEVE dentro de un desplegable nuevo
   <details class="pb-leyenda-etiquetas"> «Qué significan las etiquetas», colocado donde estaba. Dentro se
   añade una línea de interfaz que hace visible lo que antes solo decía el title de la barra temporal de cada
   tarjeta («Sólido = evidencia directa; punteado = extensión inferida»). La «Tarea de aula» ya era un
   desplegable cerrado y no cambia. El aspecto de las tarjetas (un único código de incertidumbre) lo da
   cronologia.css. Una sola vez al iniciar (la vista es estática; 002 solo repinta #timelineList).
   Revertir: quitar este archivo y cronologia.css de atlas/index.html.
   ===================================================================================================== */
(function () {
  'use strict';
  if (window.PBCronologia) return;
  function iniciar() {
    var vista = document.getElementById('view-timeline');
    var aside = vista && vista.querySelector(':scope > .evidence-legend-panel');
    if (!aside || aside.closest('details.pb-leyenda-etiquetas')) return;
    var d = document.createElement('details');
    d.className = 'pb-leyenda-etiquetas';
    var s = document.createElement('summary');
    s.textContent = 'Qué significan las etiquetas';
    d.appendChild(s);
    aside.parentNode.insertBefore(d, aside);
    d.appendChild(aside);
    var barra = document.createElement('p');
    barra.className = 'pb-leyenda-barra';
    var muestra1 = document.createElement('span'); muestra1.className = 'pb-leyenda-muestra pb-directa'; muestra1.setAttribute('aria-hidden', 'true');
    var muestra2 = document.createElement('span'); muestra2.className = 'pb-leyenda-muestra pb-inferida'; muestra2.setAttribute('aria-hidden', 'true');
    // 06-12-2026: la barra de cada tarjeta pasa a ser «Lugar en el tiempo» (véase rangos(), más abajo).
    barra.appendChild(document.createTextNode('Barra de cada tarjeta: lugar del intervalo en la escala de 23 Ma a hoy (logarítmica, como en la portada y en la ficha); '));
    barra.appendChild(muestra1);
    barra.appendChild(document.createTextNode(' continua si la atribución está aceptada; '));
    barra.appendChild(muestra2);
    barra.appendChild(document.createTextNode(' discontinua si está en debate o en revisión. Las etiquetas en ámbar señalan incertidumbre (taxón debatido, evidencia en debate o en revisión).'));
    aside.appendChild(barra);
  }

  /* 06-12-2026 · «Lugar en el tiempo» en cada tarjeta. La barra heredada (.v34-timebar, 007) pintaba un tramo
     continuo de anchura (inicio − fin) / inicio, acotada entre el 18 % y el 90 %, y lo presentaba como «evidencia
     directa» frente a «extensión inferida»: no correspondía a ningún dato. Se conserva en el DOM, se oculta
     (cronologia.css) y en su lugar se dibuja el intervalo de la propia tarjeta en la escala logarítmica de 23 Ma a
     hoy de la portada y de la ficha; discontinua si la tarjeta está marcada como debatida o en revisión. Es
     decorativa (aria-hidden): el intervalo ya se lee en la etiqueta de fecha de la tarjeta. */
  function posicion(ma) { var f = function (x) { return Math.log10(x + 0.05); }; return Math.max(0, Math.min(100, 100 * (f(23) - f(ma)) / (f(23) - f(0)))); }
  function leerRango(texto, id) {
    var t = String(texto || '').toLowerCase().replace(/,/g, '.').replace(/[–—−]/g, '-').replace(/\(.*?\)/g, '');
    var re = /(\d+(?:\.\d+)?)\s*(ma|ka)?/g, m, nums = [];
    while ((m = re.exec(t))) nums.push([parseFloat(m[1]), m[2] || '']);
    if (!nums.length) return null;
    var unidadFinal = nums[nums.length - 1][1] || (/ka/.test(t) ? 'ka' : 'ma');
    var aMa = function (n) { var u = n[1] || unidadFinal; return u === 'ka' ? n[0] / 1000 : n[0]; };
    var a = aMa(nums[0]), b = nums.length > 1 ? aMa(nums[1]) : a;
    if (/sapiens/.test(id || '') || /presente|actual|hoy/.test(t)) b = 0;
    if (!(a >= 0 && a <= 30)) return null;
    return { desde: Math.max(a, b), hasta: Math.min(a, b) };
  }
  function rangos() {
    var lista = document.getElementById('timelineList');
    if (!lista) return;
    lista.querySelectorAll('.species-item').forEach(function (el) {
      var tag = Array.prototype.find.call(el.querySelectorAll('.sp-tag'), function (t) { return /\d/.test(t.textContent) && /(ma|ka)\b/i.test(t.textContent); });
      if (!tag) return;
      var debatida = !!el.querySelector('.badge-debatida, .badge-revision, .v34-debated-badge');
      var r = leerRango(tag.textContent, el.getAttribute('data-id') || '');
      var clave = r ? [r.desde, r.hasta, debatida].join('|') : '';
      var caja = el.querySelector(':scope > .pb-tarjeta-rango');
      if (!r) { if (caja) caja.remove(); return; }
      if (caja && caja.getAttribute('data-clave') === clave) return;
      if (!caja) { caja = document.createElement('div'); caja.className = 'pb-tarjeta-rango'; caja.setAttribute('aria-hidden', 'true'); el.appendChild(caja); }
      caja.setAttribute('data-clave', clave);
      var x0 = posicion(r.desde), x1 = posicion(r.hasta), ancho = Math.max(x1 - x0, 0);
      caja.innerHTML = '<span class="pb-tarjeta-rango-barra' + (debatida ? ' es-debatida' : '') + (ancho < 1.2 ? ' es-punto' : '') + '"></span>';
      var barraEl = caja.firstChild;
      barraEl.style.left = x0.toFixed(2) + '%';
      barraEl.style.width = ancho.toFixed(2) + '%';
    });
  }
  var programado = false;
  function programar() { if (programado) return; programado = true; requestAnimationFrame(function () { programado = false; rangos(); }); }
  function observar() {
    rangos();
    var lista = document.getElementById('timelineList');
    if (lista && window.MutationObserver) new MutationObserver(programar).observe(lista, { childList: true, subtree: true });
  }
  function arrancar() { iniciar(); observar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar, { once: true });
  else arrancar();
  window.PBCronologia = { iniciar: iniciar, rangos: rangos };
})();
