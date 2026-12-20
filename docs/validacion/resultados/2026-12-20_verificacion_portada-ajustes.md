# Verificación independiente (Datador) · Portada «Estrato», segunda auditoría

**Fecha:** 20-12-2026
**Rama:** `portada/ajustes-auditoria` (commit `3b7e32e`, un commit por delante de `origin/main`)
**Objeto:** diff `/tmp/t/diff_portada2.patch` sobre `atlas/recorrido/portada-estrato.html`, `atlas/recorrido/estrato/estrato.css`, `atlas/recorrido/estrato/estrato.js` y `tests/test_portada_estrato.py`.
**Protocolo:** `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. Escala pedida: CORRECTO / DUDOSO / ERRÓNEO. Cuando un cambio es correcto pero conviene ajustar algo que no bloquea, se indica «CORRECTO con observaciones», equivalente a CONFIRMADO CON OBSERVACIONES en el protocolo.

---

## 1. Alcance y método

- He leído el diff completo y el estado resultante de los cuatro ficheros. No he visto el razonamiento del Excavador ni el informe del Estratígrafo.
- **Recuentos:** he contado las fichas `<details class="species">` de `ligera/index.html` y he leído su sección `#subespecies`. Las entradas de `atlas/recorrido/datos.js` las he contado cargando el módulo en Node (`window.AtlasPaleo.taxones`).
- **Regiones:** he contrastado las regiones nuevas con `datos.js` (campos `desde`, `hasta`, `region` y la tabla `regiones`), con la «Localidad del catálogo» de las fichas de `ligera/index.html` y con `img/taxones/CREDITOS.md`.
- **Navegador:** he usado Playwright (Chromium) contra `http://localhost:8765`. El servidor ya estaba activo y no lo he detenido. He ejecutado:
  - el guion dado, `/tmp/cap/portada2.cjs`, que genera las capturas `/tmp/cap/p2-{esc,movil}-{columna,tarjetas,piezas}.png`;
  - guiones propios en `/tmp/dat_cap/`:
    - `tactil.cjs`: interacción con ratón, teclado y pantalla táctil emulada por CDP;
    - `sinescena.cjs`: página sin WebGL, sin `datos.js` o sin Three.js;
    - `nojs.cjs`: página sin JavaScript;
    - `ax.cjs`: árbol de accesibilidad;
    - `fondos.cjs`, `fondos2.cjs`, `contraste.py` y `tiers.py`: contraste medido sobre el fondo real;
    - `hero.cjs`: comparación con `origin/main`, servido aparte en el puerto 8766 desde una copia hecha con `git archive` en `/tmp/dat_main`; he detenido ese servidor al terminar.
- **Contraste:** he medido el fondo real de cada elemento que usa `--tinta-clara-2` o `--tinta-clara-3`. Para ello he hecho transparente el texto (con `bypassCSP` solo en la prueba), he recortado la caja de cada elemento y he tomado el percentil 98 de luminancia del fondo como caso desfavorable. Después he compuesto el blanco con alfa .86 o .78 sobre cada píxel y he calculado la razón de contraste WCAG 2.x. Lo he hecho en 1280 × 900 y en 390 × 844.
- **Pruebas:** `python3 -m unittest tests.test_portada_estrato` y `python3 scripts/verificar_repo.py`. Este último lo he ejecutado también sobre la copia de `origin/main`, como referencia.
- **Sin cambios en el repositorio.** No he modificado ningún fichero; `git status` sigue limpio.

---

## 2. Veredicto por cambio

### (a) «50 fichas + 2 subespecies» en la tarjeta de la Consulta ligera · **CORRECTO con observaciones**

**Evidencia.**
- `ligera/index.html` contiene exactamente **50** fichas `<details class="species" id="sp-…">`.
- `datos.js` contiene **52** entradas en `taxones`.
- La sección `#subespecies` de ligera dice, literalmente: «El atlas cuenta 52 entradas: las 50 fichas de esta consulta (una de ellas, "H. erectus soloensis", corresponde a la subespecie de Ngandong) y estas dos, que el catálogo original no desarrolla». Esas dos son *Homo erectus erectus* y *H. e. pekinensis*.
- La entradilla de ligera repite «50 fichas … más 2 subespecies de *Homo erectus* que el atlas recoge sin ficha ampliada (52 entradas en total)».
- La cifra es exacta y coherente con «52 en el catálogo» y «Entradas 52» de la misma portada.

**Observaciones.**
1. **Puede inducir a error.** «+ 2 subespecies» puede hacer creer al alumnado que el atlas solo recoge dos subespecies o que las 50 fichas no incluyen ninguna. Entre las fichas hay al menos dos taxones con rango de subespecie: *H. erectus soloensis* y *H. sapiens idaltu*. Lo que distingue a las dos de la tarjeta es que **no tienen ficha ampliada**. Propuesta: «50 fichas + 2 subespecies sin ficha» o «52 entradas: 50 con ficha».
2. **Maquetación.** En escritorio (1280 px, cuatro columnas), la píldora `.tarjeta-dato` parte el texto en dos líneas (captura `p2-esc-tarjetas.png`) y se ve como una mancha ovalada. Propuesta: `white-space: nowrap` en `.tarjeta-dato` o un texto más corto.

### (b) Vitrina en orden cronológico y con región

#### (b1) Orden · **CORRECTO**

- `desde` en `datos.js`: *Sahelanthropus* 7,2; *A. afarensis* 3,9; *H. neanderthalensis* 0,43; *H. naledi* 0,335 Ma.
- El orden nuevo es decreciente por edad inicial, que es el criterio que declara la prueba.
- Las cuatro edades visibles coinciden con `desde`–`hasta` de `datos.js`.
- **Nota didáctica, no bloquea.** Por el extremo reciente, *H. naledi* (236 ka) acaba antes que *H. neanderthalensis* (40 ka): el rango neandertal envuelve al de *naledi*. Si interesa que el alumnado lo note, la entradilla podría decir «ordenadas por su registro más antiguo».

#### (b2) Integridad de las piezas tras el intercambio · **CORRECTO**

- He comparado línea a línea el bloque `<li>` de *H. naledi* retirado y el añadido: son idénticos salvo « · Sudáfrica».
- Imagen, `alt`, enlace `ficha.html?id=naledi`, etiqueta, «Leer la pieza» y crédito (Martinvl · CC BY-SA 4.0) se mueven juntos.
- Los créditos de las cuatro piezas coinciden con `img/taxones/CREDITOS.md`.
- En las capturas `p2-{esc,movil}-piezas.png`, cada imagen corresponde a su etiqueta: molde de TM 266, reconstrucción de Lucy, cráneo de Augsburgo y reconstrucción de *naledi* con zonas blancas completadas.

#### (b3) ¿Región de la especie o de la pieza?

La edad que acompaña a la región es el **rango de la especie**, no la de la pieza: Lucy (AL 288-1) tiene unos 3,2 Ma, no 3,9-2,9. Además, el enlace lleva a la ficha de la especie. Por tanto, lo coherente es que la región también describa a la especie. La procedencia de la pieza ya la da la etiqueta. Con ese criterio:

| Pieza | Región nueva | `datos.js` (`regiones`) | Ficha (ligera, «Localidad del catálogo») | Veredicto |
|---|---|---|---|---|
| *S. tchadensis* | Chad | `chad` = «Djurab, Chad» | Chad | **CORRECTO**: especie y pieza (Toros-Menalla) coinciden. |
| *A. afarensis* | África oriental | `afar` = «Afar, Etiopía» (punto de mapa) | «África Oriental (Etiopía, Tanzania, Kenia)» | **CORRECTO**: describe la especie (Hadar, Laetoli, Dikika, Woranso-Mille, según la propia ficha). La pieza procede de Hadar (Afar, Etiopía). La minúscula de «oriental» es la correcta; la mayúscula de la ficha es una discrepancia anterior y menor. |
| *H. neanderthalensis* | Europa y Asia occidental | `europa` = «Europa» | Europa | **DUDOSO** (ver abajo) |
| *H. naledi* | Sudáfrica | `sudafrica` = «Cuna de la Humanidad, Sudáfrica» | Sudáfrica | **CORRECTO**: especie conocida solo en el sistema Rising Star. |

**Por qué «Europa y Asia occidental» es DUDOSO.**
1. **Es incompleta.** La distribución neandertal incluye también Asia central y Siberia meridional (Altái). Krause et al. (2007) identificaron ADN mitocondrial neandertal en Teshik-Tash (Uzbekistán) y en Okladnikov (Altái): «Neanderthals in central Asia and Siberia», *Nature*, 449(7164), 902-904, https://doi.org/10.1038/nature06193. Prüfer et al. (2014) secuenciaron el genoma completo de una neandertal de la cueva de Denisova: «The complete genome sequence of a Neanderthal from the Altai Mountains», *Nature*, 505(7481), 43-49, https://doi.org/10.1038/nature12886. He comprobado ambas referencias y sus DOI en índices bibliográficos (PubMed e IDEAS/RePEc); no he leído los textos completos.
2. **Es incoherente con el propio atlas.** El atlas dice «Europa» en `datos.js` y en la ficha, así que la portada y la ficha a la que enlaza darían dos regiones distintas. Lo que sí hace la nueva región es recoger los yacimientos del Próximo Oriente que cita la ficha (Shanidar, Kebara).

**Propuesta.** «Europa y Asia occidental y central», o en forma abreviada «Eurasia occidental y central». Convendría además armonizar en otra PR la «Localidad del catálogo» de la ficha y la región de `datos.js`, que hoy se queda en «Europa». Si la titular prefiere no adelantarse a la ficha, la alternativa conservadora es «Europa y Asia», sin calificativo.

### (c) Indicación de cómo interactuar con la corona

#### (c1) Ratón y teclado · **CORRECTO**

Comprobado en Chromium con `prefers-reduced-motion: reduce`, para que la corona no gire sola.
- **Señalar con el ratón** muestra el nombre. Por ejemplo, «Homo sp. (Penghu 1) 190 ka-10 ka · atribución en debate…».
- **Clic sin arrastrar** abre la ficha: navega a `ficha.html?id=penghu`.
- **Arrastre** gira la escena: la imagen del lienzo cambia.
- **Flecha derecha** anuncia la entrada en `#corona-anuncio`, e **Intro** abre `ficha.html?id=proconsul`.

El texto describe interacciones que existen en `estrato.js`: `pointermove` y raycasting, `pointerup` sin movimiento, `keydown` con flechas e `Enter`.

#### (c2) Pantalla táctil · **ERRÓNEO**

La indicación se muestra igual en móvil, pero allí dos de sus tres promesas no se cumplen. Lo he probado con emulación táctil por CDP (`hasTouch`, `isMobile`, 390 × 844).

- **«Señale… y púlsela para abrir su ficha».** He hecho 340 toques en rejilla sobre la corona: ninguno mostró el nombre ni abrió una ficha.
  - **Causa:** un toque genera `pointerdown → pointerup → pointerleave`, sin `pointermove`. `estrato.js` solo actualiza `puntero` en `pointermove` (línea 202), y `pointerup` (línea 211) navega solo si `sobre >= 0`, valor que se calcula en el cuadro siguiente a partir de `puntero`. Además, `pointerleave` (`soltar`, línea 214) reinicia `puntero` a (−9, −9) tras cada toque.
- **«Arrastre para girar».** Funciona solo a medias. En un arrastre horizontal, el navegador emitió `pointercancel` tras dos `pointermove`, porque ninguna hoja de estilos del proyecto declara `touch-action` para `#escena` (búsqueda en `estrato.css`, `paleobot-estrato.css` y `paleobot-base.css`). El giro se corta al empezar.
- **Alcance del defecto.** El fallo de la interacción táctil es **anterior** al diff. Pero la línea nueva lo convierte en una instrucción explícita que el alumnado con móvil no podrá seguir, y ese es el dispositivo más probable para parte del alumnado adulto del DEA.
- **Límite.** La emulación de Playwright y CDP se aproxima a un dispositivo real, pero no lo sustituye. Conviene confirmarlo en un móvil Android y en un iPhone.

**Propuestas (elegir una).**
1. **Mínima, solo texto.** Indicar el dispositivo: «Con ratón: arrastre para girar, señale una barra para ver su nombre y haga clic para abrir su ficha · Con teclado: flechas e Intro · En el móvil, la cronología en texto ofrece lo mismo». La última parte puede ir enlazada a `cronologia.html`.
2. **Corregir `estrato.js`** (fuera del alcance aprobado; requiere el sí de la titular):
   - actualizar `puntero` también en `pointerdown` y llamar a `senalar()` antes de evaluar `pointerup`;
   - con `pointerType === 'touch'`, que el primer toque muestre el nombre y el segundo abra la ficha;
   - declarar `#escena { touch-action: pan-y; }` para que el arrastre horizontal no se cancele y se conserve el desplazamiento vertical de la página.

#### (c3) Ocultación cuando no hay escena · **CORRECTO con observaciones**

**Resultado de las pruebas.** Sin WebGL, sin `datos.js` y sin Three.js, `#columna-ayuda` queda `hidden` y no ocupa espacio, sin errores en consola (`sinescena.cjs`). El guion dado confirma el caso sin Three.js. La ocultación está dentro de `sinEscena()`, a la que llegan las tres vías de fallo (líneas 26 y 73).

**Observación.** Con JavaScript desactivado, la indicación **sí se ve** (`nojs.cjs`), y lo mismo ocurre con el botón «Detener el giro», que es anterior al diff, aunque no haya corona.

**Propuesta.** Marcar el párrafo con `hidden` en el HTML y mostrarlo desde `estrato.js` cuando la escena esté lista; es la mejora progresiva habitual.

### (d) «Recomendado para una primera visita» en la tarjeta del Recorrido guiado · **CORRECTO con observaciones**

**Evidencia.**
- La línea **no** lleva `aria-hidden`, a diferencia de `.tarjeta-num`. El árbol de accesibilidad la expone como texto dentro del `listitem`, antes del encabezado «Recorrido guiado».
- Contraste: `#5b6056` sobre `#f2f3ef` = **5,79:1**, a 14 px y peso 500. Supera el 4,5:1 de AA para texto normal.

**Observaciones.**
1. **Orden de lectura.** Al ir **antes** del `<h3>`, quien navega por encabezados con lector de pantalla salta directamente a «Recorrido guiado» y no oye la recomendación. Tampoco forma parte del nombre accesible del enlace. Propuestas:
   - colocarla después del `<h3>` en el DOM, manteniendo la posición visual con `order` en el contenedor flexible; el cambio es leve y no altera el sentido;
   - o asociarla al enlace con `aria-describedby`.
2. **Coherencia con el botón principal.** El botón principal de la portada, «Entrar al atlas», lleva a `../index.html` (Atlas interactivo), mientras que la tarjeta recomienda el Recorrido guiado para una primera visita. Para el alumnado sin formación previa es una señal doble. La titular podría valorar si el botón principal debe apuntar también al recorrido. Es una observación de coherencia, fuera del diff.

### (e) Contraste del texto secundario · **CORRECTO con observaciones**

**Contraste teórico sobre colores planos.** Razón WCAG del blanco compuesto con alfa:

| Fondo | blanco | −2 nuevo (.86) | −3 nuevo (.78) | −3 anterior (.66) |
|---|---|---|---|---|
| `#3d4d3c` (portada) | 9,03 | 7,20 | 6,26 | 5,01 |
| `#2f3b2f` (secciones, cifras) | 11,75 | 9,16 | 7,86 | 6,13 |
| `#364436` (vitrina) | 10,31 | 8,13 | 7,02 | 5,55 |
| `#243024` (pie) | 13,79 | 10,60 | 9,00 | 6,91 |

**Contraste medido sobre el fondo real** (percentil 98 de luminancia; peor valor de escritorio y móvil):

| Elemento | Variable | Valor |
|---|---|---|
| `.rotulo`, `.h1-suave`, `.vertical` | −3 | 6,26 |
| `.datos-portada dt` | −3 | 5,24 |
| `.eje li` | −3 | 5,44 en escritorio |
| `.leyenda-k` | −3 | 5,04 |
| `.cifras dt` | −3 | 7,86 |
| `.entradilla` | −2 | 6,77 |
| `.columna-ayuda` | −2 | 6,89 |
| `figcaption` | −2 | 6,32 |
| `.leyenda li` | −2 | 5,63 |
| `.dock-item` | −2 | 9,83 |
| `.seccion-entradilla` (vitrina) | −2 | 8,13 |
| `.pie p` | −2 | 10,60 |
| texto del SVG `.escalas` | −2 | ≥ 5,08 |

**Todo cumple 4,5:1 salvo un punto residual.** El párrafo de «¿Por qué la escala es logarítmica?» (`.escala-log > p`, −2, 15 px, peso 300), con el `<details>` abierto, queda sobre el resplandor inferior de `.portada::after`. En móvil, el 10,8 % de su fondo da entre **4,13 y 4,5:1**, por debajo de AA; en escritorio, el mínimo es 4,82:1. Antes del cambio, el 42 % de ese fondo estaba por debajo de 4,5:1 en móvil y el 7 % en escritorio. **El cambio mejora, pero no resuelve del todo ese caso.**
- Propuesta: bajar la opacidad del resplandor (`rgba(238,243,231,.42)` → `.30`), dar a `.escala-log p` color `--tinta-clara` o un fondo propio al `<details>` abierto.

**Jerarquía.** Se mantiene, aunque más comprimida.
- **Escalones de luminancia** sobre `#3d4d3c`:
  - blanco/−2: pasa de 1,44 a 1,26;
  - −2/−3: pasa de 1,25 a 1,15;
  - blanco/−3: 1,44, que sigue siendo claramente visible.
- **Lo que se ve.** En la comparación lado a lado (`/tmp/dat_cap/hero-comparado.png`), «entrada a entrada» sigue leyéndose más suave que el resto del titular, y el rótulo en versales se distingue por tamaño, mayúsculas y espaciado.
- **Por qué no es un problema.** La diferencia entre −2 y −3 ya no descansa en el color, sino en tamaño, versales y posición. Es aceptable, porque los dos niveles no conviven en el mismo papel tipográfico.
- **Observación menor.** El comentario de cabecera de `estrato.css` sigue diciendo «rgba(255,255,255,.78) sobre #3d4d3c ≈ 6,5:1». El valor calculado es 6,26:1, y ahora .78 es la variable −3. Propuesta: «−2 (.86) ≈ 7,2:1; −3 (.78) ≈ 6,3:1».

### (f) Pruebas nuevas · **DUDOSO** (pasan, pero comprueban menos de lo que su nombre sugiere)

**Ejecución.**
- `python3 -m unittest tests.test_portada_estrato`: **7 pruebas, OK**.
- `python3 scripts/verificar_repo.py`: **passed 92, failed 0**, `release_gate: NO_GO`. El `NO_GO` es **anterior**: aparece igual en la copia de `origin/main`.

**`test_vitrina_en_orden_cronologico_y_con_region`.**
- Comprueba bien el orden descendente por edad inicial. También exige que cada pieza lleve « · algo», porque el número de coincidencias debe igualar al de `<li class="pieza">`.
- No comprueba que la región ni las edades coincidan con `datos.js` o con la ficha. Una región errónea pasaría la prueba.

**`test_recuento_de_la_consulta_ligera_explicado`.**
- Solo busca cadenas literales en la portada.
- No cuenta las 50 fichas de `ligera/index.html` ni las 52 entradas de `datos.js`. Si mañana se añade una ficha, la prueba seguirá pasando con un recuento falso.
- Mezcla además dos asuntos: el recuento (a) y la indicación (c).
- Para la indicación, solo comprueba que el JS contenga `getElementById('columna-ayuda')`. Si se borrara `ayuda.hidden = true`, seguiría pasando.

**Sin cobertura.** No hay prueba de (d) ni de (e).

**Docstring.** El del módulo no menciona la segunda auditoría.

**Propuestas.**
1. Contar con expresión regular `<details class="species"` en `ligera/index.html` (= 50) y las entradas `{ id:'` de `datos.js` (= 52), y exigir que la cifra de la tarjeta se derive de ambos recuentos.
2. Verificar que cada `pieza-edad` coincide con `desde`/`hasta` del `id` enlazado en `datos.js`.
3. Comprobar con expresión regular que el cuerpo de `function sinEscena()` contiene `hidden = true` para `columna-ayuda`.
4. Separar la prueba de la indicación en su propio método.
5. Comprobar que `.tarjeta-guia` existe y no lleva `aria-hidden`.
6. Fijar los valores de `--tinta-clara-2` y `--tinta-clara-3` y calcular en Python su contraste sobre `#3d4d3c` (≥ 4,5).

---

## 3. Riesgos o regresiones detectados

1. **Táctil (c2).** La indicación promete en móvil acciones que no funcionan. Es el riesgo didáctico principal del diff: frustración y sensación de error en la primera pantalla.
2. **Región neandertal (b3).** La portada y la ficha no coinciden, y la región nueva omite Asia central y Siberia.
3. **Párrafo de la escala logarítmica (e).** Su contraste en móvil sigue por debajo de AA en parte de su fondo. Es residual y anterior, aunque el diff lo mejora.
4. **Sin regresiones en lo movido.** No he encontrado daños en identificadores, enlaces, créditos, licencias ni nombres propios. El intercambio de piezas es limpio. Las capturas no muestran errores de consola.
5. **Defecto anterior, no causado por el diff.** En móvil, los rótulos del eje («presente», «100 ka») se superponen a las barras claras de *Homo*: el contraste local baja a 1,2:1. Los rótulos son `aria-hidden` y la información está en la cronología en texto.

## 4. Recomendaciones, por prioridad

1. **(c2)** Reescribir la indicación por dispositivo, o corregir la interacción táctil en `estrato.js` con `touch-action: pan-y` y el toque que señala y abre, con el sí de la titular.
2. **(b3)** Cambiar «Europa y Asia occidental» por «Europa y Asia occidental y central» o por «Eurasia occidental y central», y anotar la armonización pendiente de la ficha y de `datos.js`.
3. **(f)** Reforzar las pruebas como se indica, sobre todo los recuentos derivados de los ficheros fuente.
4. **(a)** Aclarar «sin ficha» y evitar que la píldora se parta en dos líneas.
5. **(d)** Poner la recomendación después del `<h3>` en el DOM o vincularla con `aria-describedby`, y valorar el destino del botón principal.
6. **(c3)** Dejar la indicación `hidden` por defecto en el HTML y mostrarla desde JS.
7. **(e)** Suavizar el resplandor inferior de la portada o reforzar el color del párrafo de la escala logarítmica, y actualizar el comentario de contraste de `estrato.css`.

## 5. Límites

- La interacción táctil se ha probado con emulación (Playwright y CDP en Chromium), no en dispositivos reales ni en Safari de iOS.
- No he usado lector de pantalla real: el orden de lectura se infiere del árbol de accesibilidad de Chromium.
- El contraste sobre degradados se ha estimado por muestreo de píxeles (percentil 98), con la fuente local renderizada en Chromium headless. Otros motores pueden variar ligeramente.
- Las referencias sobre la distribución neandertal se han comprobado en índices bibliográficos (PubMed e IDEAS/RePEc). No he leído los artículos completos.
- Este informe no sustituye la revisión experta (D5) ni el piloto con el alumnado. La fusión depende solo del sí explícito de la titular.

## Respuesta del Excavador

Aplicadas en la misma rama, antes de abrir la PR:

| Hallazgo | Decisión |
|---|---|
| (c) táctil (ERRÓNEO) | Corregido en `estrato.js`: con el dedo, el primer toque sobre una barra muestra su nombre (y detiene el giro) y un segundo toque sobre la misma barra abre la ficha; levantar el dedo ya no borra la barra tocada. `#escena` lleva `touch-action: pan-y`, de modo que el arrastre horizontal gira la corona y el vertical desplaza la página. Comprobado en un Pixel 7 emulado: el primer toque mostró *Homo luzonensis* y el segundo abrió `ficha.html?id=luzonensis`. La indicación menciona ahora «señale o toque» y «púlsela o tóquela de nuevo». |
| (c) sin JavaScript | La indicación lleva `hidden` en el HTML y `estrato.js` la muestra solo cuando el renderizador WebGL se ha creado; `sinEscena()` la vuelve a ocultar. |
| (a) | Rótulo cambiado a «50 de 52 entradas», que no sugiere que el atlas tenga solo dos subespecies y cabe en una línea. |
| (b) neandertal (DUDOSO) | «Europa y Asia occidental y central», como propone el informe. |
| (d) | La línea de orientación pasa detrás del `<h3>`. La discrepancia con el botón «Entrar al atlas» del encabezado afecta a la navegación (L3) y queda para la titular. |
| (e) | El párrafo de «¿Por qué la escala es logarítmica?» usa `--tinta-clara`, sin translucidez, para no bajar de 4,5:1 sobre el brillo del pie en móvil. |
| (f) (DUDOSO) | Pruebas reescritas: el recuento se calcula de `datos.js` y de `ligera/index.html`; se comprueba que la indicación está oculta en el HTML, que se muestra tras crear el renderizador, que `sinEscena()` la oculta, el `touch-action`, el doble toque y la posición de la línea de orientación. |

Pendiente de comprobar en dispositivos reales (Android e iPhone) y con lector de pantalla real.

Comprobado tras los cambios: `verificar_repo` 92/92; `tests.test_portada_estrato` (9 pruebas) OK; capturas en escritorio, móvil y sin Three.js sin errores.
