# Verificación independiente · guía de estudio, «Muéstremelo» y pruebas (segunda pasada)

- **Verificador:** Datador (agente independiente; ve solo el diff y las fuentes).
- **Objeto:** commits `6c32022` y `492455c` (`ec2b36b..492455c`), rama `mejora/guia-estudio-recorrido`.
- **Fecha:** 10-12-2026.
- **Fuentes externas:** Dirks et al. (2017), *eLife*, 6, e24231 (resumen en PMC); Chen et al. (2020), a través de una nota de Princeton; Tsutaya et al. (2025), a través de EurekAlert; Granger et al. (2022), a través de una nota de Purdue.

## Resultado

32 elementos: 17 confirmados, 15 confirmados con observaciones, ninguno erróneo; sin regresiones bloqueantes. «Muéstremelo» resalta exactamente las 7 entradas de 1,9 Ma, las 6 de 60 ka y las 26 debatidas; los 24 rótulos del mapa no se solapan y los marcadores conservan su posición; 106 pruebas y 91 comprobaciones del repositorio, correctas.

## Observaciones

1. La prueba de coherencia no cotejaba 8 entradas (identificadores distintos), su margen dejaba pasar diferencias reales y el tuteo con mayúscula inicial no se detectaba.
2. El motivo de la excepción de *A. africanus* no se sostenía: el «3,6 Ma» del atlas refleja la redatación de Sterkfontein (Granger et al., 2022), no StW 573.
3. A 60 ka, varias barras cortas parecen cruzar la línea y salen atenuadas: el aviso no describía lo que se ve.
4. La pista de matiz se había invertido en cronología 2 y parentesco 2.
5. «Los primeros *Homo*» chocaba con *H. georgicus* (1,85 Ma).
6. Penghu 1 se contaba como forma distinta de los denisovanos.
7. La ESR no mide una proporción de isótopos; la tarjeta no citaba `dirks2017`.
8. El texto del botón conmutador cambiaba al activarse.
9. La guía del índice de fichas quedaba dentro de una región viva.
10. Cuatro marcadores pequeños del Rift quedaban tapados (defecto anterior).
11. Fuera del objeto: `datos.js` incluye «isótopos de sedimentos marinos» entre los registros del Rift oriental; conviene revisión experta.

## Respuesta del Excavador

1. Tabla de alias para las 8 entradas; la prueba exige que las 52 se coteje salvo las dos sin ficha en el atlas (*H. e. erectus* y *H. e. pekinensis*, cuestión 5 del dosier). Margen reducido al redondeo real (0,05 Ma; 5 % por debajo de 1 Ma; doble si el atlas escribe «~»). Formas no imperativas, sin distinguir mayúsculas. Con el margen nuevo afloran cuatro diferencias reales (*H. habilis*, *H. bodoensis*, neandertales y *H. e. soloensis*), declaradas con su motivo como pendientes de unificar. Mutaciones comprobadas: *Sahelanthropus* desde 9,2 Ma y «Puedes» se detectan.
2. Motivo de *A. africanus* reescrito con Granger et al. (2022); pendiente de revisión experta.
3. El aviso dice ahora que se resaltan las entradas cuyo rango incluye ese momento, aunque alguna barra corta parezca tocar la línea.
4. Un solo atenuador por pregunta.
5. «Los *Homo* anteriores a 2 Ma».
6. Penghu 1 «se atribuye también a los denisovanos».
7. ESR descrita como medida de la radiación natural acumulada, en la guía y en `datos.js`; `dirks2017` añadido a la tarjeta.
8. Texto fijo «Muéstremelo»; el estado lo comunica `aria-pressed`.
9. La región viva se silencia mientras se inserta la guía.
10. Los marcadores grandes se dibujan primero; Chorora, Tugen y Victoria reciben ya el clic en su centro.
11. Añadido al dosier de revisión experta.
