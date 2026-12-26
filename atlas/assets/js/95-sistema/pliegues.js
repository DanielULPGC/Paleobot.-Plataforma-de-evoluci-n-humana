/* 95-sistema/pliegues.js · «Aula», «África», «Yacimientos» y «Recursos» plegados (26-12-2026, decisión de la titular)
   Ocupaban entre 23 y 44 pantallas en el teléfono. No se elimina ni se reescribe contenido: 002 lo sigue
   pintando y esta capa, tras cada pintado, lo reubica en <details> nativos.
     · Aula: cada apartado (.teaching-section-title y lo que le sigue) pasa a un desplegable, agrupado por uso. Los
       paneles internos (diagnóstico, control de calidad, analítica) van al final, en «Revisión del recurso».
     · África: se pliegan la actividad y las fuentes de cada región, los bloques didácticos y la lista general de
       fuentes, que pasa al final (antes separaba el mapa de lo didáctico).
     · Yacimientos: cada ficha muestra nombre, lugar, fechas y número de taxones; el resto se abre al pulsarla. Si una
       búsqueda deja una sola ficha, se abre.
     · Recursos: un desplegable por tipo; primero lo propio y la hemeroteca externa al final. Al buscar, se abren.
   El estado abierto se conserva entre pintados. Al imprimir se abre todo. Un apartado sin grupo asignado queda en
   «Otros materiales»: nada desaparece si 002 cambia. Revertir: quitar este archivo y pliegues.css de index.html. */
(function () {
  'use strict';
  if (window.PBPliegues) return;
  var GRUPOS = [
    { t: 'Preparar la sesión', a: ['Secuencia didáctica breve', 'Materiales por nivel', 'Plantillas descargables', 'Andamiajes y adaptaciones'] },
    { t: 'Actividades y debate', a: ['Banco de actividades evaluables', 'Semáforo de ideas previas', 'Rutina AERC de argumentación científica', 'Comparador de hipótesis científicas'] },
    { t: 'Evaluar', a: ['Rúbrica competencial', 'Coevaluación rápida entre pares', 'Tickets de salida metacognitivos', 'Historial del quiz adaptativo'] },
    { t: 'Investigar y comprobar', a: ['Itinerarios de investigación', 'Protocolo de verificación científica', 'Matriz de riesgo de afirmaciones', 'Banco de datos visible'] },
    { t: 'Revisión del recurso', n: 'Herramientas internas para mantener PaleoBot. No hacen falta para estudiar.', a: ['Verificación global', 'Auditoría didáctica por partes', 'Analítica local del alumnado'] }
  ];
  var abiertos = {};

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function limpio(t) { return String(t || '').replace(/[^\p{L}\p{N}\s.,:;()¿?-]/gu, '').replace(/\s+/g, ' ').trim(); }
  function pliegue(clave, cabecera) {
    var d = el('details', 'pb-pliegue');
    d.dataset.clave = clave;
    var s = el('summary');
    s.appendChild(cabecera);
    d.appendChild(s);
    if (abiertos[clave]) d.open = true;
    d.addEventListener('toggle', function () { if (d.isConnected && !imprimiendo) abiertos[clave] = d.open; });
    return d;
  }

  function aula() {
    var c = document.getElementById('teachingCenterContent');
    if (!c || c.querySelector(':scope > .pb-aula-grupo')) return;
    var titulos = [].slice.call(c.querySelectorAll(':scope > .teaching-section-title'));
    if (!titulos.length) return;
    var cifras = c.querySelector(':scope > .teaching-grid');
    var informe = document.getElementById('teachingAuditReport');
    var secciones = {};
    titulos.forEach(function (t) {
      var h = t.querySelector('h3');
      var nombre = limpio(h ? h.textContent : t.textContent);
      if (h && h.textContent !== nombre) h.textContent = nombre;
      var sig = [], n = t.nextElementSibling;
      while (n && !n.classList.contains('teaching-section-title')) { sig.push(n); n = n.nextElementSibling; }
      var d = pliegue('aula:' + nombre, t);
      var cuerpo = el('div', 'pb-pliegue-cuerpo');
      sig.forEach(function (x) { cuerpo.appendChild(x); });
      d.appendChild(cuerpo);
      secciones[nombre] = d;
    });
    if (cifras && secciones['Banco de datos visible']) secciones['Banco de datos visible'].lastChild.prepend(cifras);
    if (informe) {
      var cab = el('div', 'teaching-section-title');
      cab.appendChild(el('h3', '', 'Diagnóstico técnico'));
      cab.appendChild(el('span', '', 'Comprobación automática en este navegador'));
      var di = pliegue('aula:Diagnóstico técnico', cab);
      var cu = el('div', 'pb-pliegue-cuerpo');
      var boton = c.querySelector('.teaching-actions [data-action="runSelfAudit"]');
      if (boton) cu.appendChild(boton);
      cu.appendChild(informe);
      di.appendChild(cu);
      secciones['Diagnóstico técnico'] = di;
    }
    var puestos = {};
    function grupo(titulo, nota, claves) {
      var ds = claves.filter(function (k) { return secciones[k] && !puestos[k]; });
      if (!ds.length) return null;
      var g = el('section', 'pb-aula-grupo');
      g.setAttribute('aria-label', titulo);
      g.appendChild(el('h3', 'pb-aula-grupo-titulo', titulo));
      if (nota) g.appendChild(el('p', 'pb-aula-grupo-nota', nota));
      ds.forEach(function (k) { puestos[k] = true; g.appendChild(secciones[k]); });
      return g;
    }
    var hechos = GRUPOS.map(function (x, i) {
      return grupo(x.t, x.n, i === GRUPOS.length - 1 ? x.a.concat('Diagnóstico técnico') : x.a);
    });
    var otros = grupo('Otros materiales', '', Object.keys(secciones));
    if (otros) hechos.splice(hechos.length - 1, 0, otros);
    hechos.forEach(function (g) { if (g) c.appendChild(g); });
  }

  function africa() {
    var dash = document.getElementById('africaDashboard');
    if (!dash) return;
    function envolver(nodo, clave, titulo, detalle) {
      if (!nodo || nodo.closest('details.pb-pliegue')) return null;
      var cab = el('span', 'pb-pliegue-rotulo');
      cab.appendChild(el('strong', '', titulo));
      if (detalle) cab.appendChild(el('span', '', detalle));
      var d = pliegue('africa:' + clave, cab);
      nodo.parentNode.insertBefore(d, nodo);
      var cu = el('div', 'pb-pliegue-cuerpo');
      cu.appendChild(nodo);
      d.appendChild(cu);
      return d;
    }
    function n(x, s) { return x ? x.querySelectorAll(s).length : 0; }
    var panel = dash.querySelector('.africa-panel-card');
    var act = panel && panel.querySelector('.africa-didactic-box');
    var da = envolver(act, 'actividad', 'Actividad sobre esta región', 'Pregunta, producto y advertencia');
    if (da) da.classList.add('full');
    var fr = panel && panel.querySelector(':scope > .africa-sources');
    envolver(fr, 'fuentes-region', 'Fuentes de esta región', n(fr, '.africa-source-card') + ' con DOI');
    [['.africa-learning-card', 'rutas', 'Rutas de lectura'], ['.africa-evidence-guide', 'evidencia', 'Cómo leer la evidencia'],
     ['.africa-classroom-card', 'secuencias', 'Secuencias para la clase'], ['.africa-rubric-card', 'rubrica', 'Rúbrica de evaluación'],
     ['.africa-question-bank', 'preguntas', 'Preguntas para clase y examen']].forEach(function (x) {
      envolver(dash.querySelector(':scope > ' + x[0]), x[1], x[2]);
    });
    var todas = dash.querySelector('.africa-layout > section.africa-source-card');
    if (todas) {
      var d = envolver(todas, 'fuentes', 'Fuentes primarias para África', n(todas, '.africa-sources > .africa-source-card') + ' con DOI');
      if (d) dash.appendChild(d);
    }
  }

  function yacimientos() {
    var rejilla = document.getElementById('siteGrid');
    if (!rejilla) return;
    var fichas = rejilla.querySelectorAll(':scope > .site-card');
    if (!fichas.length || fichas[0].querySelector(':scope > details.pb-pliegue')) return;
    [].forEach.call(fichas, function (f) {
      var cab = f.querySelector(':scope > .site-card-top');
      if (!cab) return;
      var resto = [].slice.call(f.children).filter(function (x) { return x !== cab; });
      var d = pliegue('yacimiento:' + limpio(cab.querySelector('h3') && cab.querySelector('h3').textContent), cab);
      var cu = el('div', 'pb-pliegue-cuerpo');
      resto.forEach(function (x) { cu.appendChild(x); });
      d.appendChild(cu);
      if (fichas.length === 1) d.open = true;
      f.appendChild(d);
    });
  }

  function recursos() {
    var c = document.getElementById('resourceBankContent');
    if (!c) return;
    var busca = document.getElementById('searchInput');
    var buscando = !!(busca && busca.value.trim());
    [].slice.call(c.querySelectorAll(':scope > section')).forEach(function (s) {
      var h = s.querySelector('h3'), cuenta = s.querySelector(':scope > .resources-section-head > span');
      var titulo = limpio(h ? h.textContent : 'Recursos'), detalle = cuenta ? cuenta.textContent : '', clase = '';
      if (s.classList.contains('pbnm-bank')) {
        clase = 'pb-recursos-hemeroteca'; titulo = 'Hemeroteca externa';
        detalle = 'Lecturas del blog Nutcracker Man';
      } else if (s.classList.contains('resource-links-panel')) {
        clase = 'pb-recursos-enlaces'; detalle = 'Museos, colecciones 3D e instituciones';
      }
      var cab = el('span', 'pb-pliegue-rotulo');
      cab.appendChild(el('strong', '', titulo));
      if (detalle) cab.appendChild(el('span', '', detalle));
      var d = pliegue('recursos:' + titulo, cab);
      if (clase) d.classList.add(clase);
      var cu = el('div', 'pb-pliegue-cuerpo');
      cu.appendChild(s);
      d.appendChild(cu);
      if (buscando && !clase) d.open = true;
      c.appendChild(d);
    });
    ['pb-recursos-enlaces', 'pb-recursos-hemeroteca'].forEach(function (k) {
      var d = c.querySelector(':scope > .' + k), ultimo = c.lastElementChild;
      if (d && d !== ultimo && !(k === 'pb-recursos-enlaces' && ultimo.classList.contains('pb-recursos-hemeroteca') && d.nextElementSibling === ultimo)) c.appendChild(d);
    });
  }

  function abrirHasta(nodo) {
    for (var d = nodo && nodo.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
  }

  var imprimiendo = false, cerrados = [];
  window.addEventListener('beforeprint', function () {
    imprimiendo = true;
    cerrados = [].slice.call(document.querySelectorAll('.view-section.active details.pb-pliegue:not([open])'));
    cerrados.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    cerrados.forEach(function (d) { d.open = false; });
    setTimeout(function () { imprimiendo = false; }, 0);
  });

  function iniciar() {
    // El diagnóstico (002) busca su informe en Aula: antes de pintarlo se abre el desplegable que lo contiene.
    var original = window.runSelfAudit;
    if (typeof original === 'function') window.runSelfAudit = function () { abrirHasta(document.getElementById('teachingAuditReport')); abiertos['aula:Diagnóstico técnico'] = true; return original.apply(this, arguments); };
    [['teachingCenterContent', aula], ['africaDashboard', africa], ['siteGrid', yacimientos], ['resourceBankContent', recursos]].forEach(function (x) {
      var c = document.getElementById(x[0]);
      x[1]();
      if (c) new MutationObserver(x[1]).observe(c, { childList: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
  window.PBPliegues = { abrirHasta: abrirHasta };
})();
