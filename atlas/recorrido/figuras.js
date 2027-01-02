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

  // Figura: corte o pisoteo (rehecha el 02-01-2027). Antes los dos huesos llevaban las mismas cuatro rayas y no se veía en
  // qué se fija quien decide. Cifras: Domínguez-Rodrigo et al. (2010), a partir de los experimentos de 2009.
  // El cuerpo es el mismo en las dos versiones; solo cambian los centros de las dos columnas.
  function cuerpoEquifinalidad(id, movil) {
    var a = movil ? 78 : 140, b = movil ? 242 : 380, c = (a + b) / 2, R = movil ? 56 : 62, s = '', yL = 226, yP = 372;
    var txt = function (x, y, v, k) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="' + (k || 'f-peq') + '">' + v + '</text>'; };
    var hueso = function (x, d) { return huesoLargo(x, 92, movil ? 126 : 176, 0, 1.9) + '<path transform="translate(' + x + ' 92)" d="' + d + '" class="f-estria"/>'; };
    // Lupa: un trozo de hueso ampliado.
    var lupa = function (x, k, dentro) {
      return '<clipPath id="' + id + '-' + k + '"><circle cx="' + x + '" cy="' + yL + '" r="' + R + '"/></clipPath><circle cx="' + x + '" cy="' + yL + '" r="' + R + '" class="f-lupa"/>' +
        '<g clip-path="url(#' + id + '-' + k + ')"><g transform="translate(' + x + ' ' + yL + ')">' + dentro + '</g></g><circle cx="' + x + '" cy="' + yL + '" r="' + R + '" class="f-aro"/>';
    };
    var corte = '<g transform="rotate(-62)"><path d="M-62 -10.5 L-24 -9.4 M-12 -9.6 L30 -8.4 M6 -12 L52 -10.4 M-40 10.4 L4 9 M14 9.4 L58 8.2" class="f-rasguno"/><path d="M-80 -8 L80 -6 L80 6 L-80 8 Z" class="f-surco"/><path d="M-80 0 L80 0" class="f-surco-hondo"/>' +
      '<path d="M-80 -5 L80 -3.8 M-80 5 L80 3.8" class="f-raya-clara"/></g>';
    var pisoteo = '<path d="M-64 30 C-40 4,-22 34,4 6 S40 -2,66 -30" class="f-surco-ancho"/>' +
      '<path d="M-58 20 C-48 11,-40 13,-32 15 M-20 19 C-10 19,-4 12,4 4 M14 1 C22 -4,30 -3,40 -9 M-46 23 C-38 18,-32 20,-24 22 M22 3 C30 0,38 -1,48 -12" class="f-raya"/>' +
      '<path d="M-44 -34 L-20 -22 M-8 -46 L2 -18 M18 -40 L40 -30 M-40 -8 L-26 -14 M-30 46 L-6 38 M10 32 L34 44 M28 18 L50 22 M-12 -6 L10 -14 M-54 2 L-46 -14 M0 52 L14 44" class="f-rasguno"/>';
    // Perfil: el surco visto de lado, con el hueso cortado por la mitad.
    var perfil = function (x, d) { return '<path d="M' + (x - 62) + ' ' + yP + ' ' + d + ' H' + (x + 62) + ' V' + (yP + 44) + ' H' + (x - 62) + ' Z" class="f-hueso"/>'; };
    s += txt(a, 22, movil ? 'Corte' : 'Corte con herramienta', 'f-rot f-neg') + txt(b, 22, movil ? 'Pisoteo' : 'Pisoteo sobre sedimento', 'f-rot f-neg') +
      txt(c, 50, 'A simple vista se parecen', 'f-peq f-acento f-neg') +
      hueso(a, 'M-26 -9 l9 18 M-15 -9 l9 18 M-3 -9 l9 18') + hueso(b, 'M-28 -9 l11 18 M-13 -8 q7 7 6 15 M-2 -9 l13 17') +
      txt(c, 146, 'Ampliadas, desde arriba', 'f-peq f-acento f-neg') +
      lupa(a, 'lc', corte) + lupa(b, 'lp', pisoteo) +
      txt(a, 308, 'rectas: 97 %', 'f-peq f-neg') + txt(b, 308, 'rectas: 30 %', 'f-peq f-neg') +
      txt(c, 348, 'De perfil', 'f-peq f-acento f-neg') +
      perfil(a, 'H' + (a - 8) + ' L' + a + ' ' + (yP + 30) + ' L' + (a + 8) + ' ' + yP) +
      perfil(b, 'H' + (b - 34) + ' Q' + (b - 30) + ' ' + (yP + 12) + ' ' + (b - 24) + ' ' + (yP + 13) + ' L' + (b + 22) + ' ' + (yP + 11) + ' Q' + (b + 30) + ' ' + (yP + 10) + ' ' + (b + 34) + ' ' + yP) +
      txt(a, 440, (movil ? '' : 'con ') + 'fondo ancho: 4 %', 'f-peq f-neg') + txt(b, 440, (movil ? '' : 'con ') + 'fondo ancho: 96 %', 'f-peq f-neg') +
      txt(a, 457, movil ? 'con lascas simples' : '(hechas con lascas simples)', 'f-peq f-suave');
    return s + (movil
      ? txt(c, 492, 'Ningún rasgo basta por sí solo.', 'f-rot f-neg') + txt(c, 514, 'En los experimentos, al valorar muchos', 'f-peq') + txt(c, 531, 'a la vez, se acertó en más del 90 %.', 'f-peq') + '<text x="6" y="560" class="f-peq f-suave">Esquema ilustrativo</text>'
      : txt(c, 494, 'Ningún rasgo basta por sí solo.', 'f-rot f-neg') + txt(c, 516, 'En los experimentos, al valorar muchos a la vez, se acertó en más del 90 %.', 'f-peq') + '<text x="14" y="546" class="f-peq f-suave">Esquema ilustrativo</text>');
  }
  function svgEquifinalidad(id) {
    return '' +
      '<svg viewBox="0 0 520 556" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Cómo se distingue una marca de corte de una de pisoteo</title>' +
      '<desc id="' + id + '-d">Dos columnas: corte con herramienta y pisoteo sobre sedimento. A simple vista, las marcas de los dos huesos se parecen. Al ampliarlas, la de corte es recta, con rayas finas y continuas en su interior y rozaduras pegadas a los bordes; la de pisoteo es sinuosa y ancha, con rayas interrumpidas y arañazos sueltos alrededor. De perfil, la de corte tiene forma de uve, y la de pisoteo, el fondo ancho y plano. En los experimentos eran rectas el 97 % de las marcas de corte y el 30 % de las de pisoteo; tenían el fondo ancho el 4 % de las hechas con lascas simples y el 96 % de las de pisoteo.</desc>' +
      cuerpoEquifinalidad(id, false) +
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
      'África': ['victoria', 'uganda', 'nakali', 'chorora', 'chad', 'tugen', 'turkana', 'afar', 'sudafrica', 'florisbad', 'africa', 'magreb', 'omo'],
      'Europa': ['europa', 'cataluna', 'balcanes'],
      'Asia': ['caucaso', 'altai', 'china', 'shaanxi', 'xujiayao', 'taiwan', 'java', 'flores', 'filipinas']
    };
    var it = function (s) { return '<tspan font-style="italic">' + s + '</tspan>'; };
    var grupos = [['mioceno', 'Simios del Mioceno', 'f-g1'], ['primeros', 'Posibles primeros homininos', 'f-g0'], ['pre', it('Australopithecus') + ', ' + it('Kenyanthropus') + ' y ' + it('Paranthropus'), 'f-g2'], ['homo', it('Homo'), 'f-g3']];
    var grupo = function (c) { return c === 'mioceno' || c === 'primeros' || c === 'homo' ? c : (c === 'austra' || c === 'kenya' || c === 'paran') ? 'pre' : null; };
    var filas = Object.keys(CONT).map(function (k) {
      var n = { mioceno: 0, primeros: 0, pre: 0, homo: 0 };
      T.forEach(function (t) { var g = grupo(t.c); if (g && CONT[k].indexOf(t.region) >= 0) n[g]++; });
      return [k, n];
    });
    var suma = function (n) { return n.mioceno + n.primeros + n.pre + n.homo; };
    var total = filas.reduce(function (s, f) { return s + suma(f[1]); }, 0);
    if (total !== T.length && window.console) console.warn('Figura de continentes: ' + (T.length - total) + ' entradas sin continente o grupo asignado');
    var max = Math.max.apply(null, filas.map(function (f) { return suma(f[1]); })) || 1;
    var escala = 330 / max, barras = '', desc = [];
    filas.forEach(function (f, i) {
      var y = 34 + i * 58, x = 96, s = suma(f[1]);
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
      desc.push(f[0] + ': ' + s + ' (' + f[1].mioceno + ' de simios del Mioceno, ' + f[1].primeros + ' de posibles primeros homininos, ' + f[1].pre + ' de Australopithecus, Kenyanthropus o Paranthropus, ' + f[1].homo + ' de Homo)');
    });
    var ley = '';
    grupos.forEach(function (g, i) {
      ley += '<rect x="96" y="' + (212 + i * 20) + '" width="14" height="14" class="' + g[2] + '"/><text x="116" y="' + (224 + i * 20) + '" class="f-peq">' + g[1] + '</text>';
    });
    return '' +
      '<svg viewBox="0 0 520 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Entradas del atlas por continente y grupo</title>' +
      '<desc id="' + id + '-d">Barras horizontales con las ' + total + ' entradas contabilizadas del atlas, según el continente de su región principal. ' + desc.join('. ') + '.</desc>' +
      barras + ley +
      '<text x="14" y="302" class="f-peq f-suave">Recuento de las entradas de este Atlas, no de todos los fósiles conocidos</text>' +
      '</svg>';
  }

  // Figura: por qué tantos hallazgos proceden del Rift (rehecha el 02-01-2027 como secuencia de tres momentos).
  // Cada escena mide 160 × 120; las mismas capas, en el mismo orden, permiten seguir al fósil de una a otra.
  function escenaRift(id, n) {
    var capa = function (y0, y1, y2, y3, k) { return '<path d="M0 ' + y0 + ' C50 ' + (y0 + 3) + ',110 ' + (y1 + 2) + ',160 ' + y1 + ' V' + y2 + ' C110 ' + (y2 + 2) + ',50 ' + (y3 + 3) + ',0 ' + y3 + ' Z" class="' + k + '"/>'; };
    // Todo el terreno sube a la vez en la tercera escena: el bloque y las capas, las mismas 22 unidades.
    var bloque = function (alza) { var e = 34 - alza / 4; return '<path d="M0 ' + (34 - alza) + ' C14 ' + (30 - alza) + ',' + (e - 8) + ' ' + (33 - alza) + ',' + e + ' ' + (34 - alza) + ' L58 130 H0 Z" class="f-suelo f-borde"/><path d="M' + e + ' ' + (34 - alza) + ' L56 122" class="f-falla"/>'; };
    var flecha = function (x, y, d) { return '<path d="M' + x + ' ' + y + ' v' + 16 * d + ' M' + (x - 5) + ' ' + (y + 10 * d) + ' l5 ' + 7 * d + ' l5 ' + -7 * d + '" class="f-mueve"/>'; };
    var s = '<g clip-path="url(#' + id + '-e)"><rect width="160" height="120" class="f-cielo"/>';
    s += '<path' + (n === 3 ? ' transform="translate(0 -10)"' : '') + ' d="M96 72 C116 46,126 28,134 18 H142 C150 28,156 44,172 72 Z" class="f-volcan"/>';
    if (n === 2) s += '<path d="M138 18 C134 8,126 10,122 4 C112 8,98 2,90 8 C80 6,70 12,62 10 M138 18 C142 10,148 8,150 2" class="f-humo"/>' +
      '<path d="M66 20 v4 M78 26 v4 M90 18 v4 M100 30 v4 M84 38 v4 M70 40 v4 M112 22 v4 M58 30 v4 M96 44 v4" class="f-lluvia"/>';
    // Capas, de abajo arriba: sedimento, toba antigua, sedimento con el fósil, toba reciente y sedimento posterior.
    if (n === 1) s += capa(70, 64, 130, 130, 'f-agua') + capa(84, 76, 130, 130, 'f-sed1') + capa(98, 90, 130, 130, 'f-capa-toba') + capa(104, 96, 130, 130, 'f-sed2') + capa(118, 110, 130, 130, 'f-suelo') +
      huesoLargo(112, 79, 26, 4, .55) + '<path d="M76 74 v5 M90 72 v5 M134 69 v5 M146 68 v5 M102 70 v4 M122 69 v4" class="f-grano"/>';
    if (n === 2) s += capa(60, 54, 130, 130, 'f-agua') + capa(68, 62, 130, 130, 'f-capa-toba') + capa(74, 68, 130, 130, 'f-sed1') + capa(98, 90, 130, 130, 'f-capa-toba') + capa(104, 96, 130, 130, 'f-sed2') + capa(118, 110, 130, 130, 'f-suelo') + huesoLargo(112, 81, 26, 4, .55);
    if (n === 3) s += '<clipPath id="' + id + '-b"><path d="M0 120 V0 H80 L84 24 L93 46 L97 52 L104 72 L112 88 C118 92,126 92,130 88 L139 70 L144 48 L154 20 L156 0 H160 V120 Z"/></clipPath>' +
      // Barranco abierto por la erosión: recorta las capas y deja ver el paisaje del fondo.
      '<path d="M0 52 H160 V120 H0 Z" class="f-suelo"/><g clip-path="url(#' + id + '-b)">' + capa(28, 22, 130, 130, 'f-sed2') + capa(46, 40, 130, 130, 'f-capa-toba') + capa(52, 46, 130, 130, 'f-sed1') + capa(76, 68, 130, 130, 'f-capa-toba') + capa(82, 74, 130, 130, 'f-sed2') + capa(96, 88, 130, 130, 'f-suelo') + '</g>' +
      '<path d="M84.6 26 L93 46 L97 52 L104 72 L112 88 C118 92,126 92,130 88 L139 70 L144 48 L153 23" class="f-perfil"/>' +
      huesoLargo(97, 61, 26, 8, .55) + '<path d="M115 86 l5 -2 M122 87.5 l5 .5" class="f-esquirla"/>';
    return s + bloque(n === 3 ? 22 : 0) + (n === 1 ? flecha(76, 96, 1) : n === 3 ? flecha(66, 96, -1) : '') + '</g><rect x=".75" y=".75" width="158.5" height="118.5" rx="8" class="f-contorno"/>';
  }
  function cuerpoRift(id, movil) {
    var P = [['La fosa se hunde.', 'El sedimento del lago', 'cubre los restos.'], ['Un volcán deja', 'capas de ceniza, las', 'tobas, que se datan.'], ['Fallas y erosión', 'sacan las capas', 'a la superficie.']];
    return '<defs><clipPath id="' + id + '-e"><rect width="160" height="120" rx="8"/></clipPath></defs>' + P.map(function (l, i) {
      var x = movil ? 2 : 6 + i * 174, y = movil ? 4 + i * 136 : 8, tx = movil ? 172 : x, ty = movil ? y + 34 : y + 150;
      return '<g transform="translate(' + x + ' ' + y + ')">' + escenaRift(id, i + 1) + '<circle cx="146" cy="106" r="11" class="f-num"/><text x="146" y="111" text-anchor="middle" class="f-peq f-sobre f-neg">' + (i + 1) + '</text></g>' +
        l.map(function (v, k) { return '<text x="' + tx + '" y="' + (ty + k * 17) + '" class="f-peq' + (k ? '' : ' f-neg') + '">' + v + '</text>'; }).join('');
    }).join('') + (movil
      ? '<path d="M6 424 h22 v10 h-22 Z" class="f-capa-toba"/><text x="36" y="434" class="f-peq">capa de ceniza (toba)</text><text x="4" y="460" class="f-peq f-suave">Esquema ilustrativo, sin escala</text>'
      : '<path d="M6 214 h22 v10 h-22 Z" class="f-capa-toba"/><text x="36" y="224" class="f-peq">capa de ceniza (toba)</text><text x="514" y="224" text-anchor="end" class="f-peq f-suave">Esquema ilustrativo, sin escala</text>');
  }
  function svgRift(id) {
    return '' +
      '<svg viewBox="0 0 520 236" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Tres momentos en una fosa del Rift: los restos se entierran, cae ceniza y las capas salen a la superficie</title>' +
      '<desc id="' + id + '-d">Tres escenas del mismo lugar, separadas por mucho tiempo. En la primera, una falla separa un bloque elevado de la fosa, que se hunde; la fosa contiene un lago, y el sedimento del fondo, que ya tiene debajo una capa de ceniza antigua, empieza a cubrir un hueso. Al fondo hay un volcán. En la segunda, el volcán en erupción ha cubierto el sedimento con otra capa de ceniza, de modo que el hueso queda entre dos tobas. En la tercera ya no hay lago: todo el terreno ha subido, un barranco corta las capas y el hueso asoma en la pared, entre las dos tobas.</desc>' +
      cuerpoRift(id, false) +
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
    /* 24-12-2026 · Huesos redibujados (petición de la titular). Dibujo propio, no calcado de ninguna imagen: esquema de los
       rasgos que describen las fuentes del pie, con el origen de cada pieza en su centro. */
    var g = function (x, y, s, giro) { return '<g transform="translate(' + x + ' ' + y + ')' + (giro ? ' rotate(' + giro + ')' : '') + '">' + s + '</g>'; };
    var h = function (d) { return '<path d="' + d + '" class="f-hueso" vector-effect="non-scaling-stroke"/>'; };
    var hueco = function (x, y, a, b, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + ' class="f-cavidad"/>'; };
    var raya2 = function (d) { return '<path d="' + d + '" class="f-relieve"/>'; };
    // 1 · Cráneos en vista lateral, cara a la izquierda; la línea de puntos marca la dirección de la columna.
    var cy = m ? 118 : 98;
    var craneoA = g(xA, cy,
      h('M14 10 C16 22 14 36 8 44 C-10 48 -36 50 -52 46 C-60 44 -63 36 -60 30 L-14 31 C-10 24 -8 16 -4 8 C2 14 8 14 14 10 Z') +
      h('M-62 27 C-61 16 -54 7 -46 1 C-41 -3 -38 -7 -37 -12 C-39 -20 -33 -25 -25 -25 C-19 -25 -14 -23 -9 -24 C2 -36 30 -38 44 -24 C54 -13 54 0 46 8 L24 18 L6 16 C-4 18 -10 22 -14 29 Z') +
      hueco(-25, -10, 8, 8) + hueco(-45, 9, 3, 6, 40) + raya2('M-30 6 C-18 0 0 2 16 6 M-30 10 C-18 7 0 8 14 10') + raya2('M-58 27 V32 M-46 27 V32 M-40 28 V32 M-33 28 V32 M-26 28 V32 M-19 28 V32') +
      h('M-54 27 L-51 38 L-48 27 Z') + '<ellipse cx="35" cy="13" rx="8" ry="3.4" transform="rotate(-24 35 13)" class="f-agujero"/><path d="M38 20 L62 52" class="f-columna"/>');
    var craneoB = g(xB, cy,
      h('M6 12 C6 22 4 32 0 38 C-10 44 -28 47 -40 47 C-48 47 -48 41 -44 36 C-43 33 -42 32 -41 30 L-14 30 C-10 24 -8 16 -6 10 C-2 14 2 14 6 12 Z') +
      h('M-41 28 C-43 24 -42 20 -40 17 L-46 9 C-42 5 -39 1 -38 -4 C-42 -10 -42 -24 -36 -34 C-26 -50 0 -56 22 -50 C46 -43 57 -24 53 -6 C50 6 40 14 28 18 L0 20 C-8 20 -12 24 -14 28 Z') +
      hueco(-28, 0, 8, 8) + hueco(-39, 12, 2.6, 4.6, 25) + raya2('M-30 12 C-20 7 -8 7 4 10 M-28 16 C-18 12 -8 12 2 14') + raya2('M-36 28 V32 M-31 28 V32 M-26 28 V32 M-21 28 V32') +
      '<ellipse cx="12" cy="20" rx="8" ry="3" class="f-agujero"/><path d="M12 27 V58" class="f-columna"/>');
    // 2 · Pelvis en vista frontal: media pelvis y su reflejo, con el sacro en el centro.
    var py = m ? 280 : 228;
    var pelvis = function (x, media, agujero, sacro, extra) {
      var lado = h(media) + agujero;
      return g(x, py, lado + '<g transform="scale(-1 1)">' + lado + '</g>' + h(sacro) + extra);
    };
    var pelvisA = pelvis(xA, 'M-8 -20 L-12 -38 C-20 -46 -38 -46 -44 -36 C-42 -18 -32 -4 -27 8 C-33 11 -33 20 -27 23 C-29 32 -34 38 -32 46 C-26 51 -19 47 -16 40 C-11 37 -6 38 -1 38 L-1 25 C-7 21 -12 14 -11 4 C-10 -4 -9 -12 -8 -20 Z',
      hueco(-15, 31, 5, 5.5), 'M-9 -26 C-4 -29 4 -29 9 -26 C9 -8 5 8 0 14 C-5 8 -9 -8 -9 -26 Z', raya2('M-5 -14 H5 M-4 -5 H4 M-3 3 H3'));
    var pelvisB = pelvis(xB, 'M-14 -14 C-20 -31 -44 -40 -61 -26 C-65 -15 -56 -5 -47 1 C-43 4 -42 7 -45 11 C-46 20 -40 24 -35 26 C-36 34 -32 43 -25 42 C-20 40 -17 34 -12 31 C-8 29 -4 30 -1 30 L-1 17 C-12 15 -23 10 -26 2 C-23 -4 -17 -8 -14 -14 Z',
      hueco(-24, 28, 5.5, 6), 'M-18 -16 C-8 -23 8 -23 18 -16 C15 -2 7 9 0 14 C-7 9 -15 -2 -18 -16 Z', raya2('M-11 -9 H11 M-8 -1 H8 M-5 6 H5'));
    // 3 · Piernas en vista frontal: fémur con cabeza y cóndilos, tibia y peroné.
    var hy = m ? 392 : 321, ky = hy + 55, ay = ky + 55;
    var cabeza = function (x) { return '<circle cx="' + x + '" cy="-7" r="5.5" class="f-hueso"/>'; };
    var femur = h('M-7 0 C-8 -7 -1 -8 2 -3 L8 -9 L12 -3 L5 5 C3 18 3 30 4 41 C9 43 10 52 5 54 C2 55 1 52 -1 52 C-3 55 -9 55 -9 50 C-9 45 -5 43 -4 40 C-3 28 -4 14 -7 0 Z');
    var tibia = '<path d="M-10 6 C-9 22 -9 38 -9 53" class="f-perone-borde"/><path d="M-10 6 C-9 22 -9 38 -9 53" class="f-perone"/>' + h('M-8 2 C-3 0 5 0 9 2 C9 8 4 10 3 17 C2 30 2 42 3 48 L6 55 L-5 55 C-4 46 -3 30 -3 17 C-4 10 -9 8 -8 2 Z');
    // «inc»: inclinación del fémur hacia dentro. En el humano se exagera (unos 14°; en realidad, 8°-11°) para que se vea a este tamaño.
    var piernas = function (x, cadera, rodilla, inc) {
      // Se sesga la diáfisis y no se gira el hueso: los dos cóndilos siguen a la altura de la rodilla, que es lo que define el ángulo.
      var lado = g(-cadera, hy, cabeza(11 - 7 * Math.tan(inc * Math.PI / 180)) + '<g transform="skewX(' + inc + ')">' + femur + '</g>') + g(-rodilla, ky, tibia);
      return '<g transform="translate(' + x + ' 0)">' + lado + '<g transform="scale(-1 1)">' + lado + '</g><line x1="-46" y1="' + ky + '" x2="46" y2="' + ky + '" class="f-envolvente"/></g>';
    };
    var piernasA = piernas(xA, 25, 25, 0), piernasB = piernas(xB, 26, 12.3, 14);
    // 4 · Pie derecho del chimpancé visto desde arriba (dedo gordo a la izquierda) y huella humana.
    var fy = m ? 618 : 505;
    var dedo = function (x1, y1, x2, y2, w) { var c = 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2; return '<path d="' + c + '" class="f-dedo-borde" stroke-width="' + (w + 4) + '"/><path d="' + c + '" class="f-dedo" stroke-width="' + w + '"/>'; };
    var pieA = g(xA, fy, dedo(-5, -16, -7, -35, 6) + dedo(2, -18, 2, -39, 6) + dedo(9, -16, 11, -36, 5.5) + dedo(15, -12, 18, -29, 5) +
      h('M3 45 C-7 45 -10 36 -8 26 C-7 18 -11 13 -18 9 C-27 5 -36 0 -34 -7 C-31 -14 -20 -8 -10 -3 C-12 -10 -12 -18 -7 -21 C2 -25 15 -22 18 -13 C20 0 15 14 14 26 C14 36 12 45 3 45 Z') + raya2('M-31 -6 C-29 -7 -27 -6 -26 -4 M-9 -35 C-8 -37 -6 -37 -5 -35 M0 -39 C1 -41 3 -41 4 -39 M9 -36 C10 -38 12 -38 13 -36 M16 -29 C17 -31 19 -31 20 -29'));
    var pieB = g(xB, fy, h('M3 41 C-9 41 -12 31 -9 20 C-6 11 0 5 -1 -3 C-3 -9 -17 -9 -18 -20 C-17 -29 6 -32 17 -25 C25 -19 20 -4 18 9 C17 23 15 41 3 41 Z') +
      [[-12, -37, 6.5, 8], [0, -39, 4.4, 5.6], [9, -37, 3.9, 5], [16.5, -33, 3.4, 4.4], [22.5, -27, 3, 3.8]].map(function (d) { return '<ellipse cx="' + d[0] + '" cy="' + d[1] + '" rx="' + d[2] + '" ry="' + d[3] + '" class="f-hueso"/>'; }).join(''));
    if (m) {
      var tit = function (y, s) { return '<text x="160" y="' + y + '" text-anchor="middle" class="f-rot f-neg f-acento">' + s + '</text>'; };
      var raya = function (y) { return '<line x1="6" y1="' + y + '" x2="314" y2="' + y + '" class="f-sep"/>'; };
      return '<text x="80" y="18" text-anchor="middle" class="f-rot f-neg">Chimpancé</text><text x="240" y="18" text-anchor="middle" class="f-rot f-neg">Humano actual</text>' +
        rot(80, 35, 'simio actual,') + rot(80, 50, 'cuadrúpedo') + rot(240, 36, 'bípedo') +
        tit(66, '1 · Cráneo') + craneoA + craneoB + rot(80, 192, 'cara saliente,') + rot(80, 208, 'agujero atrás') + rot(240, 192, 'agujero adelantado,') + rot(240, 208, 'debajo') + raya(217) +
        tit(234, '2 · Pelvis') + pelvisA + pelvisB + rot(80, 345, 'alta y plana') + rot(240, 345, 'baja y ancha: cuenco') + raya(355) +
        tit(372, '3 · Piernas') + piernasA + piernasB + rot(80, 522, 'rodillas') + rot(80, 538, 'separadas') + rot(240, 522, 'rodillas') + rot(240, 538, 'más juntas') + raya(547) +
        tit(565, '4 · Pie') + tit(582, 'y huella') + pieA + pieB + rot(80, 678, 'pie: dedo gordo') + rot(80, 694, 'separado') + rot(240, 678, 'huella: dedo') + rot(240, 694, 'alineado, arco') +
        '<text x="6" y="718" class="f-peq f-suave">Esquema simplificado, sin proporciones reales</text>';
    }
    return '' +
      '<svg viewBox="0 0 520 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Cuatro rasgos del esqueleto que distinguen al ser humano, bípedo, del chimpancé, un simio actual</title>' +
      '<desc id="' + id + '-d">Comparación esquemática en cuatro filas, chimpancé (simio actual) a la izquierda y humano actual a la derecha. 1, cráneo en vista lateral, con la cara a la izquierda: en el chimpancé, la cara se proyecta hacia delante y el foramen magnum queda más atrás y la columna sale hacia atrás; en el humano, la bóveda es alta y redondeada, la cara es plana, el foramen magnum está adelantado, bajo el cráneo, y la columna baja en vertical. 2, pelvis en vista frontal: alta y plana en el chimpancé; baja y ancha, en forma de cuenco, en el humano. 3, piernas en vista frontal: en el chimpancé, los fémures bajan casi verticales y las rodillas quedan separadas; en el humano, los fémures se inclinan hacia dentro y las rodillas quedan más juntas, bajo el centro del cuerpo (la línea discontinua marca la horizontal de las rodillas). 4, pie: el del chimpancé, visto desde arriba; el del humano, como huella: en el chimpancé, el dedo gordo se separa del resto como un pulgar; en el humano, el dedo gordo está alineado y el borde interno de la huella se curva hacia dentro, porque el arco no toca el suelo.</desc>' +
      '<text x="' + xA + '" y="20" text-anchor="middle" class="f-rot f-neg">Chimpancé</text>' + rot(xA, 36, 'simio actual, cuadrúpedo') +
      '<text x="' + xB + '" y="20" text-anchor="middle" class="f-rot f-neg">Humano actual</text>' + rot(xB, 36, 'bípedo') +
      fila(102, '1 · Cráneo') + craneoA + craneoB + rot(xA, 169, 'cara saliente, agujero atrás') + rot(xB, 169, 'agujero adelantado, debajo') + sep(178) +
      fila(230, '2 · Pelvis') + pelvisA + pelvisB + rot(xA, 294, 'alta y plana') + rot(xB, 294, 'baja y ancha, en cuenco') + sep(302) +
      fila(375, '3 · Piernas') + piernasA + piernasB + rot(xA, 448, 'rodillas separadas') + rot(xB, 448, 'rodillas más juntas') + sep(455) +
      fila(508, '4 · Pie y huella') + pieA + pieB + rot(xA, 562, 'pie: dedo gordo separado') + rot(xB, 562, 'huella: dedo alineado, arco') +
      '<text x="14" y="590" class="f-peq f-suave">Esquema simplificado, sin proporciones reales</text>' +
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
        titulo: 'Corte o pisoteo: marcas parecidas que no tienen la misma causa',
        lectura: 'Compare las dos columnas de arriba abajo. A simple vista las marcas se parecen, y eso se llama equifinalidad: causas distintas dejan huellas semejantes. Al ampliarlas aparecen diferencias en el trazado y en la forma del surco. Los porcentajes indican cuántas marcas de cada tipo tenían ese rasgo en los experimentos: fíjese en que ninguno separa del todo los dos grupos.',
        muestra: 'Dos de los rasgos en que se fijan los especialistas, y por qué no deciden con uno solo: casi un tercio de las marcas de pisoteo también son rectas. Al valorar más de una docena de rasgos a la vez se acertó en más del 90 % de los casos.',
        noMuestra: 'Todos los rasgos ni todos los casos. El 4 % de fondo ancho corresponde a cortes hechos con lascas simples, es decir, con el filo tal como sale al tallar. Con lascas retocadas, de filo trabajado, el surco casi nunca tiene forma de uve, como en el pisoteo. Son además marcas recientes y limpias: en un fósil desgastado es más difícil. Por eso cuentan también la posición de la marca en el hueso y el resto del conjunto.',
        nota: 'Esquema ilustrativo. Porcentajes de los experimentos de Domínguez-Rodrigo et al. (2009), tal como los resumen Domínguez-Rodrigo et al. (2010).',
        fuentes: ['blasco2022'],
        fuentesExtra: [
          ['Domínguez-Rodrigo, M., de Juana, S., Galán, A. B., y Rodríguez, M. (2009). A new protocol to differentiate trampling marks from butchery cut marks. Journal of Archaeological Science, 36(12), 2643-2654.', '10.1016/j.jas.2009.07.017'],
          ['Domínguez-Rodrigo, M., Pickering, T. R., y Bunn, H. T. (2010). Configurational approach to identifying the earliest hominin butchers. Proceedings of the National Academy of Sciences, 107(49), 20929-20934.', '10.1073/pnas.1013711107']
        ]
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
        nota: 'Esquema ilustrativo, sin fechas. La curva con datos reales está al comienzo de esta página.',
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
        lectura: 'Cada barra suma las entradas del atlas cuya región principal está en ese continente; los colores separan cuatro grupos. Fíjese en qué grupos aparecen en un solo continente y en cuáles se reparten.',
        muestra: 'El peso de África en el atlas y un dato que el mapa no deja ver de un vistazo: los posibles primeros homininos, <em>Australopithecus</em>, <em>Kenyanthropus</em> y <em>Paranthropus</em> solo tienen entradas en África. En Europa figuran simios del Mioceno y entradas de <em>Homo</em>; en Asia, solo entradas de <em>Homo</em>.',
        noMuestra: 'Todos los fósiles conocidos: es el recuento de las entradas de este Atlas, que es una selección; por ejemplo, no incluye los simios del Mioceno de Asia. Tampoco muestra la distribución más amplia de algunas especies, que el mapa indica en el detalle. Dmanisi (Georgia), en el Cáucaso meridional, se cuenta en Asia.',
        nota: 'Recuento calculado a partir de los datos del propio Atlas (datos.js), que siguen la compilación de Wood y Boyle (2016) y los estudios primarios de la línea del tiempo.',
        fuentes: ['woodBoyle2016']
      },
      {
        id: 'fig-rift', ancla: '#fig-corpus-continentes', posicion: 'despues', suelta: true, svg: svgRift,
        titulo: 'Por qué tantos hallazgos proceden del Rift oriental',
        lectura: 'Son tres momentos del mismo lugar, separados por mucho tiempo. Siga el hueso: la fosa acumula sedimentos que lo entierran (1), un volcán deja otra capa de ceniza, de modo que el hueso queda entre dos tobas que permiten acotar su edad (2), y las fallas y la erosión acaban sacando esas capas a la superficie (3).',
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
        lectura: 'Compare cada fila de izquierda a derecha. En un bípedo, el cráneo se apoya sobre la columna, con el foramen magnum (el agujero de la base del cráneo por el que pasa la médula) adelantado y debajo (1), la pelvis, baja y en forma de cuenco, sostiene el tronco erguido (2), el fémur se inclina hacia dentro y acerca la rodilla al centro del cuerpo (3) y el pie, con el dedo gordo alineado y un arco, empuja al caminar (4; en la huella, el borde interno se curva hacia dentro porque el arco no apoya).',
        muestra: 'Los rasgos con que se identifica el bipedismo en los fósiles, aunque solo se conserve una parte del esqueleto: por eso un fémur o un fragmento de la base del cráneo pueden bastar para plantear si una especie caminaba erguida.',
        noMuestra: 'Que estos rasgos aparecieran a la vez: los primeros homininos combinan rasgos de bípedo con otros de trepador, y su forma de caminar se discute (el arco del pie, por ejemplo, se debate en <em>Australopithecus afarensis</em>). Tampoco reproduce la anatomía real: es un esquema, y exagera algo la inclinación del fémur para que se vea. El óvalo señala dónde está el foramen magnum; de perfil no se vería. La línea de la columna indica la postura, no se deduce solo de la posición del agujero. Ni que descendamos del chimpancé: es un pariente actual, no un antepasado (véase la figura 2).',
        nota: 'Esquema simplificado. Las fuentes revisan estos rasgos en fósiles y en especies actuales.',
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
    'fig-equifinalidad': [568, function (id) { return cuerpoEquifinalidad(id, true); }],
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
    'fig-corpus-continentes': [358, function (id, ancho) {
      // Mismo recuento que la versión ancha: se leen sus barras y se reescalan (330 unidades pasan a 230).
      var o = '', k = 230 / 330, y;
      ancho.replace(/<rect x="([\d.]+)" y="(\d+)" width="([\d.]+)" height="36" class="([^"]+)"\/>/g, function (_, x, y0, w, c) { o += '<rect x="' + (62 + (x - 96) * k) + '" y="' + y0 + '" width="' + w * k + '" height="36" class="' + c + '"/>'; return ''; });
      ancho.replace(/<text x="([\d.]+)" y="(\d+)" (?:text-anchor="(\w+)" )?class="([^"]+)">(África|Europa|Asia|\d+)<\/text>/g, function (_, x, y0, an, c, s) { o += /\d/.test(s) ? T(62 + (x - 96) * k + (an ? 0 : 2), y0, s, c, an) : T(56, y0, s, 'f-peq f-neg', 'end'); return ''; });
      y = 212;
      return o + '<rect x="6" y="212" width="14" height="14" class="f-g1"/>' + T(28, 224, 'Simios del Mioceno') + '<rect x="6" y="234" width="14" height="14" class="f-g0"/>' + T(28, 246, 'Posibles primeros homininos') + '<rect x="6" y="256" width="14" height="14" class="f-g2"/><g font-style="italic">' + T(28, 268, 'Australopithecus, Kenyanthropus') + '</g><text x="28" y="285" class="f-peq">y <tspan font-style="italic">Paranthropus</tspan></text>' +
        '<rect x="6" y="294" width="14" height="14" class="f-g3"/><g font-style="italic">' + T(28, 306, 'Homo') + '</g>' + lineas(6, 332, ['Recuento de las entradas de este Atlas,', 'no de todos los fósiles conocidos'], S);
    }],
    'fig-rift': [468, function (id) { return cuerpoRift(id, true); }],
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
    'fig-bipedismo': [728, function (id) { return svgBipedismo(id, true); }],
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

  var ANCHA = !window.matchMedia || window.matchMedia('(min-width: 48rem)').matches;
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
      // 25-12-2026 (fase C): en el teléfono, plegado, para no separar tanto una figura de la siguiente.
      '<details class="pb-figura-leer pb-plegable"' + (ANCHA ? ' open' : '') + '>' +
      '<summary class="pb-figura-k">Cómo leer esta figura</summary>' +
      '<p>' + def.lectura + '</p>' +
      '<dl>' +
      '<dt>Qué muestra</dt><dd>' + def.muestra + '</dd>' +
      '<dt>Qué no muestra</dt><dd>' + def.noMuestra + '</dd>' +
      '<dt>Fuente</dt><dd>' + (refs.length ? refs.join('<br>') : esc(def.nota)) + (refs.length && def.nota ? '<br><span class="pb-figura-nota">' + esc(def.nota) + '</span>' : '') + '</dd>' +
      '</dl></details>' +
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
