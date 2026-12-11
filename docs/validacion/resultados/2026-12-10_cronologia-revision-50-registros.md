# Revisión uno a uno de los 50 registros de la cronología tipada

- **Fecha:** 10-12-2026.
- **Decisión de la titular:** la cronología tipada se extiende a todo el recurso de la misma manera que en la consulta ligera, después de revisar cada registro contra la bibliografía.
- **Método:** tres verificaciones independientes del Datador (lotes 00, 01 y 02; 19, 16 y 14 registros, más Penghu en el lote 00), con acceso solo a los registros (`src/entrada_ligera/catalog.json`, `chronology.records`) y a las fuentes. Cada DOI marcado como comprobado se vio en una página externa durante la verificación.
- **Aplicación:** las correcciones se aplican en `src/entrada_ligera/build.py` (`CORRECCIONES_CRONOLOGIA`, con la fuente de cada una en `_fuente`) sin modificar `catalog.json`. Las citas de todas las fuentes de datación están en `FUENTES_CRONOLOGIA`. `scripts/generar_cronologia_tipada.py` genera `assets/cronologia-tipada.js`, que usan el atlas, el recorrido y el DEA.

## Resultado por registro

| Registro | Veredicto del Datador | Aplicado |
|---|---|---|
| rhodesiensis | Confirmado con observaciones | Método precisado: series de uranio LA-ICP-MS en el basioccipital; U-series/ESR del esmalte solo como límite superior (322 ka). Grün et al. (2020) |
| omo_i | Confirmado con observaciones | Incertidumbre a 2σ; método de la toba KHS precisado. Vidal et al. (2022) |
| penghu | Confirmado con observaciones | Cota < 450 ka; «elementos traza» en lugar de «geoquímica» |
| denisova | Confirmado con observaciones | Sin duración única; envolvente de ocurrencias ca. 200-32 ka. Douka et al. (2019); Xia et al. (2024) |
| longi | **Corregir** | Relación directa; fuente primaria Shao et al. (2021): ≥ 146 ka por U-series sobre el cráneo; horizonte de 309-138 ka (OSL) |
| proconsul | Confirmado con observaciones | Fuente McNulty et al. (2015) citada |
| morotopithecus | **Corregir** | Edad mínima ~21 Ma (20,950 ± 0,046 Ma, 40Ar/39Ar de basaltos suprayacentes); se descarta ~17,5 Ma. MacLatchy et al. (2023). Recorrido 21,0-20,9 Ma; atlas ~21 Ma, Ar-Ar |
| dryopithecus | Confirmado | Sin cambios |
| pierolapithecus | **Corregir** (menor) | ~12,0 Ma. Alba et al. (2017) |
| anoiapithecus | Confirmado con observaciones | ~12,0 Ma, subcrón C5r.3r. Alba et al. (2017). Recorrido 12,0-11,9 Ma; atlas ~12,0 Ma |
| nakalipithecus | Confirmado con observaciones | Método precisado (40Ar/39Ar en anortoclasa y magnetoestratigrafía) |
| chororapithecus | Confirmado | Sin cambios |
| graecopithecus | Confirmado con observaciones | Pyrgos 7,18-7,17 Ma (sin la precisión espuria 7,175); método nombrado |
| sahel | Confirmado | Sin cambios |
| orrorin | Confirmado con observaciones | K-Ar y magnetoestratigrafía; Sawada et al. (2002) añadido |
| kadabba | Confirmado con observaciones | WoldeGabriel et al. (2001) añadido |
| ramidus | Confirmado | Sin cambios |
| anamensis | Confirmado con observaciones | Fuentes citadas |
| afarensis | **Corregir** | 3,85-2,95 Ma: 40Ar/39Ar del Laetolil Superior (Deino, 2011) en lugar de K-Ar de 1976; última aparición en Kada Hadar 2 (Villmoare et al., 2025) |
| deyiremeda | Confirmado con observaciones | Se fecha el depósito; Haile-Selassie et al. (2025) añadido |
| bahrelghazali | Confirmado con observaciones | «autigénica» |
| kenyanthropus | Confirmado con observaciones | Método: interpolación entre las tobas Lokochot (3,57 Ma) y Tulu Bor (3,40 Ma) |
| africanus | Confirmado con observaciones | Granger et al. (2023) añadido |
| prometheus | Confirmado con observaciones | Tres lecturas publicadas (3,67 ± 0,16 Ma; ≤ 2,8 Ma; ~2,6-2,0 Ma) y rechazo de la atribución (Martin et al., 2025). Se mantiene «Sin estimación única» |
| garhi | Confirmado | Brown et al. (2013) añadido |
| sediba | Confirmado con observaciones | La colada sella los sedimentos fosilíferos |
| aethiopicus | Confirmado con observaciones | Sin cambios |
| boisei | Confirmado con observaciones | Deino (2012) añadido |
| robustus | **Corregir** | 2,22-0,96 Ma (Kuman et al., 2021; Gibbon et al., 2014); método cosmogénico precisado. Recorrido 2,2-1,0 Ma |
| habilis | Confirmado con observaciones | Holotipo OH 7, ~1,8 Ma (Spoor et al., 2015); se retira `wood2016`, que no se pudo identificar |
| rudolfensis | **Corregir** (método) | Extrapolación de la tasa de acumulación desde la base del subcrón Olduvai; nivel σ no indicado. Joordens et al. (2013) |
| ergaster | Confirmado con observaciones (parcial) | Se retira Ruff y Burgess (2015) como fuente de datación; se declara que la cifra de ~1,47 Ma falta por localizar en el texto primario |
| georgicus | Confirmado con observaciones | ~1,77 Ma; Gabounia et al. (2002) en lugar de una referencia no resuelta |
| erectus | Confirmado con observaciones | Sin cambios |
| antecessor | Confirmado con observaciones | Sin cambios |
| cepranensis | **Corregir** | Ventanas alternativas: ~430-385 ka (Manzi et al., 2010) o 353 ± 4 ka (Nomade et al., 2011) |
| heidelbergensis | Confirmado con observaciones | IR-RF en feldespato potásico |
| bodoensis | Confirmado con observaciones | 40Ar/39Ar por fusión láser |
| helmei | Confirmado | Berger y Hawks (2023) y Grün et al. (1996) añadidos |
| daliensis | Confirmado con observaciones | ~270-260 ka con pIRIR290 (Quaternary International, 434, 2017) |
| juluensis | Confirmado con observaciones | Incertidumbres a 1σ |
| soloensis | Confirmado con observaciones | Método completo (luminiscencia, 40Ar/39Ar, U-series, US-ESR) |
| gautengensis | Confirmado con observaciones | Fuentes citadas |
| naledi | Confirmado | Sin cambios |
| jebel_irhoud | Confirmado | Sin cambios |
| idaltu | Confirmado con observaciones | Límite joven por correlación tefroquímica; Hart et al. (2003) y Vidal et al. (2022) añadidos |
| neander | **Corregir** (texto) | Higham et al. (2014) fecha el final del Musteriense, no restos neandertales |
| flores | **Corregir** (método) | IRSL, TL, 40Ar/39Ar y 234U/230Th; sin ESR ni radiocarbono nuevo |
| luzon | Confirmado con observaciones | Mijares et al. (2010) añadido |
| sapiens | Confirmado | Sin cambios |

## Desacuerdos con la bibliografía resueltos en el mismo cambio

- *H. bodoensis*: atlas y recorrido pasan a 640-300 ka, del holotipo Bodo 1 (~640 ka; Clark et al., 1994) a Kabwe 1 (299 ± 25 ka; Grün et al., 2020), que Roksandic et al. (2022, https://doi.org/10.1002/evan.21929) incluyen en la especie. Antes, el atlas daba 700-200 ka y el recorrido, 770-130 ka (la duración del Chibaniense, no la edad de ningún fósil). Se retira la última excepción de `DIFERENCIAS_CONOCIDAS`.
- *H. e. erectus* (Java): de 1,0-0,5 a 1,3-0,43 Ma. Sangiran hacia 1,3 Ma y menos de 1,5 Ma (Matsu'ura et al., 2020, *Science*, 367, 210-214, https://doi.org/10.1126/science.aau8556) y Trinil, 0,54-0,43 Ma (Joordens et al., 2015, https://doi.org/10.1038/nature13962).
- Clima: el polvo terrígeno del mar Arábigo y los sapropeles del Mediterráneo oriental son registros marinos próximos a África oriental, no del Rift (Potts y Faith, 2015).
- Denisovanos: el recorrido y la línea orientativa pasan de 200-50 ka a 200-32 ka (Douka et al., 2019; Xia et al., 2024).
- Pierolapithecus: el recorrido pasa de 12,5-11,9 a 12,0-11,9 Ma (Alba et al., 2017).
- El método de la consulta ligera ya no menciona un intervalo neandertal de 400-40 ka.

## Pendiente y límites

- Sin DOI comprobado: Kuman et al. (2021), Xiao et al. (2002) y Pickford y Senut (2001). Se citan sin DOI. La cita de 2017 sobre Dali va sin autores, porque no se han podido comprobar.
- Por confirmar en el texto primario: la edad de 1,47 Ma de KNM-WT 15000, ~270 ka de Xiao et al. (2002), la edad mínima de 50 ka de CCH6-a y la cifra exacta de Bodo en Clark et al. (1994).
- No se ha aplicado: la mejora opcional de un registro aparte para Sterkfontein Member 4 y la conversión de Prometheus a «Ventanas alternativas» (se mantiene «Sin estimación única» con las tres lecturas en el texto).
- Código muerto `renderPhyloTimelineLegacy` en `002-script.js`: no se toca (lógica importada).
- La búsqueda de estudios de 2024-2026 fue dirigida, no sistemática.

## Verificación independiente de la integración (Datador, 10-12-2026)

Revisó el diff del commit 7dfd460. Confirmó las cifras nuevas de *Morotopithecus*, *Pierolapithecus*/*Anoiapithecus*, *P. robustus*, *H. e. erectus*, Harbin, Ceprano, *A. afarensis*, Omo I, Kabwe y Dmanisi, y 24 de 25 citas muestreadas. Pidió corregir, y se ha corregido:

1. *H. bodoensis* 770-130 ka (duración del Chibaniense): ahora 640-300 ka, Bodo 1-Kabwe 1, en el atlas y el recorrido; la datación de Bodo en el atlas pasa de «U-Series» a «Ar-Ar».
2. Martin et al. (2025): *American Journal of Biological Anthropology*, 188(4), e70177.
3. Denisovanos: la línea orientativa (200-50 ka) contradecía el dato revisado (200-32 ka); ahora coinciden.
4. Fechas desalineadas: cabecera del atlas de *P. robustus* (2.2-1.0 Ma) y `taxones.json` (*Morotopithecus*, *Pierolapithecus*, *Anoiapithecus*, *P. robustus*, *H. bodoensis*, denisovanos).

Observaciones también aplicadas: «1σ» en Ceprano; Vidal et al. «recogen» 160-155 ka como estimación previa; método de *H. rudolfensis* sin la toba KBS, que no interviene en la extrapolación; «miembros 1 y 3»; Dali como intervalo (260-270 ka); barra de *Morotopithecus* que no baja de su edad mínima y nota que lo explica; DOI de Matsu'ura et al. (2020); volumen y número en MacLatchy et al. (2023) y Joordens et al. (2013); texto del clima con los registros que cita Potts y Faith (2015); retroalimentación de la pregunta 1 más clara («del corpus»).

No aplicado: la convención de punto decimal del campo `anos` del atlas importado (heredada; se muestra transformada en otras vistas).
