/* Actividades de cuatro pistas (28-12-2026; 02-01-2027, separado de huesos.js para compartirlo con herramientas.js):
   preguntas con respuesta inmediata, pasos que se abren al predecir y probar, casos para decidir e impresión. */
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
    avance.textContent = n ? (D.querySelector('.mv').dataset.que || 'Pistas') + ' trabajadas: ' + n + ' de 4.' : '';
  }
  function paso(s, cual) {
    if (!s || s.dataset[cual]) return;
    s.dataset[cual] = '1';
    if (s.dataset.predicho && s.dataset.probado) {
      s.querySelector('.mv-comprueba').open = true;
      var a = D.querySelector('.mv a[href="#' + s.id + '"]');
      if (a && !a.querySelector('.mv-ok')) { var m = D.createElement('span'); m.className = 'mv-ok'; m.textContent = '✓'; m.setAttribute('role', 'img'); m.setAttribute('aria-label', 'trabajada'); a.appendChild(m); }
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
  window.PBActividad = { poner: poner, conmutar: conmutar, id: id };
})();
