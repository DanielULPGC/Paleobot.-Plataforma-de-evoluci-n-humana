# Puntos del mapa del curso del DEA · 26-12-2026

Pendiente anotado el 25-12-2026 (`2026-12-25_mapa-africa.md`) y aprobado por la titular.

**Problema.** Dos regiones del atlas reúnen yacimientos muy alejados y el mapa las situaba en un punto intermedio donde no hay ninguno: la n.º 10 (Turkana y Olduvai), en el sur de Kenia, y la n.º 3 («África, origen de *H. sapiens*»), en la República Centroafricana.

| Lugar | Antes | Ahora |
|---|---|---|
| N.º 10, Turkana y Olduvai | un punto en 1° S, 36° E | Turkana (3,6° N, 36° E) y Olduvai (2,9° S, 35,4° E), mismo número |
| N.º 3 | un punto en 6° N, 20° E | Kabwe, Zambia (14,4° S, 28,4° E) y Bodo, Etiopía (10,6° N, 40,5° E), mismo número |
| N.º 4, Cuna de la Humanidad | sin aviso | nota: Taung y Florisbad están en otros lugares |
| N.º 11, Nakali | 0,4° S, 36,2° E, «Nakuru y Nakali» | 1,1° N, 36,3° E, «Nakali» |
| N.º 2, Djurab | 17° N, 18° E | 16,2° N, 18° E |
| N.º 12, lago Victoria | sin aviso | nota: Rusinga, hoy *Ekembo*; *Proconsul* estricto, de Tinderet y Uganda |
| Recuadro del Rift | hasta 3,5° S | hasta 5° S, para que Olduvai quepa |
| Mapa del atlas, Bodo | 10,0° N, 39,0° E | 10,6° N, 40,5° E |
| Recorrido, Territorio, región «África» | sin aviso | nota: punto convencional, no un yacimiento |

*H. sapiens* no lleva punto propio, y se explica por qué. Los puntos dobles y las notas son presentación (`dea/dea.js`); Nakali y Djurab se corrigen en `atlas/recorrido/datos.js`, así que cambian también en el recorrido. Posiciones aproximadas, de escala regional.

**Comprobado** en Chromium a 390 y 1280 px: los dos puntos de cada región se activan a la vez con ratón y teclado, y cada uno se anuncia con su lugar.

**Sin probar:** teléfono físico, Safari, Firefox, lectores de pantalla y Moodle.

## Verificación independiente (Datador, 26-12-2026)

Confirmado con observaciones, sin bloqueantes. Aplicado: posición y nombre de Nakali, avisos de Taung y del lago Victoria, y posición de Djurab. Estas correcciones no tienen segunda verificación.

**Fuentes.** Nakali está 40 km al oeste de Maralal (Kunimatsu et al., 2007, https://doi.org/10.1073/pnas.0706190104). Las coordenadas de los demás lugares no se han contrastado en una fuente leída: coinciden, a escala regional, con las que conoce el verificador.

**Pendiente.** `src/entrada_ligera/catalog.json` da como holotipo de *H. bodoensis* «Bodo A (BOU-VP-2/66)». Esa sigla es la del cráneo de Daka (Asfaw et al., 2002, https://doi.org/10.1038/416317a); el holotipo es Bodo 1. El dato no se muestra en ninguna página y el catálogo base está protegido, por lo que no se toca.
