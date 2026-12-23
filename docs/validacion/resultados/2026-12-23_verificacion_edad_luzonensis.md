# Verificación independiente · Edad mínima de *Homo luzonensis* (23-12-2026)

**Verificador:** Datador (agente aparte), en tres pasadas. No recibió el informe del autor.
**Nota:** los commits que revisó (`9a844c3` y `bbbc960`) se perdieron al reiniciarse el entorno, antes de subirse. El cambio se rehízo con el mismo contenido y las correcciones de la tabla.

**Veredicto:** datos confirmados con observaciones. 134 ± 14 ka es la media (2σ) de los análisis por ablación láser de CCH9, un tercer molar; los autores sitúan la edad mínima en la transición MIS 6-5. Omo I, ≥233 ka, confirmado con Vidal et al. (2022).

| N.º | Hallazgo | Respuesta del Excavador |
|---|---|---|
| 1 (bloqueante) | El comparador de la DEA negaba coincidencias a partir de una edad mínima | Corregido y con prueba automática |
| 2 | La matriz de paleoecología situaba la especie en MIS 1-5 | Pasa a MIS 6; se retiran también *Au. afarensis* y *H. ergaster*, anteriores al MIS 22 |
| 3 | «hace más de 134 000 años» decía más que la fuente | «hace al menos unos 134 000 años» |
| 4 | La explicación de las fechas jóvenes era demasiado firme | Se atribuye a los autores y se matiza |
| 5 | La cifra no llevaba «al menos» | «≥» en recorrido, portada y DEA |
| 6 | Faltaba «(2σ)» | Añadido |
| 7 | La línea del tiempo antigua acaba en 130 ka | Comentado en el código: es un ancho de dibujo |
| 8 | «709-50 ka» para Flores y Luzón juntas | Sin cambiar: es correcto como rango conjunto |
| N1 | El comparador afirmaba coincidencias a partir de una edad mínima | «Pudieron coincidir»; Omo I frente a *H. sapiens*, aparte |
| N2 | Denisovanos en MIS 1-2 en la matriz | Corregido: hasta MIS 3 |
| N3 | Comentario del código demasiado rotundo | Corregido |
| N4 | *H. luzonensis* en MIS 6 sin aviso | Se añade «(edad mínima)» |

**Tercera pasada**, sobre la versión rehecha (`e268560`): nada bloqueante ni que corregir. Comparó los 2704 pares del comparador con los de `main`: sin cambios entre especies con fechas cerradas. Cuatro menores:

- M1. Omo I es anterior a las entradas que empiezan después de 211 ka y puede decirse: corregido.
- M2 y M3. Redacción de «Pudieron coincidir»: corregida.
- M4. Texto del Atlas sobre las dataciones de Callao: corregido. La casilla «MIS 3-1» de `007-paleobot-v34-layer.js`, que no se muestra, queda sin tocar.

## No comprobado

- Las citas de Grün y Stringer se obtuvieron con un lector automático; conviene cotejarlas con el PDF.
- Mijares et al. (2010) no se consultó directamente, y Détroit et al. (2019), solo en parte.
