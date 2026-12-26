# Las mismas fechas en el atlas y el recorrido · 26/12/2026

En 19 entradas, la ficha y el árbol del atlas daban una sola fecha (o un final distinto) y el recorrido, un intervalo.

## Criterio

- El atlas usa el intervalo del recorrido en la cabecera de la ficha, el árbol, la línea del tiempo y el filtro temporal.
- El dato del fósil fechado, revisado el 10-12-2026, sigue en el cuadro de cronología de la ficha.
- Una frase aclara si las fechas de la cabecera son la edad estimada de un hallazgo, una edad mínima o van del fósil más antiguo al más reciente.

## Correcciones del recorrido

| Entrada | Antes | Ahora | Motivo y fuente |
|---|---|---|---|
| *Au. bahrelghazali* | 3,6-3,0 Ma | 3,85-3,31 Ma | Una sola fecha: 3,58 ± 0,27 Ma (Lebatard et al., 2008; Wood y Boyle, 2016) |
| *H. rhodesiensis* | 600-300 ka | 324-274 ka | Cráneo de Kabwe: 299 ± 25 ka (Grün et al., 2020) |
| *H. cepranensis* | 450-350 ka | 430-350 ka | 430-385 ka (Manzi et al., 2010) y 353 ± 4 ka (Nomade et al., 2011) |
| *H. daliensis* | 300-250 ka | 270-260 ka | Luminiscencia, 267,7 ± 13,9 y 258,3 ± 14,2 ka (registro revisado el 10-12-2026) |
| *Au. garhi* | 2,6-2,5 Ma | 2,5-2,45 Ma | Wood y Boyle (2016); la ficha ya decía 2,5 Ma |
| *H. erectus* | hasta 100 ka | hasta 108 ka | Ngandong, 117-108 ka (Rizal et al., 2020) |

## Límites dudosos, ahora explicados

- *H. rudolfensis*, 2,4 Ma: depende de la mandíbula UR 501, que podría tener 1,9 Ma (Kimbel y Villmoare, 2016, https://doi.org/10.1098/rstb.2015.0248). Wood y Boyle (2016) dan 2,0-1,95 Ma.
- *H. ergaster*, 1,9 Ma: Wood y Boyle (2016) dan 1,7-1,4 Ma; el límite mayor cuenta el occipital KNM-ER 2598, que otros autores asignan a *H. erectus*.

## Otros

- `atlas/data/taxones.json` estaba desfasado en 13 entradas; vuelve a ser copia del recorrido.
- `tests/test_intervalos_comunes.py` impide que las tres fuentes vuelvan a divergir.

## Límites

- La tabla de Wood y Boyle (2016) se leyó en extractos de búsqueda, no en la página completa.
- *H. antecessor*: Wood y Boyle dan 1,0-0,936 Ma; se mantiene la edad del nivel TD6 (Duval et al., 2018), decisión del 11-12-2026.
- Dali: 270-260 ka reúne los valores centrales; con su error, van de 282 a 244 ka.
- *Au. prometheus*: 3,83-3,51 Ma solo es defendible como fecha «en debate», y así consta.

## Verificación independiente

Veredicto del Datador: **apto con correcciones**, ya aplicadas.

- Confirmó con sus fuentes los intervalos de *Au. bahrelghazali*, Kabwe, Ceprano y Ngandong, las notas de UR 501 y KNM-ER 2598 y los cuatro DOI nuevos. No pudo abrir la tabla de Wood y Boyle (2016).
- Se rehízo la frase de las fechas: distingue edades estimadas, edades mínimas y el caso de *H. longi* (146 ka es una edad mínima; 309 ka fecha la formación geológica).
- Se corrigieron textos que contradecían los intervalos: UR 501 (decía 2,5 Ma), Dali (280 000 años), Harbin («~146 ka» por «al menos 146 ka») y la coexistencia de los primeros *Homo* en Turkana (2,4 Ma por unos 2 Ma).
