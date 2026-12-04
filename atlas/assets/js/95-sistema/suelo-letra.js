/* =====================================================================================================
   95-sistema/suelo-letra.js · suelo de 13 px para el texto de las vistas (04-12-2026, auditoría visual V-5)
   -----------------------------------------------------------------------------------------------------
   Muchas vistas heredadas fijan tamaños de 9-12,8 px en línea o con reglas muy específicas (tablas de holotipos,
   yacimientos, aula, recursos, coexistencias…). En lugar de perseguirlas una a una, tras cada repintado de la vista
   activa (y de la portada del atlas) se mide el tamaño calculado de cada elemento con texto propio y, si es menor
   de 13 px, se fija a 13 px con prioridad. No toca el texto de los SVG (su tamaño depende del viewBox) ni el
   que ya es igual o mayor. Escucha solo altas y bajas de nodos (no atributos), con espera de 150 ms; sin red ni
   almacenamiento. Revertir: quitar este archivo de atlas/index.html.
   ===================================================================================================== */
(function () {
  'use strict';
  if (window.PBSueloLetra) return;
  var MIN = 13, pendiente = false;
  function aplicar() {
    pendiente = false;
    barrasCortas();
    ejeSinSolapes();
    var raices = document.querySelectorAll('#main-content .view-section.active, #pb-hub');
    raices.forEach(function (raiz) {
      var els = raiz.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.namespaceURI === 'http://www.w3.org/2000/svg' || e.closest('svg')) continue;
        var propio = false;
        for (var c = e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3 && c.textContent.trim().length > 1) { propio = true; break; } }
        if (!propio) continue;
        var fs = parseFloat(getComputedStyle(e).fontSize);
        if (fs && fs < MIN - 0.05) e.style.setProperty('font-size', MIN + 'px', 'important');
      }
    });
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
    programar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
  window.PBSueloLetra = { aplicar: aplicar };
})();
