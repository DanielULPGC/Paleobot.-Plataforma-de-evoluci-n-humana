# Verificación independiente de las PR de contenido

**Decisión de la titular (06-12-2026).** Cada PR que cambie **contenido científico o didáctico** lleva la revisión de un agente aparte, el **Datador**. El agente revisa el cambio **sin ver el razonamiento de quien lo hizo**: solo el resultado (el diff) y las fuentes declaradas. Su informe acompaña a la PR.

## Los agentes y sus nombres

Cada función tiene un nombre fijo, para recordarlos y citarlos en las PR y en los informes (decisión de la titular, 06-12-2026).

| Nombre | Función | Qué ve | Qué entrega |
|---|---|---|---|
| **Estratígrafo** | Audita el recurso capa a capa: científica, didáctica, visual y técnica. | Todo el recurso y los informes anteriores. | Informe de auditoría con hallazgos numerados y su nivel (L1, L2, L3). |
| **Excavador** | Hace los cambios: rama, corrección, procedencia, comprobaciones y PR. | Los hallazgos aprobados y las instrucciones de la titular. | La PR con motivo, evidencia, impacto y retorno. |
| **Datador** | Verificación independiente: data y contrasta cada cambio con sus fuentes. | **Solo** el diff y las fuentes declaradas. No ve el razonamiento del Excavador ni el informe del Estratígrafo. | Informe de verificación adjunto a la PR. |
| **Prospector** | Observatorio de novedades: busca estudios revisados por pares que afecten al recurso. | La literatura publicada y los datos del recurso. | Informe de novedades con propuestas numeradas para la revisión experta. |

El Estratígrafo, el Excavador y el Prospector son la sesión principal de trabajo. El Datador es siempre un agente aparte, lanzado para cada verificación. Ninguno fusiona: la fusión depende solo del sí explícito de la titular.

## Cuándo se aplica

**Sí:**
- Datos de taxones: fechas, localidades, clasificación y estado de debate.
- Textos de fichas y notas.
- Bibliografía y DOI.
- Glosario.
- Preguntas, consignas, actividades, rúbricas y objetivos.
- Cualquier texto que el alumnado lea como conocimiento.

**No:** cambios solo técnicos o visuales (rendimiento, estilos, navegación, metadatos, accesibilidad) que no alteran lo que se afirma. Si una PR mezcla ambos tipos, se verifica la parte de contenido.

## Qué recibe el Datador

- El diff de los archivos de contenido, sin `provenance/` ni `docs/historial/`.
- La lista de fuentes que el autor declara.
- Este protocolo.

**No recibe** el informe de auditoría, el texto de motivación de la PR ni la conversación con la titular. Puede buscar otras fuentes por su cuenta.

## Qué comprueba

1. **Exactitud.** Si la afirmación nueva es correcta según las fuentes y si la anterior era realmente errónea.
2. **Regresiones.** Si se han alterado datos sin querer o se han dañado identificadores, enlaces, DOI, nombres propios o código, con especial atención a las sustituciones automáticas.
3. **Lengua.** Norma RAE, nomenclatura zoológica y coherencia terminológica.
4. **Efecto didáctico.** Si el cambio puede confundir al alumnado.

Solo puede hacer comprobaciones de lectura: no modifica archivos, ni hace commits, ni comenta en GitHub.

## Informe

Se adjunta a la PR como comentario y se guarda en `docs/validacion/resultados/AAAA-MM-DD_verificacion_PR-N.md`. Estructura:

- **Alcance y método:** qué se miró y qué no pudo comprobarse.
- **Veredicto por cambio:** CONFIRMADO, CONFIRMADO CON OBSERVACIONES, DUDOSO o ERRÓNEO, con la evidencia y la fuente comprobada.
- **Riesgos o regresiones detectados.**
- **Recomendaciones.**
- **Límites.**

## Qué se hace con el veredicto

- Todos CONFIRMADO: se pregunta a la titular si se fusiona, como siempre.
- Alguno DUDOSO o ERRÓNEO: se corrige o se retira ese cambio antes de preguntar. Si es dudoso y queda abierto, se señala a la titular.
- Las observaciones que no bloquean se anotan en la PR.
- La fusión **sigue dependiendo solo del sí explícito de la titular**.

## Límites

- El verificador es otro modelo de IA, con los mismos límites de acceso a las fuentes: lee resúmenes, no siempre el texto completo de los artículos.
- **No sustituye** a la revisión experta (D5) ni al piloto con el alumnado.
- Reduce el riesgo de que el autor se corrija a sí mismo. No elimina los errores compartidos por los dos modelos.
