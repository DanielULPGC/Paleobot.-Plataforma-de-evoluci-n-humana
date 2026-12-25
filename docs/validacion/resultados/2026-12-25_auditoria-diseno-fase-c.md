# Auditoría de diseño y funcionamiento, y fase C (25-12-2026)

Decisión de la titular: «Pasamos luego a C. Y auditamos en busca de mejoras de diseño y funcionalidad». Se revisaron en Chromium 13 páginas (390 y 1366 px) y las 31 vistas del atlas (390 px): errores, desbordes, contraste, longitud y textos.

## Corregido

| Hallazgo | Solución |
|---|---|
| El recorrido tenía dos portadas seguidas, con distinta numeración de bloques | Un solo índice (`recorrido/index.html`) con los cinco bloques, su pregunta y su duración; `atlas.html` redirige |
| El índice mostraba una nota interna de desarrollo («Punto de extensión») | Retirada |
| En el teléfono, los bloques se veían solo con números | Se muestran sus nombres |
| La cronología medía 34 900 px en el teléfono por una tabla de 20 500 px siempre abierta | La tabla se pliega; se abre al pulsar su enlace y al imprimir. La página baja a unos 12 000 px |
| Las explicaciones de las figuras alejaban una figura de otra en el teléfono | Plegadas en el teléfono y abiertas en el ordenador |
| Había que pasar cinco secciones de presentación antes de llegar al atlas | Cabecera breve y, a continuación, los bloques |
| El panel de un bloque del atlas tenía el título casi negro sobre azul oscuro | Panel claro |
| Las tarjetas de «Debates» se cortaban por la derecha en el teléfono | Se ajustan al ancho |
| En «Paleoecología», los nombres de especie no se leían (contraste 1,8:1) | Texto claro |
| «Pregunta guía» encabezaba frases que no eran preguntas | 30 preguntas nuevas; la frase anterior queda como orientación |
| El aviso de la última sesión decía «Tree» o «Map» | Usa el nombre visible de la vista |
| Textos internos a la vista («v34», «bloque de datos del script») | Retirados |
| Colores, letra y botones distintos de los de la portada | Estilo común en el recorrido y la introducción |

El índice recuerda los bloques visitados y propone por dónde seguir. El dato se guarda solo en el navegador y no se envía.

**Contenido científico.** Solo cambia el reborde óseo de *Sahelanthropus*: «muy grueso y continuo». «Continuo» procede de Brunet et al. (2004), 10.1016/j.crpv.2004.04.004 («fort et continu»), y el grosor, de Guy et al. (2005), 10.1073/pnas.0509564102 (12,2 en valor normalizado, frente a 9,0 en el gorila). Ambos textos se consultaron mediante extractos automáticos.

## Pendiente de decisión

1. El mapa de la vista «África» dibuja una silueta irreconocible del continente. Convendría usar la costa real que ya emplean el curso y el recorrido.
2. Las vistas «Aula» (36 700 px), «África» (34 400 px), «Yacimientos» (20 200 px) y «Recursos» (19 700 px) son muy largas en el teléfono.
3. El atlas descarga unos 5 MB en más de 200 archivos.
4. «Diagnóstico» aparece en la barra del atlas, aunque es una herramienta de mantenimiento.
5. Los textos usan términos poco claros para principiantes («corpus», «taxón», «epistémica»).

## Límites

Sin pruebas en Safari, Firefox, lectores de pantalla ni Moodle, y sin alumnado. La medición de contraste no cubre textos sobre imágenes o degradados.
