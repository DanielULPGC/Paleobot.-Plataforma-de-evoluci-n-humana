# Validación de las preguntas de la guía de estudio

- **Fecha:** 10-12-2026.
- **Quién valida:** la titular del recurso (Daniel Becerra Romero, ULPGC, Facultad de Ciencias de la Educación).
- **Qué se valida:** las doce preguntas cerradas de la guía de estudio del recorrido (`atlas/recorrido/guia.js`, dos por bloque) y las seis preguntas abiertas con respuesta modelo.
- **Versión validada:** `atlas/recorrido/guia.js`, sha256 `5b22050928aeb510d48aa4b0e0acc7317bb9c1b6e56e3e7351dd713fab5de3c3`.
- **Alcance:** validación de contenido y de adecuación al alumnado adulto del Diploma de Estudios Africanos. No sustituye al pilotaje con alumnado: los tiempos de la guía siguen marcados como orientativos y no contrastados.

## Preguntas validadas

| N.º | Bloque | Enunciado |
|---|---|---|
| 1 | Cronología | Hacia 1,9 Ma, ¿qué muestra la línea del tiempo? |
| 2 | Cronología | *Australopithecus afarensis* (3,9-2,9 Ma) es anterior a *Homo habilis* (2,3-1,4 Ma). ¿Qué puede concluirse solo con estas fechas? |
| 3 | Parentesco | En el diagrama, ¿qué indica un trazo discontinuo entre dos grupos? |
| 4 | Parentesco | Si dos entradas aparecen juntas en el diagrama, ¿qué puede afirmarse? |
| 5 | Fichas | Según sus fichas, *Homo naledi* (335-236 ka) y *Homo sapiens* (300 ka-presente)… |
| 6 | Fichas | ¿Qué indica que una entrada esté marcada como debatida? |
| 7 | Territorio | En este corpus, ¿cuál es la entrada del género *Homo* más antigua documentada fuera de África? |
| 8 | Territorio | Fíjese en qué entradas se sitúan en África y en cuáles fuera de ella. ¿Qué muestra esa distribución? |
| 9 | Clima | Según la hipótesis de la selección por variabilidad (Potts, 1998)… |
| 10 | Clima | Una especie aparece durante un intervalo de alta variabilidad climática. ¿Qué puede afirmarse? |
| 11 | Métodos | Una capa volcánica situada justo debajo de un fósil se data por argón-argón en 1,8 Ma. ¿Qué indica ese dato? |
| 12 | Métodos | Unas marcas en un hueso parecen cortes de herramienta, pero podrían deberse al pisoteo. ¿Cómo se llama este problema? |

Las seis preguntas abiertas (una por bloque) y sus respuestas modelo quedan validadas en la misma versión.

## Cambios posteriores a la validación

- **10-12-2026 · Pregunta 1, retroalimentación de la tercera opción.** «*P. boisei* y *P. robustus* llegan hasta unos 1,2 Ma, mucho después de los primeros *Homo* (hacia 2,4 Ma)» pasa a «*P. boisei* llega hasta hace unos 1,2 Ma y *P. robustus*, hasta cerca de 1,0 Ma, mucho después de los primeros *Homo* del corpus (hacia 2,4 Ma)», porque la revisión de la cronología sitúa a *P. robustus* hasta ~0,96 Ma en Swartkrans (Member 3; Gibbon et al., 2014, https://doi.org/10.1016/j.quageo.2014.07.004). «Del corpus» aclara que la cifra de 2,4 Ma es la del recurso: el registro de *Homo* de Ledi-Geraru se remonta a unos 2,8 Ma (Villmoare et al., 2025, https://doi.org/10.1038/s41586-025-09390-4). El enunciado, las opciones y la clave no cambian. **Validada de nuevo por la titular el 11-12-2026** (versión de `guia.js` con sha256 `4fec773db812e1497349eb651229af1654b8f049c4b6ab539059862a065bb0af`).

- **24-12-2026 · Preguntas 3 y 4 (Parentesco), por el nuevo diagrama a escala temporal.** En la pregunta 3, la retroalimentación de la tercera opción deja de decir que el diagrama «no es proporcional al tiempo», porque ya lo es. En la pregunta 4, «Si dos entradas aparecen juntas en el diagrama» pasa a «Si dos entradas aparecen bajo el mismo título de grupo en el diagrama», y la retroalimentación de la tercera opción explica dónde se leen la época y la región. No cambian las opciones ni las respuestas correctas. **Validadas de nuevo por la titular el 24-12-2026** (versión de `guia.js` con sha256 `f8e67a38958f4f2d3d0983fa9832f5a4585cce9ba03499ae1614c2f85d8f306e`).

## Condición de mantenimiento

Cualquier cambio posterior en `guia.js` que altere un enunciado, una opción, una retroalimentación o una respuesta modelo invalida esta validación para la pregunta afectada, que deberá volver a validarse. Los cambios en las fechas de las fichas que citan las preguntas 2 y 5 obligan a revisar esos enunciados; el test `tests/test_coherencia_y_trato.py` (CoherenciaDeFechas) detecta esos desajustes.
