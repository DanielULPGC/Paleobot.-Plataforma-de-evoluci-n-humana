# Verificación independiente · guía de estudio del recorrido (primera pasada)

- **Verificador:** Datador (agente independiente; ve solo el diff y las fuentes).
- **Objeto:** commit `ec2b36b` de la rama `mejora/guia-estudio-recorrido` (`atlas/recorrido/guia.js`, estilos e inserción en siete páginas).
- **Fecha:** 09-12-2026.
- **Fuentes externas:** Dirks et al. (2017), *eLife*, 6, e24231 (datación directa US-ESR de dientes de *H. naledi*); Chen et al. (2020), *Cell* (ascendencia neandertal aparente en africanos; solo título y enlace).

## Resultado

31 elementos: 18 confirmados, 13 confirmados con observaciones, ninguno erróneo. Sin regresiones bloqueantes. Comprobaciones cuantitativas con código sobre `datos.js`: exactas (7 entradas hacia 1,9 Ma; 33 de 52 en África; *H. georgicus* como *Homo* más antiguo fuera de África; todos los *Australopithecus*, *Kenyanthropus*, *Paranthropus* y *Homo* anteriores a 2 Ma, africanos). Funcionamiento: sin errores de página ni desbordamiento en 16 cargas; `fieldset`/`legend`, etiquetas y regiones vivas correctas.

## Observaciones

- **R1.** «La datación fecha la roca, no el hueso» se presentaba como regla general; solo vale para K-Ar y ⁴⁰Ar/³⁹Ar.
- **R2.** Pregunta 2 de Territorio: el enunciado (33 de 52) no conducía a la clave.
- **R3.** Tarea 1 de Clima: solo la segunda idea menciona registros.
- **R4.** Pistas de longitud y de matiz: la clave era la opción más larga o la única matizada en cuatro preguntas.
- **R5.** Accesibilidad: `h2` antes del `h1` en el índice de fichas; foco al mostrar la respuesta modelo; lectura guiada dentro de una región viva.
- **R6.** La impresión mostraba todas las respuestas modelo.
- Menores: «No.» duplicado; «ancestrales» frente a «primitivos» del corpus; «unos 0,8 Ma» (0,85); Penghu 1 hacia 60 ka; «no podía demostrar».

## Respuesta del Excavador

- R1: acotado a potasio-argón y argón-argón en la respuesta modelo de Aula, la pregunta y la respuesta modelo de Métodos y en `datos.js` (campo `limita`, con procedencia y huella de contenido protegido actualizadas).
- R2: enunciado nuevo («Fíjese en qué entradas se sitúan en África y en cuáles fuera…») y opciones de longitud semejante.
- R3: la tarea pide los registros de la segunda idea.
- R4: claves más tajantes y distractores matizados en cronología 2, parentesco 2, ficha 2 y territorio 2; Métodos 1 con la clave «no es más antiguo que unos 1,8 Ma: es una edad máxima» y un distractor plausible.
- R5: guía del índice de fichas después del `h1`; foco en la respuesta modelo; lectura guiada fuera de `main#contenido`.
- R6: la impresión oculta respuestas modelo, retroalimentación y botones.
- Menores: todos aplicados, incluida la ascendencia neandertal menor en poblaciones africanas por migraciones de retorno.
- Dato de Sangiran (1,3-1,5 Ma) citado de memoria por el Datador: no se incorpora sin fuente; queda para la revisión experta.
