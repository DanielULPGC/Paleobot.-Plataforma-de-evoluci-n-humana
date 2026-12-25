/* PaleoBot · portada con fósil (25-12-2026).
   1. Convierte las tres claves en pestañas (sin JavaScript se leen seguidas y se ven todos los trazos).
   2. Carga la corona 3D solo cuando la persona se acerca a ella: la primera pantalla no descarga three.js. */
(function () {
  'use strict';
  var figura = document.getElementById('lectura');
  var claves = figura ? Array.prototype.slice.call(figura.querySelectorAll('.claves > li')) : [];
  if (claves.length) {
    var lista = figura.querySelector('.claves');
    var barra = document.createElement('div');
    barra.className = 'selector';
    barra.setAttribute('role', 'tablist');
    barra.setAttribute('aria-label', 'Leer la pieza');
    lista.setAttribute('role', 'presentation');
    var botones = claves.map(function (li, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'pestana-' + (i + 1); b.textContent = li.querySelector('h2').textContent;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', li.id);
      li.setAttribute('role', 'tabpanel'); li.tabIndex = 0; li.setAttribute('aria-labelledby', b.id);
      b.addEventListener('click', function () { ver(i); });
      barra.appendChild(b);
      return b;
    });
    var ver = function (k) {
      figura.setAttribute('data-paso', String(k + 1));
      botones.forEach(function (b, i) {
        b.setAttribute('aria-selected', String(i === k)); b.tabIndex = i === k ? 0 : -1;
        claves[i].classList.toggle('vista', i === k);
      });
    };
    barra.addEventListener('keydown', function (e) {
      var k = botones.indexOf(document.activeElement), n = botones.length;
      var d = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: n - 1 }[e.key];
      if (k < 0 || d === undefined) return;
      e.preventDefault(); d = (d + n) % n; ver(d); botones[d].focus();
    });
    lista.parentNode.insertBefore(barra, lista);
    figura.classList.add('activa');
    ver(0);
  }

  var GUIONES = ['inner-green-assets/three.min.js', 'datos.js', '../../assets/cronologia-tipada.js', 'estrato/estrato.js'];
  var cargada = false;
  function cargar() {
    if (cargada) return;
    cargada = true;
    GUIONES.forEach(function (ruta) {
      var g = document.createElement('script');
      g.src = ruta; g.async = false; // conserva el orden
      document.body.appendChild(g);
    });
  }
  var marco = document.getElementById('columna');
  if (!marco) return;
  if ('IntersectionObserver' in window) {
    var ojo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ojo.disconnect(); cargar(); } }, { rootMargin: '700px 0px' });
    ojo.observe(marco);
  } else cargar();
})();
