/* DEA · África, cuna de la humanidad.
   Usa los datos del recorrido del atlas (window.AtlasPaleo, ../atlas/recorrido/datos.js)
   y el contorno de window.DEA_MAPA. No hace peticiones de red ni guarda datos personales:
   solo recuerda, en este dispositivo, el tamaño de letra, el modo proyección, las sesiones hechas
   y las notas que escriba cada persona. */
(function () {
  'use strict';

  var A = window.AtlasPaleo;
  var MAPA = window.DEA_MAPA;
  if (!A || !A.taxones) {
    document.getElementById('aviso-error').hidden = false;
    document.documentElement.classList.add('dea-listo');
    return;
  }

  var REGIONES_AFRICA = ['victoria', 'uganda', 'nakali', 'chorora', 'chad', 'tugen', 'turkana', 'afar', 'sudafrica', 'florisbad', 'africa', 'magreb', 'omo'];
  var LIMITE_MIOCENO = 7.5; // Ma: por encima solo hay primates del Mioceno, no homininos
  var ESCALAS = [1, 1.15, 1.3, 1.5, 1.75];

  /* ---------- Utilidades ---------- */
  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'texto') n.textContent = attrs[k];
      else if (k === 'clase') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h != null) n.appendChild(typeof h === 'string' ? document.createTextNode(h) : h); });
    return n;
  }
  function esAfrica(t) { return REGIONES_AFRICA.indexOf(t.region) !== -1; }
  // Cifras según la norma académica: coma decimal y espacio fino irrompible en grupos de tres desde 10 000.
  function num(v, dec) {
    var p = (+v.toFixed(dec)).toString().split('.');
    var ent = p[0].length > 4 ? p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') : p[0];
    return p[1] ? ent + ',' + p[1] : ent;
  }
  function hace(ma) {
    if (ma === 0) return 'hoy';
    if (ma < 1) return 'hace ' + num(Math.round(ma * 1000) * 1000, 0) + ' años';
    return 'hace ' + num(ma, 2) + (num(ma, 2) === '1' ? ' millón de años' : ' millones de años');
  }
  // Edad mínima sin intervalo (Omo I, H. luzonensis), según la cronología revisada común.
  function soloMinima(t) {
    var r = window.PBCronologia && window.PBCronologia.registro(t.id);
    return !!r && r.clase === 'minimum_age' && t.desde === t.hasta;
  }
  function intervalo(t) {
    // 16-12-2026 · Edad mínima (Omo I): «hace al menos unos…».
    var minima = soloMinima(t);
    if (t.desde === t.hasta) return (minima ? 'Hace al menos unos ' : 'Hace unos ') + hace(t.desde).replace('hace ', '');
    if (t.hasta === 0) return 'Desde ' + hace(t.desde) + ' hasta hoy';
    return 'Desde ' + hace(t.desde) + ' hasta ' + hace(t.hasta);
  }
  function corto(t) {
    var f = function (v) { return v === 0 ? '0' : num(v, 3); };
    return t.desde === t.hasta ? (soloMinima(t) ? '≥' : '') + f(t.desde) + ' Ma' : f(t.desde) + '-' + f(t.hasta) + ' Ma';
  }
  // Recuentos en palabras para la prosa de la interfaz («Tres métodos…»); a partir de once, en cifras.
  function palabra(n, femenino) {
    var p = ['Ningún', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez'];
    if (n > 10) return num(n, 0);
    if (n === 0) return femenino ? 'Ninguna' : 'Ningún';
    return n === 1 && femenino ? 'Una' : p[n];
  }
  function ponerRecuento(clave, texto) { document.querySelectorAll('[data-recuento="' + clave + '"]').forEach(function (n) { n.textContent = texto; }); }
  function region(t) { var r = A.regiones[t.region]; return r ? r.nombre : t.region; }
  function clado(t) { var c = A.clados[t.c]; return c ? c.nombre : t.c; }
  var almacen = {
    leer: function () { try { return JSON.parse(localStorage.getItem('dea-ajustes') || '{}'); } catch (e) { return {}; } },
    guardar: function (d) { try { localStorage.setItem('dea-ajustes', JSON.stringify(d)); } catch (e) { /* sin almacenamiento: el recurso sigue funcionando */ } }
  };
  // ¿Se puede guardar en este navegador? (navegación privada estricta o política del centro pueden impedirlo)
  var sinAlmacen = (function () { try { localStorage.setItem('dea-prueba', '1'); localStorage.removeItem('dea-prueba'); return false; } catch (e) { return true; } })();
  function avisoSinAlmacen() {
    if (!sinAlmacen) return;
    document.body.classList.add('sin-almacen');
    document.querySelectorAll('.acciones-notas').forEach(function (zona) {
      zona.parentNode.insertBefore(el('p', { clase: 'aviso aviso-almacen', role: 'note' }, [el('strong', { texto: 'Este navegador no permite guardar datos.' }), ' Sus notas y las marcas de «Sesión hecha» se perderán al cerrar la página: descargue sus notas antes de salir.']), zona);
    });
  }
  var ajustes = almacen.leer();
  ajustes.hechas = ajustes.hechas || {};
  var notas = (function () { try { return JSON.parse(localStorage.getItem('dea-notas') || '{}'); } catch (e) { return {}; } })();
  var temporizadorNotas = null;
  function guardarNotas() {
    clearTimeout(temporizadorNotas);
    temporizadorNotas = setTimeout(function () { try { localStorage.setItem('dea-notas', JSON.stringify(notas)); } catch (e) { /* sin almacenamiento */ } }, 400);
  }
  function textoPlano(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent; }

  var taxones = A.taxones.slice().sort(function (a, b) { return b.desde - a.desde || b.hasta - a.hasta; });

  /* ---------- Ajustes de lectura y proyección ---------- */
  function aplicarAjustes() {
    var i = Math.max(0, Math.min(ESCALAS.length - 1, ajustes.escala || 0));
    document.documentElement.style.setProperty('--escala', ESCALAS[i]);
    document.body.classList.toggle('proyeccion', !!ajustes.proyeccion);
    document.documentElement.classList.toggle('proyeccion', !!ajustes.proyeccion);
    // En proyección el botón cambia de nombre («Salir de la proyección») en vez de marcarse como pulsado.
    var bp = document.getElementById('boton-proyectar');
    bp.removeAttribute('aria-pressed');
    bp.textContent = ajustes.proyeccion ? 'Salir de la proyección' : 'Proyectar';
    document.dispatchEvent(new CustomEvent('dea:proyeccion'));
  }
  function alternarProyeccion(activar) {
    ajustes.proyeccion = activar;
    almacen.guardar(ajustes); aplicarAjustes();
    var d = document.documentElement;
    try {
      if (activar && d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(function () {});
      if (!activar && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    } catch (e) { /* pantalla completa opcional */ }
  }
  document.querySelectorAll('[data-texto]').forEach(function (b) {
    b.addEventListener('click', function () {
      ajustes.escala = Math.max(0, Math.min(ESCALAS.length - 1, (ajustes.escala || 0) + Number(b.dataset.texto)));
      almacen.guardar(ajustes); aplicarAjustes();
    });
  });
  document.getElementById('boton-proyectar').addEventListener('click', function () {
    abrirAjustes(false, false);
    var salir = ajustes.proyeccion;
    alternarProyeccion(!ajustes.proyeccion);
    if (salir) focoTrasProyeccion();
  });
  // Escape también sale de la proyección (si no hay un panel abierto). En pantalla completa el navegador usa
  // Escape para salir de ella: al salir de la pantalla completa se sale también de la proyección.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !ajustes.proyeccion || e.defaultPrevented) return;
    if (document.querySelector('.ajustes.abierto, .panel-secciones.abierto, dialog[open]')) return;
    alternarProyeccion(false); focoTrasProyeccion();
  });
  // Al salir, el foco vuelve a «Proyectar» o, si ese botón vuelve al menú plegado (teléfono), a «Ajustes».
  function focoTrasProyeccion() {
    var bp = document.getElementById('boton-proyectar');
    (bp.offsetParent ? bp : document.getElementById('boton-ajustes')).focus();
  }
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && ajustes.proyeccion) alternarProyeccion(false);
  });

  /* ---------- Menú «Ajustes» (teléfono y tableta estrecha): panel flotante accesible ---------- */
  var botonAjustes = document.getElementById('boton-ajustes'), panelAjustes = document.getElementById('panel-ajustes');
  function abrirAjustes(abrir, devolverFoco) {
    panelAjustes.classList.toggle('abierto', abrir);
    botonAjustes.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    if (!abrir && devolverFoco) botonAjustes.focus();
  }
  function ajustesAbiertos() { return botonAjustes.getAttribute('aria-expanded') === 'true'; }
  botonAjustes.addEventListener('click', function () { abrirAjustes(!ajustesAbiertos(), false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ajustesAbiertos()) { e.preventDefault(); abrirAjustes(false, true); }
  });
  document.addEventListener('click', function (e) {
    if (ajustesAbiertos() && !panelAjustes.contains(e.target) && !botonAjustes.contains(e.target)) abrirAjustes(false, false);
  });
  // Si el foco sale del menú con el tabulador, hacia delante o hacia atrás (Mayús+Tab vuelve al botón), se cierra.
  // Con el ratón, el clic en el propio botón ya alterna el menú: por eso el botón solo cierra cuando se tabula.
  var tabulando = false;
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') tabulando = true; }, true);
  document.addEventListener('mousedown', function () { tabulando = false; }, true);
  document.addEventListener('keyup', function (e) { if (e.key === 'Tab') tabulando = false; }, true);
  panelAjustes.addEventListener('focusout', function (e) {
    if (ajustesAbiertos() && e.relatedTarget && !panelAjustes.contains(e.relatedTarget) && (e.relatedTarget !== botonAjustes || tabulando)) abrirAjustes(false, false);
  });
  // Al pasar a ancho de escritorio el panel deja de existir como tal: se cierra.
  if (window.matchMedia) { var mqAncho = window.matchMedia('(min-width: 48rem)'); var alCambiar = function () { if (mqAncho.matches) abrirAjustes(false, false); }; if (mqAncho.addEventListener) mqAncho.addEventListener('change', alCambiar); }

  /* ---------- Navegación por secciones ---------- */
  var SECCIONES = ['inicio', 'tiempo', 'mapa', 'especies', 'comparar', 'metodos', 'clima', 'glosario', 'repaso', 'trabajo'];
  var DESCRIPCIONES = {
    tiempo: 'Qué especies vivieron y cuándo.',
    mapa: 'Dónde se han hallado, región a región.',
    especies: 'Una ficha breve de cada especie, con sus fuentes.',
    comparar: 'Si dos especies coincidieron en el tiempo.',
    metodos: 'Cómo se fechan y se estudian los fósiles.',
    clima: 'Qué relación hay entre ambiente y evolución.',
    glosario: 'El significado de los términos técnicos.',
    repaso: 'Preguntas para comprobar lo aprendido.',
    trabajo: 'Orientaciones para el trabajo individual.'
  };
  function nombreSeccion(id) { var a = document.querySelector('.pestanas-pista a[data-seccion="' + id + '"]'); return a ? a.textContent : id; }
  function avisoPestanas() {
    var n = document.querySelector('.pestanas-pista');
    var desborda = n.scrollWidth > n.clientWidth + 4;
    document.querySelector('.pestanas').classList.toggle('desborda', desborda);
    if (!desborda && seccionesAbiertas()) abrirSecciones(false, false);
    n.classList.toggle('hay-mas', n.scrollLeft + n.clientWidth < n.scrollWidth - 4);
    n.classList.toggle('hay-antes', n.scrollLeft > 4);
  }
  // Deja la pestaña actual entera a la vista (con la anterior como contexto si cabe), respetando el ajuste por pestañas.
  function verPestana(a) {
    var n = a.parentNode, pad = parseFloat(getComputedStyle(n).paddingLeft) || 0;
    var izq = a.getBoundingClientRect().left - n.getBoundingClientRect().left + n.scrollLeft;
    var previa = a.previousElementSibling;
    var objetivo = previa ? previa.getBoundingClientRect().left - n.getBoundingClientRect().left + n.scrollLeft : izq;
    var margen = parseFloat(getComputedStyle(document.documentElement).fontSize) * 3; // ancho de la máscara (--e-7)
    if (objetivo + n.clientWidth - margen < izq + a.offsetWidth) objetivo = izq;
    n.scrollLeft = Math.max(0, objetivo - pad);
  }
  /* «Secciones»: panel con las diez secciones (teléfono, o cuando las pestañas no caben). */
  var botonSecciones = document.getElementById('boton-secciones'), panelSecciones = document.getElementById('panel-secciones');
  function seccionesAbiertas() { return botonSecciones.getAttribute('aria-expanded') === 'true'; }
  function abrirSecciones(abrir, devolverFoco) {
    panelSecciones.classList.toggle('abierto', abrir);
    botonSecciones.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    if (!abrir && devolverFoco) botonSecciones.focus();
  }
  document.querySelectorAll('.pestanas-pista a').forEach(function (a) {
    var en = el('a', { href: a.getAttribute('href'), 'data-seccion': a.dataset.seccion, texto: a.textContent });
    en.addEventListener('click', function () { abrirSecciones(false, false); });
    panelSecciones.appendChild(el('li', null, [en]));
  });
  botonSecciones.addEventListener('click', function () { abrirSecciones(!seccionesAbiertas(), false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && seccionesAbiertas()) { e.preventDefault(); abrirSecciones(false, true); } });
  document.addEventListener('click', function (e) { if (seccionesAbiertas() && !panelSecciones.contains(e.target) && !botonSecciones.contains(e.target)) abrirSecciones(false, false); });
  panelSecciones.addEventListener('focusout', function (e) { if (seccionesAbiertas() && e.relatedTarget && !panelSecciones.contains(e.relatedTarget) && (e.relatedTarget !== botonSecciones || tabulando)) abrirSecciones(false, false); });
  // Si el foco sale del propio botón hacia fuera del conjunto botón + panel (p. ej. Mayús+Tab con el panel abierto), se cierra.
  botonSecciones.addEventListener('focusout', function (e) { if (seccionesAbiertas() && e.relatedTarget && !panelSecciones.contains(e.relatedTarget)) abrirSecciones(false, false); });
  botonAjustes.addEventListener('focusout', function (e) { if (ajustesAbiertos() && e.relatedTarget && !panelAjustes.contains(e.relatedTarget)) abrirAjustes(false, false); });
  // Pestaña que recibe el foco con el teclado: entera a la vista. Mientras una pestaña tiene el foco, la pista no
  // aplica la máscara de «hay más» (clase .con-foco) y el anillo va por dentro de la píldora: nada lo recorta ni lo
  // tapa el botón «Secciones», que queda fuera de la pista.
  function pestanaALaVista(a) {
    var n = a.parentNode, base = n.getBoundingClientRect().left;
    var izq = a.getBoundingClientRect().left - base, dch = izq + a.offsetWidth, margen = 2;
    n.classList.add('con-foco');
    n.style.scrollSnapType = 'none';
    if (izq < margen) n.scrollLeft += izq - margen;
    else if (dch > n.clientWidth - margen) n.scrollLeft += dch - n.clientWidth + margen;
    avisoPestanas();
  }
  document.querySelectorAll('.pestanas-pista a').forEach(function (a) {
    a.addEventListener('focus', function () { if (tabulando) pestanaALaVista(a); });
    a.addEventListener('blur', function () { a.parentNode.classList.remove('con-foco'); a.parentNode.style.scrollSnapType = ''; });
  });
  function pintarPasoSeccion(id) {
    var nav = document.getElementById('paso-seccion');
    nav.textContent = '';
    var i = SECCIONES.indexOf(id);
    if (i > 0) nav.appendChild(el('a', { href: '#' + SECCIONES[i - 1], clase: 'anterior' }, ['← ' + nombreSeccion(SECCIONES[i - 1])]));
    else nav.appendChild(el('span'));
    if (i < SECCIONES.length - 1) nav.appendChild(el('a', { href: '#' + SECCIONES[i + 1], clase: 'siguiente' }, [nombreSeccion(SECCIONES[i + 1]) + ' →']));
  }
  var desdePaso = false;
  function mostrar(id, enfocar) {
    if (SECCIONES.indexOf(id) === -1) id = 'inicio';
    document.querySelectorAll('.seccion').forEach(function (s) { s.hidden = s.dataset.seccion !== id; });
    document.querySelectorAll('.pestanas a').forEach(function (a) {
      if (a.dataset.seccion === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    verPestana(document.querySelector('.pestanas-pista a[data-seccion="' + id + '"]'));
    avisoPestanas();
    pintarPasoSeccion(id);
    pintarTarea(id);
    var titulo = document.getElementById(id).querySelector('h1');
    document.title = (id === 'inicio' ? 'África, cuna de la humanidad' : titulo.textContent) + ' · DEA';
    // Quien llega desde un paso empieza por la tarea (también con lector de pantalla); el resto, por el título.
    var caja = document.getElementById('tarea-en-curso');
    if (enfocar && desdePaso && !caja.hidden) { caja.focus({ preventScroll: true }); window.scrollTo(0, 0); }
    else if (enfocar) { titulo.setAttribute('tabindex', '-1'); titulo.focus(); window.scrollTo(0, 0); }
    desdePaso = false;
  }
  function leerHash() {
    var h = decodeURIComponent(location.hash.replace('#', ''));
    var partes = h.split('/');
    return { seccion: partes[0] || 'inicio', id: partes[1] || '', paso: partes[2] || '' };
  }
  window.addEventListener('hashchange', function () {
    var r = leerHash(); mostrar(r.seccion, true);
    irADetalle(r);
  });
  function irADetalle(r) {
    if (!r.id) return;
    if (r.seccion === 'especies') abrirFicha(r.id);
    else if (r.seccion === 'mapa' && A.regiones[r.id]) elegirRegion(r.id);
    else if (r.seccion === 'tiempo') resaltarEnTiempo(r.id);
    else if (r.seccion === 'comparar') { var sel = document.getElementById('comparar-a'); sel.value = r.id; if (sel.value === r.id) pintarComparar(); }
    else if (r.seccion === 'inicio') {
      var d = document.getElementById('bloque-sesion-' + r.id);
      if (!d) return;
      d.open = true;
      // #inicio/<sesión>/<paso> o #inicio/<sesión>/cierre: vuelve al punto exacto de la sesión.
      var destino = r.paso === 'cierre' ? document.getElementById('cierre-' + r.id) : (r.paso !== '' ? document.getElementById('paso-' + r.id + '-' + r.paso) : null);
      (destino || d).scrollIntoView({ block: 'start' });
      if (destino) destino.focus({ preventScroll: true });
    }
  }

  /* ---------- Sesiones ---------- */
  function enlace(seccion, texto) { return '<a href="#' + seccion + '">' + texto + '</a>'; }
  function preguntaAbierta(n) {
    var datos = ABIERTAS[n], clave = n + '-abierta', idA = 'abierta-' + n;
    var caja = el('div', { clase: 'abierta' });
    var lab = el('label', { for: idA, clase: 'abierta-enunciado' }, [el('strong', { texto: 'Compruebe su comprensión. ' }), datos[0]]);
    var area = el('textarea', { id: idA, rows: '4', 'aria-describedby': idA + '-ayuda' });
    area.value = notas[clave] || '';
    var impresa = el('div', { clase: 'nota-impresa', 'aria-hidden': 'true', texto: area.value });
    var ayuda = el('p', { id: idA + '-ayuda', clase: 'resumen', texto: 'Escriba primero su respuesta, de una o dos frases (al menos 30 caracteres); después podrá compararla con una respuesta modelo. Se guarda con sus notas, solo en este dispositivo.' });
    var boton = el('button', { type: 'button', texto: 'Ver respuesta modelo' });
    var modelo = el('div', { clase: 'abierta-modelo', tabindex: '-1' });
    modelo.innerHTML = '<strong>Respuesta modelo.</strong> ' + datos[1];
    modelo.hidden = true;
    // En proyección la respuesta personal no se ve: se comenta en voz alta y el modelo queda disponible.
    function habilitar() { boton.disabled = !ajustes.proyeccion && area.value.trim().length < 30; }
    document.addEventListener('dea:proyeccion', habilitar);
    area.addEventListener('input', function () { notas[clave] = area.value; impresa.textContent = area.value; guardarNotas(); habilitar(); });
    boton.addEventListener('click', function () {
      modelo.hidden = !modelo.hidden;
      boton.textContent = modelo.hidden ? 'Ver respuesta modelo' : 'Ocultar respuesta modelo';
      if (!modelo.hidden) modelo.focus();
    });
    habilitar();
    [lab, area, impresa, ayuda, boton, modelo].forEach(function (n2) { caja.appendChild(n2); });
    return caja;
  }

  var SESIONES = [
    { n: 1, titulo: 'Siete millones de años en África', pregunta: '¿Dónde y cuándo vivieron los primeros homininos?',
      contenido: '<p><strong>Tres palabras para empezar</strong></p><ul>' +
        '<li><strong>Hominino:</strong> miembro de nuestro linaje desde que se separó del que llevó a los chimpancés. Lo somos nosotros y también especies ya extintas, como <i>Australopithecus afarensis</i>.</li>' +
        '<li><strong>Ma:</strong> millones de años. «3,2 Ma» son 3,2 millones de años.</li>' +
        '<li><strong>ka:</strong> miles de años. «300 ka» son 300 000 años, lo mismo que 0,3 Ma.</li></ul>',
      pasos: [
        'En ' + enlace('tiempo', 'Tiempo') + ', con «Solo África» marcado, busque la especie más antigua de la lista y anote su intervalo.',
        'En ' + enlace('mapa', 'Mapa') + ', localice las regiones del Chad, el Afar, Turkana y Sudáfrica. ¿Qué especies se documentan en cada una?' + ' En Sudáfrica, use la región de la Cuna de la Humanidad.',
        'En ' + enlace('especies', 'Especies') + ', abra dos fichas y anote su región, sus fechas y si su validez está debatida.'
      ],
      trabajo: 'Elabore una línea del tiempo con cinco especies africanas, con el lugar de hallazgo y las fechas aproximadas.',
      mas: [['../atlas/recorrido/cronologia.html', 'Cronología del recorrido'], ['../atlas/recorrido/territorio.html', 'Territorio del recorrido']] },
    { n: 2, titulo: '¿Cómo lo sabemos?', pregunta: '¿Cómo se sabe la edad de un fósil y qué se puede afirmar a partir de él?',
      pasos: [
        'En ' + enlace('metodos', 'Métodos') + ', lea las tres tarjetas y anote qué aporta y qué limita cada método.',
        'En ' + enlace('especies', 'Especies') + ', busque una ficha marcada como «Debatida» y explique con sus palabras por qué se discute.',
        'En cualquier ficha, separe lo que es un dato (lugar, fechas) de lo que es una interpretación.'
      ],
      trabajo: 'Explique con un ejemplo la diferencia entre un dato y una interpretación en el estudio de los orígenes humanos.',
      mas: [['../atlas/recorrido/metodos.html', 'Métodos del recorrido'], ['../atlas/recorrido/huellas.html', 'Huellas del mundo'], ['../atlas/recorrido/huesos.html', 'Leer el movimiento en los huesos'], ['../atlas/recorrido/herramientas.html', 'Leer las herramientas (30 minutos)'], ['../atlas/recorrido/preguntas.html', 'Preguntas y dudas abiertas'], ['../atlas/recorrido/caso-naledi.html', 'Caso para decidir: ¿enterraba Homo naledi a sus muertos? (15 minutos)']] },
    { n: 3, titulo: 'Muchos parientes, una sola humanidad', pregunta: '¿Ha existido siempre una sola especie humana a la vez?',
      pasos: [
        'En ' + enlace('tiempo', 'Tiempo') + ', observe el periodo entre hace 2,5 y 1,5 millones de años. ¿Cuántas especies africanas se superponen?',
        'En ' + enlace('comparar', 'Comparar') + ', elija <i>Paranthropus boisei</i> y <i>Homo erectus</i>. ¿Coincidieron en el tiempo?',
        'Compare después <i>Homo sapiens</i> y <i>Homo naledi</i>. ¿Qué dice el resultado sobre la idea de una «escalera» evolutiva?'
      ],
      trabajo: 'Argumente por qué se habla de un árbol, y no de una escalera, para explicar la evolución humana.',
      mas: [['../atlas/recorrido/evolucion.html', 'Cómo funciona la evolución: variación, herencia, selección y azar (20 minutos)'], ['../atlas/recorrido/parentesco.html', 'Parentesco del recorrido'], ['../atlas/recorrido/caso-sapiens.html', 'Caso para decidir: ¿surgió Homo sapiens en un solo lugar de África? (20 minutos)']] },
    { n: 4, titulo: 'Paisajes y climas del origen', pregunta: '¿Influyó el ambiente en la evolución humana? ¿De qué manera?',
      pasos: [
        'En ' + enlace('clima', 'Clima') + ', lea las tres ideas y resuma cada una en una frase.',
        'En ' + enlace('mapa', 'Mapa') + ', observe en qué partes de África se concentran las regiones de hallazgos.',
        'Relacione la tercera idea («El ambiente condiciona lo que se conserva») con el mapa: ¿por qué hay muchos hallazgos en unas zonas y pocos en otras?'
      ],
      trabajo: 'Comente cómo el clima y el paisaje condicionan tanto la evolución humana como lo que hoy podemos encontrar. Puede relacionarlo con la materia de Geografía africana.',
      mas: [['../atlas/recorrido/clima.html', 'Clima del recorrido']] },
    { n: 5, titulo: 'Patrimonio de la humanidad en África', pregunta: '¿Quién conserva, estudia y cuenta hoy esta historia?',
      contenido: '<p><strong>Cinco sitios del Patrimonio Mundial (UNESCO) ligados a los orígenes humanos</strong></p><ul>' +
        '<li><strong>Bajo valle del Awash</strong> (Etiopía), inscrito en 1980. Allí apareció en 1974 «Lucy», un esqueleto parcial de <i>Australopithecus afarensis</i>.</li>' +
        '<li><strong>Bajo valle del Omo</strong> (Etiopía), inscrito en 1980. Según la UNESCO, conserva fósiles de <i>Australopithecus</i> y de <i>Homo</i>, y herramientas de piedra de hace unos 2,4 millones de años.</li>' +
        '<li><strong>Parques nacionales del lago Turkana</strong> (Kenia), inscritos en 1997. Incluyen los depósitos de Koobi Fora, con fósiles de homininos.</li>' +
        '<li><strong>Área de conservación del Ngorongoro</strong> (Tanzania), inscrita en 1979 por su naturaleza y ampliada en 2010 por sus valores culturales. Comprende la garganta de Olduvai y las huellas de Laetoli.</li>' +
        '<li><strong>Sitios de homínidos fósiles de Sudáfrica</strong>, inscritos en 1999 (Sterkfontein, Swartkrans, Kromdraai y alrededores) y ampliados en 2005 con el valle de Makapan y el yacimiento del cráneo de Taung.</li></ul>' +
        '<p>Los nombres en español son traducciones; los oficiales están en inglés y en francés.</p>',
      pasos: [
        'En ' + enlace('mapa', 'Mapa') + ', localice las regiones del Afar, el Omo, Turkana y Sudáfrica. ¿Qué sitio de la lista corresponde a cada una?' + ' En Sudáfrica, use la región de la Cuna de la Humanidad.',
        'En ' + enlace('especies', 'Especies') + ', anote qué especies del recurso se documentan en dos de esas regiones.',
        'Piense quién estudia, conserva y explica hoy estos fósiles: museos, universidades, investigadores africanos y extranjeros, comunidades locales. ¿Qué papel debería tener cada uno?'
      ],
      trabajo: 'Elija uno de los cinco sitios y elabore una ficha: país, año de inscripción, qué se encontró allí y por qué es patrimonio de toda la humanidad. Consulte su página oficial en la web de la UNESCO.',
      fuentes: [['Lista del Patrimonio Mundial de la UNESCO', 'https://whc.unesco.org/es/list/'], ['Lower Valley of the Awash (worldheritagesite.org)', 'https://www.worldheritagesite.org/list/id/10'], ['Lower Valley of the Omo (worldheritagesite.org)', 'https://www.worldheritagesite.org/list/id/17'], ['Lake Turkana National Parks (worldheritagesite.org)', 'https://www.worldheritagesite.org/list/id/801'], ['Ngorongoro Conservation Area (worldheritagesite.org)', 'https://www.worldheritagesite.org/list/id/39'], ['Fossil Hominid Sites of South Africa (worldheritagesite.org)', 'https://www.worldheritagesite.org/list/id/915']],
      mas: [['../atlas/recorrido/territorio.html', 'Territorio del recorrido'], ['../atlas/recorrido/preguntas.html#de-quien-son-los-huesos-que-estudiamos', '¿De quién son los huesos que estudiamos?'], ['../atlas/recorrido/preguntas.html#por-que-los-fosiles-salen-de-pocos-lugares', '¿Por qué los fósiles más antiguos salen de tan pocos lugares?']] },
    { n: 6, titulo: 'Imágenes de nuestros orígenes', pregunta: '¿Cómo se ha representado el origen humano y qué imagen de África ha transmitido?',
      contenido: '<p><strong>Tres casos para pensar</strong></p><ul>' +
        '<li><strong>Piltdown (Inglaterra).</strong> Presentado en 1912 como el «eslabón perdido», en 1953 se demostró que era una falsificación: un cráneo humano combinado con la mandíbula de un simio moderno, probablemente un orangután.</li>' +
        '<li><strong>El niño de Taung (Sudáfrica).</strong> Raymond Dart lo describió en <i>Nature</i> en 1925 como <i>Australopithecus africanus</i>: un ser bípedo de cerebro pequeño que situaba el origen humano en África. Muchos colegas lo rechazaron, porque se buscaba ese origen en Asia o en Europa y porque Piltdown parecía confirmarlo. Su interpretación solo se aceptó de forma general décadas después.</li>' +
        '<li><strong>Investigación hecha desde África.</strong> El niño de Turkana, un esqueleto de <i>Homo erectus</i> (o <i>H. ergaster</i>) de hace 1,5-1,6 millones de años, fue hallado en 1984 por el keniano Kamoya Kimeu en Nariokotome (Kenia). Selam, una niña de <i>Australopithecus afarensis</i> de hace unos 3,3 millones de años, la halló en 2000 en Dikika (Etiopía) el equipo del etíope Zeresenay Alemseged, que la publicó en 2006.</li></ul>',
      pasos: [
        'En ' + enlace('especies', 'Especies') + ', busque <i>Australopithecus africanus</i> y <i>Homo erectus</i>: ¿qué dicen sus fichas?',
        'En ' + enlace('tiempo', 'Tiempo') + ', compare la línea del tiempo con la imagen de la «marcha del progreso» (una fila de figuras cada vez más erguidas). ¿En qué se diferencian?',
        'Busque en un libro de texto, un periódico o un documental una imagen del origen humano y analice qué idea transmite sobre África.'
      ],
      trabajo: 'Analice, con un caso concreto, cómo ha cambiado la imagen de África en la investigación sobre los orígenes humanos. Puede relacionarlo con la materia El imaginario africano.',
      fuentes: [['Piltdown Man forgery (British Geological Survey)', 'https://earthwise.bgs.ac.uk/index.php/Piltdown_Man_forgery'], ['The discovery of Australopithecus and its implications (Leakey Foundation)', 'https://leakeyfoundation.org/the-discovery-of-australopithecus-and-its-implications/'], ['KNM-WT 15000, Turkana Boy (Smithsonian)', 'https://si.edu/object/knm-wt-15000a-knm-wt-15000-turkana-boy-human-fossil:nmnheducation_13109587'], ['Zeresenay Alemseged y Selam (Universidad de Chicago)', 'https://news.uchicago.edu/story/paleoanthropologist-explores-roots-evolution']],
      mas: [['../atlas/recorrido/parentesco.html', 'Parentesco del recorrido']] }
  ];
  /* 10-12-2026 · Camino único DEA-recorrido y pregunta abierta por sesión (auditoría del 06-12, DI-4).
     Cada sesión enlaza con la guía de estudio del bloque del recorrido que trabaja (tareas, preguntas con
     retroalimentación e idea clave) y termina con una pregunta abierta: la respuesta modelo se muestra después de
     escribir. Lo que se escribe se guarda como el resto de las notas, solo en este dispositivo. */
  // La sesión 6 (imágenes de los orígenes) no tiene un bloque equivalente en el recorrido: no lleva enlace a una guía.
  var OBJETIVOS = { situar: 'Objetivo 1 · Situar', saber: 'Objetivo 2 · Cómo se sabe', interpretar: 'Objetivo 3 · Interpretar' };
  // 31-12-2026 · Qué se podrá hacer al terminar cada sesión, y el objetivo del recurso al que responde.
  var AL_TERMINAR = {
    1: ['situar en el mapa y en el tiempo a los primeros homininos africanos.', 'situar'],
    2: ['explicar cómo se fecha un fósil y separar un dato de una interpretación.', 'saber'],
    3: ['argumentar por qué la evolución humana se parece a un árbol y no a una escalera.', 'interpretar'],
    4: ['explicar cómo influye el ambiente en la evolución y en lo que se conserva, sin confundir coincidencia y causa.', 'interpretar'],
    5: ['relacionar los hallazgos con sus sitios y opinar con argumentos sobre quién los conserva y estudia.', 'situar', 'interpretar'],
    6: ['reconocer ideas equivocadas en las imágenes del origen humano y de África.', 'interpretar']
  };
  /* 31-12-2026 · «Compruebe su observación»: qué debería haber visto en cada paso. Se despliega en la sesión y en la tarea
     en curso. Las listas de especies y las fechas salen de los datos del recurso, para que no puedan contradecirlo. */
  function especie(id) { return A.taxones.filter(function (t) { return t.id === id; })[0]; }
  function enCursiva(ts) {
    var n = ts.map(function (t) { return t.id === 'omo_i' || t.id === 'jebel_irhoud' ? t.n : '<i>' + t.n + '</i>'; });
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' y ' + n[n.length - 1] : n.join('');
  }
  function deRegion(id) { return enCursiva(A.taxones.filter(function (t) { return t.region === id; })); }
  function entreFechas(antes, despues) { return A.taxones.filter(function (t) { return esAfrica(t) && t.desde > despues && t.hasta < antes && t.desde < LIMITE_MIOCENO; }); }
  var SIN_UNICA = 'No hay una única respuesta. ';
  var COMPROBAR = {
    '1-0': function () { var t = especie('sahelanthropus'); return '<i>' + t.n + '</i>, de Chad: ' + corto(t) + '. Lleva la etiqueta «Debatida» porque se discute si era un hominino. Si activa los primates del Mioceno, verá otros más antiguos, que no son homininos.'; },
    '1-1': function () { return '<ul><li><strong>Chad:</strong> ' + deRegion('chad') + '.</li><li><strong>Afar:</strong> ' + deRegion('afar') + '.</li><li><strong>Turkana y Olduvai:</strong> ' + deRegion('turkana') + '.</li><li><strong>Cuna de la Humanidad (Sudáfrica):</strong> ' + deRegion('sudafrica') + '.</li></ul>Cada ficha se asigna a una sola región, la principal. Algunas especies se han hallado también en otras, y <i>Homo sapiens</i> tiene varias fichas.'; },
    '1-2': function () { var a = especie('afarensis'), n = especie('naledi'); return SIN_UNICA + 'Sus notas deberían parecerse a estas: «<i>' + a.n + '</i>: ' + region(a) + '; ' + corto(a) + '; sin la etiqueta de debatida»; «<i>' + n.n + '</i>: ' + region(n) + '; ' + corto(n) + '; debatida».'; },
    '2-0': function () { return '<ul><li><strong>Datación:</strong> aporta fechas y permite comparar lugares; necesita materiales que se puedan fechar y tiene margen de error.</li><li><strong>Tafonomía:</strong> explica qué le pasó al resto desde la muerte; a veces, causas distintas dejan marcas parecidas.</li><li><strong>ADN antiguo:</strong> muestra parentescos y mezclas; se degrada con el tiempo y el calor, y puede contaminarse.</li></ul>'; },
    '2-1': function () { return SIN_UNICA + 'Por ejemplo, <i>Homo habilis</i> es una ficha debatida porque algunos autores proponen incluirlo en <i>Australopithecus</i>. Los fósiles son los mismos; lo que se discute es cómo clasificarlos.'; },
    '2-2': function () { var t = especie('sahelanthropus'); return SIN_UNICA + 'En <i>' + t.n + '</i>, son datos que el cráneo se halló en Chad y que su edad estimada es de ' + corto(t) + '. Que caminara erguido es una interpretación, y se discute. También las fechas pueden revisarse: un dato no es una verdad definitiva.'; },
    '3-0': function () { var l = entreFechas(2.5, 1.5); return 'En ese periodo hay ' + num(l.length, 0) + ' especies africanas: ' + enCursiva(l) + '. No vivieron todas a la vez: hace alrededor de 1,9 millones de años coincidían seis. Algunas son debatidas, así que el número depende de cómo se clasifiquen los fósiles.'; },
    '3-1': function () { var b = especie('boisei'), e = especie('erectus'); return 'Sí. Coincidieron, aproximadamente, entre hace ' + num(Math.min(b.desde, e.desde), 2) + ' y ' + num(Math.max(b.hasta, e.hasta), 2) + ' millones de años, y ambas se documentan en Turkana y Olduvai. Eso hace posible que se encontraran, pero no lo demuestra.'; },
    '3-2': function () { var s = especie('sapiens'), n = especie('naledi'); return 'También coincidieron, aproximadamente, ' + 'entre ' + hace(Math.min(s.desde, n.desde)) + ' y ' + hace(Math.max(s.hasta, n.hasta)) + '; son fechas aproximadas y no prueban que se encontraran. <i>H. naledi</i> tenía un cerebro pequeño y vivió cuando ya existía nuestra especie. En una escalera, cada especie sustituiría a la anterior; aquí hay ramas distintas al mismo tiempo.'; },
    '4-0': function () { return 'Por ejemplo:<ul><li><strong>Primera:</strong> quizá importó más que el ambiente cambiara que un paisaje concreto.</li><li><strong>Segunda:</strong> hubo épocas de clima muy cambiante, y muchas especies parecen surgir o desaparecer en ellas; eso no prueba que el clima fuera la causa.</li><li><strong>Tercera:</strong> el ambiente también decide qué restos se conservan.</li></ul>'; },
    '4-1': function () { return 'Sobre todo en el este, a lo largo del Rift, y en Sudáfrica. En el norte y en el centro hay muy pocos puntos, y en el oeste, ninguno.'; },
    '4-2': function () { return 'En el Rift, los sedimentos cubrieron los restos y la erosión los ha dejado a la vista; en Sudáfrica se conservaron en cuevas. Además, en esas zonas se ha buscado más. Un espacio vacío en el mapa no significa que nadie viviera allí. <a href="' + alRecorrido('../atlas/recorrido/preguntas.html#por-que-los-fosiles-salen-de-pocos-lugares', 4) + '">¿Por qué los fósiles más antiguos salen de tan pocos lugares?</a>'; },
    '5-0': function () { return '<ul><li><strong>Afar:</strong> bajo valle del Awash.</li><li><strong>Omo (Kibish):</strong> bajo valle del Omo.</li><li><strong>Turkana y Olduvai:</strong> dos sitios, los parques del lago Turkana y el Ngorongoro.</li><li><strong>Cuna de la Humanidad:</strong> sitios de homínidos fósiles de Sudáfrica. Taung y Makapan pertenecen a este sitio, pero están en otras zonas del país.</li></ul>'; },
    '5-1': function () { return 'Elija dos regiones y anote las especies de cada una. Por ejemplo:<ul><li><strong>Afar:</strong> ' + deRegion('afar') + '.</li><li><strong>Cuna de la Humanidad:</strong> ' + deRegion('sudafrica') + '.</li></ul>'; },
    '5-2': function () { return SIN_UNICA + 'Revise si su respuesta nombra a las instituciones y los equipos africanos, distingue entre conservar, estudiar y contar, y tiene en cuenta a las comunidades locales.'; },
    '6-0': function () { var a = especie('africanus'), e = especie('erectus'); return '<ul><li><i>' + a.n + '</i>: ' + corto(a) + ', Sudáfrica. Fue el primer australopiteco descrito, a partir del cráneo de Taung. Se discuten su edad y qué fósiles incluye.</li><li><i>' + e.n + '</i>: ' + corto(e) + '. Duró mucho tiempo y se extendió por África y Asia.</li></ul>'; },
    '6-1': function () { return 'En la línea del tiempo, varias barras coinciden y muchas terminan antes de hoy; las barras no indican quién desciende de quién. La «marcha del progreso» pone una sola fila, como si cada especie se transformara en la siguiente y todas avanzaran hacia nosotros.'; },
    '6-2': function () { return SIN_UNICA + 'Puede preguntarse: ¿África aparece solo como lugar de origen, sin historia posterior? ¿Quién investiga y quién excava en la imagen? ¿Qué aspecto tienen los antepasados y en qué pruebas se basa? ¿Hay mujeres y niños?'; }
  };
  function comprobacion(clave) {
    if (!COMPROBAR[clave]) return null;
    var cuerpo = el('div'); cuerpo.innerHTML = COMPROBAR[clave]();
    return el('details', { clase: 'fuentes-plegadas comprobar-paso' }, [el('summary', { texto: 'Compruebe su observación' }), cuerpo]);
  }
  // Los enlaces al recorrido llevan el número de sesión: allí se muestra «Volver a la sesión» (integracion.js).
  function alRecorrido(href, n) { var p = href.split('#'); return p[0] + '?curso=' + n + (p[1] ? '#' + p[1] : ''); }
  var GUIA_RECORRIDO = { 1: ['territorio.html', 'Territorio'], 2: ['metodos.html', 'Métodos'], 3: ['cronologia.html', 'Línea del tiempo'], 4: ['clima.html', 'Clima'], 5: ['territorio.html', 'Territorio'] };
  var ABIERTAS = {
    1: ['¿Por qué África es clave para estudiar los primeros homininos, y qué cautela conviene tener al afirmarlo?', 'Porque reúne el registro más antiguo: en el recurso, todas las especies de <i>Australopithecus</i>, <i>Kenyanthropus</i> y <i>Paranthropus</i> y los <i>Homo</i> anteriores a 2 millones de años son africanos. La cautela: el mapa muestra dónde se han conservado y buscado los fósiles, no toda el área en que vivieron esas poblaciones; las condiciones de fosilización y la intensidad de la búsqueda también explican la concentración de hallazgos en el Rift oriental y en las cuevas sudafricanas.'],
    2: ['Elija una especie debatida y explique qué parte de su ficha es un dato y qué parte es una interpretación.', 'Una buena respuesta separa los datos (dónde se hallaron los fósiles, cuántos son, entre qué fechas se sitúan y con qué método) de las interpretaciones (a qué especie se atribuyen, qué lugar ocupan en el árbol, qué conducta se les supone). Ejemplo: de <i>Homo naledi</i> es un dato que sus restos proceden de la cámara de Dinaledi (Sudáfrica) y que se han datado entre 335 000 y 236 000 años; es una interpretación, muy discutida, que practicara enterramientos deliberados.'],
    3: ['Hacia hace 1,9 millones de años, ¿cuántas especies de homininos coincidían en África según el recurso, y qué consecuencia tiene para la idea de una «escalera» evolutiva?', 'Seis: <i>Homo habilis</i>, <i>H. rudolfensis</i>, <i>H. ergaster</i>, <i>H. erectus</i>, <i>Paranthropus boisei</i> y <i>P. robustus</i>. Serían cinco para quienes reúnen <i>H. ergaster</i> y <i>H. erectus</i> en una sola especie. Una escalera supone una sola especie en cada peldaño, que se transforma en la siguiente; el registro muestra varias ramas a la vez, que se solapan y en muchos casos se extinguen sin descendencia conocida. Por eso se habla de un árbol o de un arbusto. Coincidir en el tiempo, además, no prueba que se encontraran.'],
    4: ['¿Por qué decir que la variabilidad del clima «causó» la evolución humana va más allá de lo que muestra la evidencia?', 'Porque lo que se observa es una coincidencia en el tiempo entre fases de clima muy cambiante y la aparición de ciertas especies o rasgos. La hipótesis de la selección por variabilidad (Potts, 1998) propone un mecanismo plausible, pero las fechas de aparición tienen su propio margen de error y otros factores pudieron intervenir. Una correlación debe contrastarse; no demuestra por sí sola una causa.'],
    5: ['¿Por qué estos sitios son patrimonio de toda la humanidad, y quién debería participar en su estudio y en su conservación?', 'Porque documentan una historia compartida por todas las poblaciones humanas actuales. Una buena respuesta reconoce el papel de las instituciones africanas que custodian los fósiles, como el Museo Nacional de Etiopía (Lucy) o los Museos Nacionales de Kenia (el niño de Turkana); el de los equipos internacionales y el de las comunidades locales, y señala que la investigación y la divulgación deberían hacerse con ellas y no solo sobre ellas.'],
    6: ['¿Qué revela el rechazo inicial del niño de Taung sobre la imagen de África en la ciencia de su tiempo, y qué muestra su aceptación posterior?', 'El rechazo no se debió solo a la falta de pruebas: muchos especialistas esperaban encontrar el origen humano en Asia o en Europa, y la falsificación de Piltdown, que parecía confirmarlo, reforzó esa expectativa. Su aceptación posterior, con nuevos hallazgos en África y tras demostrarse en 1953 el fraude de Piltdown, muestra que la ciencia puede corregir sus prejuicios cuando la evidencia se acumula, aunque a veces tarde décadas.']
  };
  // Bloque «Continuar»: la sesión que toca (o «Empezar por la sesión 1», o el repaso si todas están hechas).
  function pintarContinuar() {
    var caja = document.getElementById('continuar');
    var pendiente = SESIONES.filter(function (s) { return !ajustes.hechas[s.n]; })[0];
    var empezada = SESIONES.some(function (s) { return ajustes.hechas[s.n]; }) || Object.keys(notas).some(function (k) { return (notas[k] || '').trim(); });
    caja.textContent = '';
    if (!pendiente) {
      caja.appendChild(el('p', { clase: 'continuar-rotulo', texto: 'Sesiones completadas' }));
      caja.appendChild(el('p', { clase: 'continuar-titulo', texto: 'Ha completado las ' + palabra(SESIONES.length, true).toLowerCase() + ' sesiones' }));
      caja.appendChild(el('p', { texto: 'Compruebe lo aprendido con preguntas nuevas.' }));
      caja.appendChild(el('a', { clase: 'boton', href: '#repaso', texto: 'Ir al repaso' }));
    } else {
      caja.appendChild(el('p', { clase: 'continuar-rotulo', texto: (empezada ? 'Le toca · ' : 'Para empezar · ') + 'sesión ' + pendiente.n + ' de ' + SESIONES.length }));
      caja.appendChild(el('p', { clase: 'continuar-titulo', texto: pendiente.titulo }));
      caja.appendChild(el('p', { texto: pendiente.pregunta }));
      var ir = el('a', { clase: 'boton', href: '#inicio/' + pendiente.n, texto: empezada ? 'Continuar la sesión' : 'Empezar por la sesión 1' });
      ir.addEventListener('click', function (e) {
        e.preventDefault();
        var d = document.getElementById('bloque-sesion-' + pendiente.n);
        d.open = true; d.scrollIntoView({ block: 'start' });
        var su = d.querySelector('summary'); su.focus({ preventScroll: true });
      });
      caja.appendChild(ir);
    }
    caja.hidden = false;
  }
  function pintarProgreso() {
    pintarContinuar();
    var hechas = SESIONES.filter(function (s) { return ajustes.hechas[s.n]; }).length;
    document.getElementById('progreso-sesiones').textContent = hechas === 0
      ? SESIONES.length + ' sesiones · ninguna hecha'
      : 'Ha completado ' + hechas + ' de ' + SESIONES.length + ' sesiones.';
  }
  /* 24-12-2026 · Andamiaje rescatado de la PR n.º 62: respuesta inicial que se compara al cierre y «Tarea en curso». */
  // Campo de notas: guarda en «notas» con su clave y deja una copia para la impresión.
  function campoNota(clave, rotulo, etiquetaAccesible, filas) {
    var idNota = 'nota-' + clave;
    var area = el('textarea', { id: idNota, rows: String(filas || 3), 'data-clave': clave, 'aria-label': etiquetaAccesible });
    area.value = notas[clave] || '';
    var impresa = el('div', { clase: 'nota-impresa', 'aria-hidden': 'true', texto: area.value });
    area.addEventListener('input', function () { anotar(clave, area); });
    return el('div', { clase: 'nota' }, [el('label', { for: idNota, texto: rotulo }), area, impresa]);
  }
  // Guarda una nota y mantiene iguales sus copias (la del paso, la de «Tarea en curso» y la de impresión).
  function anotar(clave, origen) {
    notas[clave] = origen.value; guardarNotas();
    document.querySelectorAll('textarea[data-clave="' + clave + '"]').forEach(function (t) {
      if (t !== origen) t.value = origen.value;
      var imp = t.parentNode.querySelector('.nota-impresa'); if (imp) imp.textContent = origen.value;
    });
    if (/-antes$/.test(clave)) pintarEco(clave.split('-')[0]);
    rotularNotas();
  }
  function rotularNotas() {
    var a = document.getElementById('tarea-nota');
    if (a) a.parentNode.querySelector('summary').textContent = a.value.trim() ? 'Ver mis notas de este paso' : 'Anotar en este paso';
  }
  function pintarEco(n) {
    var eco = document.getElementById('eco-antes-' + n);
    if (!eco) return;
    var texto = (notas[n + '-antes'] || '').trim();
    document.getElementById('intro-eco-' + n).textContent = texto ? 'Esto es lo que respondió al empezar:' : 'No escribió una respuesta inicial. Recuerde qué pensaba antes de explorar y compárelo con lo que sabe ahora.';
    eco.textContent = texto; eco.hidden = !texto;
  }
  // La tarea acompaña solo durante la visita (sessionStorage); las notas se guardan como siempre, en el dispositivo.
  var tarea = (function () { try { return JSON.parse(sessionStorage.getItem('dea-tarea') || 'null'); } catch (e) { return null; } })();
  function fijarTarea(n, i) {
    tarea = n ? { n: n, i: i } : null; desdePaso = !!n;
    try { if (tarea) sessionStorage.setItem('dea-tarea', JSON.stringify(tarea)); else sessionStorage.removeItem('dea-tarea'); } catch (e) { /* sin almacenamiento */ }
  }
  // El paso viaja en el historial: con «Atrás», la tarea vuelve a ser la de esa pantalla.
  function anotarHistorial(nueva) {
    try { history[nueva ? 'pushState' : 'replaceState']({ tarea: tarea }, ''); } catch (e) { /* historial no disponible */ }
  }
  window.addEventListener('popstate', function (e) {
    if (!e.state || !e.state.tarea) return;
    var id = document.querySelector('.seccion:not([hidden])').dataset.seccion;
    fijarTarea(e.state.tarea.n, e.state.tarea.i); desdePaso = false;
    pintarTarea(id);
  });
  // Sección donde se hace un paso: la primera que enlaza o, en tres pasos sin enlace, la que pide su consigna. Si no, Inicio.
  var SIN_ENLACE = { '2-2': 'especies', '3-2': 'comparar', '4-2': 'mapa' };
  function destinoPaso(s, i) { var html = s.pasos[i], m = /href="#([a-z]+(?:\/[\w-]+)?)"/.exec(html); return m ? m[1] : (SIN_ENLACE[s.n + '-' + i] || null); }
  function pintarTarea(id) {
    var caja = document.getElementById('tarea-en-curso');
    var s = tarea && SESIONES.filter(function (x) { return x.n === tarea.n; })[0];
    caja.textContent = '';
    if (!s || !s.pasos[tarea.i] || id === 'inicio') { caja.hidden = true; return; }
    var i = tarea.i, clave = s.n + '-' + i;
    caja.appendChild(el('h2', { clase: 'tarea-rotulo', id: 'tarea-rotulo', texto: 'Tarea en curso · Sesión ' + s.n + ', paso ' + (i + 1) + ' de ' + s.pasos.length }));
    // La consigna, sin enlaces: ya se está en la sección, y el paso completo queda a un toque en «Volver a la sesión».
    caja.appendChild(el('p', { clase: 'tarea-consigna', texto: textoPlano(s.pasos[i]) }));
    var area = el('textarea', { id: 'tarea-nota', rows: '3', 'data-clave': clave, 'aria-label': 'Mis notas del paso ' + (i + 1) + ' de la sesión ' + s.n });
    area.value = notas[clave] || '';
    area.addEventListener('input', function () { anotar(clave, area); });
    caja.appendChild(el('details', { clase: 'tarea-notas' }, [el('summary'), area]));
    rotularNotas();
    caja.appendChild(comprobacion(clave));
    var acciones = el('div', { clase: 'tarea-acciones' });
    acciones.appendChild(el('a', { clase: 'boton', href: '#inicio/' + s.n + '/' + i, texto: '← Volver a la sesión' }));
    if (i + 1 < s.pasos.length) {
      var sig = el('a', { clase: 'boton', href: '#' + (destinoPaso(s, i + 1) || ('inicio/' + s.n + '/' + (i + 1))), texto: 'Paso siguiente →' });
      sig.addEventListener('click', function (e) {
        fijarTarea(s.n, i + 1);
        // Si el paso siguiente se hace en esta misma sección, no se cambia de pantalla: se actualiza la tarea.
        if (sig.getAttribute('href').slice(1).split('/')[0] === id) { e.preventDefault(); desdePaso = false; anotarHistorial(true); pintarTarea(id); caja.focus(); caja.scrollIntoView({ block: 'start' }); }
      });
      acciones.appendChild(sig);
    } else {
      var alCierre = el('a', { clase: 'boton', href: '#inicio/' + s.n + '/cierre', texto: 'Ir al cierre de la sesión →' });
      alCierre.addEventListener('click', function () { fijarTarea(null); }); // la tarea termina aquí
      acciones.appendChild(alCierre);
    }
    var ocultar = el('button', { type: 'button', texto: 'Ocultar', 'aria-label': 'Ocultar la tarea en curso' });
    ocultar.addEventListener('click', function () { fijarTarea(null); pintarTarea(id); var h = document.getElementById(id).querySelector('h1'); h.setAttribute('tabindex', '-1'); h.focus(); });
    acciones.appendChild(ocultar);
    caja.appendChild(acciones);
    caja.hidden = false;
    anotarHistorial(false);
  }

  function pintarSesiones() {
    var cont = document.getElementById('lista-sesiones');
    var primeraPendiente = SESIONES.filter(function (s) { return !ajustes.hechas[s.n]; })[0];
    SESIONES.forEach(function (s) {
      var art = el('details', { clase: 'sesion chevron-sumario', id: 'bloque-sesion-' + s.n });
      if (primeraPendiente && primeraPendiente.n === s.n) art.open = true;
      var estado = el('span', { clase: 'etiqueta hecha', texto: 'Hecha' });
      estado.hidden = !ajustes.hechas[s.n];
      art.appendChild(el('summary', null, [
        el('span', { clase: 'numero', 'aria-hidden': 'true', texto: String(s.n) }),
        el('span', { clase: 'cabecera-sesion' }, [el('h3', { id: 'sesion-' + s.n, texto: 'Sesión ' + s.n + '. ' + s.titulo }), el('span', { clase: 'pregunta', texto: s.pregunta })]),
        estado
      ]));
      var antes = el('div', { clase: 'fase-sesion', role: 'group', 'aria-labelledby': 'rotulo-antes-' + s.n });
      antes.appendChild(el('p', { clase: 'rotulo-fase', id: 'rotulo-antes-' + s.n, texto: 'Antes de empezar' }));
      antes.appendChild(el('p', { texto: '¿Qué respondería ahora a la pregunta de la sesión? No hace falta acertar: al final podrá comparar esta respuesta con lo que haya aprendido.' }));
      antes.appendChild(campoNota(s.n + '-antes', 'Mi respuesta inicial', 'Mi respuesta inicial a la pregunta de la sesión ' + s.n, 2));
      art.appendChild(antes);
      art.insertBefore(el('p', { clase: 'al-terminar' }, [el('strong', { texto: 'Al terminar podrá ' }), AL_TERMINAR[s.n][0], ' ', el('span', { clase: 'resumen', texto: AL_TERMINAR[s.n].slice(1).map(function (o) { return OBJETIVOS[o]; }).join('; ') + '.' })]), antes);
      if (s.contenido) { var bloque = el('div', { clase: 'contenido' }); bloque.innerHTML = s.contenido; art.appendChild(bloque); }
      var ol = el('ol');
      s.pasos.forEach(function (p, i) {
        var li = el('li', { id: 'paso-' + s.n + '-' + i, tabindex: '-1' }); li.innerHTML = p;
        li.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function () { fijarTarea(s.n, i); }); });
        li.appendChild(campoNota(s.n + '-' + i, 'Mis notas', 'Mis notas del paso ' + (i + 1) + ' de la sesión ' + s.n));
        li.appendChild(comprobacion(s.n + '-' + i));
        ol.appendChild(li);
      });
      art.appendChild(ol);
      if (ABIERTAS[s.n]) art.appendChild(preguntaAbierta(s.n));
      var cierre = el('div', { clase: 'fase-sesion cierre', id: 'cierre-' + s.n, tabindex: '-1', role: 'group', 'aria-labelledby': 'rotulo-cierre-' + s.n });
      cierre.appendChild(el('p', { clase: 'rotulo-fase', id: 'rotulo-cierre-' + s.n, texto: 'Cierre: compare su respuesta inicial' }));
      cierre.appendChild(el('p', { clase: 'eco-intro', id: 'intro-eco-' + s.n }));
      cierre.appendChild(el('blockquote', { clase: 'eco-antes', id: 'eco-antes-' + s.n }));
      cierre.appendChild(campoNota(s.n + '-cierre', 'Qué mantengo, qué corrijo y qué duda me queda', 'Qué mantengo, qué corrijo y qué duda me queda en la sesión ' + s.n, 3));
      art.appendChild(cierre);
      art.appendChild(el('p', { clase: 'trabajo' }, [el('strong', { texto: 'Para su trabajo: ' }), s.trabajo]));
      if (s.fuentes) {
        var uf = el('ul', { clase: 'fuentes-sesion' });
        s.fuentes.forEach(function (f) { uf.appendChild(el('li', null, [el('a', { href: f[1], rel: 'noopener noreferrer', texto: f[0] })])); });
        art.appendChild(el('details', { clase: 'fuentes-plegadas' }, [el('summary', { texto: 'Fuentes de esta sesión (consultadas el 9 de noviembre de 2026)' }), uf]));
      }
      var pie = el('div', { clase: 'pie-sesion' });
      var mas = el('span', null, []);
      if (GUIA_RECORRIDO[s.n]) {
        mas.appendChild(el('a', { href: alRecorrido('../atlas/recorrido/' + GUIA_RECORRIDO[s.n][0] + '#pb-compruebe-t', s.n), texto: 'Compruebe lo aprendido: guía del bloque ' + GUIA_RECORRIDO[s.n][1] }));
        mas.appendChild(document.createTextNode(' · '));
      }
      mas.appendChild(document.createTextNode('Si quiere más (opcional, fuera del tiempo de la sesión): '));
      s.mas.forEach(function (m, i) { if (i) mas.appendChild(document.createTextNode(' · ')); mas.appendChild(el('a', { href: alRecorrido(m[0], s.n), texto: m[1] })); });
      var id = 'hecha-' + s.n;
      var caja = el('input', { type: 'checkbox', id: id });
      caja.checked = !!ajustes.hechas[s.n];
      caja.addEventListener('change', function () { ajustes.hechas[s.n] = caja.checked; if (caja.checked && tarea && tarea.n === s.n) fijarTarea(null); estado.hidden = !caja.checked; almacen.guardar(ajustes); pintarProgreso(); });
      pie.appendChild(mas);
      pie.appendChild(el('label', { for: id }, [caja, ' Sesión hecha']));
      art.appendChild(pie);
      cont.appendChild(art);
      pintarEco(s.n);
    });
    pintarProgreso();
    var indice = document.getElementById('indice-secciones');
    SECCIONES.slice(1).forEach(function (id) {
      indice.appendChild(el('li', null, [el('a', { href: '#' + id }, [el('strong', { texto: nombreSeccion(id) }), el('span', { texto: DESCRIPCIONES[id] })])]));
    });
  }

  /* ---------- Notas: descarga y borrado (todo ocurre en el dispositivo) ---------- */
  function textoNotas() {
    var lineas = ['África, cuna de la humanidad · Diploma de Estudios Africanos (ULPGC)', 'Mis notas', ''];
    var hay = false;
    SESIONES.forEach(function (s) {
      var propias = s.pasos.map(function (p, i) { return (notas[s.n + '-' + i] || '').trim(); });
      var abierta = (notas[s.n + '-abierta'] || '').trim();
      var antes = (notas[s.n + '-antes'] || '').trim(), cierre = (notas[s.n + '-cierre'] || '').trim();
      if (!propias.some(Boolean) && !abierta && !antes && !cierre) return;
      hay = true;
      lineas.push('SESIÓN ' + s.n + '. ' + s.titulo.toUpperCase(), s.pregunta, '');
      if (antes) lineas.push('Mi respuesta inicial', antes, '');
      s.pasos.forEach(function (p, i) {
        if (!propias[i]) return;
        lineas.push('Paso ' + (i + 1) + '. ' + textoPlano(p), propias[i], '');
      });
      if (abierta && ABIERTAS[s.n]) lineas.push('Compruebe su comprensión. ' + ABIERTAS[s.n][0], abierta, '');
      if (cierre) lineas.push('Cierre. Qué mantengo, qué corrijo y qué duda me queda', cierre, '');
      lineas.push('Para su trabajo: ' + s.trabajo, '');
    });
    return hay ? lineas.join('\r\n') : '';
  }
  function avisarNotas(texto) { document.querySelectorAll('[data-estado-notas]').forEach(function (n) { n.textContent = texto; }); }
  document.querySelectorAll('[data-accion="descargar-notas"]').forEach(function (b) {
    b.addEventListener('click', function () {
      var texto = textoNotas();
      if (!texto) { avisarNotas('Todavía no ha escrito ninguna nota.'); return; }
      var url = URL.createObjectURL(new Blob(['\ufeff' + texto], { type: 'text/plain;charset=utf-8' }));
      var a = el('a', { href: url, download: 'mis-notas-africa-cuna-de-la-humanidad.txt' });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      avisarNotas('Notas descargadas como archivo de texto.');
    });
  });
  document.querySelectorAll('[data-accion="borrar-notas"]').forEach(function (b) {
    var original = b.textContent, armado = false, reloj = null;
    b.addEventListener('click', function () {
      if (!armado) {
        armado = true; b.textContent = 'Pulse otra vez para borrar todas sus notas';
        reloj = setTimeout(function () { armado = false; b.textContent = original; }, 6000);
        return;
      }
      clearTimeout(reloj); armado = false; b.textContent = original;
      notas = {};
      try { localStorage.removeItem('dea-notas'); } catch (e) { /* sin almacenamiento */ }
      // También la pregunta abierta (antes quedaba en pantalla), la copia de «Tarea en curso» y el eco del cierre.
      document.querySelectorAll('.nota textarea, .abierta textarea, .tarea-notas textarea').forEach(function (t) { t.value = ''; });
      document.querySelectorAll('.abierta').forEach(function (c) { var b = c.querySelector('button'), m = c.querySelector('.abierta-modelo'); m.hidden = true; b.disabled = true; b.textContent = 'Ver respuesta modelo'; });
      SESIONES.forEach(function (s) { pintarEco(s.n); });
      rotularNotas();
      document.querySelectorAll('.nota-impresa').forEach(function (d) { d.textContent = ''; });
      avisarNotas('Notas borradas de este dispositivo.');
    });
  });

  /* ---------- Línea del tiempo ---------- */
  // Eje con marcas (Tiempo y Comparar): con la letra grande no caben todas; se ocultan las intermedias que pisarían a
  // la anterior visible o a «hoy». La más antigua y «hoy» se ven siempre. Se recalcula si cambia el tamaño (ancho o letra).
  function marcasSinPisar(eje) {
    var ajustar = function () {
      var spans = eje.children; if (spans.length < 3) return;
      var ultimo = spans[spans.length - 1].getBoundingClientRect(), prev = null, sep = 4;
      for (var i = 0; i < spans.length - 1; i++) {
        var s = spans[i]; s.classList.remove('sin-sitio');
        var r = s.getBoundingClientRect();
        if (i > 0 && ((prev && r.left < prev.right + sep) || r.right > ultimo.left - sep)) s.classList.add('sin-sitio');
        else prev = r;
      }
    };
    if (window.ResizeObserver) { var ro = new ResizeObserver(ajustar); ro.observe(eje); ro.observe(eje.lastChild); }
  }
  function pista(t, max) {
    var izq = (max - Math.min(t.desde, max)) / max * 100;
    var ancho = Math.max((Math.min(t.desde, max) - t.hasta) / max * 100, 0.6);
    var barra = el('span', { clase: 'barra' + (t.debatido ? ' debatida' : '') });
    barra.style.left = izq + '%'; barra.style.width = ancho + '%';
    return el('div', { clase: 'pista', 'aria-hidden': 'true' }, [barra]);
  }
  // Celda del gráfico de la línea del tiempo: la barra centrada sobre la rejilla de millones de años.
  function pistaTiempo(t, max) {
    var celda = pista(t, max);
    celda.className = 'pista-tiempo';
    return celda;
  }
  function pintarTiempo() {
    var soloAfrica = document.getElementById('tiempo-africa').checked;
    var mioceno = document.getElementById('tiempo-mioceno').checked;
    var lista = taxones.filter(function (t) { return (!soloAfrica || esAfrica(t)) && (mioceno || t.desde <= LIMITE_MIOCENO); });
    var max = mioceno ? 23 : LIMITE_MIOCENO;
    var ol = document.getElementById('lista-tiempo');
    ol.textContent = '';
    lista.forEach(function (t) {
      var texto = el('div', { clase: 'texto' }, [
        // El nombre accesible del enlace lleva la frase completa (empieza por el nombre visible).
        el('a', { clase: 'nombre', href: '#especies/' + t.id, 'aria-label': t.n + ': ' + intervalo(t).toLowerCase() + (soloAfrica ? '' : ' · ' + region(t)) + (t.debatido ? ' · debatida' : '') }, [el('i', { texto: t.n })]),
        el('span', { clase: 'fechas', 'aria-hidden': 'true', texto: corto(t) }),
        soloAfrica ? null : el('span', { clase: 'region', 'aria-hidden': 'true', texto: region(t) }),
        t.debatido ? el('span', { clase: 'etiqueta', 'aria-hidden': 'true', texto: 'Debatida' }) : null
      ]);
      ol.appendChild(el('li', { 'data-id': t.id }, [texto, pistaTiempo(t, max)]));
    });
    // Rejilla y eje: una línea por millón de años; rótulos cada millón (cada cinco con el Mioceno).
    ol.style.setProperty('--paso', (100 / max) + '%');
    var paso = max > 10 ? 5 : 1, marcas = el('div', { clase: 'eje-tiempo' });
    for (var v = Math.floor(max / paso) * paso; v > 0; v -= paso) {
      var m = el('span', { texto: num(v, 0) + (v === Math.floor(max / paso) * paso ? ' Ma' : '') }); m.style.left = ((max - v) / max * 100) + '%'; marcas.appendChild(m);
    }
    var hoy = el('span', { texto: 'hoy' }); hoy.style.left = '100%'; marcas.appendChild(hoy);
    marcasSinPisar(marcas);
    var eje = el('li', { clase: 'fila-eje', 'aria-hidden': 'true' }, [el('span', { clase: 'unidad-eje', texto: 'Millones de años' }), marcas]);
    ol.insertBefore(eje, ol.firstChild);
    document.getElementById('tiempo-resumen').textContent = lista.length + ' especies o poblaciones, de la más antigua a la más reciente (Ma: millones de años). Las barras rayadas y la etiqueta «Debatida» indican validez debatida. Se discute si es una especie distinta o cómo se clasifica.';
  }

  // Al llegar desde una ficha (#tiempo/<id>): se muestra su barra resaltada, centrada y con el foco en su nombre.
  function resaltarEnTiempo(id) {
    var t = taxones.filter(function (x) { return x.id === id; })[0];
    if (!t) return;
    var cambio = false;
    if (!esAfrica(t) && document.getElementById('tiempo-africa').checked) { document.getElementById('tiempo-africa').checked = false; cambio = true; }
    if (t.desde > LIMITE_MIOCENO && !document.getElementById('tiempo-mioceno').checked) { document.getElementById('tiempo-mioceno').checked = true; cambio = true; }
    if (cambio) pintarTiempo();
    var li = document.querySelector('#lista-tiempo li[data-id="' + id + '"]');
    if (!li) return;
    document.querySelectorAll('#lista-tiempo li.elegida').forEach(function (n) { n.classList.remove('elegida'); });
    li.classList.add('elegida');
    var a = li.querySelector('a.nombre');
    a.focus({ preventScroll: true });
    li.scrollIntoView({ block: 'center' });
  }
  function pintarDia() {
    var primero = taxones.filter(function (x) { return x.n === 'Sahelanthropus tchadensis'; })[0];
    var total = primero ? primero.desde : 7, ul = document.getElementById('lista-dia'), hitosDia = [];
    document.getElementById('dia-total').textContent = num(total, 1);
    function hora(ma) {
      var seg = Math.round((1 - ma / total) * 86400), h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60);
      return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
    }
    [['Sahelanthropus tchadensis', 'el hominino más antiguo propuesto'], ['Australopithecus afarensis', 'la especie de «Lucy»'], ['Homo erectus', null], ['Homo sapiens', 'nuestra especie']].forEach(function (par) {
      var t = taxones.filter(function (x) { return x.n === par[0]; })[0];
      if (!t || t.desde > total) return;
      hitosDia.push(t.desde);
      ul.appendChild(el('li', null, [el('strong', { texto: (t.desde === total ? 'A medianoche (00:00): ' : 'A las ' + hora(t.desde) + ': ') }), el('i', { texto: t.n }), (par[1] ? ', ' + par[1] : '') + ' (' + hace(t.desde) + ').']));
    });
    var segundos = Math.round(2000 / (total * 1e6) * 86400);
    ul.appendChild(el('li', null, [el('strong', { texto: 'En los últimos ' + segundos + ' segundos: ' }), 'los últimos 2000 años de historia.']));
    // Franja del día (decorativa para lectores de pantalla: la lista dice lo mismo). Hitos numerados como la lista.
    var posiciones = hitosDia.concat([2000 / 1e6]).map(function (ma) { return (1 - ma / total) * 100; });
    var franja = el('div', { clase: 'franja' }), nums = [];
    posiciones.forEach(function (x, i) {
      var h = el('span', { clase: 'hito' }); h.style.left = x + '%'; franja.appendChild(h);
      var n = el('span', { clase: 'num' + (i % 2 ? ' abajo' : ''), texto: String(i + 1) }); n.style.left = x + '%'; nums.push(n);
    });
    var horas = el('div', { clase: 'horas' }, ['00:00', '06:00', '12:00', '18:00', '24:00'].map(function (h) { return el('span', { texto: h }); }));
    ul.parentNode.insertBefore(el('div', { clase: 'reloj-dia', 'aria-hidden': 'true' }, [franja, horas].concat(nums)), ul);
  }

  /* ---------- Mapa ---------- */
  // Presentación (no son datos del atlas): zonas, orden y numeración de las regiones, igual en el mapa y en la lista.
  var ZONAS = [
    ['África septentrional', ['magreb']],
    ['África central', ['chad']],
    ['Varios lugares del continente', ['africa']],
    ['África austral', ['sudafrica', 'florisbad']],
    ['África oriental (Rift)', ['afar', 'chorora', 'omo', 'uganda', 'tugen', 'turkana', 'nakali', 'victoria']]
  ];
  var RIFT = ZONAS[4][1];
  // Recuadro ampliado del Rift: longitudes 33-42 E, latitudes 12,5 N-5 S, a escala ×2,5 (mismos datos que el mapa).
  var RECUADRO = { x0: 53, y0: 25.5, ancho: 9, alto: 17.5, k: 2.5 };
  // 26-12-2026 · Regiones del atlas que reúnen yacimientos muy alejados: en lugar de un punto intermedio, que no señala
  // ningún yacimiento, un punto por lugar con el mismo número. Posiciones aproximadas, las del mapa del atlas (002).
  var LUGARES = {
    turkana: { puntos: [{ lugar: 'Turkana', lat: 3.6, lon: 36 }, { lugar: 'Olduvai', lat: -2.9, lon: 35.4 }],
      nota: 'Tiene dos puntos: la cuenca del Turkana, entre Kenia y Etiopía, y la garganta de Olduvai, en Tanzania.' },
    africa: { nombre: 'África: Kabwe, Bodo y Homo sapiens', puntos: [{ lugar: 'Kabwe', lat: -14.4, lon: 28.4 }, { lugar: 'Bodo', lat: 10.6, lon: 40.5 }],
      nota: 'Tiene dos puntos: Kabwe (Zambia), por Homo rhodesiensis, y Bodo (Etiopía), por Homo bodoensis. Homo sapiens no tiene punto propio: sus fósiles antiguos aparecen en lugares muy alejados, como Jebel Irhoud y el valle del Omo.' }
  };
  LUGARES.victoria = { nota: 'Posición orientativa. Los fósiles de la isla de Rusinga se asignan hoy a Ekembo; Proconsul, en sentido estricto, procede de la zona de Tinderet, al este del lago, y de Uganda.' };
  LUGARES.sudafrica = { nota: 'El punto señala la Cuna de la Humanidad. El primer fósil de Australopithecus africanus procede de otro lugar del país, Taung.' };
  LUGARES.florisbad = { nota: 'Florisbad es un yacimiento junto a un manantial, en la provincia del Estado Libre, al norte de Bloemfontein, lejos de la Cuna de la Humanidad.' };
  function puntosDe(clave) { var r = A.regiones[clave]; return LUGARES[clave] && LUGARES[clave].puntos ? LUGARES[clave].puntos : [{ lat: r.lat, lon: r.lon }]; }
  function enRecuadro(q) { var x = q.lon + 20, y = 38 - q.lat; return x > RECUADRO.x0 && x < RECUADRO.x0 + RECUADRO.ancho && y > RECUADRO.y0 && y < RECUADRO.y0 + RECUADRO.alto; }
  var regionActiva = null, numeroDe = {};
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs) { var n = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); return n; }
  function nombreRegion(clave) { return (LUGARES[clave] && LUGARES[clave].nombre) || A.regiones[clave].nombre; }
  function recuento(clave) { return taxones.filter(function (t) { return t.region === clave; }).length; }
  // Punto pulsable y numerado; el foco es el contorno del propio grupo (ver dea.css).
  function puntoMapa(svg, clave, x, y, lugar) {
    var n = recuento(clave), num = numeroDe[clave];
    var etiqueta = num + '. ' + (lugar ? lugar + ', en ' : '') + nombreRegion(clave) + ' (' + n + (n === 1 ? ' especie)' : ' especies)');
    var g = svgEl('g', { 'class': 'punto', tabindex: '0', role: 'button', 'aria-label': etiqueta, 'aria-pressed': 'false', 'data-region': clave });
    var tt = svgEl('title'); tt.textContent = etiqueta; g.appendChild(tt);
    g.appendChild(svgEl('circle', { cx: x, cy: y, r: '2.7', 'class': 'zona' }));
    g.appendChild(svgEl('circle', { cx: x, cy: y, r: '2.1', 'class': 'marca' }));
    var t = svgEl('text', { x: x, y: y, 'class': 'numero-punto', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'aria-hidden': 'true' }); t.textContent = String(num); g.appendChild(t);
    g.addEventListener('click', function () { elegirRegion(clave, true); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegirRegion(clave, true); } });
    return g;
  }
  // Separa los marcadores del recuadro que se solaparían; una línea guía los une con su posición real.
  function separar(pos, minimo) {
    for (var it = 0; it < 120; it++) {
      var movido = false;
      for (var a = 0; a < pos.length; a++) for (var b = a + 1; b < pos.length; b++) {
        var dx = pos[b].x - pos[a].x, dy = pos[b].y - pos[a].y, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
        if (d < minimo) { var m = (minimo - d) / 2, ux = dx / d, uy = dy / d; pos[a].x -= ux * m; pos[a].y -= uy * m; pos[b].x += ux * m; pos[b].y += uy * m; movido = true; }
      }
      if (!movido) break;
    }
  }
  function pintarMapa() {
    var svg = document.getElementById('mapa-svg'), rift = document.getElementById('mapa-rift');
    var n = 0; ZONAS.forEach(function (z) { z[1].forEach(function (c) { if (A.regiones[c]) numeroDe[c] = ++n; }); });
    svg.setAttribute('viewBox', MAPA ? MAPA.viewBox : '0 0 75 76');
    var R = RECUADRO;
    rift.setAttribute('viewBox', '0 0 ' + (R.ancho * R.k) + ' ' + (R.alto * R.k));
    if (MAPA) {
      ['africa', 'canarias'].forEach(function (k) {
        svg.appendChild(svgEl('path', { d: MAPA[k], 'class': 'tierra', 'aria-hidden': 'true' }));
        if (k === 'africa') { var g = svgEl('g', { transform: 'scale(' + R.k + ') translate(' + (-R.x0) + ' ' + (-R.y0) + ')', 'aria-hidden': 'true' }); g.appendChild(svgEl('path', { d: MAPA[k], 'class': 'tierra' })); rift.appendChild(g); }
      });
      // Rótulo de Canarias en el océano, por encima de las islas y lejos de la costa y del punto 1; una línea lo une con ellas.
      svg.appendChild(svgEl('line', { x1: '3.6', y1: '3.7', x2: '3.6', y2: '8.4', 'class': 'guia', 'aria-hidden': 'true' }));
      var tc = svgEl('text', { x: '0.6', y: '3', 'class': 'rotulo-mapa', 'aria-hidden': 'true' }); tc.textContent = 'Canarias'; svg.appendChild(tc);
    }
    // Recuadro del Rift señalado en el mapa general.
    svg.appendChild(svgEl('rect', { x: R.x0, y: R.y0, width: R.ancho, height: R.alto, 'class': 'marco-rift', 'aria-hidden': 'true' }));
    var posRift = [];
    ZONAS.forEach(function (z) {
      z[1].forEach(function (clave) {
        var r = A.regiones[clave]; if (!r) return;
        puntosDe(clave).forEach(function (q) {
          var x = q.lon + 20, y = 38 - q.lat;
          if (!enRecuadro(q)) svg.appendChild(puntoMapa(svg, clave, x.toFixed(2), y.toFixed(2), q.lugar));
          else {
            svg.appendChild(svgEl('circle', { cx: x.toFixed(2), cy: y.toFixed(2), r: '.7', 'class': 'punto-rift', 'aria-hidden': 'true' }));
            posRift.push({ clave: clave, lugar: q.lugar, rx: (x - R.x0) * R.k, ry: (y - R.y0) * R.k, x: (x - R.x0) * R.k, y: (y - R.y0) * R.k });
          }
        });
      });
    });
    separar(posRift, 5.8);
    // Que ningún marcador quede cortado por el borde del recuadro.
    posRift.forEach(function (p) { p.x = Math.min(Math.max(p.x, 3.2), R.ancho * R.k - 3.2); p.y = Math.min(Math.max(p.y, 3.2), R.alto * R.k - 3.2); });
    separar(posRift, 5.8);
    // Línea guía y punto de posición solo cuando la posición real queda claramente fuera del marcador (área 2,7 más
    // el diámetro del punto); si no, el propio marcador ya señala su posición aproximada y no quedan puntos a medio tapar
    // ni pegados a un marcador vecino. Con los datos actuales ningún marcador del recuadro se desplaza tanto.
    posRift.forEach(function (p) {
      var dx = p.x - p.rx, dy = p.y - p.ry, d = Math.sqrt(dx * dx + dy * dy);
      if (d < 3.9) return;
      var bx = p.x - dx / d * 2.1, by = p.y - dy / d * 2.1;
      rift.appendChild(svgEl('line', { x1: p.rx.toFixed(2), y1: p.ry.toFixed(2), x2: bx.toFixed(2), y2: by.toFixed(2), 'class': 'guia', 'aria-hidden': 'true' }));
      rift.appendChild(svgEl('circle', { cx: p.rx.toFixed(2), cy: p.ry.toFixed(2), r: '.6', 'class': 'posicion', 'aria-hidden': 'true' }));
    });
    var riftDesc = document.getElementById('rift-desc');
    if (riftDesc) riftDesc.textContent = 'Ampliación de África oriental con las regiones del Rift, que en el mapa general se superponen. Cuando un número no cabe sobre su posición aproximada, una línea lo une con ella.';
    posRift.forEach(function (p) { rift.appendChild(puntoMapa(rift, p.clave, p.x.toFixed(2), p.y.toFixed(2), p.lugar)); });
    // Lista agrupada por zona, con el número del mapa y el recuento alineado.
    var cont = document.getElementById('lista-regiones');
    ZONAS.forEach(function (z) {
      var claves = z[1].filter(function (c) { return A.regiones[c]; });
      if (!claves.length) return;
      var ul = el('ul', { clase: 'regiones' });
      claves.forEach(function (clave) {
        var k = recuento(clave);
        var b = el('button', { type: 'button', 'aria-pressed': 'false', 'data-region': clave, 'aria-label': numeroDe[clave] + '. ' + nombreRegion(clave) + ', ' + k + (k === 1 ? ' especie' : ' especies') }, [
          el('span', { clase: 'numero-region', texto: String(numeroDe[clave]) }),
          el('span', { clase: 'nombre-region', texto: nombreRegion(clave) }),
          el('span', { clase: 'recuento', texto: k + (k === 1 ? ' especie' : ' especies') })
        ]);
        b.addEventListener('click', function () { elegirRegion(clave, true); });
        ul.appendChild(el('li', null, [b]));
      });
      cont.appendChild(el('div', { clase: 'zona-regiones' }, [el('h3', { texto: z[0] }), ul]));
    });
  }
  function elegirRegion(clave, porUsuario) {
    regionActiva = clave;
    document.querySelectorAll('.mapas .punto').forEach(function (c) { var si = c.dataset.region === clave; c.classList.toggle('activo', si); c.setAttribute('aria-pressed', si ? 'true' : 'false'); });
    document.querySelectorAll('#lista-regiones button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.region === clave ? 'true' : 'false'); });
    var r = A.regiones[clave];
    var det = document.getElementById('detalle-region');
    det.textContent = '';
    // Regiones del atlas fuera de África (#mapa/europa…): no tienen número ni punto en este mapa; se dice así.
    var enMapa = numeroDe[clave] !== undefined;
    var ul = el('ul');
    taxones.filter(function (t) { return t.region === clave; }).forEach(function (t) {
      ul.appendChild(el('li', null, [el('a', { href: '#especies/' + t.id }, [el('i', { texto: t.n })]), ' · ', el('span', { clase: 'fechas', texto: corto(t) }), t.debatido ? ' ' : null, t.debatido ? el('span', { clase: 'etiqueta', texto: 'Debatida' }) : null]));
    });
    var titulo = enMapa ? el('h2', null, [el('span', { clase: 'numero-region', 'aria-hidden': 'true', texto: String(numeroDe[clave]) }), ' ' + nombreRegion(clave)]) : el('h2', { texto: r.nombre });
    var fuera = enMapa ? null : el('p', { clase: 'resumen' }, ['Esta región queda fuera del mapa de África, por eso no tiene número ni punto. ', el('a', { href: '#mapa', texto: 'Volver a las regiones africanas' })]);
    var nota = LUGARES[clave] ? el('p', { clase: 'resumen', texto: LUGARES[clave].nota }) : null;
    det.appendChild(el('div', { clase: 'tarjeta' }, [titulo, fuera, nota, ul.childNodes.length ? ul : el('p', { clase: 'resumen', texto: 'No hay fichas de esta región en el recurso.' })]));
    // Que el detalle quede a la vista (en el teléfono queda debajo del mapa).
    if (porUsuario) det.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- Especies ---------- */
  function fuentesDe(ids) {
    var ul = el('ul', { clase: 'fuentes' });
    (ids || []).forEach(function (id) {
      var f = A.fuentes[id]; if (!f) return;
      var li = el('li', null, [f.cita + ' ']);
      if (f.doi) li.appendChild(el('a', { href: 'https://doi.org/' + f.doi, rel: 'noopener noreferrer', texto: 'https://doi.org/' + f.doi }));
      ul.appendChild(li);
    });
    return ul;
  }
  var IMAGENES = window.DEA_IMAGENES || {};
  function figura(t, compacta) {
    var im = IMAGENES[t.id];
    if (!im) return null;
    var img = el('img', { src: im.src, width: String(im.w), height: String(im.h), alt: im.alt, loading: 'lazy', decoding: 'async' });
    var pie = el('figcaption', null, [im.objeto + '. ']);
    // 22-12-2026 · La imagen se amplía al pulsarla (assets/visor-imagen.js); las compactas, no.
    var vista = (!compacta && window.PBVisor) ? window.PBVisor.boton(img, { pie: im.objeto + '. ' + im.credito + '. ', licencia: im.licencia, licenciaUrl: im.licenciaUrl, fuente: im.fuente }) : img;
    // Si la imagen no carga: aviso en lugar del icono roto; el pie, con su crédito, se conserva.
    img.addEventListener('error', function () {
      var fig = img.closest('figure'); if (!fig || fig.classList.contains('sin-imagen')) return;
      fig.classList.add('sin-imagen'); img.hidden = true; if (vista !== img) vista.hidden = true;
      fig.insertBefore(el('p', { clase: 'aviso-imagen', texto: 'Imagen no disponible en este momento. Mostraba: ' + im.alt + '.' }), vista);
    });
    if (!compacta) {
      pie.appendChild(el('span', { clase: 'credito' }, [im.credito + ' · ', el('a', { href: im.licenciaUrl, rel: 'noopener noreferrer license', texto: im.licencia }), ' · ', el('a', { href: im.fuente, rel: 'noopener noreferrer', texto: 'Wikimedia Commons' })]));
    }
    return el('figure', { clase: 'figura' + (compacta ? ' compacta' : '') }, [vista, pie]);
  }
  function pintarEspecies() {
    var q = document.getElementById('buscar-especie').value.trim().toLowerCase();
    var soloAfrica = document.getElementById('especies-africa').checked;
    var coincide = function (t) { return !q || t.n.toLowerCase().indexOf(q) !== -1; };
    var lista = taxones.filter(function (t) { return (!soloAfrica || esAfrica(t)) && coincide(t); });
    var cont = document.getElementById('lista-especies');
    cont.textContent = '';
    lista.forEach(function (t) {
      var sum = el('summary', null, [el('span', { clase: 'cabeza-ficha' }, [
        el('span', { clase: 'nombre-cientifico', texto: t.n }),
        el('span', { clase: 'meta-ficha' }, [el('span', { clase: 'fechas', texto: corto(t) }), t.debatido ? el('span', { clase: 'etiqueta', texto: 'Debatida' }) : null])
      ])]);
      // Datos esenciales (Cuándo, Dónde, Grupo) en una franja; después la imagen y el resto de la ficha.
      var esenciales = el('dl', { clase: 'esenciales' }, [
        el('div', null, [el('dt', { texto: 'Cuándo' }), el('dd', { texto: intervalo(t) + ' (aproximado).' })]),
        el('div', t.geoNota ? { clase: 'ancho' } : null, [el('dt', { texto: 'Dónde' }), el('dd', { texto: region(t) + (t.geoNota ? '. ' + t.geoNota : '') })]),
        el('div', null, [el('dt', { texto: 'Grupo' }), el('dd', { texto: clado(t) })])
      ]);
      var dl = el('dl', { clase: 'texto-ficha' }, [
        el('dt', { texto: 'Qué se sabe' }), el('dd', { texto: t.nota || '' })
      ]);
      if (t.etimologia) { dl.appendChild(el('dt', { texto: 'Origen del nombre' })); dl.appendChild(el('dd', { texto: t.etimologia })); }
      dl.appendChild(el('dt', { texto: 'Fuentes' })); dl.appendChild(el('dd', null, [fuentesDe(t.fuentes)]));
      // Enlaces cruzados: acciones secundarias al pie de la ficha.
      var cruces = el('p', { clase: 'cruces' });
      if (esAfrica(t)) cruces.appendChild(el('a', { clase: 'boton', href: '#mapa/' + t.region, texto: 'Ver en el mapa' }));
      cruces.appendChild(el('a', { clase: 'boton', href: '#tiempo/' + t.id, texto: 'Ver en la línea del tiempo' }));
      cruces.appendChild(el('a', { clase: 'boton', href: '#comparar/' + t.id, texto: 'Comparar con otra especie' }));
      // 10-12-2026 · Cronología revisada, la misma que en el atlas, el recorrido y la consulta ligera (assets/cronologia-tipada.js).
      var crono = null;
      if (window.PBCronologia && window.PBCronologia.registro(t.id)) { crono = el('div', { clase: 'cronologia-revisada' }); crono.innerHTML = window.PBCronologia.html(t.id, 3); }
      cont.appendChild(el('details', { clase: 'ficha chevron-sumario', id: 'ficha-' + t.id }, [sum, el('div', { clase: 'cuerpo-ficha' }, [esenciales, figura(t, false), dl, crono, cruces])]));
    });
    document.getElementById('especies-resumen').textContent = lista.length === 0 ? 'Ninguna especie coincide con la búsqueda.' : lista.length + (lista.length === 1 ? ' ficha.' : ' fichas.');
    if (!lista.length) {
      // Estado vacío con salida: ampliar a fuera de África si allí hay coincidencias, o borrar la búsqueda.
      var fuera = soloAfrica ? taxones.filter(function (t) { return !esAfrica(t) && coincide(t); }).length : 0;
      var acciones = el('div', { clase: 'acciones' });
      var buscar = document.getElementById('buscar-especie');
      if (fuera) {
        var ampliar = el('button', { type: 'button', texto: 'Buscar también fuera de África' });
        ampliar.addEventListener('click', function () { document.getElementById('especies-africa').checked = false; pintarEspecies(); buscar.focus(); });
        acciones.appendChild(ampliar);
      }
      if (q) {
        var borrar = el('button', { type: 'button', texto: 'Borrar la búsqueda' });
        borrar.addEventListener('click', function () { buscar.value = ''; pintarEspecies(); buscar.focus(); });
        acciones.appendChild(borrar);
      }
      cont.appendChild(el('div', { clase: 'vacio' }, [
        fuera ? el('p', { texto: (fuera === 1 ? 'Hay 1 coincidencia' : 'Hay ' + fuera + ' coincidencias') + ' fuera de África («Solo África» está marcado).' }) : null,
        acciones
      ]));
    }
  }
  function abrirFicha(id) {
    var t = taxones.filter(function (x) { return x.id === id; })[0];
    if (!t) return;
    if (!esAfrica(t)) document.getElementById('especies-africa').checked = false;
    document.getElementById('buscar-especie').value = '';
    pintarEspecies();
    var f = document.getElementById('ficha-' + id);
    if (f) { f.open = true; f.querySelector('summary').focus(); f.scrollIntoView({ block: 'start' }); }
  }

  /* ---------- Comparar ---------- */
  function rellenarSelect(sel, porDefecto) {
    sel.appendChild(el('option', { value: '', texto: 'Elija una especie' }));
    [['África', true], ['Fuera de África', false]].forEach(function (g) {
      var og = el('optgroup', { label: g[0] });
      taxones.filter(function (t) { return esAfrica(t) === g[1]; }).forEach(function (t) {
        var o = el('option', { value: t.id, texto: t.n + ' (' + corto(t) + ')' });
        if (t.id === porDefecto) o.selected = true;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
  }
  function porNombre(n) { var t = taxones.filter(function (x) { return x.n === n; })[0]; return t ? t.id : taxones[0].id; }
  // Paso de la rejilla del gráfico según el intervalo que se muestra.
  function pasoEje(max) { return max <= 1 ? 0.1 : max <= 3 ? 0.5 : max <= 12 ? 1 : 5; }
  // Un único gráfico: las dos barras sobre el mismo eje, con la franja de coincidencia sombreada.
  function graficoComparar(lista, max, ini, fin) {
    var area = el('div', { clase: 'area-comparar' });
    area.style.setProperty('--paso', (pasoEje(max) / max * 100) + '%');
    if (ini !== null && ini > fin) {
      var f = el('div', { clase: 'franja-coincidencia' });
      f.style.left = ((max - ini) / max * 100) + '%'; f.style.width = ((ini - fin) / max * 100) + '%';
      area.appendChild(f);
    }
    lista.forEach(function (t) {
      var barra = el('span', { clase: 'barra' + (t.debatido ? ' debatida' : '') });
      barra.style.left = ((max - Math.min(t.desde, max)) / max * 100) + '%';
      barra.style.width = Math.max((Math.min(t.desde, max) - t.hasta) / max * 100, 0.6) + '%';
      area.appendChild(el('div', { clase: 'fila-grafico' }, [
        el('p', { clase: 'nombre-grafico' }, [el('i', { texto: t.n }), ' ', el('span', { clase: 'fechas', texto: corto(t) }), t.debatido ? ' ' : null, t.debatido ? el('span', { clase: 'etiqueta', texto: 'Debatida' }) : null]),
        el('div', { clase: 'carril', 'aria-hidden': 'true' }, [barra])
      ]));
    });
    var paso = pasoEje(max), eje = el('div', { clase: 'eje-tiempo eje-comparar', 'aria-hidden': 'true' });
    var dec = paso < 1 ? 1 : 0;
    for (var v = Math.floor(max / paso + 1e-9) * paso; v > 1e-9; v -= paso) {
      var m = el('span', { texto: num(+v.toFixed(2), dec) }); m.style.left = ((max - v) / max * 100) + '%';
      if (max - v < 1e-9) m.className = 'al-borde';
      eje.appendChild(m);
    }
    var hoy = el('span', { texto: 'hoy' }); hoy.style.left = '100%'; eje.appendChild(hoy);
    area.appendChild(eje);
    marcasSinPisar(eje);
    return el('div', { clase: 'grafico-comparar' }, [area, el('p', { clase: 'unidad-comparar', 'aria-hidden': 'true', texto: 'Millones de años (Ma) antes del presente' })]);
  }
  function pintarComparar() {
    var a = taxones.filter(function (t) { return t.id === document.getElementById('comparar-a').value; })[0];
    var b = taxones.filter(function (t) { return t.id === document.getElementById('comparar-b').value; })[0];
    var res = document.getElementById('resultado-comparar');
    res.textContent = '';
    if (!a || !b) {
      // Estado inicial: falta una de las dos especies.
      res.appendChild(el('div', { clase: 'vacio' }, [el('p', { texto: !a && !b ? 'Elija dos especies para compararlas.' : 'Elija también la ' + (!a ? 'primera' : 'segunda') + ' especie.' })]));
      return;
    }
    var max = Math.max(a.desde, b.desde); max = max < 1 ? Math.ceil(max * 10) / 10 + 0.1 : Math.ceil(max * 1.1);
    var frase, ini = null, fin = null, misma = a.id === b.id;
    if (misma) frase = 'Ha elegido dos veces la misma especie.';
    else {
      ini = Math.min(a.desde, b.desde); fin = Math.max(a.hasta, b.hasta);
      if (ini > fin) frase = 'Coincidieron en el tiempo, aproximadamente ' + (fin === 0 ? 'desde ' + hace(ini) + ' hasta hoy.' : 'entre ' + hace(ini) + ' y ' + hace(fin) + '.');
      // 16-12-2026 · Una entrada puntual (desde = hasta, como Omo I) dentro del intervalo de la otra sí coincide con ella.
      else if (ini === fin && ((a.desde === a.hasta && b.desde > a.desde && b.hasta < a.desde) || (b.desde === b.hasta && a.desde > b.desde && a.hasta < b.desde))) {
        // 23-12-2026 · Con una edad mínima solo es posible, no seguro: el fósil puede ser más antiguo (Datador).
        var m = soloMinima(a) ? a : (soloMinima(b) ? b : null);
        if ((a.id === 'omo_i' && b.id === 'sapiens') || (b.id === 'omo_i' && a.id === 'sapiens')) frase = 'Omo I es un fósil de Homo sapiens, no otra especie.';
        else if (m) frase = 'Pudieron coincidir: la edad mínima de ' + m.n + ' (' + hace(ini).replace('hace ', 'unos ') + ') cae dentro del intervalo de la otra entrada.';
        else frase = 'Coincidieron en el tiempo, aproximadamente ' + hace(ini) + '.';
      }
      // Una edad mínima tampoco permite negar la coincidencia: no fija ni el comienzo ni el final.
      // Omo I es un fósil: con 233 ± 22 ka como mínimo, es anterior a toda entrada que empiece después de 211 ka.
      else if ((a.id === 'omo_i' && !soloMinima(b) && b.desde < 0.211) || (b.id === 'omo_i' && !soloMinima(a) && a.desde < 0.211)) frase = 'El fósil Omo I es anterior: tiene al menos unos 233 000 años, y las fechas de la otra entrada son más recientes.';
      else if ((soloMinima(a) || soloMinima(b)) && fin - ini >= 0.5) frase = 'No consta que coincidieran: entre las fechas conocidas de una y otra median unos ' + num(fin - ini, 2) + ' millones de años.';
      else if (soloMinima(a) || soloMinima(b)) frase = 'Con las fechas actuales no puede saberse si coincidieron: de ' + [a, b].filter(soloMinima).map(function (t) { return t.n; }).join(' y de ') + ' solo se conoce una edad mínima.';
      else if (ini === fin) frase = 'Sus intervalos se tocan ' + hace(ini) + ': con las fechas actuales no puede afirmarse que convivieran.';
      else frase = 'No coincidieron en el tiempo: entre una y otra median unos ' + (fin - ini < 1 ? num(Math.round((fin - ini) * 1000) * 1000, 0) + ' años.' : num(fin - ini, 2) + ' millones de años.');
    }
    var hijos = [el('h2', { clase: 'veredicto', texto: frase })];
    if (misma) {
      var otra = el('button', { type: 'button', texto: 'Elegir otra segunda especie' });
      otra.addEventListener('click', function () { document.getElementById('comparar-b').focus(); });
      hijos.push(el('p', null, [el('i', { texto: a.n }), ' · ' + intervalo(a) + '. Se documenta en ' + region(a) + '.']));
      hijos.push(el('p', null, [otra]));
      hijos.push(graficoComparar([a], max, null, null));
    } else {
      var lugar = a.region === b.region ? 'Se documentan en la misma región: ' + region(a) + '.' : 'Se documentan en regiones distintas: ' + region(a) + ' y ' + region(b) + '.';
      hijos.push(el('p', { clase: 'lugar-comparar', texto: lugar }));
      hijos.push(graficoComparar([a, b], max, ini, fin));
      if (ini > fin) hijos.push(el('p', { clase: 'leyenda leyenda-coincidencia' }, [el('span', { clase: 'muestra', 'aria-hidden': 'true' }), 'Franja sombreada: intervalo en el que coinciden.']));
      // Frase completa de cada intervalo (la que antes acompañaba a cada barra).
      hijos.push(el('ul', { clase: 'intervalos-comparar' }, [a, b].map(function (t) { return el('li', null, [el('i', { texto: t.n }), ' · ' + intervalo(t)]); })));
    }
    hijos.push(el('p', { clase: 'resumen', texto: 'Coincidir en el tiempo no significa que se encontraran: también cuentan el lugar y lo incompleto del registro. Las fechas son aproximadas.' }));
    // Dos entradas pueden compartir fotografía (H. erectus y H. erectus pekinensis): se muestra una sola vez.
    var mismaFoto = !misma && IMAGENES[a.id] && IMAGENES[b.id] && IMAGENES[a.id].src === IMAGENES[b.id].src;
    var figs = (misma || mismaFoto ? [a] : [a, b]).map(function (t) { return figura(t, false); }).filter(Boolean);
    if (figs.length) { figs.forEach(function (f) { f.classList.add('miniatura'); }); hijos.push(el('div', { clase: 'miniaturas' }, figs)); }
    res.appendChild(el('div', { clase: 'tarjeta resultado-comparar' }, hijos));
  }

  /* ---------- Métodos y clima ---------- */
  function pintarMetodos() {
    var cont = document.getElementById('lista-metodos');
    ponerRecuento('metodos', palabra((A.metodos || []).length, false));
    (A.metodos || []).forEach(function (m) {
      cont.appendChild(el('article', { clase: 'tarjeta' }, [
        el('h2', { texto: m.nombre }),
        el('p', { clase: 'pregunta-metodo', texto: m.pregunta }),
        el('dl', null, [el('dt', { texto: 'Cómo funciona' }), el('dd', { texto: m.como }), el('dt', { texto: 'Qué aporta' }), el('dd', { texto: m.aporta }), el('dt', { texto: 'Qué límites tiene' }), el('dd', { texto: m.limita }), el('dt', { texto: 'Fuentes' }), el('dd', null, [fuentesDe(m.fuentes)])])
      ]));
    });
  }
  function pintarClima() {
    var cont = document.getElementById('lista-clima');
    ponerRecuento('clima', palabra((A.clima || []).length, true));
    (A.clima || []).forEach(function (c) {
      cont.appendChild(el('article', { clase: 'tarjeta' }, [el('h2', { texto: c.titulo }), el('p', { texto: c.llana }), el('details', { clase: 'fuentes-plegadas' }, [el('summary', { texto: 'Con más detalle' }), el('p', { texto: c.idea })]), el('p', { clase: 'rotulo-dato rotulo-fuentes', texto: 'Fuentes' }), fuentesDe(c.fuentes)]));
    });
  }

  /* ---------- Glosario ---------- */
  // Letra inicial para agrupar (sin tilde; la ñ se conserva).
  function inicial(t) { var c = t.charAt(0).toUpperCase(); return c === 'Ñ' ? c : c.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function pintarGlosario() {
    var datos = window.DEA_GLOSARIO || [];
    var q = document.getElementById('buscar-termino').value.trim().toLowerCase();
    var cont = document.getElementById('lista-glosario'), letras = document.getElementById('letras-glosario');
    cont.textContent = ''; letras.textContent = '';
    ponerRecuento('glosario', num(datos.length, 0));
    var n = 0, grupos = {}, orden = [];
    datos.forEach(function (e) {
      if (q && e[0].toLowerCase().indexOf(q) === -1 && e[1].toLowerCase().indexOf(q) === -1) return;
      var l = inicial(e[0]);
      if (!grupos[l]) { grupos[l] = el('dl'); orden.push(l); }
      grupos[l].appendChild(el('dt', { texto: e[0].charAt(0).toUpperCase() + e[0].slice(1) }));
      grupos[l].appendChild(el('dd', { texto: e[1] }));
      n++;
    });
    // Glosario agrupado por letras, con un índice de letras para saltar (botones: el hash está reservado a las secciones).
    orden.forEach(function (l) {
      var h = el('h2', { clase: 'letra-glosario', id: 'glosario-letra-' + l, tabindex: '-1', texto: l });
      cont.appendChild(el('section', { clase: 'grupo-glosario', 'aria-labelledby': 'glosario-letra-' + l }, [h, grupos[l]]));
      var b = el('button', { type: 'button', 'aria-label': 'Ir a la letra ' + l, texto: l });
      b.addEventListener('click', function () { h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); });
      letras.appendChild(b);
    });
    letras.hidden = orden.length < 2;
    var resumen = document.getElementById('glosario-resumen');
    resumen.textContent = !q ? '' : n === 0 ? 'Ningún término coincide con la búsqueda.' : n + (n === 1 ? ' término coincide' : ' términos coinciden') + ' con la búsqueda.';
    var previo = document.getElementById('glosario-vacio'); if (previo) previo.remove();
    if (q && n === 0) {
      var buscar = document.getElementById('buscar-termino');
      var borrar = el('button', { type: 'button', texto: 'Borrar la búsqueda' });
      borrar.addEventListener('click', function () { buscar.value = ''; pintarGlosario(); buscar.focus(); });
      cont.parentNode.insertBefore(el('div', { clase: 'vacio', id: 'glosario-vacio' }, [el('div', { clase: 'acciones' }, [borrar])]), cont);
    }
  }

  /* ---------- Repaso: preguntas generadas a partir de los datos del recurso ---------- */
  function azar(n) { return Math.floor(Math.random() * n); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = azar(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var africanos = taxones.filter(function (t) { return esAfrica(t) && t.desde <= LIMITE_MIOCENO; });
  function parDistinto(valido) {
    for (var k = 0; k < 200; k++) {
      var a = africanos[azar(africanos.length)], b = africanos[azar(africanos.length)];
      if (a.id !== b.id && valido(a, b)) return [a, b];
    }
    return null;
  }
  // H. rhodesiensis y H. bodoensis son nombres en disputa para parte de los mismos fósiles: no tiene sentido preguntar si coincidieron.
  function mismosFosiles(a, b) { return /^(rhodesiensis|bodoensis)$/.test(a.id) && /^(rhodesiensis|bodoensis)$/.test(b.id); }
  function cursiva(n) { return el('i', { texto: n }); }
  // Monta una pregunta de tres opciones: la correcta y dos con su explicación.
  function terna(q, bien, malas) { q.opciones = barajar([{ nodo: bien, bien: true }].concat(malas.map(function (m) { return { nodo: m[0], bien: false, por: m[1] }; }))); return q; }
  var GENERADORES = [
    function () { // ¿cuál es más antigua?
      var par = parDistinto(function (a, b) { return Math.abs(a.desde - b.desde) >= 0.5; });
      if (!par) return null;
      var vieja = par[0].desde > par[1].desde ? par[0] : par[1], otra = vieja === par[0] ? par[1] : par[0];
      return { objetivo: 'situar', texto: ['¿Cuál de estas dos especies aparece antes en el registro fósil?'], opciones: barajar(par).map(function (t) { return { nodo: cursiva(t.n), bien: t === vieja }; }),
        explica: [cursiva(vieja.n), ': ' + intervalo(vieja).toLowerCase() + '. ', cursiva(otra.n), ': ' + intervalo(otra).toLowerCase() + '.'], ficha: vieja.id };
    },
    function () { // ¿en qué región?
      var candidatos = africanos.filter(function (t) { return t.region !== 'africa'; });
      var t = candidatos[azar(candidatos.length)];
      // 31-12-2026 · Regiones donde también consta la especie: nunca se ofrecen como respuesta falsa.
      var tambien = { erectus: ['sudafrica', 'afar', 'omo', 'magreb'], habilis: ['sudafrica', 'afar', 'omo', 'tugen'], ergaster: ['sudafrica', 'afar', 'omo'], anamensis: ['afar', 'omo'], afarensis: ['turkana', 'omo', 'chad'], boisei: ['omo', 'tugen'], aethiopicus: ['omo', 'afar'], rudolfensis: ['tugen'], ardipithecus: ['tugen'] }[t.id] || [];
      var otras = barajar(REGIONES_AFRICA.filter(function (r) { return r !== t.region && tambien.indexOf(r) < 0 && r !== 'africa' && A.regiones[r]; })).slice(0, 2);
      return { objetivo: 'situar', texto: ['¿En cuál de estas regiones se documenta ', cursiva(t.n), '?'], opciones: barajar([t.region].concat(otras)).map(function (r) { return { nodo: A.regiones[r].nombre, bien: r === t.region }; }),
        explica: [cursiva(t.n), ' se documenta en ' + region(t) + '.' + (t.geoNota ? ' ' + t.geoNota : '')], ficha: t.id };
    },
    function () { // ¿coincidieron?
      var par = parDistinto(function (a, b) { var s = Math.min(a.desde, b.desde) - Math.max(a.hasta, b.hasta); return !mismosFosiles(a, b) && (s >= 0.2 || s <= -0.3); });
      if (!par) return null;
      var solape = Math.min(par[0].desde, par[1].desde) - Math.max(par[0].hasta, par[1].hasta) > 0;
      return { objetivo: 'situar', texto: ['¿Coincidieron en el tiempo ', cursiva(par[0].n), ' y ', cursiva(par[1].n), '?'], opciones: [{ nodo: 'Sí', bien: solape }, { nodo: 'No', bien: !solape }],
        explica: [cursiva(par[0].n), ': ' + intervalo(par[0]).toLowerCase() + '. ', cursiva(par[1].n), ': ' + intervalo(par[1]).toLowerCase() + '.' + (solape ? ' Coincidir en el tiempo no implica que se encontraran.' : '')], ficha: par[0].id };
    },
    function () { // ¿debatida?
      var t = africanos[azar(africanos.length)];
      return { objetivo: 'saber', texto: ['En este recurso, ¿figura ', cursiva(t.n), ' como especie debatida?'], opciones: [{ nodo: 'Sí', bien: !!t.debatido }, { nodo: 'No', bien: !t.debatido }],
        explica: [t.debatido ? 'Sí: su validez o su posición se discuten. ' : 'No figura como debatida. ', t.nota || ''], ficha: t.id };
    },
    /* 31-12-2026 · Cada idea se pregunta de tres maneras, con respuestas distintas: antes la clave era siempre la misma.
       Preguntas de interpretación: no piden recordar un dato, sino distinguir qué se puede afirmar con él y qué no. */
    function () { // coincidencia en el tiempo: qué se sostiene
      var par = parDistinto(function (a, b) { return Math.min(a.desde, b.desde) - Math.max(a.hasta, b.hasta) >= 0.3 && !mismosFosiles(a, b); });
      if (!par) return null;
      var malas = barajar([
        ['Que convivieron en el mismo lugar', 'Estas fechas, por sí solas, no dicen dónde vivió cada especie. Para algunas parejas puede haber otras pruebas, como fósiles o huellas del mismo lugar y de la misma época.'],
        ['Que llegaron a encontrarse', 'Un encuentro no se deduce de dos intervalos: hacen falta otras pruebas, como huellas de las dos especies en un mismo suelo o señales genéticas de mezcla.'],
        ['Que una descendía de la otra', 'Las fechas no bastan para establecer el parentesco: hay que comparar rasgos anatómicos o, si se conservan, ADN o proteínas antiguas.']
      ]).slice(0, 2);
      var v5 = azar(3), dato5 = ['Interpretación. Según este recurso, ', cursiva(par[0].n), ' y ', cursiva(par[1].n), ' coincidieron en el tiempo. '];
      if (v5 === 1) return terna({ objetivo: 'interpretar', texto: dato5.concat(['¿Qué hallazgo permitiría afirmar que se encontraron?']), explica: ['Hace falta una prueba del mismo lugar y del mismo momento.'], ficha: par[0].id, breve: true },
        'Huellas de ambas en un mismo suelo', [['Fechas más precisas de las dos especies', 'Unas fechas mejores confirmarían la coincidencia en el tiempo, no el encuentro.'], ['Más fósiles de cada una en lugares alejados', 'Los hallazgos alejados entre sí no acercan a las dos especies.']]);
      if (v5 === 2) return terna({ objetivo: 'interpretar', texto: dato5.concat(['¿Qué conclusión sería precipitada?']), explica: ['Competir exige compartir lugar y recursos, y las fechas no informan de ninguna de las dos cosas.'], ficha: par[0].id, breve: true },
        'Que compitieron por los mismos recursos', [['Que sus intervalos se solapan', 'Esta sí se sostiene: es justo lo que muestran las fechas.'], ['Que pudieron encontrarse si vivían cerca', 'Es prudente: habla de una posibilidad y pone una condición.']]);
      return { objetivo: 'interpretar', texto: ['Interpretación. Según este recurso, ', cursiva(par[0].n), ' y ', cursiva(par[1].n), ' coincidieron en el tiempo. ¿Qué afirmación se sostiene con esa evidencia?'],
        opciones: barajar([{ nodo: 'Que sus intervalos se solapan', bien: true }].concat(malas.map(function (m) { return { nodo: m[0], bien: false, por: m[1] }; }))),
        explica: [cursiva(par[0].n), ': ' + intervalo(par[0]).toLowerCase() + '. ', cursiva(par[1].n), ': ' + intervalo(par[1]).toLowerCase() + '. Un solapamiento de intervalos no prueba convivencia, encuentro ni parentesco: para afirmarlo harían falta fósiles del mismo lugar y momento, o evidencia genética.'], ficha: par[0].id };
    },
    function () { // aparecer antes no es ser antepasada
      var par = parDistinto(function (a, b) { return Math.abs(a.desde - b.desde) >= 0.5; });
      if (!par) return null;
      var vieja = par[0].desde > par[1].desde ? par[0] : par[1], otra = vieja === par[0] ? par[1] : par[0];
      var malas = barajar([
        ['Que la primera es antepasada de la segunda', 'Aparecer antes no convierte a una especie en antepasada: pueden ser ramas distintas del árbol.'],
        ['Que la segunda está más «evolucionada»', 'Ser más reciente no es ser más «avanzada»: la evolución no tiene dirección ni meta.'],
        ['Que ambas forman una misma línea sucesiva', 'El orden de aparición no basta para establecer una línea de descendencia.']
      ]).slice(0, 2);
      var v6 = azar(3), dato6 = ['Interpretación. ', cursiva(vieja.n), ' aparece antes que ', cursiva(otra.n), ' en el registro fósil. '];
      if (v6 === 1) return terna({ objetivo: 'interpretar', texto: dato6.concat(['¿Qué ayudaría más a saber si la segunda desciende de la primera?']), explica: ['El parentesco se propone comparando rasgos heredados, ADN o proteínas de muchas especies.'], ficha: vieja.id, breve: true },
        'Comparar rasgos heredados de varias especies', [['Hallar la primera en capas más profundas', 'Eso haría a la primera más antigua, no más pariente.'], ['Medir cuál de las dos tenía más cerebro', 'Un solo rasgo no basta, y tener más cerebro no indica descendencia.']]);
      if (v6 === 2) return terna({ objetivo: 'interpretar', texto: dato6.concat(['¿Qué hallazgo cambiaría ese orden?']), explica: ['El orden depende de los fósiles conocidos: un solo hallazgo puede cambiarlo.'], ficha: vieja.id, breve: true },
        'Un fósil de la segunda, anterior a los de la primera', [['Un fósil de la primera, más completo que los demás', 'Informaría sobre su cuerpo, pero no cambiaría las fechas.'], ['Un fósil de la segunda, de la misma edad que los ya conocidos', 'Confirmaría su intervalo, sin cambiar el orden.']]);
      return { objetivo: 'interpretar', texto: ['Interpretación. ', cursiva(vieja.n), ' aparece antes que ', cursiva(otra.n), ' en el registro fósil. ¿Qué afirmación se sostiene con esa evidencia?'],
        opciones: barajar([{ nodo: 'Que sus fósiles conocidos son más antiguos', bien: true }].concat(malas.map(function (m) { return { nodo: m[0], bien: false, por: m[1] }; }))),
        explica: ['El orden de aparición en el registro no establece ascendencia: dos especies pueden ser ramas contemporáneas o parientes lejanas. Y ser más reciente no equivale a ser más «avanzada»: la evolución no tiene dirección ni meta.'], ficha: vieja.id, breve: true };
    },
    function () { // último registro no es fecha de extinción
      var cand = africanos.filter(function (t) { return t.hasta > 0.05 && t.desde !== t.hasta && !/sapiens/.test(t.n); }); // sin nuestra especie: no se ha extinguido
      if (!cand.length) return null;
      var t = cand[azar(cand.length)];
      var malas = barajar([
        ['Que se extinguió exactamente en esa fecha', 'El último fósil conocido marca el límite de lo documentado, no el momento de la extinción.'],
        ['Que se extinguió por competir con otra especie', 'La fecha no informa de la causa: atribuir una extinción a la competencia exige evidencia propia.'],
        ['Que su linaje terminó sin dejar descendencia', 'La fecha, por sí sola, no permite saber si dejó descendencia.']
      ]).slice(0, 2);
      var v7 = azar(3), dato7 = ['Interpretación. El recurso sitúa el último registro de ', cursiva(t.n), ' ' + hace(t.hasta) + '. '];
      if (v7 === 1) return terna({ objetivo: 'interpretar', texto: dato7.concat(['Si se hallara un fósil suyo más reciente, ¿qué habría que corregir?']), explica: ['El último registro es el límite de lo que se conoce hoy.'], ficha: t.id, breve: true },
        'Hasta cuándo se sabe que vivió', [['Desde cuándo se sabe que vivió', 'Esa depende de los fósiles más antiguos, no de los más recientes.'], ['Cómo se llama la especie', 'El nombre no depende de cuánto duró.']]);
      if (v7 === 2) return terna({ objetivo: 'interpretar', texto: dato7.concat(['¿Por qué pudo extinguirse después de esa fecha?']), explica: ['Muy pocos individuos llegan a fosilizar, y aún menos se encuentran.'], ficha: t.id, breve: true },
        'Porque los últimos individuos pudieron no dejar fósiles', [['Porque los métodos dan siempre fechas demasiado antiguas', 'Los métodos tienen un margen de error, pero no fallan siempre en el mismo sentido.'], ['Porque todas las especies tardan mucho en desaparecer', 'No hay una duración fija: cada extinción es distinta.']]);
      return { objetivo: 'interpretar', texto: ['Interpretación. El recurso sitúa el último registro de ', cursiva(t.n), ' ' + hace(t.hasta) + '. ¿Qué puede concluirse?'],
        opciones: barajar([{ nodo: 'Que no se conocen fósiles suyos más recientes', bien: true }].concat(malas.map(function (m) { return { nodo: m[0], bien: false, por: m[1] }; }))),
        explica: ['El último fósil conocido es un límite, no una fecha de extinción: la ausencia de registro no es registro de ausencia. Las causas de una extinción exigen evidencia adicional.'], ficha: t.id, breve: true };
    },
    function () { // qué significa «debatida»
      var cand = africanos.filter(function (t) { return t.debatido; });
      if (!cand.length) return null;
      var t = cand[azar(cand.length)];
      var malas = barajar([
        ['Que se ha demostrado que no existió', '«Debatida» no es «refutada»: la discusión sigue abierta.'],
        ['Que sus fósiles se consideran falsos', 'El debate trata de cómo interpretar los fósiles, no de su autenticidad.'],
        ['Que carece de interés científico', 'Al contrario: los especialistas la estudian y discuten su validez o su lugar en el árbol.']
      ]).slice(0, 2);
      var v8 = azar(3), dato8 = ['Interpretación. ', cursiva(t.n), ' figura en este recurso como especie debatida. '];
      if (v8 === 1 && !/^(rhodesiensis|bodoensis|heidelbergensis|ergaster|idaltu)$/.test(t.id)) return terna({ objetivo: 'interpretar', texto: dato8.concat(['¿Qué ayudaría más a resolver el debate?']), explica: ['Los debates avanzan con pruebas nuevas que otros equipos puedan examinar.'], ficha: t.id, breve: true },
        'Nuevos fósiles o análisis que se puedan comparar', [['Una votación entre los principales especialistas', 'Un acuerdo por votación no aporta pruebas.'], ['Usar el nombre que se haya propuesto primero', 'La prioridad decide cómo se llama una especie, no si es distinta de otra.']]);
      if (v8 === 2) return terna({ objetivo: 'interpretar', texto: dato8.concat(['¿Cómo conviene citarla en un trabajo?']), explica: ['Indicar que se discute informa mejor que callarlo.'], ficha: t.id, breve: true },
        'Con su nombre, indicando que se discute', [['Con su nombre, sin más aclaraciones', 'Quien lea el trabajo creería que hay acuerdo.'], ['Sin nombrarla, hasta que haya acuerdo', 'Ocultar el debate priva al lector de una parte de la información.']]);
      return { objetivo: 'interpretar', texto: ['Interpretación. ', cursiva(t.n), ' figura en este recurso como especie debatida. ¿Qué significa?'],
        opciones: barajar([{ nodo: 'Que su validez o su lugar se discuten', bien: true }].concat(malas.map(function (m) { return { nodo: m[0], bien: false, por: m[1] }; }))),
        explica: [t.nota ? t.nota + ' ' : '', '«Debatida» no equivale a «falsa»: indica que la evidencia admite más de una interpretación.'], ficha: t.id };
    }
  ];
  /* 31-12-2026 · Preguntas de las sesiones 2, 4, 5 y 6, que el Repaso no recogía. Cada una se apoya en lo que dice el propio
     recurso (Métodos, Clima y los textos de las sesiones 5 y 6). [objetivo, enunciado, correcta, [[incorrecta, por qué]…]] */
  var BANCO = {
    2: [
      ['saber', 'Un fósil aparece entre dos capas volcánicas: la de abajo tiene 2,1 millones de años y la de arriba, 1,9. ¿Qué edad tiene?', 'Entre 2,1 y 1,9 millones de años', [['Exactamente 2 millones de años', 'La media no es una medida: solo se sabe que está entre las dos capas.'], ['La de la capa de arriba, 1,9 millones', 'Esa capa se formó después: el fósil es más antiguo que ella.']]],
      ['saber', '¿Cuál de estas frases sobre Homo naledi es un dato?', 'Sus restos aparecieron en la cámara de Dinaledi', [['Enterraba a sus muertos de forma deliberada', 'Es una interpretación, y muy discutida.'], ['Vivía en grupos familiares muy unidos', 'Es una suposición: los huesos no lo muestran.']]],
      ['saber', '¿Por qué no se ha recuperado ADN de homininos africanos de hace dos millones de años?', 'Porque se degrada con el tiempo y el calor', [['Porque eran demasiado distintos de nosotros', 'Todos los seres vivos tienen ADN; el problema es que no se conserva.'], ['Porque nadie ha analizado aún sus fósiles', 'Sí se han estudiado: en dientes de Paranthropus robustus se han recuperado proteínas, pero no ADN.']]],
      ['interpretar', 'Unos huesos de animal tienen marcas de corte, pero no hay fósiles de homininos cerca. ¿Qué puede afirmarse?', 'Que alguien usó un filo sobre esos huesos', [['Que quien los cortó había cazado al animal', 'También pudo aprovechar un animal ya muerto.'], ['Que los cortó Homo habilis con sus herramientas', 'Sin fósiles asociados no se sabe qué especie lo hizo.']]]
    ],
    4: [
      ['interpretar', 'El clima se vuelve más cambiante y, a la vez, aparecen especies nuevas. ¿Qué apoyaría mejor una relación de causa?', 'Que ocurra igual en otros lugares y épocas', [['Que las dos fechas se conozcan con más detalle', 'Una coincidencia más exacta sigue siendo una coincidencia.'], ['Que se hallen más fósiles de una sola especie', 'Eso informa de esa especie, no de la relación con el clima.']]],
      ['interpretar', 'En las selvas de África central se conocen muy pocos fósiles de homininos. ¿Cuál es la explicación más prudente?', 'Que allí se conservan peor y se han buscado menos', [['Que los homininos nunca llegaron a vivir en esas selvas', 'La falta de fósiles no prueba que no vivieran.'], ['Que esas selvas son muy recientes', 'La edad de la selva no explicaría por sí sola la falta de fósiles.']]],
      ['saber', '¿De dónde se obtiene información sobre el clima antiguo de África oriental?', 'De sedimentos de lagos y del fondo del mar', [['De los registros de temperatura del último siglo', 'Solo abarcan unas décadas, no millones de años.'], ['De la forma de los cráneos de cada época', 'La forma del cráneo no permite medir el clima.']]]
    ],
    5: [
      ['situar', '¿Qué comparten el bajo valle del Awash y el del Omo?', 'Están en Etiopía y se inscribieron en 1980', [['Están en Kenia y se inscribieron en 1997', 'Esos datos son los de los parques del lago Turkana.'], ['Están en Tanzania y se inscribieron en 1979', 'Esos datos son los del Ngorongoro.']]],
      ['situar', '¿En qué sitio del Patrimonio Mundial están las huellas de Laetoli?', 'En el Ngorongoro (Tanzania)', [['En el valle del Awash (Etiopía)', 'Allí apareció «Lucy», en 1974.'], ['En el lago Turkana (Kenia)', 'Allí están los depósitos de Koobi Fora.']]],
      ['interpretar', 'El cráneo de Kabwe se halló en 1921 en la actual Zambia. ¿Cuál era su situación en 2026?', 'Estaba en Londres y Zambia lo reclamaba', [['Estaba en Zambia y lo prestaba a Londres', 'Salió de allí en la época colonial y no ha vuelto.'], ['Estaba en Londres sin que nadie lo reclamara', 'Zambia lo reclama desde los años setenta.']], '../atlas/recorrido/preguntas.html#de-quien-son-los-huesos-que-estudiamos', 'Preguntas y dudas']
    ],
    6: [
      ['interpretar', '¿Por qué muchos colegas rechazaron la propuesta de Dart sobre el niño de Taung?', 'Porque buscaban ese origen fuera de África', [['Porque se demostró que el cráneo era falso', 'La falsificación fue la de Piltdown.'], ['Porque tardó décadas en darla a conocer', 'La publicó en 1925, poco después de recibir el fósil.']]],
      ['interpretar', '¿Qué enseña el engaño de Piltdown sobre la ciencia?', 'Que lo que se espera influye en lo que se acepta', [['Que los fósiles africanos no eran de fiar', 'Al contrario: el falso era el inglés.'], ['Que los errores no llegan a corregirse', 'Se descubrió en 1953, gracias a nuevos análisis.']]],
      ['interpretar', 'Una ilustración muestra una fila de figuras cada vez más erguidas. ¿Qué idea equivocada transmite?', 'Que cada especie se convierte en la siguiente', [['Que los homininos andaban sobre dos piernas', 'Esa idea es correcta.'], ['Que unas especies son anteriores a otras', 'También es cierto: lo engañoso es la fila única.']]],
      ['situar', '¿Quién halló el esqueleto del niño de Turkana?', 'El keniano Kamoya Kimeu, en 1984', [['El etíope Zeresenay Alemseged, en 2000', 'Su equipo halló a Selam, en Dikika (Etiopía).'], ['El anatomista Raymond Dart, en 1925', 'Dart publicó ese año el cráneo de Taung, en Sudáfrica.']]]
    ]
  };
  function deSesion(n) {
    var x = BANCO[n][azar(BANCO[n].length)];
    return terna({ objetivo: x[0], texto: [x[1]], explica: [x[4] ? 'Lo trata «' + x[5] + '».' : 'Lo trata la sesión ' + n + '.'], breve: false, sesion: n, enlace: x[4] ? alRecorrido(x[4], n) : null }, x[2], x[3]);
  }
  var repaso = { total: 0, respondidas: 0, aciertos: 0, falladas: [] };
  function marcadorRepaso() {
    document.getElementById('repaso-marcador').textContent = repaso.respondidas === repaso.total && repaso.total
      ? 'Ha acertado ' + repaso.aciertos + ' de ' + repaso.total + '. Puede pedir preguntas nuevas.'
      : 'Respondidas: ' + repaso.respondidas + ' de ' + repaso.total + '. Aciertos: ' + repaso.aciertos + '.';
  }
  // Al responder la última pregunta: tarjeta de resultado (punto focal) con las fichas falladas y «Nuevas preguntas».
  function resultadoRepaso() {
    var caja = document.getElementById('repaso-resultado'), boton = document.getElementById('repaso-nuevo');
    caja.textContent = '';
    caja.appendChild(el('h2', { texto: 'Ha acertado ' + repaso.aciertos + ' de ' + repaso.total }));
    var vistas = {}, falladas = repaso.falladas.filter(function (id) { if (vistas[id]) return false; vistas[id] = true; return true; });
    if (falladas.length) {
      caja.appendChild(el('p', { texto: 'Para repasar:' }));
      var ul = el('ul');
      falladas.forEach(function (id) { var ses = /^sesion-(\d)$/.exec(id); if (ses) { ul.appendChild(el('li', null, [el('a', { href: '#inicio/' + ses[1], texto: 'Sesión ' + ses[1] })])); return; } var t = taxones.filter(function (x) { return x.id === id; })[0]; if (t) ul.appendChild(el('li', null, [el('a', { href: '#especies/' + id }, [el('i', { texto: t.n })])])); });
      caja.appendChild(ul);
    } else caja.appendChild(el('p', { texto: 'Todas las respuestas son correctas.' }));
    boton.classList.add('boton-primario');
    caja.appendChild(boton);
    caja.hidden = false;
    caja.focus();
  }
  function pintarRepaso() {
    var cont = document.getElementById('lista-repaso');
    cont.textContent = '';
    var caja = document.getElementById('repaso-resultado'), boton = document.getElementById('repaso-nuevo');
    caja.hidden = true; caja.textContent = '';
    boton.classList.remove('boton-primario'); document.getElementById('repaso-acciones').appendChild(boton);
    var preguntas = [];
    // Tres de datos, tres de interpretación y una por cada sesión que no trata de especies y fechas (2, 4, 5 y 6).
    var elegidos = barajar([0, 1, 2, 3]).slice(0, 3).concat(barajar([4, 5, 6, 7]).slice(0, 3)).map(function (g) { return GENERADORES[g]; });
    [2, 4, 5, 6].forEach(function (n) { elegidos.push(function () { return deSesion(n); }); });
    barajar(elegidos).forEach(function (f) { var q = f(); if (q) preguntas.push(q); });
    ponerRecuento('repaso', palabra(preguntas.length, true));
    repaso = { total: preguntas.length, respondidas: 0, aciertos: 0, falladas: [] };
    preguntas.forEach(function (q, i) {
      var nombre = 'repaso-' + i;
      var campo = el('fieldset', { clase: 'tarjeta pregunta-repaso' }, [el('legend', { texto: 'Pregunta ' + (i + 1) + ' de ' + preguntas.length + (q.objetivo ? ' · ' + OBJETIVOS[q.objetivo] : '') })]);
      campo.appendChild(el('p', { clase: 'enunciado' }, q.texto));
      q.opciones.forEach(function (o, j) {
        var id = nombre + '-' + j;
        campo.appendChild(el('label', { clase: 'opcion', for: id }, [el('input', { type: 'radio', name: nombre, id: id, value: String(j) }), ' ', o.nodo]));
      });
      var boton = el('button', { type: 'button', texto: 'Comprobar' });
      var salida = el('div', { clase: 'respuesta', role: 'status' });
      boton.addEventListener('click', function () {
        var marcada = campo.querySelector('input:checked');
        if (!marcada) { salida.className = 'respuesta error'; salida.textContent = 'Elija una respuesta.'; return; }
        var elegida = q.opciones[Number(marcada.value)], correcta = q.opciones.filter(function (o) { return o.bien; })[0];
        campo.querySelectorAll('input').forEach(function (n) { n.disabled = true; });
        boton.disabled = true;
        repaso.respondidas++; if (elegida.bien) repaso.aciertos++; else repaso.falladas.push(q.sesion ? 'sesion-' + q.sesion : q.ficha);
        salida.textContent = '';
        salida.className = 'respuesta ' + (elegida.bien ? 'bien' : 'mal');
        var veredicto = el('p', null, [el('strong', { clase: 'veredicto-repaso', texto: elegida.bien ? '✓ Correcto. ' : '✗ No es correcto. ' })]);
        if (!elegida.bien) { veredicto.appendChild(document.createTextNode('La respuesta es: ')); veredicto.appendChild(typeof correcta.nodo === 'string' ? document.createTextNode(correcta.nodo) : correcta.nodo.cloneNode(true)); veredicto.appendChild(document.createTextNode('.')); }
        salida.appendChild(veredicto);
        if (elegida.por) salida.appendChild(el('p', null, [el('strong', { texto: 'Sobre su respuesta: ' }), elegida.por]));
        salida.appendChild(el('p', null, (elegida.por && q.breve ? [] : q.explica.concat([' '])).concat([ el('a', q.enlace ? { href: q.enlace, target: '_blank', rel: 'noopener', texto: 'Leer más (se abre en otra pestaña)' } : { href: q.sesion ? '#inicio/' + q.sesion : '#especies/' + q.ficha, texto: q.sesion ? 'Volver a la sesión ' + q.sesion : 'Ver la ficha' }), '.'])));
        marcadorRepaso();
        if (repaso.respondidas === repaso.total) resultadoRepaso();
      });
      campo.appendChild(boton); campo.appendChild(salida);
      cont.appendChild(campo);
    });
    marcadorRepaso();
  }

  /* ---------- Arranque ---------- */
  aplicarAjustes();
  avisoSinAlmacen();
  pintarSesiones();
  ['tiempo-africa', 'tiempo-mioceno'].forEach(function (id) { document.getElementById(id).addEventListener('change', pintarTiempo); });
  pintarTiempo();
  pintarDia();
  pintarMapa();
  document.getElementById('buscar-especie').addEventListener('input', pintarEspecies);
  document.getElementById('especies-africa').addEventListener('change', pintarEspecies);
  pintarEspecies();
  rellenarSelect(document.getElementById('comparar-a'), porNombre('Paranthropus boisei'));
  rellenarSelect(document.getElementById('comparar-b'), porNombre('Homo erectus'));
  ['comparar-a', 'comparar-b'].forEach(function (id) { document.getElementById(id).addEventListener('change', pintarComparar); });
  pintarComparar();
  pintarMetodos();
  if (window.PBHerramientas) window.PBHerramientas.pintar(document.getElementById('herramientas-huellas'), '../'); // 22-12-2026
  pintarClima();
  document.getElementById('buscar-termino').addEventListener('input', pintarGlosario);
  pintarGlosario();
  document.getElementById('boton-imprimir').addEventListener('click', function () { abrirAjustes(false, false); window.print(); });
  document.getElementById('nota-datos').textContent = (A.meta && A.meta.notaDatos) || '';
  pintarRepaso();
  document.getElementById('repaso-nuevo').addEventListener('click', function () { pintarRepaso(); var t = document.getElementById('t-repaso'); t.setAttribute('tabindex', '-1'); t.focus(); t.scrollIntoView({ block: 'start' }); });
  document.querySelector('.pestanas-pista').addEventListener('scroll', avisoPestanas, { passive: true });
  window.addEventListener('resize', avisoPestanas);
  var inicio = leerHash();
  mostrar(inicio.seccion, false);
  // Primero se muestra el contenido (oculto hasta aquí para evitar saltos de carga): un elemento oculto no recibe el foco.
  document.documentElement.classList.add('dea-listo');
  irADetalle(inicio);
})();
