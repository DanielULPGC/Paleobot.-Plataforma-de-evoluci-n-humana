/* Pinta atlas/recorrido/huellas.html a partir de huellas-datos.js: mapas, línea del tiempo y fichas. Con nodos, sin HTML insertado. */
(function () {
  'use strict';
  var H = window.PB_HUELLAS, D = document;
  if (!H) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(t, c, x) { var n = D.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function sv(t, a, x) { var n = D.createElementNS(NS, t); for (var k in a) n.setAttribute(k, a[k]); if (x != null) n.textContent = x; return n; }
  var CIENTIFICOS = /(Australopithecus afarensis|Paranthropus boisei|Homo ergaster\/erectus|Homo (?:erectus|sapiens|antecessor|heidelbergensis))/;
  function texto(n, s) { s.split(CIENTIFICOS).forEach(function (p, i) { if (p) n.appendChild(i % 2 ? el('i', '', p) : D.createTextNode(p)); }); return n; }

  // Numeración: primero África y después el resto, cada grupo de más antiguo a más reciente.
  var media = function (s) { return Math.sqrt(s.ka[0] * s.ka[1]); };
  var antiguos = function (a, b) { return b.ka[1] - a.ka[1]; };
  var africa = H.sitios.filter(function (s) { return s.zona === 'africa'; }).sort(antiguos);
  var fuera = H.sitios.filter(function (s) { return s.zona !== 'africa'; }).sort(antiguos);
  africa.concat(fuera).forEach(function (s, i) { s.num = i + 1; });
  var grupo = function (s) { return s.zona === 'africa' ? 'africa' : 'fuera'; };

  /* ---------- Mapas ---------- */
  function mapa(cont, titulo, m, sitios, extra) {
    if (!cont) return;
    var caja = el('div', 'hu-mapa'); caja.appendChild(el('h3', '', titulo));
    var X = function (l) { return (l - m.lon0) / (m.lon1 - m.lon0) * m.w; }, Y = function (l) { return (m.lat1 - l) / (m.lat1 - m.lat0) * m.h; };
    var g = sv('svg', { viewBox: '0 0 ' + m.w + ' ' + m.h, role: 'group', 'aria-label': titulo + ': ' + sitios.length + ' sitios numerados' });
    g.appendChild(sv('rect', { class: 'agua', width: m.w, height: m.h, 'aria-hidden': 'true' }));
    var d = '';
    ((window.PB_COSTAS && window.PB_COSTAS.anillos) || []).forEach(function (a) {
      var dentro = false, s = '';
      for (var k = 0; k < a.length; k += 2) {
        if (a[k] > m.lon0 - 5 && a[k] < m.lon1 + 5 && a[k + 1] > m.lat0 - 5 && a[k + 1] < m.lat1 + 5) dentro = true;
        s += (k ? 'L' : 'M') + X(a[k]).toFixed(1) + ' ' + Y(a[k + 1]).toFixed(1);
      }
      if (dentro) d += s + 'Z';
    });
    g.appendChild(sv('path', { class: 'tierra', d: d, 'fill-rule': 'evenodd', 'aria-hidden': 'true' }));
    if (extra) extra(g, X, Y);
    sitios.forEach(function (s) {
      var x = X(s.lon), y = Y(s.lat), e = m.e || 1, nx = x + s.dx * e, ny = y + s.dy * e, r = 12 * e;
      var a = sv('a', { href: '#' + s.id, class: grupo(s), 'data-grupo': grupo(s), 'aria-label': s.num + '. ' + s.n + ', ' + s.pais + '. ' + s.cuando });
      a.appendChild(sv('line', { class: 'guia', x1: x, y1: y, x2: nx, y2: ny }));
      a.appendChild(sv('circle', { class: 'ancla', cx: x, cy: y, r: 3 * e }));
      a.appendChild(sv('circle', { cx: nx, cy: ny, r: 20 * e, fill: 'transparent' }));
      a.appendChild(s.zona === 'africa' ? sv('circle', { class: 'p', cx: nx, cy: ny, r: r }) :
        sv('rect', { class: 'p', x: nx - 10 * e, y: ny - 10 * e, width: 20 * e, height: 20 * e, transform: 'rotate(45 ' + nx + ' ' + ny + ')' }));
      a.appendChild(sv('text', { class: 'num', x: nx, y: ny, 'font-size': 13 * e }, s.num));
      g.appendChild(a);
    });
    caja.appendChild(g); cont.appendChild(caja);
  }
  mapa(D.getElementById('mapa-africa'), 'África', { w: 420, h: 440, lon0: -20, lon1: 54, lat0: -37, lat1: 39 }, africa);
  var otros = D.getElementById('mapa-otros'), europa = fuera.filter(function (s) { return s.zona === 'europa'; });
  mapa(otros, 'Europa', { w: 560, h: 370, lon0: -13, lon1: 30, lat0: 34, lat1: 56 }, europa);
  mapa(otros, 'Asia, América y Oceanía', { w: 560, h: 290, lon0: -170, lon1: 180, lat0: -58, lat1: 78 },
    fuera.filter(function (s) { return s.zona !== 'europa'; }), function (g, X, Y) {
      g.appendChild(sv('rect', { class: 'cuadro', x: X(-13), y: Y(56), width: X(30) - X(-13), height: Y(34) - Y(56), 'aria-hidden': 'true' }));
      g.appendChild(sv('text', { class: 'rot', x: X(-13), y: Y(56) - 6, 'aria-hidden': 'true' }, 'Europa'));
    });

  /* ---------- Línea del tiempo (escala logarítmica) ---------- */
  var MAX = Math.log10(10000), MIN = Math.log10(3), pos = function (ka) { return (MAX - Math.log10(ka)) / (MAX - MIN) * 100; };
  var eje = D.getElementById('eje-huellas'), tiempo = D.getElementById('tiempo-huellas');
  var MARCAS = [[10000, '10 M'], [1000, '1 M'], [100, '100 000'], [10, '10 000']];
  if (eje && tiempo) {
    eje.appendChild(el('span', '', ''));
    var regla = el('div');
    MARCAS.forEach(function (p) {
      var s = el('span', '', p[1]); s.style.left = pos(p[0]) + '%'; regla.appendChild(s);
    });
    eje.appendChild(regla);
    H.sitios.slice().sort(antiguos).forEach(function (s) {
      var li = el('li'), a = el('a'); a.href = '#' + s.id; li.setAttribute('data-grupo', grupo(s));
      var n = el('span'); n.appendChild(el('b', '', s.num + '. ' + s.n)); n.appendChild(el('small', '', s.pais + (s.discutido ? ' · en debate' : '')));
      var c = el('span', 'hu-carril'); c.setAttribute('aria-hidden', 'true');
      var i = el('i', (s.zona === 'africa' ? 'africa' : '') + (s.discutido ? ' discutido' : '')), ancho = pos(s.ka[0]) - pos(s.ka[1]);
      if (ancho < 4) { i.className += ' punto'; i.style.left = pos(media(s)) + '%'; } else { i.style.left = pos(s.ka[1]) + '%'; i.style.width = ancho + '%'; }
      MARCAS.forEach(function (p) { var r = el('u'); r.style.left = pos(p[0]) + '%'; c.appendChild(r); });
      c.appendChild(i); a.appendChild(n); a.appendChild(c);
      a.setAttribute('aria-label', s.num + '. ' + s.n + ', ' + s.pais + '. ' + s.cuando + (s.discutido ? '. En debate' : ''));
      li.appendChild(a); tiempo.appendChild(li);
    });
  }

  /* ---------- Fichas ---------- */
  function ficha(s) {
    var a = el('details', 'hu-ficha ' + grupo(s)), sm = el('summary'); a.id = s.id;
    var h = el('h4'); h.appendChild(el('span', '', s.num)); h.appendChild(D.createTextNode(s.n)); sm.appendChild(h);
    sm.appendChild(el('p', 'hu-dato', s.pais + '. ' + s.cuando + '.'));
    if (s.discutido) sm.appendChild(el('p', 'hu-discute', 'En debate: ' + s.discutido));
    a.appendChild(sm);
    if (s.foto) {
      var fg = el('figure', 'hu-foto'), im = el('img'), pie = el('figcaption', '', s.foto.pie + ' Foto: ' + s.foto.credito + ', ');
      im.src = s.foto.src; im.width = s.foto.w; im.height = s.foto.h; im.alt = s.foto.alt; im.loading = 'lazy'; im.decoding = 'async';
      [[s.foto.licencia, s.foto.licenciaUrl], ['origen', s.foto.pagina]].forEach(function (x, i) { var v = el('a', '', x[0]); v.href = x[1]; v.target = '_blank'; v.rel = 'noopener'; if (i) pie.appendChild(D.createTextNode(' · ')); pie.appendChild(v); });
      fg.appendChild(im); fg.appendChild(pie); a.appendChild(fg);
    }
    var dl = el('dl');
    [['Quién las dejó', s.quien + '.'], ['Qué se conserva', s.hay], ['Qué permite inferir', s.permite], ['Qué no permite afirmar', s.no]].forEach(function (p) {
      dl.appendChild(el('dt', '', p[0])); dl.appendChild(texto(el('dd'), p[1]));
    });
    a.appendChild(dl);
    var det = el('div', 'hu-fuentes'); det.appendChild(el('p', '', s.f.length === 1 ? 'Fuente' : 'Fuentes'));
    var ul = el('ul');
    s.f.forEach(function (k) {
      var li = el('li', '', H.fuentes[k][0] + ' '), v = el('a', '', 'doi.org/' + H.fuentes[k][1]);
      v.href = 'https://doi.org/' + H.fuentes[k][1]; v.target = '_blank'; v.rel = 'noopener'; li.appendChild(v); ul.appendChild(li);
    });
    det.appendChild(ul); a.appendChild(det); return a;
  }
  H.zonas.forEach(function (z) {
    var cont = D.getElementById(z[0] === 'africa' ? 'fichas-africa' : 'fichas-fuera'); if (!cont) return;
    if (z[0] !== 'africa') cont.appendChild(el('h3', '', z[1]));
    var l = el('div', 'hu-fichas');
    (z[0] === 'africa' ? africa : fuera).filter(function (s) { return s.zona === z[0]; }).forEach(function (s) { l.appendChild(ficha(s)); });
    cont.appendChild(l);
  });

  /* ---------- Actividad con fotografías y comparador ---------- */
  var porId = {}; H.sitios.forEach(function (s) { porId[s.id] = s; });
  var OPC = [['ve', 'Se ve'], ['deduce', 'Se deduce'], ['nose', 'No se sabe']], act = D.getElementById('act-fotos'), total = D.getElementById('act-total');
  if (act && total && H.actividad) {
    var nFrases = 0, hechas = {};
    H.actividad.forEach(function (t, k) {
      var s = porId[t.id], caja = el('div', 'hu-act-foto'), fg = el('figure'), im = el('img');
      im.src = s.foto.src; im.width = s.foto.w; im.height = s.foto.h; im.alt = s.foto.alt; im.loading = 'lazy'; im.decoding = 'async';
      fg.appendChild(im);
      var pie = el('figcaption', '', 'Fotografía ' + (k + 1) + '. ' + s.foto.credito + ', ' + s.foto.licencia + '. '), ver = el('a', '', 'Ficha de ' + s.n); ver.href = '#' + s.id;
      pie.appendChild(ver); fg.appendChild(pie); caja.appendChild(fg);
      var col = el('div');
      // Orden al azar en cada carga, para que la posición no delate la respuesta.
      var frases = t.frases.slice();
      for (var q = frases.length - 1; q > 0; q--) { var z = Math.floor(Math.random() * (q + 1)), w = frases[q]; frases[q] = frases[z]; frases[z] = w; }
      frases.forEach(function (f, i) {
        var id = 'act-' + t.id + '-' + i, fs = el('fieldset', 'hu-frase'), fila = el('div', 'hu-opc'), fb = el('p', 'hu-fb'); nFrases++;
        fs.appendChild(el('legend', '', f[0])); fb.setAttribute('role', 'status');
        OPC.forEach(function (o) {
          var l = el('label'), r = el('input'); r.type = 'radio'; r.name = id; r.value = o[0];
          r.addEventListener('change', function () {
            var ok = o[0] === f[1], buena = OPC.filter(function (x) { return x[0] === f[1]; })[0][1].toLowerCase();
            hechas[id] = true;
            fs.className = 'hu-frase ' + (ok ? 'bien' : 'mal'); fb.textContent = '';
            fb.appendChild(el('strong', '', ok ? 'Correcto. ' : 'Mejor «' + buena + '». ')); fb.appendChild(D.createTextNode(f[2]));
            var h = Object.keys(hechas).length;
            total.textContent = h < nFrases ? 'Ha clasificado ' + h + ' de ' + nFrases + ' frases.' : 'Ha clasificado las ' + nFrases + ' frases. Comente con otra persona las que le hayan hecho dudar.';
          });
          l.appendChild(r); l.appendChild(el('span', '', o[1])); fila.appendChild(l);
        });
        fs.appendChild(fila); fs.appendChild(fb); col.appendChild(fs);
      });
      caja.appendChild(col); act.appendChild(caja);
    });
  }
  var sa = D.getElementById('cmp-africa'), sf = D.getElementById('cmp-fuera'), tb = D.getElementById('cmp-tabla');
  if (sa && sf && tb) {
    [[sa, africa, 'laetoli'], [sf, fuera, 'white-sands']].forEach(function (x) {
      x[1].forEach(function (s) { var o = el('option', '', s.n + ', ' + s.pais); o.value = s.id; x[0].appendChild(o); });
      x[0].value = x[2]; x[0].addEventListener('change', comparar);
    });
    comparar();
  }
  function comparar() {
    var a = porId[sa.value], b = porId[sf.value], t = el('table'), th = el('thead'), tr = el('tr'), bd = el('tbody');
    t.appendChild(el('caption', '', 'Comparación de ' + a.n + ' y ' + b.n));
    [['', ''], [a.n, 'africa'], [b.n, '']].forEach(function (x, i) { var c = el(i ? 'th' : 'td', '', x[0]); if (i) c.scope = 'col'; tr.appendChild(c); });
    th.appendChild(tr); t.appendChild(th);
    [['Cuándo', 'cuando'], ['Quién', 'quien'], ['Qué se conserva', 'hay'], ['Qué permite inferir', 'permite'], ['Qué no permite afirmar', 'no']].forEach(function (f) {
      var r = el('tr'), h = el('th', '', f[0]); h.scope = 'row'; r.appendChild(h);
      [a, b].forEach(function (s) { var c = texto(el('td'), s[f[1]]); c.setAttribute('data-lugar', s.n); r.appendChild(c); }); bd.appendChild(r);
    });
    t.appendChild(bd); tb.textContent = ''; tb.appendChild(t);
  }

  /* ---------- Filtro: todas, África, fuera de África ---------- */
  var botones = [].slice.call(D.querySelectorAll('.hu-filtro button')), aviso = D.getElementById('hu-aviso');
  function filtrar(v, anunciar) {
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === v)); });
    [].forEach.call(D.querySelectorAll('[data-grupo]'), function (n) { if (n.namespaceURI !== NS) n.hidden = v !== 'todas' && n.getAttribute('data-grupo') !== v; });
    var t = v === 'africa' ? africa.length : v === 'fuera' ? fuera.length : H.sitios.length;
    if (anunciar && aviso) aviso.textContent = 'Se muestran ' + t + ' sitios.';
  }
  botones.forEach(function (b) {
    b.querySelector('.hu-n').textContent = '(' + (b.value === 'africa' ? africa.length : b.value === 'fuera' ? fuera.length : H.sitios.length) + ')';
    b.addEventListener('click', function () { filtrar(b.value, true); });
  });
  // Un enlace a una ficha oculta por el filtro la vuelve a mostrar.
  function irA() { var f = location.hash.length > 1 && D.getElementById(decodeURIComponent(location.hash.slice(1))); if (f && f.closest('[hidden]')) filtrar('todas', true); if (f && f.tagName === 'DETAILS') f.open = true; if (f) f.scrollIntoView(); }
  window.addEventListener('hashchange', irA);
  // Pulsar otra vez el mismo enlace no cambia la dirección: se atiende aquí.
  D.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.hu-mapa a, .hu-tiempo a'); if (a && a.getAttribute('href') === location.hash) irA(); });
  filtrar('todas', false);
  if (location.hash) irA();
}());
