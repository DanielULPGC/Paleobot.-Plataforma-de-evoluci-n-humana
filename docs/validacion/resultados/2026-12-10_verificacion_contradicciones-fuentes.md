# Verificación independiente · contradicciones entre fuentes corregidas con documentación reciente

- **Verificador:** Datador (agente independiente; ve solo el diff y las fuentes).
- **Objeto:** commit `0417488` de la rama `fix/contradicciones-fuentes`.
- **Fecha:** 10-12-2026.
- **Límite de acceso:** doi.org y Crossref no eran accesibles desde el entorno; la correspondencia entre DOI y artículo se comprobó en páginas de editoriales, repositorios y catálogos. Se leyeron sobre todo resúmenes.

## Resultado

16 elementos: 12 confirmados (8 de ellos con observaciones), 1 erróneo y un residuo bloqueante en otro. Batería de 108 pruebas y 91 comprobaciones del repositorio, correctas; la consulta ligera reconstruida es idéntica a la del commit; «Muéstremelo» sigue resaltando 7 entradas a 1,9 Ma y 6 a 60 ka.

**Fuentes de 2024-2026 que sostienen las correcciones:** Hublin et al. (2026, *Nature*, 649, 902-908) para TD6; Martin et al. (2026, *Annals of Human Biology*, 53[1], 2725046) para *H. erectus*; Madupe et al. (2025, *SAJS*, 121[1/2]) para *A. africanus*; Fu et al. (2025, *Science* y *Cell*) para *H. longi*; Hanegraef et al. (2024, *CR Palevol*, 23[29], 453-464) para *Kenyanthropus*. **Solo fuentes anteriores:** *H. habilis* (Kimbel et al., 1997; Spoor et al., 2007), neandertales (Sima de los Huesos), *H. rhodesiensis* (Grün et al., 2020) y *H. e. soloensis* (Rizal et al., 2020).

## Observaciones

1. **Erróneo.** La nota de *H. habilis* llamaba «mandíbula» a AL 666-1, que es un maxilar (Kimbel et al., 1997).
2. **Bloqueante.** La descripción de *H. erectus* seguía diciendo «desde 1.9 Ma» en el atlas y en la consulta ligera.
3. La prueba de coherencia no detectaba que *H. erectus* volviera a «~1.9 Ma».
4. Cita `martin2026` incompleta (con un marcador de título no consultado) y `madupe2025sajs` sin volumen.
5. La nota de *A. africanus* atribuía 3,6 Ma al Miembro 4; esa edad es de la cueva Jacovec (Madupe: Miembro 4, 3,5-2,01 Ma).
6. *H. longi*: dos artículos de Fu et al. (2025) citados como uno solo.
7. Lengua: «rango» ambiguo en *soloensis*; «3,6 Ma a 2 Ma» en la ligera; «por sí solo, solo» en TD6.
8. Sin cambiar: Hanegraef et al. (2024) no figura en las referencias de la ficha de *Kenyanthropus*; los neandertales no tienen fuente para los 430 ka; código antiguo sin uso (`renderPhyloTimelineLegacy`) conserva rangos antiguos; la ligera dice «no se construye… 400-40 ka» junto al intervalo orientativo.

## Respuesta del Excavador

1. «Maxilar AL 666-1 … atribuido a *Homo* aff. *habilis*»; `spoor2007` añadido (Kimbel et al., 1997, no se añade: no hay DOI comprobado y el esquema de fuentes lo exige).
2. «Desde unos 2.0 Ma (Drimolen, Sudáfrica; Martin et al., 2026)» en el atlas y, mediante `CORRECCIONES_DESCRIPCION`, en la consulta ligera.
3. Prueba nueva `test_primera_aparicion_de_homo_erectus`, con margen simple; la mutación «~1.9 Ma» la hace fallar.
4. Citas completas: Martin, Leece, Baker, Herries y Strait (2026), 53(1), 2725046; Madupe et al. (2025), 121(1/2).
5. «Entre unos 3,5 y 2,0 Ma para el Miembro 4 … y unos 3,6 Ma para la cueva Jacovec».
6. «Fu et al., 2025a, 2025b».
7. «Categoría taxonómica»; intervalos de la ligera con «de … a … Ma/ka»; pregunta de TD6 reescrita.
8. Pendiente y anotado en el dosier: referencias de *Kenyanthropus* y de los neandertales, y el código sin uso.

Las correcciones de este apartado no han pasado una segunda verificación independiente.
