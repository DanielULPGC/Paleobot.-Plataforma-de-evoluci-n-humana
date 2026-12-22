# Verificación independiente: fotografías de licencia libre en la portada del Atlas

22-12-2026 · rama `portada/fotos-licencia-libre` · aprobado por la titular.

## Qué cambia

- **Canto tallado:** la fotografía de Chip Clark (Smithsonian) se sustituye por «Olduvai stone chopping tool at British Museum», de BabelStone, CC BY-SA 3.0 (objeto 1934,1214.1).
- **Gibraltar 1:** la fotografía del Natural History Museum se sustituye por «Gibraltar Skull (1)a», de Jononmac46, CC BY-SA 3.0.
- **Archivos antiguos:** se retiran del recurso. El repositorio exige conservar los originales, así que quedan en `docs/historial/BASE_4D320EE/`, sin que nada los enlace.
- **Dato corregido en Biogeografía:** Gibraltar 1 figuraba con «~28 000 a» y como «Uno de los últimos neandertales». Ahora, edad indeterminada y la afinidad de su ADN (Bokelmann et al., 2019, doi:10.1073/pnas.1903984116).

## Informe del Datador (resumen) y respuesta del Excavador

Veredicto: **confirmado con observaciones**. El cráneo es el mismo fósil que el de la fotografía retirada; la ficha del British Museum confirma número, material y procedencia del canto; la nota sobre el ADN es fiel al artículo. El «28 000» procede probablemente de la ocupación de otra cueva, Gorham's Cave (inferencia).

| N.º | Hallazgo | Respuesta |
| --- | --- | --- |
| H1 | El DOI de la nota desbordaba la tarjeta a 390 px | Corregido en `paleta.css` |
| H2 | «Según su ficha» era ambiguo | Corregido: «según la ficha de Wikimedia Commons» |
| H3 | Comparación incompleta en la nota del ADN | Corregido |
| O1 | El pie «Olduvai» no decía qué es el objeto | Aplicada: «Canto tallado, Olduvai» |
| O2 | El fondo de la foto de Gibraltar 1 forma un recuadro visible | No aplicada: se prefiere no retocar la fotografía |

## Sin comprobar

- El Datador no pudo abrir las fichas de Commons (límite de peticiones); el Excavador las leyó por la API el 22-12-2026.
- Si el cráneo fotografiado es el original o una réplica: la ficha no lo dice.
- Los autores del estudio genético advierten de que la estructura de la población ibérica también podría explicar parte de la diferencia.
