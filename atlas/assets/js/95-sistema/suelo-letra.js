/* =====================================================================================================
   95-sistema/suelo-letra.js · suelo de 13 px para el texto de las vistas (04-12-2026, auditoría visual V-5)
   -----------------------------------------------------------------------------------------------------
   Muchas vistas heredadas fijan tamaños de 9-12,8 px en línea o con reglas muy específicas (tablas de holotipos,
   yacimientos, aula, recursos, coexistencias…). En lugar de perseguirlas una a una, tras cada repintado de la vista
   activa (y de la portada del atlas) se mide el tamaño calculado de cada elemento con texto propio y, si es menor
   de 13 px, se fija a 13 px con prioridad. No toca el texto de los SVG (su tamaño depende del viewBox) ni el
   que ya es igual o mayor. Escucha solo altas y bajas de nodos (no atributos), con espera de 150 ms; sin red ni
   almacenamiento. Revertir: quitar este archivo de atlas/index.html.

   10-12-2026 · Petición de la titular: «La tipografía de lectura sigue siendo muy pequeña». Casi la mitad del texto
   del atlas (64 % en la vista de clima) quedaba entre 11 y 14 px. El suelo pasa a dos niveles: 17 px para el texto
   de lectura (párrafos, listas, tablas, pies de imagen, definiciones, y lo que va dentro de ellos) y 15 px para el
   resto (botones, chips, etiquetas, metadatos). Sigue sin reducir nada que ya sea mayor, sin tocar los SVG y sin los
   rótulos de barras y ejes de cronología, que tienen su propio ajuste. La primera pasada es inmediata.
   ===================================================================================================== */
(function () {
  'use strict';
  if (window.PBSueloLetra) return;
  var MIN = 15, LECTURA = 17, pendiente = false;
  var BLOQUES_LECTURA = 'p,li,dd,dt,td,th,blockquote,figcaption,label,summary,caption';
  var NO_LECTURA = 'button,select,option,[class*="chip"],[class*="badge"],[class*="tag"],[class*="pill"],[role="tab"],nav';
  var SIN_SUELO = 'svg,canvas,.continent-axis,.continent-bar,.leaflet-marker-icon,.leaflet-control,[data-pb-sin-suelo]';
  function suelo(e) {
    if (e.closest(SIN_SUELO)) return 0;
    if (e.closest(NO_LECTURA)) return MIN;
    return e.closest(BLOQUES_LECTURA) ? LECTURA : MIN;
  }
  function aplicar() {
    pendiente = false;
    var cambios = 0;
    barrasCortas();
    ejeSinSolapes();
    var raices = document.querySelectorAll('#main-content .view-section.active, #pb-hub, #detailView, [role="dialog"]');
    raices.forEach(function (raiz) {
      var els = raiz.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.namespaceURI === 'http://www.w3.org/2000/svg') continue;
        var propio = false;
        for (var c = e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3 && c.textContent.trim().length > 1) { propio = true; break; } }
        if (!propio) continue;
        var min = suelo(e);
        if (!min) continue;
        var fs = parseFloat(getComputedStyle(e).fontSize);
        if (fs && fs < min - 0.05) { e.style.setProperty('font-size', min + 'px', 'important'); cambios++; }
      }
    });
    // Con letra mayor, una tabla o una lista pueden pasar a desplazarse: se avisa a regiones.js para que las haga
    // accesibles con el teclado (tabindex y nombre), como hace con las demás regiones desplazables.
    if (cambios && window.PBRegiones) window.PBRegiones.revisar();
  }
  // Barras de rango demasiado cortas para su rótulo (vista Continentes): el rótulo se recortaba («20 M», «9.8»); se
  // oculta a la vista y se conserva como título emergente. La fecha completa sigue en la columna de la izquierda.
  function barrasCortas() {
    document.querySelectorAll('#main-content .view-section.active .continent-bar').forEach(function (b) {
      var corta = b.scrollWidth > b.clientWidth + 1;
      if (corta && !b.classList.contains('pb-barra-corta')) { b.classList.add('pb-barra-corta'); if (!b.title) b.title = b.textContent.trim(); }
      else if (!corta && b.classList.contains('pb-barra-corta')) b.classList.remove('pb-barra-corta');
    });
  }
  // Rótulos del eje que se solapan (Continentes: «1 Ma», «300 ka» y «Hoy» se montaban): se oculta el que pisa al
  // anterior, salvo el último («Hoy»), que manda.
  function ejeSinSolapes() {
    document.querySelectorAll('#main-content .view-section.active .continent-axis').forEach(function (eje) {
      var r = Array.prototype.slice.call(eje.children).filter(function (x) { return x.textContent.trim(); });
      r.forEach(function (x) { x.style.removeProperty('visibility'); });
      var ultimo = r[r.length - 1], fin = ultimo ? ultimo.getBoundingClientRect().left - 4 : Infinity, prev = -Infinity;
      r.forEach(function (x, i) {
        var b = x.getBoundingClientRect();
        if (i < r.length - 1 && (b.left < prev + 4 || b.right > fin)) { x.style.setProperty('visibility', 'hidden'); return; }
        prev = b.right;
      });
    });
  }
  function programar() { if (pendiente) return; pendiente = true; setTimeout(aplicar, 150); }
  function iniciar() {
    var main = document.getElementById('main-content');
    if (main) new MutationObserver(programar).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    var hub = document.getElementById('pb-hub');
    if (hub) new MutationObserver(programar).observe(hub, { childList: true, subtree: true });
    var det = document.getElementById('detailView');
    if (det) new MutationObserver(programar).observe(det, { childList: true, subtree: true });
    aplicar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
  window.PBSueloLetra = { aplicar: aplicar };
})();
