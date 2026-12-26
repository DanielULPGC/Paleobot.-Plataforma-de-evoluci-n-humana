/* =====================================================================================================
   PaleoBot · cronología revisada en la ficha del atlas (cronologia-ficha.js)
   10-12-2026 · Decisión de la titular: la cronología tipada (tipo de evidencia, dato, método y relación de la datación)
   se muestra en todo el recurso con el mismo formato que en la consulta ligera. Este archivo la añade al principio de la
   pestaña «General» de cada ficha, a partir de assets/cronologia-tipada.js (generado desde el catálogo). No cambia la
   lógica de la ficha: envuelve window.showDetail y, cuando termina, inserta el bloque. Revertir: quitar el archivo.
   ===================================================================================================== */
(function () {
  'use strict';
  /* Entradas con un solo fósil o un solo lugar fechado: sus cifras son una fecha estimada, no una duración. */
  var UNA_FECHA = ['dryopithecus', 'pierolapithecus', 'anoiapithecus', 'nakalipithecus', 'chororapithecus', 'sahel',
    'deyiremeda', 'bahrelghazali', 'prometheus', 'garhi', 'sediba', 'georgicus', 'antecessor', 'cepranensis', 'rhodesiensis',
    'helmei', 'daliensis', 'juluensis', 'soloensis', 'penghu', 'gautengensis', 'naledi', 'jebel_irhoud', 'idaltu', 'flores'];
  var EDAD_MINIMA = ['omo_i', 'luzon', 'morotopithecus'];
  function alcance(id) {
    if (id === 'longi') return 'El cráneo de Harbin tiene al menos 146 ka. Los 309 ka son el límite antiguo de la formación geológica de la que probablemente procede.';
    if (EDAD_MINIMA.indexOf(id) > -1) return 'La fecha que encabeza la ficha es una edad mínima: el fósil puede ser más antiguo.';
    if (UNA_FECHA.indexOf(id) > -1) return 'La fecha que encabeza la ficha es la edad estimada de un fósil o de un yacimiento, no el tiempo que duró el grupo.';
    if (id === 'sapiens') return 'La fecha que encabeza la ficha es la de los fósiles más antiguos que se atribuyen a nuestra especie.';
    return 'Las fechas que encabezan la ficha van del fósil más antiguo al más reciente que se le atribuyen. El cuadro siguiente puede dar la fecha de uno solo de ellos.';
  }
  function insertar(sp) {
    if (!sp || !window.PBCronologia || !window.PBCronologia.registro(sp.id)) return;
    var pane = document.getElementById('pane-gen');
    if (!pane || pane.querySelector('.pb-crono')) return;
    var caja = document.createElement('div');
    caja.className = 'pb-crono-caja';
    caja.innerHTML = window.PBCronologia.html(sp.id, 3);
    // 26-12-2026 · Qué significan las fechas de la cabecera frente al dato de este bloque (petición de la titular).
    var aviso = document.createElement('p');
    aviso.className = 'pb-crono-alcance';
    aviso.textContent = alcance(sp.id);
    caja.insertBefore(aviso, caja.firstChild);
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
