/* ══════════════════════════════════════════════════════════════════════
   Atlas de paleoantropología · Figuras didácticas del recorrido (figuras.js)

   16-12-2026 · Petición de la titular: «Vamos a añadir más imágenes y hacer el
   aplicativo más didáctico, en su conjunto». Las vistas temáticas del recorrido
   solo tenían texto. Esta capa AÑADE esquemas propios (SVG dibujado en el propio
   archivo, sin imágenes de terceros ni licencias ajenas), sin retirar contenido.

   Cada figura lleva un pie «Cómo leer esta figura» con tres partes: qué muestra,
   qué no muestra y de qué fuente sale (las referencias de datos.js, con su DOI).
   Los esquemas son ilustrativos: cuando llevan cifras, o son hipotéticas y se
   declaran como tales, o se calculan de datos.js al abrir la página y se dice;
   no sustituyen a los datos de ningún yacimiento.

   Colores tomados de las variables de assets/paleobot-base.css, de modo que las
   figuras siguen el tema claro u oscuro. Accesibilidad: cada esquema es una
   imagen con nombre (role="img", <title> y <desc>) y su pie lo explica en texto.
   Tratamiento de usted. Licencia CC BY-NC 4.0 · FCEDU · ULPGC.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var pagina = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ── Esquemas ──────────────────────────────────────────────────────── */

  // Silueta esquemática de un hueso largo, centrada en el origen y horizontal; L = longitud, k = grosor relativo.
  function huesoLargo(x, y, L, giro, k, clase) {
    return '<path transform="translate(' + x + ' ' + y + ') rotate(' + (giro || 0) + ') scale(' + (L / 100) + ' ' + (k || 1) + ')" ' +
      'd="M-40 -6 Q0 -3 40 -6 C44 -14 56 -12 52 -4 C57 0 56 10 46 8 C44 10 42 8 40 6 Q0 3 -40 6 C-44 13 -57 11 -52 3 C-57 -3 -50 -14 -40 -6 Z" ' +
      'class="' + (clase || 'f-hueso') + '" vector-effect="non-scaling-stroke"/>';
  }


  // Figura: horquilla de edad entre dos tobas volcánicas (valores hipotéticos).
  function svgHorquilla(id) {
    return '' +
      '<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Columna estratigráfica con un fósil entre dos tobas volcánicas datadas</title>' +
      '<desc id="' + id + '-d">De abajo arriba: sedimentos anteriores; toba A, datada en 1,8 millones de años; el nivel con el fósil; toba B, datada en 1,5 millones de años; y sedimentos posteriores. Una llave indica que el fósil tiene entre 1,5 y 1,8 millones de años. Valores hipotéticos.</desc>' +
      '<defs><pattern id="' + id + '-toba" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" class="f-toba"/><circle cx="3" cy="3" r="1.4" class="f-punto"/><circle cx="8" cy="7" r="1.1" class="f-punto"/></pattern></defs>' +
      // Eje del tiempo
      '<line x1="34" y1="300" x2="34" y2="42" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      '<text x="20" y="171" class="f-rot f-suave" transform="rotate(-90 20 171)" text-anchor="middle">más reciente hacia arriba</text>' +
      // Capas
      '<rect x="56" y="30" width="200" height="50" class="f-sed2"/>' +
      '<rect x="56" y="80" width="200" height="28" fill="url(#' + id + '-toba)" class="f-borde"/>' +
      '<rect x="56" y="108" width="200" height="94" class="f-sed1"/>' +
      '<rect x="56" y="202" width="200" height="28" fill="url(#' + id + '-toba)" class="f-borde"/>' +
      '<rect x="56" y="230" width="200" height="70" class="f-sed3"/>' +
      '<rect x="56" y="30" width="200" height="270" class="f-contorno"/>' +
      // Fósil
      huesoLargo(156, 156, 80, -8, 1.3) +
      // Rótulos de capa
      '<text x="270" y="99" class="f-rot"><tspan class="f-neg">Toba B</tspan> · 1,5 Ma</text>' +
      '<text x="270" y="160" class="f-rot">Nivel del fósil</text>' +
      '<text x="270" y="221" class="f-rot"><tspan class="f-neg">Toba A</tspan> · 1,8 Ma</text>' +
      '<text x="270" y="60" class="f-rot f-suave">sedimentos posteriores</text>' +
      '<text x="270" y="270" class="f-rot f-suave">sedimentos anteriores</text>' +
      // Llave y conclusión
      '<path d="M396 94 q10 0 10 10 v42 q0 10 10 10 q-10 0 -10 10 v42 q0 10 -10 10" class="f-llave"/>' +
      '<text x="424" y="140" class="f-rot f-acento f-neg">entre</text>' +
      '<text x="424" y="160" class="f-rot f-acento f-neg">1,5 y 1,8 Ma</text>' +
      '<text x="424" y="180" class="f-peq f-suave">edad del fósil</text>' +
      '<text x="270" y="117" class="f-peq f-suave">edad mínima</text>' +
      '<text x="270" y="241" class="f-peq f-suave">edad máxima</text>' +
      '<text x="56" y="326" class="f-peq f-suave">Esquema ilustrativo · valores hipotéticos · Ma: millones de años</text>' +
      '</svg>';
  }

  // Figura: el reloj radiactivo (fracción del isótopo original tras cada periodo).
  function svgReloj(id) {
    var base = 262, alto = 190, ancho = 52, x0 = 84, paso = 82;
    var pct = ['100 %', '50 %', '25 %', '12,5 %', '6,25 %'];
    var barras = '';
    for (var n = 0; n <= 4; n++) {
      var f = Math.pow(0.5, n), x = x0 + n * paso, hp = alto * f;
      barras +=
        '<rect x="' + x + '" y="' + (base - alto) + '" width="' + ancho + '" height="' + (alto - hp) + '" class="f-hijo"/>' +
        '<rect x="' + x + '" y="' + (base - hp) + '" width="' + ancho + '" height="' + hp + '" class="f-padre"/>' +
        '<rect x="' + x + '" y="' + (base - alto) + '" width="' + ancho + '" height="' + alto + '" class="f-contorno"/>' +
        '<text x="' + (x + ancho / 2) + '" y="' + (base - alto - 7) + '" text-anchor="middle" class="f-peq f-neg f-acento">' + pct[n] + '</text>' +
        '<text x="' + (x + ancho / 2) + '" y="' + (base + 20) + '" text-anchor="middle" class="f-rot">' + n + '</text>';
    }
    return '' +
      '<svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Proporción del isótopo original tras sucesivos periodos de semidesintegración</title>' +
      '<desc id="' + id + '-d">Cinco barras. Tras cero periodos queda el 100 % del isótopo original; tras uno, el 50 %; tras dos, el 25 %; tras tres, el 12,5 %; tras cuatro, el 6,25 %. El isótopo original ocupa la parte inferior de cada barra; el resto corresponde al isótopo resultante, que se acumula.</desc>' +
      barras +
      '<line x1="70" y1="' + base + '" x2="500" y2="' + base + '" class="f-eje"/>' +
      '<text x="285" y="' + (base + 44) + '" text-anchor="middle" class="f-rot f-suave">periodos de semidesintegración transcurridos</text>' +
      '<rect x="60" y="14" width="14" height="14" class="f-padre"/><text x="80" y="26" class="f-peq">isótopo original que queda (%)</text>' +
      '<rect x="318" y="14" width="14" height="14" class="f-hijo f-borde"/><text x="338" y="26" class="f-peq">isótopo resultante</text>' +
      '</svg>';
  }

  // Figura: de la muerte al hallazgo (procesos tafonómicos).
  function svgTafonomia(id) {
    var pasos = [
      ['1', 'Muerte', 'el organismo muere'],
      ['2', 'Descomposición', 'se pierden los tejidos', 'blandos; los carroñeros', 'pueden dispersar huesos'],
      ['3', 'Transporte', 'el agua o la gravedad', 'desplazan los restos'],
      ['4', 'Enterramiento', 'el sedimento cubre', 'los restos'],
      ['5', 'Fosilización', 'los minerales alteran', 'o sustituyen el hueso'],
      ['6', 'Hallazgo', 'la erosión los expone;', 'se excavan y se registran']
    ];
    var cajas = '', w = 178, h = 104, gx = 26, gy = 40, x0 = 8, y0 = 12;
    pasos.forEach(function (p, i) {
      var fila = Math.floor(i / 3), col = fila === 0 ? i % 3 : 2 - (i % 3);
      var x = x0 + col * (w + gx), y = y0 + fila * (h + gy);
      cajas += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" class="f-caja"/>' +
        '<circle cx="' + (x + 18) + '" cy="' + (y + 20) + '" r="11" class="f-num"/>' +
        '<text x="' + (x + 18) + '" y="' + (y + 25) + '" text-anchor="middle" class="f-peq f-sobre f-neg">' + p[0] + '</text>' +
        '<text x="' + (x + 36) + '" y="' + (y + 25) + '" class="f-rot f-neg">' + p[1] + '</text>' +
        '<text x="' + (x + 12) + '" y="' + (y + 54) + '" class="f-peq f-suave">' + p[2] + '</text>' +
        (p[3] ? '<text x="' + (x + 12) + '" y="' + (y + 72) + '" class="f-peq f-suave">' + p[3] + '</text>' : '') +
        (p[4] ? '<text x="' + (x + 12) + '" y="' + (y + 90) + '" class="f-peq f-suave">' + p[4] + '</text>' : '');
    });
    var fl = ' class="f-eje" marker-end="url(#' + id + '-fl)"';
    var y1 = y0 + h / 2, y2 = y0 + h + gy + h / 2;
    var flechas =
      '<line x1="' + (x0 + w + 2) + '" y1="' + y1 + '" x2="' + (x0 + w + gx - 3) + '" y2="' + y1 + '"' + fl + '/>' +
      '<line x1="' + (x0 + 2 * w + gx + 2) + '" y1="' + y1 + '" x2="' + (x0 + 2 * w + 2 * gx - 3) + '" y2="' + y1 + '"' + fl + '/>' +
      '<line x1="' + (x0 + 2.5 * w + 2 * gx) + '" y1="' + (y0 + h + 2) + '" x2="' + (x0 + 2.5 * w + 2 * gx) + '" y2="' + (y0 + h + gy - 3) + '"' + fl + '/>' +
      '<line x1="' + (x0 + 2 * w + 2 * gx - 2) + '" y1="' + y2 + '" x2="' + (x0 + 2 * w + gx + 3) + '" y2="' + y2 + '"' + fl + '/>' +
      '<line x1="' + (x0 + w + gx - 2) + '" y1="' + y2 + '" x2="' + (x0 + w + 3) + '" y2="' + y2 + '"' + fl + '/>';
    return '' +
      '<svg viewBox="0 0 600 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Seis etapas entre la muerte de un organismo y el hallazgo de sus restos</title>' +
      '<desc id="' + id + '-d">Secuencia: 1, muerte; 2, descomposición y carroñeo; 3, transporte por agua o gravedad; 4, enterramiento bajo sedimento; 5, fosilización; 6, exposición por erosión, excavación y registro. En cada etapa puede perderse, moverse o alterarse información.</desc>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      cajas + flechas +
      '<text x="300" y="298" text-anchor="middle" class="f-peq f-acento f-neg">En cada etapa puede perderse, moverse o alterarse información</text>' +
      '</svg>';
  }

  // Figura: equifinalidad (dos procesos, marcas semejantes).
  function svgEquifinalidad(id) {
    function hueso(x, y) {
      return huesoLargo(x, y, 190, 0, 2.2) + '<g transform="translate(' + x + ' ' + y + ')">' +
        '<path d="M-28 -9 l10 18 M-18 -9 l10 18 M-8 -9 l10 18 M2 -9 l10 18" class="f-estria"/></g>';
    }
    return '' +
      '<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Dos procesos distintos que dejan estrías parecidas en un hueso</title>' +
      '<desc id="' + id + '-d">A la izquierda, un hueso con estrías atribuidas a cortes con una herramienta de piedra; a la derecha, un hueso con estrías parecidas producidas por pisoteo sobre sedimento. Entre ambos, un signo de interrogación: a simple vista no se distinguen y hace falta más contexto.</desc>' +
      '<text x="130" y="34" text-anchor="middle" class="f-rot f-neg">Corte con herramienta</text>' +
      '<text x="390" y="34" text-anchor="middle" class="f-rot f-neg">Pisoteo sobre sedimento</text>' +
      hueso(130, 100) + hueso(390, 100) +
      '<circle cx="260" cy="100" r="22" class="f-num"/><text x="260" y="108" text-anchor="middle" class="f-gran f-sobre f-neg">?</text>' +
      '<text x="260" y="168" text-anchor="middle" class="f-rot">Marcas semejantes, causas distintas</text>' +
      '<text x="260" y="194" text-anchor="middle" class="f-peq f-suave">Para decidir hacen falta más datos: la forma de cada marca,</text>' +
      '<text x="260" y="214" text-anchor="middle" class="f-peq f-suave">su posición en el hueso y el resto del conjunto.</text>' +
      '<text x="14" y="242" class="f-peq f-suave">Esquema ilustrativo</text>' +
      '</svg>';
  }

  // Figura: flujo génico entre neandertales y poblaciones no africanas de Homo sapiens.
  function svgFlujo(id) {
    return '' +
      '<svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Árbol simplificado con flujo génico de los neandertales hacia poblaciones no africanas</title>' +
      '<desc id="' + id + '-d">Un antepasado común se divide en el linaje neandertal y el de Homo sapiens. El linaje sapiens se divide después en poblaciones africanas y no africanas. Una flecha discontinua va del linaje neandertal a las poblaciones no africanas: el flujo génico que propuso el borrador del genoma neandertal. Sin escala temporal.</desc>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha-ac"/></marker></defs>' +
      '<path d="M14 150 H150 V60 H314" class="f-rama"/>' +
      '<path d="M150 150 V200 H250 V170 H314 M250 200 V236 H314" class="f-rama"/>' +
      '<text x="8" y="138" class="f-peq f-suave">antepasado común</text>' +
      '<text x="322" y="65" class="f-rot f-neg">Neandertales</text>' +
      '<text x="322" y="84" class="f-peq f-suave">linaje extinto</text>' +
      '<text x="322" y="175" class="f-rot">Poblaciones no africanas</text>' +
      '<text x="322" y="241" class="f-rot">Poblaciones africanas</text>' +
      '<text x="156" y="192" class="f-peq f-suave" font-style="italic">Homo sapiens</text>' +
      '<path d="M290 64 C 300 110, 296 140, 300 162" class="f-flujo" marker-end="url(#' + id + '-fl)"/>' +
      '<text x="186" y="118" class="f-rot f-acento f-neg">flujo génico</text>' +
      '<text x="14" y="272" class="f-peq f-suave">Esquema sin escala temporal ni proporciones</text>' +
      '</svg>';
  }

  // Figura: convergencia de métodos.
  function svgConvergencia(id) {
    function caja(x, y, t, p) {
      return '<rect x="' + x + '" y="' + y + '" width="164" height="64" rx="10" class="f-caja"/>' +
        '<text x="' + (x + 82) + '" y="' + (y + 27) + '" text-anchor="middle" class="f-rot f-neg">' + t + '</text>' +
        '<text x="' + (x + 82) + '" y="' + (y + 48) + '" text-anchor="middle" class="f-peq f-suave">' + p + '</text>';
    }
    var fl = ' class="f-eje" marker-end="url(#' + id + '-fl)"';
    return '' +
      '<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Tres métodos que convergen en una misma conclusión</title>' +
      '<desc id="' + id + '-d">Tres cajas: datación, que responde cuándo; tafonomía, que responde cómo llegaron los restos; ADN antiguo, que responde qué relaciones genéticas hubo entre poblaciones. Las tres flechas llegan a una conclusión más sólida, que sigue siendo revisable.</desc>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      caja(3, 10, 'Datación', '¿cuándo?') + caja(178, 10, 'Tafonomía', '¿cómo llegó ahí?') + caja(353, 10, 'ADN antiguo', '¿qué relación genética?') +
      '<line x1="85" y1="76" x2="205" y2="146"' + fl + '/><line x1="260" y1="76" x2="260" y2="144"' + fl + '/><line x1="435" y1="76" x2="315" y2="146"' + fl + '/>' +
      '<rect x="135" y="150" width="250" height="62" rx="12" class="f-meta"/>' +
      '<text x="260" y="177" text-anchor="middle" class="f-rot f-sobre f-neg">Conclusión más sólida</text>' +
      '<text x="260" y="198" text-anchor="middle" class="f-peq f-sobre">pero siempre revisable</text>' +
      '</svg>';
  }

  // ── Clima ──

  // Figura: tres maneras de explicar el cambio evolutivo por el ambiente.
  function svgTresHipotesis(id) {
    function panel(x, titulo, sub, d) {
      return '<rect x="' + x + '" y="40" width="160" height="150" rx="10" class="f-caja"/>' +
        '<text x="' + (x + 80) + '" y="24" text-anchor="middle" class="f-rot f-neg">' + titulo + '</text>' +
        '<line x1="' + (x + 14) + '" y1="170" x2="' + (x + 148) + '" y2="170" class="f-eje"/>' +
        '<path d="' + d + '" class="f-curva" transform="translate(' + x + ' 0)"/>' +
        '<text x="' + (x + 80) + '" y="212" text-anchor="middle" class="f-peq f-suave">' + sub + '</text>';
    }
    var osc = 'M14 110', amp;
    for (var i = 0; i <= 26; i++) {
      amp = 6 + i * 1.6;
      osc += ' L' + (14 + i * 5.2).toFixed(1) + ' ' + (110 + (i % 2 ? amp : -amp)).toFixed(1);
    }
    return '' +
      '<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Tres hipótesis sobre el papel del ambiente en la evolución humana</title>' +
      '<desc id="' + id + '-d">Tres paneles con una curva del ambiente a lo largo del tiempo. Hábitat fijo: una línea plana, como una sabana estable. Tendencia: una línea que desciende de forma continua, como un enfriamiento o una aridez crecientes. Variabilidad: una línea que oscila cada vez con más amplitud. Esquema sin escala.</desc>' +
      panel(4, 'Hábitat fijo', 'un paisaje concreto', 'M14 100 H148') +
      panel(180, 'Tendencia', 'más frío o más árido', 'M14 70 C 60 82, 100 118, 148 145') +
      panel(356, 'Variabilidad', 'oscilación creciente', osc) +
      '<text x="14" y="246" class="f-peq f-suave">El eje horizontal es el tiempo. Esquema sin escala.</text>' +
      '</svg>';
  }

  // Figura: cobertura arbórea en yacimientos con homininos (Cerling et al., 2011).
  function svgCobertura(id) {
    return '' +
      '<svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Escala de cobertura arbórea, de paisaje abierto a bosque cerrado</title>' +
      '<desc id="' + id + '-d">Una barra horizontal de 0 a 100 % de cobertura arbórea. Por debajo del 40 %, paisajes abiertos; entre 40 y 80 %, arbolado; por encima del 80 %, bosque. Una llave sobre el tramo de 0 a 40 % indica dónde se situó la mayoría de los yacimientos con homininos estudiados en las cuencas del Awash y del Omo-Turkana, según los isótopos del carbono de unos 1300 paleosuelos.</desc>' +
      '<path d="M40 70 q0 -12 12 -12 H116 q12 0 12 -12 q0 12 12 12 H204 q12 0 12 12" class="f-llave"/>' +
      '<text x="128" y="30" text-anchor="middle" class="f-rot f-acento f-neg">la mayoría de los yacimientos</text>' +
      '<rect x="40" y="84" width="176" height="44" class="f-abierto"/>' +
      '<rect x="216" y="84" width="176" height="44" class="f-arbolado"/>' +
      '<rect x="392" y="84" width="88" height="44" class="f-bosque"/>' +
      '<rect x="40" y="84" width="440" height="44" class="f-contorno"/>' +
      '<text x="128" y="112" text-anchor="middle" class="f-rot f-neg">abierto</text>' +
      '<text x="304" y="112" text-anchor="middle" class="f-rot f-neg">arbolado</text>' +
      '<text x="436" y="112" text-anchor="middle" class="f-peq f-sobre f-neg">bosque</text>' +
      '<text x="40" y="150" text-anchor="middle" class="f-peq">0 %</text>' +
      '<text x="216" y="150" text-anchor="middle" class="f-peq">40 %</text>' +
      '<text x="392" y="150" text-anchor="middle" class="f-peq">80 %</text>' +
      '<text x="480" y="150" text-anchor="middle" class="f-peq">100 %</text>' +
      '<text x="260" y="176" text-anchor="middle" class="f-peq f-suave">proporción del suelo cubierta por árboles y arbustos</text>' +
      '<text x="14" y="208" class="f-peq f-suave">Cuencas del Awash y del Omo-Turkana:</text>' +
      '<text x="14" y="226" class="f-peq f-suave">isótopos del carbono de unos 1300 paleosuelos</text>' +
      '</svg>';
  }

  // Figura: variabilidad alternante (esquema sin fechas).
  function svgAlternancia(id) {
    var d = 'M20 120', x = 20, fase, amp, i, marcas = '';
    var tramos = [[0, 60, 8], [60, 170, 34], [170, 260, 9], [260, 380, 38], [380, 480, 10]];
    for (i = 0; i <= 96; i++) {
      x = 20 + i * 5;
      fase = tramos.filter(function (t) { return i * 5 >= t[0] && i * 5 < t[1]; })[0] || tramos[4];
      amp = fase[2];
      d += ' L' + x + ' ' + (120 + (i % 2 ? amp : -amp));
    }
    [[75, 1], [130, 1], [300, 1], [340, 1], [210, 0]].forEach(function (m) {
      marcas += '<path d="M' + (20 + m[0]) + ' 196 l7 -12 l7 12 z" class="' + (m[1] ? 'f-marca' : 'f-marca-fuera') + '" transform="translate(-7 0)"/>';
    });
    return '' +
      '<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Fases alternas de alta y baja variabilidad del clima, con marcas de cambios evolutivos</title>' +
      '<desc id="' + id + '-d">Una curva oscila con poca amplitud en tres tramos y con mucha amplitud en otros dos, sombreados como fases de alta variabilidad. Debajo, triángulos que representan apariciones o desapariciones de linajes e innovaciones técnicas: cuatro caen en las fases de alta variabilidad y uno fuera de ellas. Esquema sin fechas.</desc>' +
      '<rect x="80" y="40" width="110" height="160" class="f-sombra"/><rect x="280" y="40" width="120" height="160" class="f-sombra"/>' +
      '<text x="135" y="32" text-anchor="middle" class="f-peq f-acento f-neg">alta variabilidad</text>' +
      '<text x="340" y="32" text-anchor="middle" class="f-peq f-acento f-neg">alta variabilidad</text>' +
      '<path d="' + d + '" class="f-curva"/>' +
      marcas +
      '<line x1="20" y1="206" x2="500" y2="206" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      '<text x="500" y="224" text-anchor="end" class="f-peq f-suave">tiempo</text>' +
      '<path d="M24 238 l7 -12 l7 12 z" class="f-marca"/><text x="46" y="238" class="f-peq">aparición o desaparición de un linaje, o innovación técnica</text>' +
      '</svg>';
  }

  // Figura: ciclos orbitales (un ciclo corto modulado por uno largo).
  function svgOrbital(id) {
    var d = '', env1 = '', env2 = '', x, y, e, i;
    for (i = 0; i <= 240; i++) {
      x = 20 + i * 2;
      e = 14 + 34 * (0.5 + 0.5 * Math.sin(i / 240 * 2 * Math.PI * 2 - Math.PI / 2));
      y = 110 - e * Math.sin(i / 240 * 2 * Math.PI * 14);
      d += (i ? ' L' : 'M') + x + ' ' + y.toFixed(1);
      env1 += (i ? ' L' : 'M') + x + ' ' + (110 - e).toFixed(1);
      env2 += (i ? ' L' : 'M') + x + ' ' + (110 + e).toFixed(1);
    }
    return '' +
      '<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Insolación modulada por los ciclos orbitales</title>' +
      '<desc id="' + id + '-d">Una curva que sube y baja rápidamente, el ciclo orbital corto, dentro de una envolvente que se ensancha y se estrecha despacio, el ciclo largo. Donde la envolvente es ancha, la insolación varía mucho; donde es estrecha, poco. Esquema sin escala.</desc>' +
      '<path d="' + env1 + '" class="f-envolvente"/><path d="' + env2 + '" class="f-envolvente"/>' +
      '<path d="' + d + '" class="f-curva"/>' +
      '<text x="20" y="22" class="f-peq f-suave">insolación</text>' +
      '<text x="140" y="196" text-anchor="middle" class="f-peq f-acento f-neg">envolvente ancha: mucha variación</text>' +
      '<text x="260" y="52" text-anchor="middle" class="f-peq f-suave">envolvente estrecha: poca variación</text>' +
      '<text x="20" y="222" class="f-peq f-suave">El eje horizontal es el tiempo. Esquema sin escala.</text>' +
      '</svg>';
  }

  // Figura: el ambiente condiciona lo que se conserva.
  function svgConservacion(id) {
    return '' +
      '<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Corte de un paisaje: los restos se conservan mejor junto al lago que en la ladera</title>' +
      '<desc id="' + id + '-d">A la izquierda, una ladera donde la erosión arrastra los huesos: rara vez se conservan. A la derecha, la orilla de un lago donde el sedimento cubre los huesos poco a poco: se conservan mejor. Así, el registro fósil sobrerrepresenta los ambientes con sedimentación.</desc>' +
      '<path d="M0 70 C 90 60, 170 110, 250 160 L 520 160 L 520 260 L 0 260 Z" class="f-suelo"/>' +
      '<path d="M250 160 C 300 190, 470 190, 520 175 L 520 160 Z" class="f-agua"/>' +
      '<path d="M250 160 C 320 200, 460 210, 520 200 L520 230 C 440 236, 320 230, 250 190 Z" class="f-lodo"/>' +
      huesoLargo(118, 92, 40, 18, 0.9) +
      '<path d="M140 104 c 16 10 30 18 46 30" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      huesoLargo(400, 206, 40, -4, 0.9) +
      '<text x="20" y="34" class="f-rot f-neg">Ladera</text>' +
      '<text x="20" y="54" class="f-peq f-suave">la erosión arrastra los restos: rara vez se conservan</text>' +
      '<text x="290" y="100" class="f-rot f-neg">Orilla de un lago</text>' +
      '<text x="290" y="120" class="f-peq f-suave">el sedimento los cubre:</text>' +
      '<text x="290" y="137" class="f-peq f-suave">se conservan mejor</text>' +
      '<text x="14" y="252" class="f-peq f-suave">Esquema ilustrativo</text>' +
      '</svg>';
  }

  // ── Territorio ──

  // Figura: el corpus por continente y grupo, calculada en el momento a partir de datos.js.
  function svgCorpusContinentes(id) {
    var D = window.AtlasPaleo || {}, T = D.taxones || [];
    var CONT = {
      'África': ['victoria', 'uganda', 'nakali', 'chorora', 'chad', 'tugen', 'turkana', 'afar', 'sudafrica', 'africa', 'magreb', 'omo'],
      'Europa': ['europa', 'cataluna', 'balcanes'],
      'Asia': ['caucaso', 'altai', 'china', 'shaanxi', 'xujiayao', 'taiwan', 'java', 'flores', 'filipinas']
    };
    var it = function (s) { return '<tspan font-style="italic">' + s + '</tspan>'; };
    var grupos = [['basales', 'Hominoideos miocenos y formas basales', 'f-g1'], ['pre', it('Australopithecus') + ', ' + it('Kenyanthropus') + ' y ' + it('Paranthropus'), 'f-g2'], ['homo', it('Homo'), 'f-g3']];
    var grupo = function (c) { return c === 'basales' ? 'basales' : c === 'homo' ? 'homo' : (c === 'austra' || c === 'kenya' || c === 'paran') ? 'pre' : null; };
    var filas = Object.keys(CONT).map(function (k) {
      var n = { basales: 0, pre: 0, homo: 0 };
      T.forEach(function (t) { var g = grupo(t.c); if (g && CONT[k].indexOf(t.region) >= 0) n[g]++; });
      return [k, n];
    });
    var total = filas.reduce(function (s, f) { return s + f[1].basales + f[1].pre + f[1].homo; }, 0);
    if (total !== T.length && window.console) console.warn('Figura de continentes: ' + (T.length - total) + ' entradas sin continente o grupo asignado');
    var max = Math.max.apply(null, filas.map(function (f) { return f[1].basales + f[1].pre + f[1].homo; })) || 1;
    var escala = 330 / max, barras = '', desc = [];
    filas.forEach(function (f, i) {
      var y = 34 + i * 58, x = 96, s = f[1].basales + f[1].pre + f[1].homo;
      barras += '<text x="86" y="' + (y + 25) + '" text-anchor="end" class="f-rot f-neg">' + f[0] + '</text>';
      grupos.forEach(function (g) {
        var w = f[1][g[0]] * escala;
        if (w > 0) {
          barras += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="36" class="' + g[2] + '"/>';
          if (w >= 22) barras += '<text x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" class="f-peq f-neg ' + (g[2] === 'f-g3' ? 'f-sobre' : '') + '">' + f[1][g[0]] + '</text>';
        }
        x += w;
      });
      barras += '<text x="' + (x + 8) + '" y="' + (y + 24) + '" class="f-peq f-suave">' + s + '</text>';
      desc.push(f[0] + ': ' + s + ' (' + f[1].basales + ' de hominoideos miocenos o formas basales, ' + f[1].pre + ' de Australopithecus, Kenyanthropus o Paranthropus, ' + f[1].homo + ' de Homo)');
    });
    var ley = '';
    grupos.forEach(function (g, i) {
      ley += '<rect x="96" y="' + (212 + i * 20) + '" width="14" height="14" class="' + g[2] + '"/><text x="116" y="' + (224 + i * 20) + '" class="f-peq">' + g[1] + '</text>';
    });
    return '' +
      '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Entradas del corpus por continente y grupo</title>' +
      '<desc id="' + id + '-d">Barras horizontales con las ' + total + ' entradas contabilizadas del corpus, según el continente de su región principal. ' + desc.join('. ') + '.</desc>' +
      barras + ley +
      '<text x="14" y="282" class="f-peq f-suave">Recuento de las entradas de este Atlas, no de todos los fósiles conocidos</text>' +
      '</svg>';
  }

  // Figura: por qué el Rift oriental concentra el registro (corte esquemático).
  function svgRift(id) {
    var capas = '', capasIzq = '';
    [['f-sed2', 0], ['f-capa-toba', 1], ['f-sed1', 2], ['f-sed2', 3]].forEach(function (c) {
      var y = 120 + c[1] * 14;
      capasIzq += '<path d="M0 ' + y + ' L150 ' + y + ' L150 ' + (y + 14) + ' L0 ' + (y + 14) + ' Z" class="' + c[0] + '"/>';
    });
    [['f-sed1', 0], ['f-capa-toba', 1], ['f-sed2', 2], ['f-sed1', 3], ['f-capa-toba', 4], ['f-sed2', 5]].forEach(function (c) {
      var y = 236 - c[1] * 14;
      capas += '<path d="M150 ' + y + ' L370 ' + y + ' L370 ' + (y - 14) + ' L150 ' + (y - 14) + ' Z" class="' + c[0] + '"/>';
    });
    return '' +
      '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Corte esquemático de una fosa del Rift con sedimentos, tobas volcánicas y capas expuestas</title>' +
      '<desc id="' + id + '-d">Entre dos bloques elevados por fallas, la fosa central se hunde y acumula capas de sedimento con un lago encima. Un volcán a la derecha intercala capas de ceniza, o tobas, entre los sedimentos. A la izquierda, la erosión corta las capas y deja un fósil al descubierto. Tres rótulos numerados: 1, la fosa acumula sedimentos; 2, los volcanes intercalan tobas datables; 3, las fallas y la erosión exponen capas antiguas.</desc>' +
      '<path d="M0 120 L150 120 L150 260 L0 260 Z" class="f-suelo"/>' +
      capasIzq +
      '<path d="M370 120 L520 120 L520 260 L370 260 Z" class="f-suelo"/>' +
      '<path d="M150 260 L370 260 L370 236 L150 236 Z" class="f-suelo"/>' +
      capas +
      '<path d="M150 152 L370 152 L370 144 L150 144 Z" class="f-agua"/>' +
      '<path d="M150 118 L150 262 M370 118 L370 262" class="f-falla"/>' +
      '<path d="M410 120 L445 66 L480 120 Z" class="f-volcan"/>' +
      '<path d="M445 60 c -10 -14, 6 -22, -4 -36" class="f-envolvente"/>' +
      '<path d="M40 120 L58 152 L76 152 L94 120 Z" class="f-papel"/>' +
      huesoLargo(66, 146, 20, 0, 0.7) +
      '<circle cx="260" cy="182" r="11" class="f-num"/><text x="260" y="187" text-anchor="middle" class="f-peq f-sobre f-neg">1</text>' +
      '<circle cx="445" cy="140" r="11" class="f-num"/><text x="445" y="145" text-anchor="middle" class="f-peq f-sobre f-neg">2</text>' +
      '<circle cx="66" cy="104" r="11" class="f-num"/><text x="66" y="109" text-anchor="middle" class="f-peq f-sobre f-neg">3</text>' +
      '<text x="14" y="22" class="f-peq"><tspan class="f-neg">1</tspan> La fosa se hunde y acumula sedimentos, a menudo bajo un lago.</text>' +
      '<text x="14" y="42" class="f-peq"><tspan class="f-neg">2</tspan> Los volcanes intercalan tobas, que se pueden datar.</text>' +
      '<text x="14" y="62" class="f-peq"><tspan class="f-neg">3</tspan> Las fallas y la erosión exponen capas antiguas.</text>' +
      '<text x="14" y="290" class="f-peq f-suave">Esquema ilustrativo, sin escala</text>' +
      '</svg>';
  }

  // ── Parentesco ──

  // Figura: escalera frente a arbusto.
  function svgEscaleraArbusto(id) {
    var esc = '';
    for (var i = 0; i < 5; i++) esc += '<circle cx="' + (40 + i * 46) + '" cy="' + (190 - i * 34) + '" r="12" class="f-nodo"/>' + (i < 4 ? '<line x1="' + (52 + i * 46) + '" y1="' + (184 - i * 34) + '" x2="' + (76 + i * 46) + '" y2="' + (166 - i * 34) + '" class="f-eje" marker-end="url(#' + id + '-fl)"/>' : '');
    return '' +
      '<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Dos imágenes de la evolución humana: una escalera y un arbusto</title>' +
      '<desc id="' + id + '-d">A la izquierda, una escalera: cinco formas en fila, cada una sustituye a la anterior. A la derecha, un arbusto: un tronco que se ramifica varias veces; muchas ramas terminan antes del presente, varias conviven en el mismo momento y solo una llega hasta hoy. Una línea discontinua marca un mismo momento en que coexisten cuatro ramas.</desc>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      '<text x="130" y="26" text-anchor="middle" class="f-rot f-neg">Escalera</text>' +
      '<text x="130" y="44" text-anchor="middle" class="f-peq f-suave">una forma sustituye a otra</text>' +
      esc +
      '<text x="390" y="26" text-anchor="middle" class="f-rot f-neg">Arbusto</text>' +
      '<text x="390" y="44" text-anchor="middle" class="f-peq f-suave">ramas que conviven y se extinguen</text>' +
      '<path d="M390 230 V190 M390 190 L330 150 M390 190 L440 160 M330 150 L300 100 M330 150 L350 96 M440 160 L420 120 M440 160 L480 130 M420 120 L405 70 M420 120 L445 84 M405 70 L405 56" class="f-rama"/>' +
      '<circle cx="300" cy="100" r="5" class="f-fin"/><circle cx="350" cy="96" r="5" class="f-fin"/><circle cx="480" cy="130" r="5" class="f-fin"/><circle cx="445" cy="84" r="5" class="f-fin"/>' +
      '<circle cx="405" cy="56" r="7" class="f-num"/>' +
      '<line x1="280" y1="112" x2="500" y2="112" class="f-envolvente"/>' +
      '<text x="416" y="60" class="f-peq">hoy</text>' +
      '<line x1="236" y1="246" x2="266" y2="246" class="f-envolvente"/><text x="272" y="250" class="f-peq f-suave">un mismo momento</text>' +
      '<circle cx="412" cy="246" r="5" class="f-fin"/><text x="422" y="250" class="f-peq f-suave">rama extinta</text>' +
      '<text x="14" y="250" class="f-peq f-suave">Esquema sin escala</text>' +
      '</svg>';
  }

  // Figura: cómo se lee un cladograma (taxones genéricos).
  function svgCladograma(id) {
    return '' +
      '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Cladograma de cuatro grupos, A, B, C y D, con sus nodos y un rasgo compartido</title>' +
      '<desc id="' + id + '-d">Un cladograma con cuatro puntas, de izquierda a derecha A, B, C y D. C y D salen del nodo más reciente: son grupos hermanos. B se une a ellos en un nodo anterior, y A, en el más antiguo. Una marca en la rama que lleva a C y D señala un rasgo derivado que solo ellos comparten. Abajo, un recordatorio: girar las ramas sobre un nodo no cambia el parentesco.</desc>' +
      '<path d="M250 240 L80 70 M250 240 L420 70 M300 190 L200 70 M360 130 L320 70" class="f-rama"/>' +
      '<circle cx="250" cy="240" r="7" class="f-num"/><circle cx="300" cy="190" r="7" class="f-num"/><circle cx="360" cy="130" r="7" class="f-num"/>' +
      '<rect x="319" y="156" width="24" height="8" class="f-marca" transform="rotate(-45 331 160)"/>' +
      '<text x="80" y="58" text-anchor="middle" class="f-rot f-neg">A</text><text x="200" y="58" text-anchor="middle" class="f-rot f-neg">B</text>' +
      '<text x="320" y="58" text-anchor="middle" class="f-rot f-neg">C</text><text x="420" y="58" text-anchor="middle" class="f-rot f-neg">D</text>' +
      '<text x="262" y="262" class="f-peq">nodo: antepasado común de todos</text>' +
      '<text x="372" y="136" class="f-peq">antepasado de C y D</text>' +
      '<text x="332" y="184" class="f-peq f-acento f-neg">rasgo derivado compartido</text>' +
      '<text x="14" y="30" class="f-peq f-suave">C y D son grupos hermanos; B es pariente más cercano de C y D que A.</text>' +
      '<text x="14" y="292" class="f-peq f-suave">Girar las ramas sobre un nodo no cambia el parentesco.</text>' +
      '</svg>';
  }

  // Figura: cómo se reconoce el bipedismo en el esqueleto (comparación esquemática).
  function svgBipedismo(id, m) {
    var xA = m ? 80 : 235, xB = m ? 240 : 420; // m: versión para el teléfono, con el título de cada fila encima
    function fila(y, titulo) { return '<text x="14" y="' + y + '" class="f-rot f-neg">' + titulo + '</text>'; }
    function sep(y) { return '<line x1="14" y1="' + y + '" x2="506" y2="' + y + '" class="f-sep"/>'; }
    function rot(x, y, t) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="f-peq f-suave">' + t + '</text>'; }
    // 1 · Cráneos en vista lateral, cara a la izquierda; la línea marca la dirección de la columna.
    var cy = m ? 104 : 90;
    var craneoA = '<path d="M ' + (xA - 66) + ' ' + (cy + 14) + ' C ' + (xA - 64) + ' ' + (cy + 4) + ' ' + (xA - 56) + ' ' + (cy - 2) + ' ' + (xA - 50) + ' ' + (cy - 4) + ' C ' + (xA - 46) + ' ' + (cy - 14) + ' ' + (xA - 38) + ' ' + (cy - 16) + ' ' + (xA - 32) + ' ' + (cy - 14) + ' C ' + (xA - 10) + ' ' + (cy - 30) + ' ' + (xA + 30) + ' ' + (cy - 30) + ' ' + (xA + 46) + ' ' + (cy - 6) + ' C ' + (xA + 52) + ' ' + (cy + 4) + ' ' + (xA + 48) + ' ' + (cy + 16) + ' ' + (xA + 38) + ' ' + (cy + 18) + ' L ' + (xA - 6) + ' ' + (cy + 20) + ' C ' + (xA - 10) + ' ' + (cy + 30) + ' ' + (xA - 14) + ' ' + (cy + 34) + ' ' + (xA - 22) + ' ' + (cy + 34) + ' L ' + (xA - 56) + ' ' + (cy + 30) + ' C ' + (xA - 64) + ' ' + (cy + 28) + ' ' + (xA - 68) + ' ' + (cy + 22) + ' ' + (xA - 66) + ' ' + (cy + 14) + ' Z" class="f-silueta"/>' +
      '<circle cx="' + (xA - 38) + '" cy="' + (cy - 2) + '" r="6" class="f-agujero-claro"/>' +
      '<ellipse cx="' + (xA + 26) + '" cy="' + (cy + 19) + '" rx="7" ry="3" class="f-agujero"/>' +
      '<path d="M' + (xA + 26) + ' ' + (cy + 22) + ' L' + (xA + 52) + ' ' + (cy + 40) + '" class="f-columna"/>';
    var craneoB = '<path d="M ' + (xB - 34) + ' ' + (cy + 2) + ' C ' + (xB - 40) + ' ' + (cy - 20) + ' ' + (xB - 30) + ' ' + (cy - 44) + ' ' + (xB - 4) + ' ' + (cy - 48) + ' C ' + (xB + 28) + ' ' + (cy - 50) + ' ' + (xB + 50) + ' ' + (cy - 28) + ' ' + (xB + 48) + ' ' + (cy - 4) + ' C ' + (xB + 48) + ' ' + (cy + 8) + ' ' + (xB + 40) + ' ' + (cy + 16) + ' ' + (xB + 28) + ' ' + (cy + 18) + ' L ' + (xB + 4) + ' ' + (cy + 20) + ' C ' + (xB + 0) + ' ' + (cy + 28) + ' ' + (xB - 6) + ' ' + (cy + 36) + ' ' + (xB - 18) + ' ' + (cy + 38) + ' C ' + (xB - 28) + ' ' + (cy + 38) + ' ' + (xB - 34) + ' ' + (cy + 34) + ' ' + (xB - 34) + ' ' + (cy + 28) + ' C ' + (xB - 38) + ' ' + (cy + 22) + ' ' + (xB - 40) + ' ' + (cy + 14) + ' ' + (xB - 36) + ' ' + (cy + 8) + ' C ' + (xB - 38) + ' ' + (cy + 6) + ' ' + (xB - 36) + ' ' + (cy + 4) + ' ' + (xB - 34) + ' ' + (cy + 2) + ' Z" class="f-silueta"/>' +
      '<circle cx="' + (xB - 24) + '" cy="' + (cy + 2) + '" r="6" class="f-agujero-claro"/>' +
      '<ellipse cx="' + (xB + 12) + '" cy="' + (cy + 20) + '" rx="7" ry="3" class="f-agujero"/>' +
      '<path d="M' + (xB + 12) + ' ' + (cy + 23) + ' L' + (xB + 12) + ' ' + (cy + 40) + '" class="f-columna"/>';
    // 2 · Pelvis en vista frontal.
    var py = m ? 236 : 186;
    // Palas ilíacas del chimpancé: altas, planas y en el plano frontal, por eso se ven anchas de frente.
    var pelvisA = '<path d="M' + (xA - 40) + ' ' + (py - 28) + ' L' + (xA - 30) + ' ' + (py + 30) + ' L' + (xA - 9) + ' ' + (py + 30) + ' L' + (xA - 9) + ' ' + (py - 28) + ' Z" class="f-silueta"/>' +
      '<path d="M' + (xA + 40) + ' ' + (py - 28) + ' L' + (xA + 30) + ' ' + (py + 30) + ' L' + (xA + 9) + ' ' + (py + 30) + ' L' + (xA + 9) + ' ' + (py - 28) + ' Z" class="f-silueta"/>' +
      '<rect x="' + (xA - 6) + '" y="' + (py - 14) + '" width="12" height="34" rx="5" class="f-silueta"/>' +
      '<ellipse cx="' + xA + '" cy="' + (py + 38) + '" rx="16" ry="6" class="f-silueta"/>';
    var pelvisB = '<path d="M' + (xB - 60) + ' ' + (py - 12) + ' C' + (xB - 62) + ' ' + (py + 10) + ' ' + (xB - 40) + ' ' + (py + 28) + ' ' + (xB - 18) + ' ' + (py + 30) +
      ' L' + (xB - 14) + ' ' + (py + 18) + ' C' + (xB - 30) + ' ' + (py + 12) + ' ' + (xB - 40) + ' ' + (py) + ' ' + (xB - 40) + ' ' + (py - 18) + ' C' + (xB - 48) + ' ' + (py - 22) + ' ' + (xB - 56) + ' ' + (py - 20) + ' ' + (xB - 60) + ' ' + (py - 12) + ' Z" class="f-silueta"/>' +
      '<path d="M' + (xB + 60) + ' ' + (py - 12) + ' C' + (xB + 62) + ' ' + (py + 10) + ' ' + (xB + 40) + ' ' + (py + 28) + ' ' + (xB + 18) + ' ' + (py + 30) +
      ' L' + (xB + 14) + ' ' + (py + 18) + ' C' + (xB + 30) + ' ' + (py + 12) + ' ' + (xB + 40) + ' ' + (py) + ' ' + (xB + 40) + ' ' + (py - 18) + ' C' + (xB + 48) + ' ' + (py - 22) + ' ' + (xB + 56) + ' ' + (py - 20) + ' ' + (xB + 60) + ' ' + (py - 12) + ' Z" class="f-silueta"/>' +
      '<path d="M' + (xB - 10) + ' ' + (py - 10) + ' L' + (xB + 10) + ' ' + (py - 10) + ' L' + (xB + 6) + ' ' + (py + 16) + ' L' + (xB - 6) + ' ' + (py + 16) + ' Z" class="f-silueta"/>' +
      '<ellipse cx="' + xB + '" cy="' + (py + 32) + '" rx="22" ry="7" class="f-silueta"/>';
    // 3 · Piernas en vista frontal: fémur y tibia.
    var hy = m ? 334 : 270, ky = m ? 390 : 326, ay = m ? 444 : 380;
    var piernasA = huesoLargo(xA - 22, (hy + ky) / 2, ky - hy, 90, 0.9, 'f-silueta') + huesoLargo(xA + 22, (hy + ky) / 2, ky - hy, 90, 0.9, 'f-silueta') +
      huesoLargo(xA - 22, (ky + ay) / 2, ay - ky, 90, 0.8, 'f-silueta') + huesoLargo(xA + 22, (ky + ay) / 2, ay - ky, 90, 0.8, 'f-silueta') +
      '<line x1="' + (xA - 44) + '" y1="' + ky + '" x2="' + (xA + 44) + '" y2="' + ky + '" class="f-envolvente"/>';
    // Inclinación algo exagerada (unos 14°; en el ser humano actual, 8°-11°) para que se vea a este tamaño.
    var aB = Math.atan2(14, ky - hy) * 180 / Math.PI;
    var piernasB = huesoLargo(xB - 19, (hy + ky) / 2, Math.hypot(14, ky - hy), 90 - aB, 0.9, 'f-silueta') + huesoLargo(xB + 19, (hy + ky) / 2, Math.hypot(14, ky - hy), 90 + aB, 0.9, 'f-silueta') +
      huesoLargo(xB - 12, (ky + ay) / 2, ay - ky, 90, 0.8, 'f-silueta') + huesoLargo(xB + 12, (ky + ay) / 2, ay - ky, 90, 0.8, 'f-silueta') +
      '<line x1="' + (xB - 40) + '" y1="' + ky + '" x2="' + (xB + 40) + '" y2="' + ky + '" class="f-envolvente"/>';
    // 4 · Pie derecho visto desde arriba (dedo gordo a la izquierda) y huella del humano.
    var fy = m ? 536 : 448;
    var pieA = '<path d="M' + (xA - 4) + ' ' + (fy + 34) + ' C' + (xA - 22) + ' ' + (fy + 32) + ' ' + (xA - 20) + ' ' + (fy + 6) + ' ' + (xA - 14) + ' ' + (fy - 2) +
      ' C' + (xA - 26) + ' ' + (fy - 6) + ' ' + (xA - 44) + ' ' + (fy - 14) + ' ' + (xA - 46) + ' ' + (fy - 20) + ' C' + (xA - 44) + ' ' + (fy - 26) + ' ' + (xA - 30) + ' ' + (fy - 18) + ' ' + (xA - 12) + ' ' + (fy - 12) +
      ' C' + (xA - 10) + ' ' + (fy - 30) + ' ' + (xA + 20) + ' ' + (fy - 32) + ' ' + (xA + 22) + ' ' + (fy - 14) + ' C' + (xA + 22) + ' ' + (fy + 6) + ' ' + (xA + 16) + ' ' + (fy + 34) + ' ' + (xA - 4) + ' ' + (fy + 34) + ' Z" class="f-silueta"/>';
    var pieB = '<path d="M' + (xB - 2) + ' ' + (fy + 36) + ' C' + (xB - 18) + ' ' + (fy + 36) + ' ' + (xB - 16) + ' ' + (fy + 16) + ' ' + (xB - 8) + ' ' + (fy + 6) +
      ' C' + (xB - 2) + ' ' + (fy - 2) + ' ' + (xB - 20) + ' ' + (fy - 10) + ' ' + (xB - 18) + ' ' + (fy - 22) + ' C' + (xB - 16) + ' ' + (fy - 34) + ' ' + (xB + 18) + ' ' + (fy - 34) + ' ' + (xB + 20) + ' ' + (fy - 18) +
      ' C' + (xB + 22) + ' ' + (fy + 2) + ' ' + (xB + 16) + ' ' + (fy + 36) + ' ' + (xB - 2) + ' ' + (fy + 36) + ' Z" class="f-silueta"/>' +
      '<ellipse cx="' + (xB - 13) + '" cy="' + (fy - 30) + '" rx="6" ry="7" class="f-silueta"/>';
    if (m) {
      var tit = function (y, s) { return '<text x="160" y="' + y + '" text-anchor="middle" class="f-rot f-neg f-acento">' + s + '</text>'; };
      var raya = function (y) { return '<line x1="6" y1="' + y + '" x2="314" y2="' + y + '" class="f-sep"/>'; };
      return '<text x="80" y="18" text-anchor="middle" class="f-rot f-neg">Chimpancé</text><text x="240" y="18" text-anchor="middle" class="f-rot f-neg">Humano actual</text>' +
        rot(80, 35, 'simio actual,') + rot(80, 50, 'cuadrúpedo') + rot(240, 36, 'bípedo') +
        tit(66, '1 · Cráneo') + craneoA + craneoB + rot(80, 162, 'cara saliente,') + rot(80, 178, 'agujero atrás') + rot(240, 162, 'agujero adelantado,') + rot(240, 178, 'debajo') + raya(188) +
        tit(206, '2 · Pelvis') + pelvisA + pelvisB + rot(80, 296, 'alta y plana') + rot(240, 296, 'baja y ancha: cuenco') + raya(306) +
        tit(324, '3 · Piernas') + piernasA + piernasB + rot(80, 466, 'rodillas bajo') + rot(80, 482, 'las caderas') + rot(240, 466, 'rodillas') + rot(240, 482, 'más juntas') + raya(490) +
        tit(508, '4 · Pie') + tit(525, 'y huella') + pieA + pieB + rot(80, 592, 'pie: dedo gordo') + rot(80, 608, 'separado') + rot(240, 592, 'huella: dedo') + rot(240, 608, 'alineado, arco') +
        '<text x="6" y="632" class="f-peq f-suave">Esquema simplificado, sin proporciones reales</text>';
    }
    return '' +
      '<svg viewBox="0 0 520 536" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Cuatro rasgos del esqueleto que distinguen al ser humano, bípedo, del chimpancé, un simio actual</title>' +
      '<desc id="' + id + '-d">Comparación esquemática en cuatro filas, chimpancé (simio actual) a la izquierda y humano actual a la derecha. 1, cráneo en vista lateral, con la cara a la izquierda: en el chimpancé, la cara se proyecta hacia delante y el foramen magnum queda más atrás y la columna sale hacia atrás; en el humano, la bóveda es alta y redondeada, la cara es plana, el foramen magnum está adelantado, bajo el cráneo, y la columna baja en vertical. 2, pelvis en vista frontal: alta y plana en el chimpancé; baja y ancha, en forma de cuenco, en el humano. 3, piernas en vista frontal: en el chimpancé, los fémures bajan casi verticales y las rodillas quedan separadas; en el humano, los fémures se inclinan hacia dentro y las rodillas quedan más juntas, bajo el centro del cuerpo (la línea discontinua marca la horizontal de las rodillas). 4, pie: el del chimpancé, visto desde arriba; el del humano, como huella: en el chimpancé, el dedo gordo se separa del resto como un pulgar; en el humano, el dedo gordo está alineado y el borde interno de la huella se curva hacia dentro, porque el arco no toca el suelo.</desc>' +
      '<text x="' + xA + '" y="20" text-anchor="middle" class="f-rot f-neg">Chimpancé</text>' + rot(xA, 36, 'simio actual, cuadrúpedo') +
      '<text x="' + xB + '" y="20" text-anchor="middle" class="f-rot f-neg">Humano actual</text>' + rot(xB, 36, 'bípedo') +
      fila(90, '1 · Cráneo') + craneoA + craneoB + rot(xA, 140, 'cara saliente, agujero atrás') + rot(xB, 140, 'agujero adelantado, debajo') + sep(150) +
      fila(194, '2 · Pelvis') + pelvisA + pelvisB + rot(xA, 244, 'alta y plana') + rot(xB, 244, 'baja y ancha, en cuenco') + sep(254) +
      fila(330, '3 · Piernas') + piernasA + piernasB + rot(xA, 398, 'rodillas bajo las caderas') + rot(xB, 398, 'rodillas más juntas') + sep(414) +
      fila(452, '4 · Pie y huella') + pieA + pieB + rot(xA, 504, 'pie: dedo gordo separado') + rot(xB, 504, 'huella: dedo alineado, arco') +
      '<text x="14" y="528" class="f-peq f-suave">Esquema simplificado, sin proporciones reales</text>' +
      '</svg>';
  }

  // ── Cronología ──

  // Figura: cómo leer una barra de la línea del tiempo.
  function svgLeerBarra(id) {
    return '' +
      '<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Partes de una barra de la línea del tiempo</title>' +
      '<desc id="' + id + '-d">Una barra horizontal. Su extremo izquierdo es el registro fósil más antiguo y el derecho, el más reciente. Unas líneas discontinuas antes y después de la barra recuerdan que la especie pudo aparecer antes y desaparecer después de lo que muestran sus fósiles. Una franja en la parte inferior indica qué se fechó: el propio fósil, lo que lo rodea o ambas cosas, según la leyenda de la línea del tiempo.</desc>' +
      '<defs><marker id="' + id + '-fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-flecha"/></marker></defs>' +
      '<line x1="40" y1="110" x2="130" y2="110" class="f-envolvente"/><line x1="390" y1="110" x2="480" y2="110" class="f-envolvente"/>' +
      '<rect x="130" y="92" width="260" height="36" rx="5" class="f-g2 f-borde"/>' +
      '<rect x="130" y="122" width="260" height="6" class="f-g3"/>' +
      '<line x1="130" y1="60" x2="130" y2="88" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<line x1="390" y1="60" x2="390" y2="88" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<text x="130" y="34" text-anchor="middle" class="f-rot f-neg">registro más antiguo</text>' +
      '<text x="130" y="52" text-anchor="middle" class="f-peq f-suave">el fósil de más edad</text>' +
      '<text x="390" y="34" text-anchor="middle" class="f-rot f-neg">registro más reciente</text>' +
      '<text x="390" y="52" text-anchor="middle" class="f-peq f-suave">el fósil de menos edad</text>' +
      '<line x1="260" y1="134" x2="260" y2="164" class="f-eje" marker-end="url(#' + id + '-fl)" transform="rotate(180 260 149)"/>' +
      '<text x="260" y="184" text-anchor="middle" class="f-peq f-neg">franja inferior: qué se fechó</text>' +
      '<text x="260" y="200" text-anchor="middle" class="f-peq f-suave">el propio fósil, lo que lo rodea o ambos (véase la leyenda)</text>' +
      '<text x="40" y="146" class="f-peq f-suave">¿antes?</text><text x="480" y="146" text-anchor="end" class="f-peq f-suave">¿después?</text>' +
      '<line x1="20" y1="226" x2="500" y2="226" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
      '<text x="20" y="244" class="f-peq f-suave">más antiguo</text><text x="500" y="244" text-anchor="end" class="f-peq f-suave">más reciente</text>' +
      '</svg>';
  }

  // Figura: corte en 3,5 Ma, con los datos del propio Atlas (calculado en el momento). La guía deja al alumnado
  // los cortes de 1,9 Ma y 60 ka; este es el ejemplo resuelto.
  function svgCorte(id, m) {
    var D = window.AtlasPaleo || {};
    if (!D.taxones || !D.taxones.length) {
      return '<svg viewBox="0 0 520 60" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
        '<title id="' + id + '-t">Corte en el tiempo no disponible</title><desc id="' + id + '-d">No se han podido cargar los datos del Atlas, así que no se dibuja el corte.</desc>' +
        '<text x="14" y="34" class="f-peq f-suave">No se han podido cargar los datos del Atlas.</text></svg>';
    }
    var CORTE = 3.5, A = 4.5, B = 2.5, x0 = m ? 148 : 170, x1 = m ? 306 : 500;
    var T = D.taxones.filter(function (t) { return t.desde > B && t.hasta < A; });
    var X = function (ma) { return x0 + (A - ma) / (A - B) * (x1 - x0); };
    T.sort(function (a, b) { return b.desde - a.desde; });
    var filas = '', nombres = [], alto = 18, y0 = 34;
    T.forEach(function (t, i) {
      // Mismo criterio que la acción «corte» de la guía: el rango incluye el momento.
      var y = y0 + i * (alto + 4), cruza = t.desde >= CORTE && t.hasta <= CORTE;
      var partes = t.n.split(' '), corto = (partes.length > 1 ? (partes[0] === 'Ardipithecus' ? 'Ar.' : partes[0].charAt(0) + '.') + ' ' + partes.slice(1).join(' ') : t.n) + (t.debatido ? ' (?)' : '');
      if (cruza) nombres.push(t.n + (t.debatido ? ', en debate' : ''));
      filas += '<text x="' + (x0 - 8) + '" y="' + (y + 13) + '" text-anchor="end" class="f-peq' + (cruza ? ' f-neg' : ' f-suave') + '" font-style="italic">' + corto + '</text>' +
        '<rect x="' + X(Math.min(t.desde, A)) + '" y="' + y + '" width="' + Math.max(3, X(Math.max(t.hasta, B)) - X(Math.min(t.desde, A))) + '" height="' + alto + '" rx="3" class="' + (cruza ? 'f-g3 f-cruza' : 'f-g1 f-borde') + '"/>';
    });
    var cruzan = nombres.length;
    var yF = y0 + T.length * (alto + 4) + 6, marcas = '';
    [4.5, 4.0, 3.5, 3.0, 2.5].forEach(function (m) {
      marcas += '<line x1="' + X(m) + '" y1="' + yF + '" x2="' + X(m) + '" y2="' + (yF + 5) + '" class="f-eje"/>' +
        '<text x="' + X(m) + '" y="' + (yF + 19) + '" text-anchor="middle" class="f-peq f-suave">' + String(m).replace('.', ',') + '</text>';
    });
    return '' +
      '<svg viewBox="0 0 520 ' + (yF + 46) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Entradas del Atlas cuyo rango incluye hace 3,5 millones de años</title>' +
      '<desc id="' + id + '-d">Barras de las entradas de homininos del Atlas cuyo registro cae, al menos en parte, entre 4,5 y 2,5 millones de años; las que se salen de la ventana se cortan en su borde. Una línea vertical marca 3,5 millones de años y la cruzan ' + cruzan + ' barras, destacadas en color: ' + nombres.join('; ') + '. El signo de interrogación tras un nombre marca una atribución en debate.</desc>' +
      filas +
      '<line x1="' + X(CORTE) + '" y1="20" x2="' + X(CORTE) + '" y2="' + yF + '" class="f-corte-halo"/>' +
      '<line x1="' + X(CORTE) + '" y1="20" x2="' + X(CORTE) + '" y2="' + yF + '" class="f-corte"/>' +
      '<text x="' + X(CORTE) + '" y="14" text-anchor="middle" class="f-peq f-acento f-neg">3,5 Ma: ' + cruzan + ' entradas</text>' +
      '<line x1="' + x0 + '" y1="' + yF + '" x2="' + x1 + '" y2="' + yF + '" class="f-eje"/>' + marcas +
      (m ? '<text x="314" y="' + (yF + 40) + '" text-anchor="end" class="f-peq f-suave">millones de años (Ma), escala lineal</text>' :
      '<text x="' + x1 + '" y="' + (yF + 38) + '" text-anchor="end" class="f-peq f-suave">millones de años (Ma) · escala lineal en esta ventana</text>') +
      '</svg>';
  }

  /* ── Figuras por página ────────────────────────────────────────────── */

  var FIGURAS = {
    'metodos.html': [
      {
        id: 'fig-horquilla', ancla: '#datacion', svg: svgHorquilla,
        titulo: 'Cómo se acota la edad de un fósil entre dos capas volcánicas',
        lectura: 'Lea la columna de abajo arriba: en una secuencia sin alterar, cada capa se depositó después de la que tiene debajo. El fósil está entre dos tobas datadas, de modo que la de abajo marca su edad máxima y la de arriba, su edad mínima.',
        muestra: 'La lógica de la superposición y la horquilla de edad que proporcionan dos niveles volcánicos datados. Esos niveles son los que suelen fechar el potasio-argón y el argón-argón.',
        noMuestra: 'El margen de error de cada fecha ni los procesos que pueden alterar la secuencia: la bioturbación o el transporte pueden sacar un resto del nivel en que se depositó, y los pliegues o las fallas pueden invertir el orden de las capas. Recuerde, además, que el método no fecha el hueso, sino las tobas que lo encierran.',
        nota: 'Esquema ilustrativo: las capas y las cifras son hipotéticas.',
        fuentes: ['deinoRenneSwisher1998', 'woldegabriel2009']
      },
      {
        id: 'fig-reloj', ancla: '#datacion', svg: svgReloj,
        titulo: 'El reloj radiactivo: qué queda tras cada periodo de semidesintegración',
        lectura: 'Cada barra es la misma muestra en un momento distinto. La parte inferior, de color intenso, es el isótopo original que queda; la superior, de color suave, es el isótopo resultante, que se ha ido acumulando. En cada periodo se desintegra la mitad de lo que quedaba.',
        muestra: 'Por qué la proporción entre el isótopo original y el resultante permite estimar el tiempo transcurrido: la desintegración sigue un ritmo constante y conocido.',
        noMuestra: 'La duración del periodo, que es distinta para cada isótopo, ni las particularidades de cálculo y de laboratorio de cada método.',
        nota: 'Esquema ilustrativo: las proporciones son las de cualquier desintegración radiactiva, sin escala de años.',
        fuentes: ['deinoRenneSwisher1998']
      },
      {
        id: 'fig-tafonomia', ancla: '#tafonomia', svg: svgTafonomia,
        titulo: 'De la muerte al hallazgo: los procesos que estudia la tafonomía',
        lectura: 'Siga las flechas del 1 al 6. Cada etapa puede borrar, desplazar o modificar parte de la información que el resto guardaba sobre el organismo.',
        muestra: 'La sucesión de procesos (descomposición, transporte, enterramiento, fosilización y hallazgo) que separan un organismo vivo del resto que llega al laboratorio.',
        noMuestra: 'Que no todos los restos pasan por todas las etapas ni en el mismo orden, ni cuánto tiempo dura cada una.',
        nota: 'Esquema ilustrativo: secuencia de manual. Blasco (2022) presenta la disciplina y los agentes que alteran los restos.',
        fuentes: ['blasco2022']
      },
      {
        id: 'fig-equifinalidad', ancla: '#tafonomia', svg: svgEquifinalidad,
        titulo: 'Equifinalidad: marcas parecidas que no tienen la misma causa',
        lectura: 'Compare los dos huesos: las estrías se parecen, pero una procede de un corte intencionado y la otra, del pisoteo. Una sola marca no basta para decidir.',
        muestra: 'El límite principal de la tafonomía: procesos distintos pueden dejar huellas semejantes.',
        noMuestra: 'Los criterios concretos con que se distinguen las marcas en el laboratorio.',
        nota: 'Esquema ilustrativo. Blasco (2022) cita la clasificación experimental de marcas de corte, de dientes y de pisoteo.',
        fuentes: ['blasco2022']
      },
      {
        id: 'fig-flujo', ancla: '#adn', svg: svgFlujo,
        titulo: 'Lo que el ADN antiguo detecta mejor que la morfología: el flujo génico',
        lectura: 'Las líneas continuas son linajes; la flecha discontinua, genes que pasan de un linaje a otro. El ADN antiguo permitió detectar ese paso de los neandertales a los antepasados de las poblaciones actuales de <em>Homo sapiens</em> no africanas.',
        muestra: 'Que la evolución humana no fue solo un árbol que se ramifica: hubo mezcla entre linajes.',
        noMuestra: 'Las fechas, la proporción de genes heredada ni otros episodios de mezcla, como la ascendencia neandertal detectada después en poblaciones africanas, debida en parte a migraciones de vuelta a África (Chen et al., 2020).',
        nota: 'Esquema simplificado, sin escala temporal.',
        fuentes: ['green2010'],
        fuentesExtra: [['Chen, L., Wolf, A. B., Fu, W., Li, L., y Akey, J. M. (2020). Identifying and interpreting apparent Neanderthal ancestry in African individuals. Cell, 180(4), 677-687.e16.', '10.1016/j.cell.2020.01.012']]
      },
      {
        id: 'fig-convergencia', ancla: '#metodos', posicion: 'despues', svg: svgConvergencia,
        titulo: 'Por qué se combinan los métodos',
        lectura: 'Cada caja responde a una pregunta distinta. Cuando las tres respuestas encajan, la conclusión gana solidez; si una falla, hay que revisarla.',
        muestra: 'La idea de convergencia que expone la nota epistemológica del comienzo de este bloque.',
        noMuestra: 'Que en la práctica también intervienen la anatomía comparada, la geología o la arqueología, ni que pocas veces se dispone de los tres métodos para un mismo resto: el ADN antiguo, por ejemplo, solo se conserva en contextos favorables.',
        nota: 'Elaboración propia a partir de este bloque.',
        fuentes: []
      }
    ],
    'clima.html': [
      {
        id: 'fig-tres-hipotesis', ancla: '#variabilidad', svg: svgTresHipotesis,
        titulo: 'Tres maneras de explicar el papel del ambiente',
        lectura: 'Cada panel representa cómo cambia el ambiente con el tiempo según una hipótesis. Las dos primeras proponen un ambiente concreto o una tendencia única; la tercera, que lo decisivo fue la propia inestabilidad.',
        muestra: 'La diferencia entre las hipótesis de hábitat o de tendencia y la hipótesis de la selección por variabilidad.',
        noMuestra: 'Datos de ningún registro concreto ni cuál de las hipótesis es correcta: es un esquema para comparar razonamientos. La oscilación creciente resume la propuesta de 1998; Potts y Faith (2015) la precisan como una alternancia de fases de alta y baja variabilidad (figuras 3 y 4).',
        nota: 'Esquema ilustrativo, sin escala.',
        fuentes: ['potts1998ajpa', 'potts1998ea']
      },
      {
        id: 'fig-cobertura', ancla: '#variabilidad', svg: svgCobertura,
        titulo: 'Un dato de los paleosuelos: cuánta cubierta de árboles había donde vivieron los homininos',
        lectura: 'La barra va de un paisaje sin árboles (0 %) a un bosque cerrado (100 %). Los paleosuelos son suelos antiguos enterrados en los sedimentos. Sus isótopos del carbono permiten estimar la cobertura arbórea, porque los árboles y los arbustos (plantas C3) y las gramíneas tropicales (plantas C4) dejan en el suelo proporciones distintas de carbono-13. En la mayoría de los yacimientos estudiados, la cobertura quedó por debajo del 40 %: predominaban los paisajes abiertos.',
        muestra: 'Una estimación basada en mediciones, no un supuesto: en la mayoría de los yacimientos con homininos de las cuencas del Awash y del Omo-Turkana predominaron los ambientes abiertos a lo largo de los últimos seis millones de años.',
        noMuestra: 'Las diferencias entre periodos y entre yacimientos, que las hubo, ni los ambientes de otras regiones de África. Tampoco permite, por sí solo, elegir entre las hipótesis de la figura 1: indica qué paisaje predominaba en la mayoría de los yacimientos, no cuánto cambiaba ese paisaje de un milenio a otro.',
        nota: 'Umbrales tomados de la fuente; barra sin datos de yacimientos concretos. La relación con las hipótesis de la figura 1 es una lectura del Atlas, no de la fuente.',
        fuentes: [],
        fuentesExtra: [['Cerling, T. E., Wynn, J. G., Andanje, S. A., Bird, M. I., Korir, D. K., Levin, N. E., Mace, W., Macharia, A. N., Quade, J., y Remien, C. H. (2011). Woody cover and hominin environments in the past 6 million years. Nature, 476(7358), 51-56.', '10.1038/nature10306']]
      },
      {
        id: 'fig-alternancia', ancla: '#pulsos', svg: svgAlternancia,
        titulo: 'Fases de alta y baja variabilidad del clima',
        lectura: 'La curva representa un indicador del clima: oscila poco en unos tramos y mucho en otros (sombreados). Los triángulos son cambios evolutivos o técnicos; la mayoría cae en las fases sombreadas, pero no todos. Para simplificar, el esquema dibuja cambios de fase bruscos; en realidad, la amplitud cambia de forma gradual (figura 4).',
        muestra: 'La idea de que los cambios del registro tienden a concentrarse en los intervalos de mayor variabilidad.',
        noMuestra: 'Fechas reales ni una relación de causa: coincidir en el tiempo no demuestra que el clima provocara el cambio.',
        nota: 'Esquema ilustrativo, sin fechas.',
        fuentes: ['pottsFaith2015']
      },
      {
        id: 'fig-orbital', ancla: '#pulsos', svg: svgOrbital,
        titulo: 'Por qué alterna la variabilidad: los ciclos orbitales',
        lectura: 'La curva rápida es la insolación, es decir, la energía del Sol que llega a una latitud, que cambia con un ciclo orbital corto. La línea discontinua, la envolvente, marca su amplitud y sigue un ciclo más largo: cuando se ensancha, el clima varía mucho; cuando se estrecha, poco.',
        muestra: 'El mecanismo que modula las fases de alta y baja variabilidad: los ciclos orbitales de la insolación.',
        noMuestra: 'La duración de cada ciclo ni cómo responde a la insolación cada región, que no es igual en todas.',
        nota: 'Esquema ilustrativo, sin escala.',
        fuentes: ['pottsFaith2015']
      },
      {
        id: 'fig-conservacion', ancla: '#sesgo', svg: svgConservacion,
        titulo: 'El ambiente condiciona qué se conserva',
        lectura: 'Compare las dos zonas del paisaje: en la ladera, la erosión dispersa los restos; junto al lago, el sedimento los entierra pronto. Por eso hay más fósiles de ambientes con sedimentación.',
        muestra: 'Por qué el registro fósil no es una muestra fiel de todos los ambientes en que vivieron los homininos.',
        noMuestra: 'Otros factores de conservación, como la química del suelo, ni los casos de cuevas, que siguen reglas propias.',
        nota: 'Esquema ilustrativo de manual: contraste entre una zona de erosión y una de sedimentación. La fuente citada respalda la idea general del bloque, no este dibujo concreto.',
        fuentes: ['potts1998ajpa']
      }
    ],
    'territorio.html': [
      {
        id: 'fig-corpus-continentes', ancla: '.detalle', posicion: 'despues', suelta: true, svg: svgCorpusContinentes,
        titulo: 'Cuántas entradas del Atlas hay en cada continente',
        lectura: 'Cada barra suma las entradas del corpus cuya región principal está en ese continente; los colores separan tres grupos. Fíjese en qué grupo aparece en un solo continente y en cuáles se reparten.',
        muestra: 'El peso de África en el corpus y un dato que el mapa no deja ver de un vistazo: en este Atlas, <em>Australopithecus</em>, <em>Kenyanthropus</em> y <em>Paranthropus</em> solo aparecen en África. En Europa figuran hominoideos miocenos y entradas de <em>Homo</em>; en Asia, solo entradas de <em>Homo</em>.',
        noMuestra: 'Todos los fósiles conocidos: es el recuento de las entradas de este Atlas, que es una selección; por ejemplo, no incluye los hominoideos miocenos de Asia. Tampoco muestra la distribución más amplia de algunas especies, que el mapa indica en el detalle. Dmanisi (Georgia), en el Cáucaso meridional, se cuenta en Asia.',
        nota: 'Recuento calculado a partir de los datos del propio Atlas (datos.js), que siguen la compilación de Wood y Boyle (2016) y los estudios primarios de la línea del tiempo.',
        fuentes: ['woodBoyle2016']
      },
      {
        id: 'fig-rift', ancla: '#fig-corpus-continentes', posicion: 'despues', suelta: true, svg: svgRift,
        titulo: 'Por qué tantos hallazgos proceden del Rift oriental',
        lectura: 'Siga los números: la fosa acumula sedimentos que entierran los restos (1), los volcanes intercalan tobas que permiten acotar su edad (2) y las fallas y la erosión acaban exponiendo esas capas en superficie (3).',
        muestra: 'Tres condiciones geológicas que se dan juntas en el Rift oriental: enterramiento, materiales datables y exposición. Por eso allí se encuentran y se datan muchos fósiles.',
        noMuestra: 'Que los homininos vivieran solo allí: donde faltan estas condiciones, los restos se conservan o se encuentran menos, y la falta de fósiles en una región no prueba que allí no vivieran poblaciones. Tampoco muestra que la búsqueda se ha concentrado en el Rift y en las cuevas sudafricanas, ni representa esas cuevas kársticas, donde los restos suelen conservarse en brechas cementadas, sin tobas volcánicas que datar.',
        nota: 'Esquema ilustrativo de manual. Las fuentes citadas documentan tobas datadas en yacimientos del Rift; no describen este dibujo concreto.',
        fuentes: ['woldegabriel2009', 'deinoRenneSwisher1998']
      }
    ],
    'parentesco.html': [
      {
        id: 'fig-escalera-arbusto', ancla: '#relaciones', posicion: 'despues', suelta: true, svg: svgEscaleraArbusto,
        titulo: 'Escalera o arbusto: dos imágenes de la evolución humana',
        lectura: 'A la izquierda, la imagen popular: cada forma sustituye a la anterior. A la derecha, la que muestra el registro: ramas que conviven, muchas que se extinguen y una sola que llega hasta hoy. La línea discontinua corta cuatro ramas a la vez.',
        muestra: 'Por qué el diagrama de este bloque es ramificado: varias especies de homininos vivieron al mismo tiempo, y la evolución humana no fue una sucesión lineal.',
        noMuestra: 'Qué especie corresponde a cada rama ni cuándo vivió: es un esquema para comparar dos maneras de pensar, no un árbol de especies reales. En este esquema la altura sí es tiempo (abajo, lo más antiguo; arriba, hoy); en un cladograma (figura 2) no lo es, y en el diagrama del bloque el tiempo corre de izquierda (antiguo) a derecha (reciente).',
        nota: 'Esquema ilustrativo, sin escala.',
        fuentes: ['woodBoyle2016']
      },
      {
        id: 'fig-cladograma', ancla: '#fig-escalera-arbusto', posicion: 'despues', suelta: true, svg: svgCladograma,
        titulo: 'Cómo se lee un cladograma',
        lectura: 'Lea el árbol desde abajo. Cada nodo representa un antepasado común. Dos grupos son más parientes cuanto más reciente es el nodo que comparten: C y D lo son más entre sí que con B, y B, C y D lo son más entre sí que con A. La marca señala un rasgo derivado que solo C y D comparten, que es el tipo de rasgo que permite agrupar.',
        muestra: 'Las piezas para leer cualquier árbol de parentesco: nodos, grupos hermanos y rasgos derivados compartidos. El diagrama de este bloque es más sencillo: agrupa las entradas por afinidades y no dibuja nodos.',
        noMuestra: 'Tiempo: a diferencia de la figura 1, la altura de las ramas no indica edades. Tampoco que una punta descienda de otra: las puntas son parientes, no antepasados unas de otras.',
        nota: 'Esquema de manual con grupos genéricos (A, B, C y D), sin especies reales.',
        fuentes: [],
        fuentesExtra: [['Gregory, T. R. (2008). Understanding evolutionary trees. Evolution: Education and Outreach, 1(2), 121-137.', '10.1007/s12052-008-0035-x']]
      },
      {
        id: 'fig-bipedismo', ancla: '#fig-cladograma', posicion: 'despues', suelta: true, svg: svgBipedismo,
        titulo: 'Cómo se reconoce el bipedismo en el esqueleto',
        lectura: 'Compare cada fila de izquierda a derecha. En un bípedo, el cráneo se apoya sobre la columna, con el foramen magnum (el agujero de la base del cráneo por el que pasa la médula) adelantado y debajo (1), la pelvis sostiene el tronco erguido (2), el fémur se inclina hacia dentro y acerca la rodilla al centro del cuerpo (3) y el pie, con el dedo gordo alineado y un arco, empuja al caminar (4; en la huella, el borde interno se curva hacia dentro porque el arco no apoya).',
        muestra: 'Los rasgos con que se identifica el bipedismo en los fósiles, aunque solo se conserve una parte del esqueleto: por eso un fémur o un fragmento de la base del cráneo pueden bastar para plantear si una especie caminaba erguida.',
        noMuestra: 'Que estos rasgos aparecieran a la vez: los primeros homininos combinan rasgos de bípedo con otros de trepador, y su forma de caminar se discute (el arco del pie, por ejemplo, se debate en <em>Australopithecus afarensis</em>). Tampoco reproduce la anatomía real: es un esquema, y exagera algo la inclinación del fémur para que se vea. La línea de la columna indica la postura, no se deduce solo de la posición del agujero. Ni que descendamos del chimpancé: es un pariente actual, no un antepasado (véase la figura 2).',
        nota: 'Esquema simplificado. Las fuentes revisan estos rasgos en el registro fósil.',
        fuentes: [],
        fuentesExtra: [
          ['Russo, G. A., y Kirk, E. C. (2013). Foramen magnum position in bipedal mammals. Journal of Human Evolution, 65(5), 656-670.', '10.1016/j.jhevol.2013.07.007'],
          ['Ward, C. V. (2002). Interpreting the posture and locomotion of Australopithecus afarensis: Where do we stand? American Journal of Physical Anthropology, 119(S35), 185-215.', '10.1002/ajpa.10185'],
          ['Harcourt-Smith, W. E. H., y Aiello, L. C. (2004). Fossils, feet and the evolution of human bipedal locomotion. Journal of Anatomy, 204(5), 403-416.', '10.1111/j.0021-8782.2004.00296.x'],
          ['Miller, C. K., y DeSilva, J. M. (2024). A review of the distal femur in Australopithecus. Evolutionary Anthropology, 33(1), e22012.', '10.1002/evan.22012'],
          ['Gruss, L. T., y Schmitt, D. (2015). The evolution of the human pelvis: Changing adaptations to bipedalism, obstetrics and thermoregulation. Philosophical Transactions of the Royal Society B: Biological Sciences, 370(1663), 20140063.', '10.1098/rstb.2014.0063']
        ]
      }
    ],
    'cronologia.html': [
      {
        id: 'fig-leer-barra', ancla: '.criterio', posicion: 'despues', suelta: true, svg: svgLeerBarra,
        titulo: 'Cómo leer una barra',
        lectura: 'En la mayoría de las entradas, la barra va del fósil más antiguo al más reciente que recoge el Atlas. Cuando solo hay un fósil fechado, la barra es el margen de esa fecha o un rango de compilación: lo dice su ficha al pulsar la barra. La franja inferior dice qué se fechó (la leyenda de encima distingue la lisa, la rayada y la punteada); el color de la barra indica el grupo, y la marca ◂, una edad mínima.',
        muestra: 'Que una barra resume un registro fósil, no la vida de una especie (salvo en <em>Homo sapiens</em>, que llega al presente porque es una especie viva): es probable que la especie apareciera antes y desapareciera después de sus primeros y últimos fósiles conocidos.',
        noMuestra: 'Cuánto antes apareció ni cuánto después desapareció: eso no se puede leer en la barra. Tampoco que la especie viviera en todo el territorio durante todo ese tiempo.',
        nota: 'Esquema de lectura de esta línea del tiempo.',
        fuentes: []
      },
      {
        id: 'fig-corte', ancla: '#fig-leer-barra', posicion: 'despues', suelta: true, svg: svgCorte,
        titulo: 'Un corte en el tiempo, resuelto: hace 3,5 millones de años',
        lectura: 'Siga la línea vertical: cada barra de color que la cruza (o empieza en ella) es una entrada cuyo rango incluye ese momento, aunque no haya un fósil fechado justo en 3,5 Ma. Las barras en gris son de la misma ventana, pero su registro termina antes de 3,5 Ma o empieza después. El signo (?) tras el nombre marca una atribución en debate. Después, haga usted los cortes de 1,9 Ma y 60 ka que propone la guía.',
        muestra: 'Que, según la clasificación que sigue el Atlas, hace 3,5 millones de años había varias entradas a la vez, de <em>Australopithecus</em> y de <em>Kenyanthropus</em>. Aunque varias se debaten, en el Afar hay pruebas de al menos dos formas contemporáneas. Es un indicio de que la evolución humana no fue una sucesión de una especie tras otra; los cortes de la guía permiten comprobarlo con otros grupos.',
        noMuestra: 'Que todas sean especies seguras: varias de esas atribuciones se debaten, y el número cambia según la clasificación que se adopte y según el redondeo de las fechas (dos barras empiezan justo en 3,5 Ma y la de <em>A. prometheus</em> se queda a 0,01 Ma). Tampoco que se encontraran: coincidir en el tiempo no prueba que hubiera contacto. Unas proceden de regiones alejadas (Chad, Turkana) y otras comparten región (<em>A. afarensis</em> y <em>A. deyiremeda</em>, en el Afar); solo la estratigrafía de cada yacimiento permite saber si coincidieron en el mismo lugar (véase <a href="territorio.html">Territorio</a>).',
        nota: 'Recuento calculado a partir de datos.js en el momento de abrir la página.',
        fuentes: ['woodBoyle2016'],
        fuentesExtra: [
          ['Haile-Selassie, Y., Gibert, L., Melillo, S. M., Ryan, T. M., Alene, M., Deino, A., Levin, N. E., Scott, G., y Saylor, B. Z. (2015). New species from Ethiopia further expands Middle Pliocene hominin diversity. Nature, 521(7553), 483-488.', '10.1038/nature14448']
        ]
      }
    ]
  };

  /* ── Versiones para el teléfono (24-12-2026) ─────────────────────────
     Los esquemas anchos (520 unidades) quedaban en el teléfono con letra de unos 10 px y había que desplazarlos.
     Cada uno tiene aquí un dibujo de 320 unidades con los mismos elementos y textos; el nombre accesible, la
     descripción y las flechas se toman de la versión ancha, para que no haya dos redacciones. */
  function T(x, y, s, clase, ancla) { return '<text x="' + x + '" y="' + y + '"' + (ancla ? ' text-anchor="' + ancla + '"' : '') + ' class="' + (clase || 'f-peq') + '">' + s + '</text>'; }
  function lineas(x, y, l, clase, ancla) { return l.map(function (s, i) { return T(x, y + i * 17, s, clase, ancla); }).join(''); }
  var S = 'f-peq f-suave', M = 'middle';
  var MOVIL = {
    'fig-horquilla': [340, function (id) {
      return '<line x1="26" y1="300" x2="26" y2="42" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
        '<text x="14" y="171" class="' + S + '" transform="rotate(-90 14 171)" text-anchor="middle">más reciente hacia arriba</text>' +
        '<rect x="42" y="30" width="86" height="50" class="f-sed2"/><rect x="42" y="80" width="86" height="28" fill="url(#' + id + '-toba)" class="f-borde"/>' +
        '<rect x="42" y="108" width="86" height="94" class="f-sed1"/><rect x="42" y="202" width="86" height="28" fill="url(#' + id + '-toba)" class="f-borde"/>' +
        '<rect x="42" y="230" width="86" height="70" class="f-sed3"/><rect x="42" y="30" width="86" height="270" class="f-contorno"/>' +
        huesoLargo(85, 156, 62, -8, 1.1) +
        T(138, 60, 'sedimentos posteriores', S) + '<text x="138" y="96" class="f-peq"><tspan class="f-neg">Toba B</tspan> · 1,5 Ma</text>' + T(138, 113, 'edad mínima', S) +
        T(138, 146, 'Nivel del fósil:') + T(138, 164, 'entre 1,5 y 1,8 Ma', 'f-peq f-acento f-neg') +
        '<text x="138" y="215" class="f-peq"><tspan class="f-neg">Toba A</tspan> · 1,8 Ma</text>' + T(138, 232, 'edad máxima', S) + T(138, 270, 'sedimentos anteriores', S) +
        '<path d="M272 94 q10 0 10 10 v42 q0 10 10 10 q-10 0 -10 10 v42 q0 10 -10 10" class="f-llave"/>' +
        lineas(6, 318, ['Esquema ilustrativo, valores hipotéticos', 'Ma: millones de años'], S);
    }],
    'fig-reloj': [330, function () {
      var o = '', b = 262, h = 180;
      ['100 %', '50 %', '25 %', '12,5 %', '6,25 %'].forEach(function (p, n) {
        var x = 12 + n * 62, q = h * Math.pow(.5, n);
        o += '<rect x="' + x + '" y="' + (b - h) + '" width="46" height="' + (h - q) + '" class="f-hijo"/><rect x="' + x + '" y="' + (b - q) + '" width="46" height="' + q + '" class="f-padre"/>' +
          '<rect x="' + x + '" y="' + (b - h) + '" width="46" height="' + h + '" class="f-contorno"/>' + T(x + 23, b - h - 7, p, 'f-peq f-neg f-acento', M) + T(x + 23, b + 20, n, 'f-rot', M);
      });
      return o + '<line x1="4" y1="262" x2="316" y2="262" class="f-eje"/>' + lineas(160, 302, ['periodos de semidesintegración', 'transcurridos'], S, M) +
        '<rect x="12" y="6" width="14" height="14" class="f-padre"/>' + T(32, 18, 'isótopo original que queda (%)') + '<rect x="12" y="28" width="14" height="14" class="f-hijo f-borde"/>' + T(32, 40, 'isótopo resultante');
    }],
    'fig-tafonomia': [520, function (id) {
      var o = '';
      [['Muerte', 'el organismo muere'], ['Descomposición', 'se pierden los tejidos blandos;', 'los carroñeros pueden dispersar huesos'], ['Transporte', 'el agua o la gravedad desplazan los restos'], ['Enterramiento', 'el sedimento cubre los restos'], ['Fosilización', 'los minerales alteran o sustituyen el hueso'], ['Hallazgo', 'la erosión los expone;', 'se excavan y se registran']].forEach(function (p, i) {
        var y = 4 + i * 80, a = p[2] ? 66 : 54;
        o += '<rect x="2" y="' + y + '" width="316" height="' + a + '" rx="10" class="f-caja"/><circle cx="20" cy="' + (y + 17) + '" r="11" class="f-num"/>' + T(20, y + 22, i + 1, 'f-peq f-sobre f-neg', M) +
          T(38, y + 22, p[0], 'f-rot f-neg') + T(12, y + 42, p[1], S) + (p[2] ? T(12, y + 57, p[2], S) : '') +
          (i < 5 ? '<line x1="160" y1="' + (y + a + 1) + '" x2="160" y2="' + (y + 76) + '" class="f-eje" marker-end="url(#' + id + '-fl)"/>' : '');
      });
      return o + lineas(160, 496, ['En cada etapa puede perderse,', 'moverse o alterarse información'], 'f-peq f-acento f-neg', M);
    }],
    'fig-equifinalidad': [262, function () {
      var h = function (x) { return huesoLargo(x, 92, 124, 0, 1.8) + '<path transform="translate(' + x + ' 92)" d="M-20 -8 l8 16 M-11 -8 l8 16 M-2 -8 l8 16 M7 -8 l8 16" class="f-estria"/>'; };
      return lineas(74, 22, ['Corte con', 'herramienta'], 'f-rot f-neg', M) + lineas(246, 22, ['Pisoteo sobre', 'sedimento'], 'f-rot f-neg', M) + h(72) + h(248) +
        '<circle cx="160" cy="92" r="14" class="f-num"/>' + T(160, 98, '?', 'f-rot f-sobre f-neg', M) + T(160, 146, 'Marcas semejantes, causas distintas', 'f-rot', M) +
        lineas(160, 174, ['Para decidir hacen falta más datos:', 'la forma de cada marca, su posición en', 'el hueso y el resto del conjunto.'], S, M) + T(6, 250, 'Esquema ilustrativo', S);
    }],
    'fig-flujo': [290, function (id) {
      return '<path d="M8 150 H92 V60 H196" class="f-rama"/><path d="M92 150 V200 H146 V170 H196 M146 200 V236 H196" class="f-rama"/>' +
        lineas(4, 122, ['antepasado', 'común'], S) + T(204, 62, 'Neandertales', 'f-peq f-neg') + T(204, 79, 'linaje extinto', S) + lineas(204, 166, ['Poblaciones', 'no africanas']) + lineas(204, 232, ['Poblaciones', 'africanas']) +
        '<text x="34" y="222" class="' + S + '" font-style="italic">Homo sapiens</text><path d="M172 64 C 182 110, 178 140, 180 160" class="f-flujo" marker-end="url(#' + id + '-fl)"/>' +
        lineas(104, 102, ['flujo', 'génico'], 'f-rot f-acento f-neg') + T(4, 282, 'Esquema sin escala temporal ni proporciones', S);
    }],
    'fig-convergencia': [250, function (id) {
      var o = '';
      [['Datación', '¿cuándo?'], ['Tafonomía', '¿cómo', 'llegó ahí?'], ['ADN antiguo', '¿qué relación', 'genética?']].forEach(function (c, i) {
        var x = 2 + i * 107;
        o += '<rect x="' + x + '" y="6" width="102" height="70" rx="10" class="f-caja"/>' + T(x + 51, 28, c[0], 'f-peq f-neg', M) + lineas(x + 51, 48, c.slice(1), S, M) +
          '<line x1="' + (x + 51) + '" y1="80" x2="' + [110, 160, 210][i] + '" y2="154" class="f-eje" marker-end="url(#' + id + '-fl)"/>';
      });
      return o + '<rect x="40" y="162" width="240" height="66" rx="12" class="f-meta"/>' + T(160, 190, 'Conclusión más sólida', 'f-rot f-sobre f-neg', M) + T(160, 212, 'pero siempre revisable', 'f-peq f-sobre', M);
    }],
    'fig-tres-hipotesis': [324, function () {
      var osc = 'M10 0', i, a;
      for (i = 0; i <= 26; i++) { a = 4 + i * 1.1; osc += ' L' + (10 + i * 5) + ' ' + (i % 2 ? a : -a).toFixed(1); }
      return [['Hábitat fijo', 'un paisaje concreto', 'M10 0 H140'], ['Tendencia', 'más frío o más árido', 'M10 -26 C 50 -18, 95 8, 140 24'], ['Variabilidad', 'oscilación creciente', osc]].map(function (p, i) {
        var y = 4 + i * 94;
        return '<rect x="2" y="' + y + '" width="150" height="84" rx="10" class="f-caja"/><path d="' + p[2] + '" class="f-curva" transform="translate(0 ' + (y + 38) + ')"/><line x1="10" y1="' + (y + 75) + '" x2="142" y2="' + (y + 75) + '" class="f-eje"/>' +
          T(164, y + 38, p[0], 'f-rot f-neg') + T(164, y + 58, p[1], S);
      }).join('') + lineas(4, 300, ['El eje horizontal es el tiempo.', 'Esquema sin escala.'], S);
    }],
    'fig-cobertura': [240, function () {
      return '<path d="M12 62 q0 -12 12 -12 H62 q12 0 12 -12 q0 12 12 12 H120 q12 0 12 12" class="f-llave"/>' + T(6, 24, 'la mayoría de los yacimientos', 'f-rot f-acento f-neg') +
        '<rect x="12" y="74" width="120" height="44" class="f-abierto"/><rect x="132" y="74" width="120" height="44" class="f-arbolado"/><rect x="252" y="74" width="60" height="44" class="f-bosque"/><rect x="12" y="74" width="300" height="44" class="f-contorno"/>' +
        T(72, 101, 'abierto', 'f-peq f-neg', M) + T(192, 101, 'arbolado', 'f-peq f-neg', M) + T(282, 101, 'bosque', 'f-peq f-sobre f-neg', M) +
        T(4, 138, '0 %') + T(132, 138, '40 %', '', M) + T(252, 138, '80 %', '', M) + T(318, 138, '100 %', '', 'end') +
        lineas(160, 162, ['proporción del suelo cubierta', 'por árboles y arbustos'], S, M) + lineas(4, 212, ['Cuencas del Awash y del Omo-Turkana:', 'isótopos del carbono de unos 1300 paleosuelos'], S);
    }],
    'fig-alternancia': [272, function (id) {
      var d = 'M8 124', i, x, a, o = '';
      for (i = 0; i <= 74; i++) { x = i * 4; a = x < 36 ? 8 : x < 104 ? 34 : x < 160 ? 9 : x < 234 ? 38 : 10; d += ' L' + (8 + x) + ' ' + (124 + (i % 2 ? a : -a)); }
      [48, 84, 132, 186, 212].forEach(function (m) { o += '<path d="M' + (8 + m - 7) + ' 200 l7 -12 l7 12 z" class="f-marca"/>'; });
      return '<rect x="44" y="40" width="68" height="164" class="f-sombra"/><rect x="168" y="40" width="74" height="164" class="f-sombra"/>' + T(143, 28, 'fases de alta variabilidad', 'f-peq f-acento f-neg', M) +
        '<path d="' + d + '" class="f-curva"/>' + o + '<line x1="8" y1="210" x2="308" y2="210" class="f-eje" marker-end="url(#' + id + '-fl)"/>' + T(312, 230, 'tiempo', S, 'end') +
        '<path d="M6 252 l7 -12 l7 12 z" class="f-marca"/>' + lineas(28, 250, ['aparición o desaparición de un linaje,', 'o innovación técnica']);
    }],
    'fig-orbital': [250, function () {
      var d = '', a = '', b = '', i, x, e;
      for (i = 0; i <= 240; i++) {
        x = 8 + i * 1.267; e = 14 + 34 * (.5 - .5 * Math.cos(i / 240 * 4 * Math.PI));
        d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (110 - e * Math.sin(i / 240 * 28 * Math.PI)).toFixed(1); a += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (110 - e).toFixed(1); b += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (110 + e).toFixed(1);
      }
      return '<path d="' + a + '" class="f-envolvente"/><path d="' + b + '" class="f-envolvente"/><path d="' + d + '" class="f-curva"/>' + T(4, 20, 'insolación', S) +
        T(160, 46, 'envolvente estrecha: poca variación', S, M) + lineas(84, 180, ['envolvente ancha:', 'mucha variación'], 'f-peq f-acento f-neg', M) + lineas(4, 226, ['El eje horizontal es el tiempo.', 'Esquema sin escala.'], S);
    }],
    'fig-conservacion': [262, function (id) {
      return T(4, 20, 'Ladera', 'f-rot f-neg') + lineas(4, 40, ['la erosión arrastra', 'los restos: rara vez', 'se conservan'], S) + T(172, 20, 'Orilla de un lago', 'f-rot f-neg') + lineas(172, 40, ['el sedimento los', 'cubre: se conservan', 'mejor'], S) +
        '<path d="M0 104 C 55 98, 105 122, 154 154 H320 V240 H0 Z" class="f-suelo"/><path d="M154 154 C 185 174, 290 174, 320 164 V154 Z" class="f-agua"/><path d="M154 154 C 197 184, 283 190, 320 183 V206 C 270 210, 197 206, 154 176 Z" class="f-lodo"/>' +
        huesoLargo(70, 116, 32, 16, .8) + '<path d="M88 126 c 10 6 20 12 30 22" class="f-eje" marker-end="url(#' + id + '-fl)"/>' + huesoLargo(240, 192, 32, -4, .8) + T(4, 256, 'Esquema ilustrativo', S);
    }],
    'fig-corpus-continentes': [336, function (id, ancho) {
      // Mismo recuento que la versión ancha: se leen sus barras y se reescalan (330 unidades pasan a 230).
      var o = '', k = 230 / 330, y;
      ancho.replace(/<rect x="([\d.]+)" y="(\d+)" width="([\d.]+)" height="36" class="([^"]+)"\/>/g, function (_, x, y0, w, c) { o += '<rect x="' + (62 + (x - 96) * k) + '" y="' + y0 + '" width="' + w * k + '" height="36" class="' + c + '"/>'; return ''; });
      ancho.replace(/<text x="([\d.]+)" y="(\d+)" (?:text-anchor="(\w+)" )?class="([^"]+)">(África|Europa|Asia|\d+)<\/text>/g, function (_, x, y0, an, c, s) { o += /\d/.test(s) ? T(62 + (x - 96) * k + (an ? 0 : 2), y0, s, c, an) : T(56, y0, s, 'f-peq f-neg', 'end'); return ''; });
      y = 212;
      return o + '<rect x="6" y="212" width="14" height="14" class="f-g1"/>' + T(28, 224, 'Hominoideos miocenos y formas basales') + '<rect x="6" y="234" width="14" height="14" class="f-g2"/><g font-style="italic">' + T(28, 246, 'Australopithecus, Kenyanthropus') + '</g><text x="28" y="263" class="f-peq">y <tspan font-style="italic">Paranthropus</tspan></text>' +
        '<rect x="6" y="272" width="14" height="14" class="f-g3"/><g font-style="italic">' + T(28, 284, 'Homo') + '</g>' + lineas(6, 310, ['Recuento de las entradas de este Atlas,', 'no de todos los fósiles conocidos'], S);
    }],
    'fig-rift': [356, function (id, ancho) {
      // El corte se toma de la versión ancha, reducido; números y textos conservan su tamaño.
      var dib = ancho.slice(ancho.indexOf('</desc>') + 7).replace(/<circle[\s\S]*$/, ''), n = function (x, y, s) { return '<circle cx="' + x + '" cy="' + y + '" r="11" class="f-num"/>' + T(x, y + 5, s, 'f-peq f-sobre f-neg', M); };
      return '<g transform="translate(0 -8) scale(.6154)">' + dib + '</g>' + n(160, 105, 1) + n(274, 84, 2) + n(41, 50, 3) +
        [['1', 'La fosa se hunde y acumula sedimentos,', 'a menudo bajo un lago.'], ['2', 'Los volcanes intercalan tobas,', 'que se pueden datar.'], ['3', 'Las fallas y la erosión exponen', 'capas antiguas.']].map(function (l, i) { return n(14, 180 + i * 48, l[0]) + lineas(32, 177 + i * 48, l.slice(1)); }).join('') + T(4, 340, 'Esquema ilustrativo, sin escala', S);
    }],
    'fig-escalera-arbusto': [292, function (id, ancho) {
      var dib = ancho.slice(ancho.indexOf('</defs>') + 7).replace('</svg>', '').replace(/<text[\s\S]*?<\/text>/g, '').replace(/<line x1="236"[^>]*>/, '').replace(/<circle cx="412"[^>]*>/, '');
      return T(78, 20, 'Escalera', 'f-rot f-neg', M) + lineas(78, 40, ['una forma', 'sustituye a otra'], S, M) + T(240, 20, 'Arbusto', 'f-rot f-neg', M) + lineas(240, 40, ['ramas que conviven', 'y se extinguen'], S, M) +
        '<g transform="translate(0 40) scale(.6154)">' + dib + '</g>' + T(257, 78, 'hoy') +
        '<line x1="6" y1="220" x2="36" y2="220" class="f-envolvente"/>' + T(44, 224, 'un mismo momento', S) + '<circle cx="21" cy="244" r="5" class="f-fin"/>' + T(44, 248, 'rama extinta', S) + T(6, 280, 'Esquema sin escala', S);
    }],
    'fig-cladograma': [334, function () {
      return lineas(4, 18, ['C y D son grupos hermanos; B es pariente', 'más cercano de C y D que A.'], S) +
        '<path d="M130 250 L24 80 M130 250 L236 80 M161 200 L96 80 M198 141 L168 80" class="f-rama"/><circle cx="130" cy="250" r="7" class="f-num"/><circle cx="161" cy="200" r="7" class="f-num"/><circle cx="198" cy="141" r="7" class="f-num"/>' +
        '<rect x="168" y="167" width="24" height="8" class="f-marca" transform="rotate(-58 180 171)"/>' + [['A', 24], ['B', 96], ['C', 168], ['D', 236]].map(function (p) { return T(p[1], 68, p[0], 'f-rot f-neg', M); }).join('') +
        lineas(212, 138, ['antepasado', 'de C y D']) + lineas(196, 184, ['rasgo derivado', 'compartido'], 'f-peq f-acento f-neg') + lineas(144, 252, ['nodo: antepasado', 'común de todos']) + lineas(4, 306, ['Girar las ramas sobre un nodo', 'no cambia el parentesco.'], S);
    }],
    'fig-bipedismo': [640, function (id) { return svgBipedismo(id, true); }],
    'fig-corte': [0, function (id) { var s = svgCorte(id, true); return s.slice(s.indexOf('</desc>') + 7, s.lastIndexOf('</svg>')); }],
    'fig-leer-barra': [286, function (id) {
      return '<line x1="8" y1="110" x2="62" y2="110" class="f-envolvente"/><line x1="258" y1="110" x2="312" y2="110" class="f-envolvente"/><rect x="62" y="92" width="196" height="36" rx="5" class="f-g2 f-borde"/><rect x="62" y="122" width="196" height="6" class="f-g3"/>' +
        '<line x1="62" y1="62" x2="62" y2="86" class="f-eje" marker-end="url(#' + id + '-fl)"/><line x1="258" y1="62" x2="258" y2="86" class="f-eje" marker-end="url(#' + id + '-fl)"/>' +
        lineas(4, 18, ['registro', 'más antiguo'], 'f-peq f-neg') + T(4, 52, 'el fósil de más edad', S) + lineas(316, 18, ['registro', 'más reciente'], 'f-peq f-neg', 'end') + T(316, 52, 'el fósil de menos edad', S, 'end') +
        '<line x1="160" y1="164" x2="160" y2="135" class="f-eje" marker-end="url(#' + id + '-fl)"/>' + T(160, 182, 'franja inferior: qué se fechó', 'f-peq f-neg', M) + lineas(160, 200, ['el propio fósil, lo que lo rodea o ambos', '(véase la leyenda)'], S, M) +
        T(4, 146, '¿antes?', S) + T(316, 146, '¿después?', S, 'end') + '<line x1="6" y1="252" x2="308" y2="252" class="f-eje" marker-end="url(#' + id + '-fl)"/>' + T(6, 274, 'más antiguo', S) + T(314, 274, 'más reciente', S, 'end');
    }]
  };
  // Dibujo de una figura para el teléfono; si no tiene versión propia, la ancha.
  function dibujoMovil(def, id) {
    var ancho = def.svg(id), m = MOVIL[def.id];
    if (!m || ancho.indexOf('<desc') < 0) return ancho;
    var cab = ancho.slice(0, ancho.indexOf('</desc>') + 7).replace(/viewBox="[^"]+"/, 'class="movil" viewBox="0 0 320 ' + (m[0] || ancho.match(/viewBox="0 0 520 (\d+)"/)[1]) + '"');
    var cuerpo = m[1](id, ancho), defs = (ancho.match(/<defs>[\s\S]*?<\/defs>/g) || []).filter(function (d) { return cuerpo.indexOf(d) < 0; }).join('');
    return cab + defs + cuerpo + '</svg>';
  }

  /* ── Montaje ───────────────────────────────────────────────────────── */

  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var doiHref = function (d) { return 'https://doi.org/' + d.replace(/</g, '%3C').replace(/>/g, '%3E'); };

  function citas(ids) {
    var D = window.AtlasPaleo, F = (D && D.fuentes) || {};
    return ids.map(function (k) {
      var f = F[k]; if (!f) return '';
      return esc(f.cita) + (f.doi ? ' DOI: <a href="' + doiHref(f.doi) + '" target="_blank" rel="noopener">' + esc(f.doi) + '</a>' : '');
    }).filter(Boolean);
  }

  // Ancho del teléfono: se cambia de dibujo al girarlo o al ensanchar la ventana.
  var ESTRECHA = window.matchMedia ? window.matchMedia('(max-width: 700px)') : null;
  function dibujo(def) { return ESTRECHA && ESTRECHA.matches ? dibujoMovil(def, def.id + '-svg') : def.svg(def.id + '-svg'); }
  function redibujar() {
    (FIGURAS[pagina] || []).forEach(function (def) {
      var l = document.querySelector('[data-figura="' + def.id + '"]');
      if (l) l.innerHTML = dibujo(def);
    });
  }

  function figura(def, n) {
    var fig = document.createElement('figure');
    fig.className = 'pb-figura';
    fig.id = def.id;
    var refs = citas(def.fuentes).concat((def.fuentesExtra || []).map(function (r) {
      return esc(r[0]) + ' DOI: <a href="' + doiHref(r[1]) + '" target="_blank" rel="noopener">' + esc(r[1]) + '</a>';
    }));
    fig.innerHTML =
      '<div class="pb-figura-lienzo" data-figura="' + def.id + '">' + dibujo(def) + '</div>' +
      '<figcaption>' +
      '<p class="pb-figura-titulo"><span class="pb-figura-num">Figura ' + n + '.</span> ' + def.titulo + '</p>' +
      '<div class="pb-figura-leer">' +
      '<p class="pb-figura-k">Cómo leer esta figura</p>' +
      '<p>' + def.lectura + '</p>' +
      '<dl>' +
      '<dt>Qué muestra</dt><dd>' + def.muestra + '</dd>' +
      '<dt>Qué no muestra</dt><dd>' + def.noMuestra + '</dd>' +
      '<dt>Fuente</dt><dd>' + (refs.length ? refs.join('<br>') : esc(def.nota)) + (refs.length && def.nota ? '<br><span class="pb-figura-nota">' + esc(def.nota) + '</span>' : '') + '</dd>' +
      '</dl></div>' +
      '</figcaption>';
    return fig;
  }

  function montar() {
    var lista = FIGURAS[pagina];
    if (!lista) return;
    lista.forEach(function (def, i) {
      var ancla = document.querySelector(def.ancla);
      if (!ancla || document.getElementById(def.id)) return;
      var fig = figura(def, i + 1);
      if (def.posicion === 'despues') {
        var nodo = fig;
        if (def.suelta) { nodo = document.createElement('div'); nodo.className = 'pb-figuras-suelta'; nodo.appendChild(fig); }
        var tras = ancla.closest('.pb-figuras-suelta') || ancla;
        tras.parentNode.insertBefore(nodo, tras.nextSibling);
      }
      else {
        var fuentes = ancla.querySelector('.fuentes');
        if (fuentes) ancla.insertBefore(fig, fuentes); else ancla.appendChild(fig);
      }
    });
    document.dispatchEvent(new CustomEvent('pb:figuras'));
  }

  if (ESTRECHA && ESTRECHA.addEventListener) ESTRECHA.addEventListener('change', redibujar);
  window.PBFiguras = { definiciones: FIGURAS, montar: montar, dibujoMovil: dibujoMovil };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
