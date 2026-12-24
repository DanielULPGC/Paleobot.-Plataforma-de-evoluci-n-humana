# Verificación independiente · Mapa del bloque Territorio

**Datador** · 24-12-2026 · Recibió el diff de `territorio.html`. No leyó CHANGELOG, `provenance/`, `docs/historial/` ni resultados anteriores. Midió en Chromium de 320 a 1366 px y contrastó 17 puntos geográficos conocidos.

## Qué cambia

- Costas actuales de Natural Earth (dominio público), las mismas que usa el Atlas.
- Por debajo de 930 px útiles: tres mapas (África, Europa y el Cáucaso; detalle de África oriental; Asia) con marcadores numerados y una lista de regiones.
- «Europa» y «África» se distinguen: representan un continente entero.

## Hallazgos y resolución

| Id. | Veredicto | Hallazgo | Resolución |
|---|---|---|---|
| A1, A2, A5, B1, C1, D3 | Confirmado | Proyección, 24 regiones, 52 entradas, numeración, uso y solapes | — |
| B2 | **Erróneo** | En el teléfono, los puntos reales de los marcadores apartados quedaban tapados | Se dibujan encima; si el marcador aún toca su punto, no llevan guía |
| B3 | **Erróneo** | Título cortado a 320 px | Título más breve |
| C2 | **Erróneo** | Con `?taxon=`, en el teléfono el detalle quedaba fuera de la vista | La vista va al detalle, con botón de vuelta |
| D1 | **Erróneo** | Letra de 11,3 px entre 908 y 970 px | Corte elevado a 930 px útiles |
| A2b, A3, A4, A6 | Observación | Punto intermedio de Turkana y Olduvai, costas del Mioceno, lagos e islas omitidos, clave ambigua | Nota y clave precisadas |
| B4, C3-C5, D2, D5, D6 | Observación | Altura en tableta, foco, resaltes al girar, aviso sin costas, contraste y lector de pantalla | Corregido |
| D4, E2 | Observación | Marcadores pequeños del mapa ancho (como antes); `SISTEMA.md` no recoge el mapa | Sin cambio en los marcadores; el resto de controles mide 44 px o más |
| E3 | Anterior | «Dónde vivieron y por dónde se movieron», en el índice del recorrido | «Dónde se han hallado los fósiles» |

## Límites

No hubo segunda pasada del Datador. Las afirmaciones sobre costas antiguas y sobre la posición relativa de Turkana y Olduvai proceden de conocimiento general. Sin pruebas en teléfonos físicos, lectores de pantalla, Safari ni Firefox. El Datador es otro modelo de IA: no sustituye a la revisión experta.
