# Verificación independiente · Correcciones de la auditoría de las 50 fichas (23-12-2026)

**Verificador:** Datador (agente aparte), sobre el commit `dc2c662`.
**Nota de método:** el encargo le remitió al informe de auditoría, que según el protocolo no debía recibir. Lo leyó y declara no haberlo usado como prueba. Se anota como desviación.

## Resultado

Un hallazgo bloqueante, siete para corregir y ocho menores. Confirmó el resto de las afirmaciones nuevas y todos los DOI añadidos, salvo uno.

| N.º | Hallazgo | Respuesta del Excavador |
|---|---|---|
| 1 | DOI inexistente de Richmond et al. (2020) | Corregido: 10.1016/j.jhevol.2019.102727 (comprobado en Europe PMC) |
| 2 | *P. boisei*, ligera: cita a Mongle et al. (2025) sin referencia | Añadida; se han cotejado las demás referencias con el catálogo original |
| 3 | Ceprano: el listado de fósiles seguía en ~900 000 años | Corregido a ~430 000-385 000 |
| 4 | *H. ergaster*: quedaba el «cuerpo moderno» | Corregido en la ficha, en *H. erectus*, en el recorrido y en `taxones.json` |
| 5 | Mapa de introgresión: 40-65 ka citando a Iasi et al. (2024) | Corregido a 43,5-50,5 ka |
| 6 | *Au. deyiremeda*: dieta C3/C4 | Corregido a C3 en el Atlas |
| 7 | Schöningen: con ~200 ka se atribuyen a neandertales | Añadido |
| 8 | *H. luzonensis*: 67 ka es una edad mínima | Matizado en la ficha y en el recorrido; no cambian las edades de cabecera ni los intervalos |
| 9 | Puntuación en la ficha neandertal | Corregida |
| 10 | Fuego: distinto grado de certeza en la misma ficha | Unificado |
| 11 | Zhoukoudian: ~600 000 años en el listado de fósiles | Sin cambiar: la pieza no indica de qué nivel procede |
| 12 | KNM-ER 47000 se atribuye con reservas | Añadido |
| 13 | Ceprano: falta Nomade et al. (2011) | Añadida la referencia y los 353 ka en el debate |
| 14 | Orrorin: dos DOI para un artículo | Se mantiene: el inexistente se conserva con aviso por decisión anterior (PB-GH-09) |
| 15 | Penghu: fecha de adquisición | Corregida |
| 16 | *H. antecessor*: distinto grado de certeza sobre el canibalismo | Unificado |

KNM-ER 992: el Datador no pudo confirmar el autor; se atribuye al equipo de R. Leakey.

## Segunda pasada (sobre `4906df2`)

Sin hallazgos bloqueantes. Cinco menores, todos corregidos: dos frases mal construidas (Schöningen y canibalismo), la coma decimal en el mapa de introgresión, la fuente de los ~134 ka en la nota del recorrido y la edad alternativa de Ceprano en el listado de fósiles.

## No comprobado por el Datador

- Nomade et al. (2011): solo cotejado con la cronología tipada del recurso.
- El texto de Clarke (2000), del que solo se consultó el título.
- El texto completo de Clark et al. (2003) sobre Herto.
- Las raíces del resto de premolares de Callao. La diagnosis publicada indica «dos o tres raíces» en los superiores (Détroit et al., 2019), consultada por el Excavador.
