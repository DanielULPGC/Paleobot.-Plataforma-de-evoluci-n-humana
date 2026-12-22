# Verificación independiente · Imágenes en las fichas del recorrido y visor

**Verificador:** Datador. **Fecha:** 22-12-2026. **Rama:** `imagenes/fichas-recorrido` (f120c29).

## Alcance y método

- Se abrieron las 47 copias de `img/taxones/` y se contrastaron con su pie, su texto alternativo y la ficha de `datos.js` en las 48 correspondencias.
- Se cargaron las 52 fichas en Chromium con Playwright. En la DEA se probaron los modos claro, oscuro y proyección, la impresión, el fallo de carga y la vista Comparar.
- Se ejecutaron las pruebas. En una copia temporal, ya borrada, se introdujeron siete fallos deliberados para medir qué detectan.
- **No pudo comprobarse:** las páginas de Wikimedia Commons (acceso bloqueado). Autoría, licencia y descripción se cotejaron solo con el manifiesto y con lo que se ve en cada imagen. Tampoco se probó con un lector de pantalla real ni con otros navegadores.

## Veredicto general

**CONFIRMADO CON OBSERVACIONES, con cinco correcciones necesarias antes de fusionar (H1 a H5).** Las 48 imágenes cargan. El cambio del pie de *Homo erectus* es correcto.

## Hallazgos que exigen cambios

### H1. *Homo heidelbergensis* ilustrado con el Cráneo 5 de la Sima de los Huesos · DUDOSO
- **Evidencia.** La ficha `neanderthalensis` del mismo recorrido afirma que la Sima «documenta el linaje neandertal temprano». La ficha `heidelbergensis` muestra un cráneo de esa misma Sima, con la cautela «Atribución taxonómica por revisar». Quien lea las dos fichas recibe mensajes opuestos y ninguna explicación.
- **Fuente.** Meyer et al. (2016), *Nature*, doi:10.1038/nature17405. El resumen indica que los homininos de la Sima se relacionan con los neandertales y no con los denisovanos.
- **Otra omisión.** El atlas ya advierte que no se ha comprobado si la pieza es original o réplica (`imagenes-locales.js`, `PIES.heidelbergensis`). El pie nuevo no lo dice.
- **Corrección** (`object` en el manifiesto y en `image_audit.json`): «Cráneo 5 de la Sima de los Huesos (Atapuerca). Se atribuyó a Homo heidelbergensis, pero el ADN nuclear de otros restos de la Sima los acerca a los neandertales (véase esa ficha). No es la mandíbula de Mauer, holotipo de la especie. No se ha comprobado si la pieza es el fósil original o una réplica». Sería mejor sustituirla por una imagen de Mauer con derechos comprobados.

### H2. *Orrorin* y *Ardipithecus kadabba*: dibujos presentados como fósiles · ERRÓNEO
- **Evidencia.** Las dos imágenes son dibujos de línea en blanco y negro. Los pies dicen «Lámina de restos fósiles» y «Composición de fósiles», y los textos alternativos tampoco mencionan que sean dibujos. El atlas ya lo corrigió para *Orrorin* («Lámina de dibujos de línea, no fotografía de los fósiles»).
- **Corrección.**
  - *Orrorin*: «Dibujo de restos fósiles atribuidos a Orrorin tugenensis, identificados con letras de la A a la G; no es una fotografía y no lleva escala».
  - *Ar. kadabba*: «Dibujo de restos fósiles atribuidos a Ardipithecus kadabba; no es una fotografía y no lleva escala».
  - Los textos alternativos deben empezar también por «Dibujo de…».

### H3. *Morotopithecus*: «Fósil de…» sin respaldo · DUDOSO
- **Evidencia.** El pie y el texto alternativo afirman que es un fósil. Para *Proconsul*, del mismo fotógrafo y la misma colección de Tubinga, se advierte que no consta si es original o réplica. El material procede de Uganda, y nada en el repositorio acredita que el original esté en Tubinga.
- **Corrección.** «Paladar con dientes expuesto como Morotopithecus bishopi en Tubinga; no se ha comprobado si es el fósil original o una réplica». Ajustar también el texto alternativo.

### H4. Escape cierra el visor y además saca de la proyección (DEA) · ERRÓNEO
- **Evidencia.** Con la proyección activa y el visor abierto, un solo Escape deja `dialog.open = false` y retira la clase `proyeccion`. Ocurre igual sin pantalla completa. El manejador de `dea.js` solo exceptúa `.ajustes.abierto` y `.panel-secciones.abierto`, pese a que su comentario promete no actuar «si no hay un panel abierto». En clase, cerrar una imagen desmonta la proyección.
- **Corrección.** Añadir `dialog[open]` a ese selector. En pantalla completa, el navegador puede salir de ella por su cuenta. «Cerrar» debe seguir siendo la vía segura.

### H5. Las pruebas no comprueban la función que anuncian · DUDOSO
- **Evidencia.** `test_imagenes_fichas` pasa (4 de 4), pero también pasa con cada uno de estos siete fallos introducidos por separado:
  1. ficha sin pie ni crédito;
  2. ruta de la imagen sin convertir;
  3. visor que no se abre;
  4. foco que no se devuelve;
  5. *H. e. pekinensis* con la foto de *P. boisei*;
  6. DEA sin ampliación;
  7. atlas sin la palabra «Avgjutning skalltak».
- Las pruebas validan datos y presencia de cadenas. El encabezado del archivo promete «imagen, crédito y ampliación».
- **Corrección mínima.** Comprobar que `erectus_pekinensis` apunta a `erectus.jpg`, incluir `imagenes-locales-datos.js` en la prueba del vaciado y añadir una prueba de navegador (abrir, Escape, foco, crédito visible). Si no se añade, el encabezado debe decir que solo se verifican datos y referencias.

## Observaciones que no bloquean

| N.º | Observación | Evidencia | Corrección |
|---|---|---|---|
| O1 | «Copia reducida» no es exacto en tres imágenes | `bahrelghazali` (341 px), `kadabba` (392) y `orrorin` (370) se descargaron del archivo original, sin miniatura (`retrieved_from` sin `/thumb/`). El límite de 500 px sí se cumple en todas | «Copia local, de 500 px de ancho como máximo.» |
| O2 | El pie de página declara todo el contenido CC BY-NC 4.0 | `ficha.html` incluye ahora imágenes CC BY-SA, CC BY, CC0 y de dominio público | Añadir: «salvo las imágenes, que llevan su propia licencia» |
| O3 | La licencia no está enlazada en el visor | Aparece como texto; el enlace sí está en el pie de la ficha | Enlazar `licenciaUrl` también en el visor |
| O4 | La DEA pierde la reserva de espacio de la imagen | A 1280 px, antes de cargar: 44 × 48 px con visor, 288 × 313 sin él. El desplazamiento (CLS) pasa de 0,000 a 0,023 | `.cuerpo-ficha > .figura .pb-ampliar { width: 100%; }` |
| O5 | La ficha del recorrido tampoco reserva espacio | CLS de 0,155 a 390 px con la imagen retrasada 1,2 s; sin el visor es de 0,146, luego la causa es el estilo de la figura | Dar a la imagen un ancho definido, con `aspect-ratio` |
| O6 | «Ampliar» tapa buena parte de las miniaturas de Comparar | En *P. boisei* cubre la mandíbula. El comentario de `dea.js` dice que las miniaturas no se amplían, pero estas sí | Situar el rótulo debajo en `.miniatura` y corregir el comentario |
| O7 | Comparar *H. erectus* con *H. e. pekinensis* muestra dos veces la misma foto | Comprobado en la DEA | Mostrarla una vez o avisar de que es la misma pieza |
| O8 | Pulsar el margen interior del visor lo cierra | El relleno de 24 px cuenta como fondo | Comparar las coordenadas con el rectángulo del diálogo |
| O9 | *Ar. ramidus* y *Au. garhi*: «no precisa si es original o reproducción» se queda corto | Se ven zonas lisas de relleno de otro color | Añadir «con partes reconstruidas a la vista» |
| O10 | *Sahelanthropus*: el texto alternativo dice «vista lateral» | La vista es de tres cuartos | «Vista de tres cuartos» |

## 1. Correspondencias entrada-imagen

Las 48 apuntan al archivo previsto y ninguna muestra un taxón ajeno al declarado. Salvo H1 a H3, los pies son adecuados. Los casos con más riesgo de confusión ya llevan aviso suficiente:

- *Au. bahrelghazali*: es un mapa, no un fósil.
- *H. sapiens*: cráneo calcolítico, mucho más reciente que los primeros fósiles de la especie.
- *Proconsul*: es *Ekembo*.
- *H. bodoensis* y *H. helmei*: la fuente los rotula como *H. heidelbergensis*.
- *H. juluensis*: lámina anterior a la propuesta del nombre.
- Omo I: réplica cuya identificación no se ha verificado.

## 2. Cartela de *Homo erectus* · CONFIRMADO CON OBSERVACIONES

**Transcripción:** «Homo erectus Pekingmänniska. I Kina har man gjort fynd främst i Zhoukoudiangrottan, nära Peking. Detta fynd är omkring 300 000 - 400 000 år. Hjärnvolym 1100ml. Avgjutning skalltak.»

**Traducción:** «Homo erectus, Hombre de Pekín. En China se han hecho hallazgos sobre todo en la cueva de Zhoukoudian, cerca de Pekín. Este hallazgo tiene unos 300 000-400 000 años. Volumen cerebral, 1100 ml. Vaciado de la bóveda craneal.»

- La cita y la traducción del pie son correctas. La traducción es propia, sin diccionario externo.
- **Para `erectus_pekinensis`** la foto es apropiada. La edad de la cartela (300 000-400 000 años) no coincide con la de la ficha (780 000-400 000) y el visor la hace legible. Conviene añadir: «La edad que da la cartela no es la que recoge esta ficha».
- **Para `erectus`** es aceptable, pero la ficha sitúa la especie en el Rift oriental y destaca Drimolen. Conviene añadir «procedente de China».
- **Contradicciones en lo publicado:** ninguna. `dea/`, `ligera/`, el atlas y los créditos coinciden. El texto antiguo solo persiste en `dist/`, que está excluido por `.gitignore`.

## 3. Texto «Sin imagen» · CONFIRMADO en tres, DUDOSO en *H. e. erectus*

- *Anoiapithecus* (identificación), *Chororapithecus* (derechos) y *H. gautengensis* (ambos) tienen el motivo documentado en `pending`.
- `erectus_erectus` **no figura en `pending`** ni en `excluded_candidates`: no consta que se buscara. Además, el propio atlas enlaza una imagen de Sangiran 17, de Java, declarada CC BY-SA 4.0 (`002-script.js`, clave `sangiran_17`).
- **Corrección.** Registrar en `image_audit.json` la búsqueda y el motivo, o evaluar esa imagen. Mientras tanto, para esta entrada: «Sin imagen: todavía no hemos seleccionado una con identificación y derechos de uso comprobados».

## 4. Atribución · CONFIRMADO CON OBSERVACIONES

Autoría, licencia enlazada y enlace a la fuente son visibles en todas las fichas con imagen y en la DEA, también al imprimir y cuando la imagen falla. En el visor constan autoría, licencia y enlace al original. Véanse O1, O2 y O3.

## 5. Accesibilidad y funcionamiento · CONFIRMADO CON OBSERVACIONES

| Comprobación | Resultado |
|---|---|
| Carga de las 52 fichas | 48 con imagen y 4 con aviso; sin errores de consola |
| Teclado | Se abre con Intro y con Espacio; el foco va a «Cerrar» |
| Escape y foco | Cierra y devuelve el foco al botón; véase H4 en proyección |
| Nombre accesible | «Ampliar la imagen: …»; diálogo «Imagen ampliada» |
| Contraste | Mínimo medido 7,41:1 en ficha y DEA (claro, oscuro y proyección) |
| Móvil, 390 px | Sin desbordamiento horizontal; el visor se desplaza en vertical si hace falta |
| Impresión | Imagen y crédito presentes, sin el rótulo «Ampliar» |
| Imagen que falla | Aviso con el texto alternativo; el crédito se conserva y el botón desaparece |
| CSP de la DEA | Sin infracciones |

## 6. Pruebas

- `verificar_repo.py`: 92 superadas, 0 fallidas.
- `tests.test_imagenes_fichas`: 4 de 4. Alcance real, en H5.
- Suite completa en la copia: 136 pruebas, todas superadas.
- Los dos generadores de imágenes reproducen los archivos publicados sin diferencias.

## Riesgos o regresiones

H4 y O4 aparecen con el visor. H1, H2 y H3 son pies anteriores, pero este cambio los lleva por primera vez a las fichas del recorrido.

## Recomendaciones

Corregir H1 a H5 y el registro de `erectus_erectus`. O1, O2 y O6 son arreglos breves que conviene incluir en la misma PR. Los pies deben cambiarse en el manifiesto y en `image_audit.json`, y después regenerar.

## Límites

Es la revisión de un modelo de IA, sin acceso a Wikimedia Commons ni a las piezas. No sustituye la revisión experta. De Meyer et al. (2016) se consultó solo el resumen.

## Respuesta del Excavador

| Hallazgo | Decisión |
|---|---|
| H1 | Pie de *H. heidelbergensis* corregido con la redacción propuesta y Meyer et al. (2016). La sustitución por Mauer queda pendiente del acceso a Wikimedia. |
| H2 | *Orrorin* y *Ar. kadabba*: pie y texto alternativo empiezan por «Dibujo de». |
| H3 | *Morotopithecus*: «no se ha comprobado si es el fósil original o una réplica». |
| H4 | `dialog[open]` añadido a la excepción de Escape. Comprobado en navegador: el visor se cierra y la proyección sigue. |
| H5 | Pruebas ampliadas a nueve: correspondencia de *pekinensis*, montaje de la ficha, vaciado también en el atlas, Escape, y apertura, crédito y foco del visor en un DOM simulado en Node. No hay prueba automática en navegador; se hizo a mano con Playwright. |
| `erectus_erectus` | El aviso dice «todavía no tenemos una», cierto para las cuatro. Evaluar Sangiran 17 queda pendiente del acceso a Wikimedia. |
| O1, O2, O3 | Aplicadas: «Copia local», excepción de licencia para las imágenes y licencia enlazada en el visor. |
| O4, O5, O6, O7, O8 | Aplicadas: hueco reservado en DEA y ficha, rótulo bajo la miniatura en Comparar, foto compartida mostrada una vez y margen interior que ya no cierra. |
| O9, O10 | No aplicadas en esta PR: pies anteriores, sin error que confunda la entrada. Quedan propuestas. |
| Cartela de *erectus* | Añadidos «procedente de China» y el aviso sobre la edad de la cartela. |
