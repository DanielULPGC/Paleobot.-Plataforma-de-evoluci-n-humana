/* PB-GH-11 · Imagen principal local de cada taxón (04, fila 9).
   La imagen principal de la ficha (y su miniatura) pasa a ser la copia local de img/taxones/ cuando existe, con el
   crédito y la licencia de img/taxones/MANIFIESTO.json (datos en imagenes-locales-datos.js, GENERADO por
   scripts/generar_imagenes_atlas.cjs). No edita 002-script.js: envuelve window.getSpeciesMedia, que es la única
   fuente de la imagen principal para la ficha, las miniaturas (getSpeciesThumb), getSpeciesImage y las capas que
   las consultan (066, 075, 081). El crédito visible es siempre el de la imagen que se muestra:
   - si la copia local es la misma obra que la imagen remota citada, se conservan tipo, título y nota;
   - si es otra obra, título = objeto de la copia y la nota conserva, rotulada, la referencia a la imagen remota.
   Las demás imágenes del atlas siguen siendo remotas; su respaldo sin red lo da 025 (un SVG local, sin reintentos). */
(function () {
  'use strict';
  var datos = window.PB_ATLAS_IMAGENES_LOCALES || {};
  var original = window.getSpeciesMedia;
  if (typeof original !== 'function' || original.__pbGh11Local) return;

  function absoluta(src) {
    try { return new URL(src, document.baseURI).href; } catch (e) { return src; }
  }
  // Nombre de archivo de Commons a partir de una URL (upload, thumb, Special:FilePath/Redirect o File:).
  function archivoCommons(url) {
    try {
      var p = decodeURIComponent(new URL(String(url || ''), document.baseURI).pathname);
      var n = '';
      if (p.indexOf('Special:FilePath/') >= 0) n = p.split('Special:FilePath/')[1];
      else if (p.indexOf('Special:Redirect/file/') >= 0) n = p.split('Special:Redirect/file/')[1];
      else if (p.indexOf('/wiki/File:') >= 0) n = p.split('/wiki/File:')[1];
      else { var partes = p.split('/'); var t = partes.indexOf('thumb'); n = t >= 0 ? partes[t + 3] : partes[partes.length - 1]; }
      return String(n || '').replace(/ /g, '_').toLowerCase();
    } catch (e) { return ''; }
  }

  // PB-GH-11 (T8): pie y texto alternativo de las 21 copias locales que son otra obra que la imagen remota citada por
  // la ficha (decisión de la titular, 20-11-2026). Antes, el pie conservaba la nota escrita para la imagen anterior.
  // titulo = rótulo del pie y texto alternativo (002 usa media.titulo como alt); nota = qué se ve y sus cautelas.
  // Fuente: img/taxones/MANIFIESTO.json (objeto, alt, crédito, licencia) y examen visual de cada copia local
  // (T8, 20-11-2026). Las páginas de Wikimedia Commons no pudieron abrirse en esta tanda: no se añade ningún dato que
  // no esté en el manifiesto o a la vista en la fotografía (p. ej., la cartela de erectus).
  // 22-12-2026: cambian africanus, heidelbergensis, luzon y sapiens (fotografías nuevas, con sus fichas de Commons leídas).
  // El mismo día, orrorin, bahrelghazali y denisova (esta, pie n.º 22: antes mostraba la misma obra que citaba la ficha).
  // La de africanus es ya la misma obra que citaba la ficha, y su pie se muestra igualmente.
  var PIES = {
    afarensis: { titulo: 'Reconstrucción museística del cráneo de Lucy (Australopithecus afarensis), en vista frontal', nota: 'Fotografía de una reconstrucción del cráneo con la mandíbula; no es el fósil original.' },
    africanus: { titulo: 'Réplica del cráneo Sts 5 («Mrs Ples»), Australopithecus africanus, en el Museo de Historia Natural de Gotemburgo', nota: 'Fotografía de una réplica, según su ficha en Commons, no del fósil original de Sterkfontein (Sudáfrica).' },
    anamensis: { titulo: 'Extremo distal del húmero derecho KNM-KP 271, atribuido a Australopithecus anamensis (Kanapoi)', nota: 'Fotografía de un fragmento de húmero sobre fondo negro, expuesto en Zúrich según su archivo de origen; no muestra el cráneo MRD. No se ha comprobado si la pieza es el fósil original o una réplica.' },
    antecessor: { titulo: 'Reconstrucción del cráneo de Homo antecessor en el Museo de Arqueología de Cataluña', nota: 'Fotografía de una reconstrucción, no del fósil original: alterna zonas modeladas en blanco y piezas de tono pardo.' },
    bahrelghazali: { titulo: 'Dibujo de la mandíbula KT 12/H1 («Abel»), el fósil que define a Australopithecus bahrelghazali', nota: 'No es una fotografía. Los dientes dibujados coinciden con los que describe la bibliografía, pero el autor no indica en qué se basó.' },
    boisei: { titulo: 'Reproducción museística del cráneo y la mandíbula atribuidos a Paranthropus boisei, en San Diego', nota: 'Fotografía de una reproducción, no de los fósiles originales; el cráneo y la mandíbula se exponen separados.' },
    cepranensis: { titulo: 'Ilustración digital del cráneo de Ceprano', nota: 'Infografía artística, no fotografía del fósil. La denominación «Homo cepranensis» del catálogo exige cautela taxonómica.' },
    denisova: { titulo: 'Molar Denisova 4, hallado en 2000 en la cueva de Denisova (Siberia)', nota: 'Según su ficha en Commons, es el fósil original, mostrado en una exposición de 2017 en Les Eyzies (Francia). Un diente aislado dice poco sobre el aspecto: el linaje se reconoció por el ADN de una falange, Denisova 3.' },
    erectus: { titulo: 'Vaciado de una bóveda craneal rotulado «Homo erectus Pekingmänniska» (Hombre de Pekín)', nota: 'Fotografía de una pieza expuesta sobre un soporte; la cartela visible, en sueco, la describe como «Avgjutning skalltak» (vaciado de la bóveda craneal): es una reproducción, no el fósil original.' },
    georgicus: { titulo: 'Molde del cráneo MGL 95212 de Dmanisi, con la mandíbula, sobre fondo blanco', nota: 'Fotografía de un molde, no del fósil original. «Homo georgicus» es la etiqueta del catálogo; su delimitación taxonómica está discutida. Es la misma pieza que citaba la ficha, fotografiada sobre otro fondo.' },
    habilis: { titulo: 'Cráneo museístico rotulado Homo habilis en Augsburgo, en vista frontal', nota: 'Pieza expuesta en vitrina; la fuente no aclara si es el fósil original o una copia.' },
    heidelbergensis: { titulo: 'Mandíbula de Mauer (Alemania), holotipo de Homo heidelbergensis', nota: 'La ficha de Commons indica que es el fósil original. Es la pieza que da nombre a la especie; otros fósiles que se le han atribuido, como los de la Sima de los Huesos, se discuten.' },
    idaltu: { titulo: 'Pieza craneal de Herto en el Museo Nacional de Adís Abeba, en vista lateral', nota: 'Commons la identifica como Homo sapiens idaltu y no aclara si es el fósil original o una reproducción.' },
    luzon: { titulo: 'Dientes y huesos atribuidos a Homo luzonensis, en el Museo Nacional de Antropología de Manila', nota: 'Según Commons son siete dientes y seis huesos; el archivo no aclara si son los fósiles originales o réplicas.' },
    naledi: { titulo: 'Reconstrucción del cráneo de Homo naledi compuesta con moldes de dos individuos, en vista frontal', nota: 'No es un cráneo fósil completo de un solo individuo; las zonas blancas forman parte de la reconstrucción.' },
    neander: { titulo: 'Cráneo museístico rotulado Homo neanderthalensis en Augsburgo', nota: 'Pieza expuesta en vitrina; la fuente no aclara si es el fósil original o una copia.' },
    orrorin: { titulo: 'Réplica del fémur izquierdo BAR 1002’00, atribuido a Orrorin tugenensis, en el Museo Nacional de Historia Natural del Smithsonian', nota: 'Fotografía de una réplica, no del fósil original. De la especie se conocen además otros fragmentos de fémur, un húmero, dientes y restos de mandíbula.' },
    prometheus: { titulo: 'Molde del esqueleto StW 573 («Little Foot») en una vitrina del American Museum of Natural History', nota: 'Fotografía de un molde, no del fósil original. La atribución a Australopithecus prometheus está debatida.' },
    ramidus: { titulo: 'Cráneo expuesto como Ardipithecus ramidus en el Museo Nacional de Ciencias Naturales (Madrid), en vista frontal', nota: 'En la pieza se distinguen zonas pardas y zonas grises lisas; la ficha de origen no precisa si es original o reproducción.' },
    rhodesiensis: { titulo: 'Réplica del cráneo Kabwe 1 (Broken Hill) expuesta en Mauer, en vista frontal', nota: 'No es el fósil original; las atribuciones taxonómicas del cráneo son objeto de debate.' },
    sapiens: { titulo: 'Réplica de un cráneo de Homo sapiens de Cromañón (Francia), en el World Museum de Liverpool', nota: 'Fotografía de una réplica; Commons la clasifica como Cro-Magnon 1. Los dientes blancos parecen reconstruidos; la fuente no explica la zona blanca de la frente. Es mucho más reciente que las primeras evidencias de la especie: no ilustra su origen (véanse en el atlas Jebel Irhoud y Omo I).' },
    sediba: { titulo: 'Molde del cráneo de un individuo juvenil de Australopithecus sediba en el Smithsonian, en vista frontal', nota: 'Fotografía de un molde, no del fósil original.' }
  };

  function mismaObra(media, copia) {
    var a = archivoCommons(media.sourceUrl) || archivoCommons(media.url);
    return !!a && a === archivoCommons(copia.fuente);
  }

  var envuelta = function (sp) {
    var media = original.apply(this, arguments);
    var copia = sp && sp.id ? datos[sp.id] : null;
    // PB-GH-11 (T4): imagen principal remota y sin copia local (anoiapithecus, gautengensis): el pie dice lo que
    // se sabe (se carga de Wikimedia Commons; ni la imagen ni su licencia están verificadas en este repositorio)
    // y conserva, rotulada, la licencia que declara la ficha. No se inventa crédito ni licencia.
    if (!copia && media && /^https?:/i.test(String(media.url || '')) && !media.pbRemotaSinCopia) {
      var r = {};
      for (var q in media) if (Object.prototype.hasOwnProperty.call(media, q)) r[q] = media[q];
      r.pbRemotaSinCopia = true;
      r.fuente = (media.fuente || 'fuente remota') + ' (imagen remota; este repositorio no guarda copia)';
      r.licencia = 'no verificada en este repositorio' + (media.licencia ? ' (la ficha declara ' + media.licencia + ')' : '');
      return r;
    }
    if (!copia || !media) return media;
    var url = absoluta(copia.src);
    var igual = mismaObra(media, copia);
    var out = {};
    for (var k in media) if (Object.prototype.hasOwnProperty.call(media, k)) out[k] = media[k];
    out.url = url;
    out.thumbUrl = url;
    out.fuente = copia.credito + ' · Wikimedia Commons (copia local)';
    out.licencia = copia.licencia;
    out.sourceUrl = copia.fuente;
    out.pbCopiaLocal = true;
    out.pbMismaObra = igual;
    out.pbAlt = copia.alt;
    if (!igual || PIES[sp.id]) { // también si es la misma obra pero tiene pie propio (Au. africanus, 22-12-2026)
      // PB-GH-11 (T8): el pie describe la imagen que se ve (PIES) y ya no arrastra la nota de la imagen anterior; de
      // esta solo queda, rotulado, su título. Antes: titulo = copia.objeto; nota = 'Copia local de Wikimedia Commons.
      // Imagen remota que citaba antes esta ficha: «…». ' + nota anterior.
      var pie = PIES[sp.id];
      out.tipo = 'imagen de referencia';
      out.titulo = pie ? pie.titulo : copia.objeto;
      out.nota = (pie ? pie.nota + ' ' : '') + 'Copia local de Wikimedia Commons.' + (igual ? '' : ' Antes, esta ficha citaba la imagen remota «' + media.titulo + '».');
      out.pbAlt = out.titulo;
    }
    return out;
  };
  envuelta.__pbGh11Local = true;
  envuelta.__pbGh11Original = original;
  window.getSpeciesMedia = envuelta;

  // PB-GH-11 (T4): distintivo de licencia del pie para esas imágenes remotas sin copia (antes «Imagen abierta
  // trazable», que este repositorio no ha comprobado). getMediaLicenseProfile es global en 002.
  var perfil = window.getMediaLicenseProfile;
  if (typeof perfil === 'function' && !perfil.__pbGh11) {
    var perfilEnvuelto = function (media) {
      if (media && media.pbRemotaSinCopia) {
        return { level: 'caution', label: 'Imagen remota sin copia local', title: 'Se carga desde Wikimedia Commons cuando hay conexión; ni la imagen ni su licencia se han verificado en este repositorio.' };
      }
      return perfil.apply(this, arguments);
    };
    perfilEnvuelto.__pbGh11 = true;
    window.getMediaLicenseProfile = perfilEnvuelto;
  }
  document.documentElement.dataset.pbImagenesLocales = String(Object.keys(datos).length);
})();
