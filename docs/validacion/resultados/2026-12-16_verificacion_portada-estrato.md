# Verificación independiente (Datador) · Portada «Estrato» · 16-12-2026

## 1. Alcance y método

**Material revisado.**
- Leídos completos: el diff `/tmp/t/diff_portada.patch` (438 líneas), el protocolo `docs/validacion/VERIFICACION_INDEPENDIENTE.md` y `atlas/recorrido/estrato/estrato.js` tal como queda tras el cambio (293 líneas).
- Leídos en parte:
  - `assets/cronologia-tipada.js`: cabecera, API final y los 52 registros recorridos con Node.
  - `atlas/recorrido/datos.js`, con Node.
  - `atlas/recorrido/cronologia.html`, líneas 110-135 (CSS de la datación) y 250-360 (pintado de barras).
  - `atlas/recorrido/atlas.html`: bloques 01-05.
  - `atlas/recorrido/integracion.js`: lista `PASOS`.
  - `atlas/recorrido/figuras.js`: la figura `fig-bipedismo`.
  - `img/taxones/CREDITOS.md`: la fila `naledi.jpg`.
- Capturas vistas: `portada-esc.png`, `portada-esc-teclado.png`, `portada-esc-leyenda.png`, `portada-esc-escala.png`, `portada-esc-pieza.png` y `portada-movil-teclado.png`.

**Comprobaciones ejecutadas** (todas de solo lectura; los guiones auxiliares están en `/tmp/datador/`, fuera del repositorio):
- `node --check atlas/recorrido/estrato/estrato.js`: correcto.
- `python3 -B -m unittest tests.test_portada_estrato`: 4 pruebas, todas correctas.
- `python3 -B -m unittest tests.test_diseno.DisenoPBGH10.test_comprobaciones_nuevas_pasan`: correcto. Esta prueba trabaja sobre una copia temporal y no toca el repositorio.
- Con Node, la clase de cada entrada (`PBCronologia.registro`) cruzada con `desde` y `hasta` de `datos.js`, y el recuento de entradas de *Homo*.
- Las posiciones del SVG recalculadas con la misma función que la corona.
- La matemática de la rotación y de la proyección, revisada a mano. La versión de Three.js es la r149 (`inner-green-assets/three.min.js`).

**Fuentes externas.** Ninguna se leyó completa.
- Brunet et al. (2002), doi:10.1038/nature00879: resumen (IDEAS/RePEc) y pies de figura del PDF de Nature, solo en resumen.
- Australian Museum, ficha de *Sahelanthropus tchadensis*: solo en resumen.
- Shao et al. (2021), *The Innovation*, sobre Harbin: resumen en PubMed (PMID 34557771).
- Vidal et al. (2022), *Nature*, sobre Omo I: resumen y parte del texto en PMC (PMC8791829), solo en resumen.
- No pude abrir la página de Commons `File:HomoNalediSkull.jpg` (fuera de la lista permitida) ni el texto de eLife sobre *H. naledi* (exige JavaScript).

**Qué no se comprobó.**
- No he ejecutado la página en un navegador real: ni WebGL ni lectores de pantalla. El comportamiento en ejecución se deduce del código y de las capturas.
- No he ejecutado el resto de la batería de pruebas.

## 2. Veredicto por cambio

### Cambio 1. La corona lee la cronología tipada (punta, doble trazo, punteado), con leyenda y pie nuevos: **DUDOSO**

Hay 52 entradas: 26 `closed_interval`, 17 `point_estimate`, 4 `minimum_age`, 3 `alternative_intervals` y 2 sin registro (`erectus_erectus`, `erectus_pekinensis`).

**Edades mínimas** (la punta se dibuja siempre en `desde`, con el vértice hacia abajo, es decir, hacia lo más antiguo):

| Entrada | desde-hasta (datos.js) | Dato revisado | ¿Es `desde` la edad mínima? | Juicio |
|---|---|---|---|---|
| *Morotopithecus* | 21-20,95 Ma | «al menos unos 21 Ma» | Sí | Correcto |
| *H. luzonensis* | 67-50 ka | CCH1 ≥ 66,7 ± 1 ka; CCH6-a ≥ 50 ka | Sí (CCH1) | Correcto. La barra une dos mínimos de dos especímenes, y el extremo reciente también es un mínimo. Aceptable. |
| *H. longi* (Harbin) | 309-146 ka | «al menos 146 ka» (series de uranio directas); horizonte de procedencia de 309 a 138 ka (OSL) | **No.** La edad mínima es `hasta` (146 ka). 309 ka es el límite antiguo del horizonte OSL. | **ERRÓNEO** |
| Omo I | 233-200 ka | «edad mínima inferida de 233 ± 22 ka (2σ)» | Sí | **DUDOSO** |

- **Harbin.** Shao et al. (2021) dan las dos cifras por separado: el cráneo es «older than 146 ka», y la capa de procedencia tiene una restricción OSL «between 138 and 309 ka» (resumen en PubMed). La corona pone la punta bajo los 309 ka y la leyenda dice «Edad mínima: podría ser más antigua». Un estudiante leerá que el cráneo puede tener más de 309 ka. Si la procedencia es correcta, ninguna de las dos fuentes lo sostiene.
- **Omo I.** La punta está bien colocada, pero la barra baja hasta 200 ka, una edad más reciente que la mínima. Incluso con el error de 2σ, el límite es de unos 211 ka. Vidal et al. (2022) sitúan los fósiles «before around 200 thousand years ago». El dato `hasta: 0.2` de `datos.js` ya existía, pero ahora, junto a la leyenda «edad mínima», se ve como una contradicción. El anuncio dice «233 ka-200 ka, datación indirecta, edad mínima» y no aclara cuál de las dos cifras es la mínima.

**Coincidencia con la línea del tiempo.** Sí coinciden, y por eso comparten el error.
- `cronologia.html` aplica la misma regla: clase `minima`, con «◂» en el extremo antiguo, también para `longi`.
- `alternativas`: el borde discontinuo de la línea del tiempo equivale al doble trazo de la corona, y el texto «hay otra edad publicada» es idéntico.
- Diferencias que vienen de antes y no son contradicciones:
  - La línea del tiempo no marca la atribución en debate.
  - Pinta el tipo de relación (directa, indirecta, mixta), que en la corona solo aparece en el rótulo.
  - Marca «Sin datación revisada» para los dos *H. erectus* sin registro; la corona no dice nada de ellos.

**Otra edad publicada** (CONFIRMADO CON OBSERVACIONES). El doble trazo se ve en las capturas, aunque en los laterales de la corona los dos trazos se superponen en proyección. Lo que representa la barra no es igual en los tres casos:
- *Penghu* (190-10 ka) y *cepranensis* (450-350 ka): la barra es la unión de las dos opciones. En *Penghu* abarca además el hueco de 130-70 ka, que no corresponde a ninguna de las dos ventanas.
- *Prometheus* (3,83-3,51 Ma): la barra muestra solo una de las opciones.

El rótulo «hay otra edad publicada» es cierto en los tres casos, pero la barra de *Penghu* sugiere 180 ka de presencia continua.

**Punteado por atribución en debate**: sin cambios de criterio. CONFIRMADO.

**Leyenda y pie.** CONFIRMADO CON OBSERVACIONES.
- Separar la incertidumbre cronológica (forma) de la taxonómica (punteado) es correcto.
- «No es la duración de una especie» es coherente con la cronología tipada, que repite «no duración taxonómica».
- El aviso de la altura mínima es cierto: el código aplica 0,08 unidades cuando `y1 - y0 < 0.08`, y eso afecta a 20 entradas.
- La muestra de «Edad mínima» de la leyenda es una barra horizontal con la punta a la izquierda, mientras que en la corona la punta va hacia abajo. Es el código de la línea del tiempo trasladado a una figura vertical.
- Sin `PBCronologia`, la leyenda sigue anunciando la punta y el doble trazo, aunque no se dibujen.

### Cambio 2. Teclado, `aria-live`, `pointercancel` y cambio de preferencia de movimiento: **CONFIRMADO CON OBSERVACIONES**

**Lo que funciona:**
- **Rotación.** La barra *i* está en (R·sen θ, y, R·cos θ). Un giro φ en Y la lleva a (R·sen(θ+φ), y, R·cos(θ+φ)). Con φ = −θ queda en (0, y, R), de frente a la cámara, que está en z = 13. Las capturas del teclado lo confirman.
- **Rótulo flotante.** Se proyecta el extremo reciente (`_y1`) en coordenadas locales de la corona, con `applyMatrix4(corona.matrixWorld)` tras `updateMatrixWorld()`. La cámara actualiza `matrixWorldInverse` en `medir()` y no se mueve después. El resultado es correcto.
- **Orden de declaración.** `teclado`, `visible` y `pendiente` se declaran con `var` después de las funciones que las usan, pero antes de cualquier llamada efectiva: `medir()` va al final, y los manejadores solo se disparan más tarde. `detener` y `pedir` son declaraciones de función, que se elevan. No hay uso antes de la declaración.
- **Bucle.** La corona no gira con `teclado` activo. `elegir` llama a `detener()` y a `pedir()`, que pinta un solo cuadro. Escape y `blur` vuelven a pintar. No queda ningún bucle activo de más.
- **Movimiento reducido.** Solo se detiene cuando `e.matches`, y hay compatibilidad con `addListener`. Correcto y prudente.
- **`pointercancel`.** Comparte `soltar()` con `pointerleave`. Correcto.
- **CSP.** No queda ningún atributo `style` en línea: `grep style=` solo encuentra `font-style="italic"` en un `<tspan>` del SVG, que es un atributo de presentación y no está sujeto a `style-src`. Las cadenas de `innerHTML` (leyenda y rótulo) no llevan `style`. Los demás estilos van por CSSOM, que está permitido.

**Observaciones:**
1. **Clic tras usar el teclado (regresión).** Cuando se ha elegido una entrada con las flechas, `sobre` apunta a esa entrada aunque el ratón esté en otro sitio. El foco sigue en el marco, porque pulsar el lienzo no lo saca de él, así que no hay `blur`. Un clic sin arrastre en cualquier punto del lienzo ejecuta `pointerup` y abre la ficha de la entrada elegida con el teclado.
2. **Sin WebGL o sin Three.js** (las dos salidas tempranas con `return`), el marco sigue teniendo `tabindex="0"`, `role="group"` y un `aria-label` que indica usar las flechas, pero no se registra ningún manejador. Queda una parada de foco vacía con instrucciones falsas.
3. **`role="group"` con flechas.** En modo exploración, NVDA y JAWS consumen las flechas y `group` no activa el modo foco. El recorrido con teclado sirve a quien navega sin lector de pantalla. A quien usa lector le queda la alternativa «Ver la cronología en texto», que es suficiente si se explicita.
4. **Lectura duplicada.** `aria-describedby="columna-pie"` en el marco repite todo el pie, unas 80 palabras, que la `figure` ya usa como `aria-labelledby`.
5. Menores:
   - Escape no actualiza el anuncio.
   - La función `fmt` redondea a un decimal («1,8 Ma» para Dmanisi), mientras que la línea del tiempo usa dos («1,78 Ma a 1,76 Ma»).
   - Se escriben propiedades (`_angulo`, `_y1`) sobre los objetos compartidos de `AtlasPaleo.taxones`.
   - El botón cambia a la vez de rótulo y de `aria-pressed`; esto ya venía de antes.

### Cambio 3. Desplegable «¿Por qué la escala es logarítmica?» y SVG: **CONFIRMADO**

**Posiciones.** Las he recalculado con x = 20 + 460·(log10(ma+0,05) − log10(0,05)) / (log10(23,05) − log10(0,05)):

| Ma | Log (calculado) | Log (SVG) | Lineal (calculado) | Lineal (SVG) |
|---|---|---|---|---|
| 0 | 20,0 | 20,0 | 20,0 | 20,0 |
| 0,3 (*H. sapiens*) | 165,9 | 165,9 | 26,0 | 26,0 |
| 1 | 248,3 | 248,3 | 40,0 | 40,0 |
| 2 | 298,5 | 298,5 | 60,0 | 60,0 |
| 4 | 349,6 | 349,6 | 100,0 | 100,0 |
| 7 | 391,2 | 391,2 | 160,0 | 160,0 |
| 15 | 448,0 | 448,0 | 320,0 | 320,0 |
| 23 | 480,0 | 480,0 | 480,0 | 480,0 |

Las anchuras de la franja también coinciden: 228,3 en la escala logarítmica y 20,0 en la lineal.

**Afirmaciones del texto:**
- «Casi la mitad del eje»: el último millón de años ocupa el 49,6 % en la escala logarítmica, frente al 4,3 % en la lineal. Es cierto.
- «En el último millón de años empiezan la mayoría de las entradas de *Homo*»: lo he contado con Node sobre `datos.js` (c = 'homo'). Son 21 de 28 entradas con `desde` ≤ 1 Ma, un 75 %. Es cierto.

**Observaciones:**
- La escala es log10(t + 50 ka), no estrictamente logarítmica. El desplazamiento permite dibujar «hoy». No induce a error, pero se puede decir.
- Ortografía: «de este Atlas» debe escribirse en minúscula, como en el resto de la página («Un atlas para situar…», «Entrar al atlas»).

### Cambio 4. Textos de portada: **CONFIRMADO**

- «Entrada a entrada», «Entradas: 52 en el catálogo» y la entradilla («especies, poblaciones y fósiles de referencia») concuerdan con `meta.notaDatos` y con las 52 entradas.
- «Contexto temporal: 23 Ma, desde los hominoideos miocenos»: 23 Ma es el `ejeMaxMa`, y la entrada más antigua es *Proconsul*, con 22,5 Ma. Es aceptable.
- Tarjeta «5 bloques»: el orden «cronología (con parentesco y fichas), territorio, clima, métodos y aula» coincide con `integracion.js` (`PASOS`, con Parentesco y Fichas como vistas del bloque 01) y con `atlas.html` (01-05). Corrige el texto anterior, que ponía «métodos y clima» en orden inverso.
- Fuera del diff, como contexto: la tarjeta 04 dice «50 fichas» frente a 52 entradas. Esto ya existía antes.

### Cambio 5. Vitrina: `object-fit: contain` y «Leer la pieza»: **CONFIRMADO CON OBSERVACIONES**

- **`contain`**: correcto. Las piezas tienen 500 × 500; el cambio solo evita recortes en originales no cuadrados.
- ***Sahelanthropus*, «el reborde óseo sobre las órbitas»**: correcto. En Brunet et al. (2002), la figura 3 compara el grosor del *torus* supraorbitario de *S. tchadensis*. Solo lo leí en resumen de los pies de figura. La ficha del Australian Museum habla de un «large brow ridge» o «thickened brow ridge». La pregunta sobre el bipedismo es pertinente, porque el foramen magnum es indicio discutido y el fémur es de atribución discutida. Además, la figura «Cómo se reconoce el bipedismo en el esqueleto» existe y dice que «un fragmento de la base del cráneo» puede bastar «para plantear» la cuestión.
- **«Bloque Parentesco»: incoherente** con la tarjeta y con `integracion.js`, donde Parentesco es una vista del bloque 01, Cronología.
- ***H. naledi*, dos individuos**: coincide con la etiqueta anterior y con `img/taxones/CREDITOS.md`. No pude comprobarlo en la página de Commons ni en eLife. La comparación con los primeros *H. sapiens* es pertinente: 335-236 ka frente a 315 ka.
- **Lucy y el neandertal**: son preguntas de lectura crítica que no añaden afirmaciones nuevas. Correctas.

### Lengua (todo el diff)

- El tratamiento de usted es constante: Observe, Fíjese, Pregúntese, Compárelo, Compare, Use.
- «La mayoría de las entradas … empiezan»: la concordancia en plural es válida (DPD).
- Hay que corregir «este Atlas» → «este atlas».
- Recomendable: «si caminaba erguido» no tiene sujeto explícito.
- Fuera del diff: en la leyenda, los nombres de género (*Kenyanthropus*, *Australopithecus*, *Paranthropus*, *Homo*) van en redonda. La nomenclatura zoológica pide cursiva. Esto ya existía antes.

## 3. Riesgos

1. **Didáctico (alto).** La punta de *H. longi* en 309 ka hace pensar que Harbin podría superar los 309 ka. La línea del tiempo repite el mismo error con «◂».
2. **Didáctico (medio).** La barra de Omo I continúa hasta 200 ka, por debajo de su propia edad mínima. La de *Penghu* sugiere presencia continua de 190 a 10 ka.
3. **Funcional (medio).** Tras usar las flechas, un clic en cualquier parte del lienzo abre una ficha que la persona no ha señalado.
4. **Accesibilidad (medio).**
   - Sin WebGL queda una parada de foco sin función y con instrucciones falsas.
   - Con lector de pantalla, las flechas no llegan en modo exploración.
   - El pie se lee dos veces.
5. **Menores.**
   - La leyenda anuncia la punta y el doble trazo aunque falte `PBCronologia`.
   - La muestra de la edad mínima apunta a la izquierda y no hacia abajo.
   - Las fechas tienen distinto redondeo en la corona y en la línea del tiempo.
   - La prueba nueva solo comprueba cadenas: no detecta ninguno de los puntos anteriores.

## 4. Recomendaciones (texto y código de sustitución)

**R1. No dibujar la punta cuando `desde` no es la edad mínima (Harbin) y dar el dato revisado en el anuncio.** En `estrato.js`:

```js
// La punta solo tiene sentido si el extremo antiguo de la barra es la propia edad mínima. En Harbin (longi) la edad
// mínima directa es 146 ka (hasta) y 309 ka es el límite antiguo del horizonte OSL de procedencia (Shao et al., 2021).
var MINIMA_FUERA_DE_DESDE = { longi: true };
...
if (clase === 'minimum_age' && !MINIMA_FUERA_DE_DESDE[t.id]) puntas.push({ t: t, x: x, z: z, y: y0 });
```

Y para que el anuncio diga qué cifra es la mínima:

```js
var datoDe = function (t) { var r = CRONO && CRONO.registro(t.id); return r && r.dato ? r.dato : ''; };
// en elegir():
if (anuncio) anuncio.textContent = t.n + ', ' + rango(t) + (t.debatido ? ', atribución en debate' : '') +
  (tipoDe(t) ? ', ' + tipoDe(t) : '') + (datoDe(t) ? '. ' + datoDe(t) : '') + '. Intro abre la ficha.';
```

Hay que aplicar la misma excepción a la clase `minima` de `cronologia.html` en una PR propia. **Omo I:** se recomienda llevar a la titular, como PR de contenido con su propia verificación, el cambio de `hasta: 0.2` → `0.233` en `datos.js`, que está protegido por `test_diseno`. Mientras tanto, R1 deja claro en el anuncio que «233 ± 22 ka» es la mínima.

**R2. Salir del modo teclado al usar el puntero.**

```js
lienzo.addEventListener('pointerdown', function (e) {
  if (teclado) { teclado = false; elegida = -1; sobre = -1; flotante.hidden = true; senalar(); }
  arrastre = { x: e.clientX, g: corona.rotation.y, movido: false }; lienzo.setPointerCapture(e.pointerId);
});
```

**R3. Retirar la parada de foco cuando no hay escena.** Hay que llamarlo en las dos salidas tempranas:

```js
function sinEscena() {
  if (!marco) return;
  ['tabindex', 'role', 'aria-label', 'aria-describedby'].forEach(function (a) { marco.removeAttribute(a); });
}
if (!D || !window.THREE || !lienzo) { sinEscena(); return; }
...
if (!renderer) { sinEscena(); if (botonPausa) botonPausa.hidden = true; lienzo.hidden = true; return; }
```

**R4. Accesibilidad del marco.** Hay que quitar `aria-describedby="columna-pie"`, que duplica la lectura, y completar la etiqueta:

```html
aria-label="Corona del tiempo. Use las flechas para recorrer las entradas, Intro para abrir su ficha y Escape para salir. Con lector de pantalla, la cronología en texto ofrece la misma información."
```

**R5. Leyenda condicionada a la cronología, y muestra vertical.**

```js
(CRONO ? '<li class="leyenda-k">Fecha (incertidumbre cronológica)</li>' +
  '<li><span class="muestra minima"></span>Edad mínima: podría ser más antigua</li>' +
  '<li><span class="muestra doble"></span>Hay otra edad publicada</li>' : '') +
```

```css
.leyenda .muestra.minima { width: 4px; height: 1.1rem; margin-inline: .5rem; }
.leyenda .muestra.minima::before { left: -4px; top: auto; bottom: -7px; border-width: 7px 6px 0 6px; border-color: rgba(255, 255, 255, .7) transparent transparent transparent; }
```

**R6. Textos.**
- En el desplegable: «…las entradas de <i>Homo</i> de este atlas…».
- Opcional, tras «La escala es logarítmica»: «(se suma medio centenar de miles de años a cada fecha para poder dibujar el presente)».
- En *Sahelanthropus*: «¿Puede un cráneo, y además un molde, decir si <i>Sahelanthropus</i> caminaba erguido? ¿Qué parte del esqueleto lo indicaría mejor? Compárelo con la figura del bipedismo de la vista Parentesco (bloque Cronología).»

**R7. Opcional: redondeo igual que en la línea del tiempo.**

```js
function fmt(ma) { return ma >= 1 ? (Math.round(ma * 100) / 100).toFixed(2).replace(/0$/, '').replace(/\.0$/, '').replace('.', ',') + ' Ma' : Math.round(ma * 1000) + ' ka'; }
```

**R8. Prueba.** Hay que añadir a `tests/test_portada_estrato.py` una aserción de que la excepción de `longi` existe, y otra de que `pointerdown` reinicia `teclado`.

## 5. Límites

- No he ejecutado la página ni he probado con WebGL real, lectores de pantalla ni dispositivos táctiles. Las conclusiones de ejecución se basan en la lectura del código y en las capturas proporcionadas.
- Las fuentes externas las leí en resumen (resúmenes y pies de figura), no a texto completo.
- No pude acceder a la página de Commons de `HomoNalediSkull.jpg` ni al artículo de eLife. La reconstrucción a partir de dos individuos queda respaldada solo por `CREDITOS.md` y por la etiqueta, que ya existía.
- No he ejecutado la batería completa de pruebas: solo la nueva y la comprobación general de `test_diseno`.
- Soy otro modelo de IA: no sustituyo la revisión experta (D5) ni el piloto con el alumnado, y puedo compartir errores con el autor.

---

## Respuesta del Excavador (añadida después del informe)

- **R1:** la punta de edad mínima ya no se dibuja en *H. longi*: en Harbin, 309 ka no es la edad mínima. El anuncio por teclado lee ahora el dato revisado completo de cada entrada. Quedan para la titular dos cambios de contenido, cada uno con su propia verificación:
  - aplicar la misma excepción a la línea del tiempo (`cronologia.html`);
  - en `datos.js`, que está protegido, cambiar el `hasta` de Omo I de 0,2 a 0,233.
- **R2:** el puntero saca la corona del modo teclado, así que un clic ya no abre la ficha que se había elegido con las flechas.
- **R3:** sin escena (sin WebGL o sin datos), el marco deja de recibir el foco y pierde sus atributos ARIA.
- **R4:** se quita `aria-describedby` y la etiqueta remite a la cronología en texto.
- **R5:** la leyenda de las fechas solo se muestra si está disponible la cronología revisada, y la muestra de la edad mínima es vertical, con la punta hacia abajo.
- **R6:** «este atlas», la aclaración de los 50 000 años que se suman en la escala y la nueva pregunta de *Sahelanthropus*, que remite a la vista Parentesco del bloque Cronología.
- **R7 (opcional):** no se aplica.
- **R8:** se añaden pruebas de la excepción de *longi*, del reinicio por puntero y de la salida sin escena.
- Lo he comprobado en el navegador con Playwright, en escritorio y en móvil: no hay errores en la consola, la página no se desborda y el anuncio por teclado funciona.
