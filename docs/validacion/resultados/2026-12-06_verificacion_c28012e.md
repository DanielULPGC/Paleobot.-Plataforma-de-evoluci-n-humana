> Informe del **Datador** (agente verificador independiente) según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit c28012e y las fuentes declaradas. El informe se reproduce sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · commit c28012e (segunda pasada)

## Alcance y método

- **Archivos revisados:** el diff de contenido de c28012e en `002-script.js`, `040-script.js`, `ficha.js`, `taxones.json`, `datos.js` y `recorrido/ficha.html`.
- **Conservación de cifras:** las seis líneas de `002-script.js` con cifras, comparadas por programa con su versión anterior tras volver la coma a punto, son idénticas.
- **Navegador:**
  - las 50 fichas y las vistas `timeline`, `map`, `phylo` y `tree`, con el `ficha.js` nuevo y con el anterior servido por intercepción, comparadas palabra por palabra;
  - el recorrido, con 8 fichas y el índice;
  - el glosario, en el DOM.
- **Expresión regular:** 21 casos límite, probados en Node.
- **Fuentes consultadas:**
  - CINZ, apéndice B, recomendación 6;
  - Dirks et al. (2017) en eLife;
  - Haile-Selassie, Suwa y White (2004): ficha en ASU Pure y nota de prensa de UC Berkeley;
  - Haile-Selassie et al. (2015): ficha en Penn State Pure.
- **No se pudieron consultar:** PubMed, el DLE y la OLE.

## Veredicto por cambio

| Cambio | Veredicto | Evidencia y fuente |
|---|---|---|
| *A. kadabba*: «entre 5,8 y 5,5 Ma» | CONFIRMADO CON OBSERVACIONES | El valor se conserva. Haile-Selassie, Suwa y White (2004), *Science, 303*(5663), 1503-1505, https://doi.org/10.1126/science.1092978. Según UC Berkeley, los dientes de 2004 tienen 5,54-5,77 Ma y el material de 2001, 5,2-5,8 Ma. **Observación previa al commit:** el texto atribuye 5,8-5,5 Ma a «fragmentos dentales y poscraneales», y el recorrido da 5,8-5,2 Ma. |
| *Au. deyiremeda*: «entre 3,3 y 3,5 Ma» | CONFIRMADO | Haile-Selassie et al. (2015), *Nature, 521*(7553), 483-488, https://doi.org/10.1038/nature14448. Detalle menor: las cifras van en orden ascendente. |
| *ergaster*, *erectus*, *heidelbergensis* (separador) | CONFIRMADO | Solo cambia el separador. Los valores no se han verificado porque no son objeto del cambio. |
| Expresión regular con «y» y «a» (`ficha.js`) | CONFIRMADO CON OBSERVACIONES | El texto de las 50 fichas y de las 4 vistas es igual con la versión nueva y con la anterior, porque los datos de origen ya llevan coma. Ningún DOI cambia. **Riesgo latente:** «de 1.550 a 2 Ma» pasaría a «1,550», y «1.9y2 Ma» también se convertiría, porque no se exige límite de palabra. |
| Paginación con cursiva solo en el nombre científico | CONFIRMADO | CINZ, apéndice B, rec. 6 (https://code.iczn.org/appendices/appendix-b-general-recommendations/). |
| Rangos de un solo valor | **ERRÓNEO (incompleto)** | *Graecopithecus* sigue mostrando «7,2 Ma a 7,2 Ma», porque `rango()` compara los valores en bruto (7,24 y 7,18) y no el texto formateado. |
| Glosario: «Ma / ka» y regla de cursiva | CONFIRMADO CON OBSERVACIONES | Hay tres matices. La precisión sobre subgénero y subespecie viene del articulado del CINZ, no de la rec. 6. «Se reserva» es más tajante que el «usually» de la recomendación. Y `006-script.js` conserva «Ka» en textos visibles. |
| *H. naledi*: «335-236 ka» y «segunda mitad del Pleistoceno medio» | CONFIRMADO CON OBSERVACIONES | Dirks et al. (2017), *eLife, 6*, e24231, https://doi.org/10.7554/eLife.24231. La minúscula de «medio» se adelanta a una norma pendiente de la titular. El atlas usa semirraya (335–236) y el recorrido, guion. |
| «réplica museística» | CONFIRMADO | — |

## Riesgos o regresiones

1. No hay regresiones en el contenido actual.
2. Queda un riesgo latente en la expresión regular, ya casi redundante.
3. El rango duplicado de *Graecopithecus* sigue sin resolverse.
4. Hay dos incoherencias anteriores al commit: el intervalo de *kadabba* y «Ka» frente a «ka».

## Recomendaciones

1. Que `rango()` compare el texto formateado y, si coincide, muestre dos decimales.
2. Exigir límite de palabra en «y» y «a», o retirar la ampliación.
3. *kadabba*: atribuir 5,8-5,5 Ma a los dientes de 2004, o dar 5,8-5,2 Ma para el conjunto, como el recorrido.

## Límites

- El Datador es otro modelo de IA y trabajó con resúmenes y fichas bibliográficas.
- Solo se probó el nivel «doctorado», con un único tamaño de pantalla.
- Esta verificación no sustituye la revisión experta (D5) ni el piloto.

---

## Respuesta del Excavador (06-12-2026)

1. **`rango()`.** Ahora compara el texto ya formateado. Si dos extremos distintos se redondean igual, los muestra con dos decimales: *Graecopithecus* aparece como «7,24 Ma a 7,18 Ma». Si el valor es el mismo, lo muestra una sola vez. Resultado: 0 duplicados en el índice.
2. **Expresión regular.** Se retira la ampliación a «y» y «a», porque los datos de origen ya llevan coma. Desaparece así el riesgo latente. Se ha comprobado de nuevo en las 50 fichas: no hay millares alterados ni mezclas de punto y coma.
3. ***kadabba*.** Pasa a «datados entre 5,8 y 5,2 Ma», el intervalo del conjunto, como en el recorrido. Se aplica en el atlas y, al generar la página, en la consulta ligera.
4. **«ka».** Se escribe en minúscula en los 25 textos de `006-script.js`. Los identificadores no cambian.
5. **Pendiente de decisión de la titular:** la mayúscula de «Pleistoceno medio» y la semirraya en los intervalos.
