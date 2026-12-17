# Verificación independiente (Datador) · Esquemas: bipedismo anatómico y silueta `huesoLargo`

Fecha: 17-12-2026 · Objeto: `/tmp/t/diff_esq.patch` (coincide línea a línea con el commit `e409cc3` de la rama `recorrido/figuras-cronologia`; archivos `atlas/recorrido/figuras.js` y `figuras.css`).

## 1. Alcance y método

**Qué se miró**

- El diff completo y el protocolo `docs/validacion/VERIFICACION_INDEPENDIENTE.md`.
- Las capturas indicadas: `parentesco.html-esc-3`, `-movil-3`, `-osc-3`, `bip2`, `esq-rev`, `metodos.html-{esc,movil,osc}-1/-4`, `clima.html-{esc,movil,osc}-5`, `territorio.html-{esc,movil,osc}-2` y, como comparación con el estado anterior, `esc-4.png` (equifinalidad antes del cambio).
- Comprobaciones propias, todas de lectura o en una carpeta de trabajo aparte (`/tmp/datador_scr/`), sin tocar el repositorio:
  - `node --check atlas/recorrido/figuras.js`: sintaxis correcta.
  - Extracción de las cinco funciones afectadas (`svgHorquilla`, `svgEquifinalidad`, `svgConservacion`, `svgRift`, `svgBipedismo`), con su SVG generado en Chromium sin servidor (`setContent`), con las variables del tema del recorrido y la fuente Lexend del proyecto. Se midieron las cajas de textos y formas y se buscaron solapes y elementos fuera del `viewBox`.
  - Grosor real de los trazos en la captura de escritorio, por muestreo de píxeles.
  - Contrastes WCAG de los colores implicados, con los valores de `integracion.css` y `assets/paleobot-base.css`.
  - Geometría calculada a partir del código: ángulo de los fémures, posición relativa del foramen magnum y encaje de los huesos.
  - Un prototipo de las correcciones propuestas en una copia aparte (`/tmp/datador_scr/figuras_prop.js` y `.css`), renderizado para comprobar que resuelve lo señalado. **No se ha modificado ningún archivo del repositorio.**

**Fuentes consultadas.** Ninguna se leyó en texto íntegro de primera mano. WebFetch devuelve resúmenes elaborados por otro modelo.

| Fuente | Qué se leyó |
|---|---|
| Russo y Kirk (2013), doi:10.1016/j.jhevol.2013.07.007 | Solo el resumen (ficha de Stony Brook, resumida). |
| Ward (2002), doi:10.1002/ajpa.10185 | Solo el resumen (QxMD, resumido). El resumen no menciona el ángulo bicondilar, la rodilla, la pelvis ni el pie. |
| Gruss y Schmitt (2015), doi:10.1098/rstb.2014.0063 | Texto completo en PMC (PMC4305164), pero solo los primeros 100 000 de 157 551 caracteres: cuerpo del artículo y pie de la figura 1; la bibliografía quedó cortada. Lectura resumida por WebFetch, con frases citadas. |
| Harcourt-Smith y Aiello (2004), doi:10.1111/j.0021-8782.2004.00296.x | Texto completo en PMC (PMC1571304), primeros 100 000 de 124 425 caracteres. Lectura resumida. |
| Russo, G. A., y Kirk, E. C. (2017). Another look at the foramen magnum in bipedal mammals. *Journal of Human Evolution*, 105, 24-40. doi:10.1016/j.jhevol.2017.01.018 | Solo el resumen. Datos bibliográficos comprobados en el catálogo de la British Library. |
| Ruth, A. A., Raghanti, M. A., Meindl, R. S., y Lovejoy, C. O. (2016). Locomotor pattern fails to predict foramen magnum angle in rodents, strepsirrhine primates, and marsupials. *Journal of Human Evolution*, 94, 45-52. doi:10.1016/j.jhevol.2016.01.003 | Solo el resumen (BVS). Datos bibliográficos comprobados en la British Library. |
| Miller, C. K., y DeSilva, J. M. (2024). A review of the distal femur in *Australopithecus*. *Evolutionary Anthropology*, 33, e22012. doi:10.1002/evan.22012 | Manuscrito aceptado en NSF PAR, consultado de forma parcial y resumido; solo el pasaje con los valores del ángulo bicondilar. |
| *The Evolutionary History of the Australopiths*, *Evolution: Education and Outreach*, doi:10.1007/s12052-010-0249-6 | Solo el pie de la figura 8. La página no daba los autores. |

**Qué no se comprobó**

- La página real en el navegador: no se arrancó ningún servidor, como pide el encargo. Por tanto no se vieron los errores de consola en vivo.
- La impresión: no hay captura de impresión.
- Un tema claro en pantalla. Véase el apartado 3.3: el recorrido no lo tiene.

## 2. Veredicto por cambio

### 2.1 Figura del bipedismo

#### a) Fila 1, cráneos de perfil · CONFIRMADO CON OBSERVACIONES

**Lo que es correcto**

- Las caras están a la izquierda.
- El cráneo del chimpancé tiene la bóveda baja y alargada, un relieve supraorbitario y la cara proyectada.
- El cráneo humano tiene la bóveda alta y redondeada y la cara plana.
- La posición relativa del foramen magnum, calculada desde la punta de la cara, está aproximadamente al 78 % de la longitud del cráneo en el chimpancé y al 58 % en el humano. El dibujo lo muestra más atrás en el simio y adelantado y debajo en el humano. Es lo que apoya Russo y Kirk (2013): según su resumen, los bípedos y los primates ortógrados tienen el foramen más adelantado, y el humano es el más adelantado de los primates de la muestra.

**Orientación de la columna en el chimpancé.** Como esquema de postura es aceptable: en un cuadrúpedo con nudillos, la columna cervical sale del cráneo hacia atrás y abajo, y la línea del dibujo baja hacia atrás unos 35° sobre la horizontal. Hay dos matices:

1. La fuente citada trata la **posición** del foramen, no su **orientación**. El resumen de 2013 no menciona el ángulo. Russo y Kirk (2017) encuentran que posición y ángulo están poco o nada acoplados en casi todos los grupos, y que en los hominoideos el resultado depende de la medida y de si se incluye al humano. Ruth et al. (2016) concluyen que el patrón locomotor no predice el ángulo del foramen en roedores, estrepsirrinos y marsupiales. La `desc` dice que el foramen «queda más atrás, de modo que la columna sale hacia atrás», y esa causalidad no la respalda la bibliografía citada. Es una simplificación discutible.
2. La línea representa la postura del cuello, no una medida del hueso. Conviene que el texto no la presente como consecuencia directa de la posición del agujero.

**«Cara saliente».** Es una traducción llana y correcta de *prognatismo*: la mandíbula y el maxilar proyectados hacia delante. La `desc` lo formula mejor: «la cara se proyecta hacia delante». No hay error.

**Legibilidad**

- La línea de la columna humana llega hasta `cy + 46` y pisa la «t» de «adelan**t**ado» en el rótulo inferior. Se ve en `parentesco.html-esc-3.png` y en `esq-rev.png`.
- Con `stroke-dasharray: 6 4` y los extremos redondeados de 4 de grosor, los huecos desaparecen (4 − 2 − 2 = 0). La línea se ve como una cadena de cuentas, no discontinua.

#### b) Fila 2, pelvis frontal · CONFIRMADO CON OBSERVACIONES

Gruss y Schmitt (2015) respaldan «alta» frente a «baja y ancha, en cuenco», y también el sacro más ancho del humano: el trapecio del dibujo es más ancho arriba que el rectángulo del chimpancé. Según ese artículo, en los primates no humanos las palas ilíacas son «tall, flat plates and oriented in the coronal plane»; en el humano son más cortas y giradas hacia fuera, lo que produce el «bowl shape».

**Observación.** Una pala plana y orientada en el plano coronal se ve **ancha y de frente** en una vista frontal. El dibujo la representa como dos tiras estrechas y curvas, que se leen como «alta y estrecha», no como «plana». El rasgo «plana» del rótulo no se ve.

La diferencia de altura también es moderada: unas 70 unidades en el chimpancé, con la elipse inferior, frente a unas 61 en el humano. Lo que se lee bien es la anchura.

#### c) Fila 3, piernas frontales · CONFIRMADO CON OBSERVACIONES

**Sentido.** Es correcto. En el chimpancé, los fémures y las tibias son verticales. En el humano, los fémures convergen hacia la rodilla y las tibias son verticales. Calculado sobre la geometría, el fémur humano va de unos ±34,5 arriba a unos ±11,5 en la rodilla, y la tibia está en ±12.

**Magnitud.** Con `atan2(22, 56)`, la inclinación es de **21,4°**. Según Miller y DeSilva (2024), el ángulo bicondilar mide unos 8°-11° en el humano actual y entre 1° y 4,2° en el chimpancé. El dibujo duplica el valor humano. Es tolerable porque el pie dice «sin proporciones reales», pero conviene saberlo.

**Fuente.** En el resumen de Ward (2002) no consta el ángulo bicondilar. No he podido comprobar que el artículo lo trate en el cuerpo.

**Rótulos y elementos del dibujo**

- «Rodillas juntas» exagera. La rodilla humana queda más cerca de la línea media que la cadera, pero no junta. El pie de la figura de *Evolution: Education and Outreach* lo formula como «knees closer together than the hips». La lectura literal de «juntas» evoca el genu valgo.
- La línea discontinua horizontal (`f-envolvente`) que cruza las rodillas solo aparece en el humano, sin rótulo y sin mención en la `desc`. Es el plano de referencia del ángulo, pero el alumnado no puede saberlo y puede confundirla con un suelo o con una medida.

**Lengua.** En anatomía, *pierna* es el segmento entre la rodilla y el tobillo; el fémur pertenece al muslo. Para este público, «piernas» es aceptable. «Miembros inferiores» sería exacto, pero pesado.

#### d) Fila 4, pie · CONFIRMADO CON OBSERVACIONES

**Lo que es correcto.** El chimpancé tiene el dedo gordo separado, en abducción, con una forma de pulgar que sale del borde medial. El humano tiene el dedo gordo alineado y una escotadura medial por el arco. En los dos, el pie es derecho y el borde medial queda a la izquierda, tanto en la vista dorsal como en la huella vista desde arriba. Harcourt-Smith y Aiello (2004) respaldan el dedo gordo en aducción y alineado con los demás dedos, frente al dedo oponible de los simios, y el arco longitudinal como rasgo humano. Ese mismo artículo recoge que el arco se debate en *A. afarensis*, y el pie de la figura ya lo advierte.

**Observaciones**

1. Se mezclan dos vistas: el pie del chimpancé visto desde arriba y la **huella** del humano. La `desc` dice «pie visto desde arriba» y luego habla de la huella. El rótulo de la fila no lo aclara.
2. **«La huella deja hundido el borde interno»** se presta a una lectura opuesta. *Hundido* sugiere una marca más profunda, cuando en realidad el arco **no apoya** y la huella muestra una escotadura. La misma fórmula aparece en la `lectura` del pie de la figura, que no forma parte del diff.
3. En el humano solo se dibuja el dedo gordo y en el chimpancé no se dibuja ningún dedo lateral. Es aceptable como esquema.

#### e) `desc` accesible · CONFIRMADO CON OBSERVACIONES

Está bien construida y responde al dibujo: cuatro filas, vistas declaradas, chimpancé a la izquierda y humano a la derecha. Hereda tres observaciones de los apartados anteriores:

- la relación causal «de modo que» en la fila 1;
- «rodillas juntas» en la fila 3;
- «deja hundido el borde interno» en la fila 4.

En lengua no hay faltas. «Hacia delante» es correcto. «Foramen magnum» es un latinismo crudo que iría en cursiva en un texto compuesto, lo que no es posible en una `desc`; el rótulo visible usa «agujero», que el pie de la figura glosa.

### 2.2 Silueta común `huesoLargo` · CONFIRMADO CON OBSERVACIONES

- Se ve en las cuatro figuras (horquilla, equifinalidad, conservación y Rift) y es más reconocible que el icono anterior.
- No queda nada fuera del `viewBox` y no tapa ningún texto.
- En la equifinalidad, las estrías (±9) caben dentro de la diáfisis (unos ±9,9).

**Rift.** `huesoLargo(66, 147, 24, 0, 0.7)` mide unas 27 unidades, de 52,3 a 79,7. A la altura y = 147, las paredes de la cata están en 55,2 y 78,8, así que los extremos invaden un poco el sedimento. El icono anterior medía 20 unidades y cabía.

**`vector-effect="non-scaling-stroke"`.** El uso es correcto: evita que la escala no uniforme `scale(L/100, k)` deforme el trazo. Tiene un efecto secundario: el trazo deja de escalar también con el `viewBox`. En escritorio, los huesos quedan con unos 2 px de contorno y el resto de las siluetas con unos 3 px; lo he medido en la captura: fémur, 2 px; pelvis y cráneo, 3 px. Es una pequeña incoherencia visual, no un error.

**Contraste anterior al cambio, no causado por él.** `.f-hueso` usa `stroke: var(--siena)`, y el recorrido no redefine `--siena`. Cuando el sistema prefiere el tema claro (capturas `-esc-`), `--siena` vale `#6f4a2c` sobre `--superficie` `#243026`: **1,76:1**, por debajo de 3:1 (WCAG 1.4.11). En la equifinalidad, el relleno del hueso es igual al fondo, así que el hueso apenas se distingue. Lo confirman `metodos.html-esc-4.png` frente a `-osc-4.png` y la captura anterior `esc-4.png`. Con preferencia oscura, `#d1ab88` da 6,48:1.

## 3. Riesgos o regresiones

1. **Ninguna figura se rompe.** La sintaxis es válida, las cinco funciones generan SVG sin elementos fuera del `viewBox` y la figura crece de 470 a 536 de alto sin recortes.
2. **Solapes**
   - La columna humana pisa el rótulo «agujero adelantado, debajo».
   - «bípedo» queda a unas 2 unidades del ápice de la bóveda humana: no se solapan, pero están muy justos.
   - `bip2.png` muestra una versión intermedia con los rótulos de la fila 1 solapados. Esa versión está superada en el diff y en `parentesco.html-esc-3.png`.
3. **Las capturas `-esc-` y `-osc-` no comparan un tema claro con uno oscuro.** `integracion.css` fija en pantalla un único tema oscuro para el recorrido. Por eso `parentesco.html-esc-3.png` y `-osc-3.png` son idénticas byte a byte (mismo md5). Solo cambian las variables que el recorrido no redefine, como `--siena`. El tema claro solo rige al imprimir, y no hay captura de impresión.
4. **Contrastes** del cambio, en el tema del recorrido:
   - silueta `--tinta-2` sobre `--superficie`: 8,27:1;
   - columna `--acento` sobre `--superficie`: 7,41:1;
   - rótulos `--tinta-3` sobre `--superficie`: 6,13:1.

   Todos son suficientes. El único contraste bajo es el de `--siena`, anterior al cambio.
5. **Móvil.** La figura se desplaza en horizontal, con aviso, y los rótulos de 12,5 unidades se ven a unos 10 px CSS (escala de unos 0,81). Es igual que antes del cambio, porque el ancho del `viewBox` no varía. Se lee, pero en el límite.
6. **Código muerto**
   - La nueva `fila()` dibuja una línea de longitud cero (`x1 = x2 = 14`, `y1 = y2 = y`) y su parámetro `sinLinea` ya no sirve: los separadores los pone ahora `sep()`.
   - `.f-femur` queda en el CSS sin uso.

   Ninguno de los dos causa daño.
7. **Efecto didáctico.** El riesgo principal es que el alumnado lea:
   - una inclinación femoral el doble de la real;
   - «rodillas juntas» de forma literal;
   - «hundido» al revés;
   - que la posición del agujero causa el ángulo de la columna.

## 4. Recomendaciones

Las propuestas 1 a 6 se han probado en una copia aparte (`/tmp/datador_scr/figuras_prop.js` y `figuras_prop.css`) y se ha comprobado el resultado en un render (`/tmp/datador_scr/prop2_svgBipedismo.png`): sin solapes, rótulos dentro del `viewBox` con Lexend y la pala del chimpancé legible como plana.

**1. Separar la columna humana del rótulo** (`figuras.js`):

```js
'<path d="M' + (xB + 12) + ' ' + (cy + 23) + ' L' + (xB + 12) + ' ' + (cy + 40) + '" class="f-columna"/>';
```

**2. Hacer visible la discontinuidad** (`figuras.css`):

```css
.pb-figura .f-columna{stroke:var(--acento);stroke-width:4;stroke-linecap:round;fill:none;stroke-dasharray:3 8}
```

**3. Pala ilíaca del chimpancé, ancha y plana, vista de frente.** Sustituye las dos primeras rutas de `pelvisA`:

```js
var pelvisA = '<path d="M' + (xA - 40) + ' ' + (py - 28) + ' L' + (xA - 30) + ' ' + (py + 30) + ' L' + (xA - 9) + ' ' + (py + 30) + ' L' + (xA - 9) + ' ' + (py - 28) + ' Z" class="f-silueta"/>' +
  '<path d="M' + (xA + 40) + ' ' + (py - 28) + ' L' + (xA + 30) + ' ' + (py + 30) + ' L' + (xA + 9) + ' ' + (py + 30) + ' L' + (xA + 9) + ' ' + (py - 28) + ' Z" class="f-silueta"/>' +
  // (se mantienen el sacro y la elipse inferior)
```

**4. Línea de la rodilla en las dos columnas, o retirarla.** Si se mantiene, debe aparecer también en el chimpancé para que se compare:

```js
piernasA += '<line x1="' + (xA - 44) + '" y1="' + ky + '" x2="' + (xA + 44) + '" y2="' + ky + '" class="f-envolvente"/>';
```

Y en la `desc`, tras «hacia dentro», añadir: «(la línea discontinua marca la horizontal de la rodilla)».

Opcional: reducir la exageración del ángulo, por ejemplo con `Math.atan2(14, ky - hy)`, unos 14°. Es más próximo a los 8°-11° reales y todavía visible.

**5. Rótulos de la fila 3.** Con Lexend miden 147 y 113 unidades y caben:

```js
rot(xA, 398, 'rodillas bajo las caderas') + rot(xB, 398, 'rodillas más juntas')
```

En la `desc`: «… los fémures se inclinan hacia dentro y las rodillas quedan más juntas, bajo el centro del cuerpo.»

**6. Pie: sustituir «hundido».**
- En la `desc`: «… el dedo gordo está alineado y el borde interno de la huella se curva hacia dentro, porque el arco no toca el suelo.»
- En la `lectura` del pie, fuera del diff: «(4; en la huella, el borde interno se curva hacia dentro porque el arco no apoya)».
- Para declarar las dos vistas, la `desc` de la fila 4 puede empezar así: «4, pie: el del chimpancé, visto desde arriba; el del humano, como huella: …».

**7. Fila 1: quitar la relación causal.** En la `desc`: «… el foramen magnum queda más atrás y la columna sale hacia atrás …» y «… el foramen magnum está adelantado, bajo el cráneo, y la columna baja en vertical.»

Si se quiere conservar la línea de la columna como rasgo, convendría citar también Russo y Kirk (2017), doi:10.1016/j.jhevol.2017.01.018, y advertir en «Qué no muestra» que el ángulo del foramen se discute (Ruth et al., 2016, doi:10.1016/j.jhevol.2016.01.003).

**8. Rift:** `huesoLargo(66, 146, 20, 0, 0.7)`, para que el hueso quepa en la cata.

**9. Grosor del trazo, opcional.** Para igualar los contornos de los huesos con los del resto, `huesoLargo` puede calcular las coordenadas ya escaladas, sin `scale()` ni `vector-effect`, o recibir un grosor compensado. No es urgente.

**10. Contraste anterior al cambio.** Fuera de este diff, conviene abrir otra PR: redefinir `--siena` en `:root.pb-recorrido` (`integracion.css`), por ejemplo con el valor oscuro de la base, `#d1ab88` (6,48:1 sobre `--superficie`).

**11. Limpieza.** Simplificar `fila()` para que solo escriba el texto y retirar `.f-femur` si no se usa en otra parte. `grep` solo la encuentra en `figuras.css`.

## 5. Límites

- Soy otro modelo de IA. Las fuentes se consultaron mediante resúmenes generados por WebFetch, no en lectura literal íntegra, y algunos textos completos quedaron truncados (véase la tabla del apartado 1).
- No pude comprobar en el cuerpo de Ward (2002) si trata el ángulo bicondilar. Los valores numéricos proceden de Miller y DeSilva (2024).
- No se abrió la página en vivo (no se arrancan servidores) ni se comprobó la impresión. Las mediciones se hicieron renderizando las funciones extraídas con las variables del tema.
- Al comparar el diff con el commit, `git show --stat` mostró el mensaje del commit, que solo enumera los cambios. Una búsqueda con `grep` devolvió además una línea de un informe de verificación anterior (`docs/validacion/resultados/2026-12-16_verificacion_figuras-parentesco.md`), que no he leído. Ninguno de los dos ha condicionado el veredicto.
- Esta verificación no sustituye a la revisión experta (D5) ni al piloto con el alumnado, y no elimina los errores que compartan los dos modelos.

## Respuesta del Excavador

Aplicadas en la misma rama, antes de abrir la PR:

| Rec. | Decisión |
|---|---|
| 1-2 | Columna humana acortada (termina en `cy + 40`) y trazo `3 8`: ya no pisa el rótulo y se ve discontinua. |
| 3 | Palas ilíacas del chimpancé redibujadas como placas anchas vistas de frente, para que «alta y plana» se lea. |
| 4 | Línea de la rodilla en las dos columnas, explicada en la `desc`. Inclinación del fémur reducida a unos 14°; «Qué no muestra» advierte de que es algo exagerada (8°-11° en el ser humano actual). Se añade Miller y DeSilva (2024), doi:10.1002/evan.22012, comprobado en Crossref. |
| 5 | Rótulos: «rodillas bajo las caderas» y «rodillas más juntas»; la `lectura` dice que el fémur «acerca la rodilla al centro del cuerpo». |
| 6 | Se retira «hundido»: el borde interno de la huella «se curva hacia dentro porque el arco no apoya». La fila pasa a «4 · Pie y huella» y los rótulos declaran cada vista. |
| 7 | Se retira la relación causal entre la posición del foramen magnum y la dirección de la columna; «Qué no muestra» lo advierte. No se añaden Russo y Kirk (2017) ni Ruth et al. (2016), porque basta con no afirmar la causalidad. |
| 8 | Hueso del Rift: `huesoLargo(66, 146, 20, 0, 0.7)`, dentro de la cata. |
| 9 | No se aplica (opcional, sin efecto en la lectura). |
| 10 | No se aplica aquí: el contraste de `--siena` en el recorrido es anterior a este cambio y afecta a otras vistas. Queda propuesto para una PR aparte. |
| 11 | `fila()` simplificada y `.f-femur` retirada del CSS. |

Comprobado tras los cambios: `verificar_repo` 92/92, `tests.test_figuras_recorrido` OK, render sin errores en escritorio, móvil y oscuro.
