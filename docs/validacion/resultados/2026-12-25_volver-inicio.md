# Botón «Inicio» en todas las zonas · 25-12-2026

Petición de la titular: «Antes habría que añadir un botón de volver a inicio. Ahora mismo no es posible».

**Comprobación previa.** Ni el atlas ni el curso del DEA enlazaban con la portada. Los bloques del recorrido solo llevaban a su índice.

**Cambio.** Enlace «Inicio» (icono de casa y texto) hacia `atlas/recorrido/portada-estrato.html`:

| Zona | Lugar |
|---|---|
| Atlas, 31 vistas | Barra fija superior, a la izquierda de «Vistas» |
| Atlas, primera pantalla | Sobre el título |
| Recorrido, bloques | Barra superior, junto a «Índice» |
| Recorrido, índice | «Portada» pasa a llamarse «Inicio» |
| Curso del DEA | Cabecera, «Inicio de PaleoBot» (la pestaña «Inicio» es la del curso) |
| Portada 3D anterior | Primer icono del menú, que antes repetía el destino de «Entrar» |

En la barra del atlas, «Inicio» sustituye al rótulo «PaleoBot» por debajo de 90 rem. En pantallas muy estrechas queda solo el icono, con nombre accesible. El vídeo de introducción conserva su botón «Volver».

**Comprobado** en Chromium a 320, 390, 820, 1024 y 1280 px: pulsar lleva a la portada; altura de 44 px en teléfono; sin desplazamiento horizontal. En la portada 3D a 1280 px la pulsación simulada no terminó (representación por software); el enlace es el mismo que sí funciona a 390 y 820 px.

**Sin probar:** teléfono físico, Safari, Firefox, lectores de pantalla y Moodle. Sin verificación del Datador: el cambio no afecta a datos.
