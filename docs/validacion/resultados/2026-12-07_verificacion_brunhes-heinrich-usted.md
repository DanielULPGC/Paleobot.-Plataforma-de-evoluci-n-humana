> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit c9d203f y las fuentes declaradas. Se reproduce resumido, sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · Brunhes-Matuyama, rótulos Heinrich y trato de usted

## Alcance y método

- **Qué se revisó:** el diff de c9d203f, que toca 10 archivos y 863 líneas.
- **Fuentes:**
  - la página del GSSP del Chibaniense de la Comisión Internacional de Estratigrafía (ICS) (https://stratigraphy.org/gssps/chibanian);
  - el PDF de ratificación que aloja la ICS (https://stratigraphy.org/gssps/files/chibanian.pdf), leído en su primera parte;
  - para la nota de TD6, Parés et al. (2013) en el repositorio de la UCM (https://docta.ucm.es/entities/publication/dce8dd40-915f-4b7a-8e55-a92caa089144/full).
- **Navegador (Playwright y Chromium):**
  - la vista climática en sus cinco escalas, a 1366 y 390 px;
  - superposición de rótulos (`getBBox`) y elemento visible en cada punto (`elementFromPoint`);
  - la información que aparece al pasar el cursor por cada franja.
- **Código:** `node --check` de los nueve archivos `.js`.
- **Lengua:** lectura de todas las líneas añadidas. Para localizar restos de tuteo se hizo un rastreo de unos 150 verbos, y cada caso se decidió por su contexto.

## Veredicto por cambio

| N.º | Cambio | Veredicto | Evidencia |
|---|---|---|---|
| 1a | Brunhes-Matuyama: de 780 a 772,9 ka | CONFIRMADO CON OBSERVACIONES | La ICS da al punto medio direccional de la inversión una «astronomical age of 772.9 ka». Suganuma et al. (2021), *Episodes, 44*(3), 317-347, https://doi.org/10.18814/epiiugs/2020/020080. Al pasar el cursor se lee «772,9 ka BP» en cuatro escalas. **Observación:** la nota puede hacer creer que esa es la edad del GSSP, que es 774,1 ka. |
| 1b | Nota de Gran Dolina TD6 | CONFIRMADO CON OBSERVACIONES | La cifra y su atribución son correctas. **Problema anterior al cambio:** según Parés et al. (2013), la inversión se registra en TD7 y TD6 queda por debajo; además, `age_ka: 780` y `age_label: '~850 ka [DEBATIDO]'` no concuerdan. No se pudo verificar el DOI 10.1016/j.jhevol.2022.103232. |
| 2 | Rótulos Heinrich | CONFIRMADO CON OBSERVACIONES | Un único rótulo «H1-H6» en la escala de 800 ka. Cada una de las siete franjas conserva su información propia al pasar el cursor, a 1366 y 390 px. Sin errores de consola. **Observaciones:** las franjas solo responden al ratón y miden 4 px; el rótulo cae en el borde derecho. |
| 3a | Formas de usted introducidas | CONFIRMADO CON OBSERVACIONES | Imperativos y pronombres enclíticos bien formados; las rúbricas no se han tocado. Hay dos casos dudosos menores. |
| 3b | Líneas modificadas que conservan formas de tú | **ERRÓNEO** (menor) | «extraíste» (`060-script.js:121`), «Distingue» (`002-script.js:9078`) y «taxón extinción» (`058-script.js:190`). |
| 3c | Cobertura de la conversión | **DUDOSO** (incompleta) | Quedan unos 90 restos de tuteo, muchos en los mismos componentes ya convertidos, de modo que algunas pantallas mezclan tú y usted (inventario en el informe original). |
| 3d | Integridad del código | CONFIRMADO | — |

## Recomendaciones

1. Corregir las tres líneas indicadas en 3b.
2. Completar la conversión en los componentes ya tocados, y corregir «No órdenes» y «explica como».
3. Decidir el tratamiento que reciben las indicaciones dirigidas al docente.
4. En la nota, distinguir el punto medio de la inversión (772,9 ka) del GSSP (774,1 ka).
5. Pasar a revisión experta la nota de TD6.
6. Dar a las franjas Heinrich acceso por teclado y táctil. No bloquea.

## Límites

- `doi.org` y Crossref estaban bloqueados, y de Suganuma et al. (2021) solo se leyó la primera parte.
- Las pruebas se hicieron solo con ratón en Chromium.
- El inventario de tuteo puede omitir formas poco frecuentes.
- La verificación no sustituye a la revisión experta (D5) ni al piloto.

---

## Respuesta del Excavador (07-12-2026)

1. **Hecho:** corregidas las tres erratas: «extrajo», «Distinga» y «taxón extinto».
2. **Hecho:** completado el trato de usted en las líneas del inventario, unas 120. Comprende:
   - los pasos de todas las vistas, el ticket de salida, las fichas por niveles, el perfil de dieta y la galería visual;
   - la rutina AERC, el constructor y la guía de inicio;
   - las lecturas de África, América y Europa, y la ruta visual;
   - la reflexión de cierre: «Recuerde», «solo para usted», «no convierta».

   Se han corregido además «No órdenes» → «No ordene» y «explica como» → «explique cómo». Durante la revisión palabra por palabra se revirtieron cuatro conversiones indebidas de la primera pasada: «como prueba», «se prueba», «se compara» y «ni explica». Un rastreo final no encuentra formas de tú en el ámbito revisado.
3. **Criterio:** las indicaciones al docente («Pida al alumnado…») van también de usted.
4. **Hecho:** la nota de Brunhes-Matuyama distingue el punto medio de la inversión (772,9 ka) del GSSP (774,1 ka, 1,1 m por debajo).
5. **Pendiente de revisión experta:** la nota de TD6 (la inversión se registra en TD7, `age_ka` y `age_label` no concuerdan, y el DOI de Demuro et al. no está verificado).
6. **Pendiente:** el acceso por teclado y táctil a las franjas Heinrich, en otra PR.
7. **Tercera persona:** se mantiene la descripción de la vista de cronología («Ordena los taxones…»), en coherencia con las demás descripciones.
