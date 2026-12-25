# Mapa regional de África (25-12-2026)

Decisión de la titular («Ok», a la propuesta de sustituir la silueta del mapa por la costa real).

| Antes | Ahora |
|---|---|
| Silueta inventada e irreconocible | Contorno de Natural Earth 1:50m (dominio público), sin fronteras actuales |
| Escala distinta en cada eje y ecuador desplazado unos 3 grados al norte | Misma escala en los dos ejes (equirrectangular) y ecuador en su latitud |
| En el teléfono solo se veían números | Nombre corto de cada región y número de taxones; el punto marca el lugar |
| «23-8 Ma» en los Grandes Lagos, aunque incluye *Orrorin* (~6 Ma) | «≈22,5-6 Ma», según la cronología revisada del atlas |
| «23 Ma, rango del archivo» | «≈22,5 Ma, entrada más antigua» |
| Decimales con punto | Decimales con coma |

El contorno del curso (`dea/mapa-africa.js`) carecía de Somalilandia, que Natural Earth registra como unidad aparte: se añade desde el mismo paquete (world-atlas@2.0.2, SHA-1 4bca4a57…). No supone una posición sobre su estatus: el mapa no dibuja fronteras.

**Límites.** El trazado del Rift y la franja del Sahara son orientativos. Cada punto es el centro aproximado de una región, no un yacimiento.

## Desplazamiento con el dedo en todo el atlas

Al probar el mapa se detectó un fallo general, anterior a este cambio: varios controles actuaban al apoyar el dedo (`pointerdown`). Si el desplazamiento empezaba sobre una especie, la página no se movía y se abría la ficha (comprobado con eventos táctiles simulados en la vista Cronología). Con el dedo actúan ahora al soltar; con ratón no cambia nada. Probado: fichas, pestañas, cierre, bloques, índice de vistas, datación, dispersión y mapa de África. No se ha probado en un teléfono físico.

## Verificación independiente

El Datador (modelo de IA; diff, fuentes y pruebas propias en Chromium) señaló un hallazgo bloqueante, ya corregido.

| Gravedad | Hallazgo | Resolución |
|---|---|---|
| Bloqueante | «700-180 ka» no incluía Klasies River ni Blombos, y Bodo es de Etiopía | África central y austral: «476-70 ka» (de Kalambo, Barham et al., 2023, 10.1038/s41586-023-06557-9, a Blombos), sin *H. bodoensis* |
| Mejora | Chorora y Omo Kibish estaban en regiones alejadas | Chorora pasa a Afar; Omo Kibish, a Turkana. Cambian sus intervalos: «≈8 Ma-160 ka» y «4,2 Ma-233 ka» |
| Mejora | En el teléfono, elegir una región parecía no hacer nada; se perdía el foco | La página lleva al detalle; en el ordenador, el foco vuelve al marcador |
| Mejora | Números pequeños, dos colores con poco contraste, nombres accesibles distintos de los visibles, faltaban las Canarias | Corregido |
| Mejora | Tanzania, «3,7-1,2 Ma»: *Au. afarensis* empieza en 3,85 Ma | No aplicado: 3,85 es la edad del taxón en conjunto; el intervalo es el de la región (Laetoli) |
| Menor | Edades aproximadas, escala, término en inglés, `aria-pressed` | Corregido |
| Menor | En el mapa del curso, dos puntos desplazados o sin lugar concreto | Pendiente: es otro recurso |

Las correcciones posteriores se probaron en el navegador, sin segunda verificación independiente.
