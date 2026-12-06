> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit dc2ea52 (correcciones de la PR n.º 56) y las fuentes declaradas. Se reproduce sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · commit dc2ea52 (correcciones de la PR n.º 56)

## Alcance y método

- **Qué se revisó:** el diff de seis archivos: `95-sistema/ficha.js`, `recorrido/ficha.html`, `datos.js`, `taxones.json`, `040-script.js` y `BIBLIOGRAFIA.md`.
- **Pruebas en el navegador, con Playwright y Chromium:**
  - Las 50 fichas del atlas, en nivel «doctorado», en tres condiciones: sin `ficha.js`, con el `ficha.js` de 2620b1c y con el de dc2ea52. Se compararon palabra por palabra.
  - Las vistas `timeline`, `map` y `phylo`, y otras 26 vistas.
  - Once fichas del recorrido y su índice de 52 tarjetas.
- **Pruebas aisladas:** 20 casos límite de la expresión regular, ejecutados en Node.
- **Fuentes no consultadas:** el DLE y el DPEJ rechazaron la conexión. Del CINZ se consultó solo la versión oficial en línea, en inglés.

## Veredicto por cambio

| Cambio | Veredicto | Evidencia y fuente |
|---|---|---|
| **C8**: coma decimal solo en cifras unidas a Ma, ka o grados, y exclusión de las listas de referencias (`ficha.js`). | CONFIRMADO CON OBSERVACIONES | Se recuperan todos los separadores de millares: «1.550 fragmentos», «3.280 m», «100.000», «5.000» y «67.000 años». También el título de la referencia de *georgicus*. Ningún DOI cambia y las conversiones legítimas se mantienen. **Regresión nueva:** los intervalos con «entre… y» quedan a medias («entre 5.8 y 5,5 Ma» en *kadabba*; «entre 3.3 y 3,5 Ma» en *deyiremeda*). Además, «~1.8 m» y «1.8 millones de años» vuelven al punto. Riesgos latentes: «1.500 ka», «±» y raya con espacios. El filtro `[lang]` no tiene efecto hoy. Hay contenedores de referencias sin excluir, pero no se ha observado ningún efecto. |
| **C3**: unidad «Ma» en los rangos (`recorrido/ficha.html`). | CONFIRMADO | «5,8 Ma a 5,2 Ma», «23,0 Ma a 14,0 Ma» y «335 ka a 236 ka»; las 52 tarjetas llevan unidad. |
| **C10**: cursiva solo en el nombre científico. | CONFIRMADO CON OBSERVACIONES | El título es correcto en todos los casos probados, según la recomendación 6 del apéndice B del CINZ (https://code.iczn.org/appendices/appendix-b-general-recommendations/). Pero la paginación «Anterior / Siguiente» sigue poniendo en cursiva el nombre entero, incluidos «Linaje denisovano», «(Omo I)» y «sp.». La función no contempla autor y año, ni «ssp.», «indet.» o «var.»; hoy no hay ningún caso así. |
| **C2**: *H. naledi*, «segunda mitad del Pleistoceno Medio». | CONFIRMADO | Dirks et al. (2017), *eLife, 6*, e24231, https://doi.org/10.7554/eLife.24231 (PMC5423772): 236-335 ka. La ICS v2024/12 (https://stratigraphy.org/ICSchart/ChronostratChart2024-12Spanish.pdf) sitúa el Chibaniense entre 0,774 y 0,129 Ma, con el punto medio hacia 0,45 Ma. El texto es idéntico en `datos.js` y en `taxones.json`. |
| **C7**: glosario «Hominino». | CONFIRMADO CON OBSERVACIONES | Según la recomendación 6 del apéndice B del CINZ, la cursiva no se usa para los taxones superiores. Precisiones: el grupo género y el grupo especie incluyen el subgénero y la subespecie; se trata de una recomendación, no de un artículo; y «hominino» es una palabra vernácula. |
| **C6**: «táxones» pasa a «taxones». | CONFIRMADO CON OBSERVACIONES | El cambio unifica la grafía. «Táxones» es el plural regular de la variante «taxon» y no era un error. No se pudo consultar el DLE. |

## Riesgos o regresiones

1. **Intervalos con punto y coma mezclados** en *kadabba* y *deyiremeda*.
2. **Decimales con punto** que no van unidos a la unidad («~1.8 m», «1.8 millones»). El problema está en los datos de origen, en `002-script.js`.
3. **Fragilidad de convertir al mostrar:** los casos «X.XXX ka», «±» y raya con espacios siguen sin cubrirse.
4. **Errores previos:**
   - «replica museística» sin tilde;
   - «Ma / Ka» en el glosario, cuando el símbolo es «ka»;
   - «Pleistoceno medio» frente a «Pleistoceno Medio»;
   - el orden «236-335 ka» en la nota de *naledi*;
   - rangos de un solo valor escritos como intervalo («7,2 Ma a 7,2 Ma»).

## Recomendaciones

1. Corregir en origen, con coma, los textos de *kadabba*, *deyiremeda*, *ergaster* y *erectus*, o bien ampliar la expresión regular para que acepte «y» y «a» entre las cifras.
2. Aplicar `cursivaCientifica()` también en la paginación.
3. Precisar en el glosario que la cursiva corresponde a los grupos género y especie, incluidos el subgénero y la subespecie.

## Límites

- El Datador es otro modelo de IA. Leyó Dirks et al. (2017) en PMC y la ICS a través de una copia procesada, y no pudo abrir el DLE.
- Probó solo el nivel «doctorado», a 1400 × 1000 px, sin interacción del usuario.
- Esta verificación no sustituye a la revisión experta (D5) ni al piloto.

---

## Respuesta del Excavador (06-12-2026)

Se aceptan las tres recomendaciones y los riesgos 1, 2 y 4:

1. **Coma en origen:**
   - *kadabba*: «entre 5,8 y 5,5 Ma»;
   - *deyiremeda*: «entre 3,3 y 3,5 Ma»;
   - *ergaster*: «~1,8 m» (dos veces);
   - *erectus*: «1,8 millones»;
   - *heidelbergensis*: «>1,8 m».

   Además, la expresión regular acepta «y» y «a» entre las dos cifras.
2. **Paginación:** aplica la misma cursiva que el título.
3. **Glosario:** se precisa la regla, con cita del CINZ (apéndice B, recomendación 6), y se escribe «Ma / ka».
4. **Errores previos:**
   - «réplica» con tilde;
   - orden «335-236 ka» en *naledi*;
   - los rangos de un solo valor se muestran una vez.
5. **Mayúscula de «Pleistoceno medio».** Se adopta la minúscula, que es la grafía de las demás notas del recorrido (`datos.js` y `taxones.json`). El atlas (`002-script.js`) mezcla las dos formas: 37 en minúscula y 10 en mayúscula. La norma queda **pendiente de decisión de la titular**.
6. **Pendiente:** el riesgo 3, por fragilidad del método, se acepta como límite conocido. Unificar los decimales en origen en todo el atlas es una tarea aparte.
