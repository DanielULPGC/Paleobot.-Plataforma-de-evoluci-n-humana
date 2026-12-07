> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit 07932e6 y la fuente declarada. El informe se reproduce sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · corrección de defectos (vista climática y rangos)

## Alcance y método

- **Qué se revisó:** el diff de 07932e6 en `006-script.js`, `atlas/index.html`, `recorrido/ficha.html` y `paleta.css`.
- **Fuente:** se comprobó en la ficha institucional de la Universidad Estatal de Pensilvania. También se buscaron cronologías alternativas de la transición del Pleistoceno medio (MPT, por sus siglas en inglés) y la edad actual de la inversión Brunhes-Matuyama.
- **Navegador (Playwright y Chromium):**
  - las cinco escalas de la vista climática: tooltips, solapamientos, «δ», consola;
  - siete fichas y el índice del recorrido, cotejados con `datos.js`;
  - búsqueda de texto mal codificado en `atlas/`, `dea/` y `ligera/`.
- **Límites del método:** se leyó solo el resumen de Clark et al. (2006) y se probó solo en Chromium a 1440 px.

## Veredicto por cambio

| N.º | Cambio | Veredicto | Evidencia |
|---|---|---|---|
| C1 | «MPT inicio»: de 900 a 1250 ka | CONFIRMADO CON OBSERVACIONES | Clark, P. U. et al. (2006). *Quaternary Science Reviews, 25*(23-24), 3150-3184. https://doi.org/10.1016/j.quascirev.2006.07.008: «This middle Pleistocene transition (MPT) began 1250 ka and was complete by 700 ka» ([pure.psu.edu](https://pure.psu.edu/en/publications/the-middle-pleistocene-transition-characteristics-mechanisms-and-/)). 900 ka corresponde al «evento de 900 ka», un episodio dentro de la MPT. El tooltip dice «1,25 Ma BP». Observación: los límites varían según el autor, y otra vista seguía dando 1,2 Ma (R3). |
| C2 | «MPT final»: de 257 a 700 ka | CONFIRMADO | El valor anterior se contradecía con su propia nota («~900 ka»). |
| C3 | Orden de `CLIMA_EVENTS` | CONFIRMADO | Ningún otro evento cambia. |
| C4 | Tooltip de eventos con coma decimal | CONFIRMADO | Ejemplos: «11,7 ka BP», «1,25 Ma BP», «2,58 Ma BP», «7 Ma BP», «23 Ma BP». |
| C5 | «Brunhes-Matuyama» con guion | CONFIRMADO CON OBSERVACIONES | Es el uso de la RAE. Observación anterior al cambio: la Comisión Internacional de Estratigrafía da hoy 772,9 ka para la inversión, en el GSSP del Chibaniense ([stratigraphy.org](https://stratigraphy.org/gssps/chibanian)); el recurso usa 780 ka. |
| C6 | «ΔT» bien codificado | CONFIRMADO | Ya no queda texto mal codificado visible en la página. |
| C7 | «δ¹⁸O» protegido de las mayúsculas automáticas | CONFIRMADO | En pantalla se lee «CENOGRID δ¹⁸O · 2020». |
| C8 | Nueva función `fmt` en `ficha.html` | CONFIRMADO | Las 52 tarjetas coinciden con `datos.js`: ningún rango sin unidad, duplicado o con precisión inventada. |
| C9 | Lengua de las notas nuevas | CONFIRMADO CON OBSERVACIONES | Coma decimal correcta y «Pleistoceno medio» coherente con la PR n.º 58. La sigla inglesa «MPT» no se explica en el rótulo. |
| C10 | Consola | CONFIRMADO | Sin errores ni avisos. |

**Consenso.** El comienzo hacia 1,25 Ma tiene amplio acuerdo. El final varía entre unos 700 y 600 ka según el autor y el indicador; Elderfield et al. (2012), en *Science*, dan 1,25 Ma-600 ka según la nota de prensa, sin DOI verificado. Didácticamente conviene decir que los límites son convencionales y mencionar el evento de unos 900 ka.

## Riesgos o regresiones

- **R1.** No hay regresiones. En la escala de 23 Ma, los círculos de 700 y 780 ka se tocan, igual que antes con los de 780 y 900 ka.
- **R2.** Queda texto mal codificado en comentarios no visibles: «Î´18Oatm» en `006-script.js` y «Î´¹³C» en `index.html`. Ese comentario dice además «MPT 0.9-1.2 Ma».
- **R3.** La banda de contexto de `002-script.js` sitúa la MPT en 1,2-0,7 Ma.
- **R4.** `cronologia.html`, `parentesco.html` y `territorio.html` conservan el `fmt` antiguo, así que *A. sediba* aparece como «2,0 a 1,9» y *Graecopithecus* como «7,2 a 7,2».
- **R5.** La versión de carga de `006-script.js` no cambia, por lo que algunos navegadores pueden seguir mostrando la versión guardada en caché.
- **R6.** Anterior al cambio: los rótulos Heinrich H1-H6 se pisan en la escala `late`.

## Recomendaciones

1. Corregir R2 y R5 antes de la fusión.
2. Armonizar R3 y R4.
3. Opcional: añadir en la nota que los límites varían y el evento de unos 900 ka, y desarrollar la sigla.

## Límites

- El verificador es otro modelo de IA: leyó resúmenes y notas de prensa.
- Solo se probó Chromium.
- No sustituye a la revisión experta (D5) ni al piloto.

---

## Respuesta del Excavador (07-12-2026)

1. **R2 y R5:** se corrigen los comentarios mal codificados y se cambia la versión de carga de `006-script.js` (moodle3) y de `002-script.js` (pbgh07).
2. **R3:** la banda de contexto pasa a 1,25-0,7 Ma, con la cita de Clark et al. (2006).
3. **R4:** `cronologia.html`, `parentesco.html` y `territorio.html` usan ya el mismo formato que la ficha. Por ejemplo, *A. sediba* aparece como «2 Ma a 1,95 Ma» y *Graecopithecus* como «7,24 Ma a 7,18 Ma». No queda ningún rango sin unidad ni duplicado.
4. **Recomendación 3:** las notas de la MPT desarrollan la sigla («por sus siglas en inglés»), indican que los límites son convencionales y que varían según el autor y el indicador, y mencionan el evento de unos 900 ka. No se cita Elderfield et al. (2012) porque no se ha verificado su DOI.
5. **Pendiente, para otra PR:** C5 (780 frente a 772,9 ka en Brunhes-Matuyama) y R6 (solapamiento de los rótulos Heinrich).
