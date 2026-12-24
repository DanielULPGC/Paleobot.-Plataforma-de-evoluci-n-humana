# Verificación independiente · Gráficos del recorrido (árbol de parentesco y versiones para el teléfono)

**Datador** · 24-12-2026 · Recibió el diff de `parentesco.html`, `figuras.js`, `figuras.css` y `guia.js`, y `datos.js`. No leyó CHANGELOG, `provenance/` ni `docs/historial/`. Midió el resultado en Chromium a 320, 360, 390, 768 y 1366 px.

## Qué cambia

- **Árbol de parentesco:** el tiempo corre de izquierda a derecha y a escala (comprimida antes de 8 Ma). Las relaciones hipotéticas unen grupos. Antes, una línea salía de *A. sediba* (2 Ma) hacia *P. aethiopicus* (2,7 Ma) y *H. rudolfensis* (2,4 Ma), más antiguos que ella.
- **Teléfono:** los 18 esquemas tienen un dibujo propio, sin desplazamiento horizontal.
- **Lectura:** porcentajes de la semidesintegración, huesos sobre fondo oscuro y rótulos que rebasaban el borde.

## Hallazgos y resolución

| Id. | Veredicto | Hallazgo | Resolución |
|---|---|---|---|
| A1-A3, A11 | Confirmado | 52 entradas, 28 debatidas, escala, sentido de las líneas, teclado y cambio de ancho | — |
| A4 | **Erróneo** | «10» y «8» se superponían entre 740 y 900 px | Corregido: menos marcas por debajo de 1000 px |
| B2 | **Erróneo** | En «orbital» para el teléfono, «envolvente ancha» quedaba bajo el punto estrecho | Corregido |
| A5, A10 | Observación | Faltaba «Ma» en el teléfono; zona comprimida poco visible; leyenda sin igualar | Corregido |
| A6 | Observación | El ancho mínimo de 4 px exageraba la duración | Ancho mínimo de 2 px y aviso |
| A7 | Observación | La flecha de edad mínima no estaba en la leyenda y *Morotopithecus* no la llevaba | Leyenda y criterio de la cronología revisada |
| A8, A9 | Observación | Punto de salida de las líneas, huecos de los grupos y *Kenyanthropus* sin explicar; relaciones ausentes del texto alternativo | Añadidos al aviso y a la alternativa textual |
| A12-A14 | Observación | Elección poco visible; el detalle quedaba lejos; «nodo» | Borde, salto al detalle con botón de vuelta y «entrada» |
| B3, B4 | Observación | «simio» sin «actual»; llave y cajas ajustadas | Corregido |
| C2 | Dudoso | «Juntas» era ambiguo en la pregunta 4 | Enunciado precisado; pendiente de la conformidad de la titular |
| D3-D5 | Observación | Letra pequeña de 561 a 700 px, nombres a 320 px y documentación del foco | Corte en 700 px, género abreviado y `SISTEMA.md` actualizado |

## Límites

No hubo segunda pasada del Datador sobre estas correcciones. No se contrastaron las relaciones entre grupos con los artículos originales: siguen siendo las mismas tres hipótesis que ya mostraba el recurso. Sin pruebas con lector de pantalla, teléfonos físicos ni alumnado. El Datador es otro modelo de IA: no sustituye a la revisión experta.
