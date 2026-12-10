/* =====================================================================================================
   PaleoBot · cronología revisada en la ficha del atlas (cronologia-ficha.js)
   10-12-2026 · Decisión de la titular: la cronología tipada (tipo de evidencia, dato, método y relación de la datación)
   se muestra en todo el recurso con el mismo formato que en la consulta ligera. Este archivo la añade al principio de la
   pestaña «General» de cada ficha, a partir de assets/cronologia-tipada.js (generado desde el catálogo). No cambia la
   lógica de la ficha: envuelve window.showDetail y, cuando termina, inserta el bloque. Revertir: quitar el archivo.
   ===================================================================================================== */
(function () {
  'use strict';
  function insertar(sp) {
    if (!sp || !window.PBCronologia || !window.PBCronologia.registro(sp.id)) return;
    var pane = document.getElementById('pane-gen');
    if (!pane || pane.querySelector('.pb-crono')) return;
    var caja = document.createElement('div');
    caja.className = 'pb-crono-caja';
    caja.innerHTML = window.PBCronologia.html(sp.id, 3);
    pane.insertBefore(caja, pane.firstChild);
  }
  function envolver() {
    var original = window.showDetail;
    if (typeof original !== 'function' || original.__pbCrono) return;
    var envuelta = function (sp) {
      var r = original.apply(this, arguments);
      try { insertar(sp); } catch (err) { /* la ficha sigue funcionando sin el bloque */ }
      return r;
    };
    envuelta.__pbCrono = true;
    window.showDetail = envuelta;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', envolver, { once: true });
  else envolver();
})();
