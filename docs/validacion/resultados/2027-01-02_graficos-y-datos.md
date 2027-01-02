# Gráficos que representan lo que dicen · 02-01-2027

Revisión de todos los gráficos del recurso, en teléfono y ordenador, a petición de la titular. Esta entrega corrige cinco gráficos del atlas completo que inducían a error y añade una curva climática con datos reales. Quedan para otra entrega los dibujos mejorables y la lectura en el teléfono de los gráficos anchos.

## Correcciones en el atlas completo

| Gráfico | Qué estaba mal | Cómo queda |
| --- | --- | --- |
| Leyendas de Filogenia, Clima y Contexto, y borde de la tarjeta del mapa | Los colores de los grupos no eran los del gráfico: el verde era *Paranthropus* en la leyenda y *Australopithecus* en el árbol | Mismo color que el gráfico |
| Paleoproteómica, alcance de cada técnica | La barra del ADN acababa antes de la marca de 50 ka, aunque el texto decía 430 ka; las fechas del eje no guardaban proporción | Eje lineal de 0 a 2 Ma con cinco casos numerados y su fuente |
| Paleogenómica | Barras de porcentaje para una fecha, «adaptativo», «variable», «inferida» o «debatida» | Barra solo donde hay un porcentaje, con su intervalo y escala de 0 a 10 % |
| Introgresión | Se anunciaban flechas de grosor proporcional y había cinco láminas decorativas casi iguales | Una flecha por caso, del donante al receptor, con anchura proporcional: oscuro, estimación más baja; claro, más alta; discontinua, sin porcentaje |
| Simulador de dispersión | Continentes dibujados a mano; Jebel Irhoud, en el centro de África; una línea unía todos los puntos como si fuera una ruta | Costas de Natural Earth, nueve lugares con sus coordenadas, edad y fuente, sin rutas |

Datos que cambian al corregir los gráficos:

- **Simulador:** «Omo / Herto» (200 ka) se separa en Omo Kibish (al menos 233 ka) y Herto (160-154 ka), como en sus fichas; «Arabia / costa Índica» (70 ka, sin fuente) pasa a Al Wusta (95-86 ka); América pasa de 16 ka a White Sands (23-21 ka), como en la página de huellas; «Levante» se concreta en Skhul y Qafzeh, y se añade Misliya (194-177 ka).
- **Harbin en Paleogenómica:** decía «sin genoma directo» y «proteómica futura», en contradicción con su ficha y con Paleoproteómica. Recoge ya las proteínas y el ADN mitocondrial publicados en 2025.
- **ADN más antiguo:** «~1,7 Ma (mamut/caballo)» pasa a «más de 1 Ma solo en animales conservados en suelo helado»; 1,65 Ma es una estimación genética de la edad de un mamut, que la geología sitúa entre 1,2 y 1,1 Ma.
- ***Gigantopithecus*** ya no tiene «las proteínas más antiguas leídas en un homínido»: las de *Paranthropus robustus* (Madupe et al., 2025) son de una edad parecida.

## Curva climática en el recorrido (`atlas/recorrido/clima.html`)

- Serie LR04 completa (2115 valores), generada desde la del atlas con `scripts/generar_curva_clima.py`, con los grupos del atlas debajo, a la misma escala de tiempo. Dos vistas: 5,3 millones de años y último millón.
- La línea gruesa es una media móvil de 200 000 años, cálculo propio y declarado. Hay tabla de valores por millón de años.
- Pregunta de observación con la respuesta plegada; «Qué no muestra» advierte de que no es el clima de África y de que coincidir no es causar.

## Fuentes y cómo se leyeron

- **Resumen del artículo o extractos:** Hershkovitz et al. (2018), 10.1126/science.aap8369; Groucutt et al. (2018), 10.1038/s41559-018-0518-2; Mylopotamitaki et al. (2024), 10.1038/s41586-023-06923-7; Meyer et al. (2016), 10.1038/nature17405; Van der Valk et al. (2021), 10.1038/s41586-021-03224-9; Madupe et al. (2025), 10.1126/science.adt9539.
- **Texto completo, a través de un resumen automático de la página:** O’Connell et al. (2018), 10.1073/pnas.1808385115.
- **Solo la referencia:** Clarkson et al. (2017), 10.1038/nature22968; Welker et al. (2019), 10.1038/s41586-019-1728-8.
- Ya citadas en el recurso: Richter et al. (2017), Vidal et al. (2022), Clark et al. (2003), Harvati et al. (2019), Pigati et al. (2023), Welker et al. (2020), Fu et al. (2025a, 2025b), Lisiecki y Raymo (2005).

