# Verificación independiente · PR 73 (figuras didácticas y glosario contextual de `metodos.html`)

**Datador** · 16-12-2026 · Verificación de solo lectura conforme a `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. No he visto el razonamiento del autor ni el informe del Estratígrafo.

## 1. Alcance y método

**Revisado (diff completo, 655 líneas):**
- `atlas/recorrido/figuras.js`: seis figuras SVG. He revisado el título, la `desc`, el texto dibujado, la lectura, «qué muestra», «qué no muestra», la nota y las fuentes de cada una.
- `atlas/recorrido/glosario-contextual.js`: diez emparejamientos entre término y entrada.
- `atlas/recorrido/guia.js`: una tarea nueva.
- `atlas/recorrido/metodos.html`: una hoja de estilo y tres scripts.
- `atlas/recorrido/figuras.css` y `tests/test_figuras_recorrido.py`, solo para buscar regresiones. La CSS no altera contenido.

**Contexto leído en el repositorio:**
- `metodos.html` completo.
- El objeto `fuentes` y el bloque `metodos` de `atlas/recorrido/datos.js`.
- Las entradas de `dea/glosario.js` que se emparejan y las que podrían emparejarse.
- La guía de `metodos.html` en `guia.js`, incluida la pregunta de autoevaluación de 1,8 Ma.
- Los tokens de color de `assets/paleobot-base.css`: claro, oscuro e impresión.

**Comprobaciones ejecutadas:**
- `tests/test_figuras_recorrido.py`: 4/4 superadas con Node 22. He borrado el archivo de caché que generó mi ejecución, que git ignora.
- No he ejecutado `verificar_repo.py` ni `verificar_publicacion.py`, porque escriben informes en disco.
- No hay jsdom, así que no he renderizado la página. He deducido a mano dónde se marca cada término, siguiendo el orden del documento y los filtros de `marcar()`.

**Fuentes contrastadas.** Todas las consultas pasaron por una herramienta que devuelve un resumen del texto con citas literales, no el documento íntegro. No he leído ningún artículo completo con mis propios ojos.

| Fuente | Acceso | Qué se comprobó |
|---|---|---|
| WoldeGabriel et al. (2009), *Science*, 326, 65e1-65e5 | Texto completo en OSTI (osti.gov/servlets/purl/971297), mediante resumen con citas | El miembro de Aramis, con *Ar. ramidus*, está «sandwiched between two volcanic tuffs»: GATC, debajo, con 4,419 ± 0,068 Ma, y DABT, encima, con 4,416 ± 0,031 Ma (Ar/Ar). |
| Blasco (2022), *Scientific Reports*, 12, 7112 | Texto completo en PMC9068891, mediante resumen con citas | Es un **editorial de presentación de una colección**. Define la tafonomía según Efremov («transition from the biosphere to the lithosphere») y enumera agentes (humanos, carnívoros, roedores, agua, soluciones geoquímicas, desprendimientos). Cita un estudio que clasifica marcas de corte, de dientes y de pisoteo con un 92 % de acierto. **No** aparecen la palabra «equifinality» ni una secuencia de etapas (descomposición, fosilización, hallazgo). |
| Green et al. (2010), *Science*, 328, 710-722 | PDF completo (web.stanford.edu), mediante resumen con citas | Los neandertales comparten más variantes con los euroasiáticos que con los africanos subsaharianos (San, yoruba). Proponen flujo génico de los neandertales hacia los antepasados de los no africanos, anterior a la divergencia entre europeos, asiáticos orientales y papúes, con un 1-4 % del genoma. Los autores **no descartan** otra explicación: una subestructura antigua de las poblaciones de África. |
| Deino, Renne y Swisher (1998), *Evol. Anthropol.*, 6(2), 63-75 | **No accesible.** No encontré el resumen ni el texto. | Solo el título, que confirma el tema: el 40Ar/39Ar en paleoantropología y arqueología. |
| Chen et al. (2020), *Cell*, 180(4), 677-687.e16 | Ficha y resumen (collaborate.princeton.edu) | Hay más ascendencia neandertal en individuos africanos de lo que se pensaba, debida en parte a migraciones de vuelta a África. Lo uso solo como contexto para una recomendación. |

## 2. Veredicto por cambio

### Figura 1 · Horquilla entre tobas (`fig-horquilla`): CONFIRMADO CON OBSERVACIONES

- **Exactitud.** La lógica es correcta. Toba A, debajo y de 1,8 Ma, da la edad máxima; toba B, encima y de 1,5 Ma, da la edad mínima. El dibujo, la `desc`, la lectura, la llave y las etiquetas «edad mínima» y «edad máxima» coinciden. También coinciden con la pregunta de autoevaluación que ya existía en `guia.js` (1,8 Ma debajo = edad máxima) y con las definiciones del glosario.
- **Atribución.** Citar a **WoldeGabriel et al. (2009)** es **correcto y está comprobado**: Aramis es un caso real de fósiles entre dos tobas datadas por Ar/Ar. Un matiz que puede servir en clase: allí las dos fechas son casi idénticas y la horquilla resulta muy estrecha. La de **Deino et al. (1998)** es verosímil, porque una revisión del 40Ar/39Ar en paleoantropología trata necesariamente la datación de tobas que acotan fósiles. Sin embargo, **no he podido comprobarla en el texto**.
- **«Qué no muestra».** La frase «la bioturbación o el transporte de restos, que pueden romper el orden de las capas» no es precisa. El transporte o la bioturbación sacan un resto de su nivel o mezclan materiales, pero no alteran el orden de las capas. Lo que puede invertir ese orden son los pliegues y las fallas.
- **Sintaxis.** La frase «Tampoco fecha el hueso: fecha las rocas que lo rodean» cambia de sujeto: pasa de la figura al método.
- **Lengua.**
  - En «… que dan dos niveles volcánicos datados, que es lo que suelen fechar…» se encadenan dos relativos y el antecedente queda ambiguo.
  - La `desc` dice «sedimentos antiguos» y «recientes», pero el dibujo dice «anteriores» y «posteriores».
  - «Ma» aparece en el dibujo sin desarrollar. La `desc` sí lo desarrolla, pero la ve solo el lector de pantalla.
- **Efecto didáctico.** Bueno: las cifras se declaran hipotéticas en el dibujo y en la nota. Sin embargo, el alumnado no conoce la palabra «toba» y no se marca con el glosario, aunque existe la entrada «tobas volcánicas».

### Figura 2 · Reloj radiactivo (`fig-reloj`): CONFIRMADO CON OBSERVACIONES

- **Exactitud.** La serie 100 %, 50 %, 25 %, 12,5 % y 6,25 % es correcta. También es correcta la idea de que la proporción entre el isótopo original y el resultante mide el tiempo. Es conocimiento de manual y coincide con el texto de `datos.js`. La nota lo declara genérico y sin escala.
- **Atribución a Deino et al. (1998).** Es aceptable para el principio general, pero no la he comprobado. Matiz de manual: el potasio-40 se transforma en argón-40 y en calcio-40, y el 40Ar/39Ar no mide directamente la razón entre el isótopo original y el resultante. La figura simplifica, cosa legítima, pero no lo dice.
- **Efecto didáctico de «la parte de color intenso…».** En el tema claro funciona: verde oscuro #3d5a3a frente a verde pálido #e2e9dc. **En el tema oscuro, la parte «suave» (`--acento-suave`, #2a3a2b) casi no se distingue del fondo del lienzo (`--superficie`, #243026).** El alumno vería barras medio vacías y podría pensar que el isótopo resultante desaparece. Además, la parte «suave» del oscuro es más oscura, no más clara. Distinguir solo por el color tampoco ayuda a quien no percibe bien los colores. **Arreglo recomendado:** indicar también la posición de cada parte, porque el isótopo original siempre queda abajo.
- **Lengua.** Correcta: coma decimal, espacio antes de «%», «periodo» como en el resto del recorrido, que no usa «período», y «semidesintegración».

### Figura 3 · De la muerte al hallazgo (`fig-tafonomia`): CONFIRMADO CON OBSERVACIONES

- **Exactitud.** La secuencia muerte, descomposición, transporte, enterramiento, fosilización y hallazgo es un esquema de manual correcto, y «qué no muestra» la matiza bien: no todos los restos pasan por todas las etapas ni en el mismo orden. Detalles:
  - En la caja 2, «los carroñeros dispersan los huesos» se afirma como si ocurriera siempre. Debería decir «pueden dispersar».
  - En la caja 6, «la erosión lo expone» usa un pronombre singular sin antecedente claro, mientras la caja 4 habla de «los restos».
  - Falta la meteorización o exposición en superficie. Es una omisión aceptable en un esquema, no un error.
- **Atribución a Blasco (2022): débil.** El editorial define la tafonomía (Efremov) y enumera agentes, pero **no describe esta secuencia de etapas**. La figura no dice más de lo que es conocimiento de manual, pero sí más de lo que contiene la fuente citada.

### Figura 4 · Equifinalidad (`fig-equifinalidad`): CONFIRMADO CON OBSERVACIONES

- **Exactitud.** Es correcto que el pisoteo puede producir estrías parecidas a las marcas de corte, y que para distinguirlas hacen falta la forma de la marca, su posición y el conjunto. Coincide con `datos.js`. Blasco (2022) respalda **indirectamente** la idea: cita la clasificación experimental de marcas de corte, de dientes y de pisoteo. Sin embargo, **no usa el término «equifinalidad»**. Esa atribución ya estaba en `datos.js` antes de esta PR.
- **Matiz.** «A simple vista no se distinguen» (`desc`) es aceptable. Con microscopio, muchas sí se distinguen, y la figura no lo contradice.
- **Lengua.** Correcta.

### Figura 5 · Flujo génico (`fig-flujo`): CONFIRMADO CON OBSERVACIONES

- **Exactitud frente a Green et al. (2010): correcta en lo esencial.** El árbol se divide en neandertales y *H. sapiens*, y *H. sapiens* se divide después en poblaciones africanas y no africanas. La flecha va del linaje neandertal a la rama no africana, después de su separación de la africana. Es justo lo que proponen los autores.
- **Dice algo más que la fuente:**
  1. La `desc` afirma «el flujo génico que **documentó** el genoma neandertal». Green et al. lo proponen como la explicación más probable, pero no descartan la subestructura africana. Hoy es consenso, pero esta figura solo cita ese artículo.
  2. Green et al. compararon genomas **actuales**. Habría que decir «los antepasados de las poblaciones actuales no africanas».
  3. El título, «Lo que el ADN antiguo ve y la morfología no», es absoluto. Desde la morfología ya se había propuesto la hibridación, aunque sin consenso.
- **Efecto didáctico (alumnado del DEA).** El esquema puede leerse como si las poblaciones africanas no tuvieran ninguna ascendencia arcaica. Trabajos posteriores han detectado ascendencia neandertal en individuos africanos, en parte por migraciones de vuelta (Chen et al., 2020). «Otros episodios de mezcla», en «qué no muestra», lo cubre solo en parte. Para un diploma de estudios africanos conviene decirlo de forma explícita.
- **Lengua.** *Homo sapiens* va en cursiva en la lectura (`<em>`) y en el SVG (`font-style="italic"`). «Neandertales» va en minúscula, como corresponde. Correcta.

### Figura 6 · Convergencia (`fig-convergencia`): CONFIRMADO CON OBSERVACIONES

- **«¿Qué parentesco?» puede confundir.** Para un alumnado de estudios africanos con formación en ciencias sociales, «parentesco» evoca enseguida el **parentesco social**: los sistemas de parentesco, un concepto central de la antropología. `datos.js` formula la pregunta del ADN como «¿Qué relaciones genéticas hubo entre las poblaciones?». La `desc` repite «qué parentesco hubo entre poblaciones».
- «Muestra: la idea de convergencia **con que se cierra** la nota epistemológica»: es inexacto. La nota expone la convergencia en su parte central y se cierra con «hipótesis sujeta a revisión».
- **Efecto didáctico.** Tres cajas que convergen pueden sugerir que siempre se dispone de los tres métodos. La guía misma pide explicar por qué el ADN antiguo solo existe para una pequeña parte del corpus. Conviene decirlo en «qué no muestra».
- La fuente («Elaboración propia a partir de este bloque») es adecuada.

### Tarea nueva de `guia.js`: CONFIRMADO CON OBSERVACIONES

- La respuesta es correcta y está en la figura: la toba A da la edad máxima y la toba B, la mínima. La numeración «figura 1» coincide con el orden de montaje.
- «Regla de la superposición» no es el término habitual, que es «principio de superposición (de los estratos)». Además, solo aparece aquí en todo el repositorio.
- **Efecto didáctico.** El dibujo ya rotula «edad mínima» y «edad máxima» junto a cada toba, de modo que la primera pregunta se responde copiando. El esfuerzo está solo en el «por qué».
- El tiempo orientativo sigue en 20 minutos con una tarea más. Es un detalle menor.

### Glosario contextual

| Término en el texto → entrada | Dónde se marca (deducido) | Veredicto |
|---|---|---|
| potasio-argón (K-Ar) → `K-Ar` | «En qué consiste» de la datación | CONFIRMADO |
| argón-argón (40Ar/39Ar) → `Ar-Ar` | ídem | CONFIRMADO |
| resonancia de espín electrónico (ESR) → `ESR` | «Sus límites» de la datación | CONFIRMADO |
| equifinalidad → `equifinalidad tafonomica` | «Sus límites» de la tafonomía | CONFIRMADO CON OBSERVACIONES: el lema se muestra como «**Equifinalidad tafonomica.**», sin tilde. El error viene del glosario de origen, pero esta capa lo enseña ahora en el recorrido. |
| flujo génico → `flujo génico` | «Qué aporta» del ADN | CONFIRMADO |
| ADN antiguo → `ADN antiguo` | **título de la figura 5**, porque los `h2` se excluyen | CONFIRMADO. Detalle visual: la definición se abre dentro del título, en negrita. |
| superposición → `estratigrafía` | «Qué muestra» de la figura 1 | **DUDOSO** (véase abajo) |
| edad máxima → `edad máxima` | lectura de la figura 1 | CONFIRMADO: «no puede ser más antiguo que…» es correcto. |
| edad mínima → `edad mínima` | ídem | CONFIRMADO |
| bioturbación → `bioturbación` | «Qué no muestra» de la figura 1 | CONFIRMADO |

**Superposición → estratigrafía (DUDOSO).** Quien pulsa «superposición» ve «**Estratigrafía.** Estudio de la superposición, composición y relaciones de capas…». Ese recuadro:
1. presenta otro término como si fuera el pulsado y puede hacer creer que ambos significan lo mismo;
2. define «estratigrafía» usando la propia palabra «superposición», así que es circular;
3. no explica el principio de superposición, que es justo lo que pide la tarea nueva.

La regla del PR de no redactar definiciones impide añadir una entrada nueva aquí. Lo más prudente es retirar el emparejamiento, porque la lectura de la figura 1 ya explica el principio.

## 3. Riesgos o regresiones

- **Ninguna regresión detectada:**
  - El diff no modifica DOI, identificadores ni textos de `datos.js`.
  - `guia.js` solo añade una línea.
  - `metodos.html` añade una hoja y tres scripts, después del script que dibuja los métodos, así que las anclas ya existen al montar.
  - `../../dea/glosario.js` existe, y `dea/` forma parte de lo publicado según `verificar_publicacion.py`.
  - Los identificadores de los SVG y de las definiciones (`<id>-svg-t`, `-fl`, `-toba`, `pb-def-N`) son únicos.
  - Las citas usan el mismo `doiHref` que la página, así que el DOI de Deino, con `<` y `>`, se codifica igual que antes.
  - La prueba nueva pasa.
- **Riesgo visual que afecta al contenido:** en el tema oscuro, la parte «suave» de la figura 2 queda casi invisible (§ 2, figura 2).
- **Riesgo de atribución:** las figuras 3 y 4 citan a Blasco (2022), un editorial que no contiene la secuencia de etapas ni el término «equifinalidad». No es falso, pero una revisión experta (D5) podría señalarlo.
- **Pendiente de comprobar en un navegador:** que no se recorte el texto del SVG en el borde derecho («1,5 y 1,8 Ma», «edad del fósil»). Lo he calculado a mano y debería caber, pero depende de la fuente.

## 4. Recomendaciones (con texto de sustitución)

Ordenadas por prioridad. La 1 y la 2 resuelven el DUDOSO y la confusión con el parentesco. Las demás son observaciones que no bloquean.

1. **Glosario contextual.** Retirar el emparejamiento DUDOSO y marcar «tobas», cuya entrada ya existe en el glosario.
   - Quitar: `[/superposición/, 'estratigrafía'],`
   - Añadir: `[/tobas/, 'tobas volcánicas'],` (primera aparición: lectura de la figura 1, «entre dos tobas datadas»).

2. **Figura 6.** Sustituir «parentesco» para no confundirlo con el parentesco social.
   - Caja: `'¿qué parentesco?'` → `'¿qué relación genética?'`. Compruebe en el navegador que cabe en la caja de 150 px. Si no cabe, use `'¿qué linajes?'`.
   - `desc`: «ADN antiguo, que responde qué parentesco hubo entre poblaciones» → «ADN antiguo, que responde qué relaciones genéticas hubo entre poblaciones».
   - `muestra`: «La idea de convergencia que expone la nota epistemológica del comienzo de este bloque.»
   - `noMuestra`: «Que en la práctica también intervienen la anatomía comparada, la geología o la arqueología, ni que pocas veces se dispone de los tres métodos para un mismo resto: el ADN antiguo, por ejemplo, solo se conserva en contextos favorables.»

3. **Figura 1.**
   - `muestra`: «La lógica de la superposición y la horquilla de edad que proporcionan dos niveles volcánicos datados. Esos niveles son los que suelen fechar el potasio-argón y el argón-argón.»
   - `noMuestra`: «El margen de error de cada fecha ni los procesos que pueden alterar la secuencia: la bioturbación o el transporte pueden sacar un resto del nivel en que se depositó, y los pliegues o las fallas pueden invertir el orden de las capas. Recuerde, además, que el método no fecha el hueso, sino las tobas que lo encierran.»
   - `desc`: cambiar «sedimentos antiguos» por «sedimentos anteriores» y «sedimentos recientes» por «sedimentos posteriores».
   - Pie del dibujo: `'Esquema ilustrativo · valores hipotéticos'` → `'Esquema ilustrativo · valores hipotéticos · Ma: millones de años'`.

4. **Figura 2.** Indicar la posición de cada parte, para que la lectura no dependa del color.
   - `lectura`: «Cada barra es la misma muestra en un momento distinto. La parte inferior, de color intenso, es el isótopo original que queda; la superior, de color suave, es el isótopo resultante, que se ha ido acumulando. En cada periodo se desintegra la mitad de lo que quedaba.»
   - `desc`: añadir «El isótopo original ocupa la parte inferior de cada barra.»
   - En la CSS, que está fuera del alcance de contenido, dar a `.f-hijo` un relleno distinguible del fondo en el tema oscuro, o una trama.
   - Opcional, en `noMuestra`: «… ni que algunos isótopos, como el potasio-40, se transforman en más de un producto.»

5. **Figura 3, texto del SVG.**
   - Caja 2: `'dispersan los huesos'` → `'pueden dispersar huesos'`.
   - Caja 6: `'la erosión lo expone;'` → `'la erosión los expone;'`.
   - Fuente: mantener a Blasco (2022) y añadir a la nota «Secuencia de manual; Blasco (2022) presenta la disciplina y sus agentes.». Otra opción es buscar una referencia de manual con DOI comprobado.

6. **Figura 5.**
   - `titulo`: «Lo que el ADN antiguo detecta mejor que la morfología: el flujo génico».
   - `lectura`, segunda frase: «El ADN antiguo permitió detectar ese paso de los neandertales a los antepasados de las poblaciones actuales de <em>Homo sapiens</em> no africanas.»
   - `desc`: «… el flujo génico que **propuso** el borrador del genoma neandertal».
   - `noMuestra` (recomendado para el DEA): «Las fechas, la proporción de genes heredada ni otros episodios de mezcla, como la ascendencia neandertal detectada después en poblaciones africanas, debida en parte a migraciones de vuelta a África.»
   - Si se adopta este último texto, hay que citar a Chen et al. (2020), *Cell*, 180(4), 677-687.e16. **El DOI y la lista de autores no están comprobados en esta sesión:** verifíquelos antes de añadir la referencia a `datos.js`.

7. **Tarea de `guia.js`.** Usar el término normal y añadir un paso de transferencia que no se responda copiando el dibujo:
   «Observe la figura 1: ¿qué toba da la edad máxima del fósil y cuál la mínima? Justifíquelo con el principio de superposición. ¿Qué podría afirmar de la edad del fósil si solo estuviera datada la toba A?»
   Respuesta: solo que tiene menos de 1,8 Ma, es decir, una edad máxima sin edad mínima. Valore subir el tiempo orientativo a 25 minutos.

8. **Lema sin tilde.** Corregir «equifinalidad tafonomica» en el glosario de origen (`atlas/assets/js/00-core/002-script.js`) y regenerar `dea/glosario.js`, que no se edita a mano. Eso queda fuera de esta PR y afecta también a otras entradas sin tilde, como «tafonomica», «arqueoestratigrafia» o «bioestratigrafia». Si no se hace ahora, `glosario-contextual.js` podría admitir una etiqueta visible distinta del lema, sin tocar la definición.

## 5. Límites

- Soy otro modelo de IA. Todas las fuentes las leí mediante resúmenes con citas literales generados por una herramienta, no en lectura íntegra directa. **No pude acceder a Deino, Renne y Swisher (1998)**: su atribución en las figuras 1 y 2 queda sin comprobar.
- No he renderizado la página: no hay navegador ni jsdom. Dónde se marca cada término y si el texto del SVG cabe son deducciones a partir del código. El contraste del tema oscuro lo describo por los valores hexadecimales, sin medirlo.
- No he ejecutado `verificar_repo.py`, `construir.py --check` ni `verificar_publicacion.py`, porque escriben informes en disco y mi función es de solo lectura.
- No he revisado `provenance/`, `docs/historial/` ni el *snapshot* de la PR, porque estaban fuera del material.
- Esta verificación no sustituye a la revisión experta (D5) ni al piloto con el alumnado.

---

## Respuesta del Excavador (añadida después del informe)

Todas las recomendaciones se aplicaron antes de abrir la PR:

- **Glosario:** se retira «superposición → estratigrafía» y se marca «tobas» (entrada «tobas volcánicas»). «Equifinalidad» se muestra con el lema «equifinalidad tafonómica», sin tocar la definición de origen. La tilde del glosario de origen (`atlas/assets/js/00-core/002-script.js`) queda pendiente para otra PR.
- **Figura 1:** «qué muestra» y «qué no muestra» se reescriben con el texto propuesto (bioturbación y transporte frente a pliegues y fallas; el método fecha las tobas). La `desc` usa «anteriores» y «posteriores», y se añade «Ma: millones de años» al pie del dibujo.
- **Figura 2:** la lectura, la leyenda y la `desc` indican la posición (el original abajo, el resultante arriba). El color del isótopo resultante cambia a `--arena`, con contorno, para que se vea en el tema oscuro.
- **Figuras 3 y 4:** «pueden dispersar», «los expone; se excavan y se registran». Las notas aclaran que se trata de una secuencia de manual y qué aporta Blasco (2022).
- **Figura 5:** se cambian el título («detecta mejor que la morfología»), la lectura («antepasados de las poblaciones actuales…»), la `desc` («propuso») y «qué no muestra». Este último menciona la ascendencia neandertal detectada en poblaciones africanas. Fuente añadida: Chen et al. (2020), *Cell*, 180(4), 677-687.e16, doi:10.1016/j.cell.2020.01.012. El DOI está comprobado en Crossref (sin retractación ni avisos); el artículo se ha leído solo en resumen.
- **Figura 6:** «¿qué relación genética?», «qué muestra» corregido y «qué no muestra» ampliado. Las cajas se han ensanchado para que el texto quepa.
- **Tarea de la guía:** «principio de superposición» y pregunta de transferencia («¿Qué podría afirmar… si solo estuviera datada la toba A?»).
- **Comprobado en el navegador** (Playwright, escritorio, móvil y tema oscuro): ningún texto del SVG queda recortado y la consola no da errores.
