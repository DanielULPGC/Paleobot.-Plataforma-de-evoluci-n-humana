# Verificación independiente (Datador) · Cronología: «Cómo leer una barra» y «Un corte en el tiempo, resuelto»

- **Fecha:** 17-12-2026
- **Rama verificada:** `recorrido/figuras-cronologia` (commit `dcec0e2`), comparada con `recorrido/esquemas-mejorados`.
- **Objeto:** `/tmp/t/diff_cro.patch`. Se ha comprobado que es idéntico a `git diff recorrido/esquemas-mejorados -- atlas tests`. Quedan fuera de la verificación `provenance/` y la instantánea de `docs/historial/`, como fija el protocolo.
- **Protocolo:** `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. Se usa su escala: CONFIRMADO, CONFIRMADO CON OBSERVACIONES, DUDOSO y ERRÓNEO. En la escala del encargo, CONFIRMADO equivale a CORRECTO.

## 1. Alcance y método

Se ha revisado lo siguiente:

1. Los textos nuevos de las dos figuras: título, «Cómo leer esta figura», «Qué muestra», «Qué no muestra», nota, `<title>` y `<desc>`. Se han cotejado con el código y la leyenda de `atlas/recorrido/cronologia.html`.
2. El recuento del corte en 3,5 Ma. Se ha recalculado con Node cargando `atlas/recorrido/datos.js` de forma independiente (script propio en `/tmp/t/calc_corte.cjs`). Se ha cotejado también con la cronología revisada de `assets/cronologia-tipada.js`, que usa la misma vista.
3. La coherencia con las tareas de la guía (`guia.js`) y con su acción interactiva de corte.
4. El término nuevo del glosario contextual frente a `dea/glosario.js`.
5. La accesibilidad. Se renderizó con Playwright (`shot.cjs`: escritorio, móvil 390 px y esquema oscuro) y se sacaron capturas propias de la vista y de la figura ampliada. Los colores se leyeron con `getComputedStyle` y el contraste se calculó según WCAG.
6. El ajuste de la prueba y la ejecución de `scripts/verificar_repo.py` y `tests.test_figuras_recorrido`.

**Fuentes externas consultadas:**
- La página del artículo de Haile-Selassie et al. (2015) en nature.com (resumen).
- La ficha bibliográfica de Haile-Selassie et al. (2025) en el repositorio de la Washington University (resumen).
- La nota de prensa de la ASU (26-11-2025).

**No se pudo comprobar:**
- El texto completo de Wood y Boyle (2016). No se ha confirmado si su tabla incluye *A. deyiremeda* ni con qué rango.
- El DOI del artículo de 2025 que figura en `assets/cronologia-tipada.js` (10.1038/s41586-025-09714-4). La ficha consultada no lo muestra.

No se ha modificado ningún fichero del repositorio.

## 2. Comprobaciones automáticas

| Comprobación | Resultado |
|---|---|
| `python3 scripts/verificar_repo.py` | 92 superadas y 0 fallidas. `release_gate: NO_GO` es el valor fijo que exige el propio script, no un fallo. |
| `python3 -m unittest tests.test_figuras_recorrido` | 4 pruebas, OK. |
| Playwright (escritorio, móvil, oscuro) | 2 figuras montadas, 1 término marcado («registro fósil») y ningún error de consola. No hay desbordamiento horizontal de la página (scrollWidth = ancho del visor). |

## 3. Veredicto por cambio

### H1 · Figura 1: «una barra resume un registro fósil, no la vida de una especie» — **CONFIRMADO**

**Evidencia.** La idea es correcta. Los primeros y últimos fósiles conocidos de un taxón solo acotan su duración por dentro, y la aparición real será anterior y la extinción posterior (efecto Signor-Lipps). Las líneas discontinuas «¿antes?/¿después?» lo expresan bien. «Qué no muestra», que dice que no se puede leer cuánto antes ni que ocupara todo el territorio, también es correcto y útil.

El propio Atlas usa esta formulación: el registro de *A. afarensis* en `cronologia-tipada.js` dice «envolvente del registro fósil seleccionado, no duración taxonómica continua».

### H2 · «Cada barra va del fósil más antiguo al más reciente que el Atlas registra para esa entrada» — **DUDOSO**

**Evidencia.** La afirmación es general, pero no vale para todas las entradas de la línea del tiempo. La misma vista lo contradice en estos casos:

- ***A. prometheus*** (3,83-3,51). Según su nota en `datos.js`, «la barra es su edad cosmogénica, 3,67 ± 0,16 Ma» de un solo esqueleto (StW 573). Es el margen de error de una fecha, no un registro de más antiguo a más reciente.
- ***K. platyops*** y ***A. bahrelghazali***. `cronologia-tipada.js` los clasifica como `point_estimate`: «edad contextual ~3,5 Ma»; «no se agregan otros ejemplares en una duración taxonómica»; KT12/H1 tiene «3,58 ± 0,27 Ma». Sus barras (3,5-3,3 y 3,6-3,0) son rangos de compilación (Wood y Boyle) y no van de un fósil a otro.
- ***H. longi*** (309-146 ka). El extremo antiguo es el límite del horizonte de procedencia, como ya anota el código de la vista.
- ***H. sapiens***. La barra llega al presente: es una especie viva y no tiene «fósil más reciente» ni «desaparición».

**Propuesta.** Matizar «Cómo leer esta figura» así: «En la mayoría de las entradas, la barra va del fósil más antiguo al más reciente que recoge el Atlas. Cuando solo hay un fósil fechado, la barra es el margen de esa fecha o un rango de compilación: lo dice su ficha al pulsar la barra.»

### H3 · «… y los colores de la leyenda, de qué tipo es la datación» — **ERRÓNEO**

**Evidencia.** En `cronologia.html` el color de cada barra es el del clado: `b.style.backgroundColor = CLADOS[ck].color`, y la leyenda `#leyenda` es la de clados. El tipo de datación no va en colores. Lo indican la textura de la franja inferior (lisa, rayada o punteada), la marca ◂ y los bordes, según la leyenda «Qué se fechó». Además, «qué se fechó» y «tipo de datación» son en la vista la misma información (directa, indirecta o mixta), así que la frase parece separar dos códigos que no existen como tales.

**Propuesta.** «La franja inferior dice qué se fechó: lisa, el propio fósil; rayada, lo que lo rodea; punteada, ambas cosas. El color de la barra indica el grupo (clado).»

### H4 · La franja inferior (directa/indirecta) corresponde a la vista — **CONFIRMADO CON OBSERVACIONES**

**Evidencia.** La vista dibuja en efecto una franja inferior de 7 px con el significado «qué se fechó». Está en el CSS del 11-12-2026 y en la leyenda `.leyenda-datacion`, y la definición «el propio fósil (directa) o lo que lo rodea (indirecta)» coincide con ella. Hay tres observaciones:

- **Aspecto distinto.** En la figura la franja es una banda lisa y clara (`f-g3`, verde claro) sobre una barra verde. En la vista es una franja oscura y texturada sobre una barra ocre (captura propia). El alumnado puede no reconocerla.
- **Casos omitidos.** La figura no incluye «mixta» ni el caso «sin datación revisada», en el que la barra no tiene franja.
- **`<desc>` sin dibujo.** El `<desc>` menciona «una punta en el extremo izquierdo señalaría una edad mínima», pero esa punta no se dibuja. Quien usa lector de pantalla recibe un elemento que no ve quien mira la figura, y al revés: falta el rótulo visible.

**Propuesta.**
- Dibujar la franja oscura y, si cabe, tres muestras pequeñas (lisa, rayada y punteada) con su rótulo.
- Dibujar la marca ◂ con el rótulo «edad mínima: puede ser más antiguo», o retirarla del `<desc>`.

### H5 · Recuento del corte en 3,5 Ma y marcas de «debatido» — **CONFIRMADO CON OBSERVACIONES**

**Evidencia (recálculo propio).**
- Con el filtro del diff (`c !== 'basales'`, `desde > 2,5`, `hasta < 4,5`) la ventana tiene 9 entradas: *anamensis*, *afarensis*, *prometheus*, *bahrelghazali*, *platyops*, *deyiremeda*, *africanus*, *aethiopicus* y *garhi*.
- Cruzan 3,5 Ma con el criterio inclusivo `desde ≥ 3,5 ≥ hasta` estas cuatro: *A. afarensis* (3,9-2,9), *A. bahrelghazali* (3,6-3,0), *K. platyops* (3,5-3,3) y *A. deyiremeda* (3,5-3,3).
- Sin el filtro de clado, el resultado es el mismo: ninguna entrada «basal» cruza 3,5 Ma.
- La marca `debatido: true` está en *bahrelghazali*, *platyops* y *deyiremeda*, y no en *afarensis*. En la figura renderizada se ve así: tres barras destacadas con borde discontinuo y una lisa.
- La guía usa el mismo criterio inclusivo en su acción de corte (`t.desde >= a.ma && t.hasta <= a.ma`), así que los dos recuentos son coherentes.

**Observaciones.** El recuento depende del redondeo:
- *K. platyops* y *A. deyiremeda* no «cruzan» la línea: **empiezan** exactamente en 3,5.
- *A. prometheus* acaba en 3,51 y queda en gris. Visualmente su barra toca la línea (captura ampliada). Su edad, 3,67 ± 0,16 Ma, es estadísticamente compatible con 3,5 Ma por el borde.

Con otro redondeo el resultado sería 3, 4 o 5. El texto solo atribuye la variación a la clasificación.

**Propuesta.** Añadir a «Qué no muestra»: «… y también según el redondeo y la incertidumbre de las fechas: dos barras empiezan justo en 3,5 Ma y la de *A. prometheus* se queda a 0,01 Ma.»

### H6 · «Las barras en gris son de la misma ventana, pero no llegan a 3,5 Ma» — **DUDOSO** (redacción)

**Evidencia.** El texto solo es exacto para las entradas que empiezan después (*africanus*, *aethiopicus*, *garhi*). *A. anamensis* (4,2-3,8) y *A. prometheus* terminan **antes** de 3,5 Ma: no es que «no lleguen», es que ya han acabado. En lectura temporal, «no llegan» sugiere una sola dirección.

**Propuesta.** «Las barras en gris son de la misma ventana, pero su registro termina antes de 3,5 Ma o empieza después.»

### H7 · «cada barra de color que la cruza es una entrada con registro fósil en ese momento» — **DUDOSO** (precisión)

**Evidencia.** Que la barra cubra 3,5 Ma significa que ese momento cae entre su fósil más antiguo y el más reciente. No significa que haya un fósil fechado en 3,5 Ma. La Figura 1 enseña precisamente esa distinción. La guía lo formula con más precisión: «entradas cuyo rango incluye ese momento».

**Propuesta.** «… cada barra de color que la cruza (o empieza en ella) es una entrada cuyo rango incluye ese momento.»

### H8 · «sus fósiles proceden de regiones distintas de África, del Afar al Chad» — **ERRÓNEO**

**Evidencia.**
- **Datos del propio Atlas.** En `datos.js`, *A. afarensis* y *A. deyiremeda* tienen las dos `region: 'afar'`. La nota de *deyiremeda* dice que «sugiere la coexistencia de varias especies de australopitecos».
- **Haile-Selassie et al. (2015).** El resumen en *Nature*, 521, 483-488 (https://doi.org/10.1038/nature14448) sitúa *A. deyiremeda* en Woranso-Mille (Afar central), en depósitos de 3,3-3,5 Ma. Concluye que en el Afar vivieron entonces «at least two contemporaneous hominin species».
- **Haile-Selassie et al. (2025).** *Nature*, 648, 640-648 (ficha de la Washington University): la especie se describió como «contemporaneous with *Australopithecus afarensis* in the Ethiopian Afar Rift».
- **ASU (26-11-2025).** La nota de prensa presenta Woranso-Mille como el único sitio con pruebas claras de dos especies emparentadas que vivieron a la vez en la misma zona.

Por tanto, dos de las cuatro entradas son precisamente el caso mejor documentado de coexistencia en la misma región. La frase dice lo contrario y debilita el mensaje didáctico de la figura.

El arco geográfico «del Afar al Chad» sí es correcto como extensión: Afar, Turkana (*platyops*), Chad (*bahrelghazali*) y, para *afarensis*, también Laetoli en Tanzania.

**Propuesta.** «Tampoco que se encontraran. Coincidir en el tiempo no prueba que hubiera contacto: unas proceden de regiones alejadas (Chad, Turkana) y otras comparten región (*A. afarensis* y *A. deyiremeda*, en el Afar). Solo la estratigrafía de cada yacimiento permite saber si coincidieron en el mismo lugar (véase Territorio).» Conviene además que «Territorio» sea un enlace a `territorio.html`. Ahora es texto plano y la barra de navegación de `cronologia.html` no lo enlaza.

### H9 · «varias de esas atribuciones se debaten, y el número cambia según la clasificación» — **CONFIRMADO**

**Evidencia.** Tres de las cuatro entradas llevan `debatido: true`, y sus notas en `datos.js` explican el debate:
- *platyops*: «podría ser una variante de *A. afarensis* o reflejar distorsión tafonómica».
- *bahrelghazali*: «su validez específica es discutida».
- *deyiremeda*: «su validez es debatida».

El título de la fuente citada, *Hominin taxic diversity: Fact or fantasy?*, trata justamente de cómo la diversidad depende de la taxonomía que se adopte.

### H10 · «Qué muestra»: «… la evolución humana no fue una sucesión de una especie tras otra» — **DUDOSO** (alcance de la conclusión)

**Evidencia.** El texto apoya la conclusión en un corte donde tres de las cuatro entradas son atribuciones debatidas. Si se agrupan en *A. afarensis*, como hacen algunos autores, el corte de 3,5 Ma deja de mostrar varias especies. «Qué no muestra» lo reconoce a medias, pero «Qué muestra» afirma la conclusión sin condición. El argumento más sólido a esa edad es el de Woranso-Mille: dos formas contemporáneas en la misma región, incluido el pie de Burtele, atribuido a *A. deyiremeda* en 2025.

**Propuesta.** «Según la clasificación que sigue el Atlas, hace 3,5 Ma había registro de varias entradas a la vez, de *Australopithecus* y de *Kenyanthropus*. Aunque varias se debaten, en el Afar hay pruebas de al menos dos formas contemporáneas. Es un indicio de que la evolución humana no fue una sucesión de una especie tras otra; los cortes de la guía permiten comprobarlo con grupos menos discutidos.»

### H11 · Fuente `woodBoyle2016` — **CONFIRMADO CON OBSERVACIONES**

**Evidencia.** Es pertinente por dos motivos:
1. Es la fuente única que `datos.js` declara para los rangos `desde`/`hasta` de las cuatro entradas que cruzan. Son los números que dibuja la figura.
2. Su objeto es la diversidad taxonómica de los homininos y su dependencia de la clasificación.

No respalda, en cambio, la afirmación geográfica ni la de coexistencia. No se pudo comprobar en el texto completo si recoge *A. deyiremeda*, descrita en 2015.

**Propuesta.** Añadir en `fuentesExtra` (el mecanismo ya existe en `figuras.js`): Haile-Selassie, Y., et al. (2015). New species from Ethiopia further expands Middle Pliocene hominin diversity. *Nature*, 521, 483-488, DOI 10.1038/nature14448 (comprobado en nature.com). Si se añade el artículo de 2025, conviene comprobar antes su DOI, que esta verificación no ha podido confirmar.

### H12 · `<desc>` de la Figura 2: «Barras de las entradas de homininos del Atlas entre 4,5 y 2,5 millones de años» — **DUDOSO**

**Evidencia.** El filtro excluye el clado `basales` y con él a *Ardipithecus ramidus* (4,5-4,3 Ma). Es un hominino según el uso habitual y cumple las condiciones de la ventana (`desde` 4,5 > 2,5; `hasta` 4,3 < 4,5). El `<desc>` promete todas las entradas de homininos de la ventana y omite una. El recuento de 3,5 Ma no cambia.

**Propuesta.** Hay dos opciones:
- Quitar la exclusión de `basales`. *A. ramidus* aparecería como barra gris en el borde izquierdo.
- Reformular el `<desc>`: «Barras de las entradas de *Australopithecus*, *Kenyanthropus* y *Paranthropus* del Atlas entre 4,5 y 2,5 millones de años.»

También debería avisarse de que las barras que siguen fuera de la ventana (*africanus* hasta 2,0 Ma) se cortan en el borde.

### H13 · El mismo trazo discontinuo con significados distintos — **DUDOSO**

**Evidencia.** En la misma página, el borde discontinuo tiene tres significados:
- En la barra de la vista, «hay otra edad publicada» (`.alternativas`, leyenda «Qué se fechó»).
- En la Figura 2, «atribución en debate».
- En la Figura 1, las líneas discontinuas son «antes/después posibles».

*A. prometheus* lleva borde discontinuo en la vista (`alternative_intervals`) y en la figura (`debatido`) por razones distintas. La acción «debatidas» de la guía usa un contorno discontinuo exterior (`outline` con `--debatida`), así que la figura se alinea con la guía pero choca con la leyenda de la vista. El conflicto de fondo ya existía antes de este diff; el diff lo hace más visible.

**Propuesta.** En la Figura 2, marcar el debate con un signo que no se confunda, por ejemplo «(?)» tras el nombre o un asterisco con rótulo. Si se prefiere el borde, explicitarlo: «En esta figura, el borde discontinuo marca una atribución en debate. En la línea del tiempo, el borde discontinuo de una barra indica que hay otra edad publicada.» Conviene elevar a la titular la unificación del código.

### H14 · Tarea nueva de la guía y coherencia con los cortes de 1,9 Ma y 60 ka — **CONFIRMADO**

**Evidencia.**
- El ejemplo resuelto se limita a 3,5 Ma y no anticipa el resultado de 1,9 Ma ni el de 60 ka. Según `datos.js`, en 1,9 Ma cruzan 6 entradas (*P. boisei*, *P. robustus*, *H. habilis*, *H. erectus*, *H. rudolfensis* y *H. ergaster*). En 60 ka cruzan *H. neanderthalensis*, *H. floresiensis*, *H. sapiens*, *H. luzonensis*, Penghu 1 y el linaje denisovano. Ningún nombre de esos grupos aparece en las figuras.
- La tarea remite correctamente a la ubicación real de las figuras: se insertan tras `.criterio` y antes de `#grafico`, según el orden comprobado en el DOM.

**Observación fuera del alcance del diff.** En la guía preexistente, la respuesta correcta de la pregunta de 1,9 Ma incluye *H. gautengensis*. En `datos.js` esa entrada va de 1,78 a 1,49 Ma, así que no cruza 1,9 Ma y la acción interactiva no la resalta. Se recomienda revisarlo en otra PR.

### H15 · Glosario contextual: «registro fósil» — **CONFIRMADO**

**Evidencia.** La entrada existe literalmente en `dea/glosario.js` («Conjunto de restos y evidencias preservadas; está condicionado por muestreo, tafonomía y accesibilidad geológica»). Es pertinente para la Figura 1. Se marca en su primera aparición («Qué muestra» de la Figura 1) en las tres capturas. La prueba `test_glosario_contextual_solo_usa_entradas_del_atlas` lo cubre.

### H16 · Accesibilidad — **CONFIRMADO CON OBSERVACIONES**

**Correcto:**
- Las dos figuras tienen `role="img"` y `aria-labelledby` con `<title>` y `<desc>`, y no cargan nada externo.
- Contraste del texto sobre el lienzo (`--superficie` #243026): `--tinta` 11,0:1, `--tinta-3` 6,1:1, `--acento` 7,4:1.
- No hay texto sobre `--arena`, `--tierra`, `--ocre`, `--siena`, `--terracota` ni `--mar`, y ningún elemento nuevo usa esas variables.
- Distinguir «cruza / no cruza» no depende solo del color: el nombre va también en negrita o en tono suave.

**Observaciones:**
- **Equivalencia textual de la Figura 2 (DUDOSO).** El `<desc>` da el número («la cortan 4 barras») pero no los nombres. Los rótulos del SVG quedan ocultos tras `role="img"`, y el pie tampoco los nombra. Un usuario de lector de pantalla no puede saber qué cuatro entradas son. Propuesta: generar en el `<desc>` la lista de nombres de las barras que cruzan (ya se dispone de ella en el bucle) y marcar cuáles están en debate.
- **Contraste no textual (WCAG 1.4.11).** Las barras grises (`f-g1`) tienen 2,19:1 frente al lienzo y la barra de la Figura 1 (`f-g2`), 2,71:1, por debajo de 3:1. Propuesta: contorno de 1 px en `--tinta-3` (6,1:1).
- **Línea de corte.** La línea se dibuja antes que las barras y queda oculta dentro de las barras destacadas (captura ampliada). Propuesta: dibujarla después de las filas, o con un halo de `--superficie`.
- **Móvil (390 px).** El SVG tiene un mínimo de 420 px. Se muestra el aviso «Deslice en horizontal» y la página no desborda. Aun así, los rótulos de 12,5 unidades quedan a unos 10 px efectivos, y en la vista inicial no se ven las barras de *aethiopicus* y *garhi* ni el final de *afarensis*. Es aceptable por el aviso, pero mejorable.
- **Modo oscuro.** El recorrido es siempre oscuro (`integracion.css`), así que las capturas «esc» y «osc» son idénticas. No hay un tema claro distinto que verificar en esta vista.

### H17 · Ajuste de la prueba `test_cifras_hipoteticas_declaradas` — **CONFIRMADO CON OBSERVACIONES**

**Evidencia.** Aceptar «datos.js» además de «hipot» es legítimo: las cifras de la Figura 2 no son hipotéticas, se calculan de los datos del Atlas. Pero la condición se ha debilitado. Bastaría con que la nota de cualquier figura mencionara «datos.js» por cualquier motivo para que pasaran cifras escritas a mano. Además, nada comprueba que el recuento dibujado sea el correcto.

La cabecera de `figuras.js` sigue diciendo «cuando llevan cifras, son hipotéticas y se declaran como tales», lo que ya no es cierto para esta figura.

**Propuestas:**
1. En la sonda, exportar `dinamica: /AtlasPaleo/.test(d.svg.toString())` y exigir, en la rama «datos.js», que la figura lea realmente `window.AtlasPaleo` y que la nota diga «calculad… a partir de datos.js».
2. Añadir una prueba que recalcule en la sonda las entradas que cruzan 3,5 Ma y compruebe que coinciden con el número del rótulo «3,5 Ma: N entradas» y con el número de barras `f-g3`.
3. Actualizar la cabecera de `figuras.js`: «… las cifras son hipotéticas y se declaran, o se calculan de datos.js y se dice».

## 4. Riesgos o regresiones detectados

- No se detectan regresiones de datos, identificadores, DOI ni código. `datos.js` no cambia. Los scripts nuevos se cargan después de `datos.js` y del script de la vista, y no hay errores de consola.
- Si `datos.js` no cargara, la Figura 2 diría «3,5 Ma: 0 entradas». La vista ya muestra entonces su propio error, pero la figura afirmaría un dato falso. Se recomienda que `svgCorte` devuelva un aviso en lugar del dibujo cuando falte `window.AtlasPaleo`.
- Riesgo didáctico principal: la frase errónea sobre «regiones distintas» (H8) y la de «colores de la leyenda» (H3). El alumnado, sin formación previa, las tomará como conocimiento.

## 5. Recomendaciones, por prioridad

1. Corregir H3 y H8 antes de fusionar. Son ERRÓNEO.
2. Resolver o señalar a la titular H2, H6, H7, H10, H12 y H13 (DUDOSO). Las redacciones propuestas son breves y no exigen cambiar el cálculo.
3. Completar el `<desc>` de la Figura 2 con los nombres (H16) y endurecer la prueba (H17).
4. Revisar en otra PR la mención de *H. gautengensis* en la respuesta de 1,9 Ma de la guía (H14, fuera del alcance).

## 6. Límites

- El verificador es otro modelo de IA. Se han leído resúmenes y fichas, no el texto completo de Wood y Boyle (2016) ni de Haile-Selassie et al. (2015, 2025).
- No se ha verificado el DOI del artículo de 2025 que cita `cronologia-tipada.js`.
- No se ha probado con lector de pantalla real ni en el modo de proyección.
- Esta verificación no sustituye a la revisión experta (D5) ni al piloto con el alumnado. La fusión depende solo del sí explícito de la titular.

## Fuentes externas comprobadas

- Haile-Selassie, Y., Gibert, L., Melillo, S., et al. (2015). New species from Ethiopia further expands Middle Pliocene hominin diversity. *Nature*, 521, 483-488. https://doi.org/10.1038/nature14448 (resumen en nature.com).
- Haile-Selassie, Y., Schwartz, G. T., Prang, T. C., Saylor, B. Z., Deino, A., Gibert, L., Ragni, A., y Levin, N. E. (2025). New finds shed light on diet and locomotion in *Australopithecus deyiremeda*. *Nature*, 648, 640-648. Ficha en profiles.wustl.edu; DOI no comprobado.
- Arizona State University News (26-11-2025). «New research by ASU paleoanthropologists: 2 ancient human ancestors were neighbors».

## Respuesta del Excavador

Aplicadas en la misma rama, antes de abrir la PR:

| Hallazgo | Decisión |
|---|---|
| H2 | «Cómo leer esta figura» matiza que, cuando solo hay un fósil fechado, la barra es el margen de esa fecha o un rango de compilación; «Qué muestra» exceptúa a *H. sapiens*, especie viva. |
| H3 (ERRÓNEO) | Corregido: la franja dice qué se fechó (lisa, rayada o punteada, según la leyenda), el color indica el grupo y ◂, una edad mínima. |
| H4 | El `<desc>` ya no menciona la punta de edad mínima, que no se dibuja; el rótulo y el `<desc>` incluyen «ambos» (mixta) y remiten a la leyenda, que ya está encima con las tres texturas. |
| H5 | «Qué no muestra» advierte del efecto del redondeo (dos barras empiezan en 3,5 Ma; *A. prometheus* se queda a 0,01 Ma). |
| H6, H7 | Redacciones propuestas adoptadas: «rango que incluye ese momento» y «termina antes o empieza después». |
| H8 (ERRÓNEO) | Corregido: unas entradas proceden de regiones alejadas (Chad, Turkana) y otras comparten región (*A. afarensis* y *A. deyiremeda*, en el Afar); «Territorio» es un enlace. |
| H10 | «Qué muestra» se condiciona a la clasificación del Atlas y se apoya en la coexistencia documentada en el Afar. |
| H11 | Se añade Haile-Selassie et al. (2015), doi:10.1038/nature14448, comprobado en Crossref. No se añade el artículo de 2025, cuyo DOI no se ha verificado. |
| H12 | Se quita la exclusión de los basales: *Ardipithecus ramidus* aparece en gris (abreviado «Ar.» para no confundirlo con *Australopithecus*); el `<desc>` avisa de que las barras que se salen de la ventana se cortan en su borde. |
| H13 | El debate se marca con «(?)» tras el nombre, no con borde discontinuo, para no chocar con la leyenda de la vista («hay otra edad publicada»). La unificación general de convenciones queda para la titular. |
| H14 | Corregida, además, la respuesta de la guía para 1,9 Ma: se retira *H. gautengensis* (1,78-1,49 Ma en `datos.js`), que no cruza ese corte. |
| H16 | El `<desc>` nombra las entradas que cruzan; barras grises y barra de la figura 1 con contorno `--tinta-3`; la línea de corte se dibuja sobre las barras, con halo. Móvil: igual que el resto de figuras (aviso de desplazamiento). |
| H17 | Prueba endurecida: si la figura lee `AtlasPaleo`, la nota debe decir «calculado a partir de datos.js»; nueva prueba que recalcula el corte de 3,5 Ma y lo compara con el rótulo y con las barras destacadas. Cabecera de `figuras.js` actualizada. |
| Riesgo | Sin `datos.js`, la figura 2 muestra un aviso en lugar de un recuento de cero. |

Comprobado tras los cambios: `verificar_repo` 92/92; `tests.test_figuras_recorrido` (5 pruebas) OK; render sin errores en escritorio, móvil y oscuro.
