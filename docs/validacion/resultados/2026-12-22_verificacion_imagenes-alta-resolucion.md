# Verificación independiente: imágenes a mayor resolución y fotografías nuevas

22-12-2026 · rama `imagenes/alta-resolucion` · petición de la titular: mejorar la calidad y el realismo de las imágenes.

## Qué cambia

- 38 copias de `img/taxones/` pasan de 500 a 960 px de ancho. Otras diez conservan la copia anterior, porque su original no supera los 960 px: bahrelghazali, cepranensis, deyiremeda, dryopithecus, helmei, kadabba, kenyanthropus, longi, morotopithecus y orrorin.
- Fotografías sustituidas: *H. sapiens* (réplica de Cromañón, Liverpool), *H. heidelbergensis* (mandíbula de Mauer, holotipo), *Au. africanus* (réplica de Sts 5, Gotemburgo) y *H. luzonensis* (conjunto de Callao, Manila).
- Fotografía añadida: Sangiran 17, para *H. erectus erectus*. Solo en el recorrido y en el curso DEA (bloque `verified_subspecies`); el atlas mantiene sus 50 claves.
- Descartadas: el cráneo de Little Foot (`Litte Foot, Skull.JPG`), porque la licencia CC BY 4.0 que figura en Commons se apoya en una nota de prensa que solo dice «Usage Restrictions: none»; y una fotografía de Sts 5 en Zúrich, cuya ficha no aclara si es una réplica.
- No se ha usado ampliación artificial ni reconstrucciones faciales.

## Informe del Datador (resumen)

Veredicto: **confirmado con observaciones**. Sin errores científicos en las imágenes. Comprobó, con fuentes propias, que Mauer es el holotipo (Wagner et al., 2010, doi:10.1073/pnas.1012722107), que la Sima de los Huesos se discute (Arsuaga et al., 2014, doi:10.1126/science.1253958), que *H. luzonensis* se describió con siete dientes, cuatro falanges, un metatarsiano y un fémur (Détroit et al., 2019, doi:10.1038/s41586-019-1067-9) y que Sangiran 17 procede de Java y conserva la cara. Las copias ampliadas muestran la misma obra que las anteriores.

| N.º | Hallazgo | Respuesta del Excavador |
| --- | --- | --- |
| H1 | El primer commit no pasaba `verificar_repo.py`: `reproducir_pb01.cjs` cambiado sin instantánea | Corregido: instantánea en `docs/historial/PB_GH_11zzx/scripts/` y registro en los dos inventarios |
| H2 | La descarga automática no cabía en 15 minutos | Corregido: 90 minutos |
| H3 | El pie nuevo de *Au. africanus* no se mostraba en el atlas | Corregido: los pies propios se muestran también si la obra es la que ya citaba la ficha |
| H4 | La zona blanca de la frente de Cro-Magnon 1 podría corresponder a una lesión del fósil, no a una reconstrucción | Corregido con cautela: se dice que la fuente no la explica. No se menciona la lesión, porque su relación con el parche es una inferencia |
| O1 | Texto alternativo de *H. luzonensis* | Aplicada |
| O2 | «13 fragmentos óseos (dientes y falanges)» omitía el metatarsiano y el fémur | Aplicada en el atlas y en la consulta ligera; `catalog.json` no se toca |
| O3 | «No como fósil original» no lo dice la ficha de Sangiran 17 | Aplicada |
| O4 | «Más estrecho» no describía el caso de *H. helmei* | Aplicada |

## Sin comprobar

- Si las piezas de Manila son originales o réplicas: el pie lo dice.
- El Datador no pudo abrir la ficha de Commons de Sts 5; el Excavador sí la leyó por la API el 22-12-2026 («cast of the skull "Mrs. Ples" (STS 5)», Gunnar Creutz, CC BY-SA 4.0).
- El texto completo de Arsuaga et al. (2014).
- El comportamiento real de la descarga automática ante una espera larga.

## Nota sobre PB-01

`reproducir_pb01.cjs` reproduce un defecto conocido del módulo 066: toma por «genéricas» ciertas direcciones de Commons. La fotografía nueva de *Au. africanus* está en esa lista, así que los casos pasan de tres a cuatro. En el atlas publicado no se nota: las copias locales no coinciden con la lista (comprobado en navegador).
