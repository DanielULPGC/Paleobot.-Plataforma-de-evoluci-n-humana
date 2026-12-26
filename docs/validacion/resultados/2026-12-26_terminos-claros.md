# Términos claros y botón «Diagnóstico» · 26/12/2026

## Qué cambia

| Antes | Ahora | Dónde |
|---|---|---|
| «corpus», sin explicar | «atlas» o «selección» | Línea del tiempo, mapa, parentesco, fichas, guía de estudio, figuras y nota de datos del curso |
| «taxón», sin explicar | Botón con la definición del glosario del atlas al pulsarlo | Línea del tiempo (tabla), mapa y parentesco |
| «50 taxones del registro fósil» | «50 fichas de especies, linajes y fósiles destacados» | Portada del atlas |
| «Reconocerás», «Distinguirás»… | «Reconocerá», «Distinguirá»… (tratamiento de usted) | Objetivos del DEA en el atlas |
| Botón «Diagnóstico» en la barra | Solo en Aula › Revisión del recurso › Diagnóstico técnico | Atlas |

La definición de «taxón» es la que ya estaba en el glosario; no se redacta ninguna nueva. No cambia ninguna fecha, especie ni fuente.

## Comprobaciones

- Chromium a 390 y 1280 px: la definición se abre, «corpus» no aparece en las cuatro páginas, no hay desbordamiento ni errores, y el diagnóstico sigue funcionando desde Aula.
- `tests/test_terminos_claros.py`.

## Límites

- «Taxones» sigue apareciendo en muchas vistas del atlas; se explica en el botón «Glosario», no en cada vista.
- No se ha probado con estudiantes si estos cambios mejoran la comprensión.

## Verificación independiente

Veredicto del Datador: **apto con correcciones**, ya aplicadas. La definición de «taxón» es correcta y compatible con el glosario del ICZN. Se corrigieron cuatro frases: el diagrama de parentesco incluye hominoideos que no son homininos; no todas las fichas son taxones (Omo I, Jebel Irhoud); se matizó «solo tienen entradas en África»; y el mapa sitúa entradas, no especies y fósiles por igual.
