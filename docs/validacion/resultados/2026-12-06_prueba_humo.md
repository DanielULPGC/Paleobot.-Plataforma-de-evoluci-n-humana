# Prueba de humo del atlas · 06-12-2026

Tarea F1-1 de la hoja de ruta del 05-12-2026. Estado medido: `main` en `921f6d9`, más las correcciones de esta misma ronda (apartado 4).

## 1. Método

- **Herramienta:** arnés `scripts/atlas/humo.cjs` (Playwright/Chromium sin pantalla).
- **Qué ejerce:** las 31 vistas en una sola página, como lo haría el alumnado, y 60 funciones, cada una en un contexto nuevo.
- **Condiciones:**
  - escritorio (1366 × 800) y teléfono (390 × 844);
  - **sin red de terceros**, como en un aula sin acceso a Wikimedia ni a las teselas;
  - en dos niveles del atlas: «Nivel Básico», que es el arranque por defecto desde el 03-12, y «Doctorado», que es el nivel en que se midió la línea base.
- **Comparación:**
  - con la línea base de PB-GH-11 (`docs/diseno/atlas/linea-base/`, `c971001`, 13-11-2026);
  - opción `--decisiones retiradas_por_decision.json`, nueva en esta ronda: separa lo retirado por decisión de la titular de lo perdido por regresión;
  - los encabezados se comparan sin tildes ni signos de apertura, para que la corrección ortográfica de la PR n.º 46 no cuente como pérdida.
- **Límites:**
  - Chromium sin pantalla, sin GPU real ni lector de pantalla;
  - no sustituye a la prueba en dispositivos reales (`GUIA_DISPOSITIVOS.md`) ni al piloto.

## 2. Resultados

### 2.1 «Nivel Básico» (arranque por defecto)

| | Escritorio | Teléfono |
|---|---|---|
| Vistas que se activan | 16 / 31 | 16 / 31 |
| Funciones que responden | 51 / 60 | 51 / 60 |

**Diagnóstico.** Las 15 vistas inactivas son las que el propio nivel desactiva a propósito: su botón aparece deshabilitado y `switchView` no las abre:
- clima, continentes, yacimientos, debates, estratigrafía, tafonomía, introgresión, paleoproteómica, holotipos, coexistencias, revisiones, dispersión, constructor, datación y biogeografía.

Comprobado en el navegador: al pasar a «Doctorado», las cinco vistas de muestra se activan. No es un fallo.

**Implicación didáctica.** El DEA solo enlaza con la entrada general del atlas (`?nivel=basico`), nunca con una de esas vistas, así que el alumnado del DEA no llega a una vista desactivada por enlace. Para llegar a ellas debe cambiar de nivel en el selector. Conviene tenerlo en cuenta en el piloto.

### 2.2 «Doctorado» (comparable con la línea base; primera ejecución, antes de las correcciones del apartado 4)

| | Escritorio | Teléfono |
|---|---|---|
| Vistas que se activan | 31 / 31 | 31 / 31 |
| Funciones que responden | 58 / 60 | 56 / 60 |
| Pérdidas frente a la línea base | 1 (apartado 3) | 0 |
| Retiradas por decisión | 15 | 15 |
| Mejoras frente a la línea base | 60 | 65 |

**Las dos funciones que no responden en ambos tamaños**, «Modo clase» y el generador de situaciones de aprendizaje, se retiraron por decisión de la titular el 26-11-2026.

**Las otras dos que fallan solo en el teléfono:**
- `recortes.vistas`: Tafonomía recortaba 37 elementos. Lo introdujo la PR n.º 45 (letra mínima de 13 px) y **está corregido** (apartado 4).
- `cls`: la página se desplaza al cargar en el teléfono (CLS 0,161; umbral 0,1). **Ya existía antes**: el mismo valor en `e5b4425`, anterior a la PR n.º 45. Queda pendiente.

**Las mejoras frente a la línea base** se deben a las tandas de PB-GH-11:
- gestión del foco en los diálogos (entra, vuelve y sin `aria-hidden` al abrir);
- enlaces profundos que antes fallaban;
- simulador de dispersión y capas del minimapa.

**Hallazgo de seguridad pendiente de decisión.** La CSP del atlas no admite las teselas de OpenTopoMap. Por eso la capa «Topográfico» del mapa de yacimientos (`002-script.js`, control de capas «Mapa / Topográfico / Satélite») sale vacía cuando hay conexión: `minimapa.capas` registra violaciones de CSP en `img-src`, 6 en escritorio y 4 en teléfono. Admitirla relajaría la CSP, que el verificador fija a propósito («no se relaja»), y daría la IP a un tercero más. Se probó, se revirtió y queda como decisión (apartado 5).

## 3. Diferencias que no son regresión

- **Retiradas por decisión** (`retiradas_por_decision.json`):
  - «Modo clase»;
  - el generador de situaciones de aprendizaje;
  - las tarjetas de Aula de nivel ESO/Bachillerato;
  - la tarjeta «Educación Primaria» de Itinerarios;
  - el texto y los controles que esas piezas aportaban (26-11-2026);
  - «Elige un método», que pasa a «Elija un método» con el trato de usted (PR n.º 36).
- **Paleoecología, escritorio:** el texto alcanzable baja de 3567 a 3457 caracteres (−3,1 %; el umbral es −3 %). Abierta directamente, la vista tiene exactamente el mismo texto antes de las PR n.º 45 y n.º 46 (`e5b4425`) y después (3488 caracteres en ambos). La diferencia aparece solo en el recorrido secuencial del arnés. Se vigila en la próxima medición; no se ha atribuido a ningún cambio.

## 4. Correcciones hechas en esta ronda

| Hallazgo | Corrección | Comprobación |
|---|---|---|
| Tafonomía en el teléfono: el desplegable de especies (343 px) y las tres cifras de resultado (327 px) no cabían en 302 px con la letra de 13 px | `95-sistema/vistas.css`: rejilla de una columna `minmax(0, 1fr)` por debajo de 740 px; controles sin exceder su contenedor; cifras en tres columnas flexibles | 0 elementos fuera de la vista a 390, 820 y 1366 px; `recortes.vistas` correcto en teléfono y escritorio |
| Restos de tuteo vistos en las capturas: «Manipula las variables y pregunta…», «Fíjate en ramas…», «di qué tipo de documento…», «haz clic en el nodo destino» | `002-script.js`: «Manipule… pregúntese…», «Fíjese…», «diga…», «pulse el nodo de destino» | Solo cambian cadenas |

**Medición final** con las correcciones: véase el apartado 6.

## 5. Pendiente

- CLS de carga en el teléfono (0,161), anterior a esta serie: localizar qué se desplaza al cargar.
- ~~**Decisión de la titular: capa «Topográfico»**~~ **Resuelto el 06-12-2026:** la titular eligió la opción (c). La capa pasa a llamarse «Relieve» y usa el relieve sombreado de Esri (World_Shaded_Relief) desde el servidor ya admitido; `minimapa.capas` queda sin violaciones de CSP en escritorio y teléfono. Las opciones eran:
  - (a) admitir `*.tile.opentopomap.org` en la CSP y en el verificador. Se relaja la política y un tercero más recibe la IP; entra en la decisión D4.
  - (b) retirar esa opción del control de capas y dejar «Mapa» y «Satélite».
  - (c) sustituirla por el relieve sombreado de ArcGIS, que ya está admitido.
- Prueba en dispositivos reales y con lector de pantalla (`../GUIA_DISPOSITIVOS.md`) y piloto (`../PILOTO_DEA_MATERIALES.md`).

## 6. Medición final con las correcciones

Archivos guardados en esta carpeta:
- `humo_escritorio_doctorado.json` y `humo_telefono_doctorado.json`: ejecución final;
- `comparacion_escritorio.json` y `comparacion_telefono.json`: comparación con la línea base, usando `--decisiones`;
- `humo_escritorio_basico.json` y `humo_telefono_basico.json`: ejecución en el nivel por defecto (apartado 2.1).

| | Escritorio | Teléfono |
|---|---|---|
| Vistas | 31 / 31 | 31 / 31 |
| Funciones | 58 / 60 | 57 / 60 |
| Funciones que fallan | `modo.clase` y `aula.sa`, retiradas por decisión | Las mismas dos y `cls` (0,159; preexistente) |
| Tafonomía: elementos recortados | 0 | 0 (antes, 37) |
| Pérdidas frente a la línea base | 1: Paleoecología, apartado 3 | 0 |
| Violaciones de CSP | 6, todas de teselas de OpenTopoMap (capa «Topográfico», pendiente de decisión) | 4, las mismas |
