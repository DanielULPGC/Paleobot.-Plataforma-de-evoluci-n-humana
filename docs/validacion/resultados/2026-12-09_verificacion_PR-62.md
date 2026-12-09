# Verificación independiente · PR n.º 62 (andamiaje de aprendizaje del curso DEA)

**Datador** · 09-12-2026 · Recibió solo el diff de `dea/` (dea.js, dea.css, index.html), los datos de `atlas/recorrido/datos.js` y la fuente declarada (Haladyna, Downing y Rodriguez, 2002, https://doi.org/10.1207/S15324818AME1503_5). No leyó CHANGELOG, `provenance/` ni `docs/historial/`.

## Alcance y método

Lectura de los textos nuevos en su contexto; script de solo lectura con node para medir la longitud de las opciones, recorrer los candidatos de cada generador y reproducir la respuesta modelo sobre árbol y escalera; una búsqueda web para la evidencia icnológica de coexistencia. No ejecutó el recurso en un navegador ni leyó el texto completo de Haladyna et al. (2002).

## Veredicto por cambio (primera pasada)

| Id. | Cambio | Veredicto | Hallazgo principal |
|---|---|---|---|
| C1 | Objetivos y logros por sesión | Confirmado con observaciones | «Objetivo» en singular con dos objetivos; el logro de la sesión 5 prometía «cinco sitios»; el aviso «elegidas para comprobar su objetivo» sobrestimaba lo que comprueban las preguntas cerradas. |
| C2 | «Antes de empezar» y eco en el cierre | Confirmado con observaciones | El mensaje con el campo vacío restaba sentido a la predicción; la frase introductoria no encajaba cuando no había respuesta. |
| C3 | Cierre y autovaloración | Confirmado | Enlaces, claves y exportación correctos. |
| C4 | Inicio y entradilla del Repaso | **Erróneo** (regresión) | «La mitad… la otra mitad» es falso en cuatro de los seis repasos por sesión; «parte superior de la pantalla» no es exacto. |
| C5 | Generador 4 (coincidencia en el tiempo) | Confirmado con observaciones | La correcta seguía siendo siempre la más larga; «durante parte de ese tiempo» y «desciende en parte» eran confusos; faltaba la vía icnológica (huellas) en la explicación del encuentro. |
| C6 | Generador 5 (aparecer antes) | Confirmado con observaciones | Posesivo «sus» ambiguo; «las especies se ramificaron» era impreciso. |
| C7 | Generador 6 (último registro) | **Dudoso** | Distractor contradictorio («aunque pudieran faltar fósiles»); la explicación del linaje afirmaba de más; riesgo heredado de preguntar por la «extinción» de muestras de *H. sapiens*. |
| C8 | Generador 7 («debatida») | Confirmado con observaciones | «Clasificar» no cubre el debate de *H. naledi*. |
| C9 | Preguntas abiertas | Confirmado con observaciones | Criterio 3 mal construido y términos alternos; conservación y búsqueda confundidas; asignación cruzada de la abierta 0. |
| C10 | Rótulos, desglose y sugerencia | **Dudoso** | La sugerencia comparaba fallos absolutos y engañaba con lotes desequilibrados. |
| C11 | Regresiones técnicas | Observación | «Borrar notas» dejaba el eco, la copia de «Tarea en curso» y la autovaloración. |

## Correcciones aplicadas antes de abrir la PR (Excavador)

- C1: «Objetivos» en plural cuando hay dos; logro de la sesión 5 sin «cinco»; el aviso del Repaso por sesión indica el reparto real («2 de recordar y 2 de interpretar…») y aclara que las preguntas comprueban parte de lo trabajado.
- C2: texto del eco vacío («Intente recordar qué pensaba antes de explorar y anótelo allí») y frase introductoria variable.
- C4: el aviso de ámbito da el reparto real de cada sesión (la entradilla general se conserva, porque es exacta en el Repaso general); «al principio de la sección que se abre».
- C5: correcta «Que sus intervalos documentados se solapan» (42 caracteres) frente a 41, 51 y 40: ya no es siempre la más larga; «o huellas» en la explicación del encuentro; «Las fechas, por sí solas…».
- C6: «Que los fósiles conocidos de la primera son más antiguos»; «El orden de aparición no basta para establecer una línea de descendencia».
- C7: «Que esa fecha marca el momento exacto en que se extinguió»; «La fecha, por sí sola, no permite afirmar que el linaje terminara ni cuándo»; «la causa de una extinción exige evidencia propia»; se excluyen las muestras de *Homo sapiens* de los candidatos.
- C8: «cómo interpretar los fósiles».
- C9: criterio 3 con «antepasada» y «evolucionada»; conservación y hallazgo separados; abierta 0 asignada a la sesión 2; cada abierta con su objetivo; rango «entre hace 1,9 y 1,2 millones de años».
- C10: sugerencia por proporción de fallos y solo si hay preguntas de los dos tipos.
- C11: «Borrar mis notas» limpia también el eco, la copia de «Tarea en curso» y las autovaloraciones.

Comprobación tras corregir: verificador 91/91, `test_diseno` y `test_publicacion` 36/36, axe 0 en ocho estados (390 y 1366 px), flujo y borrado de notas comprobados en Chromium. **No hubo segunda pasada del Datador** sobre estas correcciones.

## Límites

El Datador es otro modelo de IA: no sustituye a la revisión experta (D5) ni al piloto con el alumnado. La referencia de las huellas de Koobi Fora (Hatala et al., 2024, *Science*) se comprobó solo por resultados de búsqueda y no se cita en el recurso.
