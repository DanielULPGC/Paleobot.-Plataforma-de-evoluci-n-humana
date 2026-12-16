# Verificación independiente (Datador) · diff mínimo Omo I / Harbin

Fecha: 16-12-2026. Material: `/tmp/t/diff_min.patch` (35 líneas), repositorio `paleobot.-plataforma-de-evoluci-n-humana` (diff ya aplicado en el árbol de trabajo) y protocolo `docs/validacion/VERIFICACION_INDEPENDIENTE.md`.

## 1. Alcance y método

Qué se miró:
- El diff completo: `atlas/recorrido/datos.js` (Omo I, `hasta`: 0.200 → 0.233) y `atlas/recorrido/cronologia.html` (tabla `MINIMA_FUERA_DE_DESDE = { longi: true }`).
- Registros `omo_i` y `longi` en `assets/cronologia-tipada.js` y en `src/entrada_ligera/build.py`; entrada `longi` de `datos.js`; la excepción paralela en `atlas/recorrido/estrato/estrato.js`; la cifra del atlas en `atlas/assets/js/00-core/002-script.js` («≥233 ka»).
- Fuentes primarias, a partir de copias abiertas:
  - Vidal et al. (2022), *Nature*, 601, 579-583, doi:10.1038/s41586-021-04275-8. Leído en la copia de repositorio de la Universidad de Glasgow (eprints.gla.ac.uk/263092): el resumen y los pasajes sobre la toba KHS.
  - Shao et al. (2021), *The Innovation*, 2(3), 100131, doi:10.1016/j.xinn.2021.100131. Leído el resumen en PMC (PMC8454624).
- Consumidores de `hasta`: `cronologia.html`, `estrato.js`, `ficha.html`, `territorio.html`, `parentesco.html`, `guia.js` y `dea/dea.js`. En `dea.js` se reprodujo con Node, sin tocar archivos, la lógica de «Comparar» para Omo I frente al resto de entradas, con el valor antiguo y con el nuevo.
- Pruebas: `python3 -m unittest tests.test_coherencia_y_trato` → 12 pruebas, OK. Se buscaron en `tests/` y `scripts/` las aserciones sobre `omo_i`, `desde`/`hasta` y `MINIMA_FUERA_DE_DESDE`.

Qué no se hizo: no se abrió ninguna vista en el navegador ni se ejecutó el resto de la batería de pruebas.

## 2. Veredicto por cambio

### Cambio 1 · Omo I, `hasta: 0.200` → `0.233`. **CONFIRMADO CON OBSERVACIONES**

Evidencia:
- Vidal et al. (2022), resumen: «By dating the proximal deposits of this eruption, we obtain a new minimum age for the Omo fossils of 233 ± 22 kyr». En el cuerpo del artículo, la toba KHS «overlies Member I, where Omo I was retrieved around 1.4 m lower down section». La media ponderada de las dos pómez es de 233 ± 22 ka a 2σ.
- Como la toba KHS está **encima** del fósil, 233 ka es una edad **mínima** del fósil, por superposición. No es una edad máxima ni puntual.
- Los autores citan como edad máxima previa 196 ± 4 ka (toba Nakaa'kire), la critican y concluyen que «the challenge remains to obtain a robust maximum age for Omo I». El artículo no propone ninguna edad máxima nueva.
- Por tanto, la barra anterior (233-200 ka) presentaba como posible un intervalo más reciente que la edad mínima. Además, 200 ka queda fuera del margen de 2σ (233 − 22 = 211 ka). El valor anterior era erróneo y el nuevo es coherente con la fuente.
- El cambio coincide con el resto del corpus:
  - `cronologia-tipada.js`: `clase: minimum_age`, «edad mínima inferida de 233 ± 22 ka (2σ)», `rel: indirect`, método de la toba KHS 1,4 m por encima.
  - `build.py`: el mismo texto y una incertidumbre de ± 22 ka a 2σ.
  - Atlas: «≥233 ka».
  - Nota de `datos.js`: «edad mínima revisada de unos 233 ka».
- La flecha de edad mínima queda en `desde` = 0.233, es decir, sobre la propia edad mínima. Es correcto.

Observaciones (no invalidan el dato):
- a) Omo I pasa a ser la **única** entrada con `desde === hasta` en `datos.js`. Esto activa ramas de código que ninguna entrada usaba antes. Véase el riesgo R1.
- b) La barra representa el valor central de 233 ka. La incertidumbre de ± 22 ka solo figura en el texto de la cronología revisada. Es aceptable, pero conviene saberlo.

### Cambio 2 · Sin flecha de edad mínima en *H. longi* (Harbin), en `cronologia.html`. **CONFIRMADO**

Evidencia:
- Shao et al. (2021), resumen: «U-series disequilibrium dating (n = 10) directly on the cranium suggests that the cranium is older than 146 ka». El cráneo procede probablemente de la parte superior de la Formación Upper Huangshan, «which has an optically stimulated luminescence dating constraint between 138 and 309 ka».
- En `datos.js`, la barra de `longi` va de `desde: 0.309` a `hasta: 0.146`. La edad mínima, 146 ka, está en el extremo **reciente**. En el extremo antiguo, 309 ka es el techo del horizonte OSL de procedencia, no una edad mínima.
- Antes del cambio, la flecha «◂» se dibujaba en 309 ka. Sugería «quizá más antiguo que 309 ka», algo que la fuente no dice: invertía el sentido. Quitarla es correcto.
- El registro tipado (`longi`: `minimum_age`; «al menos 146 ka… horizonte regional de procedencia de 309 a 138 ka») y la nota de `datos.js` («datado en al menos 146 ka») concuerdan.
- La excepción es idéntica a la de `estrato.js` (`MINIMA_FUERA_DE_DESDE = { longi: true }`) y a lo que comprueba `tests/test_portada_estrato.py`.
- El texto accesible y la tabla siguen diciendo «edad mínima» para Harbin. Es correcto: lo que se suprime es solo la marca gráfica mal situada.

Lengua: el comentario añadido es correcto y conforme a la norma. Las cifras (309 ka, 146 ka) y la cita (Shao et al., 2021) son exactas.

## 3. Riesgos y regresiones

**R1. DEA, pestaña «Comparar»: veredicto engañoso con Omo I. Regresión didáctica, no bloqueante para el dato.**
- `dea/dea.js` (≈l. 893-896) calcula `ini = min(desde)` y `fin = max(hasta)`. Si `ini === fin`, escribe: «Sus intervalos se tocan hace X: con las fechas actuales no puede afirmarse que convivieran».
- Con un intervalo puntual que cae **dentro** de otro, siempre se cumple `ini === fin`.
- Simulación con los datos actuales: Omo I frente a *H. sapiens*, *H. erectus*, *H. heidelbergensis*, *H. neanderthalensis*, *H. longi* y *H. helmei* pasa de «Coincidieron en el tiempo» a «Sus intervalos se tocan hace 233.000 años: con las fechas actuales no puede afirmarse que convivieran».
- El caso de *H. sapiens* es especialmente confuso para el alumnado, porque Omo I **es** *H. sapiens*.
- El defecto está en la lógica de `dea.js`, no en el dato, pero este cambio lo hace visible.
- Otros veredictos que cambian, ahora coherentes con la edad mínima: frente al linaje denisovano pasa de «se tocan» a «no coincidieron, unos 33.000 años»; frente a *H. juluensis*, de 1.000 a 34.000 años; frente a *idaltu*, de 40.000 a 73.000 años.

**R2. DEA, textos de intervalo** (`intervalo()`, l. 45). Omo I pasa a mostrarse como «Hace unos 233.000 años», que pierde el matiz de «al menos». Antes ponía «Desde hace 233.000 hasta hace 200.000 años», que era peor. La ficha de la DEA añade debajo el bloque de la cronología revisada con «edad mínima», así que el riesgo es bajo.

**R3. Mejora colateral.** La pregunta de la DEA «último registro ≠ extinción» (l. 1036) excluye las entradas con `desde === hasta`. Antes podía generar «el último registro de *H. sapiens* (Omo I) hace 200.000 años», un enunciado erróneo. Ahora Omo I queda fuera.

**Sin efecto apreciable:**
- `cronologia.html`: escala lineal de 23 Ma con ancho mínimo del 1,5 %. La barra se ve igual y el rango textual pasa a «233 ka».
- `estrato.js`: su altura mínima cubre las barras puntuales.
- `ficha.html`, `territorio.html` y `parentesco.html`: solo cambia el texto del rango («233 ka»).
- Cortes de `guia.js` (1,9 Ma y 60 ka): no tocan el intervalo de Omo I.
- Consulta ligera: no copia el rango de Omo I.
- `tests.test_coherencia_y_trato`: OK. Ninguna prueba vigila el `hasta` de Omo I.

**R4. Vigilancia incompleta de la excepción de Harbin.** La excepción está duplicada a mano en dos archivos. `test_portada_estrato.py` comprueba la de `estrato.js`, pero ninguna prueba vigila la de `cronologia.html`.

## 4. Recomendaciones

1. Fusionables los dos cambios en cuanto al contenido científico, a decisión de la titular.
2. Antes de fusionar o en una PR inmediata, corregir R1 en `dea.js`: distinguir «un intervalo contiene al otro» de «se tocan en un extremo». Por ejemplo, tratar como coincidencia `ini >= fin` cuando una de las dos entradas es puntual y cae dentro del otro intervalo, o mostrar un mensaje específico para las edades mínimas.
3. Opcional: en `intervalo()` de la DEA, escribir «Hace al menos…» cuando el registro tipado sea `minimum_age` y `desde === hasta` (R2).
4. Opcional: añadir a las pruebas una aserción sobre `MINIMA_FUERA_DE_DESDE` en `cronologia.html` y otra sobre `omo_i` = (233, 233) ka en `REVISADAS` (R4).
5. Observación menor, ajena al diff: en *Morotopithecus* (`desde: 21.0`, `hasta: 20.95`, `minimum_age`), la flecha va en 21,0 Ma y la edad mínima publicada es de 20,95 Ma. Es una diferencia de redondeo, coherente con «al menos unos 21 Ma», y no requiere excepción. Se anota solo para que quede claro el criterio de `MINIMA_FUERA_DE_DESDE`.

## 5. Límites

- Las dos fuentes se leyeron a través de copias abiertas: el manuscrito aceptado de Vidal et al. (2022) en el repositorio de Glasgow y el resumen de Shao et al. (2021) en PMC. No se cotejó la versión maquetada de *Nature* ni las tablas suplementarias.
- La herramienta de lectura devolvió el texto de esas copias en fragmentos citados, no la página completa.
- No se abrieron las vistas en un navegador. Los efectos en la DEA se dedujeron reproduciendo su lógica en Node con los datos de `datos.js`.
- Solo se ejecutó `tests.test_coherencia_y_trato`.
- Este informe es de otro modelo de IA. No sustituye a la revisión experta (D5) ni al piloto con el alumnado.

---

## Respuesta del Excavador (añadida después del informe)

- **Regresión de la DEA, «Comparar»:** corregida en `dea/dea.js`. Si una entrada es puntual (desde = hasta, como Omo I) y cae dentro del intervalo de la otra, el resultado dice «Coincidieron en el tiempo», no «se tocan». Si las dos solo se tocan en un extremo, la frase de antes se mantiene. Comprobado en el navegador:
  - Omo I con *H. sapiens*: «Coincidieron en el tiempo, aproximadamente hace 233 000 años».
  - Omo I con *H. neanderthalensis*: «Coincidieron en el tiempo».
  - Omo I con *H. s. idaltu*: «No coincidieron», porque Omo I tiene al menos 233 ka.
- **«Al menos»:** las entradas con edad mínima se leen en la DEA «Hace al menos unos…», según la cronología revisada.
- **Pruebas:** `tests/test_edades_minimas.py` vigila tres cosas: que Omo I no baje de 233 ka, la excepción de Harbin en la línea del tiempo y en la portada, y la comparación de entradas puntuales.
- **Registros:** la procedencia de `dea/dea.js` se actualiza en `modified_round_paths`. El estado previo queda en `docs/historial/PB_GH_11zzu/dea/dea.js.snapshot`.
