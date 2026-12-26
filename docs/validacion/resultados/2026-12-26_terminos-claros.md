# Términos claros y botón «Diagnóstico» · 26/12/2026

## Qué cambia

| Antes | Ahora | Dónde |
|---|---|---|
| «corpus», sin explicar | «atlas» o «selección» | Línea del tiempo, mapa, parentesco, fichas, guía de estudio, figuras y nota de datos del curso |
| «taxón», sin explicar | Botón con la definición del glosario del atlas en su primera aparición | Línea del tiempo (tabla), mapa y parentesco |
| «50 taxones del registro fósil» | «50 taxones (especies y otros grupos de clasificación) del registro fósil» | Portada del atlas |
| «Reconocerás», «Distinguirás»… | «Reconocerá», «Distinguirá»… (tratamiento de usted) | Objetivos del DEA en el atlas |
| Botón «Diagnóstico» en la barra | Solo en Aula › Revisión del recurso › Diagnóstico técnico | Atlas |

La definición de «taxón» es la que ya estaba en el glosario; no se redacta ninguna nueva. No cambia ninguna fecha, especie ni fuente.

## Comprobaciones

- Chromium a 390 y 1280 px: la definición se abre, «corpus» no aparece en las cuatro páginas, no hay desbordamiento ni errores, y el diagnóstico sigue funcionando desde Aula.
- `tests/test_terminos_claros.py`.

## Límites

- «Taxones» sigue apareciendo en muchas vistas del atlas; se explica en su portada y en el botón «Glosario», no en cada vista.
- No se ha probado con estudiantes si estos cambios mejoran la comprensión.
