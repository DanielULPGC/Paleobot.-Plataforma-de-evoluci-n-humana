# PaleoBot

**Autoría:** Dr. Daniel Becerra Romero (Facultad de Ciencias de la Educación, Universidad de Las Palmas de Gran Canaria).

Recurso educativo para consultar y comparar evidencias de la evolución humana.
Recurso asociado del Diploma de Estudios Africanos (ULPGC): [*Ser humanos*](https://danielulpgc.github.io/Diploma-de-Estudios-Africanos/), museo 3D de los comienzos de la cultura humana; la entrada de PaleoBot para el Diploma está en `dea/`.
Incluye un catálogo de 50 fichas, cronología tipada, referencias y recursos visuales
documentados, junto con las fuentes del Atlas y su expediente de revisión.

**Estado: contraste y regresiones, PB-GH-02, 24-10-2026.**
La raíz abre la portada Sylva del Atlas y la consulta ligera v11 está en `ligera/`.
A3 y el Atlas R98 conservan **NO_GO para promoción docente**. Las
comprobaciones de este repositorio no certifican navegador ni lector de pantalla.
El recurso se publica como sitio web; no se distribuye como paquete para Moodle.

PB-GH-02 contrasta la auditoría histórica de `af35a8e` con la base de trabajo
`4d320ee`, que ya incorpora la restauración, el Atlas v1.0, la carga inmediata de
imágenes en v11 y el portal de entrada y la portada Sylva. Se conservan esas incorporaciones.
Se actualiza la procedencia y se añaden pruebas de rutas bajo el prefijo Pages
con preservación de contenidos. Consulte [el informe](docs/PB_GH_02_INFORME.md).

## Diploma de Estudios Africanos (`dea/`)

Entrada «África, cuna de la humanidad» para el alumnado del Diploma de Estudios Africanos
de la ULPGC: sesiones guiadas, línea del tiempo, mapa de África, fichas, comparador,
métodos, clima, glosario, repaso con autoevaluación y guía del trabajo individual, con
cuaderno de notas local. Pensada para ordenador, tableta y teléfono, con modo proyección
y letra ampliable. Usa los datos de `atlas/recorrido/datos.js` y no hace peticiones externas.
Las fichas llevan imágenes alojadas en `img/taxones/` (copias de Wikimedia Commons con
autoría y licencia; véase `img/taxones/CREDITOS.md`).
Dirección: `…/Paleobot.-Plataforma-de-evoluci-n-humana/dea/`. Prototipo en revisión.

## Atlas v1.0

[![Atlas PaleoBot v1.0](docs/atlas-v1/img/portada.png)](atlas/index.html)

Atlas interactivo de 52 entradas, 31 vistas de trabajo y 5 rutas didácticas, con
recorrido guiado, glosario de 362 términos y bibliografía con DOI. Está en
[`atlas/`](atlas/index.html); sus 169 archivos importados conservan la huella del ZIP
(`provenance/ATLAS_V1_IMPORT.json`) o una corrección documentada con el original archivado
(`provenance/PB_GH_0*_CORRECCIONES.json`, `PB_GH_1*_CORRECCIONES.json`).

- **Abrir:** `atlas/index.html` (atlas) y `atlas/recorrido/index.html` (recorrido guiado).
- **Entender y enseñar con él:** [`docs/atlas-v1/README.md`](docs/atlas-v1/README.md)
  (capturas, usos por perfil, rigor científico, límites).
- **PB-GH-11 (rama local, sin publicar):** rediseño del atlas para el Diploma de Estudios
  Africanos sin eliminar contenido: barra de 56 px con panel «Vistas», diálogos con foco,
  ficha y vistas reorganizadas, sin Google Fonts ni scripts de terceros (Leaflet alojado),
  imagen principal y costas del mapa en local. Informe:
  [`docs/diseno/AUDITORIA_PB_GH_11.md`](docs/diseno/AUDITORIA_PB_GH_11.md).
- **Estado:** NO_GO para promoción docente. Pendientes lector de pantalla, navegadores
  distintos de Chromium, dispositivos reales y la red real de imágenes y teselas; el atlas
  solo tiene modo claro. Su CSP ya no admite scripts en línea, pero sí estilos en línea y
  más orígenes de imagen que el resto del repositorio.

## Contador de visitas

Decisión de la titular (11-12-2026). El recorrido (portadas incluidas) y el atlas interactivo cuentan las visitas con
[GoatCounter](https://www.goatcounter.com/), mediante su píxel `/count` (`assets/contador.js`):

- **Sin código de terceros, cookies ni almacenamiento local.** Solo se envían la ruta de la página y su título.
- **Sin recuento** si el navegador pide no ser rastreado (Do Not Track o Global Privacy Control), ni en copias locales.
- **Sin contador** en la entrada del DEA, la consulta ligera y el portal de redirección, que siguen sin peticiones externas.

Las cifras se consultan en el panel del sitio `paleobot-ulpgc` en GoatCounter, cuya cuenta gestiona la titular.

## Abrir PaleoBot

La raíz del sitio (`index.html`) redirige a la portada Sylva (`atlas/recorrido/portada-sylva.html`), que permite acceder al Atlas v1.0 (`atlas/`). La consulta ligera v11 está en `ligera/index.html`.

Abra `ligera/index.html` con un navegador para consultar las fichas. El contenido básico
usa HTML nativo. Los filtros y el diagnóstico de imágenes requieren JavaScript.
Las 47 imágenes documentadas siguen siendo remotas; hay tres fichas con recurso
visual pendiente.

Para una comprobación HTTP de desarrollo, desde esta carpeta:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows puede emplear `py -m http.server 8000 --bind 127.0.0.1` si Python está
instalado. Abrir `http://127.0.0.1:8000/` tampoco valida la actividad institucional.
No se necesita instalar paquetes para construir o verificar el repositorio.

## Contenido

| Ruta | Función |
| --- | --- |
| `index.html` | Portal de entrada: redirige a `atlas/` y enlaza el recorrido y la consulta ligera. |
| `ligera/index.html` | Entrada ligera v11 (con la corrección de carga de imágenes). |
| `src/entrada_ligera/` | Generador, catálogo, expediente visual, estilos e interacción originales. |
| `baselines/entrada-ligera-v9.html` | Referencia recuperada para comparación y retorno. |
| `assets/paleobot-base.css` | Fuente de los tokens comunes (color, tipografía con Lexend local, espaciado, radios, foco, etiqueta de incertidumbre) que consumen la entrada DEA, el recorrido y la consulta ligera. |
| `docs/diseno/` | Sistema de diseño vigente (`SISTEMA.md`), auditoría de PB-GH-10 y evidencia visual antes/después. |
| `experimental/atlas-r98/` | Atlas piloto y fuentes, con limitaciones y defecto PB-01 abiertos. |
| `docs/auditoria/` | Informe, 36 decisiones, inventario de 272 archivos y evidencias. |
| `docs/incidencias/` | 36 borradores para convertir en incidencias de GitHub. |
| `docs/decisiones/` | Decisiones de empaquetado con alternativas y consecuencias. |
| `scripts/` | Construcción y verificación local, sin despliegue. |
| `provenance/` | Procedencia, hashes y transformación del inventario para GitHub. |

## Comprobar y construir

Requisitos de desarrollo: Python 3.10 o superior y Node 20 o superior.

```bash
python3 scripts/verificar_repo.py
python3 scripts/construir.py --check
python3 scripts/verificar_publicacion.py
python3 -m unittest discover -s tests -p "test_*.py"
node scripts/reproducir_pb01.cjs
```

En Windows sustituya `python3` por `py -3` cuando ese sea el lanzador instalado.
`--check` construye en una carpeta temporal y compara los dos HTML con las
entradas preservadas. No escribe sobre las fuentes ni cambia el estado docente.
Para generar otras copias en `dist/`, use `python3 scripts/construir.py`.

La reproducción PB-01 usa un DOM simulado y demuestra que el módulo 066 sustituye
tres URL documentadas por avisos de ausencia. Que la reproducción pase significa
que **el defecto conocido se reproduce**. No significa que esté corregido.

El flujo de GitHub Actions repite comprobaciones de estructura, construcción y
reproducción. No publica Pages, no sube releases y no crea incidencias.

## Próxima corrección

Revisar [PB-01](docs/incidencias/PB-01.md), fijar una copia de trabajo y preparar
una corrección que preserve las imágenes de su propia ficha y siga rechazando
reservas ajenas. Comprobar mapas, errores y las 47 fichas.
La preparación PB-GH-01 conserva el código de aplicación; no incorpora ese arreglo.

## Subir a GitHub

El repositorio público es
[DanielULPGC/Paleobot.-Plataforma-de-evoluci-n-humana](https://github.com/DanielULPGC/Paleobot.-Plataforma-de-evoluci-n-humana).
Pages está habilitado. La propuesta PB-GH-02 se prepara en otra rama; consulte
[la guía de integración](docs/SUBIR_A_GITHUB.md). Un resultado correcto de CI no
acredita por sí solo funcionamiento docente ni permisos de reutilización.

## Derechos y fuentes

Véase [el estado de licencias](LICENSE_STATUS.md) y
[los avisos de terceros](THIRD_PARTY_NOTICES.md). Los contenidos propios se
publican con licencia CC BY-NC 4.0 (decisión de la titular, 23-12-2026); los
materiales de terceros conservan la suya. Se conserva la licencia BSD
de 2 cláusulas de Leaflet (texto en `atlas/assets/vendor/leaflet/LICENSE`) y el
expediente individual de imágenes. Las imágenes remotas no se
incluyen como archivos descargados en esta preparación.
