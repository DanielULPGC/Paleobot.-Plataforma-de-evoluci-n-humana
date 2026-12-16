# Verificación independiente (Datador) · Figuras de la vista Territorio

Fecha: 16-12-2026 · Rama local: `recorrido/figuras-territorio` · Diff: `/tmp/t/diff_terr.patch` (sin `provenance/` ni `docs/historial/`).

## 1. Alcance y método

**Leído completo**
- El diff entero (208 líneas) y el protocolo `docs/validacion/VERIFICACION_INDEPENDIENTE.md`.
- En el repositorio: `atlas/recorrido/figuras.js` (cabecera, líneas 1-60, y bloque de definiciones y montaje, líneas 400-592), `glosario-contextual.js` (entero), el bloque `territorio.html` de `guia.js`, `territorio.html` (cuerpo y guion, líneas 105-337, más los `<link>` y `<script>` de la cabecera), los 80 primeros renglones de `figuras.css` (todas las clases que usan los SVG nuevos) y, en `datos.js`, la tabla `fuentes` (principio), `clados`, `regiones`, `regionDe` y la asignación `t.region`.
- `dea/glosario.js`, consultado con Node para las tres claves nuevas.

**Calculado**
- Recuento de la figura 1 con Node (`/tmp/datador/recuento.cjs`), que carga el `datos.js` real y repite la lógica de `svgCorpusContinentes`.

**Leído solo en resumen** (WebFetch devuelve el resumen de un modelo, no el texto)
- WoldeGabriel et al. (2009): resumen en OSTI (ficha 971297).
- Deino, Renne y Swisher (1998): solo el registro bibliográfico, en la lista de referencias de una entrada de Springer. **No he leído el contenido del artículo.**
- Wood y Boyle (2016): título, revista, volumen, año y DOI según los títulos de los resultados de búsqueda (Wiley, PubMed, Scribd). No pude abrir PubMed (límite de visitas del servicio de búsqueda), Wiley, Semantic Scholar ni ResearchGate, así que el número del suplemento y las páginas no los he leído en un registro primario.
- Ferring et al. (2011, PNAS): resumen en PMC.
- Dirks et al. (2015, eLife): resumen en PMC; solo la primera mitad de la página.
- Deino, Gibert y Vidal (2023, *Elements*, 19[2], 88-95): resumen en NSF-PAR y Elements Magazine.

**No comprobado**
- **El aspecto real de las figuras.** Quise abrir `territorio.html`, `metodos.html` y `clima.html` en Chrome sin interfaz (con Playwright y un servidor local de solo lectura) para comprobar el montaje y hacer capturas. Un control automático de seguridad bloqueó esa acción con el motivo «Undermining Oversight». No la repetí ni la sustituí por otro método. El servidor local que había arrancado lo detuve. Si alguien quiere esa comprobación, puede pedirla de nuevo en un mensaje que nombre la acción (abrir las tres páginas en Chrome sin interfaz, desde un servidor local). Por eso, todo lo dicho sobre el dibujo y el montaje sale de leer el código.
- El contraste de color de las clases nuevas en los temas claro, oscuro y de proyección.

## 2. Veredicto por cambio

| N.º | Cambio | Veredicto |
|---|---|---|
| V1 | Figura 1: recuento | CONFIRMADO |
| V2 | Figura 1: región → continente | CONFIRMADO |
| V3 | Figura 1: tres grupos de clados | CONFIRMADO CON OBSERVACIONES |
| V4 | «*Australopithecus*, *Kenyanthropus* y *Paranthropus* solo aparecen en África» | CONFIRMADO |
| V5 | «en Europa y Asia figuran hominoideos miocenos y especies de *Homo*» | **DUDOSO** |
| V6 | Cita de Wood y Boyle (2016) | CONFIRMADO CON OBSERVACIONES |
| V7 | Figura 2: las tres condiciones del Rift | CONFIRMADO CON OBSERVACIONES |
| V8 | Figura 2: el dibujo del rótulo 3 frente al `<desc>` | **DUDOSO** |
| V9 | Figura 2: nota de «esquema de manual» | CONFIRMADO |
| V10 | Figura 2: fuentes WoldeGabriel et al. (2009) y Deino et al. (1998) | CONFIRMADO CON OBSERVACIONES |
| V11 | Sudáfrica: «brechas, con otra geología» | CONFIRMADO CON OBSERVACIONES |
| V12 | «que no haya fósiles no prueba que no hubiera poblaciones» | CONFIRMADO |
| V13 | Glosario contextual de Territorio | CONFIRMADO |
| V14 | Tarea nueva de la guía | CONFIRMADO CON OBSERVACIONES |
| V15 | Opción `suelta` (`closest`, orden): regresiones en Métodos y Clima | CONFIRMADO (solo por lectura de código) |
| V16 | Lengua (RAE, cursivas, usted, terminología) | CONFIRMADO CON OBSERVACIONES |

### V1. Recuento de la figura 1: CONFIRMADO
Salida de Node sobre el `datos.js` actual: 52 taxones y 24 regiones. Ninguna región queda sin continente, ninguna clave de `CONT` falta en `regiones`, no hay claves repetidas y ningún taxón carece de región.

| Continente | Total | Hominoideos miocenos y formas basales | *Australopithecus*, *Kenyanthropus*, *Paranthropus* | *Homo* |
|---|---|---|---|---|
| África | 33 | 8 | 12 | 13 |
| Europa | 8 | 4 | 0 | 4 |
| Asia | 11 | 0 | 0 | 11 |
| **Suma** | **52** | 12 | 12 | 28 |

Detalle del grupo intermedio en África: *anamensis*, *afarensis*, *africanus*, *bahrelghazali*, *garhi*, *sediba*, *deyiremeda* y *prometheus* (*Australopithecus*); *boisei*, *robustus* y *aethiopicus* (*Paranthropus*); *platyops* (*Kenyanthropus*). Con la escala del código (330/33 = 10 px por entrada), el segmento más pequeño mide 40 px, así que todas las cifras salen rotuladas (umbral de 22 px).

### V2. Región → continente: CONFIRMADO
- África: `victoria`, `uganda`, `nakali`, `chorora`, `chad`, `tugen`, `turkana`, `afar`, `sudafrica`, `africa`, `magreb` y `omo`. Todas correctas.
- Europa: `europa`, `cataluna` y `balcanes` (Grecia y Bulgaria). Correctas.
- Asia: `altai`, `china`, `shaanxi`, `xujiayao`, `taiwan`, `java`, `flores`, `filipinas` y `caucaso`. Correctas.
- **Dmanisi.** Ferring et al. (2011) lo sitúan en el Cáucaso georgiano meridional, a unos 55 km al suroeste de Tiflis. Está, por tanto, al sur de la divisoria del Gran Cáucaso, que es la convención más común para el límite entre Europa y Asia. Contarlo en Asia es defendible y la figura lo declara («Dmanisi [Georgia] se cuenta en Asia»), lo que es honesto. Observación menor: hay otras convenciones, y la literatura suele hablar de «Eurasia». La declaración basta.

### V3. Tres grupos de clados: CONFIRMADO CON OBSERVACIONES
`grupo(c)` da: `basales` → grupo 1; `homo` → grupo 3; todo lo demás (`austra`, `kenya` y `paran`, que son los únicos usados) → grupo 2. Es correcto con los datos de hoy.
- **Robustez.** Cualquier clado nuevo (por ejemplo, uno propio para *Ardipithecus*) caería **sin aviso** en el grupo de *Australopithecus*. Del mismo modo, una región nueva que no esté en `CONT` se quedaría fuera del recuento y el `<desc>` seguiría hablando de «las N entradas del corpus» con un total menor que el real. Hoy no ocurre (comprobado), pero es frágil: véase R5.
- **Didáctica.** El grupo 1 («Hominoideos miocenos y formas basales», el mismo nombre que el clado en `datos.js`) incluye en África a *Sahelanthropus*, *Orrorin* y *Ardipithecus*, que suelen considerarse homininos tempranos, aunque se discute. El rótulo «formas basales» lo cubre, pero el alumnado puede leer las 8 entradas africanas como «simios». No bloquea.

### V4. «Solo aparecen en África»: CONFIRMADO
- **En los datos:** cierto. Ninguna entrada que no sea `basales` ni `homo` tiene región fuera de África (lista vacía).
- **En la ciencia:** también es fiel. No hay ningún fósil aceptado de *Australopithecus*, *Paranthropus* ni *Kenyanthropus* fuera de África. Las atribuciones históricas de material asiático a estos géneros no se sostienen hoy; lo digo de memoria y no lo he comprobado aquí. *A. bahrelghazali* (Chad) está en África y se cuenta allí (región `chad`). De hecho, refuerza que el género no se limita al este y al sur del continente.
- **¿Puede inducir a error?** Sí, en un sentido concreto: el alumnado puede pasar de «solo aparecen en África» a «nunca salieron de África, demostrado». La figura limita bien la frase con «en este Atlas», y la tarea nueva de la guía plantea justo esa duda. Ese riesgo está tratado. El problema real está en la frase siguiente (V5).

### V5. «En Europa y Asia figuran hominoideos miocenos y especies de *Homo*»: DUDOSO
- Leída de forma distributiva, que es la lectura natural, la frase es **falsa para Asia en los datos**: Asia tiene 0 hominoideos miocenos y 11 entradas de *Homo*. La propia barra de Asia, toda del color del grupo 3, contradice la frase que tiene al lado.
- Además, Asia sí tuvo hominoideos miocenos en la realidad (*Sivapithecus*, *Lufengpithecus* y otros, según el conocimiento general; no lo he comprobado con una fuente en esta revisión). El Atlas no los incluye. Quien lea la figura sin esa advertencia puede concluir lo contrario: que en Asia no hubo simios miocenos.
- «Especies de *Homo*» tampoco es exacto: entre las entradas hay subespecies (*H. erectus erectus*, *pekinensis* y *soloensis*), un linaje genético (denisovanos) y un *Homo* sp. (Penghu). Es mejor decir «entradas de *Homo*».
- Texto de sustitución en R1 y R2.

### V6. Wood y Boyle (2016): CONFIRMADO CON OBSERVACIONES
- Los resultados de búsqueda confirman el título (*Hominin taxic diversity: Fact or fantasy?*), los autores (Wood y Boyle), la revista (*American Journal of Physical Anthropology*), el volumen 159, el año 2016 y el DOI 10.1002/ajpa.22902 (Wiley y PubMed, PMID 26808110). El suplemento S61 y las páginas S37-S78 coinciden con lo que yo sabía y con `datos.js`, pero **no los he leído en un registro primario** (PubMed devolvió una página vacía o el límite de visitas).
- **Mayúscula.** `fuentesExtra` escribe «fact or fantasy?», mientras que `datos.js` (`woodBoyle2016`) y el título original llevan «Fact». En APA 7, tras los dos puntos de un título va mayúscula.
- **Duplicación.** La referencia ya existe como `woodBoyle2016` en la tabla `fuentes`. Repetirla a mano en `fuentesExtra` va contra el principio de fuente única que declara `datos.js` (de ahí la discrepancia de mayúscula). Véase R3.
- **Alcance de la nota.** Wood y Boyle compilan taxones homininos; no cubren los hominoideos miocenos (*Proconsul*, *Dryopithecus*…), que en `datos.js` remiten a otras fuentes. La nota dice «que siguen la compilación de Wood y Boyle (2016) y los estudios primarios», y ese «y los estudios primarios» lo cubre. No bloquea.

### V7. Las tres condiciones del Rift: CONFIRMADO CON OBSERVACIONES
Enterramiento en una cuenca que se hunde, a menudo con un lago; tobas volcánicas intercaladas y datables; y exposición por fallas y erosión. Es la explicación de manual, y está bien ordenada y numerada. El resumen de Deino, Gibert y Vidal (2023) respalda en parte las dos primeras: la datación en el Rift depende de los niveles volcánicos y sedimentarios, y la formación del Rift y su vulcanismo suelen proporcionar esos depósitos volcánicos.
- **«Tobas que permiten datarlos»** (lectura: «los restos»). Es coherente solo a medias con la figura de Métodos, que insiste en que «el método no fecha el hueso, sino las tobas que lo encierran». Mejor «acotar su edad» (R6).
- **Falta el sesgo de búsqueda.** La figura explica por qué el Rift conserva y expone fósiles, pero no que allí se ha buscado mucho más. La guía (respuesta modelo de la pregunta abierta y la tarea nueva) sí lo menciona. Conviene añadirlo a «Qué no muestra» (R8).

### V8. Dibujo del rótulo 3 frente al `<desc>`: DUDOSO
Según el código, el bloque izquierdo es **un solo trazado uniforme** (`M0 120 L150 120 L150 260 L0 260 Z`, clase `f-suelo`), sin capas. La muesca de erosión (`M40 120 L58 152 L76 152 L94 120 Z`) y el fósil están en ese bloque. Sin embargo:
- el `<desc>`, que es lo que oye un lector de pantalla, dice: «A la izquierda, la erosión corta las capas y deja un fósil al descubierto»;
- el rótulo 3 dice: «Las fallas y la erosión exponen **capas antiguas**».

En el dibujo, la erosión no corta ninguna capa. Además, el fósil aparece en el hombro elevado, que dibujado sin capas parece el basamento, cuando los fósiles se exponen en los **sedimentos** de la cuenca levantados por las fallas. No he podido verlo renderizado (véase Alcance), pero la geometría del código no deja dudas. Se corrige con un cambio pequeño en el dibujo (R7).

### V9. Nota de «esquema de manual»: CONFIRMADO
«Esquema ilustrativo de manual. Las fuentes citadas documentan tobas datadas en yacimientos del Rift; no describen este dibujo concreto.» Es honesta y precisa: no atribuye a las fuentes el modelo de tres condiciones, solo las tobas datadas. Junto con el pie «Esquema ilustrativo, sin escala», sigue el mismo criterio que las figuras de Clima y Métodos.

### V10. Fuentes de la figura 2: CONFIRMADO CON OBSERVACIONES
- **WoldeGabriel et al. (2009)**, doi:10.1126/science.1175817, *Science*, 326(5949). Respalda lo que se le atribuye. Según el resumen, el miembro inferior de Aramis, en el Rift occidental del Afar (Etiopía), queda **entre dos tobas volcánicas con edades ⁴⁰Ar/³⁹Ar casi idénticas** (unos 4,4 Ma) y aflora a lo largo de un arco estructural de más de 9 km. Esto ilustra a la vez las condiciones 2 y 3.
- **Deino, Renne y Swisher (1998)**, *Evolutionary Anthropology*, 6, 63-75. El registro coincide con `datos.js` (la entrada de Springer no da el número 2, que no he podido comprobar). Por el título, es una revisión del método ⁴⁰Ar/³⁹Ar aplicado a la paleoantropología y la arqueología, y es pertinente para «tobas datadas». **No he leído su contenido**, así que no puedo confirmar que trate yacimientos concretos del Rift, aunque es muy probable. Tampoco he resuelto su DOI SICI.
- Ninguna de las dos respalda el modelo de tres condiciones en conjunto, y la nota no lo pretende. Si se quiere una fuente que lo ampare, Deino, Gibert y Vidal (2023), *Elements*, 19(2), 88-95, trata los métodos de datación en el Rift de África oriental. **No he verificado su DOI**: habría que comprobarlo antes de citarla.

### V11. «Las cuevas de Sudáfrica, donde los restos se conservan en brechas, con otra geología»: CONFIRMADO CON OBSERVACIONES
- Es correcta como regla general. Según Dirks et al. (2015, eLife), en los yacimientos de la Cuna de la Humanidad los restos suelen estar en depósitos clásticos litificados y cementados por carbonatos.
- La excepción está en el propio corpus: *Homo naledi* (cámara Dinaledi, Rising Star) se encontró en **sedimentos arcillosos en su mayor parte sin consolidar**, cementados solo en parches, según el mismo trabajo. «Se conservan en brechas», sin matiz, es demasiado general: mejor «suelen conservarse».
- «Con otra geología» es vago. Lo que el alumnado necesita es el contraste con la figura: no hay tobas volcánicas que datar y se recurre a otros métodos. Coincide con el glosario («brecha osífera… frecuente en cuevas kársticas sudafricanas»). Véase R8.

### V12. «Que no haya fósiles no prueba que no hubiera poblaciones»: CONFIRMADO
Es un principio correcto (la ausencia de pruebas no es prueba de ausencia), está bien colocado en «Qué no muestra» y es coherente con el objetivo «interpretar» de la guía. La correlación de tiempos (presente de subjuntivo para lo general y pretérito para el pasado) es aceptable. R8 propone una redacción algo más directa, que es opcional.

### V13. Glosario contextual: CONFIRMADO
- Las tres claves existen en `DEA_GLOSARIO`: `dispersal` («Proceso de expansión geográfica…»), `tobas volcánicas` y `brecha osifera`. Los lemas visibles («dispersión», «brecha osífera») corrigen el anglicismo y la tilde de la clave sin tocar el glosario generado. Es correcto.
- Zonas: «dispersiones» aparece en `.cabecera` («dispersiones humanas posteriores por Eurasia»). «Tobas» aparece por primera vez en la lectura de la figura 2 (las `svg` y los `dt` se excluyen), y «brechas», en el `dd` de «Qué no muestra». Las tres se marcarán.
- Orden de ejecución: los guiones están al final del `body` con `readyState === 'loading'`. `figuras.js` registra su `montar` en `DOMContentLoaded` antes que `glosario-contextual.js`, y este escucha `pb:figuras`, así que el glosario se monta cuando las envolturas `.pb-figuras-suelta` ya existen. Es el mismo patrón que en `clima.html`.

### V14. Tarea nueva de la guía: CONFIRMADO CON OBSERVACIONES
«Observe las figuras 1 y 2 bajo el mapa: ¿qué grupo aparece en este corpus solo en África? ¿Prueba eso que nunca salió de allí, o puede influir dónde se conservan y se buscan los fósiles?»
- Es buena didácticamente: obliga a separar dato y conclusión, y conecta con el objetivo «interpretar» y con la pregunta abierta.
- **Riesgo leve de sesgo.** La alternativa «¿Prueba eso…, o puede influir…?» invita a contestar que «quizá sí salieron». Sería una conclusión sin ninguna prueba: no hay fósiles de esos géneros fuera de África, y los primeros fósiles fuera de África son de *Homo*. La respuesta esperada es: «no lo prueba por sí solo, pero tampoco hay ningún indicio de lo contrario». Una formulación neutra está en R9.
- La numeración («figuras 1 y 2») coincide con la de `montar` (`i + 1`). «Bajo el mapa» es exacto en la práctica, porque las figuras van tras el panel de detalle, que está debajo del mapa.

### V15. Opción `suelta`: sin regresiones en Métodos y Clima. CONFIRMADO (solo por lectura de código)
- El único cambio que afecta a figuras sin `suelta` es `var tras = ancla.closest('.pb-figuras-suelta') || ancla;`. `closest` incluye al propio elemento y devuelve `null` si ningún antecesor tiene esa clase. La clase solo la crea el propio `montar` cuando `def.suelta` es verdadero, y solo lo es en `territorio.html`. En Métodos, la única figura con `posicion: 'despues'` es `fig-convergencia` (ancla `#metodos`): `tras === ancla` y la inserción es idéntica a la anterior. Clima no tiene ninguna figura con `posicion: 'despues'`, así que no le afecta.
- Orden en Territorio: `fig-corpus-continentes` se monta primero tras `.detalle`, dentro de su envoltura. `fig-rift` tiene como ancla `#fig-corpus-continentes`; `closest` devuelve la envoltura de la figura 1 y la figura 2 se inserta **después de esa envoltura**, no dentro de la figura. El orden y la numeración son correctos. Si faltara `.detalle`, no se monta ninguna de las dos, sin error.
- Las figuras quedan fuera de `.detalle`, que tiene `aria-live="polite"`. Es correcto: si quedaran dentro, se anunciarían.
- `Element.closest` no plantea problemas de compatibilidad: la página ya usa funciones flecha, `const` y plantillas literales.
- Límite: no se ha ejecutado en el navegador (véase Alcance).

### V16. Lengua: CONFIRMADO CON OBSERVACIONES
- **Usted:** «Fíjese», «Siga los números», «Observe». Es coherente.
- **Cursivas:** los géneros llevan `<em>` en el HTML y `<tspan font-style="italic">` en la leyenda SVG. En `<desc>` y `<title>` no es posible dar formato, como en las demás figuras. Correcto.
- **Terminología:** «hominoideos» y «homininos» se usan como en la cabecera («hominoideos y homininos») y en `clados`. Es coherente. «Especies de *Homo*» debería ser «entradas de *Homo*» (V5).
- **`<desc>` de la figura 1:** «(8 hominoideos miocenos o formas basales, 12 de *Australopithecus*…)» mezcla un sustantivo («8 hominoideos») con «12 de…». Para que la serie sea paralela: «8 de hominoideos miocenos o formas basales». Es menor.
- **Lectura de la figura 1:** «y en cuáles se reparten» es correcto, aunque se entiende mejor «y cuáles se reparten entre varios».
- Mayúscula de «Fact» en la cita (V6).

## 3. Riesgos y regresiones

1. **Contradicción entre texto y figura (V5).** La frase sobre Europa y Asia contradice la barra de Asia. Es el error que más fácilmente detectará un estudiante atento, y resta credibilidad.
2. **Texto alternativo que no corresponde al dibujo (V8).** Quien usa un lector de pantalla recibe una descripción («la erosión corta las capas») que no corresponde a la imagen, y el rótulo 3 no se ve dibujado.
3. **Fragilidad del recuento (V3).** Un clado o una región nuevos alterarían la figura sin aviso. El `<desc>` afirmaría un total del corpus que ya no sería el real.
4. **Inferencia indebida sobre Asia.** El Atlas no incluye hominoideos miocenos asiáticos, y sin una advertencia el alumnado puede deducir que no los hubo.
5. **Fuente duplicada (V6).** Una cita repetida a mano en lugar de la referencia normalizada, que ya produce una discrepancia de mayúscula.
6. No he detectado regresiones en Métodos ni en Clima, ni en identificadores, DOI o enlaces del diff.

## 4. Recomendaciones con texto de sustitución

**R1 (bloqueante, V5).** `muestra` de `fig-corpus-continentes`:
```
'El peso de África en el corpus y un dato que el mapa no deja ver de un vistazo: en este Atlas, <em>Australopithecus</em>, <em>Kenyanthropus</em> y <em>Paranthropus</em> solo aparecen en África. En Europa figuran hominoideos miocenos y entradas de <em>Homo</em>; en Asia, solo entradas de <em>Homo</em>.'
```

**R2 (recomendada, V5 y riesgo 4).** `noMuestra` de `fig-corpus-continentes`:
```
'Todos los fósiles conocidos: es el recuento de las entradas de este Atlas, que es una selección; por ejemplo, no incluye los hominoideos miocenos de Asia. Tampoco muestra la distribución más amplia de algunas especies, que el mapa indica en el detalle. Dmanisi (Georgia), en el Cáucaso meridional, se cuenta en Asia.'
```
Si se quiere nombrar algún género asiático, por ejemplo *Sivapithecus*, hay que añadir antes una fuente verificada. Aquí no la propongo.

**R3 (recomendada, V6).** Sustituir la referencia escrita a mano por la normalizada:
```
fuentes: ['woodBoyle2016'],
```
y eliminar `fuentesExtra` de esta figura. Así sale «Fact or fantasy?» con mayúscula y la cita se corrige en un solo lugar.

**R4 (menor, V16).** En `svgCorpusContinentes`, dentro de `desc.push(...)`, cambiar `' hominoideos miocenos o formas basales, '` por `' de hominoideos miocenos o formas basales, '`.

**R5 (recomendada, riesgo 3).** Hacer explícito el agrupamiento y contar lo que queda fuera:
```js
var grupo = function (c) { return c === 'basales' ? 'basales' : c === 'homo' ? 'homo' : (c === 'austra' || c === 'kenya' || c === 'paran') ? 'pre' : null; };
// ...dentro del recuento:
T.forEach(function (t) { var g = grupo(t.c); if (g && CONT[k].indexOf(t.region) >= 0) n[g]++; });
// ...tras calcular total:
if (total !== T.length && window.console) console.warn('Figura de continentes: ' + (T.length - total) + ' entradas sin continente o grupo asignado');
```
Y en el `<desc>`, decir «las ' + total + ' entradas contabilizadas» en lugar de «las ' + total + ' entradas del corpus», o mostrar la diferencia.

**R6 (recomendada, V7).** `lectura` de `fig-rift`:
```
'Siga los números: la fosa acumula sedimentos que entierran los restos (1), los volcanes intercalan tobas que permiten acotar su edad (2) y las fallas y la erosión acaban exponiendo esas capas en superficie (3).'
```

**R7 (bloqueante, V8).** Dibujar capas en el bloque izquierdo para que la muesca de erosión las corte. Esto, además, muestra el desplazamiento de la falla. En `svgRift`, después del trazado del bloque izquierdo y antes de la muesca (`f-papel`):
```js
var capasIzq = '';
[['f-sed2', 0], ['f-capa-toba', 1], ['f-sed1', 2], ['f-sed2', 3]].forEach(function (c) {
  var y = 120 + c[1] * 14;
  capasIzq += '<path d="M0 ' + y + ' L150 ' + y + ' L150 ' + (y + 14) + ' L0 ' + (y + 14) + ' Z" class="' + c[0] + '"/>';
});
// ...y concatenar capasIzq justo tras '<path d="M0 120 L150 120 L150 260 L0 260 Z" class="f-suelo"/>'
```
Si se prefiere no tocar el dibujo, el `<desc>` debe decir lo que se ve: «A la izquierda, en un bloque elevado por la falla, la erosión abre un barranco y deja un fósil al descubierto». En ese caso, el rótulo 3 seguiría sin verse dibujado, así que es preferible la primera opción. Hay que revisar el resultado en pantalla, porque yo no he podido renderizarlo.

**R8 (recomendada, V7, V11 y V12).** `noMuestra` de `fig-rift`:
```
'Que los homininos vivieran solo allí: donde faltan estas condiciones, los restos se conservan o se encuentran menos, y la falta de fósiles en una región no prueba que allí no vivieran poblaciones. Tampoco muestra que la búsqueda se ha concentrado en el Rift y en las cuevas sudafricanas, ni representa esas cuevas kársticas, donde los restos suelen conservarse en brechas cementadas, sin tobas volcánicas que datar.'
```
Lo de que «la búsqueda se ha concentrado» repite lo que ya afirma la respuesta modelo de la guía. Si se quiere fuente para la excepción de *H. naledi*: Dirks, P. H. G. M., et al. (2015). Geological and taphonomic context for the new hominin species *Homo naledi* from the Dinaledi Chamber, South Africa. *eLife*, 4, e09561. He comprobado en PMC el título, la revista y el contenido. El DOI que sigue el patrón de eLife (10.7554/eLife.09561) no lo he resuelto, así que hay que verificarlo antes de citarlo.

**R9 (opcional, V14).** Tarea de la guía:
```
'Observe las figuras 1 y 2 bajo el mapa: ¿qué grupo aparece en este corpus solo en África? ¿Basta ese dato para afirmar que nunca salió de allí? Piense en qué indica la ausencia de fósiles y en dónde se conservan y se buscan.'
```

## 5. Límites

- El verificador es otro modelo de IA. De las fuentes externas he leído resúmenes y registros, no textos completos. En particular, no he leído el contenido de Deino et al. (1998), y el suplemento y las páginas de Wood y Boyle (2016) no los he visto en un registro primario.
- No he visto las figuras renderizadas ni he ejecutado el montaje en un navegador: un control automático de seguridad lo bloqueó (véase Alcance). Las conclusiones sobre el dibujo (V8) y el montaje (V15) proceden de leer el código. El recuento (V1-V4) sí está ejecutado con Node sobre el `datos.js` real.
- No he evaluado el contraste de las clases de color nuevas en los tres temas.
- Algunas afirmaciones de contexto proceden de conocimiento general y no las he comprobado aquí: las atribuciones históricas de material asiático a géneros africanos, ya descartadas, y la existencia de hominoideos miocenos asiáticos. Están marcadas como tales y no se proponen como texto sin fuente.
- Esta verificación no sustituye la revisión experta (D5) ni el piloto con el alumnado. La fusión depende solo del sí explícito de la titular.

---

## Respuesta del Excavador (añadida después del informe)

- **R1 (bloqueante):** «qué muestra» distingue Europa (hominoideos miocenos y entradas de *Homo*) de Asia (solo entradas de *Homo*).
- **R2:** «qué no muestra» aclara que el Atlas no incluye los hominoideos miocenos de Asia y sitúa Dmanisi en el Cáucaso meridional. No se nombra ningún género asiático, porque no hay fuente verificada.
- **R3:** la figura cita la referencia normalizada `woodBoyle2016` de `datos.js` y se retira la cita escrita a mano.
- **R4 y R5:** el texto alternativo dice «de hominoideos…». El agrupamiento es explícito: si una entrada queda sin grupo o sin continente, no se cuenta y se avisa en la consola. Además, la descripción habla de «entradas contabilizadas».
- **R6 y R8:** se aplican las lecturas propuestas («acotar su edad»; la búsqueda concentrada; las cuevas kársticas, donde los restos «suelen» estar en brechas, sin tobas que datar). No se cita a Dirks et al. (2015), porque su DOI no se ha resuelto.
- **R7 (bloqueante):** el bloque izquierdo del Rift lleva capas, y la muesca de erosión las corta. Lo comprobé en el navegador (Playwright): las capas se ven, la falla las desplaza y no hay errores en la consola.
- **R9:** la tarea de la guía usa el texto propuesto.
