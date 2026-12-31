# Errores de la auditoría y series climáticas originales · 31-12-2026

Primer bloque de correcciones de la auditoría del conjunto.

## Clima del atlas
- **LR04:** los 63 puntos anteriores no reproducían la fuente (ponían un máximo glacial hace 120 000 años). Se carga la serie completa de Lisiecki y Raymo (2005), 10.1029/2004PA001071: 2115 valores sin modificar. Se obtuvo de la copia que distribuye el paquete pyleoclim 1.3.1 (solo el archivo de datos; no se ejecutó código) y se cotejaron 21 edades con el archivo de la NOAA: coinciden todas.
- **EPICA:** se carga Jouzel et al. (2007), 10.1126/science.1141038, de la misma copia, en medias de 1000 años (250 en los últimos 12 000). El archivo original de la NOAA no se cotejó.
- **PAGES 2k:** se retira. Los valores no tenían fuente comprobada y la escala colocaba el año 2000 hace 10 000 años.
- **Estadios isotópicos:** quedan los 22 últimos; se retiran seis más antiguos sin fuente comprobada.
- **Fichas del atlas:** el «contexto climático» da ahora el mínimo y el máximo del registro. Se retira la valoración («periodo predominantemente glacial»), que dependía de umbrales sin fuente.
- Notas corregidas: Toba, MIS 5e y MIS 11, Bodo, Laetoli, istmo de Panamá, Messiniense, *Proconsul* y evento Heinrich 5.
- El clima deja de presentarse como causa de la evolución en la vista de clima y en la de contexto.

## Otros errores
- Curso, sesión 3: seis especies hacia 1,9 Ma, no siete. Una prueba lo calcula desde los datos.
- Curso, Repaso: las regiones donde también consta la especie no se ofrecen como respuesta falsa.
- Guía de Territorio: fechas de *H. georgicus*, *H. antecessor* y *H. erectus erectus*.
- Consulta ligera: textos de *Au. prometheus* y *H. georgicus*, como en el atlas.
- Dmanisi: «una de las salidas más tempranas» (ʿUbeidiya, 10.1016/j.quascirev.2026.109871, leído en resumen).
- Denisovanos: separación hace unos 390-440 ka (Prüfer et al., 2017, 10.1126/science.aao1887).

## Verificación independiente
Un segundo verificador, sin acceso al proceso de edición, cotejó 40 edades de LR04 con la NOAA y las 5788 filas de EPICA con otra copia pública, sin diferencias. Se aplicaron sus observaciones:
- ʿUbeidiya: «probablemente más de 1,9 Ma», con el intervalo alternativo de 1,77-1,19 Ma que los autores no descartan.
- Pie de fuentes de la vista de clima: citaba las series retiradas; ahora cita LR04, EPICA y Rasmussen et al. (2014), 10.1016/j.quascirev.2014.09.007.
- Las fichas avisan cuando la especie es anterior al registro de estadios o a LR04.
- MIS 11 se sitúa en su valor más cálido (405 ka); se corrigen DO-10, DO-14, DO-17, DO-24 y Heinrich 4.
- Se retiran las menciones de CENOGRID y dos frases que daban el clima como causa.
- Repaso: más regiones en las que también consta, o pudo constar, la especie dejan de ofrecerse como respuesta falsa.

Quedan sin resolver: la separación entre neandertales y sapiens figura con ~700 ka, y Prüfer et al. (2017) dan 520-630 ka; Matmon et al. (2026) se leyó solo en resumen.
