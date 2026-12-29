/* Leer el movimiento en los huesos (28-12-2026): preguntas con respuesta inmediata y cuatro dibujos que se prueban. */
(function () {
  'use strict';
  var D = document, id = function (x) { return D.getElementById(x); };
  // Los nombres científicos van entre guiones bajos y se muestran en cursiva.
  function poner(n, t) { n.textContent = ''; t.split('_').forEach(function (x, i) { var e = D.createElement(i % 2 ? 'i' : 'span'); e.textContent = x; n.appendChild(e); }); }
  var total = id('mv-total'), casos = {};
  [].forEach.call(D.querySelectorAll('.mv-preg'), function (fs) {
    var fb = fs.querySelector('.hu-fb'), textos = fs.querySelector('template').content.querySelectorAll('p'), bien = Number(fs.dataset.ok);
    [].forEach.call(fs.querySelectorAll('input'), function (r) {
      r.addEventListener('change', function () {
        var k = Number(r.value), ok = k === bien, caso = !!fs.closest('.mv-caso');
        fs.classList.remove('bien', 'mal'); fs.classList.add(ok ? 'bien' : 'mal');
        fb.textContent = '';
        var s = D.createElement('strong'); s.textContent = ok ? (caso ? 'Bien razonado. ' : 'Correcto. ') : 'Piénselo otra vez. ';
        fb.appendChild(s);
        [].forEach.call(textos[k].cloneNode(true).childNodes, function (n) { fb.appendChild(n.cloneNode(true)); });
        if (caso) {
          casos[r.name] = ok; var n = Object.keys(casos).length, a = Object.keys(casos).filter(function (c) { return casos[c]; }).length;
          total.textContent = n < 4 ? 'Ha valorado ' + n + ' de 4 casos.' : 'Ha valorado los cuatro casos y coincide con la propuesta en ' + a + '. Si discrepa en alguno, explique con qué prueba lo defendería.';
        }
      });
    });
  });

  /* Pasos: la explicación se abre sola cuando se ha predicho y probado; el índice marca las pistas resueltas. */
  var est = [].slice.call(D.querySelectorAll('.mv-est')), todo = id('todo'), avance = id('avance'), pliegues = [].slice.call(D.querySelectorAll('.mv-pliega'));
  function contar() {
    var n = est.filter(function (s) { return s.dataset.predicho && s.dataset.probado; }).length;
    avance.textContent = n ? 'Pistas trabajadas: ' + n + ' de 4.' : '';
  }
  function paso(s, cual) {
    if (!s || s.dataset[cual]) return;
    s.dataset[cual] = '1';
    if (s.dataset.predicho && s.dataset.probado) {
      s.querySelector('.mv-comprueba').open = true;
      var a = D.querySelector('.mv a[href="#' + s.id + '"]');
      if (a && !a.querySelector('.mv-ok')) { var m = D.createElement('span'); m.className = 'mv-ok'; m.textContent = '✓'; m.setAttribute('role', 'img'); m.setAttribute('aria-label', 'pista trabajada'); a.appendChild(m); }
      contar();
    }
  }
  est.forEach(function (s) {
    s.addEventListener('change', function (e) { if (e.target.type === 'radio') paso(s, 'predicho'); });
    s.addEventListener('input', function (e) { if (e.target.type === 'range') paso(s, 'probado'); });
    s.addEventListener('click', function (e) { if (e.target.closest('.mv-fig button')) paso(s, 'probado'); });
  });
  todo.parentNode.hidden = false;
  function rotulo() { todo.textContent = pliegues.every(function (d) { return d.open; }) ? 'Cerrar todas las explicaciones' : 'Abrir todas las explicaciones'; }
  todo.addEventListener('click', function () {
    var on = !pliegues.every(function (d) { return d.open; });
    pliegues.forEach(function (d) { d.open = on; }); rotulo();
  });
  pliegues.forEach(function (d) { d.addEventListener('toggle', rotulo); });
  // Al imprimir se despliega todo y después cada apartado vuelve a su estado.
  var cerrados = [];
  window.addEventListener('beforeprint', function () { cerrados = [].filter.call(D.querySelectorAll('.mv details'), function (d) { return !d.open; }); cerrados.forEach(function (d) { d.open = true; }); });
  window.addEventListener('afterprint', function () { cerrados.forEach(function (d) { d.open = false; }); cerrados = []; });

  function conmutar(boton, clase, si, no) {
    var b = id(boton), f = b.closest('.mv-fig'), r = f.querySelector('.mv-res');
    b.addEventListener('click', function () {
      var on = f.classList.toggle(clase);
      b.textContent = on ? b.dataset.b : b.dataset.a; poner(r, on ? si : no);
    });
  }
  conmutar('b1', 'ver', 'El borde del agujero queda al 13 % de la longitud del cráneo en el chimpancé, al 22 % en _Au. afarensis_ y al 31 % en nuestra especie, contando desde la nuca.', '');
  conmutar('b2', 'alza', 'El chimpancé inclina el cuerpo hacia la pierna de apoyo. En los otros dos, el músculo del lado de la cadera ayuda a mantener el tronco casi vertical.', '');

  /* Fémur: la cadera no se mueve; la rodilla se acerca al centro según la tangente del ángulo. */
  var ang = id('ang'), num = id('ang-n'), r3 = id('r3'), marca = id('marca'), patas = [].slice.call(D.querySelectorAll('.pata'));
  function femur(v, hablar) {
    var cad = 47, yt = 50, yb = 215, y2 = 404, rod = cad + 20 - (yb - yt) * Math.tan(v * Math.PI / 180); // la diáfisis dibujada forma exactamente ese ángulo con la vertical
    patas.forEach(function (g) {
      var k = Number(g.dataset.lado), xc = 180 + k * cad, xt = 180 + k * (cad + 20), xr = 180 + k * rod;
      var pon = function (e, x, y) { var n = g.querySelector('[data-e="' + e + '"]'); n.setAttribute('cx', x); n.setAttribute('cy', y); };
      [].forEach.call(g.querySelectorAll('.fe,.fe-b'), function (p) { p.setAttribute('d', 'M' + xc + ' 34 L' + xt + ' ' + yt + ' L' + xr + ' ' + yb); });
      g.querySelector('.vert').setAttribute('d', 'M' + xt + ' ' + yt + ' V' + (yb + 24));
      [].forEach.call(g.querySelectorAll('.ti,.ti-b'), function (p) { p.setAttribute('d', 'M' + xr + ' 249 V' + (y2 - 6)); });
      pon('cab', xc, 32); pon('t', xt + k * 5, yt - 6); pon('c1', xr - 7.5, yb + 9); pon('c2', xr + 7.5, yb + 9); pon('m', xr, 241); pon('p', xr, y2);
    });
    marca.setAttribute('transform', 'translate(' + (112 + 226 * v / 16) + ' 0)');
    num.textContent = v + '°';
    var t = v < 1 ? '0°: como en un recién nacido humano.' : v <= 4 ? 'Como en el chimpancé: las rodillas quedan separadas.' : v < 8 ? 'Entre el chimpancé y una persona adulta. En la infancia, el ángulo humano pasa por aquí al aprender a caminar.' :
      v < 9 ? 'Dentro del intervalo de nuestra especie: las rodillas se acercan al centro.' : v <= 11 ? 'Aquí coinciden nuestra especie y algunos fósiles de _Australopithecus_: con este ángulo solo, no se podrían distinguir.' : v === 12 ? 'El ángulo de Lucy, por encima del intervalo de nuestra especie.' : v <= 15 ? 'Por encima del intervalo de nuestra especie: aquí hay varios fósiles de _Australopithecus_, entre ellos la rodilla A.L. 129-1, con 15°.' : 'Por encima de todas las medidas de esta comparación.';
    ang.setAttribute('aria-valuetext', v + ' grados. ' + t.replace(/_/g, '')); poner(r3, hablar ? t : '');
  }
  ang.addEventListener('input', function () { femur(Number(ang.value), true); });
  [].forEach.call(D.querySelectorAll('[data-ang]'), function (b) { b.addEventListener('click', function () { ang.value = b.dataset.ang; femur(Number(ang.value), true); }); });
  femur(Number(ang.value), false);

  /* Pie: agarrar o empujar. */
  var bp = [].slice.call(D.querySelectorAll('[data-pie]')), r4 = id('r4');
  var TP = { agarrar: 'El chimpancé rodea la rama con el dedo gordo. Nuestro pie no puede. El de _Au. afarensis_ quizá era algo más móvil que el nuestro, sobre todo en las crías, pero no agarraba como el del chimpancé.', empujar: 'En nuestro pie, el dedo gordo da el último empujón de cada paso. El de _Au. afarensis_ ya estaba casi alineado y pudo hacer algo parecido.' };
  bp.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.closest('.mv-fig'), on = b.getAttribute('aria-pressed') !== 'true';
      bp.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); f.classList.remove(x.dataset.pie); });
      if (on) { b.setAttribute('aria-pressed', 'true'); f.classList.add(b.dataset.pie); }
      poner(r4, on ? TP[b.dataset.pie] : '');
    });
  });
})();
