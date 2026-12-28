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

  function conmutar(boton, clase, si, no) {
    var b = id(boton), f = b.closest('.mv-fig'), r = f.querySelector('.mv-res');
    b.addEventListener('click', function () {
      var on = f.classList.toggle(clase);
      b.textContent = on ? b.dataset.b : b.dataset.a; poner(r, on ? si : no);
    });
  }
  conmutar('b1', 'ver', 'En el chimpancé, el agujero queda detrás de la línea de los oídos. En los otros dos está más adelantado.', '');
  conmutar('b2', 'alza', 'El chimpancé inclina el cuerpo hacia la pierna de apoyo. En los otros dos, el músculo del lado de la cadera ayuda a mantener el tronco casi vertical.', '');

  /* Fémur: la cadera no se mueve; la rodilla se acerca al centro según la tangente del ángulo. */
  var ang = id('ang'), num = id('ang-n'), r3 = id('r3'), patas = [].slice.call(D.querySelectorAll('.pata'));
  function femur(v, hablar) {
    var cad = 52, y0 = 40, y1 = 138, y2 = 224, rod = cad + 9 - (y1 - y0 - 12) * Math.tan(v * Math.PI / 180); // la diáfisis dibujada forma exactamente ese ángulo con la vertical
    patas.forEach(function (g) {
      var k = Number(g.dataset.lado), xc = 180 + k * cad, xr = 180 + k * rod;
      [].forEach.call(g.querySelectorAll('.fe,.fe-b'), function (p) { p.setAttribute('d', 'M' + (xc + k * 9) + ' ' + (y0 + 4) + ' L' + xr + ' ' + (y1 - 8)); });
      [].forEach.call(g.querySelectorAll('.ti,.ti-b'), function (p) { p.setAttribute('d', 'M' + xr + ' ' + (y1 + 10) + ' V' + (y2 - 6)); });
      var c = g.querySelector('circle'); c.setAttribute('cx', xc); c.setAttribute('cy', y0);
      var e = g.querySelector('[data-r]'); e.setAttribute('cx', xr); e.setAttribute('cy', y1);
      e = g.querySelector('[data-p]'); e.setAttribute('cx', xr); e.setAttribute('cy', y2 + 4);
    });
    num.textContent = v + '°';
    var t = v < 1 ? '0°: como en un recién nacido humano.' : v <= 4 ? 'Como en el chimpancé: las rodillas quedan separadas.' : v < 8 ? 'Entre el chimpancé y una persona adulta. En la infancia, el ángulo humano pasa por aquí al aprender a caminar.' :
      v <= 11 ? 'Dentro del intervalo de nuestra especie: las rodillas quedan cerca del centro.' : v <= 15 ? 'Dentro del intervalo de _Australopithecus_: a menudo mayor que el nuestro, aunque algunos fósiles coinciden con nuestro intervalo.' : 'Por encima de los intervalos de esta comparación.';
    ang.setAttribute('aria-valuetext', v + ' grados. ' + t.replace(/_/g, '')); poner(r3, hablar ? t : '');
  }
  ang.addEventListener('input', function () { femur(Number(ang.value), true); });
  [].forEach.call(D.querySelectorAll('[data-ang]'), function (b) { b.addEventListener('click', function () { ang.value = b.dataset.ang; femur(Number(ang.value), true); }); });
  femur(Number(ang.value), false);

  /* Pie: agarrar o empujar. */
  var bp = [].slice.call(D.querySelectorAll('[data-pie]')), r4 = id('r4');
  var TP = { agarrar: 'El chimpancé rodea la rama con el dedo gordo. Nuestro pie no puede. En las crías de _Au. afarensis_ quizá quedaba algo de esa movilidad.', empujar: 'En nuestro pie, el dedo gordo da el último empujón de cada paso. El de _Au. afarensis_ ya estaba casi alineado y pudo hacer algo parecido.' };
  bp.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.closest('.mv-fig'), on = b.getAttribute('aria-pressed') !== 'true';
      bp.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); f.classList.remove(x.dataset.pie); });
      if (on) { b.setAttribute('aria-pressed', 'true'); f.classList.add(b.dataset.pie); }
      poner(r4, on ? TP[b.dataset.pie] : '');
    });
  });
})();
