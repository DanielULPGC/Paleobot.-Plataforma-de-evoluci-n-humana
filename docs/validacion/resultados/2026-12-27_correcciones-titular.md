# Cuatro correcciones científicas señaladas por la titular · 27-12-2026

| Asunto | Decía | Dice | Fuente |
|---|---|---|---|
| ESR | «Solo sirve con dientes» | Data dientes y también granos de cuarzo del sedimento (fecha indirecta), como en Gran Dolina | Duval et al. (2022), 10.1016/j.quageo.2022.101292 |
| *Morotopithecus* | Bosque húmedo | Arbolado abierto, estacionalmente seco, con abundantes gramíneas C4, en Moroto II | MacLatchy et al. (2023), 10.1126/science.abq2835 |
| *Homo naledi*, cráneo | ~465 cc, atribuido al holotipo | 465-610 cc: DH3, 465; DH1 (holotipo), 560; LES1, 610 | Berger et al. (2015), 10.7554/eLife.09560; Hawks et al. (2017), 10.7554/eLife.24232 |
| *Homo naledi*, locomoción | Pies y piernas «plenamente modernos» | Bípeda, con una combinación propia de rasgos | Harcourt-Smith et al. (2015), 10.1038/ncomms9432 |
| Huellas | En Laetoli y Turkana «convivieron» homininos con pies distintos | Laetoli: diversidad en sitios diferentes, sin prueba de encuentro. Koobi Fora: dos patrones en una misma superficie | McNutt et al. (2021), 10.1038/s41586-021-04187-7; Hatala et al. (2024), 10.1126/science.ado5275 |

**Notas**

- La observación pedía «460-610 cm³». Se escribe 465-610 porque el valor menor publicado, el de DH3, es 465; 460 parece un redondeo.
- El atlas daba 465 como valor del holotipo. Es el de DH3; el de DH1 es 560. Los gráficos, que necesitan un solo número, usan ahora 560; las fichas y las comparaciones muestran el intervalo.
- `src/entrada_ligera/catalog.json` no se modifica: la versión en texto aplica las correcciones al construirse.
- Pruebas: `tests/test_correcciones_titular.py`.
- Límite: las fuentes se han consultado sobre todo por sus resúmenes y tablas.

## Verificación independiente (Datador)

Las cuatro correcciones quedan confirmadas. A petición suya se corrige además un texto del debate sobre *H. naledi* que conservaba «plenamente bípeda», se precisa que el cuarzo fechado en Gran Dolina es de la unidad TD1 (no de TD6, la de *H. antecessor*) y se muestra el intervalo craneal también en la presentación y las tarjetas. No comprobó la curvatura de los dedos de la mano, que se apoya en Berger et al. (2015). La copia histórica `experimental/atlas-r98` conserva el texto anterior.
