#!/usr/bin/env python3
"""Build a low-load, static entry from the preserved PaleoBot A3 catalog."""

from __future__ import annotations

import base64
import hashlib
import html
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "catalog.json"
IMAGE_AUDIT = ROOT / "image_audit.json"
OUT = ROOT / "index.html"
OUT_SINGLE = ROOT / "PaleoBot_Moodle_Entrada_Directa_v11.html"


# 25-11-2026 · Entradas del atlas sin ficha ampliada. Datos copiados de atlas/data/taxones.json (entradas erectus_erectus y
# erectus_pekinensis); tests/test_subespecies_ligera.py comprueba que siguen coincidiendo. La tercera subespecie del atlas,
# erectus_soloensis, es la ficha «soloensis» de este catálogo (provenance/PB_GH_08_CORRESPONDENCIAS.json). No se añaden
# descripciones, medidas ni imágenes que el atlas no tenga.
SUBESPECIES_ATLAS = [
    {
        "id": "erectus_erectus",
        "nombre": "Homo erectus erectus",
        "desde_ma": 1.3,
        "hasta_ma": 0.43,
        "region": "Java, Indonesia",
        "nota": "Subespecie nominal de Java (Trinil, Sangiran), sobre la que Dubois fundó en 1894 el género Pithecanthropus, hoy incluido en Homo erectus. Los primeros homininos de Sangiran se sitúan hacia 1,3 Ma (menos de 1,5 Ma) y la capa principal de Trinil, entre 0,54 y 0,43 Ma."
    },
    {
        "id": "erectus_pekinensis",
        "nombre": "Homo erectus pekinensis",
        "desde_ma": 0.78,
        "hasta_ma": 0.4,
        "region": "Harbin y China oriental",
        "nota": "Subespecie del este de Asia (Zhoukoudian, China), descrita por Black en 1927 como Sinanthropus pekinensis, hoy incluida en Homo erectus."
    }
]
FUENTE_SUBESPECIES = {
    "cita": "Wood, B., y Boyle, E. K. (2016). Hominin taxic diversity: Fact or fantasy? American Journal of Physical Anthropology, 159(S61), S37-S78.",
    "doi": "10.1002/ajpa.22902"
}


def e(value: object) -> str:
    return html.escape(str(value if value is not None else ""), quote=True)


def safe_url(url: object) -> str:
    value = str(url or "")
    parts = urlsplit(value)
    return value if parts.scheme == "https" and parts.netloc else ""


def source_page(image_url: str) -> str:
    """Link to a Commons description when possible, not to a broken thumbnail."""
    parsed = urlsplit(image_url)
    if parsed.netloc not in {"upload.wikimedia.org", "commons.wikimedia.org"}:
        return image_url
    pieces = parsed.path.split("/")
    name = pieces[-2] if "/thumb/" in parsed.path else pieces[-1]
    name = unquote(name)
    if not name or "/" in name:
        return image_url
    return "https://commons.wikimedia.org/wiki/File:" + quote(name)


def chronology_key(entry: dict) -> int:
    if entry.get("kind") in ("point_estimate", "minimum_age"):
        return round(entry.get("estimate_ka", 0))
    intervals = entry.get("intervals_ka") or []
    return round(max((pair[1] for pair in intervals), default=-1))


def incierta(entry: dict) -> str:
    """Clase de la etiqueta de incertidumbre del sistema para las cronologías sin determinar o sin tipo revisado."""
    known = {"point_estimate", "minimum_age", "maximum_age", "closed_interval", "alternative_intervals"}
    return ' class="pb-etiqueta"' if entry.get("kind") not in known else ""


def chronology_type(entry: dict) -> str:
    return {
        "point_estimate": "Estimación puntual",
        "minimum_age": "Edad mínima",
        "maximum_age": "Edad máxima",
        "closed_interval": "Ventana publicada",
        "alternative_intervals": "Ventanas alternativas",
        # 10-12-2026 · «Cronología no determinada» parecía contradecir el intervalo que dan el atlas y el recorrido para
        # las mismas entradas (H. sapiens, neandertales…). Lo que falta es una estimación tipada única, no una cronología.
        "unknown": "Sin estimación única",
    }.get(entry.get("kind"), "Tipo pendiente de revisión")


# 10-12-2026 · Auditoría de contradicciones (CX-2). Para las entradas sin estimación tipada única se muestra el intervalo
# orientativo que usan el atlas y el recorrido (atlas/recorrido/datos.js, en Ma). La construcción es aislada y no lee
# datos.js: los valores se copian aquí y tests/test_coherencia_y_trato.py comprueba que coinciden con datos.js.
INTERVALOS_ORIENTATIVOS = {
    # 11-12-2026 · Vacío: ninguna entrada queda sin estimación tipada (véase CORRECCIONES_CRONOLOGIA_2026_12_11).
}


# 10-12-2026 · Fuentes de cada datación (informes del Datador, lotes 00-02), con la misma presentación que el atlas, el
# recorrido y el DEA (assets/cronologia-tipada.js). Solo se dan DOI comprobados; una cita sin DOI no lo tiene comprobado.
# Están aquí, y no en un fichero aparte, porque la construcción aislada solo copia build.py y el catálogo.
FUENTES_CRONOLOGIA = {
    "alba2012": {"cita": "Alba, D. M. (2012). Fossil apes from the Vallès-Penedès Basin. Evolutionary Anthropology, 21(6), 254-269.", "doi": "10.1002/evan.21312"},
    "alba2017": {"cita": "Alba, D. M., Casanovas-Vilar, I., Garcés, M., y Robles, J. M. (2017). Ten years in the dump: An updated review of the Miocene primate-bearing localities from Abocador de Can Mata (NE Iberian Peninsula). Journal of Human Evolution, 102, 12-20.", "doi": "10.1016/j.jhevol.2016.09.012"},
    "arsuaga2014": {"cita": "Arsuaga, J. L., et al. (2014). Neandertal roots: Cranial and chronological evidence from Sima de los Huesos. Science, 344(6190), 1358-1363.", "doi": "10.1126/science.1253958"},
    "asfaw1999": {"cita": "Asfaw, B., et al. (1999). Australopithecus garhi: A new species of early hominid from Ethiopia. Science, 284(5414), 629-635.", "doi": "10.1126/science.284.5414.629"},
    "ecker2026": {"cita": "Ecker, M., Richard, M., Andersen, N., et al. (2026). Non-analog environments supported early Homo sapiens in southern Africa 200 000 years ago. Communications Earth & Environment, 7, 829.", "doi": "10.1038/s43247-026-04116-4"},
    "berger_hawks2023": {"cita": "Berger, L. R., y Hawks, J. (2023). Revisiting the age of the Florisbad hominin material. HOMO, 74(1), 55-60.", "doi": "10.1127/homo/2023/1541"},
    "blumenschine2012": {"cita": "Blumenschine, R. J., et al. (2012). Environments and activity traces of Oldowan hominins across the FLK Peninsula during Zinjanthropus times (1.84 Ma), Olduvai Gorge, Tanzania. Journal of Human Evolution, 63(2), 364-383.", "doi": "10.1016/j.jhevol.2011.10.001"},
    "bohme2017": {"cita": "Böhme, M., et al. (2017). Messinian age and savannah environment of the possible hominin Graecopithecus from Europe. PLOS ONE, 12(5), e0177347.", "doi": "10.1371/journal.pone.0177347"},
    "brown_feibel1985": {"cita": "Brown, F. H., y Feibel, C. S. (1985). Stratigraphical notes on the Okote Tuff Complex at Koobi Fora, Kenya. Nature, 316(6031), 794-797.", "doi": "10.1038/316794a0"},
    "will_stock2015": {"cita": "Will, M., y Stock, J. T. (2015). Spatial and temporal variation of body size among early Homo. Journal of Human Evolution, 82, 15-33.", "doi": "10.1016/j.jhevol.2015.02.009"},
    "carlson2026": {"cita": "Carlson, K. J., Ruff, C. B., Burgess, M. L., et al. (2026). Proportional limb strengths signal an adaptive shift in arboreality in early human evolution. Science Advances, 12(38), eaeh1752.", "doi": "10.1126/sciadv.aeh1752"},
    "brown2013": {"cita": "Brown, F. H., McDougall, I., y Gathogo, P. N. (2013). Age ranges of Australopithecus species, Kenya, Ethiopia, and Tanzania. En The Paleobiology of Australopithecus (pp. 7-20). Springer.", "doi": "10.1007/978-94-007-5919-0_2"},
    "brunet1995": {"cita": "Brunet, M., et al. (1995). The first australopithecine 2,500 kilometres west of the Rift Valley (Chad). Nature, 378, 273-275.", "doi": "10.1038/378273a0"},
    "casanovasvilar2011": {"cita": "Casanovas-Vilar, I., et al. (2011). Updated chronology for the Miocene hominoid radiation in Western Eurasia. PNAS, 108(14), 5554-5559.", "doi": "10.1073/pnas.1018562108"},
    "clark1994": {"cita": "Clark, J. D., de Heinzelin, J., Schick, K. D., et al. (1994). African Homo erectus: Old radiometric ages and young Oldowan assemblages in the Middle Awash Valley, Ethiopia. Science, 264(5167), 1907-1910.", "doi": "10.1126/science.8009220"},
    "clark2003": {"cita": "Clark, J. D., et al. (2003). Stratigraphic, chronological and behavioural contexts of Pleistocene Homo sapiens from Middle Awash, Ethiopia. Nature, 423, 747-752.", "doi": "10.1038/nature01670"},
    "curnoe2010": {"cita": "Curnoe, D. (2010). A review of early Homo in southern Africa focusing on cranial, mandibular and dental remains, with the description of a new species (Homo gautengensis sp. nov.). HOMO, 61(3), 151-177.", "doi": "10.1016/j.jchb.2010.04.002"},
    "dali_luminiscencia2017": {"cita": "TT-OSL and post-IR IRSL dating of the Dali Man site in central China (2017). Quaternary International, 434, 99-106.", "doi": "10.1016/j.quaint.2015.05.027"},
    "deheinzelin1999": {"cita": "de Heinzelin, J., et al. (1999). Environment and behavior of 2.5-million-year-old Bouri hominids. Science, 284(5414), 625-629.", "doi": "10.1126/science.284.5414.625"},
    "deino2011": {"cita": "Deino, A. L. (2011). 40Ar/39Ar dating of Laetoli, Tanzania. En T. Harrison (Ed.), Paleontology and Geology of Laetoli (pp. 77-97). Springer.", "doi": "10.1007/978-90-481-9956-3_4"},
    "deino2012": {"cita": "Deino, A. L. (2012). 40Ar/39Ar dating of Bed I, Olduvai Gorge, Tanzania, and the chronology of early Pleistocene climate change. Journal of Human Evolution, 63(2), 251-273.", "doi": "10.1016/j.jhevol.2012.05.004"},
    "detroit2019": {"cita": "Détroit, F., Mijares, A. S., Corny, J., Daver, G., Zanolli, C., Dizon, E., Robles, E., Grün, R., y Piper, P. J. (2019). A new species of Homo from the Late Pleistocene of the Philippines. Nature, 568(7751), 181-186.", "doi": "10.1038/s41586-019-1067-9"},
    "dirks2017": {"cita": "Dirks, P. H. G. M., et al. (2017). The age of Homo naledi and associated sediments in the Rising Star Cave, South Africa. eLife, 6, e24231.", "doi": "10.7554/eLife.24231"},
    "douka2019": {"cita": "Douka, K., et al. (2019). Age estimates for hominin fossils and the onset of the Upper Palaeolithic at Denisova Cave. Nature, 565, 640-644.", "doi": "10.1038/s41586-018-0870-z"},
    "deviese2021": {"cita": "Devièse, T., Abrams, G., Hajdinjak, M., et al. (2021). Reevaluating the timing of Neanderthal disappearance in Northwest Europe. PNAS, 118(12), e2022466118.", "doi": "10.1073/pnas.2022466118"},
    "macho2026": {"cita": "Macho, G. A., Neubauer, S., Zanolli, C., et al. (2026). The Taung child and the biogeographic and palaeoclimatic drivers of southern African hominin diversity. npj Palaeoecosystems, 1, 7.", "doi": "10.1038/s44513-026-00008-2"},
    "spoor2007": {"cita": "Spoor, F., Leakey, M. G., Gathogo, P. N., et al. (2007). Implications of new early Homo fossils from Ileret, east of Lake Turkana, Kenya. Nature, 448, 688-691.", "doi": "10.1038/nature05986"},
    "duval2018": {"cita": "Duval, M., et al. (2018). The first direct ESR dating of a hominin tooth from Atapuerca Gran Dolina TD-6 (Spain) supports the antiquity of Homo antecessor. Quaternary Geochronology, 47, 120-137.", "doi": "10.1016/j.quageo.2018.05.001"},
    "faupl2003": {"cita": "Faupl, P., Richter, W., y Urbanek, C. (2003). Dating of the Herto hominin fossils. Nature, 426, 621-622.", "doi": "10.1038/426621a"},
    "ferring2011": {"cita": "Ferring, R., et al. (2011). Earliest human occupations at Dmanisi (Georgian Caucasus) dated to 1.85-1.78 Ma. PNAS, 108(26), 10432-10436.", "doi": "10.1073/pnas.1106638108"},
    "frost2022": {"cita": "Frost, S. R., White, F. J., Reda, H. G., y Gilbert, C. C. (2022). Biochronology of South African hominin-bearing sites: A reassessment using cercopithecid primates. PNAS, 119(45), e2210627119.", "doi": "10.1073/pnas.2210627119"},
    "fu_mtdna2025": {"cita": "Fu, Q., et al. (2025). Denisovan mitochondrial DNA from dental calculus of the >146,000-year-old Harbin cranium. Cell.", "doi": "10.1016/j.cell.2025.05.040"},
    "fu_proteome2025": {"cita": "Fu, Q., et al. (2025). The proteome of the late Middle Pleistocene Harbin individual. Science, 389(6761), 704.", "doi": "10.1126/science.adu9677"},
    "fuss2017": {"cita": "Fuss, J., et al. (2017). Potential hominin affinities of Graecopithecus from the Late Miocene of Europe. PLOS ONE, 12(5), e0177127.", "doi": "10.1371/journal.pone.0177127"},
    "gabounia2002": {"cita": "Gabounia, L., de Lumley, M.-A., Vekua, A., Lordkipanidze, D., y de Lumley, H. (2002). Découverte d'un nouvel hominidé à Dmanissi (Transcaucasie, Géorgie). Comptes Rendus Palevol, 1(4), 243-253.", "doi": "10.1016/S1631-0683(02)00032-5"},
    "gebo1997": {"cita": "Gebo, D. L., et al. (1997). A hominoid genus from the early Miocene of Uganda. Science, 276(5311), 401-404.", "doi": "10.1126/science.276.5311.401"},
    "gibbon2014": {"cita": "Gibbon, R. J., Pickering, T. R., y Sutton, M. B. (2014). Cosmogenic nuclide burial dating of hominin-bearing Pleistocene cave deposits at Swartkrans, South Africa. Quaternary Geochronology, 24.", "doi": "10.1016/j.quageo.2014.07.004"},
    "granger2015": {"cita": "Granger, D. E., Gibbon, R. J., Kuman, K., et al. (2015). New cosmogenic burial ages for Sterkfontein Member 2 Australopithecus and Member 5 Oldowan. Nature, 522, 85-88.", "doi": "10.1038/nature14268"},
    "granger2022": {"cita": "Granger, D. E., Stratford, D., Bruxelles, L., et al. (2022). Cosmogenic nuclide dating of Australopithecus at Sterkfontein, South Africa. Proceedings of the National Academy of Sciences, 119(27), e2123516119.", "doi": "10.1073/pnas.2123516119"},
    "granger2023": {"cita": "Granger, D. E., Stratford, D., Bruxelles, L., Heaton, J. L., Pickering, T. R., Kuman, K., y Clarke, R. J. (2023). Monkey fossils do not negate cosmogenic dating at Sterkfontein. PNAS.", "doi": "10.1073/pnas.2300314120"},
    "grun1996": {"cita": "Grün, R., Brink, J. S., Spooner, N. A., et al. (1996). Direct dating of Florisbad hominid. Nature, 382, 500-501.", "doi": "10.1038/382500a0"},
    "grun2020": {"cita": "Grün, R., et al. (2020). Dating the skull from Broken Hill, Zambia, and its position in human evolution. Nature, 580, 372-375.", "doi": "10.1038/s41586-020-2165-4"},
    "grun2023": {"cita": "Grün, R., y Stringer, C. (2023). Direct dating of human fossils and the ever-changing story of human evolution. Quaternary Science Reviews, 322, 108379.", "doi": "10.1016/j.quascirev.2023.108379"},
    "haile_selassie2001": {"cita": "Haile-Selassie, Y. (2001). Late Miocene hominids from the Middle Awash, Ethiopia. Nature, 412, 178-181.", "doi": "10.1038/35084063"},
    "haile_selassie2015": {"cita": "Haile-Selassie, Y., et al. (2015). New species from Ethiopia further expands Middle Pliocene hominin diversity. Nature, 521, 483-488.", "doi": "10.1038/nature14448"},
    "haile_selassie2019": {"cita": "Haile-Selassie, Y., et al. (2019). A 3.8-million-year-old hominin cranium from Woranso-Mille, Ethiopia. Nature, 573, 214-219.", "doi": "10.1038/s41586-019-1513-8"},
    "haile_selassie2025": {"cita": "Haile-Selassie, Y., Schwartz, G. T., Prang, T. C., Saylor, B. Z., Deino, A., Gibert, L., Ragni, A., y Levin, N. E. (2025). New finds shed light on diet and locomotion in Australopithecus deyiremeda. Nature, 648, 640-648.", "doi": "10.1038/s41586-025-09714-4"},
    "harrison2011": {"cita": "Harrison, T. (2011). Hominins from the Upper Laetolil and Upper Ndolanya Beds, Laetoli. En T. Harrison (Ed.), Paleontology and Geology of Laetoli. Springer.", "doi": "10.1007/978-90-481-9962-4_7"},
    "hart2003": {"cita": "Hart, W. K., WoldeGabriel, G., Katoh, S., Renne, P. R., Suwa, G., Asfaw, B., y White, T. D. (2003). Réplica a Faupl et al. Nature, 426, 622.", "doi": "10.1038/426622a"},
    "herries2011": {"cita": "Herries, A. I. R., y Shaw, J. (2011). Palaeomagnetic analysis of the Sterkfontein palaeocave deposits. Journal of Human Evolution, 60(5).", "doi": "10.1016/j.jhevol.2010.09.001"},
    "herries2020": {"cita": "Herries, A. I. R., et al. (2020). Contemporaneity of Australopithecus, Paranthropus, and early Homo erectus in South Africa. Science, 368(6486), eaaw7293.", "doi": "10.1126/science.aaw7293"},
    "higham2014": {"cita": "Higham, T., et al. (2014). The timing and spatiotemporal patterning of Neanderthal disappearance. Nature, 512, 306-309.", "doi": "10.1038/nature13621"},
    "hublin2017": {"cita": "Hublin, J.-J., et al. (2017). New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens. Nature, 546(7657), 289-292.", "doi": "10.1038/nature22336"},
    "joordens2013": {"cita": "Joordens, J. C. A., et al. (2013). Improved age control on early Homo fossils from the upper Burgi Member at Koobi Fora, Kenya. Journal of Human Evolution, 65(6), 731-745.", "doi": "10.1016/j.jhevol.2013.09.002"},
    "katoh2016": {"cita": "Katoh, S., et al. (2016). New geological and palaeontological age constraint for the gorilla-human lineage split. Nature, 530, 215-218.", "doi": "10.1038/nature16510"},
    "kramers_dirks2017": {"cita": "Kramers, J. D., y Dirks, P. H. G. M. (2017). The age of fossil StW573 ('Little Foot'): An alternative interpretation of 26Al/10Be burial data. South African Journal of Science, 113(3/4).", "doi": "10.17159/sajs.2017/20160085"},
    "kuman2021": {"cita": "Kuman, K., Granger, D. E., Gibbon, R. J., et al. (2021). A new absolute date from Swartkrans Cave for the oldest occurrences of Paranthropus robustus and Oldowan stone tools in South Africa. Journal of Human Evolution, 156, 103000."},
    "kunimatsu2007": {"cita": "Kunimatsu, Y., et al. (2007). A new Late Miocene great ape from Kenya and its implications for the origins of African great apes and humans. PNAS, 104(49), 19220-19225.", "doi": "10.1073/pnas.0706190104"},
    "leakey1959": {"cita": "Leakey, L. S. B. (1959). A new fossil skull from Olduvai. Nature, 184, 491-493.", "doi": "10.1038/184491a0"},
    "leakey1995": {"cita": "Leakey, M. G., Feibel, C. S., McDougall, I., y Walker, A. (1995). New four-million-year-old hominid species from Kanapoi and Allia Bay, Kenya. Nature, 376, 565-571.", "doi": "10.1038/376565a0"},
    "leakey2001": {"cita": "Leakey, M. G., et al. (2001). New hominin genus from eastern Africa shows diverse middle Pliocene lineages. Nature, 410, 433-440.", "doi": "10.1038/35068500"},
    "lebatard2008": {"cita": "Lebatard, A.-E., et al. (2008). Cosmogenic nuclide dating of Sahelanthropus tchadensis and Australopithecus bahrelghazali: Mio-Pliocene hominids from Chad. PNAS, 105(9), 3226-3231.", "doi": "10.1073/pnas.0708015105"},
    "maclatchy2023": {"cita": "MacLatchy, L. M., et al. (2023). The evolution of hominoid locomotor versatility: Evidence from Moroto, a 21 Ma site in Uganda. Science, 380(6641), eabq2835.", "doi": "10.1126/science.abq2835"},
    "manzi2010": {"cita": "Manzi, G., et al. (2010). The new chronology of the Ceprano calvarium (Italy). Journal of Human Evolution, 59(5), 580-585.", "doi": "10.1016/j.jhevol.2010.06.010"},
    "martin2025": {"cita": "Martin, J. M., Morris-Obst, L., Leece, A. B., Baker, S., Herries, A. I. R., y Strait, D. S. (2025). The StW 573 Little Foot fossil should not be attributed to Australopithecus prometheus. American Journal of Biological Anthropology, 188(4), e70177.", "doi": "10.1002/ajpa.70177"},
    "mcdougall2012": {"cita": "McDougall, I., et al. (2012). New single crystal 40Ar/39Ar ages improve time scale for deposition of the Omo Group. Journal of the Geological Society, 169(2), 213-226.", "doi": "10.1144/0016-76492010-188"},
    "mcnulty2015": {"cita": "McNulty, K. P., Begun, D. R., Kelley, J., Manthi, F. K., y Mbua, E. N. (2015). A systematic revision of Proconsul with the description of a new genus of early Miocene hominoid. Journal of Human Evolution, 84, 42-61.", "doi": "10.1016/j.jhevol.2015.03.009"},
    "mijares2010": {"cita": "Mijares, A. S., Détroit, F., Piper, P., et al. (2010). New evidence for a 67,000-year-old human presence at Callao Cave, Luzon, Philippines. Journal of Human Evolution, 59(1).", "doi": "10.1016/j.jhevol.2010.04.008"},
    "moyasola2009": {"cita": "Moyà-Solà, S., et al. (2009). A unique Middle Miocene European hominoid and the origins of the great ape and human clade. PNAS, 106(24), 9601-9606.", "doi": "10.1073/pnas.0811730106"},
    "nomade2011": {"cita": "Nomade, S., Muttoni, G., Guillou, H., Robin, E., y Scardia, G. (2011). First 40Ar/39Ar age of the Ceprano man (central Italy). Quaternary Geochronology, 6(5), 453-457.", "doi": "10.1016/j.quageo.2011.03.008"},
    "phillips2023": {"cita": "Phillips, D., Matchan, E. L., Gleadow, A. J., et al. (2023). 40Ar/39Ar eruption ages of Turkana Basin tuffs: millennial-scale resolution constrains palaeoclimate proxy tuning models and hominin fossil ages. Journal of the Geological Society, 180(4), jgs2022-171.", "doi": "10.1144/jgs2022-171"},
    "pickering2011": {"cita": "Pickering, R., et al. (2011). Australopithecus sediba at 1.977 Ma and implications for the origins of the genus Homo. Science, 333, 1421-1423.", "doi": "10.1126/science.1203697"},
    "pickfordsenut2001": {"cita": "Pickford, M., y Senut, B. (2001). The geological and faunal context of Late Miocene hominid remains from Lukeino, Kenya. Comptes Rendus de l'Académie des Sciences, Série IIA, 332(2), 145-152."},
    "richter2017": {"cita": "Richter, D., et al. (2017). The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone Age. Nature, 546(7657), 293-296.", "doi": "10.1038/nature22335"},
    "rizal2020": {"cita": "Rizal, Y., Westaway, K. E., Zaim, Y., et al. (2020). Last appearance of Homo erectus at Ngandong, Java, 117,000-108,000 years ago. Nature, 577, 381-385.", "doi": "10.1038/s41586-019-1863-2"},
    "roksandic2022": {"cita": "Roksandic, M., Radović, P., Wu, X.-J., y Bae, C. J. (2022). Resolving the muddle in the middle: the case for Homo bodoensis sp. nov. Evolutionary Anthropology, 31(1), 20-29.", "doi": "10.1002/evan.21929"},
    "sawada2002": {"cita": "Sawada, Y., et al. (2002). The age of Orrorin tugenensis, an early hominid from the Tugen Hills, Kenya. Comptes Rendus Palevol, 1(5), 293-303.", "doi": "10.1016/S1631-0683(02)00036-2"},
    "shao2021": {"cita": "Shao, Q., et al. (2021). Geochemical provenancing and direct dating of the Harbin archaic human cranium. The Innovation, 2(3), 100131.", "doi": "10.1016/j.xinn.2021.100131"},
    "shao2026": {"cita": "Shao, Q., Wang, F., Ge, J., Bahain, J.-J., Voinchet, P., Hu, G., Jin, X., Grün, R., Bae, C. J., y Song, X. (2026). New U-series and coupled ESR/U-series dating of Xujiayao (northern China), the type site for Homo juluensis. Quaternary Science Reviews, 373, 109742.", "doi": "10.1016/j.quascirev.2025.109742"},
    "spoor2015": {"cita": "Spoor, F., et al. (2015). Reconstructed Homo habilis type OH 7 suggests deep-rooted species diversity in early Homo. Nature, 519, 83-86.", "doi": "10.1038/nature14224"},
    "sutikna2016": {"cita": "Sutikna, T., et al. (2016). Revised stratigraphy and chronology for Homo floresiensis at Liang Bua in Indonesia. Nature, 532(7599), 366-369.", "doi": "10.1038/nature17179"},
    "tsutaya2025": {"cita": "Tsutaya, T., et al. (2025). A male Denisovan mandible from Pleistocene Taiwan. Science.", "doi": "10.1126/science.ads3888"},
    "vidal2022": {"cita": "Vidal, C. M., et al. (2022). Age of the oldest known Homo sapiens from eastern Africa. Nature, 601, 579-583.", "doi": "10.1038/s41586-021-04275-8"},
    "vignaud2002": {"cita": "Vignaud, P., et al. (2002). Geology and palaeontology of the Upper Miocene Toros-Menalla hominid locality, Chad. Nature, 418, 152-155.", "doi": "10.1038/nature00880"},
    "villmoare2025": {"cita": "Villmoare, B., et al. (2025). New discoveries of Australopithecus and Homo from Ledi-Geraru, Ethiopia. Nature, 650, 374-380.", "doi": "10.1038/s41586-025-09390-4"},
    "wagner2010": {"cita": "Wagner, G. A., et al. (2010). Radiometric dating of the type-site for Homo heidelbergensis at Mauer, Germany. PNAS, 107(46), 19726-19730.", "doi": "10.1073/pnas.1012722107"},
    "white2003": {"cita": "White, T. D., Asfaw, B., DeGusta, D., Gilbert, H., Richards, G. D., Suwa, G., y Howell, F. C. (2003). Pleistocene Homo sapiens from Middle Awash, Ethiopia. Nature, 423(6941), 742-747.", "doi": "10.1038/nature01669"},
    "white2009": {"cita": "White, T. D., et al. (2009). Ardipithecus ramidus and the paleobiology of early hominids. Science, 326(5949), 75-86.", "doi": "10.1126/science.1175802"},
    "woldegabriel2001": {"cita": "WoldeGabriel, G., et al. (2001). Geology and palaeontology of the Late Miocene Middle Awash valley, Afar rift, Ethiopia. Nature, 412, 175-178.", "doi": "10.1038/35084058"},
    "woldegabriel2009": {"cita": "WoldeGabriel, G., et al. (2009). The geological, isotopic, botanical, invertebrate, and lower vertebrate surroundings of Ardipithecus ramidus. Science, 326(5949), 65e1-65e5.", "doi": "10.1126/science.1175817"},
    "wu_athreya2013": {"cita": "Wu, X.-J., y Athreya, S. (2013). A description of the geological context, discrete traits, and linear morphometrics of the Middle Pleistocene hominin from Dali, Shaanxi Province, China. American Journal of Physical Anthropology, 150(1), 141-157.", "doi": "10.1002/ajpa.22188"},
    "wu_bae2025": {"cita": "Wu, X.-J., y Bae, C. J. (2025). The Xujiayao hominin: a new form of large brained hominin in eastern Asia. PaleoAnthropology, 2025(2), 1011.", "doi": "10.48738/2025.iss2.1011"},
    "xia2024": {"cita": "Xia, H., et al. (2024). Middle and Late Pleistocene Denisovan subsistence at Baishiya Karst Cave. Nature, 632, 108-113.", "doi": "10.1038/s41586-024-07612-9"},
    "xiao2002": {"cita": "Xiao, J. L., Jin, C. Z., y Zhu, Y. Z. (2002). Age of the fossil Dali Man in north-central China deduced from chronostratigraphy of the loess-paleosol sequence. Quaternary Science Reviews, 21, 2191-2198."},
}


def fuentes_datacion(entry: dict) -> str:
    fuentes = FUENTES_CRONOLOGIA
    items = []
    for sid in entry.get("source_ids", []):
        if sid not in fuentes:
            raise SystemExit(f"Fuente de datación sin cita en fuentes_cronologia.json: {sid}")
        f = fuentes[sid]
        enlace = (f' <a href="https://doi.org/{e(f["doi"])}" target="_blank" rel="noopener noreferrer">https://doi.org/{e(f["doi"])}</a>'
                  if f.get("doi") else "")
        items.append(f'<li>{e(f["cita"])}{enlace}</li>')
    if not items:
        return ""
    return ('<details class="pb-crono-fuentes"><summary>Fuentes de la datación</summary><ul>' + "".join(items) + "</ul></details>"
            f'<p class="pb-crono-nota">Registro revisado uno a uno con la bibliografía el {FECHAS_REVISION_PROPIAS.get(entry.get("id"), FECHA_REVISION_CRONOLOGIA)}. Una datación posterior puede cambiarlo.</p>')


def fmt_ma(ma: float) -> str:
    if ma == 0:
        return "presente"
    if ma >= 1:
        if ma == int(ma):
            return f"{int(ma)}" if ma >= 10 else f"{ma:.1f}".replace(".", ",")
        return f"{ma:.2f}".rstrip("0").rstrip(".").replace(".", ",")
    return f"{round(ma * 1000):d}"


def unidad(ma: float) -> str:
    return "Ma" if ma >= 1 else "ka"


# 10-12-2026 · Decisión de la titular: la cronología tipada se extiende a todo el recurso, después de revisar uno a uno los
# 50 registros contra la bibliografía (informes del Datador en docs/validacion/resultados/). Las correcciones se aplican
# aquí, sin modificar catalog.json; cada una indica su fuente. scripts/generar_cronologia_tipada.py usa esta misma capa
# para el atlas, el recorrido y el DEA, así que las cuatro entradas muestran lo mismo.
CORRECCIONES_CRONOLOGIA: dict = {
    # Lote 00 (docs/validacion/resultados/2026-12-10_cronologia-revision-50-registros.md)
    "rhodesiensis": {
        "method": "Datación directa del cráneo por series de uranio (LA-ICP-MS) en el fragmento basioccipital: media ponderada de dos análisis. La combinación de series de uranio y ESR en el esmalte solo fija un límite superior de 322 ka (2σ)",
        "_fuente": "Grün et al. (2020)"},
    "omo_i": {
        "display": "Omo I: edad mínima inferida de 233 ± 22 ka (2σ)",
        "uncertainty": {"value_ka": 22, "definition": "± 22 ka a 2σ (Vidal et al., 2022)"},
        "method": "Correlación geoquímica de la toba KHS, que se superpone al Miembro I unos 1,4 m por encima de Omo I, con las pómez proximales de la erupción del Shala, datadas por 40Ar/39Ar en sanidina",
        "_fuente": "Vidal et al. (2022)"},
    "penghu": {
        "display": "Penghu 1: menos de 450 ka; ventanas más probables de 190 a 130 ka o de 70 a 10 ka",
        "method": "Contenido en elementos traza, bioestratigrafía y cambios del nivel del mar; la datación directa por series de uranio no fue satisfactoria",
        "_fuente": "Tsutaya et al. (2025)"},
    "denisova": {
        "display": "Linaje denisovano: sin duración única. Registro fósil publicado discontinuo de ca. 200 a 32 ka (cueva de Denisova, desde unos 195 ka; Baishiya, costilla de unos 48-32 ka; Harbin, al menos 146 ka), que no equivale a la duración del linaje",
        "source_ids": ["douka2019", "xia2024", "shao2021", "tsutaya2025", "fu_proteome2025", "fu_mtdna2025"],
        "_fuente": "Douka et al. (2019); Xia et al. (2024); Shao et al. (2021)"},
    "longi": {
        "display": "Harbin: al menos 146 ka (series de uranio directas sobre el cráneo); horizonte regional de procedencia de 309 a 138 ka (OSL)",
        "dating_relation": "direct",
        "method": "Series de uranio aplicadas directamente sobre el cráneo (n = 10), que dan una edad mínima; la luminiscencia (OSL) de la Formación Upper Huangshan acota el horizonte regional de procedencia. No equivale a una fecha puntual ni a la duración de la especie",
        "source_ids": ["shao2021", "fu_proteome2025", "fu_mtdna2025"],
        "_fuente": "Shao et al. (2021)"},
    "proconsul": {"source_ids": ["mcnulty2015"], "_fuente": "McNulty et al. (2015)"},
    "morotopithecus": {
        "kind": "minimum_age",
        "estimate_ka": 20950,
        "uncertainty": {"value_ka": 46, "definition": "± 0,046 Ma publicado; nivel σ no comprobado"},
        "display": "Moroto II: al menos unos 21 Ma (40Ar/39Ar de los basaltos que cubren los sedimentos fosilíferos: 20,950 ± 0,046 Ma); la propuesta bioestratigráfica de ~17,5 Ma queda descartada",
        "dating_relation": "indirect",
        "method": "40Ar/39Ar de los basaltos que cubren directamente los sedimentos fosilíferos de Moroto II; da una edad mínima para el yacimiento, no la duración del taxón",
        "semantic_scope": "locality_minimum_age",
        "source_ids": ["maclatchy2023", "gebo1997"],
        "_fuente": "MacLatchy et al. (2023)"},
    "pierolapithecus": {
        "estimate_ka": 12000,
        "display": "IPS 21350 (ACM/BCV1): edad estimada ~12,0 Ma",
        "method": "Interpolación magnetoestratigráfica en la serie de Abocador de Can Mata, según su revisión de 2017",
        "source_ids": ["alba2017", "casanovasvilar2011", "alba2012"],
        "_fuente": "Alba et al. (2017)"},
    "anoiapithecus": {
        "estimate_ka": 12000,
        "display": "IPS 43000 (ACM/C3-Aj): ~12,0 Ma, subcrón C5r.3r",
        "method": "Magnetoestratigrafía de la serie de Abocador de Can Mata (subcrón C5r.3r) y bioestratigrafía local; edad actualizada en la revisión de 2017",
        "source_ids": ["alba2017", "moyasola2009", "casanovasvilar2011"],
        "_fuente": "Alba et al. (2017); Moyà-Solà et al. (2009)"},
    "nakalipithecus": {
        "method": "40Ar/39Ar en anortoclasa de pómez del techo del Miembro Inferior (9,82 ± 0,09 y 9,90 ± 0,09 Ma) y magnetoestratigrafía; intervalo de ocurrencia local, no duración taxonómica",
        "_fuente": "Kunimatsu et al. (2007)"},
    "graecopithecus": {
        "display": "Graecopithecus: ocurrencias publicadas en Pyrgos (7,18-7,17 Ma) y Azmaka (~7,24 Ma); no se convierten en una duración continua",
        "method": "Magnetoestratigrafía y bioestratigrafía de dos localidades distintas; no se fusionan en un intervalo continuo ni se tratan como alternativas del mismo espécimen",
        "_fuente": "Böhme et al. (2017); Fuss et al. (2017)"},
    "orrorin": {
        "method": "K-Ar de lavas y magnetoestratigrafía de la Formación Lukeino, acumulada entre 6,0 y 5,7 Ma; se conserva como estimación aproximada, no como duración",
        "source_ids": ["sawada2002", "pickfordsenut2001"],
        "_fuente": "Sawada et al. (2002)"},
    "kadabba": {"source_ids": ["haile_selassie2001", "woldegabriel2001"], "_fuente": "WoldeGabriel et al. (2001)"},
    "afarensis": {
        "display": "Australopithecus afarensis: ocurrencias bien constreñidas ca. 3,85-2,95 Ma; envolvente del registro fósil seleccionado, no duración taxonómica continua",
        "intervals_ka": [[2950, 3850]],
        "method": "Límite antiguo por 40Ar/39Ar de las tobas del Laetolil Superior, que sustituye a las fechas K-Ar de 1976; límite reciente por la última aparición documentada (Kada Hadar 2, Hadar). Si se acepta el frontal de Belohdelie, el límite antiguo se acerca a 3,9 Ma. La envolvente no prueba ocupación continua",
        "source_ids": ["deino2011", "villmoare2025", "haile_selassie2019"],
        "_fuente": "Deino (2011); Villmoare et al. (2025)"},
    # Lote 01 (docs/validacion/resultados/2026-12-10_cronologia-revision-50-registros.md)
    "deyiremeda": {
        "method": "Edad de los depósitos de Burtele (Woranso-Mille) que contienen el material diagnóstico, en el cron C2An.3n; se fecha el depósito, no el taxón",
        "source_ids": ["haile_selassie2015", "haile_selassie2025"],
        "_fuente": "Haile-Selassie et al. (2015, 2025)"},
    "bahrelghazali": {
        "method": "Datación cosmogénica autigénica 10Be/9Be de una pelita situada dentro del nivel sedimentario que contiene el holotipo KT12/H1",
        "_fuente": "Lebatard et al. (2008)"},
    "kenyanthropus": {
        "method": "Interpolación lineal de la posición estratigráfica del holotipo entre la toba Lokochot (3,57 Ma) y la toba Tulu Bor (3,40 Ma); no se agregan otros ejemplares en una duración taxonómica",
        "_fuente": "Leakey et al. (2001)"},
    "africanus": {"source_ids": ["granger2022", "granger2023", "frost2022"], "_fuente": "Granger et al. (2023)"},
    "prometheus": {
        "display": "StW 573 («Little Foot»): edad y atribución discutidas; 3,67 ± 0,16 Ma por datación cosmogénica (Granger et al., 2015), como máximo 2,8 Ma según otra lectura de esos datos (Kramers y Dirks, 2017) y ~2,6-2,0 Ma por biocronología (Frost et al., 2022). Martin et al. (2025) rechazan atribuirlo a A. prometheus",
        "source_ids": ["granger2015", "kramers_dirks2017", "frost2022", "martin2025"],
        "_fuente": "Kramers y Dirks (2017); Martin et al. (2025)"},
    "garhi": {"source_ids": ["asfaw1999", "deheinzelin1999", "brown2013"], "_fuente": "Brown et al. (2013)"},
    "sediba": {
        "method": "U-Pb de la colada estalagmítica que sella los sedimentos fosilíferos, combinado con paleomagnetismo y estratigrafía; fecha del evento deposicional, no duración taxonómica",
        "_fuente": "Pickering et al. (2011)"},
    "boisei": {"source_ids": ["blumenschine2012", "deino2012", "leakey1959"], "_fuente": "Deino (2012)"},
    "robustus": {
        "display": "Paranthropus robustus en Swartkrans: ocurrencias en depósitos datados ~2,22-0,96 Ma; envolvente local, no presencia continua",
        "intervals_ka": [[960, 2220]],
        "method": "Datación cosmogénica 26Al/10Be por enterramiento (simple e isócrona) de los miembros 1 y 3 de Swartkrans, que contienen fósiles asignados a P. robustus; envolvente del registro local sin inferir ocupación continua",
        "source_ids": ["kuman2021", "gibbon2014"],
        "_fuente": "Kuman et al. (2021); Gibbon et al. (2014)"},
    "habilis": {
        "display": "Homo habilis: cronología taxonómica no colapsada. El holotipo OH 7 tiene ~1,8 Ma; los extremos propuestos dependen de atribuciones discutidas (p. ej., A.L. 666-1 y KNM-ER 42703)",
        "source_ids": ["spoor2015"],
        "_fuente": "Spoor et al. (2015); se retira wood2016, que no se pudo identificar"},
    "rudolfensis": {
        "uncertainty": {"value_ka": 34, "definition": "± 0,034 Ma derivado de la tasa de acumulación y de la edad de la base; nivel σ no indicado"},
        "method": "Extrapolación de la tasa de acumulación sedimentaria desde la base del subcrón Olduvai hasta la posición de KNM-ER 1470, con una tasa de 23,0 cm/ka (magnetoestratigrafía y estratigrafía isotópica de Sr); fecha contextual del holotipo, no duración de H. rudolfensis",
        "_fuente": "Joordens et al. (2013)"},
    # 26-12-2026 · Localizada la datación primaria del esqueleto (Brown y Feibel, 1985: 1,60 ± 0,05 Ma). La cifra de 1,47 Ma se
    # leyó en una tabla de Carlson et al. (2026); no se ha podido leer en McDougall et al. (2012), que deja de figurar.
    "erectus": {
        "method": "Marco cronológico combinado de Drimolen Main Quarry; intervalo contextual del cráneo DNH 134, no duración global de Homo erectus. Otro equipo (Phillips et al., 2023) plantea que el cráneo podría ser algo más reciente, de entre 1,98 y 1,93 Ma, aunque no descarta la fecha original",
        "source_ids": ["herries2020", "phillips2023"],
        "_fuente": "Herries et al. (2020); Phillips et al. (2023)"},
    "ergaster": {
        "kind": "alternative_intervals", "intervals_ka": [[1470, 1470], [1550, 1650]],
        "display": "KNM-WT 15000 (Nariokotome), habitualmente atribuido a Homo ergaster/erectus: 1,60 ± 0,05 Ma en la datación original o ~1,47 Ma en trabajos recientes",
        "method": "Correlación, por su composición, de las capas de ceniza volcánica (tobas) del Complejo Okote, en Koobi Fora, con estratos del oeste del lago Turkana y del bajo Omo. La cifra de ~1,47 Ma procede de fuentes secundarias y su datación primaria no se ha localizado. El registro se refiere al espécimen y no resuelve la delimitación ergaster/erectus",
        "source_ids": ["brown_feibel1985", "will_stock2015", "carlson2026"],
        "_fuente": "Brown y Feibel (1985); Will y Stock (2015); Carlson et al. (2026)"},
    "georgicus": {
        "display": "«Homo georgicus»: el paleodeme de Dmanisi está firmemente situado hacia 1,77 Ma, pero la validez y el alcance del nombre específico no se convierten aquí en un rango taxonómico",
        "source_ids": ["gabounia2002", "ferring2011"],
        "_fuente": "Ferring et al. (2011); Gabounia et al. (2002)"},
    # Lote 02 (docs/validacion/resultados/2026-12-10_cronologia-revision-50-registros.md)
    "cepranensis": {
        "kind": "alternative_intervals",
        "display": "Ceprano (CE 0001): cronología discutida; ~430-385 ka (MIS 11, marco multidisciplinar) o 353 ± 4 ka (1σ; 40Ar/39Ar en feldespatos potásicos de los sedimentos portadores, MIS 10)",
        "intervals_ka": [[349, 357], [385, 430]],
        "method": "Dos estimaciones publicadas que discrepan en unos 100 ka: el marco geoestratigráfico, sedimentológico y palinológico de Campogrande y la datación 40Ar/39Ar de los sedimentos que contenían la calvaria; no duración de Homo cepranensis",
        "source_ids": ["manzi2010", "nomade2011"],
        "_fuente": "Nomade et al. (2011)"},
    "heidelbergensis": {
        "method": "ESR/series de uranio en dientes de mamíferos y radiofluorescencia infrarroja (IR-RF) en granos de feldespato potásico del horizonte de Mauer; edad del nivel tipo, no duración del taxón",
        "_fuente": "Wagner et al. (2010)"},
    "bodoensis": {
        "method": "40Ar/39Ar por fusión láser, tefrocronología y bioestratigrafía del Upper Bodo Sand Unit; se fecha el contexto del cráneo Bodo 1 sin convertir la propuesta Homo bodoensis en una duración taxonómica",
        "_fuente": "Clark et al. (1994)"},
    "helmei": {"source_ids": ["berger_hawks2023", "grun1996"], "_fuente": "Berger y Hawks (2023); Grün et al. (1996)"},
    "daliensis": {
        "kind": "closed_interval",
        "intervals_ka": [[260, 270]],
        "display": "Cráneo de Dali (Dali 1): edad contextual inferida ~270-260 ka",
        "method": "Cronoestratigrafía del loess-paleosuelo del lugar de hallazgo y luminiscencia pIRIR290 (267,7 ± 13,9 y 258,3 ± 14,2 ka), que sitúa el cráneo al final de L3 (MIS 8); edad inferida del espécimen, no duración de «Homo daliensis»",
        "source_ids": ["xiao2002", "dali_luminiscencia2017", "wu_athreya2013"],
        "_fuente": "Quaternary International 434 (2017)"},
    "juluensis": {
        "display": "Homininos de Xujiayao, nivel cultural superior: límites bayesianos centrales ~199-138 ka (199 ± 8 / 138 ± 10 ka, 1σ)",
        "_fuente": "Shao et al. (2026)"},
    "soloensis": {
        "method": "Modelo bayesiano de 52 estimaciones radiométricas: luminiscencia, 40Ar/39Ar y series de uranio para las terrazas, US-ESR en fauna y series de uranio en espeleotemas; ventana del bone bed de Ngandong, no duración de una subespecie",
        "_fuente": "Rizal et al. (2020)"},
    "gautengensis": {"source_ids": ["curnoe2010", "herries2011"], "_fuente": "Herries y Shaw (2011); Curnoe (2010)"},
    "idaltu": {
        "method": "40Ar/39Ar y marco estratigráfico del Upper Herto Member: Clark et al. publicaron 160-154 ka; Faupl et al. cuestionaron el límite joven de 154 ± 7 ka, que descansa en una correlación tefroquímica, y Vidal et al. (2022) recogen ~160-155 ka como estimación previa, pendiente de confirmar. Ventana publicada y discutida, no duración de H. sapiens idaltu",
        "source_ids": ["white2003", "clark2003", "faupl2003", "hart2003", "vidal2022"],
        "_fuente": "Hart et al. (2003); Vidal et al. (2022)"},
    "neander": {
        "display": "Homo neanderthalensis: no se fija una duración taxonómica única; la Sima de los Huesos (~430 ka) documenta raíces neandertales, y el final del Musteriense se modeliza en 41,0-39,3 ka cal BP en Europa",
        "method": "Morfología y cronología de la Sima de los Huesos combinadas con modelos bayesianos de radiocarbono de 40 yacimientos. Esos modelos fechan el final del Musteriense, un indicador arqueológico, no restos neandertales",
        "_fuente": "Higham et al. (2014)"},
    "flores": {
        "method": "Estratigrafía revisada de Liang Bua; IRSL y TL de sedimentos, 40Ar/39Ar de tefras y 234U/230Th por ablación láser en huesos de H. floresiensis y en espeleotemas. Restos esqueléticos ~100-60 ka; los artefactos (~190-50 ka) se mantienen aparte; no duración del taxón",
        "_fuente": "Sutikna et al. (2016)"},
    # 23-12-2026 · Decisión de la titular: la edad mínima pasa de 66,7 a 134 ka (docs/validacion/resultados/2026-12-23_edad_luzonensis.md).
    "luzon": {
        "display": "Homo luzonensis (cueva de Callao): edad mínima por series de uranio de 134 ± 14 ka (2σ)",
        "estimate_ka": 134,
        "uncertainty": {"value_ka": 14, "definition": "± 14 ka a 2σ (Grün y Stringer, 2023)"},
        "method": "Series de uranio directas en el fósil CCH9, media de los análisis por ablación láser. Los autores consideran probable que todos los restos tengan edades similares y atribuyen las más jóvenes (66,7 ± 1 ka en CCH1; unos 50 ka en CCH6-a) a uranio incorporado después. Es una edad mínima: no fija ni el comienzo ni el final de la especie",
        "source_ids": ["grun2023", "mijares2010", "detroit2019"],
        "_fuente": "Grün y Stringer (2023)"},
}
# 11-12-2026 · Decisión de la titular: ninguna entrada del recorrido queda como «cronología no determinada» mientras el
# recorrido le da un intervalo (el alumnado veía dos respuestas según la puerta). Cada una pasa a un intervalo del
# registro fósil datado, con sus extremos y el tipo de datación; lo que no se ha podido verificar se retira.
# Informe: docs/validacion/resultados/2026-12-11_cronologia-diez-entradas.md
CORRECCIONES_CRONOLOGIA_2026_12_11: dict = {
    "sapiens": {
        "kind": "closed_interval", "intervals_ka": [[0, 315]], "dating_relation": "mixed",
        "display": "Homo sapiens: registro fósil desde unos 315 ka (Jebel Irhoud) hasta el presente; Omo I tiene una edad mínima de 233 ± 22 ka",
        "method": "Jebel Irhoud: termoluminiscencia de sílex quemados del mismo nivel (315 ± 34 ka; indirecta) y US-ESR en un diente de Irhoud 3 (286 ± 32 ka; directa). Omo I: toba que lo cubre (edad mínima; indirecta)",
        "source_ids": ["richter2017", "hublin2017", "vidal2022"],
        "_fuente": "Richter et al. (2017); Vidal et al. (2022)"},
    "neander": {
        "kind": "closed_interval", "intervals_ka": [[40, 430]], "dating_relation": "mixed",
        "display": "Homo neanderthalensis: de unos 430 ka (Sima de los Huesos, linaje neandertal temprano) a unos 40 ka",
        "method": "Extremo antiguo: sedimentos y espeleotemas que encierran los fósiles de la Sima de los Huesos (indirecta). Extremo reciente: radiocarbono directo de huesos neandertales de Spy, Engis y Fonds-de-Forêt (44,2-40,6 ka cal BP, 95,4 %; directa), coherente con el final del Musteriense en Europa (41,0-39,3 ka cal BP)",
        "source_ids": ["arsuaga2014", "deviese2021", "higham2014"],
        "_fuente": "Arsuaga et al. (2014); Devièse et al. (2021)"},
    "habilis": {
        "kind": "closed_interval", "intervals_ka": [[1440, 2300]], "dating_relation": "indirect",
        "display": "Homo habilis: de unos 2,3 Ma (A.L. 666-1, atribuido a Homo aff. habilis) a unos 1,44 Ma (KNM-ER 42703); el holotipo OH 7 tiene ~1,8 Ma",
        "method": "Ambos extremos se fechan por las tobas volcánicas y la estratigrafía de los yacimientos (indirecta); la atribución del extremo antiguo es discutida",
        "source_ids": ["spoor2015", "spoor2007"],
        "_fuente": "Spoor et al. (2007, 2015)"},
    "africanus": {
        "kind": "closed_interval", "intervals_ka": [[2000, 3400]], "dating_relation": "indirect",
        "display": "Australopithecus africanus: de unos 3,4 a 2,0 Ma, con la parte antigua discutida. Taung, el holotipo, tiene 2,96-3,03 Ma; Sterkfontein (Miembro 4) da unos 3,4 Ma por nucleidos cosmogénicos o unos 2,6-2,0 Ma por biocronología",
        "method": "Taung: U-Pb de una colada correlacionada con el depósito del fósil (edad mínima, 2,962 ± 0,059 Ma) y paleomagnetismo (máxima). Sterkfontein: enterramiento 26Al/10Be de los sedimentos frente a biocronología de cercopitécidos. Todas indirectas",
        "source_ids": ["macho2026", "granger2022", "granger2023", "frost2022"],
        "_fuente": "Macho et al. (2026); Granger et al. (2022); Frost et al. (2022)"},
    "prometheus": {
        "kind": "alternative_intervals", "intervals_ka": [[2000, 2800], [3510, 3830]], "dating_relation": "indirect",
        "method": "Enterramiento 26Al/10Be de los sedimentos de la Silberberg Grotto y su reinterpretación, más biocronología del Miembro 2 (todas indirectas). Ventanas alternativas de un solo fósil, no duración de A. prometheus",
        "_fuente": "Granger et al. (2015); Kramers y Dirks (2017)"},
    "georgicus": {
        "kind": "closed_interval", "intervals_ka": [[1760, 1780]], "dating_relation": "indirect",
        "display": "Fósiles de Dmanisi (estrato B): ~1,78-1,76 Ma; las primeras herramientas del yacimiento son algo anteriores (1,85-1,78 Ma). Muchos autores incluyen estos fósiles en Homo erectus",
        "method": "40Ar/39Ar del basalto de Masavera (1,85 Ma), paleomagnetismo (comienzo del Matuyama superior) y fauna (indirecta)",
        "_fuente": "Ferring et al. (2011)"},
    "helmei": {
        "kind": "closed_interval", "intervals_ka": [[154, 212]], "dating_relation": "indirect",
        "display": "Cráneo de Florisbad: 212-154 ka (1σ), por luminiscencia de una capa anterior (198 ± 14 ka) y otra posterior (168 ± 14 ka). La fecha antigua, 259 ± 35 ka, es de un molar: se discuten su cálculo y su relación con el cráneo",
        "method": "Luminiscencia (OSL) en granos de cuarzo de dos capas: la N, anterior al cráneo, y la M, posterior. Se fecha el sedimento, no el hueso. La posición del cráneo respecto a esas capas es la que describió T. F. Dreyer, que excavó el yacimiento en los años treinta",
        "source_ids": ["ecker2026", "berger_hawks2023", "grun1996"],
        "_fuente": "Ecker et al. (2026); Berger y Hawks (2023); Grün et al. (1996)"},
    "denisova": {
        "kind": "closed_interval", "intervals_ka": [[32, 200]], "dating_relation": "mixed",
        "_fuente": "Douka et al. (2019); Xia et al. (2024)"},
    "proconsul": {
        "kind": "closed_interval", "intervals_ka": [[19000, 22500]], "dating_relation": "indirect",
        "display": "Proconsul en sentido estricto (Tinderet y Uganda): ca. 22,5-19 Ma; Meswa Bridge, quizá 22,5 Ma; Koru y Legetet, unos 20-19 Ma. Se retira el intervalo heredado de 23-14 Ma, que no se ha podido verificar",
        "method": "Edades K-Ar de las lavas y tobas de las localidades y correlación faunística (indirectas)",
        "source_ids": ["mcnulty2015"],
        "_fuente": "McNulty et al. (2015); Datador, 11-12-2026"},
    "graecopithecus": {
        "kind": "closed_interval", "intervals_ka": [[7170, 7240]], "dating_relation": "indirect",
        "display": "Graecopithecus freybergi, hominino posible: Pyrgos (~7,175 Ma) y Azmaka (~7,24 Ma)",
        "_fuente": "Böhme et al. (2017); Fuss et al. (2017)"},
}
for _k, _v in CORRECCIONES_CRONOLOGIA_2026_12_11.items():
    CORRECCIONES_CRONOLOGIA.setdefault(_k, {}).update(_v)

FECHA_REVISION_CRONOLOGIA = "10-12-2026"
# Registros revisados después de esa fecha.
FECHAS_REVISION_PROPIAS = {"helmei": "31-12-2026"}


def cronologia_revisada(records: dict) -> dict:
    out = {}
    for key, entry in records.items():
        nuevo = dict(entry)
        for campo, valor in CORRECCIONES_CRONOLOGIA.get(key, {}).items():
            if campo.startswith("_"):
                continue
            nuevo[campo] = valor
        out[key] = nuevo
    faltan = set(CORRECCIONES_CRONOLOGIA) - set(records)
    if faltan:
        raise SystemExit(f"Correcciones de cronología para registros inexistentes: {sorted(faltan)}")
    return out


def texto_orientativo(sp_id: str, entry: dict, intervalos: dict) -> str:
    if entry.get("kind") != "unknown":
        return ""
    rango = intervalos.get(sp_id)
    if not rango:
        return ""
    desde, hasta = rango
    if desde == hasta:
        return f"hacia {fmt_ma(desde)} {unidad(desde)}"
    if hasta == 0:
        return f"de {fmt_ma(desde)} {unidad(desde)} al presente"
    if unidad(desde) == unidad(hasta):
        return f"de {fmt_ma(desde)} a {fmt_ma(hasta)} {unidad(desde)}"
    return f"de {fmt_ma(desde)} {unidad(desde)} a {fmt_ma(hasta)} {unidad(hasta)}"


def intervalo_orientativo(sp_id: str, entry: dict, intervalos: dict) -> str:
    if entry.get("kind") != "unknown":
        return ""
    rango = intervalos.get(sp_id)
    if not rango:
        return ""
    desde, hasta = rango
    if desde == hasta:
        texto = f"hacia {fmt_ma(desde)} {unidad(desde)}"
    elif hasta == 0:
        texto = f"de {fmt_ma(desde)} {unidad(desde)} al presente"
    elif unidad(desde) == unidad(hasta):
        texto = f"de {fmt_ma(desde)} a {fmt_ma(hasta)} {unidad(desde)}"
    else:
        texto = f"de {fmt_ma(desde)} {unidad(desde)} a {fmt_ma(hasta)} {unidad(hasta)}"
    return f" <strong>Intervalo orientativo del atlas y del recorrido:</strong> {texto}."


# Localidad mostrada cuando la del catálogo contradice al atlas (catalog.json se conserva intacto).
CORRECCIONES_UBICACION = {
    # H. erectus: sus fósiles más antiguos son africanos (Drimolen, ~2,0 Ma; Martin et al., 2026, Annals of Human Biology,
    # https://doi.org/10.1080/03014460.2026.2725046); el atlas dice «África y Eurasia».
    "erectus": ("Asia", "África y Eurasia"),
    # Dryopithecus es un género europeo (localidad tipo: Saint-Gaudens); la mención a África no tenía fuente (auditoría de 23-12-2026).
    "dryopithecus": ("África y Europa", "Europa"),
}


# 06-12-2026 · Auditoría didáctica, visual y científica (CI-5): catalog.json guarda estos campos como códigos en inglés
# (se conserva intacto); aquí se traducen solo para mostrarlos.
ENTIDAD = {"specimen": "espécimen", "taxon": "taxón", "population": "población", "lineage": "linaje"}
RELACION_DATACION = {"direct": "directa", "indirect": "indirecta", "mixed": "mixta"}

# 06-12-2026 · Correcciones de texto mostradas sin modificar catalog.json (catálogo original preservado). Cada una con su
# fuente; se comprueba en la construcción que el texto original sigue presente, para no aplicar una corrección a ciegas.
# 23-12-2026 · Auditoría de las 50 fichas (docs/validacion/resultados/2026-12-23_auditoria_fichas.md): correcciones por campo.
# Se aplican después de CORRECCIONES_DESCRIPCION y CORRECCIONES_TECNICAS; catalog.json no se modifica.
CORRECCIONES_AUDITORIA_2026_12_23 = {'dryopithecus': {'descripcion': [('europeo, con posibles vínculos africanos.', 'europeo.')]},
 'orrorin': {'descripcion': [('aunque la interpretación sigue siendo discutida en la literatura especializada '
                              '(Richmond &amp; Jungers, 2008)',
                              'y Richmond y Jungers (2008) concluyen que era bípedo, con un fémur parecido al de los '
                              'australopitecos')],
             'debate': [('Richmond & Jungers (2008, Science, DOI 10.1126/science.1158207) cuestionaron que el ángulo '
                         'femoral distingue con claridad a Orrorin de cuadrúpedos con postura vertical.',
                         'Richmond y Jungers (2008, Science, DOI 10.1126/science.1154197) lo apoyan: el fémur se '
                         'parece sobre todo al de Australopithecus y Paranthropus, sin una relación más estrecha con '
                         'Homo.')],
             'anatomia_postcraneal': [(' Parte de diente del pie con morfología compatible con postura vertical.',
                                       '')]},
 'ramidus': {'descripcion': [('los análisis isotópicos del entorno confirman que vivió en bosque denso, no en sabana',
                              'su entorno se discute: White et al. (2009) lo describen como arbolado, mientras que '
                              'Cerling et al. (2010) lo interpretan como sabana arbolada o arbustiva')],
             'paleoecologia': [('Bosque tropical húmedo con cobertura del dosel >70%, según análisis isotópico de la '
                                'fauna asociada del Middle Awash.',
                                'Entorno discutido: arbolado, de arboleda a manchas de bosque, según White et al. '
                                '(2009); sabana arbolada o arbustiva, con un 25 % o menos de cubierta leñosa, según '
                                'Cerling et al. (2010).')]},
 'anamensis': {'descripcion': [('así como de Maka y Kanapoi (Etiopía)',
                                'así como de Asa Issie, Aramis y Woranso-Mille (Etiopía)'),
                               ('La tibia proximal KNM-KP 29281', 'La tibia proximal KNM-KP 29285')]},
 'deyiremeda': {'descripcion': [('fue descubierta en 2015 por Haile-Selassie et al. en Woranso-Mille (Etiopía) y '
                                 'publicada en Nature.',
                                 'se halló en 2011 en Woranso-Mille (Etiopía) y la describieron Haile-Selassie et '
                                 'al. (2015) en Nature.')],
                'anatomia_postcraneal': [('No recuperada.',
                                          'Pie parcial de Burtele (BRT-VP-2/73), atribuido a la especie en 2025: '
                                          'conserva rasgos de agarre (Haile-Selassie et al., 2025).')]},
 'kenyanthropus': {'descripcion': [('fue descubierto en 2001 por Justus Erus en el lago Turkana occidental y '
                                    'descrito por Meave Leakey et al.',
                                    'fue hallado en 1999 por Justus Erus en el lago Turkana occidental y descrito en '
                                    '2001 por Meave Leakey et al.')]},
 'garhi': {'descripcion': [('fue descubierto en 1999 en Bouri (cuenca del Middle Awash, Etiopía) y publicado por '
                            'Asfaw et al. en Science.',
                            'fue hallado en 1997 en Bouri (cuenca del Middle Awash, Etiopía) y descrito por Asfaw et '
                            'al. (1999) en Science.')],
           'descripcion_tecnica': [('Fémur largo y grácil para un australopiteco.', 'Cresta sagital.')],
           'anatomia_craneal': [('Sin cresta sagital marcada.', 'Cresta sagital en el holotipo.')],
           'anatomia_postcraneal': [('Fémur con longitud mayor a la esperada para un australopiteco. Húmero con '
                                     'longitud similar.',
                                     'No hay poscráneo atribuido con seguridad: el esqueleto parcial hallado en la '
                                     'misma zona, de fémur largo, no se asignó a ninguna especie (de Heinzelin et '
                                     'al., 1999).')],
           'debate': [('aunque el fémur largo sugiere un postcráneo más derivado',
                       'y el fémur largo hallado en Bouri no se ha asignado a la especie')]},
 'sediba': {'descripcion': [('descubierta por Lee Berger et al. en 2010 en Malapa (Cradle of Humankind, Sudáfrica)',
                             'hallada en 2008 en Malapa (Cradle of Humankind, Sudáfrica) y descrita por Lee Berger '
                             'et al. en 2010'),
                            ('El análisis del contenido del tracto digestivo reveló consumo de corteza, hojas y '
                             'fruta',
                             'El análisis del sarro dental, los isótopos y el desgaste de los dientes reveló consumo '
                             'de corteza, hojas y fruta (Henry et al., 2012)')]},
 'boisei': {'anatomia_postcraneal': [('Cuerpo robusto. Escápula con morfología diferente a la de australopitecos.',
                                      'Brazo y mano conocidos por KNM-ER 47000, atribuido con reservas (Richmond et '
                                      'al., 2020), y KNM-ER 101000 (Mongle et al., 2025): brazo fuerte, compatible '
                                      'con cierta trepa, y mano capaz de usar herramientas.')]},
 'robustus': {'anatomia_postcraneal': [('Mano con pulgar corto y dedos largos para agarre de potencia.',
                                        'Los huesos de la mano de Swartkrans se interpretaron como aptos para el '
                                        'agarre de precisión (Susman, 1988).')]},
 'rudolfensis': {'descripcion': [('publicaron tres nuevos cráneos de Koobi Fora que confirman',
                                  'publicaron tres fósiles nuevos de Koobi Fora (una cara y dos mandíbulas) que '
                                  'confirman')],
                 'debate': [('Los nuevos cráneos de 2012', 'Los fósiles publicados en 2012')]},
 'ergaster': {'descripcion': [('caracterizado por una anatomía postcraneal prácticamente moderna que supone la '
                               'primera aparición en el registro de un cuerpo indistinguible del humano actual en '
                               'proporciones de extremidades y estatura.',
                               'caracterizado por unas piernas largas, de proporciones próximas a las actuales, y '
                               'por un tórax distinto del nuestro.'),
                              ('(KNM-WT 15000, ~1.5 Ma)', '(KNM-WT 15000, de entre 1,6 y 1,5 Ma)'),
                              ('revela una estatura adulta estimada de ~1.8 m, piernas largas adaptadas a la marcha '
                               'y carrera de resistencia, y una caja torácica cilíndrica.',
                               'tiene piernas largas adaptadas a la marcha. Su estatura adulta se discute (~1,85 m '
                               'en la estimación clásica, ~1,63 m según Graves et al., 2010) y su tórax era más '
                               'ancho y profundo que el nuestro (Bastir et al., 2020).')],
              'descripcion_tecnica': [('Cuerpo moderno en proporciones.', 'Piernas largas.'),
                                      ('Caja torácica cilíndrica.', 'Tórax ancho y profundo (Bastir et al., 2020).'),
                                      ('~1.8 m adulto estimado', 'estatura adulta discutida, de ~1,63 a ~1,85 m')],
              'anatomia_postcraneal': [('Piernas largas, cuerpo cilíndrico, estatura moderna.',
                                        'Piernas largas; tórax ancho y profundo, distinto del de H. sapiens (Bastir '
                                        'et al., 2020).')]},
 'erectus': {'descripcion': [('El uso del fuego es probable desde ~1 Ma en Zhoukoudian (China) y quizás antes en '
                              'Wonderwerk Cave (Sudáfrica).',
                              'El uso del fuego está documentado hace ~1 Ma en Wonderwerk Cave (Sudáfrica; Berna et '
                              'al., 2012); Zhoukoudian (China) es más reciente, de ~0,77 Ma en sus niveles '
                              'inferiores (Shen et al., 2009).')],
             'anatomia_postcraneal': [('Cuerpo moderno en proporciones, ligeramente más robusto que H. sapiens.',
                                       'Piernas largas; cuerpo más robusto que el de H. sapiens, con un tórax más '
                                       'ancho y profundo en el Niño del Turkana (Bastir et al., 2020).')]},
 'antecessor': {'descripcion': [('El registro incluye 96 especímenes de al menos 11 individuos con marcas de '
                                 'canibalismo extenso, las más antiguas documentadas en el género Homo.',
                                 'El nivel TD6 ha dado unos 170 restos humanos (Campaña et al., 2016) de al menos 11 '
                                 'individuos, con marcas de corte que se interpretan como canibalismo.')]},
 'cepranensis': {'descripcion': [('Clarke (2000) y Mallegni et al. (2003) propusieron el nombre H. cepranensis como '
                                  'especie independiente.',
                                  'Clarke (2000) la reconstruyó como H. erectus, y Mallegni et al. (2003) '
                                  'propusieron la especie H. cepranensis.'),
                                 ('pero análisis posteriores de biocronología faunística la rebajan a ~450 ka',
                                  'pero estudios posteriores la rebajan a ~430-385 ka o a 353 ± 4 ka (Nomade et al., '
                                  '2011)')],
                 'debate': [('El principal problema es la incertidumbre cronológica: si la calvaria data de ~900 ka, '
                             'es compatible con antecessor o un H. erectus europeo primitivo; si data de ~450 ka, '
                             'encaja con heidelbergensis. Sin resolución temporal, la posición filogenética no puede '
                             'determinarse con certeza.',
                             'La cronología se ha revisado: la calvaria se sitúa hoy en ~430-385 ka o en 353 ± 4 ka '
                             '(Nomade et al., 2011), lo que la acerca a H. heidelbergensis; las propuestas antiguas '
                             'de ~900 ka la vinculaban con antecessor o con un H. erectus europeo primitivo. Su '
                             'validez como especie propia sigue discutida.')]},
 'heidelbergensis': {'descripcion': [('—28 individuos casi completos, los homíninos fósiles más numerosos en un '
                                      'único yacimiento del mundo—',
                                      '—29 individuos identificados por sus dientes (Pablos y Arsuaga, 2024)—'),
                                     ('(Alemania, ~300 ka) demuestran',
                                      '(Alemania; ~300 ka, o ~200 ka según Hutson et al., 2025, que las atribuyen a '
                                      'neandertales) indican')],
                     'descripcion_tecnica': [('Estatura superior a H. sapiens moderno en muchos individuos.',
                                              'Estatura media de ~1,64 m en la Sima de los Huesos (Carretero et al., '
                                              '2012).')],
                     'anatomia_postcraneal': [('Estatura >1.8 m en algunos individuos.',
                                               'Estatura media de ~1,64 m en la Sima de los Huesos (Carretero et '
                                               'al., 2012).')]},
 'rhodesiensis': {'descripcion': [('no se mantiene aquí la afirmación no contrastada de que sean las más antiguas '
                                   'del linaje humano',
                                   'no son las más antiguas del linaje humano, porque las hay en Paranthropus '
                                   'robustus y en Homo temprano (Towle et al., 2021)')],
                  'descripcion_tecnica': [(', sin atribuirles aquí un récord cronológico no contrastado',
                                           '; no son las más antiguas conocidas (Towle et al., 2021)')]},
 'helmei': {'descripcion': [('Morfológicamente es un homínino de transición: frente más elevada',
                             'Combina rasgos antiguos y modernos: frente más elevada'),
                            ('La datación por ESR del esmalte dental ofrece una edad de ~259 ka, situándolo en el Pleistoceno Medio tardío.',
                             'En 2026, la luminiscencia de dos capas de sedimento, una anterior al cráneo y otra posterior, lo situó entre 212 y 154 ka (Ecker et al., 2026): es más reciente que los primeros fósiles atribuidos a Homo sapiens. Antes se le atribuían ~259 ka, a partir de un molar: se discuten su cálculo y su relación con el cráneo. Es del Pleistoceno medio tardío.'),
                            ('La industria lítica de Fauresmith asociada al yacimiento es un MSA temprano '
                             'caracterizado por bifaces más delgados que los achelenses, precursor de las industrias '
                             'simbólicas del LSA.',
                             'El yacimiento conserva herramientas del MSA temprano en sus tres capas inferiores. La más profunda se fechó en 279 ± 47 ka (Kuman et al., 1999), cifra que hoy se toma con cautela; las dos siguientes rondan los 200 ka (Ecker et al., 2026).')]},
 'juluensis': {'debate': [('Debe enseñarse como propuesta activa, no como consenso cerrado.',
                           'En 2026, el análisis de proteínas de dos fósiles de Xujiayao los vinculó al linaje '
                           'denisovano (Xing et al., 2026). Debe enseñarse como propuesta activa, no como consenso '
                           'cerrado.')]},
 'naledi': {'descripcion': [('descubierta en 2015 por Lee Berger et al. en la Cámara de Dinaledi (Rising Star Cave, '
                             'Sudáfrica),',
                             'hallada en 2013 en la Cámara de Dinaledi (Rising Star Cave, Sudáfrica) y descrita por '
                             'Lee Berger et al. en 2015,')]},
 'idaltu': {'descripcion': [('a partir de tres cráneos adultos de Herto',
                             'a partir de tres cráneos, dos de adultos y uno infantil, de Herto'),
                            ('El cráneo adulto BOU-VP-16/1 muestra marcas de descarnado y pulido post-mórtem en el '
                             'occipital, interpretadas como manipulación ritual del cadáver,',
                             'Los cráneos muestran marcas de descarnado, y el infantil (BOU-VP-16/5) tiene además '
                             'pulido el borde del hueso donde falta el occipital, lo que se ha interpretado como '
                             'manipulación ritual del cadáver,')],
            'descripcion_tecnica': [('Marcas de descarnado y pulido post-mórtem en el occipital de BOU-VP-16/1.',
                                     'Marcas de descarnado en los cráneos y pulido post mortem en el infantil '
                                     '(BOU-VP-16/5).')]},
 'neander': {'descripcion': [('fue la primera especie fósil de homínino reconocida científicamente (1856, antes de '
                              "'El Origen de las Especies').",
                              'fue nombrada por King en 1864 a partir del esqueleto hallado en 1856 en el valle de '
                              'Neander.'),
                             (' hace ~50–65 ka', ', sobre todo hace ~50,5-43,5 ka (Iasi et al., 2024)')]},
 'flores': {'descripcion': [('fue descubierto en 2004 por Morwood et al. en la cueva Liang Bua (isla de Flores, '
                             'Indonesia) y su publicación provocó',
                             'fue hallado en 2003 en la cueva Liang Bua (isla de Flores, Indonesia) y su publicación '
                             'en 2004 provocó')]},
 'sapiens': {'descripcion': [('al menos otras cuatro especies simultáneas hace 100.000 años (neandertales, denisovanos, floresiensis, luzonensis)', 'al menos otras tres formas simultáneas hace 100.000 años (neandertales, denisovanos y floresiensis) y quizá luzonensis, de la que solo se conoce una edad mínima')]},
 'luzon': {'descripcion': [('hace más de 67.000 años', 'hace al menos unos 134.000 años'), ('fue descubierta en 2019 por Detroit et al. a partir de',
                            'fue descrita por Détroit et al. en 2019 a partir de'),
                           ('datados en ~67 ka.',
                            'con una edad mínima de ~134 ka (Grün y Stringer, 2023), el doble de los ~67 ka que se daban antes.'),
                           ('pero los premolares muestran una morfología multiradicular única no vista en ningún '
                            'otro Homo conocido',
                            'y los premolares superiores tienen dos o tres raíces, algo raro en H. sapiens y '
                            'conocido en homininos más antiguos'),
                           ('insular del Pleistoceno superior', 'insular del Pleistoceno medio final o superior')],
           'descripcion_tecnica': [('(únicos en el género Homo)', '(raros en H. sapiens)'),
                                   ('solo dientes y falanges de tres individuos',
                                    'dientes, falanges, un metatarsiano y un fémur de al menos tres individuos')]}}
# Fuentes de esas correcciones: se añaden al final de las referencias del catálogo.
REFERENCIAS_ANADIDAS_2026_12_23 = {'ramidus': [{'a': 'Cerling et al.',
              'y': 2010,
              't': 'Comment on the paleoenvironment of Ardipithecus ramidus',
              'j': 'Science',
              'd': '10.1126/science.1185274'}],
 'anamensis': [{'a': 'White et al.',
                'y': 2006,
                't': 'Asa Issie, Aramis and the origin of Australopithecus',
                'j': 'Nature',
                'd': '10.1038/nature04629'}],
 'deyiremeda': [{'a': 'Haile-Selassie et al.',
                 'y': 2025,
                 't': 'New finds shed light on diet and locomotion in Australopithecus deyiremeda',
                 'j': 'Nature',
                 'd': '10.1038/s41586-025-09714-4'}],
 'sediba': [{'a': 'Henry et al.',
             'y': 2012,
             't': 'The diet of Australopithecus sediba',
             'j': 'Nature',
             'd': '10.1038/nature11185'}],
 'boisei': [{'a': 'Richmond et al.',
             'y': 2020,
             't': 'The upper limb of Paranthropus boisei from Ileret, Kenya',
             'j': 'Journal of Human Evolution',
             'd': '10.1016/j.jhevol.2019.102727'},
            {'a': 'Mongle et al.',
             'y': 2025,
             't': 'New fossils reveal the hand of Paranthropus boisei',
             'j': 'Nature',
             'd': '10.1038/s41586-025-09594-8'}],
 'robustus': [{'a': 'Susman',
               'y': 1988,
               't': 'Hand of Paranthropus robustus from Member 1, Swartkrans: fossil evidence for tool behavior',
               'j': 'Science',
               'd': '10.1126/science.3129783'}],
 'ergaster': [{'a': 'Graves et al.',
               'y': 2010,
               't': 'Just how strapping was KNM-WT 15000?',
               'j': 'Journal of Human Evolution',
               'd': '10.1016/j.jhevol.2010.06.007'},
              {'a': 'Bastir et al.',
               'y': 2020,
               't': 'Rib cage anatomy in Homo erectus suggests a recent evolutionary origin of modern human body '
                    'shape',
               'j': 'Nature Ecology & Evolution',
               'd': '10.1038/s41559-020-1240-4'}],
 'erectus': [{'a': 'Bastir et al.',
              'y': 2020,
              't': 'Rib cage anatomy in Homo erectus suggests a recent evolutionary origin of modern human body '
                   'shape',
              'j': 'Nature Ecology & Evolution',
              'd': '10.1038/s41559-020-1240-4'},
             {'a': 'Berna et al.',
              'y': 2012,
              't': 'Microstratigraphic evidence of in situ fire in the Acheulean strata of Wonderwerk Cave, Northern '
                   'Cape province, South Africa',
              'j': 'PNAS',
              'd': '10.1073/pnas.1117620109'},
             {'a': 'Shen et al.',
              'y': 2009,
              't': 'Age of Zhoukoudian Homo erectus determined with 26Al/10Be burial dating',
              'j': 'Nature',
              'd': '10.1038/nature07741'}],
 'antecessor': [{'a': 'Campaña et al.',
                 'y': 2016,
                 't': 'New interpretation of the Gran Dolina-TD6 bearing Homo antecessor deposits through '
                      'sedimentological analysis',
                 'j': 'Scientific Reports',
                 'd': '10.1038/srep34799'}],
 'cepranensis': [{'a': 'Clarke',
                  'y': 2000,
                  't': 'A corrected reconstruction and interpretation of the Homo erectus calvaria from Ceprano, '
                       'Italy',
                  'j': 'Journal of Human Evolution',
                  'd': '10.1006/jhev.2000.0426'},
                 {'a': 'Nomade et al.',
                  'y': 2011,
                  't': 'First 40Ar/39Ar age of the Ceprano man (central Italy)',
                  'j': 'Quaternary Geochronology',
                  'd': '10.1016/j.quageo.2011.03.008'}],
 'heidelbergensis': [{'a': 'Carretero et al.',
                      'y': 2012,
                      't': 'Stature estimation from complete long bones in the Middle Pleistocene humans from the '
                           'Sima de los Huesos, Sierra de Atapuerca (Spain)',
                      'j': 'Journal of Human Evolution',
                      'd': '10.1016/j.jhevol.2011.11.004'},
                     {'a': 'Pablos y Arsuaga',
                      'y': 2024,
                      't': 'Tarsals from the Sima de los Huesos Middle Pleistocene site (Atapuerca, Burgos, Spain)',
                      'j': 'The Anatomical Record',
                      'd': '10.1002/ar.25425'},
                     {'a': 'Hutson et al.',
                      'y': 2025,
                      't': 'Revised age for Schöningen hunting spears indicates intensification of Neanderthal '
                           'cooperative behavior around 200,000 years ago',
                      'j': 'Science Advances',
                      'd': '10.1126/sciadv.adv0752'}],
 'rhodesiensis': [{'a': 'Towle et al.',
                   'y': 2021,
                   't': 'Dental caries in South African fossil hominins',
                   'j': 'South African Journal of Science',
                   'd': '10.17159/sajs.2021/8705'}],
 'helmei': [{'a': 'Ecker et al.',
              'y': 2026,
              't': 'Non-analog environments supported early Homo sapiens in southern Africa 200 000 years ago',
              'j': 'Communications Earth & Environment',
              'd': '10.1038/s43247-026-04116-4'},
             {'a': 'Kuman et al.',
             'y': 1999,
             't': 'Palaeoenvironments and Cultural Sequence of the Florisbad Middle Stone Age Hominid Site, South '
                  'Africa',
             'j': 'Journal of Archaeological Science',
             'd': '10.1006/jasc.1999.0439'}],
 'juluensis': [{'a': 'Bae y Wu',
                'y': 2024,
                't': 'Making sense of eastern Asian Late Quaternary hominin variability',
                'j': 'Nature Communications',
                'd': '10.1038/s41467-024-53918-7'},
               {'a': 'Xing et al.',
                'y': 2026,
                't': 'The proteome of Middle Pleistocene Xujiayao and common Denisovan morphology',
                'j': 'Nature',
                'd': '10.1038/s41586-026-11132-z'}],
 'gautengensis': [{'a': 'Hughes y Tobias',
                   'y': 1977,
                   't': 'A fossil skull probably of the genus Homo from Sterkfontein, Transvaal',
                   'j': 'Nature',
                   'd': '10.1038/265310a0'}],
 'neander': [{'a': 'Iasi et al.',
              'y': 2024,
              't': 'Neanderthal ancestry through time: Insights from genomes of ancient and present-day humans',
              'j': 'Science',
              'd': '10.1126/science.adq3010'}],
 'denisova': [{'a': 'Douka et al.',
               'y': 2019,
               't': 'Age estimates for hominin fossils and the onset of the Upper Palaeolithic at Denisova Cave',
               'j': 'Nature',
               'd': '10.1038/s41586-018-0870-z'}],
 'luzon': [{'a': 'Grün y Stringer',
            'y': 2023,
            't': 'Direct dating of human fossils and the ever-changing story of human evolution',
            'j': 'Quaternary Science Reviews',
            'd': '10.1016/j.quascirev.2023.108379'}]}

# Igual que CORRECCIONES_DESCRIPCION, para el campo «Características» (experto.descripcion_tecnica).
# 25-12-2026 · Novedades 2020-2026 y datos corregidos en seis fichas (docs/validacion/resultados/2026-12-25_novedades_fichas.md).
# Se aplican después de la auditoría del 23-12-2026; un texto original vacío añade la frase al final del campo.
CORRECCIONES_2026_12_25 = {'sahel': {'anatomia_craneal': [('Torus supraorbitario masivo y continuo.',
                       'Torus supraorbitario (reborde óseo sobre las órbitas) muy grueso y continuo (Brunet et al., 2004; Guy et al., 2005).')],
           'debate': [('¿Hominino basal o ancestro de gorilas?',
                       '¿Hominino basal o ancestro de gorilas? También se discute su bipedia, con los mismos huesos: '
                       'Daver et al. (2022) y Williams et al. (2026) la defienden; Macchiarelli et al. (2020) y '
                       'Cazenave et al. (2025) no ven pruebas de una bipedia habitual.')],
           'anatomia_postcraneal': [('Fémur sugiere bipedismo.',
                                     'Un fémur sin sus extremos articulares y dos cúbitos. El fémur se parece en su '
                                     'forma general al de los chimpancés, pero conserva rasgos que Williams et al. '
                                     '(2026) interpretan como adaptaciones a la bipedia; Cazenave et al. (2025) ya '
                                     'habían rechazado que el fémur demostrara una bipedia habitual. Los cúbitos '
                                     'indican una notable actividad arborícola (Daver et al., 2022).')]},
 'deyiremeda': {'paleoecologia': [('corredor del Rift etíope.',
                                   'corredor del Rift etíope. Los isótopos del esmalte de ocho dientes de Burtele '
                                   'indican una dieta dominada por recursos C3 (Haile-Selassie et al., 2025).')]},
 'africanus': {'descripcion': [('apuntan a una dieta omnívora con componente animal significativo, incluyendo '
                                'posiblemente médula ósea extraída de huesos.',
                                'apuntan a una dieta variada. Los isótopos de nitrógeno del esmalte de siete '
                                'ejemplares de Australopithecus de Sterkfontein indican una alimentación basada en '
                                'plantas, sin consumo regular de carne de mamíferos (Lüdecke et al., 2025).')]},
 'erectus': {'debate': [('plantea solapamiento con H. sapiens.',
                         'plantea solapamiento con H. sapiens. También se discute la edad de sus primeros fósiles '
                         'etíopes: la mandíbula de Garba IV (Melka Kunture) se fechó en unos 2 Ma (Mussi et al., '
                         '2023), pero Suwa et al. (2025) la sitúan en torno a 1,6 Ma. El cráneo DAN5 de Gona (Etiopía, '
                         '1,6-1,5 Ma), con solo 598 cc, combina rasgos de los primeros Homo y de H. erectus (Baab et '
                         'al., 2025).')]},
 'naledi': {'debate': [('Otros autores han pedido cautela',
                        'Martinón-Torres et al. (2024) sostienen que no hay pruebas científicas de enterramiento ni de '
                        'arte rupestre. Otros autores han pedido cautela'),
                       ('enterramiento, grabados e intencionalidad simbólica.',
                        'enterramiento, grabados e intencionalidad simbólica. En 2026, el análisis de las proteínas '
                        'del esmalte de al menos 20 individuos no identificó con seguridad ningún varón (Madupe et '
                        'al., 2026). Puede deberse a que todos fueran mujeres o a que los varones carecieran del '
                        'marcador; no está resuelto.')]},
 'sapiens': {'debate': [('hipótesis activa pendiente de validación.',
                         'en 2025, sin embargo, las proteínas del cráneo lo vincularon a los denisovanos (Fu et al., '
                         '2025).'),
                        ('',
                         'Los fósiles de la cantera Thomas (Casablanca, ~773 ka) son muy anteriores a nuestra especie '
                         'y se sitúan cerca de la separación entre el linaje africano y el de neandertales y '
                         'denisovanos (Hublin et al., 2026). El cuello de botella propuesto entre 930 y 813 ka (Hu et '
                         'al., 2023) no es un hecho establecido: Deng et al. (2025) y Cousins y Durvasula (2025) lo '
                         'cuestionan, y parte de sus autores lo defiende (Zhou et al., 2026).')]}}

# 25-12-2026 · Referencias del catálogo que no se muestran. Ward et al. (1999) no aparece en Crossref ni en Europe PMC con los
# datos citados (criterio de la titular, 11-12-2026: lo que no tiene verificación se elimina). Begun figuraba con año y
# publicación erróneos y se sustituye por la cita correcta en REFERENCIAS_ANADIDAS_2026_12_25. catalog.json no se modifica.
REFERENCIAS_RETIRADAS = {("Maboko Island and the evolution of Proconsulidae", 1999), ("European hominoids", 2001)}
TITULOS_CORREGIDOS = {"10.1038/nature00880": "Geology and palaeontology of the Upper Miocene Toros-Menalla hominid locality, Chad"}

REFERENCIAS_ANADIDAS_2026_12_25 = {'sahel': [{'a': 'Brunet et al.',
            'y': 2004,
            't': '«Toumaï», Miocène supérieur du Tchad, le nouveau doyen du rameau humain',
            'j': 'C. R. Palevol',
            'd': '10.1016/j.crpv.2004.04.004'},
           {'a': 'Guy et al.',
            'y': 2005,
            't': 'Morphological affinities of the Sahelanthropus tchadensis (Late Miocene hominid from Chad) cranium',
            'j': 'PNAS',
            'd': '10.1073/pnas.0509564102'},
           {'a': 'Macchiarelli et al.',
            'y': 2020,
            't': 'Nature and relationships of Sahelanthropus tchadensis',
            'j': 'J Hum Evol',
            'd': '10.1016/j.jhevol.2020.102898'},
           {'a': 'Cazenave et al.',
            'y': 2025,
            't': 'Postcranial evidence does not support habitual bipedalism in Sahelanthropus tchadensis: A reply to '
                 'Daver et al. (2022)',
            'j': 'J Hum Evol',
            'd': '10.1016/j.jhevol.2024.103557'},
           {'a': 'Williams et al.',
            'y': 2026,
            't': 'Earliest evidence of hominin bipedalism in Sahelanthropus tchadensis',
            'j': 'Sci Adv',
            'd': '10.1126/sciadv.adv0130'}],
 'africanus': [{'a': 'Lüdecke et al.',
                'y': 2025,
                't': 'Australopithecus at Sterkfontein did not consume substantial mammalian meat',
                'j': 'Science',
                'd': '10.1126/science.adq7315'}],
 'erectus': [{'a': 'Mussi et al.',
              'y': 2023,
              't': 'Early Homo erectus lived at high altitudes and produced both Oldowan and Acheulean tools',
              'j': 'Science',
              'd': '10.1126/science.add9115'},
             {'a': 'Suwa et al.',
              'y': 2025,
              't': 'A normal magnetostratigraphic polarity interval in the Main Ethiopian Rift at 1.6 Ma: Implications '
                   'for Acheulean and Homo erectus chronology',
              'j': 'J Hum Evol',
              'd': '10.1016/j.jhevol.2025.103748'},
             {'a': 'Baab et al.',
              'y': 2025,
              't': 'New reconstruction of DAN5 cranium (Gona, Ethiopia) supports complex emergence of Homo erectus',
              'j': 'Nat Commun',
              'd': '10.1038/s41467-025-66381-9'}],
 'naledi': [{'a': 'Martinón-Torres et al.',
             'y': 2024,
             't': 'No scientific evidence that Homo naledi buried their dead and produced rock art',
             'j': 'J Hum Evol',
             'd': '10.1016/j.jhevol.2023.103464'},
            {'a': 'Madupe et al.',
             'y': 2026,
             't': 'Proteomic analysis of dental enamel from 20 Homo naledi individuals shows no male markers',
             'j': 'Cell',
             'd': '10.1016/j.cell.2026.05.044'}],
 'sapiens': [{'a': 'Hublin et al.',
              'y': 2026,
              't': 'Early hominins from Morocco basal to the Homo sapiens lineage',
              'j': 'Nature',
              'd': '10.1038/s41586-025-09914-y'},
             {'a': 'Hu et al.',
              'y': 2023,
              't': 'Genomic inference of a severe human bottleneck during the Early to Middle Pleistocene transition',
              'j': 'Science',
              'd': '10.1126/science.abq7487'},
             {'a': 'Deng et al.',
              'y': 2025,
              't': 'A previously reported bottleneck in human ancestry 900 kya is likely a statistical artifact',
              'j': 'Genetics',
              'd': '10.1093/genetics/iyae192'},
             {'a': 'Cousins y Durvasula',
              'y': 2025,
              't': 'Insufficient evidence for a severe bottleneck in humans during the Early to Middle Pleistocene '
                   'transition',
              'j': 'Mol Biol Evol',
              'd': '10.1093/molbev/msaf041'},
             {'a': 'Zhou et al.',
              'y': 2026,
              't': 'Severe bottleneck of ancient Homo populations: insights from computational modeling and relevant '
                   'fossil evidence',
              'j': 'Mol Biol Evol',
              'd': '10.1093/molbev/msag157'},
             {'a': 'Fu et al.',
              'y': 2025,
              't': 'The proteome of the late Middle Pleistocene Harbin individual',
              'j': 'Science',
              'd': '10.1126/science.adu9677'}],
 'dryopithecus': [{'a': 'Begun',
                   'y': 2002,
                   't': 'European hominoids',
                   'j': 'En W. C. Hartwig (ed.), The Primate Fossil Record, Cambridge University Press, pp. 339-368',
                   'd': ''}]}


# 27-12-2026 · Correcciones científicas señaladas por la titular (docs/validacion/resultados/2026-12-27_correcciones-titular.md).
CORRECCIONES_2026_12_27 = {
 # 31-12-2026 · Textos ya corregidos en el atlas (auditoría del conjunto).
 'prometheus': {'descripcion': [('fue redatado en 2022 mediante U-Pb en ~3.67 Ma —mucho más antiguo de lo estimado previamente— por Granger et al., situándolo como contemporáneo de Au. afarensis. Berger et al. (2020) propusieron que los especímenes de Sterkfontein Member 4 representan una especie distinta de Au. africanus, reviviendo el nombre prometheus propuesto por Dart en 1948. ',
  'se fechó en ~3.67 Ma mediante nucleidos cosmogénicos (26Al/10Be) (Granger et al., 2015), lo que lo situaría como contemporáneo de Au. afarensis; las espeleotemas que lo rodean habían dado ~2.2 Ma por U-Pb (Walker et al., 2006), y la edad sigue discutiéndose. Clarke y Kuman (2019) atribuyen StW 573 a Australopithecus prometheus, nombre propuesto por Dart en 1948 para fósiles de Makapansgat; Berger y Hawks (2019) consideran ese nombre un nomen nudum, y Martin et al. (2025) sostienen que StW 573 no debe atribuirse a esa especie. ')],
  'debate': [('Disputa entre dos bandos: Clarke (africanus avanzado) vs. Berger (especie propia). La datación U-Pb de 3.67 Ma fue cuestionada metodológicamente por Sutton et al. (2023). La controversia sobre la validez de prometheus permanece abierta.',
  'La atribución es la cuestión central: Clarke y Kuman (2019) defienden Au. prometheus; Berger y Hawks (2019) y Martin et al. (2025) lo rechazan. La edad de 3.67 Ma (nucleidos cosmogénicos; Granger et al., 2015) se discute: una reinterpretación de los mismos datos admite como máximo unos 2.8 Ma (Kramers y Dirks, 2017), y las espeleotemas fechadas por U-Pb dan ~2.2 Ma (Walker et al., 2006). La controversia permanece abierta.')]},
 'georgicus': {'descripcion': [('Homo georgicus de Dmanisi (Georgia) es el homínino más antiguo conocido fuera de África, datado en ~1.85 Ma.',
  'Homo georgicus de Dmanisi (Georgia) es uno de los homininos más antiguos conocidos fuera de África: sus fósiles tienen unos 1,78-1,76 Ma, y las primeras herramientas del yacimiento, unos 1,85 Ma. En 2026 se propuso que el yacimiento de ʿUbeidiya (Israel) tiene probablemente más de 1,9 Ma, aunque sus autores no descartan una edad de entre 1,77 y 1,19 Ma (Matmon et al., 2026, 10.1016/j.quascirev.2026.109871).')]},
 'naledi': {'descripcion': [('presenta un cerebro diminuto de ~465 cc (comparable al de Au. africanus), extremidades '
                             'superiores curvadas para el trepado, y pies y piernas plenamente modernos y bípedos.',
                             'presenta un cerebro pequeño, de 465 a 610 cc según el cráneo (560 en el holotipo, '
                             'DH1), dedos de la mano curvados, aptos para trepar, y piernas y pies parecidos en '
                             'muchos rasgos a los nuestros, pero no iguales. Caminaba erguida, con una anatomía '
                             'locomotora propia.')],
            'descripcion_tecnica': [('Cc ~465 cc (pequeño como Au. africanus).',
                                     'Cc 465-610 cc: DH3, 465; DH1, 560; LES1, 610.'),
                                    ('Pies modernos bípedos.',
                                     'Pie en gran parte parecido al actual, con el arco más bajo y las falanges algo '
                                     'más curvadas.')],
            'anatomia_craneal': [('Cc ~465 cc.', 'Cc 465-610 cc.')],
            'anatomia_postcraneal': [('manos con rasgos primitivos (dedos curvados), pies y piernas modernos '
                                      '(bípedos eficientes).',
                                      'dedos de la mano muy curvados; pierna y pie en gran parte parecidos a los '
                                      'actuales, con diferencias en el arco y en las falanges. Bípeda, pero sin una '
                                      'locomoción plenamente moderna. La estructura interna de los huesos del pie indica una marcha erguida habitual, con el tobillo y el mediopié más móviles que los actuales y sin adaptaciones a la carrera de larga distancia (Lukova et al., 2026).')]},
 # 31-12-2026 · Macho et al. (2026): alcance de la especie.
 'africanus': {'debate': [('otros prefieren afarensis como último ancestro común de ambos géneros.',
                          'otros prefieren afarensis como último ancestro común de ambos géneros. También se discute qué fósiles reúne: para Macho et al. (2026), el único asignado con seguridad es el de Taung, aunque la clasificación habitual incluye los de Sterkfontein y Makapansgat.')]},
 'morotopithecus': {'paleoecologia': [('Bosque húmedo del Mioceno inferior del África oriental.',
                                       'Arbolado abierto y estacionalmente seco, con abundantes gramíneas C4 '
                                       '(hierbas de ambientes cálidos), en Moroto II, hace unos 21 Ma (MacLatchy et '
                                       'al., 2023). No era un bosque húmedo cerrado.')]}}
REFERENCIAS_ANADIDAS_2026_12_27 = {'prometheus': [{'a': 'Clarke y Kuman', 'y': 2019, 't': 'The skull of StW 573, a 3.67 Ma Australopithecus prometheus skeleton from Sterkfontein Caves, South Africa', 'j': 'J Hum Evol', 'd': '10.1016/j.jhevol.2019.06.005'}, {'a': 'Granger et al.', 'y': 2015, 't': 'New cosmogenic burial ages for Sterkfontein Member 2 Australopithecus and Member 5 Oldowan', 'j': 'Nature', 'd': '10.1038/nature14268'}, {'a': 'Kramers y Dirks', 'y': 2017, 't': "The age of fossil StW573 ('Little Foot'): An alternative interpretation of 26Al/10Be burial data", 'j': 'S Afr J Sci', 'd': '10.17159/sajs.2017/20160085'}, {'a': 'Berger y Hawks', 'y': 2019, 't': 'Australopithecus prometheus is a nomen nudum', 'j': 'Am J Phys Anthropol', 'd': '10.1002/ajpa.23743'}, {'a': 'Martin et al.', 'y': 2025, 't': 'The StW 573 Little Foot fossil should not be attributed to Australopithecus prometheus', 'j': 'Am J Biol Anthropol', 'd': '10.1002/ajpa.70177'}],
 'morotopithecus': [{'a': 'MacLatchy et al.',
                     'y': 2023,
                     't': 'The evolution of hominoid locomotor versatility: Evidence from Moroto, a 21 Ma site in '
                          'Uganda',
                     'j': 'Science',
                     'd': '10.1126/science.abq2835'}],
 'naledi': [{'a': 'Hawks et al.',
             'y': 2017,
             't': 'New fossil remains of Homo naledi from the Lesedi Chamber, South Africa',
             'j': 'eLife',
             'd': '10.7554/eLife.24232'},
            {'a': 'Harcourt-Smith et al.',
             'y': 2015,
             't': 'The foot of Homo naledi',
             'j': 'Nature Communications',
             'd': '10.1038/ncomms9432'},
            {'a': 'Lukova et al.', 'y': 2026, 't': 'Insights into foot loading in Homo naledi from trabecular and cortical bone architecture', 'j': 'Scientific Reports', 'd': '10.1038/s41598-026-82518-2'}],
 'africanus': [{'a': 'Macho et al.', 'y': 2026, 't': 'The Taung child and the biogeographic and palaeoclimatic drivers of southern African hominin diversity', 'j': 'npj Palaeoecosystems', 'd': '10.1038/s44513-026-00008-2'}]}

# 31-12-2026 · Textos antiguos corregidos a la vez en el atlas (docs/validacion/resultados/2026-12-31_atlas-textos-etiqueta.md).
CORRECCIONES_2026_12_31 = {'ergaster': {'descripcion': [(' Probablemente fue el primer homínino con glándulas sudoríparas bien desarrolladas '
                               'para termorregulación en sabana abierta y sin pelo corporal abundante.',
                               '')],
              'paleoecologia': [(' Primer homínino con fisiología adaptada al calor extremo.', '')]},
 'flores': {'descripcion': [('fabricaba y usaba herramientas líticas para cazar Stegodon (elefante enano) y otros '
                             'animales de la fauna endémica insular.',
                             'se asocia a herramientas de piedra. Se pensó que cazaba Stegodon (un pariente enano de '
                             'los elefantes), pero un estudio de 2026 concluye que los dragones de Komodo solían '
                             'llegar antes a esos animales y que estos homininos aprovechaban los restos (Veatch et '
                             'al., 2026).'),
                            ('sin grandes depredadores', 'sin grandes mamíferos depredadores')],
            'debate': [('zanjo en favor del enanismo insular.', 'llevó a descartar la microcefalia.')]},
 'neander': {'descripcion': [('divergiendo hace ~700 ka según los relojes moleculares',
                              'del que se separaron hace unos 520-630 ka según una estimación genética (Prüfer et '
                              'al., 2017)'),
                             ('llevan entre 1–4% de ADN neandertal, resultado de hibridación en el Próximo Oriente o '
                              'en Europa, sobre todo hace ~50,5-43,5 ka (Iasi et al., 2024)',
                              'llevan en torno al 2 % de ADN neandertal. La mezcla principal ocurrió hace unos '
                              '50,5-43,5 ka (Iasi et al., 2024) o 49-45 ka (Sümer et al., 2024), dos estimaciones '
                              'compatibles; el lugar no se conoce con seguridad')],
             'debate': [('La presencia de 1–4% de ADN neandertal en',
                         'La presencia de en torno al 2 % de ADN neandertal en')]},
 'sapiens': {'debate': [('(1–4% neandertal,', '(en torno al 2 % neandertal,'),
                        ('4–6% denisovano en melanesios)', 'entre un 2 % y un 6 % denisovano en Melanesia, según el estudio)')]},
 'afarensis': {'descripcion': [('es la especie australopitecina más longeva y geográficamente distribuida.',
                                'es una de las especies de australopitecos mejor documentadas en el tiempo y en el '
                                'espacio.')]},
 'boisei': {'descripcion': [('Con más de un millón de años de persistencia, fue el homínino más longevo del '
                             'Pleistoceno Inferior africano.',
                             'Persistió más de un millón de años.')]},
 'africanus': {'paleoecologia': [('Bosque y sabana del Transvaal sudafricano.',
                                  'Bosque y sabana del nordeste de Sudáfrica.')]},
 'prometheus': {'paleoecologia': [('entorno boscoso húmedo del Transvaal sudafricano',
                                   'entorno boscoso húmedo del nordeste de Sudáfrica')]},
 'robustus': {'paleoecologia': [('Sabana y bosque abierto del Transvaal.',
                                 'Sabana y bosque abierto del nordeste de Sudáfrica.')]},
 'idaltu': {'descripcion': [('Con 160 ka, los fósiles de Herto son consistentes con los modelos genéticos que sitúan '
                             'el origen de H. sapiens entre 200–150 ka en África subsahariana.',
                             'No son los más antiguos atribuidos a la especie: los de Jebel Irhoud (Marruecos) '
                             'tienen unos 315 ka (Hublin et al., 2017; Richter et al., 2017).')],
            'debate': [('La mayoría acepta su estatus como subespecie arcaica.',
                        'Sus descriptores la propusieron como subespecie; otros autores incluyen estos fósiles en H. '
                        'sapiens sin distinguirla.')]},
 'erectus': {'debate': [('combina rasgos de los primeros Homo y de H. erectus (Baab et al., 2025).',
                         'combina rasgos de los primeros Homo y de H. erectus (Baab et al., 2025). En 2026 se '
                         'obtuvieron proteínas del esmalte de seis dientes de China, de unos 400 ka: comparten dos '
                         'variantes; una aparece también en denisovanos. Por eso sus autores proponen que H. erectus '
                         'y los antepasados de los denisovanos se mezclaron (Fu et al., 2026).')]},
 'graecopithecus': {'debate': [('no bastan para separarlo de otros simios miocenos.',
                                'no bastan para separarlo de otros simios miocenos. En 2026 se publicó un fémur de '
                                'Azmaka (Bulgaria), atribuido con dudas a este género, que combina rasgos de '
                                'cuadrúpedos terrestres y de bípedos; sus autores no hablan de una bipedia habitual '
                                '(Spassov et al., 2026).')]},
 'kadabba': {'descripcion': [('mientras que el resto del esqueleto postcraneal apunta a una vida predominantemente '
                              'arbórea.',
                              'pero los restos son muy pocos para saber cuánto tiempo pasaba en los árboles.')]}}
REFERENCIAS_ANADIDAS_2026_12_31 = {'flores': [{'a': 'Veatch et al.',
             'y': 2026,
             't': 'Taphonomic analysis at Liang Bua reveals the behavioral and technological capabilities of Homo '
                  'floresiensis',
             'j': 'Science Advances',
             'd': '10.1126/sciadv.aeb7219'}],
 'neander': [{'a': 'Prüfer et al.',
              'y': 2017,
              't': 'A high-coverage Neandertal genome from Vindija Cave in Croatia',
              'j': 'Science',
              'd': '10.1126/science.aao1887'},
             {'a': 'Sümer et al.',
              'y': 2024,
              't': 'Earliest modern human genomes constrain timing of Neanderthal admixture',
              'j': 'Nature',
              'd': '10.1038/s41586-024-08420-x'}],
 'erectus': [{'a': 'Fu et al.',
              'y': 2026,
              't': 'Enamel proteins from six Homo erectus specimens across China',
              'j': 'Nature',
              'd': '10.1038/s41586-026-10478-8'}],
 'graecopithecus': [{'a': 'Spassov et al.',
                     'y': 2026,
                     't': 'An early form of terrestrial hominine bipedalism in the Late Miocene of Bulgaria',
                     'j': 'Palaeobiodiversity and Palaeoenvironments',
                     'd': '10.1007/s12549-025-00691-0'}],
 'idaltu': [{'a': 'Hublin et al.',
             'y': 2017,
             't': 'New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens',
             'j': 'Nature',
             'd': '10.1038/nature22336'},
            {'a': 'Richter et al.',
             'y': 2017,
             't': 'The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone '
                  'Age',
             'j': 'Nature',
             'd': '10.1038/nature22335'}]}
# Autores intercambiados en el catálogo: 0177127 es de Fuss et al.; 0177347, de Böhme et al.
AUTORES_CORREGIDOS = {'10.1371/journal.pone.0177127': 'Fuss et al.', '10.1371/journal.pone.0177347': 'Böhme et al.'}

CORRECCIONES_TECNICAS = {
    # BAR 1004'00 es un húmero, no un fémur (Senut et al.; verificación del 22-12-2026).
    "orrorin": [
        (
            "Tres fémures (BAR 1002'00, 1003'00, 1004'00) con cuello",
            "Tres fragmentos de fémur (entre ellos, BAR 1002'00 y BAR 1003'00), con cuello",
        ),
    ],
    # KT 12/H1 conserva C-P4 izquierdos e I2-P4 derechos (Guy et al., 2008, J. Hum. Evol. 55[1], 37-47).
    "bahrelghazali": [
        (
            "Mandíbula parcial con tres premolares in situ.",
            "Mandíbula parcial con los cuatro premolares, los dos caninos y el incisivo lateral derecho.",
        ),
    ],
}

CORRECCIONES_DESCRIPCION = {
    # 11-12-2026 · Proconsul en sentido estricto (Tinderet y Uganda): el material de Rusinga y Mfangano es hoy Ekembo
    # (McNulty et al., 2015, https://doi.org/10.1016/j.jhevol.2015.03.009), como dice el atlas.
    "proconsul": [
        (
            "Proconsul es un hominoideo temprano del Mioceno africano, conocido en Rusinga, Mfangano y Koru.",
            "Proconsul es un hominoideo temprano del Mioceno africano. En sentido estricto se conoce en Koru, Songhor y otras localidades de Tinderet (Kenia) y en Uganda; los fósiles de Rusinga y Mfangano, los más conocidos, pasaron al género Ekembo (McNulty et al., 2015).",
        ),
    ],
    # 10-12-2026 · H. erectus: sus fósiles más antiguos rondan los 2,0 Ma (Drimolen; Martin et al., 2026, Annals of Human
    # Biology, 53[1], 2725046, https://doi.org/10.1080/03014460.2026.2725046), como dice el atlas.
    "erectus": [
        (
            "con especímenes desde Java hasta China y desde 1.9 Ma hasta quizás 108 ka (Ngandong, Java)",
            "con especímenes desde Sudáfrica hasta Java y China, y desde unos 2.0 Ma (Drimolen, Sudáfrica) hasta quizás 108 ka (Ngandong, Java)",
        ),
    ],
    # 10-12-2026 · Terminología: «Pleistoceno superior», como en el resto del recurso (auditoría de contradicciones, CX-7).
    "luzon": [
        (
            "diversidad hominina insular del Pleistoceno tardío en el sudeste asiático",
            "diversidad hominina insular del Pleistoceno superior en el sudeste asiático",
        ),
        # Détroit et al., 2019 (doi:10.1038/s41586-019-1067-9): siete dientes, cuatro falanges, un metatarsiano y un fémur.
        ("13 fragmentos óseos (dientes y falanges)", "13 restos (dientes, falanges, un metatarsiano y un fémur)"),
    ],
    # CI-1: A. kadabba se describió en 2001 como subespecie de A. ramidus y se elevó a especie en 2004
    # (Haile-Selassie, Suwa y White, 2004, Science, 303[5663], 1503-1505).
    "kadabba": [
        (
            "Ardipithecus kadabba es la subespecie más primitiva del género Ardipithecus,",
            "Ardipithecus kadabba es la especie más antigua del género Ardipithecus (descrita en 2001 como subespecie de A. ramidus y elevada a especie en 2004),",
        ),
        # Tercera pasada del Datador: 5,8-5,5 Ma corresponde a los dientes de 2004; el conjunto, 5,8-5,2 Ma, como el recorrido.
        ("datados entre 5.8 y 5.5 Ma", "datados entre 5,8 y 5,2 Ma"),
    ],
}


# Copias locales verificadas de las imágenes (PB-GH-08): img/taxones/ y su MANIFIESTO.json. Las claves son las de
# image_audit.json (mismas 47 claves; misma ficha de origen en Commons). Se escriben aquí porque scripts/construir.py
# construye en una carpeta temporal sin acceso a img/; si el manifiesto está a mano (construcción desde src/), se
# comprueba que coincide. Clave -> (archivo, ancho, alto, SHA-256 del archivo).
COPIAS_LOCALES = {
    "aethiopicus": ("aethiopicus.jpg", 960, 770, "d3a32e16e753aceef4b9eaa6619b951fbdd738f23a1aef3c1692e4365f893f03"),
    "afarensis": ("afarensis.jpg", 960, 1084, "e881562b0edab2d68b4fe33ad1159bca2dad4c6a78dd6956eb5ec4423f895ef3"),
    "africanus": ("africanus.jpg", 960, 625, "dfbe5a1fe0c4aaf0673dc1c2da1db4f66e9b6810360ec11b0959df9a8ddd5050"),
    "anamensis": ("anamensis.jpg", 960, 720, "ec7bfa03f634b8de8b6deea5b303ceaa736148617cb5fa09b35ab34451a45683"),
    "antecessor": ("antecessor.jpg", 960, 763, "5d09e2aff63c7a4d35aeca4dadaeec68075e76ab3af6c43cd4dc42cb3a7c5708"),
    "bahrelghazali": ("bahrelghazali.png", 960, 436, "d8f822b627107da00af03134803fe576df6f52da4d7e1542ac3ff19fe737a194"),
    "bodoensis": ("bodoensis.jpg", 960, 1032, "eff8f07bde22418e38bd204891f0ec5d51a08a497fdb0cd0f5369483d03ff2bc"),
    "boisei": ("boisei.jpg", 960, 1475, "f09711b8b80d694e3501be7752f6edcb854becb8f637be32e0d6697a5906d8cc"),
    "cepranensis": ("cepranensis.png", 500, 404, "343a6b0b1755b47bfb195dd8624984b0a61cfdbcb9f7f799611403fb42910c06"),
    "daliensis": ("daliensis.jpg", 960, 922, "d07400c595794c1ae58d72ccc38e548bd71b8393c6f7994198bed974f9bfaa4b"),
    "denisova": ("denisova.jpg", 960, 1280, "88c4c6e9f6ffa9c4d84c93a0f6547c5413f76c36c3389f19c3bc40a3ed0387c7"),
    "deyiremeda": ("deyiremeda.png", 500, 500, "8d468866668e7f92ac596af83abf2c534a589ec5ed3ef3b3cb752c5b8939f5c9"),
    "dryopithecus": ("dryopithecus.jpg", 500, 469, "c56193ed1f6b6c70f5c52702d424a76280fb8dc3857b7216fa3b54b29d07fe31"),
    "erectus": ("erectus.jpg", 960, 1044, "6b62f580339765a97f96fb522f5649d29837051ecbf9cf7a3196fc7583718747"),
    "ergaster": ("ergaster.jpg", 960, 720, "9c14e431b19263f8cc325e1c14b0cad55b32c62d85749470f404cffa33c6a608"),
    "flores": ("flores.jpg", 960, 1280, "a0e4a2da6b3d2d5115b341241d362ca9001c407566976e4fa57cafedf25bbbc0"),
    "garhi": ("garhi.jpg", 960, 1099, "4352727865952c95730d14c4f8d77b6b2f0f752d5182922fa6b0fd5d2849d569"),
    "georgicus": ("georgicus.jpg", 960, 960, "1a65e2b2a6abd7e5da92391ae477a063d6ea936ee7cb80e8bf9c4671d871f863"),
    "graecopithecus": ("graecopithecus.jpg", 960, 1186, "bcdee2d3eff4b161aa19bd806ed6152182abe523ceb3df9a549c8470355d86cd"),
    "habilis": ("habilis.jpg", 960, 960, "533deb5a327c874f1692220e47e21bba83d0a64fa7ca1258f8b7744761641820"),
    "heidelbergensis": ("heidelbergensis.jpg", 960, 835, "1855e765e89cdb93ae12f842295e478bcf6a7c5228ede302ebf28f3d290a4c5a"),
    "helmei": ("helmei.jpg", 500, 471, "e2452de896c918c6b77099974b044ac32d54790a4c08e2726a6c1a3e664070eb"),
    "idaltu": ("idaltu.jpg", 960, 720, "24269daff6b2808cc062abc12bfc3adc10afcbe780050669d37a4d8cbeb1df6e"),
    "jebel_irhoud": ("jebel_irhoud.jpg", 960, 1021, "08f0924dfd8e13ba63dc85e7f05a68def28c69edbcc81d1855c92267f9177cd1"),
    "juluensis": ("juluensis.jpg", 960, 625, "1d33f55d57af9706e8d5600794c0f26e032d1fd3aa967e93d274b40929c76667"),
    "kadabba": ("kadabba.jpg", 392, 286, "2fdaadd72adaf6d569e083eabace25b583d9224c2b287d6b60c78cb634b37306"),
    "kenyanthropus": ("kenyanthropus.jpg", 500, 333, "6c85bbd2eed50ac2157e987cefd01ae79656878d2143eb61893ca19b60fd4c96"),
    "longi": ("longi.jpg", 500, 543, "00e529ee8bf53a793e0a04814d248d1d951367c54eedd4b64355c5fa4dd2a1e9"),
    "luzon": ("luzon.jpg", 960, 776, "42c0724b430c807c74b0295897464bea104bbe3a1e32acf2f14ac4fa1c66d65d"),
    "morotopithecus": ("morotopithecus.jpg", 500, 536, "83fa6f13bbcc58424ad9cc7f653dc92110ab3039e2938945684d6704d100a1ae"),
    "nakalipithecus": ("nakalipithecus.jpg", 960, 933, "35ff6e6f20d54aba34ed866ebe37b2dc4e9d9c792f609b999e941c92c7c4dd69"),
    "naledi": ("naledi.jpg", 960, 1441, "eab1a684b9692bbdb11682eb8f38df00152e1f70829fe964bcb63e34f8cf6905"),
    "neander": ("neander.jpg", 960, 1210, "6a915749054f77522bf5057a4185aa3d8a0f5718a610e9603fa5a2b5cb284be0"),
    "omo_i": ("omo_i.jpg", 960, 1049, "0d9e8981a2ebd23a5036c13df619cda9cbe6d94379518df59d7068218274e37e"),
    "orrorin": ("orrorin.jpg", 500, 1521, "bf7df706922d7b65191a7beaf93d213a5955b6e8b95ed7423347f9108c62b232"),
    "penghu": ("penghu.jpg", 960, 677, "34bcca252ee3852e895b0a0dacf6c70ec81df2be51bc4710ee9046bfd216bcc3"),
    "pierolapithecus": ("pierolapithecus.jpg", 960, 1335, "f0a19af8082a4645c288e07c27f92902cc2fb0118fa28454b1055fc444b993ff"),
    "proconsul": ("proconsul.jpg", 960, 965, "ac32987e012b31a6bab5a85c69b9a3e3ca669ff80a46eacc7af2fcc993d61284"),
    "prometheus": ("prometheus.jpg", 960, 1280, "273b1ba346bcf3be9d72a01f934f50308651650fc4b278b44c2b343812b2bfe8"),
    "ramidus": ("ramidus.jpg", 960, 1068, "fdeddd218df1cec4b8bd75e33840cb97a61e6e9d721d3bcbaedd3d015688b26c"),
    "rhodesiensis": ("rhodesiensis.jpg", 960, 1023, "0abbd64e258e736965116b51d86d93b1c9eca9b82acab506f3bef32f929089a9"),
    "robustus": ("robustus.jpg", 960, 645, "91eec7099e917425f6a94ab0052fc7a81f88565fd13e844e880406438df784b9"),
    "rudolfensis": ("rudolfensis.jpg", 960, 1333, "e1858f820be56d1cf3e34a8bed97d6216dd3edeed99bb09b5b20e1704dfc6765"),
    "sahel": ("sahel.jpg", 960, 809, "1c3176dad96acb643c595f967c303597ff29723c3bade2a61b487b6501648f02"),
    "sapiens": ("sapiens.jpg", 960, 1280, "9c0e689313fbcc313bfd33f900470f019fbaf4801a13455106146ce553fa949f"),
    "sediba": ("sediba.jpg", 960, 1131, "5b7656599fc5961d6ace5ebbb49f85b6cc4a2746a7ddbdb0f53c7fdb28c87b3b"),
    "soloensis": ("soloensis.jpg", 960, 713, "7f0960214aa3d0bbb10a855776132ac0a56de7f01e91af3970787590e15fab3f"),
}
COPIA_LOCAL_RUTA = "../img/taxones/"
COPIA_LOCAL_NOTA = "Miniatura de hasta 960 px de ancho servida por Wikimedia Commons; sin otros cambios."


def comprobar_copias_locales(verified: dict) -> None:
    """Si el manifiesto del sitio está accesible, la tabla anterior debe coincidir con él (archivo, medidas, huella, origen)."""
    manifiesto = ROOT.parents[1] / "img" / "taxones" / "MANIFIESTO.json"
    if not manifiesto.is_file():
        return
    imagenes = json.loads(manifiesto.read_text(encoding="utf-8"))["images"]
    assert set(imagenes) == set(COPIAS_LOCALES), "MANIFIESTO.json y COPIAS_LOCALES no tienen las mismas claves"
    for clave, (archivo, ancho, alto, huella) in COPIAS_LOCALES.items():
        dato = imagenes[clave]
        assert (dato["file"], dato["width"], dato["height"], dato["sha256"]) == (archivo, ancho, alto, huella), clave
        assert dato["source_page"] == verified[clave]["source_page"], clave
        assert dato["changes"] == COPIA_LOCAL_NOTA, clave


# Referencias del catálogo cuyo DOI falla en la comprobación automática (docs/fiabilidad/DOI_CORRESPONDENCIAS.json).
# Se conservan tal cual, con su enlace, y se marcan a la vista; no se retiran (PB-GH-07 y PB-GH-09).
# DOI citado -> DOI del registro de Crossref que cuadra en primer apellido, año y título.
DOI_COMPROBADOS = {
    "10.1038/s41586-019-1396-2": "10.1038/s41586-019-1376-z",
    "10.1073/pnas.0901987106": "10.1073/pnas.0901280106",
    "10.1073/pnas.1316780111": "10.1073/pnas.1316780110",
    "10.1126/science.1158207": "10.1126/science.1154197",
}
# DOI que existe pero pertenece a otro artículo, sin que se haya localizado la referencia citada.
REFERENCIAS_SIN_LOCALIZAR = {"10.1002/ajpa.24122"}
AVISO_SIN_LOCALIZAR = (
    " <em>(Aviso: el DOI citado pertenece a otro artículo y la referencia no se ha localizado en Crossref; "
    "pendiente de verificación.)</em>"
)


def aviso_doi(doi: str) -> str:
    """Nota visible para un DOI que falla; cadena vacía si el DOI no está señalado."""
    if doi in DOI_COMPROBADOS:
        bueno = DOI_COMPROBADOS[doi]
        return (
            " <em>(Aviso: el DOI citado no existe. Registro comprobado en Crossref para esta referencia: "
            f'<a href="https://doi.org/{e(bueno)}" target="_blank" rel="noopener noreferrer">DOI: {e(bueno)}</a>.)</em>'
        )
    return AVISO_SIN_LOCALIZAR if doi in REFERENCIAS_SIN_LOCALIZAR else ""


# 06-12-2026 · Ortografía de la RAE en el texto mostrado (catalog.json no se modifica). Decisión de la titular:
# «Ortografía siguiendo siempre la RAE». OLE (2010), cap. III, § 4.1.1.3.1, y cap. VIII, § 5; DPD, s. v. «números»: sin punto en los millares
# (espacio fino a partir de cinco cifras); guion como conector de intervalos numéricos; coma decimal, la del recurso.
_NNBSP = "\u202f"
_MILLARES = re.compile(r"(?<![\d./])([1-9]\d{0,2})((?:\.\d{3})+)(?![\d.,/]|\s?(?:Ma|ka|px|°)\b)")
_SEMIRRAYA = re.compile(r"(?<=[\d%~])\s?–\s?(?=[\d~])|(?<=\b(?:Ma|ka))\s?–\s?(?=[\d~])")
# Se aplica después de quitar el punto de los millares: las cifras con punto que quedan son decimales. Incluye intervalos
# con guion, «y» o «a» («entre 3.3 y 3.5 Ma», «0.78 a 0.4 Ma»), para no mezclar punto y coma en una misma expresión.
_DECIMAL_UNIDAD = re.compile(r"(\d+)\.(\d+)(?=(?:(?:\s*-\s*|\s+(?:y|a)\s+)\d+(?:[.,]\d+)?)?\s*(?:Ma|ka)\b)")
_PLEISTOCENO = re.compile(r"\b(Pleistoceno )(Inferior|Medio|Superior)\b((?:(?: y | o |-)(?:Inferior|Medio|Superior)\b)?)")


def _millares(m: "re.Match[str]") -> str:
    d = m.group(1) + m.group(2).replace(".", "")
    if len(d) <= 4:
        return d
    grupos = []
    while d:
        grupos.insert(0, d[-3:])
        d = d[:-3]
    return _NNBSP.join(grupos)


def rae(texto: str) -> str:
    """Normas de la RAE para cifras e intervalos en el texto visible; no se aplica a la bibliografía ni a los DOI."""
    texto = _MILLARES.sub(_millares, texto)
    texto = _SEMIRRAYA.sub("-", texto)
    texto = _DECIMAL_UNIDAD.sub(r"\1,\2", texto)
    return _PLEISTOCENO.sub(lambda m: m.group(1) + m.group(2).lower() + m.group(3).lower(), texto)


def prosa(value: object) -> str:
    """Texto escapado; si menciona un DOI señalado, añade la nota justo detrás sin tocar el texto."""
    text = e(rae(str(value)))
    # 06-12-2026 · Auditoría (CI-8): grafía única «hominino», la del resto del recurso; catalog.json no se modifica.
    text = text.replace("homínin", "hominin").replace("Homínin", "Hominin")
    for doi in DOI_COMPROBADOS:
        if doi in text:
            text = text.replace(doi, doi + aviso_doi(doi))
    return text


def corregir(clave: str, campo: str, texto: str, tabla: dict) -> str:
    """Aplica las correcciones de un campo; se detiene si el texto original ya no aparece una sola vez."""
    for antes, despues in tabla.get(campo, []):
        if not antes:
            texto = (texto.rstrip() + " " + despues).strip()
            continue
        if texto.count(antes) != 1:
            raise SystemExit(f"Corrección de {clave}.{campo}: el texto original no aparece una sola vez")
        texto = texto.replace(antes, despues)
    return texto


def bibliography(species: dict) -> str:
    refs = list(species.get("experto", {}).get("referencias") or []) + REFERENCIAS_ANADIDAS_2026_12_23.get(species.get("id"), []) + REFERENCIAS_ANADIDAS_2026_12_25.get(species.get("id"), []) + REFERENCIAS_ANADIDAS_2026_12_27.get(species.get("id"), []) + REFERENCIAS_ANADIDAS_2026_12_31.get(species.get("id"), [])
    refs = [r for r in refs if not (isinstance(r, dict) and (r.get("t"), r.get("y")) in REFERENCIAS_RETIRADAS)]
    if not refs:
        return "<p>No hay referencias detalladas en esta ficha del catálogo.</p>"
    lines = []
    for ref in refs:
        if not isinstance(ref, dict):
            continue
        desc = ". ".join(filter(None, [AUTORES_CORREGIDOS.get(str(ref.get("d") or ""), str(ref.get("a") or "")), str(ref.get("y") or ""), TITULOS_CORREGIDOS.get(str(ref.get("d") or ""), str(ref.get("t") or "")), str(ref.get("j") or "")]))
        doi = str(ref.get("d") or "").strip()
        link = (
            f' <a href="https://doi.org/{e(doi)}" target="_blank" rel="noopener noreferrer">DOI: {e(doi)}</a>'
            if re.fullmatch(r"10\.\d{4,9}/[^\s<>\"']+", doi) else ""
        )
        aviso = aviso_doi(doi)
        lines.append(f"<li>{e(desc)}{link}{aviso}</li>")
    return "<ul class=references>" + "".join(lines) + "</ul>" if lines else "<p>Sin referencias detalladas.</p>"


def build() -> None:
    raw = DATA.read_bytes()
    payload = json.loads(raw)
    records = payload["records"]
    chrono = cronologia_revisada(payload["chronology"]["records"])
    image_audit = json.loads(IMAGE_AUDIT.read_text(encoding="utf-8"))
    verified = image_audit["verified"]
    pending = image_audit.get("pending", {})
    ids = [sp["id"] for sp in records]
    INTERVALOS = INTERVALOS_ORIENTATIVOS
    assert set(INTERVALOS) == {k for k, v in chrono.items() if v.get("kind") == "unknown"}, "INTERVALOS_ORIENTATIVOS no cubre las entradas sin estimación única"
    assert len(ids) == len(set(ids)) == 50
    assert set(ids) == set(chrono)
    assert set(verified) <= set(ids)
    assert set(pending) <= set(ids) - set(verified)
    assert set(COPIAS_LOCALES) <= set(verified)
    comprobar_copias_locales(verified)
    region_groups: dict[str, list[dict]] = defaultdict(list)
    cards = []
    for sp in records:
        key = sp["id"]
        age = chrono[key]
        region = str(sp.get("ubicacion") or "Localidad no indicada")
        if sp.get("id") in CORRECCIONES_UBICACION:
            antes_u, despues_u = CORRECCIONES_UBICACION[sp["id"]]
            if region != antes_u:
                raise SystemExit(f"Corrección de localidad de {sp['id']}: el texto original ya no está en catalog.json")
            region = despues_u
        region_groups[region].append(sp)
        image = safe_url(sp.get("imagen"))
        if key in verified:
            audit = verified[key]
            assert safe_url(audit["image_url"]) and safe_url(audit["source_page"])
            assert safe_url(audit["license_url"])
            upstream = (
                f' · <a href="{e(audit["upstream_page"])}" target="_blank" rel="noopener noreferrer">Publicación de origen</a>'
                if safe_url(audit.get("upstream_page")) else ""
            )
            if key in COPIAS_LOCALES:
                archivo, ancho, alto, _ = COPIAS_LOCALES[key]
                imagen = (
                    f'<img src="{e(COPIA_LOCAL_RUTA + archivo)}" width="{ancho}" height="{alto}" alt="{e(audit["alt"])}" '
                    'loading=lazy decoding=async>'
                )
                copia = f' Copia guardada en este sitio: {e(COPIA_LOCAL_NOTA[0].lower() + COPIA_LOCAL_NOTA[1:])}'
            else:  # sin copia local verificada: comportamiento anterior (imagen remota que se pide al abrir la ficha)
                imagen = f'<img data-src="{e(audit["image_url"])}" alt="{e(audit["alt"])}" loading=lazy hidden>'
                copia = ""
            figure = (
                f'<figure class=media>{imagen}'
                f'<figcaption><strong>{e(audit["object"])}</strong> · {e(audit["credit"])}. '
                f'<a href="{e(audit["source_page"])}" target="_blank" rel="noopener noreferrer">Ficha de la imagen</a> · '
                f'<a href="{e(audit["license_url"])}" target="_blank" rel="noopener noreferrer">{e(audit["license"])}' 
                f'</a>{upstream}. {e(audit["changes"])}.{copia}</figcaption></figure>'
            )
        elif key in pending:
            caution = pending[key]
            assert safe_url(caution["reference_page"])
            figure = (
                '<div class="media-pending"><strong class="pb-etiqueta">Imagen pendiente de revisión</strong>. '
                f'{e(caution["reason"])} '
                f'<a href="{e(caution["reference_page"])}" target="_blank" rel="noopener noreferrer">Consultar referencia fiable</a>.</div>'
            )
        elif image:
            figure = (
                '<div class="media-pending"><strong class="pb-etiqueta">Imagen pendiente de revisión</strong>. '
                'El catálogo incluye un enlace propuesto; aún falta comprobar identificación, autoría y permiso de uso. '
                f'<a href="{e(source_page(image))}" target="_blank" rel="noopener noreferrer">Abrir enlace propuesto (puede no existir)</a>.</div>'
            )
        else:
            figure = '<p>La ficha no dispone de una imagen enlazada.</p>'
        texto_descripcion = sp.get("descripcion") or "Descripción no disponible"
        if sp.get("id") in CORRECCIONES_DESCRIPCION:
            for antes, despues in CORRECCIONES_DESCRIPCION[sp["id"]]:
                if antes not in texto_descripcion:
                    raise SystemExit(f"Corrección de {sp['id']}: el texto original ya no está en catalog.json")
                texto_descripcion = texto_descripcion.replace(antes, despues, 1)
        auditoria = CORRECCIONES_AUDITORIA_2026_12_23.get(key, {})
        texto_descripcion = corregir(key, "descripcion", texto_descripcion, auditoria)
        novedades = CORRECCIONES_2026_12_25.get(key, {})
        texto_descripcion = corregir(key, "descripcion", texto_descripcion, novedades)
        titular = CORRECCIONES_2026_12_27.get(key, {})
        texto_descripcion = corregir(key, "descripcion", texto_descripcion, titular)
        textos31 = CORRECCIONES_2026_12_31.get(key, {})
        texto_descripcion = corregir(key, "descripcion", texto_descripcion, textos31)
        description = prosa(texto_descripcion)
        detail = dict(sp.get("experto") or {})
        for antes, despues in CORRECCIONES_TECNICAS.get(key, []):
            if antes not in (detail.get("descripcion_tecnica") or ""):
                raise SystemExit(f"Corrección técnica de {key}: el texto original ya no está en catalog.json")
            detail["descripcion_tecnica"] = detail["descripcion_tecnica"].replace(antes, despues, 1)
        for campo in auditoria:
            if campo != "descripcion":
                detail[campo] = corregir(key, campo, detail.get(campo) or "", auditoria)
        for campo in novedades:
            if campo != "descripcion":
                detail[campo] = corregir(key, campo, detail.get(campo) or "", novedades)
        for campo in titular:
            if campo != "descripcion":
                detail[campo] = corregir(key, campo, detail.get(campo) or "", titular)
        for campo in textos31:
            if campo != "descripcion":
                detail[campo] = corregir(key, campo, detail.get(campo) or "", textos31)
        specialist = "".join(
            f"<p><strong>{label}:</strong> {prosa(detail.get(field))}</p>"
            for field, label in (("descripcion_tecnica", "Características"), ("anatomia_craneal", "Anatomía craneal"), ("anatomia_postcraneal", "Anatomía poscraneal"), ("paleoecologia", "Paleoecología"), ("debate", "Debate"))
            if detail.get(field)
        )
        cards.append(
            f'<details class="species" id="sp-{e(key)}" data-search="{e((sp["nombre"] + " " + region).casefold())}">'
            f'<summary><strong>{e(sp["nombre"])}</strong><span{incierta(age)}>{chronology_type(age)}</span></summary>'
            f'<div class=species-body>{figure}<p>{description}</p>'
            f'<p><strong>Localidad del catálogo:</strong> {e(region)}. <strong>Dato cronológico revisado:</strong> {e(rae(age.get("display") or "Indeterminado"))}.{intervalo_orientativo(sp.get("id"), age, INTERVALOS)}</p>'
            f'<p><strong>Tipo de evidencia:</strong> {chronology_type(age)}; {e(ENTIDAD.get(age.get("entity_type"), age.get("entity_type")) or "entidad no indicada")}. '
            f'<strong>Método:</strong> {e(rae(age.get("method") or "No indicado"))}. '
            f'<strong>Relación de la datación:</strong> {e(RELACION_DATACION.get(age.get("dating_relation"), age.get("dating_relation")) or "No indicada")}.</p>'
            f'{fuentes_datacion(age)}'
            f'{specialist}<h3>Referencias del catálogo</h3>{bibliography(sp)}</div></details>'
        )

    # 25-11-2026 · Entradas del atlas sin ficha ampliada (subespecies de H. erectus): se muestran aparte, sin tocar el catálogo original.
    sup_records = SUBESPECIES_ATLAS
    assert len(sup_records) == 2 and not {s["id"] for s in sup_records} & set(ids)
    fuente = FUENTE_SUBESPECIES
    subespecies = "".join(
        f'<li id="sub-{e(s["id"])}"><strong>{e(s["nombre"])}</strong> · {rae(f"{s['desde_ma']:g} a {s['hasta_ma']:g} Ma")} (rango aproximado) · {e(s["region"])}. {e(rae(s["nota"]))}</li>'
        for s in sup_records
    )
    subespecies_html = (
        '<section id="subespecies"><div class="section-head"><h2>Subespecies de <i>Homo erectus</i> sin ficha ampliada</h2>'
        '<p>El atlas cuenta 52 entradas: las 50 fichas de esta consulta (una de ellas, «H. erectus soloensis», corresponde a la subespecie de Ngandong) '
        'y estas dos, que el catálogo original no desarrolla. Se dan solo los datos que recoge el atlas.</p></div>'
        f'<ul class="subespecies">{subespecies}</ul>'
        f'<p>Fuente: {e(fuente["cita"])} <a href="https://doi.org/{e(fuente["doi"])}" target="_blank" rel="noopener noreferrer">DOI {e(fuente["doi"])}</a>.</p>'
        # 10-12-2026 · Cronología de H. e. erectus revisada (Sangiran hacia 1,3 Ma; Trinil, 0,54-0,43 Ma), como en datos.js.
        "<p>Cronología de <i>H. e. erectus</i>: Matsu'ura, S., et al. (2020). Age control of the first appearance datum for "
        "Javanese Homo erectus in the Sangiran area. Science, 367(6474), 210-214, "
        '<a href="https://doi.org/10.1126/science.aau8556" target="_blank" rel="noopener noreferrer">DOI 10.1126/science.aau8556</a>; '
        "Joordens, J. C. A., et al. (2015). Homo erectus "
        "at Trinil on Java used shells for tool production and engraving. Nature, 518, 228-231. "
        '<a href="https://doi.org/10.1038/nature13962" target="_blank" rel="noopener noreferrer">DOI 10.1038/nature13962</a>.</p></section>'
    )
    ordered = sorted(records, key=lambda sp: chronology_key(chrono[sp["id"]]), reverse=True)
    timeline = "".join(
        f'<li><a href="#sp-{e(sp["id"])}">{e(sp["nombre"])}</a><span>{e(rae(chrono[sp["id"]].get("display") or "Indeterminado"))}</span>'
        f'<small>{chronology_type(chrono[sp["id"]])}</small></li>'
        for sp in ordered
    )
    geography = "".join(
        f'<details class=place><summary>{e(place)} <span>{len(group)} fichas</span></summary><ul>'
        + "".join(f'<li><a href="#sp-{e(sp["id"])}">{e(sp["nombre"])}</a></li>' for sp in group)
        + "</ul></details>"
        for place, group in sorted(region_groups.items(), key=lambda item: item[0].casefold())
    )
    digest = hashlib.sha256(raw).hexdigest()
    page = f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="author" content="Daniel Becerra Romero">
<meta http-equiv="Content-Security-Policy" content="{{CSP_PLANTILLA}}">
<title>PaleoBot · Consulta ligera</title>
<meta name="description" content="Consulta ligera de PaleoBot: fichas, cronología, localidades y referencias del catálogo en texto, sin JavaScript obligatorio.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='4' fill='%233d4d3c'/%3E%3Cpath d='M6 19V9M10 19V5M14 19V12M18 19V7' stroke='%23f2f3ef' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="PaleoBot · Atlas de paleoantropología (FCEDU-ULPGC)">
<meta property="og:title" content="PaleoBot · Consulta ligera"><meta property="og:description" content="Consulta ligera de PaleoBot: fichas, cronología, localidades y referencias del catálogo en texto, sin JavaScript obligatorio."><meta property="og:url" content="https://danielulpgc.github.io/Paleobot.-Plataforma-de-evoluci-n-humana/ligera/">
<meta property="og:image" content="https://danielulpgc.github.io/Paleobot.-Plataforma-de-evoluci-n-humana/atlas/assets/media/landing/hero-800.jpg"><meta property="og:image:width" content="800"><meta property="og:image:height" content="1067">
<meta property="og:image:alt" content="Molde craneal de Australopithecus afarensis (Naturmuseum Senckenberg; fotografía de Daderot, CC0)"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="estilos.css"></head><body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="hero"><div class="wrap"><p class="kicker">PaleoBot · Consulta ligera</p>
<h1>Explorar el registro de la evolución humana</h1>
<p>Consulta de 50 fichas, evidencias cronológicas, localidades y referencias del catálogo existente, más 2 subespecies de <i>Homo erectus</i> que el atlas recoge sin ficha ampliada (52 entradas en total).</p>
<nav aria-label="Secciones"><a href="#fichas">Fichas</a><a href="#cronologia">Cronología</a><a href="#localidades">Localidades</a><a href="#metodo">Cómo interpretar</a></nav></div></header>
<main id="contenido" class="wrap">
<section class="notice" aria-label="Estado de la versión">Conserva los datos del catálogo original de PaleoBot. Hay {len(verified)} fichas con recursos visuales documentados (fotografías, figuras, ilustraciones o mapas) y {len(records) - len(verified)} fichas con imagen pendiente de revisión; estas últimas no cargan archivos visuales. Los datos cronológicos describen evidencias publicadas; no representan automáticamente la duración de un taxón.</section>
<section id="fichas"><div class="section-head"><h2>Fichas del catálogo</h2><p>El encabezado indica el tipo de datación; abra la ficha para leer el dato revisado, sus cautelas y la bibliografía.</p></div>
<label class="search">Filtrar por nombre o localidad <input id="search" type="search" placeholder="Ej.: Dmanisi o Etiopía" autocomplete="off"></label>
<p id="search-status" aria-live="polite">50 fichas disponibles.</p>
<div id="cards">{''.join(cards)}</div></section>
{subespecies_html}
<section id="cronologia"><div class="section-head"><h2>Línea de evidencias cronológicas</h2>
<p>Ordenada por la edad más antigua indicada en cada registro. Una datación de fósil, localidad o contexto no equivale a la existencia continua de una especie.</p></div>
<ol class="timeline">{timeline}</ol></section>
<section id="localidades"><div class="section-head"><h2>Índice de localidades</h2>
<p>Agrupación literal de las localidades del catálogo. Las menciones amplias, como «Asia» o «global», no son puntos cartográficos ni coordenadas.</p></div>{geography}</section>
<section id="metodo" class="method"><h2>Cómo interpretar el material</h2>
<ul><li>Compruebe si el dato fechado corresponde a un espécimen, un contexto o una agrupación de hallazgos.</li>
<li>Distinga las estimaciones puntuales de las edades mínimas, las ventanas publicadas y los resultados indeterminados.</li>
<li>Compare las afirmaciones de cada ficha con sus referencias. Un vacío del registro no demuestra ausencia biológica.</li>
<li>Use la imagen enlazada solo tras confirmar qué representa, su autoría y las condiciones de reutilización.</li></ul>
<p>Catálogo de procedencia: <code>catalog.json</code>, SHA-256 <code>{digest}</code>. Procedencia visual contrastada: <code>image_audit.json</code>.</p></section>
<details class="diagnostico"><summary>Diagnóstico técnico de imágenes</summary>
<section id="diagnostico" class="method" aria-label="Diagnóstico de imágenes"><h2>Comprobar las imágenes</h2>
<p>Las imágenes de las fichas son copias guardadas en este sitio (carpeta <code>img/taxones</code>); si este archivo se abre suelto, fuera del sitio, no se verán.</p>
<p>Una imagen puede no cargarse aunque la ficha y los botones funcionen. Pruebe tres recursos y lea el resultado aquí; las otras imágenes se comprueban al abrir su ficha.</p>
<button id="probe-images" type="button">Probar tres imágenes</button>
<p id="image-status" role="status">Aún no se han solicitado imágenes en esta sesión.</p>
<p id="image-security">Todavía no se ha detectado un bloqueo de imágenes por la política de seguridad del navegador.</p>
<p>Si alguna falla, su ficha conserva el enlace a la fuente. El resultado indica qué ocurre en este navegador, no acredita por sí solo la causa de un fallo de red.</p></section></details>
</main><footer><div class="wrap">PaleoBot · Autoría: Dr. Daniel Becerra Romero · Facultad de Ciencias de la Educación, Universidad de Las Palmas de Gran Canaria · Contenido propio bajo licencia <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.es" rel="license">CC BY-NC 4.0</a>; las imágenes llevan la suya · Material experimental A3 · Integración docente pendiente de validación. La consulta básica funciona sin JavaScript.</div></footer>
<script src="interaccion.js" defer></script></body></html>'''
    css = (ROOT / "estilos.css").read_text(encoding="utf-8")
    js = (ROOT / "interaccion.js").read_text(encoding="utf-8")
    assert "</style" not in css.lower() and "</script" not in js.lower()

    # Política de seguridad de contenidos: archivos propios en la página con recursos
    # externos; huellas SHA-256 del CSS y del JS incrustados en la versión autónoma.
    def huella(texto: str) -> str:
        return "'sha256-" + base64.b64encode(hashlib.sha256(texto.encode("utf-8")).digest()).decode() + "'"

    def politica(script: str, style: str) -> str:
        return (f"default-src 'self'; script-src {script}; style-src {style}; font-src 'self'; "
                "img-src 'self' data:; connect-src 'none'; frame-src 'none'; object-src 'none'; "
                "base-uri 'self'; form-action 'none'")

    plantilla = page
    page = plantilla.replace("{CSP_PLANTILLA}", politica("'self'", "'self'"), 1)
    OUT.write_text(page, encoding="utf-8")
    standalone = plantilla.replace(
        "{CSP_PLANTILLA}", politica(huella('\n' + js + '\n'), huella('\n' + css + '\n')), 1
    ).replace(
        '<link rel="stylesheet" href="estilos.css">', '<style>\n' + css + '\n</style>', 1
    ).replace(
        '<script src="interaccion.js" defer></script>', '<script>\n' + js + '\n</script>', 1
    )
    assert standalone != page and "{CSP_PLANTILLA}" not in standalone
    OUT_SINGLE.write_text(standalone, encoding="utf-8")
    print(f"{len(records)} fichas · {len(region_groups)} localidades · {len(page.encode())} bytes HTML · catálogo SHA-256 {digest}")


if __name__ == "__main__":
    build()
