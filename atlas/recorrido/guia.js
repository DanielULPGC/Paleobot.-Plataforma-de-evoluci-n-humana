/* ══════════════════════════════════════════════════════════════════════
   Atlas de paleoantropología · Guía de estudio de cada bloque (guia.js)

   09-12-2026 · Petición de la titular: «Hay que mejorar. Ahora mismo no es muy
   didáctico». El recorrido exponía, pero no guiaba: no decía qué buscar en cada
   visualización, no pedía hacer nada con ella ni permitía comprobar lo aprendido.
   Esta capa se AÑADE a cada página, sin retirar ningún contenido:
     · al principio: pregunta guía, objetivos (enlazados con los tres objetivos del
       atlas: situar, cómo se sabe, interpretar), tiempo orientativo y tareas
       concretas sobre la visualización;
     · al final: dos preguntas con retroalimentación que explica el error, una
       pregunta abierta con respuesta modelo (visible después de escribir) e idea
       clave del bloque.
   Las respuestas proceden del propio corpus (datos.js) y del texto de cada bloque.
   Los tiempos son orientativos y no se han contrastado con el alumnado.
   Tratamiento de usted en consignas y avisos. Licencia CC BY-NC 4.0 · FCEDU · ULPGC.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var pagina = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var params = new URLSearchParams(window.location.search);
  var script = document.currentScript;

  var OBJ = {
    situar: 'Objetivo 1 · Situar',
    saber: 'Objetivo 2 · Cómo se sabe',
    interpretar: 'Objetivo 3 · Interpretar'
  };

  var GUIAS = {
    'cronologia.html': {
      pregunta: '¿Vivió una sola especie humana en cada momento, o varias a la vez?',
      objetivos: [
        ['situar', 'Situar en el tiempo los grandes grupos del atlas y leer un rango expresado en Ma o en ka.'],
        ['interpretar', 'Reconocer la coexistencia de varias formas y explicar por qué contradice la imagen de una escalera.']
      ],
      tiempo: '15-20 minutos',
      tareas: [
        'Con la escala «Últimos 7,5 millones», recorra la gráfica de izquierda (lo más antiguo) a derecha (hoy) y anote en qué orden aparecen <em>Australopithecus</em>, <em>Kenyanthropus</em>, <em>Paranthropus</em> y <em>Homo</em>. Después pulse «Todo: 23 millones» y fíjese en la parte de ese tiempo que ocupa <em>Homo</em>.',
        'Lea las figuras «Cómo leer una barra» y «Un corte en el tiempo, resuelto», bajo la nota de criterio: le servirán de modelo para los dos cortes siguientes.',
        { t: 'Sitúese hacia 1,9 Ma y cuente cuántas barras atraviesan ese momento. ¿A qué géneros pertenecen?', accion: { tipo: 'corte', ma: 1.9, rotulo: '1,9 Ma' } },
        { t: 'Repita la operación hacia 60 ka. ¿Qué formas humanas coinciden con <em>Homo sapiens</em>?', accion: { tipo: 'corte', ma: 0.06, rotulo: '60 ka' } },
        { t: 'Localice las entradas cuya clasificación, cronología o posición se debate, pulse una y lea por qué se discute.', accion: { tipo: 'debatidas' } }
      ],
      preguntas: [
        {
          enunciado: 'Hacia 1,9 Ma, ¿qué muestra la línea del tiempo?',
          opciones: [
            ['Que varias especies de <em>Homo</em> y de <em>Paranthropus</em> vivían en el mismo intervalo.', true,
              'Correcto. Según el atlas, hacia 1,9 Ma coinciden <em>H. habilis</em>, <em>H. rudolfensis</em>, <em>H. ergaster</em> y <em>H. erectus</em>, junto con <em>P. boisei</em> y <em>P. robustus</em>. En la cuenca del lago Turkana hay fósiles atribuidos a <em>H. habilis</em> y a <em>H. rudolfensis</em> de esa misma época.'],
            ['Que una única especie de <em>Homo</em> había sustituido ya a todas las formas anteriores.', false,
              'Esa es la imagen de la escalera. Las barras muestran lo contrario: varias formas se solapan en el tiempo.'],
            ['Que <em>Paranthropus</em> había desaparecido antes de que surgiera el género <em>Homo</em>.', false,
              '<em>P. boisei</em> llega hasta hace unos 1,2 Ma y <em>P. robustus</em>, hasta cerca de 1,0 Ma, mucho después de los primeros <em>Homo</em> del atlas (hacia 2,4 Ma).']
          ]
        },
        {
          enunciado: '<em>Australopithecus afarensis</em> (3,9-2,9 Ma) es anterior a <em>Homo habilis</em> (2,3-1,4 Ma). ¿Qué puede concluirse solo con estas fechas?',
          opciones: [
            ['Que <em>A. afarensis</em> fue, con toda probabilidad, el antepasado de <em>H. habilis</em>.', false,
              'Aparecer antes no es ser antepasado. La descendencia se infiere de rasgos anatómicos compartidos y derivados, no del orden temporal.'],
            ['Que las fechas solo prueban el orden temporal, no la descendencia.', true,
              'Correcto. Las fechas ordenan las entradas en el tiempo; el parentesco requiere otro tipo de evidencia.'],
            ['Que <em>H. habilis</em> surgió justo al desaparecer <em>A. afarensis</em>.', false,
              'Entre los dos rangos hay un intervalo de unos 0,6 Ma, y una sucesión en el tiempo no implica que una forma se transformara en la otra.']
          ]
        }
      ],
      abierta: {
        enunciado: 'Explique con sus palabras por qué la línea del tiempo contradice la imagen de una escalera evolutiva. Apóyese en un ejemplo del atlas.',
        modelo: 'En muchos momentos coexistieron varias formas. Hacia 1,9 Ma convivían varias especies de <em>Homo</em> y dos de <em>Paranthropus</em>; hacia 60 ka, <em>Homo sapiens</em> coincidía con los neandertales, el linaje denisovano y <em>H. floresiensis</em>, y quizá con <em>H. luzonensis</em>, de la que solo se conoce una edad mínima (unos 134 ka); el fósil de Penghu 1, cuyo intervalo es amplio, se atribuye también a los denisovanos. Una escalera supone una sola especie en cada peldaño que se transforma en la siguiente; el registro muestra ramas que se solapan y muchas que se extinguen sin descendencia conocida.'
      },
      idea: 'La evolución humana se parece más a un arbusto que a una escalera: en casi cualquier momento convivieron varias formas, y muchas ramas se extinguieron sin dejar descendientes conocidos.'
    },

    'parentesco.html': {
      pregunta: '¿Qué se sabe con seguridad sobre quién está emparentado con quién, y qué sigue abierto?',
      objetivos: [
        ['saber', 'Distinguir en el diagrama una relación establecida de una hipótesis.'],
        ['interpretar', 'Explicar por qué la cercanía en el diagrama o en el tiempo no basta para afirmar descendencia.']
      ],
      tiempo: '20-25 minutos',
      tareas: [
        { t: 'Localice en la leyenda los dos signos de incertidumbre: el trazo discontinuo (relación hipotética) y el círculo discontinuo (clasificación debatida).', accion: { tipo: 'leyenda' } },
        'Elija dos entradas con círculo discontinuo y lea en su detalle por qué se discuten.',
        'Lea «Relaciones establecidas y cuestiones abiertas» y anote una relación establecida y una cuestión abierta.',
        'Busque en el diagrama dos entradas de grupos distintos cuyas barras coincidan en el tiempo y explique por qué eso no prueba que se encontraran ni que una descienda de la otra.',
        'Con la figura 2 (debajo de «Relaciones establecidas y cuestiones abiertas»), explique por qué dos puntas de un cladograma son parientes y no antepasado y descendiente.',
        'Con la figura 3, explique por qué un solo fémur puede bastar para plantear si una especie caminaba erguida. Después, pulse en el diagrama la entrada <em>Orrorin tugenensis</em> (en «Posibles primeros homininos»): ¿qué dice de su bipedismo?'
      ],
      preguntas: [
        {
          enunciado: 'En el diagrama, ¿qué indica un trazo discontinuo entre dos grupos?',
          opciones: [
            ['Una relación propuesta que la evidencia todavía no permite confirmar.', true,
              'Correcto. El esquema reserva el trazo discontinuo para las relaciones hipotéticas.'],
            ['Un parentesco ya confirmado mediante el ADN antiguo de ambos grupos.', false,
              'Para casi todas las entradas no se ha recuperado ADN: su conservación decae con el tiempo y se limita a los últimos cientos de miles de años (véase el bloque Métodos).'],
            ['Un intervalo de tiempo en el que no se ha encontrado ningún fósil.', false,
              'El trazo discontinuo une dos grupos por su posible parentesco; no señala huecos del registro.']
          ]
        },
        {
          enunciado: 'Si dos entradas aparecen bajo el mismo título de grupo en el diagrama, ¿qué puede afirmarse?',
          opciones: [
            ['Que una de las dos es, probablemente, antepasada de la otra.', false,
              'Cercanía no es descendencia. El propio esquema advierte que es una simplificación pedagógica y no una filogenia resuelta.'],
            ['Que comparten afinidad según la agrupación del esquema.', true,
              'Correcto. El esquema agrupa por afinidades convencionales, que pueden cambiar con nuevos hallazgos.'],
            ['Que vivieron en la misma región y en la misma época.', false,
              'Están juntas porque pertenecen al mismo grupo. La época se lee en la posición de cada barra, y la región, en Territorio.']
          ]
        }
      ],
      abierta: {
        enunciado: 'Elija una entrada marcada como debatida y explique qué se discute y qué tipo de evidencia podría ayudar a resolverlo.',
        modelo: 'Una buena respuesta nombra la entrada, resume la discusión tal como la presenta su ficha y propone una vía de contraste: nuevos fósiles, dataciones independientes, el análisis de rasgos derivados compartidos o, para restos recientes y bien conservados, ADN antiguo o paleoproteómica. Ejemplo: <em>Homo georgicus</em> (Dmanisi) se incluye con frecuencia en un <em>Homo erectus</em> de sentido amplio; la discusión es si la variación de los fósiles de Dmanisi justifica una especie propia, y la comparación anatómica con otras muestras de <em>H. erectus</em> es la vía principal para decidirlo.'
      },
      idea: 'El esquema de parentesco es una hipótesis gráfica: muestra afinidades y diversidad, y marca expresamente lo que sigue en debate.'
    },

    'ficha.html': {
      pregunta: '¿Qué se sabe de cada entrada y en qué se apoya ese conocimiento?',
      objetivos: [
        ['saber', 'Identificar en una ficha la cronología, el territorio, la afinidad y las fuentes.'],
        ['interpretar', 'Valorar si un dato es firme o debatido a partir de lo que dice su ficha.']
      ],
      tiempo: '10-15 minutos por ficha',
      tareas: [
        'Abra la ficha de <a href="ficha.html?id=naledi"><em>Homo naledi</em></a> y la de <a href="ficha.html?id=sapiens"><em>Homo sapiens</em></a>.',
        'Compare su cronología: ¿coincidieron en el tiempo?',
        'Busque en cada una si aparece la etiqueta de debate y qué fuentes la sostienen.',
        'Lea la etimología: ¿qué informa el nombre sobre el lugar o las circunstancias del hallazgo?'
      ],
      preguntas: [
        {
          enunciado: 'Según sus fichas, <em>Homo naledi</em> (335-236 ka) y <em>Homo sapiens</em> (315 ka-presente)…',
          opciones: [
            ['coincidieron en el tiempo, aunque no hay pruebas de que llegaran a encontrarse.', true,
              'Correcto. Los rangos se solapan entre unos 315 y 236 ka; coincidir en el tiempo no demuestra contacto.'],
            ['no coincidieron, porque <em>H. naledi</em> desapareció antes de que surgiera <em>H. sapiens</em>.', false,
              'Los dos rangos se solapan entre unos 315 y 236 ka.'],
            ['coincidieron en el tiempo y se hallaron juntos en el mismo yacimiento de Sudáfrica.', false,
              '<em>H. naledi</em> procede de la cámara de Dinaledi (Sudáfrica); los fósiles de <em>H. sapiens</em> más antiguos del atlas, de Jebel Irhoud (Marruecos) y del Omo (Etiopía).']
          ]
        },
        {
          enunciado: '¿Qué indica que una entrada esté marcada como debatida?',
          opciones: [
            ['Que la investigación reciente tiende a considerarla inexistente.', false,
              'Debatida no es falsa: la entrada sigue en el atlas porque hay evidencia publicada que la sostiene.'],
            ['Que hay desacuerdo sobre su clasificación, cronología o posición.', true,
              'Correcto. La etiqueta señala el estado del debate científico.'],
            ['Que su ficha se apoya sobre todo en fuentes no revisadas por pares.', false,
              'Todas las fichas citan fuentes publicadas; la etiqueta se refiere al debate, no a la calidad de la bibliografía.']
          ]
        }
      ],
      abierta: {
        enunciado: 'Elija una ficha y resuma en tres frases qué se sabe de esa entrada, en qué se apoya y qué queda abierto.',
        modelo: 'Ejemplo con <em>Homo naledi</em>: se conoce por los restos de la cámara de Dinaledi (Sudáfrica), datados entre 335 y 236 ka, y combina rasgos primitivos y derivados. Ese conocimiento se apoya en el estudio anatómico de los fósiles y en su datación, con las fuentes que cita la ficha. Queda abierto, entre otras cuestiones, si practicó enterramientos deliberados, una afirmación de su equipo de investigación que está fuertemente contestada.'
      },
      idea: 'Cada dato del atlas remite a una fuente: leer una ficha es preguntarse qué se afirma y con qué evidencia.'
    },

    'territorio.html': {
      pregunta: '¿Por qué África ocupa un lugar central en el registro de la evolución humana?',
      objetivos: [
        ['situar', 'Localizar en el mapa las regiones con registro y relacionarlas con su cronología.'],
        ['interpretar', 'Distinguir entre dónde se han hallado los fósiles y dónde vivieron realmente las poblaciones.']
      ],
      tiempo: '15 minutos',
      tareas: [
        'Antes de tocar nada, prediga: ¿en qué periodo aparecerán los primeros fósiles humanos fuera de África? Pulse después los periodos uno a uno, del más antiguo al más reciente, y compruébelo.',
        { t: 'Elija «Todos los periodos» y pulse las regiones del Rift oriental (Afar y Turkana) y la Cuna de la Humanidad (Sudáfrica). Anote cuántas entradas reúne cada una.', accion: { tipo: 'regiones', ids: ['afar', 'turkana', 'sudafrica'] } },
        'Busque la entrada del género <em>Homo</em> más antigua documentada fuera de África en este atlas.',
        'Recorra Asia oriental y el Sudeste asiático: ¿qué formas humanas aparecen y de qué época son?',
        'Abra y lea la nota sobre las posiciones: son regionales y aproximadas, no coordenadas de yacimiento.',
        'Observe las figuras 1 y 2 bajo el mapa: ¿qué grupos aparecen en este atlas solo en África? ¿Basta ese dato para afirmar que nunca salieron de allí? Piense en qué indica la ausencia de fósiles y en dónde se conservan y se buscan.'
      ],
      preguntas: [
        {
          enunciado: 'En este atlas, ¿cuál es la entrada del género <em>Homo</em> más antigua documentada fuera de África?',
          opciones: [
            ['<em>Homo georgicus</em>, en Dmanisi (Cáucaso), hacia 1,78-1,76 Ma.', true,
              'Correcto. Su ficha la presenta como una de las salidas de África más tempranas; con frecuencia se incluye en un <em>Homo erectus</em> de sentido amplio.'],
            ['<em>Homo antecessor</em>, en Europa occidental, hacia 0,95-0,77 Ma.', false,
              'Es posterior: Dmanisi es unos 0,8 Ma más antiguo.'],
            ['<em>Homo erectus erectus</em>, en Java (Indonesia), hacia 1,3-0,43 Ma.', false,
              'Es posterior: Dmanisi es unos 0,5 Ma más antiguo.']
          ]
        },
        {
          enunciado: 'Fíjese en qué entradas se sitúan en África y en cuáles fuera de ella. ¿Qué muestra esa distribución?',
          opciones: [
            ['Que los homininos vivieron solo en África hasta hace unos 100 ka.', false,
              'Dmanisi (hacia 1,8 Ma) y Java muestran presencia humana fuera de África mucho antes.'],
            ['Que <em>Australopithecus</em>, <em>Paranthropus</em> y los <em>Homo</em> anteriores a 2 Ma son africanos.', true,
              'Correcto. En el atlas, todas las entradas de <em>Australopithecus</em>, <em>Kenyanthropus</em> y <em>Paranthropus</em> y las de <em>Homo</em> anteriores a 2 Ma son africanas.'],
            ['Que todas las entradas de fuera de África son posteriores a 1 Ma.', false,
              '<em>Homo georgicus</em> (Dmanisi) ronda 1,8 Ma, y varios hominoideos miocenos de Europa superan los 7 Ma.']
          ]
        }
      ],
      abierta: {
        enunciado: '¿Por qué el mapa no basta para afirmar que una especie vivió solo en una región? Piense en la conservación de los restos y en dónde se ha buscado.',
        modelo: 'El mapa muestra dónde se han hallado y estudiado los restos, no la extensión real de las poblaciones. La fosilización exige condiciones concretas, como un enterramiento rápido en sedimentos lacustres, volcánicos o de cueva, y la búsqueda se ha concentrado en zonas como el Rift oriental o las cuevas sudafricanas. Una población pudo ocupar territorios donde sus restos no se conservaron o no se han buscado; por eso el atlas da posiciones regionales y aproximadas.'
      },
      idea: 'África concentra el registro más antiguo de homininos; el mapa muestra dónde se conserva y se busca la evidencia, no las fronteras de una especie.'
    },

    'huellas.html': {
      pregunta: '¿Qué puede decir una huella y qué no?',
      objetivos: [
        ['situar', 'Comparar las huellas africanas con las del resto del mundo por su lugar y su fecha.'],
        ['saber', 'Separar lo que se ve en una huella de lo que se deduce y de lo que no puede saberse.'],
        ['interpretar', 'Reconocer un caso en debate y explicar qué se discute.']
      ],
      tiempo: '15-20 minutos; 45-50 con la actividad',
      tareas: [
        'Observe los mapas y la línea del tiempo. Con los botones «África» y «Fuera de África», anote qué grupo empieza antes, sin contar los casos en debate.',
        'Abra tres fichas: una africana, una de fuera de África y otra marcada «En debate».',
        'Haga la <a href="#actividad">actividad con fotografías</a>: primero mire y después interprete.',
        'Compare dos lugares y escriba su conclusión al final de la página.'
      ],
      preguntas: [
        {
          enunciado: 'En esta selección, ¿dónde están todas las huellas aceptadas de más de un millón de años?',
          opciones: [
            ['En África oriental.', true,
              'Correcto. Son las de Laetoli, Ileret y Koobi Fora, en Tanzania y Kenia. Las marcas de Trachilos (Creta) serían más antiguas, pero no hay acuerdo ni en que sean huellas.'],
            ['Repartidas entre África y Europa.', false,
              'Las más antiguas aceptadas de Europa, las de Happisburgh, tienen como máximo un millón de años. Las de Trachilos se discuten.'],
            ['En Asia.', false,
              'Las de Asia de esta selección, Quesang y Alathar, tienen menos de 230 000 años.']
          ]
        },
        {
          enunciado: 'La edad de Matalascañas pasó de unos 106 000 a unos 296 000 años con una nueva datación. ¿Qué enseña este caso?',
          opciones: [
            ['Que las huellas no pueden fecharse.', false,
              'Sí pueden: se fecha la capa que las conserva. Lo que cambia es la precisión, el método o la muestra.'],
            ['Que una fecha puede revisarse y que, al cambiar, puede cambiar también quién pudo dejar las huellas.', true,
              'Correcto. La propuesta sobre quién las dejó dependía de la fecha.'],
            ['Que el primer estudio era un fraude.', false,
              'No. Revisar un resultado con datos nuevos es parte normal del trabajo científico.']
          ]
        }
      ],
      abierta: {
        enunciado: 'Elija un lugar africano y otro de fuera de África. ¿Qué comparten y en qué se distinguen? Incluya una afirmación segura y otra dudosa, y diga por qué lo es.',
        modelo: 'Por ejemplo, Laetoli y White Sands. En los dos lugares caminaron varios individuos sobre dos pies, y las huellas se conservaron porque la superficie quedó cubierta. Los separan más de 3,6 millones de años: las de Laetoli suelen atribuirse a <em>Australopithecus afarensis</em> y las de White Sands, a <em>Homo sapiens</em>. Es seguro que en Laetoli ya se caminaba sobre dos pies hace 3,66 millones de años. Es más dudoso quién dejó las huellas del sitio A: su forma es distinta de las del sitio G, y la huella sola no basta para nombrar una especie.'
      },
      idea: 'Una huella prueba que alguien pasó por allí. Quién era, cuándo pasó y para qué son preguntas distintas, y cada una necesita sus propias pruebas.'
    },

    'clima.html': {
      pregunta: '¿Fue el clima la causa de la evolución humana o su contexto?',
      objetivos: [
        ['saber', 'Describir la hipótesis de la selección por variabilidad y los registros en que se apoya.'],
        ['interpretar', 'Distinguir correlación de causa al relacionar clima y evolución.']
      ],
      tiempo: '15 minutos',
      tareas: [
        'Lea las tres ideas y anote qué tipos de registro menciona la segunda para documentar la variabilidad del clima. Si quiere profundizar, abra «Con más detalle».',
        'Compare la explicación clásica (un hábitat fijo, como la sabana) con la de la variabilidad: ¿qué cambia en el razonamiento?',
        'Relacione la tercera idea con la tafonomía del bloque Métodos: ¿por qué el ambiente condiciona lo que hoy podemos estudiar?',
        'Observe las figuras 1 y 2: si en la mayoría de los yacimientos predominaba el paisaje abierto, ¿refuta eso la hipótesis de la variabilidad? Justifique la respuesta distinguiendo entre el paisaje medio y su estabilidad.'
      ],
      preguntas: [
        {
          enunciado: 'Según la hipótesis de la selección por variabilidad (Potts, 1998)…',
          opciones: [
            ['la sabana abierta fue el hábitat que impulsó los cambios humanos.', false,
              'Esa es la explicación clásica por un hábitat fijo, que la hipótesis de la variabilidad discute.'],
            ['la inestabilidad ambiental favoreció rasgos de versatilidad.', true,
              'Correcto: flexibilidad de la dieta, movilidad y aumento del cerebro, según el texto del bloque.'],
            ['un enfriamiento gradual y continuo explica cada nueva especie.', false,
              'Es una tendencia única; la hipótesis pone el acento en la alternancia, no en una sola dirección.']
          ]
        },
        {
          enunciado: 'Una especie aparece durante un intervalo de alta variabilidad climática. ¿Qué puede afirmarse?',
          opciones: [
            ['Que la variabilidad del clima causó directamente su aparición.', false,
              'Es una correlación, no una causa demostrada. La nota «Coincidir no es causar», al principio de la página, lo advierte.'],
            ['Que hay una coincidencia temporal que conviene contrastar.', true,
              'Correcto. Además, las fechas de aparición tienen su propio margen de incertidumbre.'],
            ['Que la especie no habría surgido nunca con un clima estable.', false,
              'Es un contrafáctico que el registro no permite comprobar.']
          ]
        }
      ],
      abierta: {
        enunciado: 'Explique por qué el clima influye no solo en lo que ocurrió, sino también en lo que hoy sabemos.',
        modelo: 'El ambiente determina qué restos se conservan: ciertos medios favorecen la fosilización y otros la impiden. Por eso el registro está sesgado hacia los lugares y momentos con buenas condiciones de conservación, y una ausencia de fósiles no equivale a una ausencia de poblaciones. Por esta razón el clima se estudia junto con la datación y la tafonomía.'
      },
      idea: 'El clima contextualiza la evolución humana y condiciona qué se conserva; las relaciones observadas son correlaciones, no causas lineales.'
    },

    'metodos.html': {
      pregunta: '¿Cómo se pasa de un resto fósil a una afirmación sobre el pasado?',
      objetivos: [
        ['saber', 'Explicar qué aporta y qué límite tiene la datación radiométrica, la tafonomía y el ADN antiguo.'],
        ['interpretar', 'Justificar por qué la convergencia de métodos refuerza una conclusión.']
      ],
      tiempo: '20 minutos',
      tareas: [
        'Para cada método, anote su pregunta, lo que aporta y su límite principal.',
        'Observe la figura 1: ¿qué toba da la edad máxima del fósil y cuál la mínima? Justifíquelo con el principio de superposición. ¿Qué podría afirmar de la edad del fósil si solo estuviera datada la toba A?',
        'Aplíquelo a un caso: en la ficha de <a href="ficha.html?id=naledi"><em>Homo naledi</em></a>, ¿qué tipo de método responde a «cuántos años tiene» y cuál a «cómo llegaron los restos a la cámara»?',
        'Explique por qué el ADN antiguo solo está disponible para una pequeña parte del atlas (consulte «Sus límites»).'
      ],
      preguntas: [
        {
          enunciado: 'Una capa volcánica situada justo debajo de un fósil se data por argón-argón en 1,8 Ma. ¿Qué indica ese dato?',
          opciones: [
            ['Que el fósil tiene exactamente la edad de la capa volcánica.', false,
              'La capa está debajo del fósil y se depositó antes, así que su edad solo marca un límite. Además, el argón-argón fecha la roca volcánica, no el hueso.'],
            ['Que el fósil no es más antiguo que unos 1,8 Ma: es una edad máxima.', true,
              'Correcto. En una secuencia no alterada, lo que está encima se depositó después; la edad de la capa, con su margen de error, es un límite máximo.'],
            ['Que el fósil es más antiguo, porque las capas inferiores son más recientes.', false,
              'Al revés: en una secuencia sin alterar, las capas inferiores son las más antiguas.']
          ]
        },
        {
          enunciado: 'Unas marcas en un hueso parecen cortes de herramienta, pero podrían deberse al pisoteo. ¿Cómo se llama este problema?',
          opciones: [
            ['Equifinalidad: procesos distintos dejan marcas semejantes.', true,
              'Correcto. Es el límite que el bloque señala para la tafonomía.'],
            ['Contaminación: el resto incorpora material moderno.', false,
              'La contaminación es un riesgo del ADN antiguo, no de la lectura de marcas.'],
            ['Sesgo de conservación: solo se fosilizan ciertos restos.', false,
              'Ese sesgo afecta a qué se conserva, no a cómo se interpreta una marca concreta.']
          ]
        }
      ],
      abierta: {
        enunciado: '¿Por qué la convergencia de los tres métodos da más solidez que cualquiera de ellos por separado?',
        modelo: 'Cada método responde a una pregunta distinta y tiene límites propios: la datación por argón fecha la roca y no el hueso, la tafonomía puede ser ambigua por la equifinalidad y el ADN solo se conserva en contextos favorables y relativamente recientes. Si datación, contexto y genética apuntan en la misma dirección, es poco probable que todos fallen a la vez y del mismo modo; por eso la conclusión gana solidez, aunque sigue siendo una hipótesis revisable.'
      },
      idea: 'Ningún método ofrece certezas aisladas: la solidez procede de que datación, contexto y genética apunten en la misma dirección.'
    }
  };

  /* Respuestas modelo de la autoevaluación de «Aula» (antes, preguntas sin respuesta). */
  var AULA = [
    'Porque en muchos momentos coexistieron varias formas humanas y muchas ramas se extinguieron sin descendencia conocida. La escalera sugiere una sucesión lineal de especies que se transforman unas en otras; el arbusto representa la ramificación y el solapamiento que muestra el registro, como la convivencia de varios <em>Homo</em> y <em>Paranthropus</em> hacia 1,9 Ma.',
    'Aporta un marco cronológico absoluto que ordena el registro y permite comparar yacimientos distantes. Sus límites: necesita materiales datables cercanos al fósil, como niveles volcánicos; cada método tiene un rango de aplicación y un margen de error, y el potasio-argón y el argón-argón fechan la roca volcánica asociada, no el hueso. Otros métodos pueden fechar directamente dientes o huesos, como la serie del uranio o la resonancia de espín electrónico, que mide la radiación natural acumulada; así se dataron los dientes de <em>Homo naledi</em>.',
    'La señal biológica, como cortes o mordeduras, informa del organismo y de su conducta; las alteraciones físicas, químicas o geológicas posteriores son ruido. La distinción es inferencial y a veces ambigua, porque procesos distintos pueden dejar marcas semejantes (equifinalidad); por eso se combinan varios criterios y se estudia el contexto.',
    'Reveló flujo génico: las poblaciones actuales de <em>Homo sapiens</em> de fuera de África conservan una pequeña proporción de ascendencia neandertal. Neandertales y sapiens no fueron linajes completamente aislados, algo que la morfología sola no podía demostrar. En menor medida, también se ha detectado una señal neandertal en poblaciones africanas, que se explica por migraciones de retorno desde Eurasia y por ADN de <em>H. sapiens</em> que había entrado antes en los neandertales.',
    'Porque África reúne el registro más antiguo: en el atlas, todas las entradas de <em>Australopithecus</em>, <em>Kenyanthropus</em> y <em>Paranthropus</em> y los <em>Homo</em> anteriores a 2 Ma son africanos, y también los fósiles más antiguos de <em>Homo sapiens</em>. Ese peso refleja dónde se ha conservado y buscado la evidencia, y no debe leerse como un relato cerrado.'
  ];

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  var uid = 0;

  function guiaInicio(g) {
    var s = el('section', 'pb-guia');
    s.setAttribute('aria-label', 'Guía de estudio del bloque');
    var cab = el('div', 'pb-guia-cab');
    cab.appendChild(el('p', 'pb-guia-k', 'Guía de estudio'));
    cab.appendChild(el('p', 'pb-guia-tiempo', 'Tiempo orientativo: ' + g.tiempo));
    s.appendChild(cab);
    s.appendChild(el('p', 'pb-guia-pregunta', g.pregunta));
    var cols = el('div', 'pb-guia-cols');
    var a = el('div', 'pb-guia-col');
    a.appendChild(el('h2', 'pb-guia-h', 'Al terminar podrá'));
    var ul = el('ul', 'pb-guia-obj');
    g.objetivos.forEach(function (o) {
      ul.appendChild(el('li', null, '<span class="pb-guia-tag">' + OBJ[o[0]] + '</span> ' + o[1]));
    });
    a.appendChild(ul);
    var b = el('div', 'pb-guia-col');
    b.appendChild(el('h2', 'pb-guia-h', 'Qué hacer con la visualización'));
    var ol = el('ol', 'pb-guia-tareas');
    g.tareas.forEach(function (t) {
      var li = el('li', null, typeof t === 'string' ? t : t.t);
      if (t.accion) li.appendChild(botonMostrar(t.accion));
      ol.appendChild(li);
    });
    b.appendChild(ol);
    var vivo = el('p', 'pb-guia-vivo');
    vivo.id = 'pb-guia-vivo';
    vivo.setAttribute('aria-live', 'polite');
    b.appendChild(vivo);
    cols.appendChild(a);
    cols.appendChild(b);
    s.appendChild(cols);
    s.appendChild(el('p', 'pb-guia-pie', 'Al final de la página encontrará preguntas para comprobar lo aprendido. Los tiempos son orientativos y aún no se han contrastado con el alumnado.'));
    return s;
  }

  /* «Muéstremelo»: señala en la visualización lo que pide la tarea, sin dar la respuesta escrita.
     Un segundo clic lo retira. Solo una ayuda activa a la vez. */
  var activo = null;

  function limpiar() {
    Array.prototype.forEach.call(document.querySelectorAll('.pb-corte'), function (n) { n.remove(); });
    Array.prototype.forEach.call(document.querySelectorAll('.pb-resalta, .pb-atenua, .pb-debatida'), function (n) {
      n.classList.remove('pb-resalta', 'pb-atenua', 'pb-debatida');
    });
    if (activo) activo.setAttribute('aria-pressed', 'false');
    activo = null;
    var v = document.getElementById('pb-guia-vivo'); if (v) v.textContent = '';
  }

  function avisar(txt) { var v = document.getElementById('pb-guia-vivo'); if (v) v.textContent = txt; }

  function llevarA(sel) {
    var n = document.querySelector(sel);
    if (!n) return;
    var rd = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    n.scrollIntoView({ block: 'start', behavior: rd ? 'auto' : 'smooth' });
  }

  function aplicar(a) {
    var D = window.AtlasPaleo;
    if (a.tipo === 'corte' && D) {
      // La línea del tiempo tiene tres escalas: se elige la menor en la que cabe el momento pedido.
      window.PBEscala.para(a.ma);
      var x = window.PBEscala.x(a.ma), n = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.pista, #eje'), function (p) {
        var l = el('div', 'pb-corte'); l.style.left = x + '%'; l.setAttribute('aria-hidden', 'true'); p.appendChild(l);
      });
      var primera = null;
      Array.prototype.forEach.call(document.querySelectorAll('.barra-taxon'), function (b) {
        var t = D.taxones.filter(function (z) { return z.id === b.dataset.id; })[0];
        var dentro = t && t.desde >= a.ma && t.hasta <= a.ma;
        b.classList.add(dentro ? 'pb-resalta' : 'pb-atenua');
        if (dentro) { n++; if (!primera) primera = b; }
      });
      var p0 = document.querySelector('#eje .pb-corte');
      if (p0) p0.setAttribute('data-rotulo', a.rotulo);
      if (primera) { var rd = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; primera.scrollIntoView({ block: 'center', behavior: rd ? 'auto' : 'smooth' }); }
      avisar('Se ha trazado una línea en ' + a.rotulo + ' y se han resaltado las entradas cuyo rango incluye ese momento; las demás quedan atenuadas, aunque alguna barra corta parezca tocar la línea. Cuéntelas y fíjese en su grupo.');
    } else if (a.tipo === 'debatidas' && D) {
      var k = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.barra-taxon'), function (b) {
        var t = D.taxones.filter(function (z) { return z.id === b.dataset.id; })[0];
        if (t && t.debatido) { b.classList.add('pb-debatida'); k++; }
      });
      llevarA('#grafico');
      var tot = D.taxones.filter(function (t) { return t.debatido; }).length;
      avisar((k < tot ? 'En la escala elegida se ven ' + k + ' de las ' + tot + ' entradas debatidas: llevan' : 'Las ' + tot + ' entradas debatidas llevan') + ' ahora un borde discontinuo. Pulse una para leer su nota.');
    } else if (a.tipo === 'leyenda') {
      var ley = document.getElementById('leyenda');
      if (ley) { ley.classList.add('pb-resalta'); llevarA('#leyenda'); }
      avisar('La leyenda queda resaltada: busque el trazo discontinuo y el círculo discontinuo.');
    } else if (a.tipo === 'regiones') {
      window.PBPeriodo('todo');   // las cuentas que pide la tarea son las del mapa completo
      a.ids.forEach(function (id) {
        // En el mapa y, en el teléfono, también en la lista de regiones.
        document.querySelectorAll('.region[data-rid="' + id + '"], .lista-regiones button[data-rid="' + id + '"]').forEach(function (g) { g.classList.add('pb-resalta'); });
      });
      llevarA('#lienzo');
      avisar('Quedan resaltadas Afar, el Rift oriental (Turkana y Olduvai) y la Cuna de la Humanidad. Púlselas una a una.');
    }
  }

  // Si se cambia de escala o de periodo a mano, la línea y los resaltes ya no corresponden: se retiran.
  document.addEventListener('click', function (e) { if (activo && e.target.closest && e.target.closest('#escalas button, #periodos button')) limpiar(); });

  function botonMostrar(a) {
    var btn = el('button', 'pb-mostrar', 'Muéstremelo');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', function () {
      var eraEste = activo === btn;
      limpiar();
      if (eraEste) return;
      aplicar(a);
      activo = btn;
      btn.setAttribute('aria-pressed', 'true');
    });
    return btn;
  }

  function preguntaCerrada(q, i) {
    var id = 'pbq' + (++uid);
    var f = el('fieldset', 'pb-q');
    f.appendChild(el('legend', null, '<span class="pb-q-n">' + (i + 1) + '.</span> ' + q.enunciado));
    var fb = el('p', 'pb-q-fb');
    fb.setAttribute('aria-live', 'polite');
    // Orden aleatorio en cada carga, para que la posición no delate la respuesta correcta.
    var orden = q.opciones.slice();
    for (var k = orden.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var tmp = orden[k]; orden[k] = orden[r]; orden[r] = tmp; }
    orden.forEach(function (o, j) {
      var lab = el('label', 'pb-q-op');
      var inp = document.createElement('input');
      inp.type = 'radio';
      inp.name = id;
      inp.value = String(j);
      lab.appendChild(inp);
      lab.appendChild(el('span', null, o[0]));
      inp.addEventListener('change', function () {
        Array.prototype.forEach.call(f.querySelectorAll('.pb-q-op'), function (l) { l.classList.remove('es-bien', 'es-mal'); });
        lab.classList.add(o[1] ? 'es-bien' : 'es-mal');
        fb.className = 'pb-q-fb ' + (o[1] ? 'bien' : 'mal');
        fb.innerHTML = (o[1] ? '' : '<strong>No es la respuesta.</strong> ') + o[2] + (o[1] ? '' : ' Pruebe otra opción.');
      });
      f.appendChild(lab);
    });
    f.appendChild(fb);
    return f;
  }

  function preguntaAbierta(enunciado, modelo, n) {
    var id = 'pba' + (++uid);
    var d = el('div', 'pb-abierta');
    var lab = el('label', 'pb-abierta-enun', (n ? '<span class="pb-q-n">' + n + '.</span> ' : '') + enunciado);
    lab.setAttribute('for', id);
    d.appendChild(lab);
    var ta = document.createElement('textarea');
    ta.id = id;
    ta.rows = 4;
    ta.setAttribute('aria-describedby', id + '-ayuda');
    d.appendChild(ta);
    var ayuda = el('p', 'pb-abierta-ayuda', 'Escriba primero su respuesta; después podrá compararla con una respuesta modelo. Lo que escriba no se guarda ni se envía.');
    ayuda.id = id + '-ayuda';
    d.appendChild(ayuda);
    var btn = el('button', 'pb-abierta-btn', 'Ver respuesta modelo');
    btn.type = 'button';
    btn.disabled = true;
    var mod = el('div', 'pb-abierta-modelo', '<strong>Respuesta modelo.</strong> ' + modelo + ' <span class="pb-abierta-nota">Compárela con la suya: ¿ha usado un ejemplo del atlas y ha distinguido lo que se sabe de lo que se debate?</span>');
    mod.hidden = true;
    mod.setAttribute('aria-live', 'polite');
    ta.addEventListener('input', function () { btn.disabled = ta.value.trim().length < 30; });
    btn.addEventListener('click', function () {
      mod.hidden = !mod.hidden;
      btn.textContent = mod.hidden ? 'Ver respuesta modelo' : 'Ocultar respuesta modelo';
      if (!mod.hidden) { mod.tabIndex = -1; mod.focus(); }
    });
    d.appendChild(btn);
    d.appendChild(mod);
    return d;
  }

  function guiaFinal(g) {
    var s = el('section', 'pb-compruebe');
    s.setAttribute('aria-labelledby', 'pb-compruebe-t');
    var h = el('h2', 'pb-compruebe-t', 'Compruebe lo aprendido');
    h.id = 'pb-compruebe-t';
    s.appendChild(h);
    s.appendChild(el('p', 'pb-compruebe-intro', 'Elija una opción: cada respuesta explica por qué es correcta o en qué consiste el error.'));
    g.preguntas.forEach(function (q, i) { s.appendChild(preguntaCerrada(q, i)); });
    s.appendChild(preguntaAbierta(g.abierta.enunciado, g.abierta.modelo, g.preguntas.length + 1));
    var idea = el('div', 'pb-idea');
    idea.appendChild(el('p', 'pb-idea-k', 'Idea clave del bloque'));
    idea.appendChild(el('p', 'pb-idea-t', g.idea));
    s.appendChild(idea);
    return s;
  }

  function lecturaFicha() {
    var s = el('section', 'pb-guia pb-guia-ficha');
    s.setAttribute('aria-label', 'Lectura guiada de esta ficha');
    s.appendChild(el('p', 'pb-guia-k', 'Lectura guiada de esta ficha'));
    var ol = el('ol', 'pb-guia-tareas');
    [
      '¿Qué intervalo cubre esta entrada? Compruebe en la <a href="cronologia.html">línea del tiempo</a> con qué otras formas coincidió.',
      '¿Lleva la etiqueta de debate? Si es así, ¿qué se discute: su clasificación, su cronología o su posición?',
      '¿Qué fuentes sostienen la descripción? Distinga lo que afirman los fósiles de lo que se infiere de ellos.',
      '¿Dónde se halló? Relaciónelo en <a href="territorio.html">Territorio</a> con otras entradas de la misma región.'
    ].forEach(function (t) { ol.appendChild(el('li', null, t)); });
    s.appendChild(ol);
    return s;
  }

  function insertarFinal(nodo) {
    var pag = document.querySelector('.pb-pager');
    var pie = document.querySelector('footer.pie');
    var ref = pag || pie;
    if (ref) ref.parentNode.insertBefore(nodo, ref); else document.body.appendChild(nodo);
  }

  var g = GUIAS[pagina];
  var esFichaDetalle = pagina === 'ficha.html' && params.has('id');

  // Parte inicial: se inserta en el punto del documento donde está este script (sin desplazar lo ya pintado).
  if (g && script && !esFichaDetalle && pagina !== 'ficha.html') {
    script.parentNode.insertBefore(guiaInicio(g), script);
  }

  function alTerminar() {
    if (esFichaDetalle) {
      var main = document.getElementById('contenido');
      // Fuera de main#contenido, que es región viva: así no se lee entera sin que nadie lo pida (Datador, R5).
      if (main && main.querySelector('h1')) main.parentNode.insertBefore(lecturaFicha(), main.nextSibling);
    } else if (g) {
      // En el índice de fichas, la guía va después del título de la página (orden de encabezados; Datador, R5).
      if (pagina === 'ficha.html') {
        var m = document.getElementById('contenido');
        var intro = m && m.querySelector('.indice .intro');
        if (intro) {
          // main#contenido es región viva: se silencia mientras se inserta la guía, para que no se lea entera.
          var vivo = m.getAttribute('aria-live');
          m.setAttribute('aria-live', 'off');
          intro.parentNode.insertBefore(guiaInicio(g), intro.nextSibling);
          setTimeout(function () { if (vivo) m.setAttribute('aria-live', vivo); }, 1500);
        }
      }
      insertarFinal(guiaFinal(g));
    }
    // Enlace directo desde las sesiones del DEA («Compruebe lo aprendido»): la sección se crea ahora, así que se lleva a ella.
    if (window.location.hash === '#pb-compruebe-t') {
      var dest = document.getElementById('pb-compruebe-t');
      if (dest) dest.scrollIntoView({ block: 'start' });
    }
    if (pagina === 'aula.html') {
      var lista = document.querySelector('#s-auto') && document.querySelector('#s-auto').parentNode.querySelector('ul');
      if (lista) {
        var items = lista.querySelectorAll('li');
        var cont = el('div', 'pb-aula-auto');
        Array.prototype.forEach.call(items, function (li, i) {
          if (AULA[i]) cont.appendChild(preguntaAbierta(li.innerHTML, AULA[i], i + 1));
        });
        lista.parentNode.insertBefore(cont, lista);
        lista.hidden = true;
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(alTerminar, 0); });
  else setTimeout(alTerminar, 0);
})();
