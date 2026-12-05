/* PaleoBot · portada «Estrato»: tabla de rangos en 3D (prototipo, 02-12-2026).
   Cada entrada de datos.js es una barra vertical entre su registro más antiguo (desde) y el más reciente (hasta),
   en escala logarítmica de Ma. Las entradas con atribución en debate se dibujan punteadas. Las barras se
   disponen en corona, agrupadas por grupo (los cinco grupos del atlas; «formas basales» no es un clado), y la corona gira despacio; se puede detener, arrastrar y, al
   señalar una barra, ver su nombre y abrir su ficha. Sin WebGL o sin datos, la figura remite a la cronología. */
(function () {
  'use strict';
  var D = window.AtlasPaleo;
  var lienzo = document.getElementById('escena');
  var marco = document.getElementById('columna');
  var eje = marco && marco.querySelector('.eje');
  var flotante = document.getElementById('ficha-flotante');
  var botonPausa = document.getElementById('pausa');
  var leyenda = document.querySelector('.leyenda');
  if (!D || !window.THREE || !lienzo) return;

  var ORDEN = ['basales', 'kenya', 'austra', 'paran', 'homo'];
  var NOMBRES = { basales: 'Hominoideos miocenos y formas basales (grupo no natural)', kenya: 'Kenyanthropus', austra: 'Australopithecus', paran: 'Paranthropus', homo: 'Homo' };
  var css = getComputedStyle(document.documentElement);
  var COLOR = {};
  ORDEN.forEach(function (c) { COLOR[c] = (css.getPropertyValue('--c-' + c) || '#e9dcc0').trim(); });

  // Leyenda (siempre, también sin WebGL).
  if (leyenda) {
    leyenda.innerHTML = ORDEN.map(function (c) {
      return '<li><span class="muestra" data-grupo="' + c + '"></span>' + NOMBRES[c] + '</li>';
    }).join('') + '<li><span class="muestra punteada"></span>Atribución en debate</li>';
    // Color por CSSOM (compatible con style-src 'self').
    Array.prototype.forEach.call(leyenda.querySelectorAll('.muestra[data-grupo]'), function (m) {
      m.style.background = COLOR[m.getAttribute('data-grupo')];
    });
  }

  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true }); }
  catch (e) { renderer = null; }
  if (!renderer) { if (botonPausa) botonPausa.hidden = true; lienzo.hidden = true; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var escena = new THREE.Scene();
  escena.fog = new THREE.Fog(0x3d4d3c, 10, 18);
  var camara = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camara.position.set(0, 1.4, 13);
  camara.lookAt(0, 0, 0);

  // Escala vertical: y = 0 en el presente (arriba), y = -ALTO en 23 Ma (abajo).
  var ALTO = 5.2, MAXMA = 23, PISO = 0.05;
  var f = function (ma) { return Math.log10(ma + PISO); };
  var yDe = function (ma) { return ALTO / 2 - ALTO * (f(0) - f(ma)) / (f(0) - f(MAXMA)); };

  var corona = new THREE.Group();
  escena.add(corona);

  // Ordenar: por clado y, dentro de cada uno, por antigüedad.
  var lista = D.taxones.slice().sort(function (a, b) {
    var d = ORDEN.indexOf(a.c) - ORDEN.indexOf(b.c);
    return d !== 0 ? d : b.desde - a.desde;
  });
  var RADIO = 2.6, HUECO = 0.22; // hueco angular entre clados (rad)
  var n = lista.length, nClados = ORDEN.filter(function (c) { return lista.some(function (t) { return t.c === c; }); }).length;
  var paso = (Math.PI * 2 - HUECO * nClados) / n;

  // Barras: un cilindro unitario instanciado; las punteadas se trocean en segmentos.
  var segmentos = [];
  var angulo = 0, cladoPrevio = null;
  lista.forEach(function (t, i) {
    if (t.c !== cladoPrevio) { angulo += HUECO; cladoPrevio = t.c; }
    angulo += paso;
    var y0 = yDe(t.desde), y1 = yDe(t.hasta);
    if (y1 - y0 < 0.08) { var m = (y0 + y1) / 2; y0 = m - 0.04; y1 = m + 0.04; }
    var x = Math.sin(angulo) * RADIO, z = Math.cos(angulo) * RADIO;
    if (t.debatido) {
      for (var y = y0; y < y1; y += 0.13) segmentos.push({ t: t, x: x, z: z, a: y, b: Math.min(y + 0.075, y1) });
    } else segmentos.push({ t: t, x: x, z: z, a: y0, b: y1 });
  });
  var geo = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
  var mat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: true });
  var barras = new THREE.InstancedMesh(geo, mat, segmentos.length);
  var mtx = new THREE.Matrix4(), col = new THREE.Color();
  segmentos.forEach(function (s, i) {
    var alto = s.b - s.a;
    mtx.compose(new THREE.Vector3(s.x, (s.a + s.b) / 2, s.z), new THREE.Quaternion(), new THREE.Vector3(0.045, alto, 0.045));
    barras.setMatrixAt(i, mtx);
    barras.setColorAt(i, col.set(COLOR[s.t.c] || '#e9dcc0'));
  });
  corona.add(barras);

  // Estratos: anillos en las marcas de la escala y bandas alternas muy tenues.
  var MARCAS = [[0, 'presente'], [0.1, '100 ka'], [0.5, '500 ka'], [1, '1 Ma'], [2, '2 Ma'], [4, '4 Ma'], [7, '7 Ma'], [15, '15 Ma'], [23, '23 Ma']];
  var lineaMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, fog: true });
  MARCAS.forEach(function (mk, i) {
    var pts = [];
    for (var k = 0; k <= 96; k++) { var a = k / 96 * Math.PI * 2; pts.push(new THREE.Vector3(Math.sin(a) * (RADIO + 0.35), yDe(mk[0]), Math.cos(a) * (RADIO + 0.35))); }
    corona.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineaMat));
    if (i < MARCAS.length - 1 && i % 2 === 1) {
      var yA = yDe(MARCAS[i + 1][0]), yB = yDe(mk[0]);
      var banda = new THREE.Mesh(new THREE.CylinderGeometry(RADIO + 0.35, RADIO + 0.35, yB - yA, 96, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.04, side: THREE.DoubleSide, depthWrite: false, fog: true }));
      banda.position.y = (yA + yB) / 2;
      corona.add(banda);
    }
  });
  // Eje central: el hilo del tiempo.
  corona.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, yDe(MAXMA), 0), new THREE.Vector3(0, yDe(0), 0)]), lineaMat));

  // Rótulos HTML del eje, alineados con la proyección de cada anillo en su borde izquierdo.
  if (eje) eje.innerHTML = MARCAS.map(function (mk) { return '<li>' + mk[1] + '</li>'; }).join('');
  var rotulos = eje ? Array.prototype.slice.call(eje.children) : [];
  var v = new THREE.Vector3();
  function colocarEje(w, h) {
    rotulos.forEach(function (li, i) {
      v.set(-(RADIO + 0.35), yDe(MARCAS[i][0]), 0).project(camara);
      li.style.top = ((1 - v.y) / 2 * h) + 'px';
    });
  }

  function medir() {
    var r = marco.getBoundingClientRect();
    var w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    // En marcos estrechos la cámara se aleja para que la corona quepa entera.
    camara.position.z = w / h < 0.95 ? 14.5 : 13;
    camara.lookAt(0, 0, 0);
    camara.updateProjectionMatrix();
    camara.updateMatrixWorld();
    colocarEje(w, h);
    pedir();
  }

  // Interacción: arrastre horizontal para girar; señalar para ver nombre; pulsar para abrir la ficha.
  var girando = !reducido, arrastre = null, giroManual = 0, puntero = new THREE.Vector2(-9, -9), sobre = -1;
  var rayo = new THREE.Raycaster();
  function fmt(ma) { return ma >= 1 ? (Math.round(ma * 10) / 10).toString().replace('.', ',') + ' Ma' : Math.round(ma * 1000) + ' ka'; }
  function rango(t) { return t.hasta === 0 ? fmt(t.desde) + '-presente' : (t.desde === t.hasta ? fmt(t.desde) : fmt(t.desde) + '-' + fmt(t.hasta)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  lienzo.addEventListener('pointerdown', function (e) { arrastre = { x: e.clientX, g: corona.rotation.y, movido: false }; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener('pointermove', function (e) {
    var r = lienzo.getBoundingClientRect();
    puntero.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (arrastre) {
      var dx = e.clientX - arrastre.x;
      if (Math.abs(dx) > 4) arrastre.movido = true;
      corona.rotation.y = arrastre.g + dx * 0.008;
    }
    pedir();
  });
  lienzo.addEventListener('pointerup', function () {
    if (arrastre && !arrastre.movido && sobre >= 0) location.href = 'ficha.html?id=' + encodeURIComponent(segmentos[sobre].t.id);
    arrastre = null;
  });
  lienzo.addEventListener('pointerleave', function () { puntero.set(-9, -9); arrastre = null; pedir(); });

  if (botonPausa) {
    if (reducido) { botonPausa.textContent = 'Hacer girar'; botonPausa.setAttribute('aria-pressed', 'true'); }
    botonPausa.addEventListener('click', function () {
      girando = !girando;
      botonPausa.setAttribute('aria-pressed', String(!girando));
      botonPausa.textContent = girando ? 'Detener el giro' : 'Hacer girar';
      pedir();
    });
  }

  function senalar() {
    rayo.setFromCamera(puntero, camara);
    var hit = rayo.intersectObject(barras, false)[0];
    var id = hit ? hit.instanceId : -1;
    if (id !== sobre) {
      sobre = id;
      if (id >= 0) {
        var t = segmentos[id].t;
        flotante.innerHTML = '<i>' + esc(t.n) + '</i><span>' + rango(t) + (t.debatido ? ' · en debate' : '') + '</span>';
        flotante.hidden = false;
      } else flotante.hidden = true;
    }
    if (sobre >= 0) {
      var r = lienzo.getBoundingClientRect();
      flotante.style.left = ((puntero.x + 1) / 2 * r.width) + 'px';
      flotante.style.top = ((1 - puntero.y) / 2 * r.height) + 'px';
    }
    lienzo.style.cursor = sobre >= 0 ? 'pointer' : 'grab';
  }

  // Bucle a demanda: solo corre mientras gira o hay interacción, y solo si la figura está a la vista.
  var visible = true, pendiente = false;
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } }
  function cuadro() {
    pendiente = false;
    if (girando && !arrastre && sobre < 0 && visible) corona.rotation.y += 0.0022;
    senalar();
    renderer.render(escena, camara);
    if (girando && visible) pedir();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) pedir(); }).observe(marco);
  }
  corona.rotation.y = -0.6;
  window.addEventListener('resize', medir);
  medir();
})();
