# Verificación independiente (Datador) · Figuras de la vista Clima

Fecha: 16-12-2026 · Rama: `recorrido/figuras-clima` · Diff: `/tmp/t/diff_clima.patch` (sin `provenance/` ni `docs/historial/`).

## 1. Alcance y método

**Qué se miró.**

- El diff completo: `atlas/recorrido/clima.html`, `figuras.css`, `figuras.js` (cinco figuras de `'clima.html'` y las funciones `svgTresHipotesis`, `svgCobertura`, `svgAlternancia`, `svgOrbital` y `svgConservacion`), `glosario-contextual.js` y `guia.js`. Compruebo que coincide byte a byte con lo que hay preparado en la rama (`git diff --cached` sin `provenance/` ni `docs/historial/`).
- El contexto: `datos.js` (`var clima` y las entradas `potts1998ea`, `potts1998ajpa` y `pottsFaith2015` de `fuentes`), `dea/glosario.js` y el código de montaje de `figuras.js` y `glosario-contextual.js`.
- La página en un navegador (Chrome sin interfaz, servidor local de solo lectura). Comprobé que se montan las cinco figuras en sus anclas, que se marcan los tres términos del glosario, que no hay errores en la consola ni identificadores duplicados, y que `metodos.html` sigue igual (6 figuras y 10 términos). Hice capturas de cada figura.
- La geometría de los SVG, calculada a partir del código: la envolvente de `svgOrbital`, la llave y la escala de `svgCobertura`, y la posición de las marcas de `svgAlternancia`.
- Las pruebas `tests/test_figuras_recorrido.py` y `tests/test_coherencia_y_trato.py`: 16 de 16 superadas. Las ejecuté sin escribir caché.

**Qué se leyó de las fuentes y cómo.**

| Fuente | Qué leí | Grado |
|---|---|---|
| Cerling et al. (2011), *Nature*, 476, 51-56 | El resumen, a través de la ficha de IDEAS/RePEc y de la ficha de la Universidad de Arizona. La nota de prensa de la Universidad de Utah, «6 million years of savanna». | **Solo el resumen y la nota de prensa.** No leí el artículo completo: nature.com no estaba en la lista de dominios permitidos. |
| Potts y Faith (2015), *J. Hum. Evol.*, 87, 5-20 | El resumen, en la ficha del Smithsonian (profiles.si.edu) y en Read by QxMD. | **Solo el resumen.** No pude descargar la copia de CORE (core.ac.uk bloqueado por el proxy) y el lector web no logró resumirla. |
| Potts (1998a), *AJPA*, 107(S27), 93-136 | Nada del contenido. La copia del repositorio del Smithsonian llegó como binario y la descarga directa estaba bloqueada. | **No leído.** |
| Potts (1998b), *Evol. Anthropol.*, 7(3), 81-96 | Solo los metadatos (OUCI), sin resumen. | **No leído.** |
| `dea/glosario.js` | Las tres entradas usadas, cotejadas literalmente. | Completo |

No busqué ni añadí otras referencias para respaldar afirmaciones. Lo que digo sin fuente comprobada lo marco como **conocimiento general no verificado aquí**.

## 2. Veredicto por cambio

### 2.1 Figura 1 · `fig-tres-hipotesis` (`svgTresHipotesis`) · **CONFIRMADO CON OBSERVACIONES**

- **Coherencia con el texto existente.** Los tres paneles (hábitat fijo, tendencia y variabilidad) reproducen la idea 01 de `datos.js`: «un hábitat concreto, como la sabana o el bosque, o por una tendencia única, como el enfriamiento o la aridez» frente a «la propia inestabilidad ambiental». El título, la `desc`, la lectura, «qué muestra» y «qué no muestra» son coherentes entre sí y con el dibujo. El panel de variabilidad oscila con amplitud creciente (de 6 a 47,6 unidades), como dice la `desc`.
- **Fuente.** No pude leer Potts (1998a) ni Potts (1998b). La figura cita las mismas fuentes que la idea 01 y no afirma nada que esa idea no diga ya. «Qué no muestra» declara bien que es un esquema para comparar razonamientos.
- **Observación (efecto didáctico).** El rótulo «oscilación creciente» presenta la variabilidad como un aumento continuo. Las figuras 3 y 4, en cambio, la presentan como una **alternancia** de fases altas y bajas (Potts y Faith, 2015, cuyo resumen habla de «alternating high and low climate variability»). Un alumno sin formación previa puede ver una contradicción entre la figura 1 y las figuras 3 y 4. Que Potts (1998) describiera un aumento de la variabilidad a largo plazo es **conocimiento general no verificado aquí**.

### 2.2 Figura 2 · `fig-cobertura` (`svgCobertura`) · **CONFIRMADO CON OBSERVACIONES** (con una frase **DUDOSA**, § 2.2.b)

**a) Cifras y umbrales**

| Afirmación de la figura | ¿Está en Cerling et al. (2011)? | Evidencia |
|---|---|---|
| «unos 1300 paleosuelos» | **Sí.** | Resumen: «1,300 palaeosols at or adjacent to hominin sites». La nota de prensa también da 1300 muestras de suelos fósiles. |
| «en la mayoría de los yacimientos estudiados quedó por debajo del 40 %» | **Sí.** | El resumen dice que la cobertura arbórea es «mostly less than ~40%» en la mayoría de los yacimientos y concluye «prevalence of open environments at the majority of hominin fossil sites». La nota de prensa da más del 70 % de los yacimientos por debajo del 40 %. |
| Umbral del 40 % | **Sí.** | Resumen («~40%») y nota de prensa (*woodland* por encima del 40 %). |
| Umbral del 80 % (bosque) | **Sí, pero solo en la nota de prensa.** | La nota de prensa define el bosque cerrado por encima del 80 %. El resumen no lo menciona. No leí el artículo completo para ver cómo define las categorías. |
| Cuencas del Awash y del Omo-Turkana; últimos seis millones de años | **Sí.** | Resumen. |
| Referencia de `fuentesExtra` (autores, título, 476(7358), 51-56, DOI 10.1038/nature10306) | **Sí.** | Coincide con la ficha de IDEAS/RePEc: diez autores, en el mismo orden y con las mismas iniciales. |

**Observaciones.**

1. **La barra no está a escala** (error de dibujo). Los tramos del 0 al 40 % y del 40 al 80 % miden 192 px cada uno (4,8 px por punto), pero el tramo del 80 al 100 % mide 56 px (2,8 px por punto). El rótulo «100 %» queda en x = 480, y no en x = 520 como correspondería. Como la figura rotula porcentajes, el alumnado leerá la barra como lineal.
2. **La llave no está centrada.** El pico está en x = 196 y el tramo que abarca va de 40 a 232, con su centro en 136, donde está el rótulo. Se ve en la captura. Es un defecto estético.
3. **«Una estimación medida, no un supuesto».** Es una estimación inferida de un indicador: el δ¹³C del suelo, calibrado con suelos actuales. «Medida» exagera un poco y contradice a «estimación».
4. **«En las cuencas del Awash y del Omo-Turkana predominaron los ambientes abiertos».** La fuente habla de los yacimientos con homininos y de su entorno inmediato («at or adjacent to hominin sites»), no de las cuencas en conjunto. Conviene acotarlo. La nota de prensa recoge, además, una variación del 5 % al 75 % de cobertura.
5. **Título.** «Cuántos árboles había» sugiere un recuento. La variable es una proporción de la superficie cubierta.

**b) «Tampoco contradice la variabilidad: describe el paisaje medio, no su estabilidad»** · **DUDOSO (formulación)**

- **No es de la fuente.** Ni el resumen ni la nota de prensa de Cerling et al. (2011) tratan la variabilidad, la estabilidad ni la selección por variabilidad. La nota de prensa lo confirma de forma explícita. La frase es una inferencia del autor y aparece en el pie como si derivara de la figura.
- **El razonamiento de fondo es defendible.** Una distribución de cobertura arbórea no informa por sí sola de la amplitud ni de la frecuencia de los cambios a escala orbital. Que los carbonatos de paleosuelo promedian cientos o miles de años y no registran de forma continua es **conocimiento general no verificado aquí**.
- **«Paisaje medio» es inexacto.** La figura no muestra una media, sino que la mayoría de los yacimientos queda en un intervalo (por debajo del 40 %). Los propios datos recogen diferencias entre periodos y yacimientos, como reconoce la frase anterior del mismo pie.
- **La frase es parcial.** Dice que el dato no contradice la variabilidad, pero no dice que también es compatible con la hipótesis de la sabana (hábitat fijo de la figura 1). Precisamente ese es el debate en el que Cerling et al. sitúan su resultado. El resumen empieza recordando que el papel de la sabana en la evolución de los homininos se debate desde hace casi un siglo.

### 2.3 Figura 3 · `fig-alternancia` (`svgAlternancia`) · **CONFIRMADO CON OBSERVACIONES**

- **Respaldo en Potts y Faith (2015), según el resumen.** Las interacciones entre los ciclos orbitales de la insolación definen fases alternas de alta y baja variabilidad en África oriental tropical durante los últimos 5 Ma. El modelo predice ocho eras prolongadas (de más de 192 ka) de inestabilidad intensificada. Las primeras y últimas apariciones de los grandes linajes, los conjuntos de comportamientos técnicos y las dispersiones se asocian significativamente con esos intervalos (prueba frente a un modelo nulo). Los registros de polvo del noreste de África (sondeos 721/722) y los sapropeles del Mediterráneo oriental (967A) siguen la variación predicha.
- **Dibujo.** Las fases sombreadas (x = 80-190 y 280-400) coinciden exactamente con los tramos de amplitud alta. Cuatro marcas caen dentro y una fuera, como dicen la `desc` y la lectura. «Qué no muestra» separa bien la coincidencia de la causa. Es coherente con la nota epistemológica de la página.
- **Observaciones.** (i) La leyenda omite las dispersiones, que la fuente también asocia con las fases de alta variabilidad. Es una omisión menor y no un error. (ii) «La curva es el clima» es vago: conviene decir que representa un indicador del clima. (iii) En el esquema, las fases cambian de golpe; en la figura 4, la amplitud cambia de forma gradual. Conviene avisarlo para que el alumnado no lo lea como contradicción.

### 2.4 Figura 4 · `fig-orbital` (`svgOrbital`) · **ERRÓNEO (rótulo mal situado)**; el contenido, **CONFIRMADO CON OBSERVACIONES**

- **Error de dibujo.** El rótulo «envolvente estrecha: poca variación» está en x = 380, que es justo un **máximo** de la envolvente. Con la fórmula del código, e = 48 en x = 140 y en x = 380, y e = 14 en x = 20, 260 y 500. La figura señala, por tanto, como «estrecha» la zona más ancha. Se ve en la captura. Para una figura cuyo único fin es enseñar a leer la envolvente, el error es didácticamente grave.
- **Contenido.** El resumen de Potts y Faith (2015) respalda que las fases alternas resultan de la **interacción de los ciclos orbitales de la insolación**. No nombra la excentricidad ni la precesión, de modo que el detalle concreto (un ciclo corto cuya amplitud modula un ciclo largo) **no lo he comprobado en el texto completo**. Es la descripción habitual de la modulación de la precesión por la excentricidad (**conocimiento general no verificado aquí**). La figura no nombra esos ciclos ni da periodos, así que no dice más que la fuente. «Qué no muestra» declara bien la duración y la respuesta regional.
- **Observaciones.** (i) «Insolación», en el uso común, significa ‘golpe de calor’. El alumnado sin formación necesita una glosa, y el glosario del Atlas no tiene esa entrada. (ii) La lectura no dice que la envolvente es la línea discontinua. (iii) Pasar de «la insolación varía mucho» a «el clima varía mucho» es la premisa del modelo, que los autores contrastan con registros. Se acepta así en un esquema.

### 2.5 Figura 5 · `fig-conservacion` (`svgConservacion`) · **DUDOSO (atribución)**

- **Contenido.** Que los ambientes con sedimentación (orillas de lago, llanuras de inundación) conserven mejor los restos que las zonas de erosión es correcto como **tafonomía general de manual (conocimiento general no verificado aquí)**. Es coherente con la idea 03 de `datos.js`, que ya cita a Potts (1998a) para la idea general del sesgo.
- **Atribución.** No he podido leer Potts (1998a). No puedo confirmar que ese artículo trate el contraste concreto entre la ladera y la orilla del lago. La nota «Esquema ilustrativo» y la cita de Potts (1998a) como única fuente presentan el dibujo como si saliera de ese artículo. En la vista Métodos, la figura de tafonomía declara «secuencia de manual»; aquí falta esa misma cautela.
- **Observaciones.** (i) «Ladera seca» añade un rasgo climático que el argumento no necesita: lo que decide la conservación es que la zona sea de erosión o de sedimentación, no que sea seca. Una ladera húmeda también se erosiona. (ii) El título dice «El ambiente decide», mientras que la idea 03 dice «condiciona». «Decide» personifica y endurece la afirmación. (iii) El hueso «conservado» aparece bajo el agua, en el lodo del fondo, y no en la orilla. Es aceptable, pero el rótulo dice «Orilla de un lago».

### 2.6 `glosario-contextual.js` (`'clima.html'`) · **CONFIRMADO**

- Las tres claves (`sabana`, `sedimento lacustre` e `isótopos estables`) existen en `dea/glosario.js`. Se muestran sus definiciones literales, sin redactar nada nuevo. La prueba automática lo confirma.
- En el navegador se marcan «sabana» (idea 01), «sedimentos lacustres» (idea 02) e «isótopos del carbono» (pie de la figura 2). El orden de carga (`glosario.js` antes de `glosario-contextual.js`) es correcto.
- **Observación.** «Paleosuelo», «insolación» y «envolvente» no tienen entrada en el glosario del Atlas, así que esta capa no puede definirlos, y son los términos que más pueden bloquear a este alumnado. El mecanismo de los isótopos (plantas C3 frente a C4) tampoco se explica, aunque «C3» y «C4» sí están en el glosario.

### 2.7 `guia.js` (cuarta tarea) · **CONFIRMADO CON OBSERVACIONES**

- La numeración es correcta: las figuras se numeran por su orden en la página, de modo que la 1 es `fig-tres-hipotesis` y la 2 es `fig-cobertura`. Trata de usted.
- **Observaciones.** (i) El pie de la figura 2 ya da la respuesta («Tampoco contradice la variabilidad…»), así que la tarea queda casi cerrada. (ii) Solo pregunta por la refutación de la variabilidad y no por el posible apoyo a la hipótesis de la sabana, que es la lectura ingenua más probable. (iii) La guía pasa de tres a cuatro tareas, pero mantiene «15 minutos».

### 2.8 `clima.html` y `figuras.css` · **CONFIRMADO** (sin contenido científico)

Solo añaden la hoja de estilos y los tres scripts, y las clases de dibujo. El comentario sustituido en `figuras.css` amplía el anterior sin cambiar el código.

## 3. Riesgos y regresiones

- **Regresiones: no se detectan.** El diff solo añade contenido; la única línea cambiada en `guia.js` es la coma que separa la nueva tarea. No toca identificadores, enlaces, DOI, nombres propios ni código existentes. Los DOI de las fuentes de `datos.js` no cambian. Los identificadores de los SVG (`fig-…-svg-t`, `-d`, `-fl`) son únicos: no hay duplicados en la página. La vista Métodos sigue igual. La consola no da errores. Las pruebas pasan.
- **Riesgo didáctico principal.** La figura 4 rotula al revés una de sus dos zonas (§ 2.4).
- **Riesgo de exactitud.** La figura 2 rotula porcentajes en una barra que no está a escala (§ 2.2).
- **Riesgo de atribución.** El pie de la figura 2 presenta una inferencia propia como parte de lo que muestra la figura (§ 2.2.b), y la figura 5 atribuye a Potts (1998a) un esquema que no he podido verificar en él (§ 2.5).
- **Riesgo de confusión.** La figura 1 dibuja una variabilidad «creciente» y las figuras 3 y 4, una variabilidad «alterna».
- **Lengua.**
  - RAE: «1300» va sin espacio, como corresponde a un número de cuatro cifras. «%» va con espacio en todos los casos («0 %», «40 %», «entre 40 y 80 %»). Hay tratamiento de usted en las consignas («Compare», «Observe», «Justifique»).
  - Ninguna figura tiene nombres científicos que exijan cursiva.
  - Los títulos de revista de `fuentesExtra` (*Nature*) se muestran en redonda, porque `esc()` impide el marcado. Es el mismo comportamiento que el resto de las citas del recorrido (Chen et al., 2020, y `datos.js`), así que no es una regresión.
  - El espacio antes de «%» es un espacio normal, no de no separación. En la lectura de la figura 2, «40 %» puede partirse a final de línea. El repositorio no usa espacios de no separación en ningún otro sitio, así que lo anoto solo como observación.
- **Bibliografía.** Cerling et al. (2011) solo figura en `fuentesExtra`: no está en `fuentes` de `datos.js` ni en `BIBLIOGRAFIA.md`. Sigue el precedente de Chen et al. (2020) y no es un error, pero la referencia no aparecerá en las listas generales.

## 4. Recomendaciones (texto de sustitución)

**R1 · Figura 4, rótulo mal situado (bloqueante).** En `svgOrbital`, sustituir:

```
'<text x="380" y="196" text-anchor="middle" class="f-peq f-suave">envolvente estrecha: poca variación</text>' +
```

por:

```
'<text x="260" y="52" text-anchor="middle" class="f-peq f-suave">envolvente estrecha: poca variación</text>' +
```

En x = 260 la envolvente es mínima (e = 14). En y = 52 el rótulo no toca la curva: la envolvente nunca sube por encima de y = 62. Lo comprobé renderizando una copia temporal fuera del repositorio. Si se prefiere mantener el rótulo en x = 380, hay que cambiar la fase de la envolvente, y entonces habría que mover también el rótulo «ancha».

Lectura propuesta: «La curva rápida es la insolación, es decir, la energía del Sol que llega a una latitud, que cambia con un ciclo orbital corto. La línea discontinua, la envolvente, marca su amplitud y sigue un ciclo más largo: cuando se ensancha, el clima varía mucho; cuando se estrecha, poco.»

**R2 · Figura 2, escala de la barra.** Pasar a 4,4 px por punto (lo comprobé renderizando una copia temporal):

```
'<path d="M40 70 q0 -12 12 -12 H116 q12 0 12 -12 q0 12 12 12 H204 q12 0 12 12" class="f-llave"/>' +
'<text x="128" y="30" text-anchor="middle" class="f-rot f-acento f-neg">la mayoría de los yacimientos</text>' +
'<rect x="40" y="84" width="176" height="44" class="f-abierto"/>' +
'<rect x="216" y="84" width="176" height="44" class="f-arbolado"/>' +
'<rect x="392" y="84" width="88" height="44" class="f-bosque"/>' +
'<rect x="40" y="84" width="440" height="44" class="f-contorno"/>' +
'<text x="128" y="112" text-anchor="middle" class="f-rot f-neg">abierto</text>' +
'<text x="304" y="112" text-anchor="middle" class="f-rot f-neg">arbolado</text>' +
'<text x="436" y="112" text-anchor="middle" class="f-peq f-sobre f-neg">bosque</text>' +
'<text x="40" y="150" text-anchor="middle" class="f-peq">0 %</text>' +
'<text x="216" y="150" text-anchor="middle" class="f-peq">40 %</text>' +
'<text x="392" y="150" text-anchor="middle" class="f-peq">80 %</text>' +
'<text x="480" y="150" text-anchor="middle" class="f-peq">100 %</text>' +
```

Esto corrige también la llave, que queda centrada en x = 128.

**R3 · Figura 2, pie.**

- Título: «Un dato de los paleosuelos: cuánta cubierta de árboles había donde vivieron los homininos».
- Lectura: «La barra va de un paisaje sin árboles (0 %) a un bosque cerrado (100 %). Los paleosuelos son suelos antiguos enterrados en los sedimentos. Sus isótopos del carbono permiten estimar la cobertura arbórea, porque los árboles y los arbustos (plantas C3) y las gramíneas tropicales (plantas C4) dejan en el suelo proporciones distintas de carbono-13. En la mayoría de los yacimientos estudiados, la cobertura quedó por debajo del 40 %: predominaban los paisajes abiertos.»
- Qué muestra: «Una estimación basada en mediciones, no un supuesto: en la mayoría de los yacimientos con homininos de las cuencas del Awash y del Omo-Turkana predominaron los ambientes abiertos a lo largo de los últimos seis millones de años.»
- Qué no muestra: «Las diferencias entre periodos y entre yacimientos, que las hubo, ni los ambientes de otras regiones de África. Tampoco permite, por sí solo, elegir entre las hipótesis de la figura 1: indica qué paisaje predominaba en la mayoría de los yacimientos, no cuánto cambiaba ese paisaje de un milenio a otro.»
- Nota: «Umbrales tomados de la fuente; barra sin datos de yacimientos concretos. La relación con las hipótesis de la figura 1 es una lectura del Atlas, no de la fuente.»

Opcional: añadir `[/plantas C4/, 'C4']` y `[/plantas C3/, 'C3']` a `glosario-contextual.js`; las dos entradas existen en `dea/glosario.js`.

**R4 · Figura 5, atribución y rótulos.**

- Título: «El ambiente condiciona qué se conserva».
- En el SVG: «Ladera» en vez de «Ladera seca». En la `desc`: «A la izquierda, una ladera donde la erosión arrastra los huesos…».
- Nota: «Esquema ilustrativo de manual: contraste entre una zona de erosión y una de sedimentación. La fuente citada respalda la idea general del bloque, no este dibujo concreto.»

**R5 · Figura 1, coherencia con las figuras 3 y 4.** Añadir al final de «qué no muestra»: «La oscilación creciente resume la propuesta de 1998; Potts y Faith (2015) la precisan como una alternancia de fases de alta y baja variabilidad (figuras 3 y 4).» Otra opción es cambiar el rótulo del panel a «oscilación amplia» y ajustar la `desc`.

**R6 · Figura 3, pie.**

- Lectura: «La curva representa un indicador del clima: oscila poco en unos tramos y mucho en otros (sombreados). Los triángulos son cambios evolutivos o técnicos; la mayoría cae en las fases sombreadas, pero no todos. Para simplificar, el esquema dibuja cambios de fase bruscos; en realidad, la amplitud cambia de forma gradual (figura 4).»
- Opcional: en la leyenda, «aparición o desaparición de un linaje, innovación técnica o dispersión».

**R7 · Guía, cuarta tarea.** «Observe las figuras 1 y 2: si en la mayoría de los yacimientos predominaba el paisaje abierto, ¿apoya eso la hipótesis de la sabana o refuta la de la variabilidad? Justifique la respuesta distinguiendo entre el paisaje que predominaba y cuánto cambiaba con el tiempo.» Valorar también pasar de «15 minutos» a «20 minutos».

**R8 · Comprobación pendiente.** Antes de la revisión experta (D5), cotejar con el texto completo: (a) en Potts y Faith (2015), que el modelo es la modulación de la precesión por la excentricidad; (b) en Potts (1998a), el tratamiento del sesgo de conservación; (c) en Cerling et al. (2011), la definición de las categorías por encima del 40 % y del 80 %.

## 5. Límites

- No leí ninguna de las cuatro fuentes completa. De Cerling et al. (2011) y de Potts y Faith (2015) leí solo el resumen, y de Cerling, además, la nota de prensa. De Potts (1998a) y Potts (1998b) no leí nada del contenido. Los veredictos sobre la figura 1 y la figura 5 descansan en su coherencia con `datos.js` y en conocimiento general que marco como no verificado.
- El umbral del 80 % lo confirmo solo por la nota de prensa de la Universidad de Utah, no por el artículo.
- Revisé el aspecto visual en el tema que aplica el recorrido (oscuro) y a 1100 px y 390 px de ancho. No hice una auditoría de contraste ni de lector de pantalla.
- Soy otro modelo de IA, con los mismos límites de acceso que el autor. No sustituyo a la revisión experta (D5) ni al piloto con el alumnado.
- No modifiqué ningún archivo del repositorio, no hice commits ni comenté en GitHub. Las copias corregidas para comprobar R1 y R2 se generaron en `/tmp/datador/`, fuera del repositorio.

### Fuentes consultadas en la web

- IDEAS/RePEc, ficha de Cerling et al. (2011): https://ideas.repec.org/a/nat/nature/v476y2011i7358d10.1038_nature10306.html
- University of Arizona, ficha de Cerling et al. (2011): https://experts.arizona.edu/en/publications/woody-cover-and-hominin-environments-in-the-past-6-million-years/
- University of Utah, nota de prensa «6 million years of savanna»: https://archive.unews.utah.edu/news_releases/6-million-years-of-savanna/
- Smithsonian, ficha de Potts y Faith (2015): https://profiles.si.edu/display/sro_137181
- Read by QxMD, resumen de Potts y Faith (2015): https://read.qxmd.com/read/26315724/alternating-high-and-low-climate-variability-the-context-of-natural-selection-and-speciation-in-plio-pleistocene-hominin-evolution
- OUCI, metadatos de Potts (1998b): https://ouci.dntb.gov.ua/works/4YYYpq34

---

## Respuesta del Excavador (añadida después del informe)

Se aplicaron todas las recomendaciones antes de abrir la PR:

- **R1, figura 4 (bloqueante):** el rótulo «envolvente estrecha» se mueve a x = 260 y = 52, sobre el mínimo de la envolvente, y la lectura explica qué son la insolación y la envolvente. Lo comprobé en el navegador.
- **R2, figura 2:** la barra queda a escala (4,4 px por punto) y la llave se centra en el tramo del 0 al 40 %.
- **R3, figura 2:** se aplican el título, la lectura (qué es un paleosuelo y por qué los isótopos del carbono distinguen C3 de C4), «qué muestra», «qué no muestra» y la nota propuestos. Se retira la frase DUDOSA sobre la variabilidad y se declara que relacionar el dato con las hipótesis de la figura 1 es una lectura del Atlas. El glosario contextual marca además «plantas C3» y «plantas C4».
- **R4, figura 5:** el título pasa a «condiciona», «Ladera» sustituye a «Ladera seca» y la nota declara que el dibujo es de manual y que la fuente respalda la idea general, no el esquema.
- **R5, figura 1:** «qué no muestra» enlaza la oscilación creciente de 1998 con la alternancia de fases de Potts y Faith (2015).
- **R6, figura 3:** la lectura indica que el esquema simplifica los cambios de fase. La ampliación opcional de la leyenda no se aplica.
- **Límite que queda:** Potts (1998a, 1998b) no se pudo leer. Cerling et al. (2011) y Potts y Faith (2015) solo se leyeron en resumen. El umbral del 80 % procede de la nota de prensa de la Universidad de Utah.
