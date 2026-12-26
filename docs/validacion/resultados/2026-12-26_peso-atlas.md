# Peso del atlas al abrirse · 26/12/2026

## Medición

Chromium, 390 × 844 px a densidad 3 (móvil), primeros nueve segundos, sin tocar la página. «Comprimido» es una estimación con gzip, como sirve GitHub Pages; si Moodle no comprime, viaja el tamaño bruto.

Antes:

```
211 bruto 5534928 comprimido 2771911
{'js': [121, 2747049, 825598], 'png': [1, 326385, 326385], 'jpg': [7, 1197954, 1197954], 'css': [73, 841636, 189774], 'html': [1, 229230, 53653], 'woff2': [5, 171800, 171800], 'json': [2, 15174, 4820], 'svg': [1, 5700, 1927]}
```

Después:

```
210 bruto 4234708 comprimido 1470641
{'js': [121, 2747058, 825603], 'css': [73, 841636, 189774], 'webp': [7, 222940, 222940], 'html': [1, 230400, 53777], 'woff2': [5, 171800, 171800], 'json': [2, 15174, 4820], 'svg': [1, 5700, 1927]}
```

## Qué se hace

- Copias WebP a la medida de las nueve fotografías de la portada (`scripts/generar_medidas_portada.py`). Los originales no se tocan y siguen enlazados como alternativa en ocho de ellas.
- Las portadas antiguas, ocultas, ya no descargan la fotografía de 1600 px: pasan a carga diferida.
- Las copias solo cambian tamaño y formato; conservan la autoría y la licencia de cada original.

## Límites

- El código (121 archivos JavaScript y 73 de estilos) no se reduce: unirlo o recortarlo exigiría rehacer la cadena de procedencia y volver a probar las 31 vistas.
- No se ha medido en un teléfono ni en Moodle.
