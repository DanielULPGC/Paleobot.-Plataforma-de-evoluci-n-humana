> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit ec367ee y las fuentes declaradas. El informe se reproduce sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · commit ec367ee (tercera pasada)

## Alcance y método

- **Qué se revisó:** el diff de ec367ee en `atlas/`, `src/` y `ligera/`, sin `*.snapshot`, `provenance/` ni `docs/historial/`.
- **Navegador (Playwright y Chromium):**
  - `ficha.html` con cinco fichas, el índice y `rango()`, aplicada a los 52 taxones en Node;
  - las 50 fichas del atlas, con `showDetail()`;
  - la vista climática en la escala `late`, comprobando la consola.
- **Generador de la consulta ligera:**
  - `construir.py --check` da `matches_preserved: true`;
  - si se altera el texto original de *A. kadabba*, `build.py` se detiene con código 1;
  - `catalog.json` no cambia.
- **Fuentes:**
  - la nota de prensa de UC Berkeley (2004);
  - la ficha bibliográfica de Haile-Selassie, Suwa y White (2004) en ASU Pure: *Science, 303*(5663), 1503-1505, https://doi.org/10.1126/science.1092978.

## Veredicto por cambio

| N.º | Cambio | Veredicto | Evidencia |
|---|---|---|---|
| 1 | `rango()` con dos decimales cuando los extremos redondean igual | CONFIRMADO CON OBSERVACIONES | Resultado: *Graecopithecus*, «7,24 Ma a 7,18 Ma»; *helmei*, «260 ka»; *kadabba*, «5,8 Ma a 5,2 Ma»; *sapiens*, «300 ka a presente»; *naledi*, «335 ka a 236 ka». En el índice no hay ningún rango sin unidad ni duplicado, y la consola no da errores. |
| 2 | Retirada de «y/a» en la expresión regular | CONFIRMADO | En las 50 fichas no hay mezclas de punto y coma ni decimales con punto junto a la unidad fuera de la bibliografía. Los millares en inglés de los títulos de referencias se conservan. La retirada no tiene efecto visible y elimina el riesgo latente. |
| 3 | «Ka» → «ka» en `006-script.js` | CONFIRMADO CON OBSERVACIONES | Solo cambian cadenas y comentarios; ningún identificador. La vista climática carga sin errores y muestra «ka». |
| 4 | *A. kadabba*: «entre 5,8 y 5,2 Ma» | CONFIRMADO | Según la nota de Berkeley, los 11 fósiles de 1997-2000 tienen entre 5,2 y 5,8 Ma, y los dientes de 2002, entre 5,54 y 5,77 Ma (Ar/Ar), dentro de ese intervalo. Coincide con el «Dato cronológico revisado» de la ligera y con el recorrido. |
| 5 | Lengua (RAE) | CONFIRMADO | «ka» en minúscula, coma decimal y espacio antes de la unidad. |

## Riesgos o regresiones

No hay regresiones causadas por ec367ee. Quedan tres observaciones que no bloquean:

- **R1.** `fmt` redondea en coma flotante. *A. sediba* (2-1,95) sale como «2,0 Ma a 1,9 Ma», y *H. georgicus* (1,85-1,77), como «1,9 Ma a 1,8 Ma». Además, los valores enteros llevan «,0». El problema es anterior al cambio.
- **R2.** Seguía habiendo «Ka» en `atlas/index.html` (líneas 1257, 1282 y 1284) y en las etiquetas de Atapuerca de `002-script.js` (líneas 19778-19787).
- **R3.** La consulta ligera conserva 27 cifras con punto decimal seguidas de la unidad en otras fichas. El problema es anterior al cambio.

## Recomendaciones

1. Completar «ka» en los textos visibles de `atlas/index.html` y, opcionalmente, en las etiquetas de Atapuerca.
2. Revisar cómo se muestran los rangos de *A. sediba* y *H. georgicus* en el recorrido. No bloquea.

## Límites

- De Haile-Selassie et al. (2004) solo se leyó el resumen, y de la nota de Berkeley, una copia almacenada.
- Las fechas de *Graecopithecus* no se contrastaron con fuentes.
- La expresión regular solo se comprobó en las fichas, no en las vistas del mapa y de la filogenia.
- El verificador es otro modelo de IA. No sustituye a la revisión experta (D5) ni al piloto.

---

## Respuesta del Excavador (06-12-2026)

1. **Recomendación 1, aplicada:**
   - «ka» en los tres textos visibles de la vista climática;
   - «ka» en las cinco etiquetas de edad de Atapuerca.

   Solo cambia el símbolo. No cambia ningún identificador ni ningún valor.
2. **Recomendación 2 y R1:** pendientes. El redondeo de *A. sediba* y *H. georgicus* en el recorrido se tratará en un cambio aparte, con su propia verificación.
3. **R3:** los decimales con punto de la consulta ligera vienen de `catalog.json`, que está protegido. Se resolverán con una tabla de presentación en `build.py`, en un cambio aparte.
4. **Hallazgo propio, pendiente de decisión de la titular.** El botón de escala «800 ka — Pl. tardío» describe mal el intervalo. Los 800 ka recientes abarcan el Pleistoceno medio y el superior, y el tardío empieza hacia 129 ka. No se cambia el rótulo sin su visto bueno.
