# Introducción animada · 27/12/2026

Petición de la titular: examinar la introducción en vídeo y mejorarla. No es un fichero de vídeo, sino una animación (`atlas/recorrido/introduccion.html`). Conserva la dirección, las ocho escenas y los dos minutos.

## Qué fallaba

| Hallazgo | Comprobación |
|---|---|
| Las figuras de la primera escena se amontonaban en la esquina superior | Capturas |
| La mandíbula y el cráneo dibujados no se reconocían | Capturas |
| Los botones de voz y subtítulos no respondían al ratón: los tapaba el pie de la página | Prueba en el navegador |
| Con la barra espaciadora, «Repetir» reproducía sin narración y «Subtítulos» pausaba | Prueba en el navegador |
| La narración decía frases que no estaban en los subtítulos, y al saltar quedaba en silencio hasta la escena siguiente | Código y prueba |
| Presentaba la tafonomía como «ruido del azar», y decía que los huesos «jamás» habrían mostrado los cruces entre especies | Revisión del texto |
| África solo aparecía en la tarjeta final | Revisión del texto |

## Qué cambia

- Fotografías de fósiles, huellas, herramientas y una excavación, ya presentes en PaleoBot y con licencia abierta. Gráfico con las fechas del recorrido y mapa de África sin fronteras actuales.
- Un solo guion para subtítulos, voz y transcripción. Si la voz va más lenta, la imagen espera.
- La barra se puede pulsar, arrastrar y manejar con el teclado, y anuncia la escena.
- Tarjeta final con tres ideas y una pregunta. Debajo: texto completo, créditos y fuentes.

## Fuentes

Wood y Boyle (2016), 10.1002/ajpa.22902; Phillips et al. (2023), 10.1144/jgs2022-171; Brunet et al. (2002), 10.1038/nature00879; Masao et al. (2016), 10.7554/eLife.19568; Walter (1994), 10.1130/0091-7613(1994)022<0006:AOLATF>2.3.CO;2; Hublin et al. (2017), 10.1038/nature22336; Deino et al. (1998); Fisher (1995), 10.1007/BF02228434; Green et al. (2010), 10.1126/science.1188021; Lipson et al. (2022), 10.1038/s41586-022-04430-9.

## Comprobaciones

Navegador Chromium a 320, 390, 820, 1366 y 1920 px, y teléfono en horizontal: sin errores ni desbordamientos. Voz simulada (lenta, sin español y normal), teclado y movimiento reducido.

## Límites

- La voz depende del dispositivo; no se ha oído en uno real.
- No se ha probado con estudiantes ni con lector de pantalla.
- La excavación fotografiada es de Israel: no hay en el repositorio una de África con licencia abierta.
- De varias piezas de museo no consta si son originales o copias; se dice en los créditos.
