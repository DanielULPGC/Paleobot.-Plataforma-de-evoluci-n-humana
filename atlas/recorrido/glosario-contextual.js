/* ══════════════════════════════════════════════════════════════════════
   Atlas de paleoantropología · Glosario contextual del recorrido
   (glosario-contextual.js)

   16-12-2026 · Petición de la titular: hacer el aplicativo más didáctico. Marca la
   primera aparición de los términos técnicos de cada bloque y muestra su
   definición al pulsar (o al llevar el foco con el teclado). No redacta
   definiciones nuevas: las toma del glosario del Atlas, el mismo que usa la
   entrada DEA (dea/glosario.js, generado por scripts/generar_glosario_dea.cjs).
   Si un término no está en ese glosario, no se marca.

   Accesibilidad: cada término es un botón con aria-expanded; la definición se
   abre debajo, en el propio texto, y se cierra con Escape o con otro clic.
   Tratamiento de usted. Licencia CC BY-NC 4.0 · FCEDU · ULPGC.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var pagina = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  // [expresión que se busca en el texto, entrada del glosario del Atlas, lema visible si difiere del de origen]
  var TERMINOS = {
    'metodos.html': {
      zona: '#metodos, .cabecera, .aviso',
      lista: [
        [/homininos?/, 'hominino'],
        [/\bMa\b/, 'Ma (millones de años)'],
        [/\bka\b/, 'ka (miles de años)'],
        [/potasio-argón \(K-Ar\)/, 'K-Ar'],
        [/argón-argón \(40Ar\/39Ar\)/, 'Ar-Ar'],
        [/resonancia de espín electrónico \(ESR\)/, 'ESR'],
        [/equifinalidad/, 'equifinalidad tafonomica', 'equifinalidad tafonómica'],
        [/flujo génico/, 'flujo génico'],
        [/ADN antiguo/, 'ADN antiguo'],
        [/tobas/, 'tobas volcánicas'],
        [/edad máxima/, 'edad máxima'],
        [/edad mínima/, 'edad mínima'],
        [/bioturbación/, 'bioturbación']
      ]
    },
    'clima.html': {
      zona: '#ideas, .cabecera, .aviso',
      lista: [
        [/homininos?/, 'hominino'],
        [/\bMa\b/, 'Ma (millones de años)'],
        [/\bka\b/, 'ka (miles de años)'],
        [/sabana/, 'sabana'],
        [/sedimentos lacustres/, 'sedimento lacustre'],
        [/isótopos del carbono/, 'isótopos estables'],
        [/plantas C3/, 'C3'],
        [/plantas C4/, 'C4']
      ]
    },
    'territorio.html': {
      zona: '.cabecera, .aviso, .pb-figuras-suelta',
      lista: [
        [/homininos?/, 'hominino'],
        [/\bMa\b/, 'Ma (millones de años)'],
        [/\bka\b/, 'ka (miles de años)'],
        [/dispersiones/, 'dispersal', 'dispersión'],
        [/tobas/, 'tobas volcánicas'],
        [/brechas/, 'brecha osifera', 'brecha osífera'],
        [/tax[oó]n(?:es)?/, 'taxon', 'taxón']
      ]
    },
    'parentesco.html': {
      zona: '.cabecera, .aviso, #relaciones, .pb-figuras-suelta',
      lista: [
        [/homininos?/, 'hominino'],
        [/\bMa\b/, 'Ma (millones de años)'],
        [/\bka\b/, 'ka (miles de años)'],
        [/monofilia/, 'monofilia'],
        [/cladograma/, 'cladograma'],
        [/rasgo derivado(?= que solo)/, 'sinapomorfia', 'sinapomorfía'],
        [/bipedismo/, 'bipedismo'],
        [/foramen magnum/, 'foramen magnum'],
        [/arco(?=, empuja)/, 'arco longitudinal'],
        [/tax[oó]n(?:es)?/, 'taxon', 'taxón']
      ]
    },
    'cronologia.html': {
      zona: '.criterio, .pb-figuras-suelta, #tabla > p',
      lista: [
        [/homininos?/, 'hominino'],
        [/registro fósil/, 'registro fósil'],
        [/tax[oó]n(?:es)?/, 'taxon', 'taxón']
      ]
    }
  };

  var conf = TERMINOS[pagina];
  if (!conf) return;

  var cuenta = 0;

  function definicion(clave) {
    var G = window.DEA_GLOSARIO || [];
    for (var i = 0; i < G.length; i++) if (G[i][0] === clave) return G[i];
    return null;
  }

  function cerrarTodos(salvo) {
    var abiertos = document.querySelectorAll('.pb-termino[aria-expanded="true"]');
    for (var i = 0; i < abiertos.length; i++) if (abiertos[i] !== salvo) alternar(abiertos[i], false);
  }

  function alternar(boton, abrir) {
    var caja = document.getElementById(boton.getAttribute('aria-controls'));
    if (!caja) return;
    boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    caja.hidden = !abrir;
  }

  function marcar(raiz, expr, entrada, rotulo) {
    var paseo = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || p.closest('h1, h2, h3, a, button, .pb-def, .fuentes, svg, .pb-guia, dt, .pb-figura-titulo')) return NodeFilter.FILTER_REJECT;
        return expr.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var nodo = paseo.nextNode();
    if (!nodo) return false;
    var m = expr.exec(nodo.nodeValue);
    var antes = nodo.nodeValue.slice(0, m.index), despues = nodo.nodeValue.slice(m.index + m[0].length);
    var id = 'pb-def-' + (++cuenta);
    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'pb-termino';
    boton.textContent = m[0];
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', id);
    boton.title = 'Ver la definición';
    var caja = document.createElement('span');
    caja.className = 'pb-def';
    caja.id = id;
    caja.hidden = true;
    caja.setAttribute('role', 'note');
    caja.innerHTML = '<strong></strong> <span></span><span class="pb-def-fuente">Glosario del Atlas</span>';
    var lema = rotulo || entrada[0];
    caja.querySelector('strong').textContent = lema.charAt(0).toUpperCase() + lema.slice(1) + '.';
    caja.querySelector('span').textContent = entrada[1];
    boton.addEventListener('click', function () {
      var abrir = boton.getAttribute('aria-expanded') !== 'true';
      cerrarTodos(boton);
      alternar(boton, abrir);
    });
    var frag = document.createDocumentFragment();
    if (antes) frag.appendChild(document.createTextNode(antes));
    frag.appendChild(boton);
    frag.appendChild(caja);
    if (despues) frag.appendChild(document.createTextNode(despues));
    nodo.parentNode.replaceChild(frag, nodo);
    return true;
  }

  function montar() {
    if (!window.DEA_GLOSARIO) return;
    var zonas = document.querySelectorAll(conf.zona);
    conf.lista.forEach(function (par) {
      var entrada = definicion(par[1]);
      if (!entrada || document.querySelector('.pb-termino[data-clave="' + par[1] + '"]')) return;
      for (var i = 0; i < zonas.length; i++) {
        if (marcar(zonas[i], par[0], entrada, par[2])) {
          document.getElementById('pb-def-' + cuenta).previousSibling.setAttribute('data-clave', par[1]);
          break;
        }
      }
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    var abierto = document.querySelector('.pb-termino[aria-expanded="true"]');
    if (abierto) { alternar(abierto, false); abierto.focus(); }
  });
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest || !ev.target.closest('.pb-termino, .pb-def')) cerrarTodos(null);
  });

  // Las figuras y los bloques se pintan con script: se marca cuando ya están.
  var hecho = false;
  function una() { if (!hecho) { hecho = true; montar(); } }
  document.addEventListener('pb:figuras', una);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(una, 0); });
  else setTimeout(una, 0);
})();
