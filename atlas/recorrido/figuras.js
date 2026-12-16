/* ══════════════════════════════════════════════════════════════════════
   Atlas de paleoantropología · Figuras didácticas del recorrido (figuras.js)

   16-12-2026 · Petición de la titular: «Vamos a añadir más imágenes y hacer el
   aplicativo más didáctico, en su conjunto». Las vistas temáticas del recorrido
   solo tenían texto. Esta capa AÑADE esquemas propios (SVG dibujado en el propio
   archivo, sin imágenes de terceros ni licencias ajenas), sin retirar contenido.

   Cada figura lleva un pie «Cómo leer esta figura» con tres partes: qué muestra,
   qué no muestra y de qué fuente sale (las referencias de datos.js, con su DOI).
   Los esquemas son ilustrativos: cuando llevan cifras, son hipotéticas y se
   declaran como tales; no sustituyen a los datos de ningún yacimiento.

   Colores tomados de las variables de assets/paleobot-base.css, de modo que las
   figuras siguen el tema claro u oscuro. Accesibilidad: cada esquema es una
   imagen con nombre (role="img", <title> y <desc>) y su pie lo explica en texto.
   Tratamiento de usted. Licencia CC BY-NC 4.0 · FCEDU · ULPGC.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var pagina = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ── Esquemas ──────────────────────────────────────────────────────── */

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
      '<g transform="translate(156 156)"><rect x="-34" y="-6" width="68" height="12" rx="6" class="f-hueso"/><circle cx="-34" cy="-6" r="8" class="f-hueso"/><circle cx="-34" cy="6" r="8" class="f-hueso"/><circle cx="34" cy="-6" r="8" class="f-hueso"/><circle cx="34" cy="6" r="8" class="f-hueso"/></g>' +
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
        '<text x="' + (x + ancho / 2) + '" y="' + (base - hp - 6 < base - alto + 14 ? base - alto - 6 : base - hp - 6) + '" text-anchor="middle" class="f-peq f-neg">' + pct[n] + '</text>' +
        '<text x="' + (x + ancho / 2) + '" y="' + (base + 20) + '" text-anchor="middle" class="f-rot">' + n + '</text>';
    }
    return '' +
      '<svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="' + id + '-t ' + id + '-d" focusable="false">' +
      '<title id="' + id + '-t">Proporción del isótopo original tras sucesivos periodos de semidesintegración</title>' +
      '<desc id="' + id + '-d">Cinco barras. Tras cero periodos queda el 100 % del isótopo original; tras uno, el 50 %; tras dos, el 25 %; tras tres, el 12,5 %; tras cuatro, el 6,25 %. El isótopo original ocupa la parte inferior de cada barra; el resto corresponde al isótopo resultante, que se acumula.</desc>' +
      barras +
      '<line x1="70" y1="' + base + '" x2="500" y2="' + base + '" class="f-eje"/>' +
      '<text x="285" y="' + (base + 44) + '" text-anchor="middle" class="f-rot f-suave">periodos de semidesintegración transcurridos</text>' +
      '<rect x="84" y="22" width="14" height="14" class="f-padre"/><text x="104" y="34" class="f-peq">isótopo original (abajo)</text>' +
      '<rect x="300" y="22" width="14" height="14" class="f-hijo f-borde"/><text x="320" y="34" class="f-peq">isótopo resultante (arriba)</text>' +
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
      return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-80" y="-12" width="160" height="24" rx="12" class="f-hueso"/>' +
        '<circle cx="-80" cy="-10" r="14" class="f-hueso"/><circle cx="-80" cy="10" r="14" class="f-hueso"/>' +
        '<circle cx="80" cy="-10" r="14" class="f-hueso"/><circle cx="80" cy="10" r="14" class="f-hueso"/>' +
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
      '<path d="M14 150 H150 V60 H330" class="f-rama"/>' +
      '<path d="M150 150 V200 H250 V170 H330 M250 200 V236 H330" class="f-rama"/>' +
      '<text x="8" y="138" class="f-peq f-suave">antepasado común</text>' +
      '<text x="338" y="65" class="f-rot f-neg">Neandertales</text>' +
      '<text x="338" y="84" class="f-peq f-suave">linaje extinto</text>' +
      '<text x="338" y="175" class="f-rot">Poblaciones no africanas</text>' +
      '<text x="338" y="241" class="f-rot">Poblaciones africanas</text>' +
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
    ]
  };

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

  function figura(def, n) {
    var fig = document.createElement('figure');
    fig.className = 'pb-figura';
    fig.id = def.id;
    var refs = citas(def.fuentes).concat((def.fuentesExtra || []).map(function (r) {
      return esc(r[0]) + ' DOI: <a href="' + doiHref(r[1]) + '" target="_blank" rel="noopener">' + esc(r[1]) + '</a>';
    }));
    fig.innerHTML =
      '<div class="pb-figura-lienzo" tabindex="0" aria-label="Figura ' + n + '; en pantallas estrechas se puede desplazar en horizontal">' + def.svg(def.id + '-svg') + '</div>' +
      '<p class="pb-figura-desliza" aria-hidden="true">Deslice en horizontal para ver toda la figura.</p>' +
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
      if (def.posicion === 'despues') ancla.parentNode.insertBefore(fig, ancla.nextSibling);
      else {
        var fuentes = ancla.querySelector('.fuentes');
        if (fuentes) ancla.insertBefore(fig, fuentes); else ancla.appendChild(fig);
      }
    });
    document.dispatchEvent(new CustomEvent('pb:figuras'));
  }

  window.PBFiguras = { definiciones: FIGURAS, montar: montar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
