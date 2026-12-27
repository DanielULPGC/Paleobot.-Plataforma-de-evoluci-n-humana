/* Preguntas y dudas abiertas (27-12-2026): aviso de vigencia, abrir todas y enlaces directos a una pregunta. */
(function () {
  'use strict';
  var aviso = document.getElementById('aviso-vigencia'), estado = document.getElementById('vigencia-estado');
  var r = aviso.dataset.revision.split('-').map(Number), hoy = new Date();
  var meses = (hoy.getFullYear() - r[0]) * 12 + hoy.getMonth() + 1 - r[1] - (hoy.getDate() < r[2] ? 1 : 0);
  if (meses >= 12) {
    aviso.classList.add('vencido');
    estado.textContent = 'Atención: han pasado ' + meses + ' meses desde la última revisión. Trate estas respuestas como un punto de partida y compruébelas.';
    estado.hidden = false;
  }
  var todas = [].slice.call(document.querySelectorAll('#frecuentes details')), boton = document.getElementById('abrir-todas');
  function rotulo() { boton.textContent = todas.every(function (d) { return d.open; }) ? 'Cerrar todas' : 'Abrir todas'; }
  boton.hidden = false;
  boton.addEventListener('click', function () { var abrir = !todas.every(function (d) { return d.open; }); todas.forEach(function (d) { d.open = abrir; }); rotulo(); });
  todas.forEach(function (d) { d.addEventListener('toggle', rotulo); });
  function destino() { var e = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e && e.tagName === 'DETAILS') { e.open = true; e.scrollIntoView(); } }
  window.addEventListener('hashchange', destino); destino();
  window.addEventListener('beforeprint', function () { todas.forEach(function (d) { d.open = true; }); });
})();
