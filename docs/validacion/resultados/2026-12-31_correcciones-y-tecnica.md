# Correcciones publicadas de artículos citados y mejoras técnicas · 31-12-2026

## Correcciones publicadas
Leídas a través de una herramienta de lectura. Ninguna afecta a lo que dice el recurso.

| Artículo | Corrección | Qué cambia |
|---|---|---|
| Hublin et al. (2017), 10.1038/nature22336 | 10.1038/s41586-018-0166-3 | Ejes de una figura, numeración de un fósil de Qafzeh y tamaños de muestra. Los autores indican que no altera las conclusiones |
| Ragsdale et al. (2023), 10.1038/s41586-023-06055-y | 10.1038/s41586-023-06433-6 | Solo la licencia: deja de ser CC BY 4.0. No reutilizar sus figuras |
| Chan et al. (2019), 10.1038/s41586-019-1714-1 | 10.1038/s41586-020-03156-w | 14 de 198 secuencias mitocondriales; ni los haplogrupos ni las fechas de divergencia cambian |
| Robbins et al. (2021), 10.1016/j.chemgeo.2021.120108 | 10.1016/j.chemgeo.2022.121178 | La tabla 2 se había publicado incompleta. Solo se ha leído el resumen de la errata, no la tabla |
| Sevim-Erol et al. (2023), 10.1038/s42003-023-05210-5 | 10.1038/s42003-023-05358-0 | Faltaban dos autores |
| Spassov et al. (2026), 10.1007/s12549-025-00691-0 | 10.1007/s12549-026-00705-5 | Correo e icono del autor de correspondencia |

## Mejoras técnicas
- **T-2:** las 15 páginas del recorrido llevan política de seguridad de contenidos. La genera `scripts/poner_csp_recorrido.py`; si se edita un guion escrito en una página, hay que volver a ejecutarlo (una prueba lo exige).
- **T-3:** botones de opción y casillas de 24 px en todo el recorrido (medían 13 o 18).
- **T-4:** `experimental/` y `baselines/` llevan un aviso en un README. Las copias no se modifican, porque son evidencia, y quien abra una directamente no verá el aviso. `dist/` no se publica: está excluida del repositorio.
