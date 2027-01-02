/* Leer las herramientas (02-01-2027): cuatro dibujos que se prueban. Lo común está en actividad.js. */
(function () {
  'use strict';
  var D = document, A = window.PBActividad, id = A.id, poner = A.poner;
  A.conmutar('b1', 'ver', '1, el talón: donde cayó el golpe. 2, el bulbo: un abultamiento justo debajo. 3, las ondas, como en el agua. 4, el hueco que la lasca dejó en el núcleo.', '');

  /* Golpear: cinco golpes, cinco lascas. */
  var f2 = id('f2'), r2 = id('r2'), golpe = id('golpe'), perc = f2.querySelector('.perc'), n2 = 0;
  var T2 = ['', 'Salta la primera lasca: delgada y con un filo que corta.', 'Otra lasca, y otro hueco en el núcleo.', 'El borde de cada hueco sirve de apoyo para el golpe siguiente.',
    'El núcleo empieza a tener su propio filo, más grueso.', 'Cinco golpes: cinco lascas y un núcleo que también corta. Con una sola piedra ya tiene varios útiles.'];
  function pinta2(n) {
    n2 = n; f2.dataset.n = n;
    [].forEach.call(f2.querySelectorAll('[data-g]'), function (g) { g.classList.toggle('ya', Number(g.dataset.g) <= n); });
    golpe.disabled = n >= 5; poner(r2, T2[n]);
  }
  golpe.addEventListener('click', function () {
    perc.classList.add('da'); setTimeout(function () { perc.classList.remove('da'); }, 160);
    pinta2(n2 + 1);
    if (n2 >= 5) id('golpe0').focus();
  });
  id('golpe0').addEventListener('click', function () { pinta2(0); golpe.focus(); });

  /* Bifaz: una cara con tantos huecos como indica el control; el contorno pasa de irregular a casi simétrico. */
  var tal = id('tal'), num = id('tal-n'), r3 = id('r3'), bf = id('bf'), SVG = 'http://www.w3.org/2000/svg';
  function crear(t, a) { var e = D.createElementNS(SVG, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }
  // Media anchura del lado s (−1 izquierda, 1 derecha) a la altura v (0, punta; 1, base). «t» va de 0, sin tallar, a 1.
  function ancho(v, s, t) {
    var regular = 184 * Math.pow(v, 0.8) * Math.pow(1 - v, 0.42); // punta afilada y base redondeada
    var tosco = 144 * Math.pow(v, 0.36) * Math.pow(1 - v, 0.3) * (1 + s * 0.16 * Math.sin(5.2 * v + 0.6) + 0.07 * Math.sin(13 * v + s));
    return regular * t + tosco * (1 - t);
  }
  function punto(v, s, t, k) { return [180 + s * ancho(v, s, t) * k, 22 + 286 * v]; }
  var z = function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); };
  function bifaz(n, hablar) {
    var t = Math.pow(n / 30, 0.8), i, d = '';
    var w = function (k) { return (1 - Math.cos(Math.PI * k / 44)) / 2; }; // más puntos en los extremos, que son curvos
    for (i = 0; i <= 44; i++) d += (i ? 'L' : 'M') + z(punto(w(i), 1, t, 1));
    for (i = 43; i > 0; i--) d += 'L' + z(punto(w(i), -1, t, 1));
    bf.textContent = '';
    var c = crear('clipPath', { id: 'hr-bf' }); c.appendChild(crear('path', { d: d + 'Z' })); bf.appendChild(c);
    bf.appendChild(crear('path', { d: d + 'Z', 'class': 'hr-p' }));
    var g = crear('g', { 'clip-path': 'url(#hr-bf)' }); bf.appendChild(g);
    for (i = 1; i <= n; i++) {
      var s = i % 2 ? 1 : -1, v = 0.07 + 0.86 * ((i * 0.618034) % 1), m = i < 13 ? 0.1 : i < 22 ? 0.075 : 0.055, fondo = i < 13 ? (i % 3) * 0.07 - 0.06 : i < 22 ? 0.32 : 0.58;
      var a = punto(Math.max(0.01, v - m), s, t, 1.04), b = punto(Math.min(0.99, v + m), s, t, 1.04), q = punto(v, s, t, fondo), qa = punto(Math.max(0.01, v - m * 0.9), s, t, fondo + 0.16), qb = punto(Math.min(0.99, v + m * 0.9), s, t, fondo + 0.16);
      g.appendChild(crear('path', { d: 'M' + z(a) + ' Q' + z(qa) + ' ' + z(q) + ' Q' + z(qb) + ' ' + z(b) + ' Z', 'class': ['hr-p2', 'hr-p', 'hr-p3'][i % 3], 'data-hueco': i }));
    }
    bf.appendChild(crear('path', { d: d + 'Z', 'class': 'hr-ar' }));
    num.textContent = n;
    var x = n === 0 ? 'Una lasca muy grande, todavía sin trabajar.' : n < 10 ? 'Los primeros golpes quitan lo que sobra: aún no hay una forma clara.' :
      n < 15 ? 'Como la media de Konso de hace entre 1,75 y 1,45 Ma: pocos golpes y un contorno irregular.' : n < 20 ? 'Como la media de hace entre 1,4 y 1,25 Ma: la punta y los lados son más regulares.' :
      n < 28 ? 'Cada vez más golpes, y más pequeños, para corregir el contorno.' : 'Como la media de hace 0,85 Ma: piezas más finas y, algunas, muy simétricas.';
    tal.setAttribute('aria-valuetext', n + (n === 1 ? ' trozo quitado. ' : ' trozos quitados. ') + x); poner(r3, hablar ? x : '');
  }
  tal.addEventListener('input', function () { bifaz(Number(tal.value), true); });
  [].forEach.call(D.querySelectorAll('[data-tal]'), function (b) { b.addEventListener('click', function () { tal.value = b.dataset.tal; bifaz(Number(tal.value), true); }); });
  bifaz(0, false);

  /* Núcleo preparado: tres pasos. */
  var f4 = id('f4'), r4 = id('r4'), prep = id('prep'), n4 = 0;
  var T4 = ['', 'Paso 1. Se golpea todo el borde: así queda un apoyo para los golpes siguientes.', 'Paso 2. Se quitan lascas de la cara de arriba, desde el borde hacia el centro. Las aristas que quedan guiarán el último golpe.',
    'Paso 3. Un solo golpe en el borde, y sale una punta triangular. La forma estaba decidida antes de darlo.'];
  function pinta4(n) { n4 = n; f4.dataset.n = n; prep.disabled = n >= 3; poner(r4, T4[n]); }
  prep.addEventListener('click', function () { pinta4(n4 + 1); if (n4 >= 3) id('prep0').focus(); });
  id('prep0').addEventListener('click', function () { pinta4(0); prep.focus(); });
})();
