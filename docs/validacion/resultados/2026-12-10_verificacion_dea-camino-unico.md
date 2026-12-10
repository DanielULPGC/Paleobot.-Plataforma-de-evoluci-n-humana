# Verificación independiente · DEA, camino único con el recorrido y respuesta a la segunda verificación (tercera pasada)

- **Verificador:** Datador (agente independiente; ve solo el diff y las fuentes).
- **Objeto:** commits `eac1012` y `b22cc31` de la rama `mejora/guia-estudio-recorrido`.
- **Fecha:** 10-12-2026.
- **Fuentes externas:** Granger et al. (2022), resumen; EBSCO Research Starters (Taung y Piltdown); UCL News (junio de 2026) y *The Conversation* (Lucy); Google Arts & Culture (niño de Turkana).

## Resultado

23 elementos: 11 confirmados, 10 confirmados con observaciones, 1 erróneo y 1 no comprobable. Las seis preguntas abiertas del DEA son exactas (siete especies hacia 1,9 Ma; *H. naledi*, 335 000-236 000 años; custodia de Lucy y del niño de Turkana; historia de Taung y Piltdown). Los enlaces a la guía, el umbral de 30 caracteres, el guardado y la descarga de notas funcionan. 106 pruebas y 91 comprobaciones, correctas; sin errores de página ni desbordamiento.

## Observaciones

1. **Erróneo (1d).** En el Repaso, 11 de los 12 distractores llevaban atenuador y ninguna clave: la opción sin atenuador delataba la respuesta. Las claves de «debatida» y «aparece antes» eran las más largas. Dos preguntas de interpretación estaban etiquetadas con el objetivo 2.
2. Sesión 1: «los primeros *Homo*, anteriores a 2 millones de años» reintroducía la ambigüedad con *H. georgicus*.
3. La sesión 3 enlazaba con Parentesco y la 6 con Línea del tiempo, que no tratan sus temas.
4. La rúbrica mostraba «Objetivo N» sin el nombre.
5. Mapa: el centro de Turkana abría Nakali, y el de Nakali abría Tugen.
6. *H. erectus* (~2,0 frente a 1,9 Ma) pasaba la prueba solo por el margen doble de «~»; la prueba de diferencias conocidas fallaba con `KeyError` si faltaba un alias.
7. La ayuda de la pregunta abierta no decía el umbral.
8. Dato perecedero: Lucy estuvo en préstamo en Abu Dabi desde noviembre de 2025, con regreso anunciado para julio de 2026.

## Respuesta del Excavador

1. Opciones del Repaso sin ningún atenuador, en claves y distractores, y con longitudes semejantes; las cuatro preguntas de interpretación llevan el objetivo 3, de modo que el reparto (cuatro de recuerdo y cuatro de interpretación) coincide con la entradilla. Prueba nueva (`PistasDelRepasoDEA`) que falla si vuelve un atenuador o si la clave es claramente más larga.
2. «Los *Homo* anteriores a 2 millones de años», sin comas.
3. Sesión 1 → Territorio; sesión 3 → Línea del tiempo; sesión 6, sin enlace a una guía.
4. Rúbrica con el nombre completo de cada objetivo.
5. Los marcadores que se solapan se apartan lo justo, con una línea discontinua hasta su punto real; la nota de posiciones lo explica. A 1366 px, los 24 marcadores reciben el clic en su centro.
6. *H. erectus* declarado como diferencia conocida; la prueba comprueba antes que cada diferencia tenga entrada en las dos fuentes.
7. La ayuda indica «una o dos frases (al menos 30 caracteres)».
8. La respuesta modelo dice que el Museo Nacional de Etiopía custodia a Lucy, lo que sigue siendo cierto durante un préstamo; no se añade la ubicación temporal.

Estas correcciones no han pasado todavía por una cuarta verificación independiente.
