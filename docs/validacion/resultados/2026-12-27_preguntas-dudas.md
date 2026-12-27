# Preguntas y dudas abiertas · 27-12-2026

**Qué es.** Página `atlas/recorrido/preguntas.html` con 17 preguntas frecuentes y nueve hipótesis pendientes de verificación. Cada entrada lleva su grado de acuerdo (amplio, parcial o abierto) y sus fuentes con DOI. Cada hipótesis separa qué se propone, qué hay a favor, qué hay en contra y qué ayudaría a decidir.

**Aviso de vigencia.** La página indica hasta qué fecha recoge lo publicado y marca lo que puede cambiar pronto. Si pasan doce meses desde la revisión, el aviso se refuerza solo. No comprueba la bibliografía: al revisar la página hay que cambiar la fecha a mano.

**Accesos.** Portada, índice del recorrido, bloque de Métodos, debates del atlas y sesión 2 del curso.

**Límites**

- Los grados de acuerdo son una valoración de este recurso, no una encuesta entre especialistas.
- Buena parte de las fuentes se ha consultado por su resumen, no por el texto completo.
- Las preguntas se han elegido por criterio didáctico; no proceden de una consulta al alumnado y no se han probado en el aula.

**Pruebas.** `tests/test_preguntas.py`. Revisada en el navegador a 1280 y 390 píxeles, sin errores ni desbordamiento.

## Verificación independiente (Datador)

Veredicto: apto con correcciones, todas aplicadas antes de publicar. Confirmó 31 de los 32 DOI de la primera redacción; del restante (10.48738/2025.iss1.1099) coinciden autoría y tema, pero la página de la revista no muestra el DOI. De Gregory, Cazenave, Hlubik y el debate de Lomekwi solo comprobó los títulos.

Cambios: historia de la atribución de Laetoli A; cautela sobre Lomekwi 3; fecha del *Australopithecus* de Ledi-Geraru; separación de las propuestas sobre *Graecopithecus* y *Anadoluvius*, con la respuesta de Fuss et al. (2018); datación directa de restos; fuente para los modelos con mezcla (Durvasula y Sankararaman, 2020, 10.1126/sciadv.aax5097), y fuente para los 7 millones de años (Brunet et al., 2002). Se retira la frase sobre las aves, que no tenía fuente.
