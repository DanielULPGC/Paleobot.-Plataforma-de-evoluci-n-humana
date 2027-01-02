/* Atlas de paleoantropología · Curva climática con datos reales (clima.html). 02-01-2027.
   Dibuja la serie LR04 completa (lr04.js, generado desde la serie del atlas) y, debajo, los grupos del atlas (datos.js)
   en la misma escala de tiempo. Una unidad del dibujo es un píxel: se vuelve a dibujar al cambiar el ancho, así la letra
   mide lo mismo en el teléfono y en el ordenador. El eje vertical va invertido, como es costumbre: el frío, abajo. */
(function () {
  'use strict';
  var T = window.PB_LR04, D = window.AtlasPaleo, lienzo = document.getElementById('curva-lienzo');
  if (!T || !D || !lienzo) return;

  var PUNTOS = [];                                             // [miles de años, ‰], de hoy hacia atrás
  T.forEach(function (t, i) { t.v.forEach(function (v, k) { if (k || !i) PUNTOS.push([t.desde + k * t.paso, v]); }); });

  // Media móvil de 200 000 años sobre una rejilla regular de 5000 (los pasos de la serie no son iguales).
  var REJILLA = [], MEDIA = [];
  (function () {
    var i = 0, k, s, n, j;
    for (k = 0; k <= 5320; k += 5) {
      while (PUNTOS[i + 1] && PUNTOS[i + 1][0] < k) i++;
      var a = PUNTOS[i], b = PUNTOS[i + 1] || a;
      REJILLA.push(b[0] === a[0] ? a[1] : a[1] + (b[1] - a[1]) * (k - a[0]) / (b[0] - a[0]));
    }
    for (k = 0; k < REJILLA.length; k++) {
      for (s = n = 0, j = Math.max(0, k - 20); j <= Math.min(REJILLA.length - 1, k + 20); j++) { s += REJILLA[j]; n++; }
      MEDIA.push([k * 5, s / n]);
    }
  })();

  var ESCALAS = {
    todo: { max: 5320, marcas: [5000, 4000, 3000, 2000, 1000, 0], divide: 1000, titulo: 'Millones de años antes del presente', filas: ['primeros', 'austra', 'kenya', 'paran', 'homo', 'sapiens'] },
    millon: { max: 1000, marcas: [1000, 800, 600, 400, 200, 0], divide: 1, titulo: 'Miles de años antes del presente', filas: ['homo', 'neanderthalensis', 'sapiens'] }
  };
  var escala = 'todo';

  function fila(id) {
    var esp = D.taxones.filter(function (t) { return t.id === id; })[0];
    if (esp) return { n: esp.n, c: 'var(--c-homo)', desde: esp.desde * 1000, hasta: esp.hasta * 1000, cursiva: true };
    var l = D.taxones.filter(function (t) { return t.c === id; });
    return {
      n: D.clados[id].nombre, c: D.clados[id].color, cursiva: id !== 'primeros',
      desde: Math.max.apply(null, l.map(function (t) { return t.desde; })) * 1000,
      hasta: Math.min.apply(null, l.map(function (t) { return t.hasta; })) * 1000
    };
  }
  var f1 = function (n) { return n.toFixed(1); };
  var regla = document.createElement('canvas').getContext('2d');
  function largo(txt, px, cursiva) { regla.font = (cursiva ? 'italic ' : '') + px + 'px ' + getComputedStyle(document.body).fontFamily; return regla.measureText(txt).width + 12; }
  var num = function (n, d) { return n.toFixed(d).replace('.', ','); };

  function dibujar() {
    var E = ESCALAS[escala], W = Math.max(280, Math.min(880, Math.floor(lienzo.clientWidth))), movil = W < 560;
    var izq = 26, der = 8, sup = 24, alto = movil ? 190 : 240, letra = movil ? 13.5 : 14, paso = movil ? 26 : 28;
    var x = function (ka) { return izq + (1 - Math.min(ka, E.max) / E.max) * (W - izq - der); };
    var y = function (v) { return sup + (v - 2.55) / (5.15 - 2.55) * alto; };
    var base = sup + alto, yFilas = base + 30, filas = E.filas.map(fila), fin = yFilas + filas.length * paso;
    var dentro = function (p) { return p[0] <= E.max; };
    var traza = function (l) { return 'M' + l.filter(dentro).map(function (p) { return f1(x(p[0])) + ' ' + f1(y(p[1])); }).join('L'); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + (fin + 44) + '" width="' + W + '" height="' + (fin + 44) + '" role="img" aria-labelledby="curva-desc" font-size="' + letra + '">' +
      '<desc id="curva-desc">' + (escala === 'todo'
        ? 'De hace 5,3 millones de años a hoy, la línea desciende hacia el frío y sus oscilaciones se hacen cada vez más amplias. Debajo, los grupos del atlas en la misma escala de tiempo.'
        : 'En el último millón de años la línea sube y baja muchas veces entre épocas frías, con mucho hielo, y épocas cálidas, como la actual. Debajo, Homo, los neandertales y Homo sapiens en la misma escala.') + ' Los valores están en la tabla.</desc>';
    E.marcas.forEach(function (m) {
      var ancla = m === 0 ? 'end' : (x(m) < izq + 12 ? 'start' : 'middle');
      s += '<line class="c-reja" x1="' + f1(x(m)) + '" x2="' + f1(x(m)) + '" y1="' + sup + '" y2="' + fin + '"/>' +
        '<text class="c-suave" x="' + f1(m === 0 ? x(0) + 4 : x(m)) + '" y="' + (fin + 18) + '" text-anchor="' + ancla + '">' + (m ? m / E.divide : 'hoy') + '</text>';
    });
    [3, 4, 5].forEach(function (v) {
      s += '<line class="c-reja" x1="' + izq + '" x2="' + (W - der) + '" y1="' + f1(y(v)) + '" y2="' + f1(y(v)) + '"/>' +
        '<text class="c-suave" x="' + (izq - 7) + '" y="' + f1(y(v)) + '" dy=".35em" text-anchor="end">' + v + '</text>';
    });
    s += '<text class="c-polo" x="' + izq + '" y="14">▲ Más cálido, con menos hielo</text>' +
      '<text class="c-polo" x="' + izq + '" y="' + (base + 15) + '">▼ Más frío, con más hielo</text>' +
      '<path class="c-curva" d="' + traza(PUNTOS) + '" stroke-width="' + (escala === 'todo' ? .9 : 1.7) + '"/>' +
      (escala === 'todo' ? '<path class="c-media" d="' + traza(MEDIA) + '"/>' : '');
    filas.forEach(function (g, i) {
      var a = x(g.desde), b = x(g.hasta), yy = yFilas + i * paso, h = paso - 7, l = largo(g.n, letra, g.cursiva);
      var donde = b - a > l ? 'dentro' : (a - izq > l || a - izq > W - der - b ? 'izq' : 'der');
      s += '<g' + (g.cursiva ? ' font-style="italic"' : '') + '><rect x="' + f1(a) + '" y="' + yy + '" width="' + f1(Math.max(3, b - a)) + '" height="' + h + '" rx="2" style="fill:' + g.c + '"/>' +
        (g.desde > E.max && donde !== 'dentro' ? '<text class="c-dentro" x="' + f1(a + 5) + '" y="' + (yy + h / 2) + '" dy=".35em" aria-hidden="true">◀</text>' : '') +
        '<text class="' + (donde === 'dentro' ? 'c-dentro' : 'c-fuera') + '" x="' + f1(donde === 'dentro' ? a + 6 : donde === 'izq' ? a - 6 : b + 6) + '" y="' + (yy + h / 2) + '" dy=".35em" text-anchor="' + (donde === 'izq' ? 'end' : 'start') + '">' + g.n + '</text></g>';
    });
    s += '<text class="c-suave" x="' + (W - der + 4) + '" y="' + (fin + 37) + '" text-anchor="end">' + E.titulo + '</text></svg>';
    lienzo.innerHTML = s;
    lienzo.dataset.ancho = String(Math.floor(lienzo.clientWidth));
  }

  function tabla() {
    var cortes = [[5321, 4000], [4000, 3000], [3000, 2000], [2000, 1000], [1000, 0]];
    document.getElementById('curva-tabla').innerHTML = cortes.map(function (c) {
      var v = PUNTOS.filter(function (p) { return p[0] < c[0] && p[0] >= c[1]; }).map(function (p) { return p[1]; });
      var calido = Math.min.apply(null, v), frio = Math.max.apply(null, v);
      var media = REJILLA.filter(function (_, k) { return k * 5 < c[0] && k * 5 >= c[1]; });
      media = media.reduce(function (a, b) { return a + b; }, 0) / media.length;
      return '<tr><th scope="row">' + num(Math.min(c[0], 5320) / 1000, 1).replace(',0', '') + ' a ' + (c[1] ? c[1] / 1000 : 'hoy') + '</th><td>' + num(media, 2) + '</td><td>' + num(calido, 2) + '</td><td>' + num(frio, 2) + '</td><td>' + num(frio - calido, 2) + '</td></tr>';
    }).join('');
  }

  var botones = document.getElementById('curva-escalas');
  botones.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    escala = b.dataset.escala;
    botones.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    document.getElementById('curva-aviso').textContent = b.dataset.aviso;
    dibujar();
  });
  dibujar(); tabla();
  if (window.ResizeObserver) new ResizeObserver(function () { if (lienzo.dataset.ancho !== String(Math.floor(lienzo.clientWidth))) dibujar(); }).observe(lienzo);
  window.PBCurvaClima = { puntos: PUNTOS, media: MEDIA, dibujar: dibujar };
})();
