/* Herramientas y huellas (22-12-2026, aprobado por la titular): seis piezas que muestran conducta, no anatomía.
   Lo usan el curso DEA (dea/index.html, «¿Cómo lo sabemos?») y la página Métodos del recorrido: una sola fuente de datos,
   para que las dos digan lo mismo. Se pinta con nodos, sin HTML insertado ni red. Imágenes de licencia libre; sus créditos
   están también en img/herramientas/CREDITOS.md.
   Uso: PBHerramientas.pintar(contenedor, raiz), con raiz = ruta relativa hasta la carpeta del sitio («../» o «../../»). */
(function () {
  'use strict';
  var BYSA = 'https://creativecommons.org/licenses/by-sa/', BY = 'https://creativecommons.org/licenses/by/';
  var COMMONS = 'https://commons.wikimedia.org/wiki/File:';

  var FUENTES = {
    masao: ['Masao, F. T., et al. (2016). New footprints from Laetoli (Tanzania) provide evidence for marked body size variation in early hominins. eLife, 5, e19568.', 'https://doi.org/10.7554/eLife.19568'],
    plummer: ['Plummer, T. W., et al. (2023). Expanded geographic distribution and dietary strategies of the earliest Oldowan hominins and Paranthropus. Science, 379(6632), 561-566.', 'https://doi.org/10.1126/science.abo7452'],
    bm: ['British Museum. The Olduvai stone chopping tool (1934,1214.1).', 'https://www.britishmuseum.org/collection/object/H_1934-1214-1'],
    gac: ['British Museum. Olduvai stone chopping tool. Google Arts & Culture.', 'https://artsandculture.google.com/story/sQUxpw4Cpr-6Jg'],
    met: ['The Metropolitan Museum of Art. Biface, commonly referred to as a hand ax (06.322.10).', 'https://www.metmuseum.org/art/collection/search/552161'],
    lote: ['The Metropolitan Museum of Art. Biface, commonly referred to as a hand ax (06.322.136). Otra pieza del mismo lote; su ficha cuenta cómo se recogió.', 'https://www.metmuseum.org/art/collection/search/573104'],
    zaidner: ['Zaidner, Y., et al. (2025). Evidence from Tinshemet Cave in Israel suggests behavioural uniformity across Homo groups in the Levantine mid-Middle Palaeolithic circa 130,000-80,000 years ago. Nature Human Behaviour, 9(5), 886-901.', 'https://doi.org/10.1038/s41562-025-02110-y'],
    mourre: ['Mourre, V., Villa, P., y Henshilwood, C. S. (2010). Early use of pressure flaking on lithic artifacts at Blombos Cave, South Africa. Science, 330(6004), 659-662.', 'https://doi.org/10.1126/science.1195550'],
    henshilwood: ['Henshilwood, C., et al. (2004). Middle Stone Age shell beads from South Africa. Science, 304(5669), 404.', 'https://doi.org/10.1126/science.1095905'],
    derrico: ['D’Errico, F., et al. (2005). Nassarius kraussianus shell beads from Blombos Cave: evidence for symbolic behaviour in the Middle Stone Age. Journal of Human Evolution, 48(1), 3-24.', 'https://doi.org/10.1016/j.jhevol.2004.09.002']
  };

  var PIEZAS = [
    { id: 'laetoli', src: 'img/herramientas/laetoli-huellas.jpg', w: 960, h: 1439, titulo: 'Huellas de Laetoli',
      donde: 'Tanzania, sitio S', cuando: 'Hace unos 3,66 millones de años',
      alt: 'Superficie de ceniza volcánica endurecida con una línea vertical de huellas de pies',
      ve: 'Una línea de huellas sobre ceniza volcánica endurecida. Según el estudio, son de un mismo individuo. En esa superficie hay también huellas de otros animales, sobre todo de antílopes pequeños.',
      permite: 'Quien las dejó caminaba sobre dos pies. A partir de su tamaño se puede estimar la estatura, con margen de error.',
      no: 'La especie: suelen atribuirse a Australopithecus afarensis, pero se discute. Tampoco dicen con seguridad la edad ni el sexo de quien caminaba.',
      fuentes: ['masao'], credito: 'Fotografía de Fidelis T. Masao y colaboradores', licencia: 'CC BY 4.0', licenciaUrl: BY + '4.0/', fuente: COMMONS + 'Test-pit_L8_at_Laetoli_Site_S.jpg' },
    { id: 'canto-tallado', src: 'atlas/assets/media/portada/canto-tallado-olduvai.jpg', w: 960, h: 540, titulo: 'Canto tallado de Olduvai',
      donde: 'Tanzania, hoy en el British Museum', cuando: 'Hace unos 1,8 millones de años, según el museo',
      alt: 'Canto de basalto con varias caras golpeadas, sujeto por un soporte en una vitrina',
      ve: 'Una piedra de basalto a la que se le arrancaron trozos a golpes. El filo está donde se juntan las caras golpeadas.',
      permite: 'Alguien eligió una piedra y la golpeó con intención para obtener lascas, un borde cortante o ambas cosas.',
      no: 'Qué especie la talló. En Nyayanga (Kenia) aparecieron herramientas del mismo tipo, más antiguas, junto a un diente de Paranthropus: no puede darse por hecho que las hiciera siempre Homo.',
      fuentes: ['bm', 'gac', 'plummer'], credito: 'Fotografía de BabelStone', licencia: 'CC BY-SA 3.0', licenciaUrl: BYSA + '3.0/', fuente: COMMONS + 'Olduvai_stone_chopping_tool_at_British_Museum.jpg' },
    { id: 'bifaz', src: 'img/herramientas/bifaz-tebas.jpg', w: 960, h: 1441, titulo: 'Bifaz de Tebas',
      donde: 'Egipto, hoy en el Metropolitan Museum (06.322.10)', cuando: 'El museo propone entre 300 000 y 100 000 a. C.; no tiene una fecha segura',
      alt: 'Bifaz de sílex rojizo con forma de almendra, apoyado de pie en una vitrina',
      ve: 'Una piedra de sílex con forma de almendra y marcas de talla. La foto muestra una cara; la otra también está tallada.',
      permite: 'Una forma pensada de antemano: hubo que trabajar las dos caras para lograr ese contorno.',
      no: 'Cuándo se hizo. Según el museo, lo más probable es que se recogiera en la superficie de la meseta desértica. Sin una capa de terreno que lo acompañe, su fecha es una estimación.',
      fuentes: ['met', 'lote'], credito: 'Fotografía de Mary Harrsch', licencia: 'CC BY 2.0', licenciaUrl: BY + '2.0/', fuente: COMMONS + 'Hand_Axes_Lower_to_Early_Middle_Paleolithic_300000-90000_BCE_Africa_(2501308499).jpg' },
    { id: 'levallois', src: 'img/herramientas/levallois.jpg', w: 960, h: 632, titulo: 'Núcleo y lasca Levallois',
      donde: 'Saint-Aignan-sur-Ry (Francia), hoy en el Musée d’Archéologie nationale', cuando: 'Paleolítico medio (en Europa, la época de los neandertales); la ficha no da una fecha',
      alt: 'A la izquierda, un núcleo de piedra ovalado con los bordes preparados; a la derecha, una lasca alargada',
      ve: 'A la izquierda, el núcleo: la piedra de la que se sacan lascas. A la derecha, una lasca.',
      permite: 'Planificación: primero se prepara la superficie del núcleo y después se arranca, de un golpe, una lasca con la forma buscada.',
      no: 'Si la talló un neandertal u otro grupo humano. En la costa oriental del Mediterráneo, hace entre 130 000 y 80 000 años, grupos humanos distintos trabajaron la piedra de forma parecida. Es otra región, pero muestra que la técnica sola no identifica a quien la usó.',
      fuentes: ['zaidner'], credito: 'Fotografía de Vassil', licencia: 'CC0 1.0', licenciaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', fuente: COMMONS + 'Nucleus_Levallois_et_%C3%A9clat_Pal%C3%A9olithique_moyen_Arch%C3%A9ologie_Nationale_01042018.jpg' },
    { id: 'punta-blombos', src: 'img/herramientas/punta-blombos.jpg', w: 960, h: 855, titulo: 'Punta de la cueva de Blombos',
      donde: 'Sudáfrica', cuando: 'Hace unos 75 000 años',
      alt: 'La misma punta de piedra rojiza vista por una cara, de perfil y por la otra cara, junto a una escala de 5 centímetros',
      ve: 'La misma punta por una cara, de perfil y por la otra. La barra blanca y negra mide 5 centímetros.',
      permite: 'Un trabajo de precisión. Según los experimentos, lo que mejor explica el acabado de muchas puntas de esta cueva es que se presionó el borde, en lugar de golpearlo, después de calentar la piedra.',
      no: 'Para qué se usó esta pieza. Las puntas de este tipo suelen interpretarse como puntas de lanza o cuchillos, pero la forma sola no lo demuestra.',
      fuentes: ['mourre'], credito: 'Fotografía de Vincent Mourre / Inrap', licencia: 'CC BY-SA 3.0', licenciaUrl: BYSA + '3.0/', fuente: COMMONS + 'Blombos_point.JPG' },
    { id: 'conchas-blombos', src: 'img/herramientas/conchas-blombos.jpg', w: 720, h: 616, titulo: 'Conchas perforadas de Blombos',
      donde: 'Sudáfrica', cuando: 'Hace unos 75 000 años',
      alt: 'Cuatro conchas marinas pequeñas, cada una con un agujero, y tres detalles ampliados a la izquierda',
      ve: 'Conchas marinas pequeñas, cada una con un agujero. A la izquierda, detalles ampliados.',
      permite: 'Los agujeros y el desgaste se repiten en los mismos puntos, y algunas conservan restos de ocre, un pigmento mineral rojizo. Lo más probable es que se ensartaran como cuentas.',
      no: 'Qué significaban ni quién las llevaba. Que fueran un adorno es una interpretación bien apoyada, no algo que se vea en la foto.',
      fuentes: ['henshilwood', 'derrico'], credito: 'Imagen de Chris Henshilwood y Francesco d’Errico', licencia: 'CC BY 2.5', licenciaUrl: BY + '2.5/', fuente: COMMONS + 'BBC-shell-beads.jpg' }
  ];

  function el(etq, clase, texto) { var n = document.createElement(etq); if (clase) n.className = clase; if (texto) n.textContent = texto; return n; }
  // Texto con los nombres científicos en cursiva (<i>), sin insertar HTML.
  function conCursivas(n, texto) {
    texto.split(/(Australopithecus afarensis|Nassarius kraussianus|Paranthropus|Homo(?= groups|[.,]| ))/).forEach(function (t, i) { n.appendChild(i % 2 ? el('i', '', t) : document.createTextNode(t)); });
    return n;
  }
  function enlace(href, texto, rel) { var a = el('a', '', texto); a.setAttribute('href', href); a.setAttribute('target', '_blank'); a.setAttribute('rel', (rel || '') + 'noopener noreferrer'); return a; }

  function pieza(p, raiz) {
    var art = el('article', 'pb-pieza'); art.id = 'pieza-' + p.id;
    var fig = el('figure', 'pb-pieza-figura'), img = el('img');
    img.setAttribute('width', p.w); img.setAttribute('height', p.h);
    img.setAttribute('loading', 'lazy'); img.setAttribute('decoding', 'async');
    img.alt = p.alt; img.src = raiz + p.src;
    var vista = window.PBVisor ? window.PBVisor.boton(img, { pie: p.titulo + '. ' + p.credito + '. ', licencia: p.licencia, licenciaUrl: p.licenciaUrl, fuente: p.fuente }) : img;
    img.addEventListener('error', function () { fig.replaceChild(el('p', 'pb-pieza-aviso', 'Imagen no disponible en este momento. Mostraba: ' + p.alt + '.'), vista); });
    var pie = el('figcaption', '', p.credito + ' · ');
    pie.appendChild(enlace(p.licenciaUrl, p.licencia, 'license ')); pie.appendChild(document.createTextNode(' · ')); pie.appendChild(enlace(p.fuente, 'Wikimedia Commons'));
    fig.appendChild(vista); fig.appendChild(pie);

    var txt = el('div', 'pb-pieza-texto');
    txt.appendChild(el('h3', '', p.titulo));
    txt.appendChild(el('p', 'pb-pieza-dato', p.donde + '. ' + p.cuando + '.'));
    var dl = el('dl');
    [['Qué se ve', p.ve], ['Qué permite inferir', p.permite], ['Qué no dice', p.no]].forEach(function (x) { dl.appendChild(el('dt', '', x[0])); dl.appendChild(conCursivas(el('dd'), x[1])); });
    txt.appendChild(dl);
    var det = el('details', 'pb-pieza-fuentes'); det.appendChild(el('summary', '', 'Fuentes'));
    var ul = el('ul');
    p.fuentes.forEach(function (f) { var li = conCursivas(el('li'), FUENTES[f][0] + ' '); li.appendChild(enlace(FUENTES[f][1], FUENTES[f][1].replace(/^https?:\/\/(www\.)?/, ''))); ul.appendChild(li); });
    det.appendChild(ul); txt.appendChild(det);
    art.appendChild(fig); art.appendChild(txt);
    return art;
  }

  function pintar(cont, raiz) {
    if (!cont) return;
    cont.className = (cont.className + ' pb-piezas').trim();
    cont.appendChild(el('h2', '', 'Herramientas y huellas'));
    cont.appendChild(el('p', 'pb-piezas-intro', 'Los huesos muestran cómo era un cuerpo. Las huellas y los objetos muestran algo de lo que se hizo con él. Observe estas seis piezas y separe siempre lo que se ve de lo que se deduce.'));
    var lista = el('div', 'pb-piezas-lista');
    PIEZAS.forEach(function (p) { lista.appendChild(pieza(p, raiz || '')); });
    cont.appendChild(lista);
    var idea = el('p', 'pb-piezas-idea'); idea.appendChild(el('strong', '', 'Idea clave. '));
    idea.appendChild(document.createTextNode('Una herramienta o una huella prueba que alguien hizo algo. Para saber quién fue y cuándo hacen falta otras pruebas: la capa en la que apareció, su datación y los fósiles cercanos.'));
    var preg = el('p', 'pb-piezas-idea'); preg.appendChild(el('strong', '', 'Pregúntese. '));
    preg.appendChild(document.createTextNode('¿Qué piezas informan sobre el cuerpo, cuáles sobre la técnica y cuáles podrían informar sobre la vida en grupo? ¿En cuáles sería arriesgado nombrar la especie?'));
    cont.appendChild(idea); cont.appendChild(preg);
  }

  window.PBHerramientas = { pintar: pintar, piezas: PIEZAS, fuentes: FUENTES };
}());
