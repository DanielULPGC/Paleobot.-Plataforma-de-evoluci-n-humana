/* PaleoBot · portada «Estrato»: tabla de rangos en 3D (prototipo, 02-12-2026).
   Cada entrada de datos.js es una barra vertical entre su registro más antiguo (desde) y el más reciente (hasta),
   en escala logarítmica de Ma. Las entradas con atribución en debate se dibujan punteadas. Las barras se
   disponen en corona, agrupadas por grupo (los seis grupos del atlas; los dos primeros no son clados), y la corona gira despacio; se puede detener, arrastrar y, al
   señalar una barra, ver su nombre y abrir su ficha. Sin WebGL o sin datos, la figura remite a la cronología.
   16-12-2026 · Auditoría didáctica de la portada, aprobada por la titular: la corona lee la cronología revisada
   común (assets/cronologia-tipada.js), igual que la línea del tiempo desde la PR n.º 69. Las edades mínimas llevan
   una punta hacia lo más antiguo; las entradas con otra edad publicada se dibujan con doble trazo. La leyenda
   separa la incertidumbre cronológica (forma de la barra) de la taxonómica (barra punteada). Se puede recorrer con
   el teclado (flechas, Intro, Escape), se atiende pointercancel y el cambio de preferencia de movimiento. */
(function () {
  'use strict';
  var D = window.AtlasPaleo;
  var lienzo = document.getElementById('escena');
  var marco = document.getElementById('columna');
  var eje = marco && marco.querySelector('.eje');
  var flotante = document.getElementById('ficha-flotante');
  var botonPausa = document.getElementById('pausa');
  var leyenda = document.querySelector('.leyenda');
  function sinEscena() {
    if (!marco) return;
    ['tabindex', 'role', 'aria-label', 'aria-describedby'].forEach(function (a) { marco.removeAttribute(a); });
    var ayuda = document.getElementById('columna-ayuda');
    if (ayuda) ayuda.hidden = true; // sin corona no hay nada que arrastrar ni señalar
  }
  if (!D || !window.THREE || !lienzo) { sinEscena(); return; }

  var ORDEN = ['mioceno', 'primeros', 'kenya', 'austra', 'paran', 'homo'];
  var NOMBRES = { mioceno: 'Simios del Mioceno', primeros: 'Posibles primeros homininos', kenya: 'Kenyanthropus', austra: 'Australopithecus', paran: 'Paranthropus', homo: 'Homo' };
  var css = getComputedStyle(document.documentElement);
  var COLOR = {};
  ORDEN.forEach(function (c) { COLOR[c] = (css.getPropertyValue('--c-' + c) || '#e9dcc0').trim(); });

  // Tipo de datación de cada entrada (cronología revisada común); sin registro, la barra se dibuja como siempre.
  var CRONO = window.PBCronologia;
  var claseDe = function (t) { var r = CRONO && CRONO.registro(t.id); return r ? r.clase : null; };
  var REL = { direct: 'datación directa', indirect: 'datación indirecta', mixed: 'datación mixta' };
  var tipoDe = function (t) {
    var r = CRONO && CRONO.registro(t.id);
    if (!r) return '';
    var partes = [];
    if (REL[r.rel]) partes.push(REL[r.rel]);
    if (r.clase === 'minimum_age') partes.push('edad mínima');
    if (r.clase === 'alternative_intervals') partes.push('hay otra edad publicada');
    return partes.join(' · ');
  };
  var datoDe = function (t) { var r = CRONO && CRONO.registro(t.id); return r && r.dato ? r.dato : ''; };
  // La punta solo tiene sentido si el extremo antiguo de la barra es la propia edad mínima. En Harbin (longi) la edad
  // mínima directa es 146 ka (hasta) y 309 ka es el límite antiguo del horizonte OSL de procedencia (Shao et al., 2021).
  var MINIMA_FUERA_DE_DESDE = { longi: true };

  // Leyenda (siempre, también sin WebGL): grupos, y dos clases de incertidumbre que no son la misma.
  if (leyenda) {
    leyenda.innerHTML = ORDEN.map(function (c) {
      return '<li><span class="muestra" data-grupo="' + c + '"></span>' + NOMBRES[c] + '</li>';
    }).join('') +
      (CRONO ? '<li class="leyenda-k">Fecha (incertidumbre cronológica)</li>' +
        '<li><span class="muestra minima"></span>Edad mínima: podría ser más antigua</li>' +
        '<li><span class="muestra doble"></span>Hay otra edad publicada</li>' : '') +
      '<li class="leyenda-k">Clasificación (incertidumbre taxonómica)</li>' +
      '<li><span class="muestra punteada"></span>Atribución en debate</li>';
    // Color por CSSOM (compatible con style-src 'self').
    Array.prototype.forEach.call(leyenda.querySelectorAll('.muestra[data-grupo]'), function (m) {
      m.style.background = COLOR[m.getAttribute('data-grupo')];
    });
  }

  var mqReducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reducido = !!(mqReducido && mqReducido.matches);
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true }); }
  catch (e) { renderer = null; }
  if (!renderer) { sinEscena(); if (botonPausa) botonPausa.hidden = true; lienzo.hidden = true; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  var ayudaVisible = document.getElementById('columna-ayuda');
  if (ayudaVisible) ayudaVisible.hidden = false; // solo se anuncia lo que de verdad se puede hacer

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
  var segmentos = [], puntas = [];
  var angulo = 0, cladoPrevio = null;
  lista.forEach(function (t, i) {
    if (t.c !== cladoPrevio) { angulo += HUECO; cladoPrevio = t.c; }
    angulo += paso;
    var y0 = yDe(t.desde), y1 = yDe(t.hasta);
    if (y1 - y0 < 0.08) { var m = (y0 + y1) / 2; y0 = m - 0.04; y1 = m + 0.04; }
    var x = Math.sin(angulo) * RADIO, z = Math.cos(angulo) * RADIO;
    var clase = claseDe(t);
    t._angulo = angulo; t._y1 = y1;
    // Doble trazo para «hay otra edad publicada»: dos barras finas, separadas en sentido tangencial.
    var dx = clase === 'alternative_intervals' ? Math.cos(angulo) * 0.05 : 0, dz = clase === 'alternative_intervals' ? -Math.sin(angulo) * 0.05 : 0;
    var trazos = dx || dz ? [[x - dx, z - dz], [x + dx, z + dz]] : [[x, z]];
    var grosor = trazos.length > 1 ? 0.024 : 0.045;
    trazos.forEach(function (p) {
      if (t.debatido) {
        for (var y = y0; y < y1; y += 0.13) segmentos.push({ t: t, x: p[0], z: p[1], a: y, b: Math.min(y + 0.075, y1), r: grosor });
      } else segmentos.push({ t: t, x: p[0], z: p[1], a: y0, b: y1, r: grosor });
    });
    if (clase === 'minimum_age' && !MINIMA_FUERA_DE_DESDE[t.id]) puntas.push({ t: t, x: x, z: z, y: y0 });
  });
  var geo = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
  var mat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: true });
  var barras = new THREE.InstancedMesh(geo, mat, segmentos.length);
  var mtx = new THREE.Matrix4(), col = new THREE.Color();
  segmentos.forEach(function (s, i) {
    var alto = s.b - s.a;
    mtx.compose(new THREE.Vector3(s.x, (s.a + s.b) / 2, s.z), new THREE.Quaternion(), new THREE.Vector3(s.r, alto, s.r));
    barras.setMatrixAt(i, mtx);
    barras.setColorAt(i, col.set(COLOR[s.t.c] || '#e9dcc0'));
  });
  corona.add(barras);

  // Edad mínima: una punta bajo el registro más antiguo, que señala hacia el pasado (abajo).
  if (puntas.length) {
    var geoPunta = new THREE.ConeGeometry(1, 1, 10, 1);
    var conos = new THREE.InstancedMesh(geoPunta, mat, puntas.length);
    var abajo = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
    puntas.forEach(function (p, i) {
      mtx.compose(new THREE.Vector3(p.x, p.y - 0.11, p.z), abajo, new THREE.Vector3(0.085, 0.16, 0.085));
      conos.setMatrixAt(i, mtx);
      conos.setColorAt(i, col.set(COLOR[p.t.c] || '#e9dcc0'));
    });
    corona.add(conos);
  }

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
  // En pantalla táctil no hay «señalar»: el primer toque muestra el nombre y el segundo, sobre la misma barra, abre la ficha.
  var girando = !reducido, arrastre = null, giroManual = 0, puntero = new THREE.Vector2(-9, -9), sobre = -1, tocada = -1;
  var rayo = new THREE.Raycaster();
  function fmt(ma) { return ma >= 1 ? (Math.round(ma * 10) / 10).toString().replace('.', ',') + ' Ma' : Math.round(ma * 1000) + ' ka'; }
  // 23-12-2026 · Las entradas puntuales (desde = hasta: Omo I y H. luzonensis) son edades mínimas: «≥».
  function rango(t) { return t.desde === t.hasta ? '≥' + fmt(t.desde) : t.hasta === 0 ? fmt(t.desde) + '-presente' : (fmt(t.desde) === fmt(t.hasta) ? fmt(t.desde) : fmt(t.desde) + '-' + fmt(t.hasta)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function situar(e) {
    var r = lienzo.getBoundingClientRect();
    puntero.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }
  lienzo.addEventListener('pointerdown', function (e) {
    if (teclado) { teclado = false; elegida = -1; sobre = -1; flotante.hidden = true; }
    arrastre = { x: e.clientX, g: corona.rotation.y, movido: false }; lienzo.setPointerCapture(e.pointerId);
    if (e.pointerType !== 'mouse') { situar(e); senalar(); }
  });
  lienzo.addEventListener('pointermove', function (e) {
    situar(e);
    if (arrastre) {
      var dx = e.clientX - arrastre.x;
      if (Math.abs(dx) > 4) arrastre.movido = true;
      corona.rotation.y = arrastre.g + dx * 0.008;
    }
    pedir();
  });
  lienzo.addEventListener('pointerup', function (e) {
    if (arrastre && !arrastre.movido) {
      if (e.pointerType === 'mouse') {
        if (sobre >= 0) location.href = 'ficha.html?id=' + encodeURIComponent(segmentos[sobre].t.id);
      } else if (sobre >= 0 && sobre === tocada) {
        location.href = 'ficha.html?id=' + encodeURIComponent(segmentos[sobre].t.id);
      } else {
        tocada = sobre; // primer toque: el nombre queda a la vista
        if (sobre >= 0) detener();
      }
    }
    arrastre = null;
  });
  function soltar() { puntero.set(-9, -9); arrastre = null; tocada = -1; pedir(); }
  // Con el dedo, levantarlo produce «pointerleave»: no se borra la barra tocada.
  lienzo.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') soltar(); else arrastre = null; });
  lienzo.addEventListener('pointercancel', soltar);

  // Teclado: el marco recibe el foco; las flechas recorren las entradas, Intro abre la ficha y Escape cierra.
  var anuncio = document.getElementById('corona-anuncio');
  var elegida = -1;
  function elegir(k) {
    elegida = (k + lista.length) % lista.length;
    var t = lista[elegida];
    corona.rotation.y = -t._angulo; // la barra elegida queda de frente a la cámara
    teclado = true;
    if (anuncio) anuncio.textContent = t.n + ', ' + rango(t) + (t.debatido ? ', atribución en debate' : '') + (tipoDe(t) ? ', ' + tipoDe(t) : '') + (datoDe(t) ? '. ' + datoDe(t) : '') + '. Intro abre la ficha.';
    pedir();
  }
  var teclado = false;
  if (marco) {
    marco.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); detener(); elegir(elegida + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); detener(); elegir(elegida < 0 ? 0 : elegida - 1); }
      else if (e.key === 'Enter' && elegida >= 0) { location.href = 'ficha.html?id=' + encodeURIComponent(lista[elegida].id); }
      else if (e.key === 'Escape') { elegida = -1; teclado = false; flotante.hidden = true; sobre = -1; pedir(); }
    });
    marco.addEventListener('blur', function () { teclado = false; elegida = -1; flotante.hidden = true; sobre = -1; pedir(); });
  }

  function pintarBoton() {
    if (!botonPausa) return;
    botonPausa.setAttribute('aria-pressed', String(!girando));
    botonPausa.textContent = girando ? 'Detener el giro' : 'Hacer girar';
  }
  function detener() { girando = false; pintarBoton(); }
  if (botonPausa) {
    botonPausa.hidden = false; // sin escena no hay giro que detener
    pintarBoton();
    botonPausa.addEventListener('click', function () { girando = !girando; pintarBoton(); pedir(); });
  }
  // Si la persona pide menos movimiento mientras la página está abierta, el giro se detiene.
  if (mqReducido) {
    var alCambiar = function (e) { if (e.matches) { detener(); pedir(); } };
    if (mqReducido.addEventListener) mqReducido.addEventListener('change', alCambiar); else if (mqReducido.addListener) mqReducido.addListener(alCambiar);
  }

  function senalar() {
    var id = -1, sel = null;
    if (teclado && elegida >= 0) {
      sel = lista[elegida];
      for (var k = 0; k < segmentos.length; k++) if (segmentos[k].t === sel) { id = k; break; }
    } else {
      rayo.setFromCamera(puntero, camara);
      var hit = rayo.intersectObject(barras, false)[0];
      id = hit ? hit.instanceId : -1;
    }
    if (id !== sobre) {
      sobre = id;
      if (id >= 0) {
        var t = segmentos[id].t;
        var tipo = tipoDe(t);
        flotante.innerHTML = '<i>' + esc(t.n) + '</i><span>' + rango(t) + (t.debatido ? ' · atribución en debate' : '') + '</span>' + (tipo ? '<span>' + esc(tipo) + '</span>' : '');
        flotante.hidden = false;
      } else flotante.hidden = true;
    }
    if (sobre >= 0) {
      var r = lienzo.getBoundingClientRect();
      if (sel) {
        corona.updateMatrixWorld();
        v.set(Math.sin(sel._angulo) * RADIO, sel._y1, Math.cos(sel._angulo) * RADIO).applyMatrix4(corona.matrixWorld).project(camara);
        flotante.style.left = ((v.x + 1) / 2 * r.width) + 'px';
        flotante.style.top = ((1 - v.y) / 2 * r.height) + 'px';
      } else {
        flotante.style.left = ((puntero.x + 1) / 2 * r.width) + 'px';
        flotante.style.top = ((1 - puntero.y) / 2 * r.height) + 'px';
      }
    }
    lienzo.style.cursor = sobre >= 0 ? 'pointer' : 'grab';
  }

  // Bucle a demanda: solo corre mientras gira o hay interacción, y solo si la figura está a la vista.
  var visible = true, pendiente = false;
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } }
  function cuadro() {
    pendiente = false;
    if (girando && !arrastre && sobre < 0 && !teclado && visible) corona.rotation.y += 0.0022;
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
