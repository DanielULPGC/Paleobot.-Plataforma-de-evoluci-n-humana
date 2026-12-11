# Línea del tiempo con el tipo de datación y una sola respuesta por entrada

- **Fecha:** 11-12-2026.
- **Decisión de la titular:**
  - La línea del tiempo debe decir si cada fecha procede del propio fósil o de los sedimentos asociados, para que el alumnado lea las fechas con criterio.
  - Ninguna entrada puede dar dos respuestas según la puerta de entrada.
  - Se corrigen las contradicciones con referencias científicas.
  - «Si no tenemos verificación, lo eliminamos.»
- **Base:** informe de investigación bibliográfica del 11-12-2026. Antes de usar cada cifra y cada DOI del informe se comprobaron en una página externa (resumen, repositorio o editorial). Lo que no se pudo comprobar se ha retirado.

## Línea del tiempo (`atlas/recorrido/cronologia.html`)

- Cada barra lleva una franja inferior según lo que se fechó:
  - **lisa:** el propio fósil (directa);
  - **rayada:** sedimentos, tobas, coladas o fauna asociados (indirecta);
  - **punteada:** fechas de los dos tipos (mixta).
- Otras marcas:
  - **◂:** edad mínima;
  - **borde discontinuo:** hay otra edad publicada;
  - **barra hueca:** sin datación revisada (subespecies de *H. erectus*).
- La información sale de la cronología revisada común (`assets/cronologia-tipada.js`, campos `rel` y `clase`).
- Además:
  - leyenda visible;
  - nota «Cómo leer una fecha con criterio»;
  - columna «Qué se fechó» en la tabla;
  - bloque de la cronología revisada en el panel de cada barra.

## Las diez entradas que figuraban como «cronología no determinada»

| Entrada | Antes (recorrido) | Ahora | Qué se fechó | Fuentes verificadas |
|---|---|---|---|---|
| *H. sapiens* | 300 ka-presente | 315 ka-presente | Mixta: TL de sílex quemados asociados (315 ± 34 ka) y US-ESR de un diente de Irhoud 3 (286 ± 32 ka); Omo I, edad mínima | Richter et al. (2017); Vidal et al. (2022) |
| Neandertales | 430-40 ka | 430-40 ka | Mixta: sedimentos y espeleotemas de la Sima de los Huesos; radiocarbono directo de huesos de Spy, Engis y Fonds-de-Forêt (44,2-40,6 ka cal BP) | Arsuaga et al. (2014), https://doi.org/10.1126/science.1253958; Devièse et al. (2021), https://doi.org/10.1073/pnas.2022466118 |
| *H. habilis* | 2,3-1,4 Ma | 2,3-1,44 Ma | Indirecta (tobas y estratigrafía) | Spoor et al. (2015); Spoor et al. (2007), https://doi.org/10.1038/nature05986 |
| *A. africanus* | 3,6-2,0 Ma | 3,4-2,0 Ma, parte antigua discutida | Indirecta: Taung 2,96-3,03 Ma (U-Pb de una colada y paleomagnetismo); Sterkfontein M4, ~3,4 Ma (cosmogénica) o ~2,6-2,0 Ma (biocronología) | Macho et al. (2026), https://doi.org/10.1038/s44513-026-00008-2; Granger et al. (2022, 2023); Frost et al. (2022) |
| *A. prometheus* (StW 573) | 3,7-3,3 Ma | 3,83-3,51 Ma (3,67 ± 0,16 Ma), con otra edad publicada (≤ 2,8 Ma) | Indirecta | Granger et al. (2015); Kramers y Dirks (2017); Martin et al. (2025) |
| *H. georgicus* (Dmanisi) | 1,85-1,77 Ma | 1,78-1,76 Ma (fósiles); las herramientas, 1,85-1,78 Ma, se mencionan aparte | Indirecta | Ferring et al. (2011) |
| *H. helmei* (Florisbad) | 260 ka | 294-224 ka (259 ± 35 ka) | Indirecta para el cráneo: la fecha es directa sobre un molar cuya asociación con el cráneo se discute | Grün et al. (1996); Berger y Hawks (2023) |
| Denisovanos | 200-32 ka | 200-32 ka | Mixta | Douka et al. (2019); Xia et al. (2024) |
| *Proconsul* | 23-14 Ma | 22,5-19 Ma, en sentido estricto (Tinderet y Uganda); Rusinga y Mfangano pasan a *Ekembo* | Indirecta (K-Ar y fauna) | McNulty et al. (2015), https://doi.org/10.1016/j.jhevol.2015.03.009 |
| *Graecopithecus* | 7,24-7,18 Ma | 7,24-7,17 Ma (Azmaka ~7,24; Pyrgos ~7,175), «hominino posible» | Indirecta | Böhme et al. (2017); Fuss et al. (2017) |

## Otras contradicciones corregidas

| Entrada | Antes | Ahora | Motivo |
|---|---|---|---|
| *Dryopithecus* | 12-9 Ma | 12,5-11,1 Ma | El intervalo anterior no tenía fuente verificada. La localidad tipo de *D. fontani* (Saint-Gaudens) se correlaciona con MN7+8 (Casanovas-Vilar et al., 2011) |
| *H. gautengensis* | 2,0-0,8 Ma | 1,78-1,49 Ma | El intervalo anterior no tenía fuente verificada; ahora es la edad del relleno que contiene el holotipo StW 53 (Herries y Shaw, 2011) |
| *H. juluensis* | 220-100 ka | 199-138 ka | El intervalo anterior no tenía fuente verificada; ahora es la edad de los homininos de Xujiayao, su localidad tipo (Shao et al., 2026) |
| *H. antecessor* | 1,2-0,8 Ma | 950-770 ka | La propia nota decía que los restos de ~1,2 Ma (Sima del Elefante) no se atribuyen a *H. antecessor*; ahora la barra es la edad de TD6 (Duval et al., 2018) |

## Lo que se ha retirado por falta de verificación

- La edad OSL de unos 200-150 ka para Florisbad: el artículo de 2026 que la publica no se ha podido localizar.
- El extremo reciente de *Proconsul* s. s. (~14,5 Ma, *P. gitongai*): el DOI y las cifras no se han podido comprobar.
- Las edades K-Ar de Koru, Songhor y Napak.
- La edad de 21,4 Ma de Tonde Bridge, que procede de resúmenes de congreso.
- Las fechas de Krapina.
- El DOI de Kimbel et al. (1996): el extremo de 2,3 Ma de *H. habilis* se apoya en Spoor et al. (2015).

## Comprobaciones

- Prueba nueva `UnaSolaRespuestaPorEntrada`: ningún registro de la cronología revisada queda como «no determinado», y las trece barras revisadas coinciden con el dato revisado.
- `verificar_repo` 91/91, `construir --check` y generador `--check`.
- Revisión en el navegador a 1366 y 390 px: 50 barras con el tipo de datación y 2 sin datación revisada, sin desbordamiento horizontal y sin errores de página.

## Verificación independiente (Datador, 11-12-2026)

El Datador revisó el diff del commit 4d98934 y comprobó en fuentes externas la mayoría de las cifras y citas nuevas. Pidió dos correcciones, que se han aplicado:

1. **Proconsul.** La edad mínima de 20 Ma no se sostenía: la propia fuente, McNulty et al. (2015), da quizá 22,5 Ma para Meswa Bridge y unos 20-19 Ma para Koru y Legetet. Ahora la barra va de 22,5 a 19 Ma. La ficha del atlas pasa a «Kenia / Uganda», con el holotipo de Koru, y explica que Rusinga y Mfangano corresponden a *Ekembo*.
2. **Harrison y Andrews (2009).** El título estaba mal y el DOI no se pudo comprobar. Se retira la cita.

También se han aplicado sus observaciones:

- **Florisbad.** La fecha se marca como indirecta para el cráneo: la medida es directa sobre un molar, pero su asociación con el cráneo es discutida.
- **Dmanisi.**
  - El método queda como 40Ar/39Ar del basalto de Masavera, paleomagnetismo y fauna (antes decía «tobas»).
  - La descripción del atlas ya no dice que los fósiles estén datados en ~1,85 Ma.
- **Taung.** La colada pasa a describirse como «correlacionada con el depósito», no como una capa que lo cubre.
- ***Graecopithecus*.** Pyrgos se da como ~7,175 Ma, un valor único y no un intervalo.
- ***H. sapiens*.** La vista de detalle del atlas empieza también en 0,315 Ma.
- **Leyenda de la línea del tiempo.** Añade el paleomagnetismo entre las fechas indirectas.
- **Nota «Cómo leer una fecha con criterio».** Ahora dice que la ESR sí alcanza el Pleistoceno inferior, aunque solo con dientes.
- **Grafía.** Se unifica como «A.L. 666-1».

Queda pendiente:

- La imagen de la ficha de *Proconsul* en el atlas es de *P. heseloni*, hoy *Ekembo*. Hay que sustituirla.
- La función `renderPhyloTimelineLegacy`, que el código no llama, conserva los rangos antiguos.
