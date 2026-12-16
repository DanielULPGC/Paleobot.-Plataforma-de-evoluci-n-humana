# Verificación independiente (Datador) · Vista Parentesco: tres figuras, glosario contextual y guía

Fecha: 16-12-2026. Rama examinada: `recorrido/figuras-parentesco` (cambios preparados, sin commit).
Protocolo: `docs/validacion/VERIFICACION_INDEPENDIENTE.md`.

## 1. Alcance y método

**Qué se miró**
- El diff `/tmp/t/diff_par.patch`. Lo cotejé línea a línea con los cambios preparados en el repositorio (`git diff --cached -- atlas/`) y es **idéntico**. Archivos afectados: `figuras.css`, `figuras.js`, `glosario-contextual.js`, `guia.js` y `parentesco.html`.
- El código que lo rodea: el montaje de las figuras (`figura()` y `montar()` de `figuras.js`), el filtro y el marcado del glosario (`glosario-contextual.js`), el pintado de las tareas en `guia.js`, `parentesco.html` (diagrama, `#relaciones` y el orden de los scripts), `datos.js` (la entrada de *Orrorin*, los clados y `woodBoyle2016`) y `dea/glosario.js`.
- Las capturas `/tmp/cap/parentesco.html-{esc,osc,movil}-{1,2,3}.png`, revisadas a ojo. En la figura 3 medí también el contraste de los píxeles.
- Comprobaciones de solo lectura:
  - `node --check` de los tres JS: correctos.
  - Generé los tres SVG con Node y los pasé por un analizador XML: bien formados, con identificadores únicos (`-t`, `-d`, `-fl`).
  - Calculé a mano las coordenadas de la figura 1 (cruces con la línea discontinua), de la figura 2 (topología) y de la figura 3 (solapes).
  - Simulé el efecto del nuevo filtro del glosario en `metodos.html`, `clima.html` y `territorio.html`.

**Fuentes consultadas y profundidad de la lectura**

| Fuente | Cómo se comprobó | Lectura |
|---|---|---|
| Wood y Boyle (2016), doi:10.1002/ajpa.22902 | Metadatos y resumen en Crossref | **Solo resumen** |
| Russo y Kirk (2013), doi:10.1016/j.jhevol.2013.07.007 | Crossref y resumen en PubMed (PMID 24055116) | **Solo resumen** |
| Ward (2002), doi:10.1002/ajpa.10185 | Crossref y resumen en PubMed (PMID 12653313). No encontré el texto completo en abierto | **Solo resumen** |
| Harcourt-Smith y Aiello (2004), doi:10.1111/j.0021-8782.2004.00296.x | Crossref y texto en PMC1571304 a través de WebFetch | **Texto completo del cuerpo**, pero a través del extracto de un modelo, con citas breves |
| Gregory (2008), doi:10.1007/s12052-008-0035-x (no declarada; para el cladograma) | Crossref y Springer a través de WebFetch | **Texto completo**, a través del extracto de un modelo |
| Gruss y Schmitt (2015), doi:10.1098/rstb.2014.0063 (no declarada; para la pelvis) | Crossref y PMC4305164 a través de WebFetch | **Parcial**: los primeros 100 000 caracteres, a través de un extracto |
| Richmond y Jungers (2008), doi:10.1126/science.1154197 (solo para una recomendación opcional) | Crossref | **Solo metadatos** |

Los metadatos de las cuatro fuentes declaradas coinciden con Crossref: autores, año, título, revista, volumen, número y páginas. Ninguna tiene en Crossref avisos de corrección ni de retractación.

**Qué no se hizo**
- No arranqué servidores ni navegadores.
- No ejecuté `scripts/verificar_repo.py` ni los demás verificadores, porque pueden escribir archivos.
- No vi la página renderizada más allá de las capturas que se me dieron.

## 2. Veredicto por cambio

### C1 · Figura 1, «Escalera o arbusto» (`svgEscaleraArbusto` y su pie): CONFIRMADO CON OBSERVACIONES

**Exactitud**
- El resumen de Wood y Boyle (2016) dice que la diversidad taxonómica (varias especies a la vez) está bien sostenida en todos los intervalos salvo el más antiguo (7-5 Ma). Añade que es «a feature of the hominin clade from 4 Ma until c. 40 ka». Esto respalda el pie:
  - «varias especies de homininos vivieron al mismo tiempo»;
  - «la evolución humana no fue una sucesión lineal»;
  - «una sola [rama] llega hasta hoy».
- El mismo resumen arranca de las interpretaciones «ladder-like», es decir, en forma de escalera. Es la oposición que dibuja la figura.
- Matiz: los autores advierten de que la diversidad «may not be as prevalent as some have claimed». El pie dice «muchas [ramas] se extinguen», en un esquema genérico, y lo considero aceptable.

**Dibujo**
- Las ramas que cortan la línea discontinua (y = 112) son, en efecto, cuatro: 330,150→300,110; 330,150→350,96; 420,120→405,70 y 420,120→445,84.
- Pero una de ellas, la que acaba en (300,110), termina a solo 2 unidades por encima de la línea, y su círculo de «rama extinta» queda montado sobre ella (se ve en `esc-1`). Un lector puede dudar de si esa rama coexiste o se extingue en ese momento.
- La leyenda «un mismo momento» queda casi pegada al círculo de «rama extinta» (se lee «momento○»).

**Efecto didáctico (observación principal)**
- En el arbusto, la altura **sí** es tiempo («hoy» arriba).
- En la figura 2, el pie dice que la altura **no** indica edades.
- En el diagrama del bloque, el tiempo corre al revés: «antiguo» arriba y «reciente» abajo, con una flecha en el eje.
- Son tres convenciones verticales en la misma página y ninguna se explica frente a las otras. Es el riesgo de confusión más probable para un alumnado sin formación previa (véase R1).

### C2 · Figura 2, «Cómo se lee un cladograma» (`svgCladograma` y su pie): CONFIRMADO CON OBSERVACIONES

**Exactitud**
- La topología dibujada es (A,(B,(C,D))). Los nodos están en (250,240), (300,190) y (360,130), y todos caen sobre la rama principal.
- La marca del rasgo está en la rama 300,190→360,130 (en x = 331, y = 159), es decir, en el tallo que lleva al nodo de C y D. Por tanto, es una sinapomorfía de C y D, como dice el pie.
- Las cuatro lecturas coinciden con Gregory (2008), texto completo leído a través de un extracto:
  - «every internal node can be rotated without any implications for the pattern»;
  - las puntas «are not themselves ancestors of one another»;
  - en un cladograma, la longitud de las ramas no transmite información;
  - el parentesco se lee por el antepasado común más reciente.
- Las definiciones del glosario del Atlas (`sinapomorfia`, `cladograma`) son coherentes con el pie.

**Observaciones**
- (a) «Qué muestra» dice que la figura da «las piezas para leer **el diagrama de este bloque**». Pero el diagrama del bloque no es un cladograma: la advertencia de la propia página dice que agrupa «por afinidades convencionales», no dibuja nodos ni rasgos y ordena el tiempo de arriba abajo. La afirmación exagera (véase R2).
- (b) «Lea el árbol desde abajo» choca con la flecha «antiguo → reciente» del diagrama del bloque, que va de arriba abajo (véase R1).
- (c) Se declara «esquema de manual» sin ninguna fuente. Propongo citar Gregory (2008), cuya existencia y contenido están verificados (véase R2).
- (d) Frase elíptica: «y los tres más que con A». Es mejor «y B, C y D lo son más entre sí que con A».

### C3a · Figura 3, texto de los cuatro rasgos (pie y `desc`): CONFIRMADO CON OBSERVACIONES

**Foramen magnum**
- Russo y Kirk (2013, resumen) muestran que el foramen magnum está **más adelantado** en los mamíferos bípedos que en sus parientes cuadrúpedos, y que la especie humana lo tiene en la posición más anterior entre los primates. También apoyan que sirve como indicador en fósiles.
- El pie dice «más centrado, debajo», una simplificación aceptable.
- El rótulo «agujero atrás» del simio exagera: en el chimpancé el agujero también está en la base del cráneo, solo que más atrás. Conviene el comparativo (véase R4).
- «un fragmento de la base del cráneo puede bastar para plantear…» está bien matizado con «plantear». Russo y Kirk recuerdan que este rasgo se ha usado para inferir el bipedismo en taxones del Mio-Plioceno.

**Pelvis**
- Ninguna de las tres fuentes declaradas lo respalda de forma directa en lo que pude leer. Harcourt-Smith y Aiello solo mencionan que Lucy tiene «a short iliac blade and wide sacrum».
- Gruss y Schmitt (2015, fuente no declarada, lectura parcial) sí lo respaldan:
  - las palas ilíacas humanas son más cortas («shorter than those of apes»);
  - se curvan hacia los lados y se abren («curve around the side… flare outward»);
  - de ahí la «characteristic bowl shape», es decir, la forma de cuenco.
- Por tanto, «baja y ancha, en cuenco» queda **confirmado**.
- Para el simio, la misma fuente dice «tall, flat plates… oriented in the coronal plane». «Alta» está respaldado; «estrecha», no en lo que leí. «Alta y plana» es más fiel (véase R5).

**Fémur**
- Harcourt-Smith y Aiello mencionan en Lucy «a human-like bicondylar angle of the femur». La idea de que el ángulo bicondilar lleva la rodilla bajo el cuerpo es correcta y es de manual.
- El resumen de Ward (2002) habla de rasgos «epigenetically sensitive», que se modifican con la actividad del individuo, como prueba de un bipedismo habitual. No pude comprobar en el texto completo que Ward trate el ángulo bicondilar de forma expresa.
- «Casi vertical» para el simio es una simplificación aceptable.

**Pie**
- Harcourt-Smith y Aiello (texto completo) respaldan el contraste entre el dedo gordo del simio, preparado para agarrar («to facilitate a strong grip»), y el humano, que se alinea con el eje del pie («adducts to become in line with the functional axis of the foot»).
- Respaldan también el arco longitudinal medial como rasgo humano.
- Matiz relevante: los autores concluyen que el pie de *A. afarensis* probablemente **no** tenía un arco medial de tipo humano, y hablan de pies en «mosaic». «Qué no muestra» ya avisa de que los rasgos no aparecieron a la vez; conviene un ejemplo (véase R5).

**Rasgos de bípedo y de trepador**
- La frase de «Qué no muestra» sobre los primeros homininos, que combinan rasgos de bípedo con otros de trepador, coincide con Ward (2002, resumen): bipedismo habitual en *A. afarensis* y debate sobre su arborealidad.

### C3b · Figura 3, dibujo (`svgBipedismo`): DUDOSO

Lo marco dudoso por tres defectos que pueden inducir a error, visibles en `esc-3` y `osc-3`.

1. **Pie humano.** El dedo gordo humano está dibujado como un trazo grueso de la clase `f-femur`, igual que los fémures. Va de y = 358 a y = 340 (con el extremo redondeado llega hasta y ≈ 336) y sale **hacia arriba**, fuera del contorno del pie, hasta la fila del fémur y el rótulo «rodillas». Visualmente se lee como una tercera pieza del fémur o una tibia, y no como un dedo.
2. **«Con arco» no está dibujado.** El contorno del pie humano es un óvalo casi simétrico, igual que el del simio. El rótulo y el pie de figura afirman un rasgo que la figura no muestra.
3. **Separadores sobre los rótulos.** `fila()` traza cada separador en y + 52:
   - fila 1: separador en 122 y rótulos en 118;
   - fila 2: separador en 222 y rótulos en 226, de modo que la línea **atraviesa** «alta y estrecha» y «baja y ancha, en cuenco»;
   - fila 3: separador en 338 y rótulos en 334;
   - fila 4: separador en 444 y rótulos en 442.

   Además, el rótulo de la pelvis queda debajo de su propio separador, en la franja de la fila siguiente.

Problemas menores:
- **Cráneo.** No hay ninguna marca de orientación: no se sabe dónde está la cara, y «atrás» no tiene referencia. Por la posición de los agujeros, es una vista lateral con la cara a la izquierda.
- **Contraste.** En la captura de tema claro del sistema (`esc-3`), el contorno `f-hueso` (`--siena`) mide unos **1,8:1** sobre el fondo de la figura. Queda por debajo de los 3:1 que exige WCAG 1.4.11 para los gráficos necesarios para entender la figura. En `osc-3` mide unos 6,5:1. El propio `figuras.css` advierte de que `--siena` sigue con su valor claro en el recorrido. La clase ya existía, pero en esta figura **toda** la información está en esos contornos.

Lo que sí es correcto en el dibujo:
- los fémures humanos en V, que convergen hacia las rodillas, frente a los del simio, paralelos;
- el dedo gordo del simio, separado hacia el lado medial;
- la pelvis humana, más ancha y baja que la del simio.

### C3c · Figura 3, rótulos «Simio cuadrúpedo» y «Humano bípedo»: DUDOSO (efecto didáctico)

- La comparación pone lado a lado un simio actual y un humano actual sin decir que el primero es un pariente y no un antepasado.
- Para un alumnado sin formación previa, «simio» frente a «humano», en una página sobre parentesco y justo debajo de una figura de escalera, puede reforzar la idea de que «venimos del chimpancé».
- Gregory (2008) señala este error de forma expresa: «Humans are not descended from chimpanzees».
- La figura 2 de la misma página enseña justo lo contrario, que las puntas son parientes y no antepasados. Conviene enlazarlas (véase R3).
- Además, en sentido cladístico los humanos también son simios (hominoideos), y la página usa ese término.

### C4 · Referencias de la figura 3 (`fuentesExtra`): CONFIRMADO CON OBSERVACIONES

- Los tres registros coinciden con Crossref y con PubMed: autores, año, título, revista, volumen, número, páginas y DOI. Los DOI resuelven.
- Las mayúsculas del título de Ward tras los dos puntos («Where») siguen APA 7.
- Observaciones:
  - En el título de Ward, *Australopithecus afarensis* sale en redonda. `figura()` escapa el texto de `fuentesExtra` (`esc`), así que no se puede poner la cursiva. Pasa lo mismo con todas las citas del recorrido, así que no es una regresión, pero incumple la nomenclatura zoológica.
  - Como se ha visto en C3a, ninguna de las fuentes declaradas sostiene bien la pelvis (véase R5).

### C5 · Términos del glosario contextual (`'parentesco.html'` en `TERMINOS`): CONFIRMADO CON OBSERVACIONES

**Entradas**
- Las seis claves existen en `dea/glosario.js`: `monofilia`, `cladograma`, `sinapomorfia`, `bipedismo`, `foramen magnum` y `arco longitudinal`. Sus definiciones son correctas y coherentes con el pie.

**Dónde se marca cada término**
- `monofilia` aparece en `#relaciones` (Paranthropus).
- `cladograma`, en la advertencia («no existe un cladograma de consenso único»).
- `bipedismo`, en «Qué muestra» de la figura 3, gracias al nuevo filtro de títulos.
- `foramen magnum` y `un arco`, en «Cómo leer» de la figura 3.
- La zona `.pb-figuras-suelta` coincide con el envoltorio que crea `figuras.js` cuando `suelta: true`.

**Observaciones**
- (a) Las expresiones `/rasgo derivado que solo/` y `/un arco/` hacen que el botón muestre «rasgo derivado que solo» y «un arco», como se ve subrayado en `esc-2` y `esc-3`. El término queda torpe. Basta con una búsqueda anticipada (véase R6).
- (b) El lema visible es «sinapomorfía», con tilde, y la clave del glosario es «sinapomorfia», sin tilde. Las dos grafías circulan en español y el DLE no recoge la palabra (no lo verifiqué de forma exhaustiva). No es un error, pero conviene que el Atlas use una sola grafía.

### C6 · Filtro `.pb-figura-titulo` en `glosario-contextual.js`: CONFIRMADO CON OBSERVACIONES

- El cambio es coherente: los títulos de figura funcionan como encabezados y ya se excluían los `h1`-`h3`.
- **Efecto en las otras páginas**, que comprobé con los textos de `datos.js` y las definiciones de `FIGURAS`:
  - **`metodos.html`: sí cambia.** «ADN antiguo» solo aparece fuera de encabezados en el título de `fig-flujo` («Lo que el ADN antiguo detecta…») y en su «Cómo leer». Antes, el término se marcaba en el título; ahora se marca en «Cómo leer» («El ADN antiguo permitió detectar…»). No se pierde el término, solo cambia de sitio, y el cambio es benigno, pero **el diff no lo declara**. «Flujo génico» no cambia, porque aparece antes en «Qué aporta».
  - **`clima.html` y `territorio.html`: sin efecto.** Ningún término de sus listas aparece en un título de figura.
- No se pierde ningún término en ninguna página.

### C7 · Dos tareas nuevas en `guia.js`: CONFIRMADO CON OBSERVACIONES

- Las tareas se pintan con `innerHTML`, así que `<em>Orrorin</em>` sale en cursiva. El tratamiento de usted es correcto.
- La tarea de la figura 2 se responde con el pie («las puntas son parientes, no antepasados unas de otras»).
- Observaciones:
  - (a) El diagrama rotula cada nodo solo con el epíteto (`t.n.split(' ')[1]`). La entrada de *Orrorin* se ve como «tugenensis», en la columna «Hominoideos miocenos y formas basales». Un alumno sin formación previa no encontrará «*Orrorin*» en el diagrama.
  - (b) El detalle de *Orrorin* dice «con indicios de bipedismo temprano», pero no menciona el fémur. La tarea relaciona «un solo fémur» con *Orrorin*, y el alumnado no puede establecer esa relación con lo que muestra la página. La pregunta «¿qué dice de su bipedismo?» sí tiene respuesta.
  - (c) La guía mantiene «15 minutos» con seis tareas y tres figuras nuevas que hay que leer.
  - (d) «Con la figura 2 bajo el diagrama» es impreciso: las figuras van después de «Relaciones establecidas y cuestiones abiertas». Además, los números de figura están escritos a mano en la guía y dependen del orden de `FIGURAS`.

### C8 · `parentesco.html` (carga de `figuras.css`, `figuras.js` y los dos scripts del glosario) y `figuras.css` (clases nuevas): CONFIRMADO

- **Orden de carga.**
  - `figuras.js` se ejecuta después del script del diagrama y monta las figuras al dispararse `DOMContentLoaded`.
  - El glosario se pone a escuchar `pb:figuras` antes de que se emita, así que no se pierde el evento.
- **Conflictos de estilos y de código.**
  - La regla `.lienzo svg{min-width:1100px}` no afecta a las figuras, que están fuera de `main#lienzo`.
  - `document.querySelectorAll('.nodo')` no captura los círculos `f-nodo`.
- **Clases.** Las clases nuevas (`f-nodo`, `f-fin`, `f-sep`, `f-agujero`, `f-femur`) usan solo variables redefinidas en el recorrido.

## 3. Riesgos o regresiones detectados

1. **Tres convenciones de tiempo vertical en una misma página** (figura 1, figura 2 y diagrama del bloque), sin explicarlas. Es el riesgo didáctico principal.
2. **«Simio cuadrúpedo» frente a «Humano bípedo»** sin aviso: puede sugerir que descendemos del chimpancé.
3. **Dibujo del pie humano**: dedo que invade la fila del fémur y arco anunciado pero no dibujado. Además, los separadores atraviesan los rótulos.
4. **Contraste de unos 1,8:1 de los contornos de la figura 3** con el tema claro del sistema (`--siena` sin redefinir en el recorrido).
5. **La figura 2 dice ser la clave del diagrama del bloque**, que no es un cladograma.
6. **Cambio no declarado en `metodos.html`**: «ADN antiguo» pasa del título de la figura a su pie. Es benigno.
7. **Tarea de *Orrorin***: el nombre no se ve en el diagrama y el detalle no menciona el fémur.

No encontré daños en los identificadores, los DOI, los enlaces, los nombres propios, los datos de `datos.js` ni el código existente. Las sintaxis de JS y de SVG son correctas.

## 4. Recomendaciones (texto de sustitución)

Todas son aditivas o locales. Después de aplicarlas, hay que volver a hacer las capturas y revisarlas a ojo: las coordenadas propuestas están calculadas, pero no renderizadas.

**R1 · Convenciones de tiempo (figuras 1 y 2)**
- `fig-escalera-arbusto`, `noMuestra`. Sustituir por:
  > Qué especie corresponde a cada rama ni cuándo vivió: es un esquema para comparar dos maneras de pensar, no un árbol de especies reales. En este esquema la altura sí es tiempo (abajo, lo más antiguo; arriba, hoy); en un cladograma (figura 2) no lo es, y en el diagrama del bloque el tiempo corre de arriba (antiguo) abajo (reciente).
- `fig-cladograma`, `noMuestra`. Sustituir por:
  > Tiempo: a diferencia de la figura 1, la altura de las ramas no indica edades. Tampoco que una punta descienda de otra: las puntas son parientes, no antepasados unas de otras.
- En el SVG de la figura 1, separar de la línea la rama dudosa:
  - `M330 150 L300 110` → `M330 150 L300 100`
  - `<circle cx="300" cy="110" r="5" class="f-fin"/>` → `<circle cx="300" cy="100" r="5" class="f-fin"/>`
- Leyenda: mover el círculo de «rama extinta» de `cx="428"` a `cx="436"` y su texto de `x="438"` a `x="446"`.

**R2 · Figura 2: alcance y fuente**
- `muestra`. Sustituir por:
  > Las piezas para leer cualquier árbol de parentesco: nodos, grupos hermanos y rasgos derivados compartidos. El diagrama de este bloque es más sencillo: agrupa las entradas por afinidades y no dibuja nodos.
- `lectura`: «…C y D lo son más entre sí que con B, y B, C y D lo son más entre sí que con A.»
- `fuentes: []` → añadir:
  ```js
  fuentesExtra: [['Gregory, T. R. (2008). Understanding evolutionary trees. Evolution: Education and Outreach, 1(2), 121-137.', '10.1007/s12052-008-0035-x']]
  ```
  Mantener la `nota`.

**R3 · Figura 3: simio actual, no antepasado**

Sustituir las dos cabeceras por un rótulo de dos líneas. Así se evita el solape: hay 190 unidades entre `xA` y `xB`.

```js
'<text x="' + xA + '" y="20" text-anchor="middle" class="f-rot f-neg">Chimpancé</text>' +
'<text x="' + xA + '" y="36" text-anchor="middle" class="f-peq f-suave">simio actual, cuadrúpedo</text>' +
'<text x="' + xB + '" y="20" text-anchor="middle" class="f-rot f-neg">Humano actual</text>' +
'<text x="' + xB + '" y="36" text-anchor="middle" class="f-peq f-suave">bípedo</text>' +
```

- `<title>`: «Cuatro rasgos del esqueleto que distinguen al ser humano, bípedo, del chimpancé, un simio actual».
- `desc`: sustituir «simio cuadrúpedo a la izquierda y humano bípedo a la derecha» por «chimpancé (simio actual) a la izquierda y humano actual a la derecha».
- `noMuestra`, añadir al final:
  > Tampoco que descendamos del chimpancé: es un pariente actual, no un antepasado (véase la figura 2).

**R4 · Figura 3, fila 1 (cráneo)**
- Rótulos:
  - `agujero atrás` → `agujero más atrás`
  - `agujero centrado, debajo` → `agujero adelantado, debajo`
- Añadir la orientación:
  ```js
  '<text x="' + (xA - 34) + '" y="80" class="f-peq f-suave">cara</text><text x="' + (xB - 30) + '" y="80" class="f-peq f-suave">cara</text>'
  ```
- `desc`: «1, base del cráneo, en vista lateral con la cara a la izquierda: …».
- `lectura`: «…con el foramen magnum (el agujero de la base del cráneo por el que pasa la médula) adelantado y debajo (1)…».

**R5 · Figura 3, filas 2 y 4 (pelvis, pie) y fuentes**
- Pelvis: `alta y estrecha` → `alta y plana`, tanto en el rótulo como en `desc`.
- Pie humano. Opción A, recomendada: dibujar la huella con el borde interno hundido y el dedo dentro del contorno, en lugar de las líneas 102-103 del diff.
  ```js
  '<path d="M' + (xB - 12) + ' 356 C ' + (xB - 16) + ' 372, ' + (xB - 4) + ' 384, ' + (xB - 6) + ' 398 C ' + (xB - 8) + ' 410, ' + (xB - 12) + ' 422, ' + (xB + 2) + ' 422 C ' + (xB + 14) + ' 422, ' + (xB + 18) + ' 396, ' + (xB + 12) + ' 356 Z" class="f-silueta"/>' +
  '<ellipse cx="' + (xB - 5) + '" cy="365" rx="5" ry="7" class="f-silueta"/>' +
  ```
  Si se elige la opción A, la `lectura` debe añadir: «(en la huella, el arco deja hundido el borde interno)».
- Opción B: dejar el óvalo, cambiar el rótulo a `dedo gordo alineado` y quitar «con arco» de la `desc`.
- Separadores: en `fila()`, cambiar `(y + 52)` por `(y + 60)`, que da 130, 230, 346 y 452. Si queda justo sobre la nota final, omitir el separador de la fila 4.
- `noMuestra`, después de «se discute», añadir:
  > (el arco del pie, por ejemplo, se debate en *Australopithecus afarensis*)
- `fuentesExtra`, añadir:
  ```js
  ['Gruss, L. T., y Schmitt, D. (2015). The evolution of the human pelvis: Changing adaptations to bipedalism, obstetrics and thermoregulation. Philosophical Transactions of the Royal Society B: Biological Sciences, 370(1663), 20140063.', '10.1098/rstb.2014.0063']
  ```

**R6 · Contraste y glosario**
- `figuras.css`, añadir:
  ```css
  .pb-figura .f-silueta{fill:var(--superficie);stroke:var(--tinta-2);stroke-width:2}
  ```
  Luego usar `f-silueta` en lugar de `f-hueso` en `svgBipedismo`. `--tinta-2` mide 8,3:1 sobre `--superficie`, según `integracion.css`.
- `glosario-contextual.js`:
  - `[/rasgo derivado que solo/, …]` → `[/rasgo derivado(?= que solo)/, 'sinapomorfia', 'sinapomorfía']`
  - `[/un arco/, …]` → `[/arco(?=, empuja)/, 'arco longitudinal']`

  Si se cambia la `lectura` (R5), hay que ajustar estas búsquedas.
- Cursiva: la *Ortografía* (2010) pide cursiva para los latinismos no adaptados. En la `lectura` de la figura 3 se puede escribir `<i>foramen magnum</i>`: la búsqueda sigue encontrando el texto dentro de `<i>`. El resto del Atlas lo escribe en redonda, así que es una decisión de la titular.

**R7 · Guía**
- Tarea 5. Sustituir por:
  > Con la figura 2 (debajo de «Relaciones establecidas y cuestiones abiertas»), explique por qué dos puntas de un cladograma son parientes y no antepasado y descendiente.
- Tarea 6. Sustituir por:
  > Con la figura 3, explique por qué un solo fémur puede bastar para plantear si una especie caminaba erguida. Después, pulse en el diagrama la entrada <em>Orrorin tugenensis</em> (rótulo «tugenensis», primera columna): ¿qué dice de su bipedismo?
- `tiempo: '15 minutos'` → `tiempo: '20-25 minutos'`. Sigue siendo una estimación orientativa, sin contrastar con el alumnado.
- Opcional, y sería un cambio de contenido que necesita su propia verificación: añadir al detalle de *Orrorin* en `datos.js` que sus indicios proceden sobre todo del fémur, con la fuente Richmond, B. G., y Jungers, W. L. (2008). *Orrorin tugenensis* femoral morphology and the evolution of hominin bipedalism. *Science*, 319(5870), 1662-1665. doi:10.1126/science.1154197 (solo comprobé los metadatos).

**R8 · Declarar en la PR** el efecto del filtro en `metodos.html` («ADN antiguo» pasa del título de `fig-flujo` a su pie).

## 5. Límites

- Ward (2002), Russo y Kirk (2013) y Wood y Boyle (2016) los leí **solo en resumen**.
- Harcourt-Smith y Aiello (2004) y Gregory (2008) los leí completos, pero a través del extracto de un modelo, con citas breves. Gruss y Schmitt (2015), solo en parte.
- No pude comprobar que Ward trate de forma expresa el ángulo bicondilar ni la pelvis.
- No vi la página renderizada. El contraste está medido sobre los píxeles de las capturas, de forma aproximada, y doy por hecho que `esc` corresponde al tema claro del sistema y `osc` al oscuro, porque así lo indican los valores de `--siena`. Las coordenadas de las recomendaciones están calculadas, no renderizadas.
- No ejecuté los verificadores del repositorio.
- Soy otro modelo de IA: esta verificación no sustituye a la revisión experta (D5) ni al piloto con el alumnado, y puede compartir errores con el autor.

---

## Respuesta del Excavador (añadida después del informe)

- **R1:** las dos figuras explican ahora qué representa la altura en cada una, y en qué se diferencian del diagrama del bloque. La rama extinta y la leyenda se han separado de la línea discontinua.
- **R2:** «Qué muestra» aclara que el diagrama del bloque agrupa por afinidades y no dibuja nodos. Se corrige la lectura y se añade Gregory (2008), doi:10.1007/s12052-008-0035-x, comprobado en Crossref.
- **R3:** las cabeceras dicen «Chimpancé, simio actual, cuadrúpedo» y «Humano actual, bípedo». Se actualizan el título y la descripción, y «Qué no muestra» precisa que no descendemos del chimpancé.
- **R4:** los rótulos dicen «agujero más atrás» y «agujero adelantado, debajo»; se rotula «cara» y la lectura explica qué es el foramen magnum.
- **R5:** la pelvis del simio se describe como «alta y plana». El pie humano se dibuja con la opción A, es decir, como huella con el borde interno hundido. Las líneas separadoras se bajan y se quita la última. Se añaden el debate sobre el arco en *A. afarensis* y Gruss y Schmitt (2015), doi:10.1098/rstb.2014.0063, comprobado en Crossref.
- **R6:** la figura usa `f-silueta` (contorno `--tinta-2`). Las búsquedas del glosario quedan como «rasgo derivado» y «arco». *Foramen magnum* sigue en redonda, como en el resto del Atlas; la cursiva queda a decisión de la titular.
- **R7:** las tareas de la guía remiten a la figura 2 y a la entrada *Orrorin tugenensis* (comprobado: el rótulo dice «tugenensis»). El tiempo previsto pasa a 20-25 minutos. No se aplica la ampliación opcional de *Orrorin* en `datos.js`.
- **R8:** se declara en la PR que, en `metodos.html`, «ADN antiguo» pasa del título de la figura 5 a su pie.
- Comprobado en el navegador (Playwright: escritorio, móvil y tema oscuro): tres figuras, seis términos y ningún error en la consola.
