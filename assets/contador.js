/* Contador de visitas de PaleoBot (decisión de la titular, 11-12-2026).
   - Servicio: GoatCounter, por su píxel /count (https://www.goatcounter.com/help/pixel). No se carga código de terceros:
     este archivo solo pide una imagen de 1×1 al dominio del sitio en GoatCounter.
   - Datos enviados: la ruta de la página (sin consulta ni fragmento) y su título. Sin cookies, sin almacenamiento local,
     sin referente.
   - No cuenta si el navegador pide no ser rastreado (Do Not Track o Global Privacy Control), ni fuera de la publicación
     en GitHub Pages (copias locales, pruebas).
   - Solo en el portal visual, el recorrido y el atlas interactivo. El DEA y la consulta ligera no hacen peticiones externas. */
(function () {
  'use strict';
  var CODIGO = 'paleobot-ulpgc';
  var HOST_PUBLICADO = 'danielulpgc.github.io';
  var PREFIJO = '/Paleobot.-Plataforma-de-evoluci-n-humana';
  try {
    if (!CODIGO || location.hostname !== HOST_PUBLICADO) return;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
    var ruta = location.pathname;
    if (ruta.indexOf(PREFIJO) === 0) ruta = ruta.slice(PREFIJO.length) || '/';
    var img = new Image(1, 1);
    img.referrerPolicy = 'no-referrer';
    img.alt = '';
    img.src = 'https://' + CODIGO + '.goatcounter.com/count?p=' + encodeURIComponent(ruta) +
      '&t=' + encodeURIComponent(document.title || '');
  } catch (e) { /* el contador nunca debe romper la página */ }
})();
