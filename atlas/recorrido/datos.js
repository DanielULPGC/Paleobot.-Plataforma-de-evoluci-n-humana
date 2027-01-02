/* ══════════════════════════════════════════════════════════════════════
   Atlas de paleoantropología · Fuente única de datos (datos.js)

   Corpus centralizado y reutilizable por todas las vistas del atlas (línea del
   tiempo, cladograma, fichas, etc.). Las referencias están NORMALIZADAS: cada
   taxón apunta a identificadores de la tabla `fuentes`, de modo que una cita se
   corrige en un único lugar y la trazabilidad queda garantizada.

   RIGOR DE DATOS. Los rangos temporales (en millones de años, Ma) son
   APROXIMADOS, están redondeados y son revisables: dependen del yacimiento, del
   método de datación y de hallazgos futuros. Proceden de la compilación
   revisada por pares de Wood y Boyle (2016); las anclas de mayor carga
   probatoria se remiten además a su estudio primario con DOI verificado en
   fuente original. No se presentan como valores definitivos.

   Licencia CC BY-NC 4.0 · Facultad de Ciencias de la Educación · ULPGC.
   ══════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  // Referencias bibliográficas (DOI verificado en fuente primaria).
  var fuentes = {
    woodBoyle2016: {
      cita: 'Wood, B., y Boyle, E. K. (2016). Hominin taxic diversity: Fact or fantasy? American Journal of Physical Anthropology, 159(S61), S37-S78.',
      doi: '10.1002/ajpa.22902'
    },
    brunet2002: {
      cita: 'Brunet, M., et al. (2002). A new hominid from the Upper Miocene of Chad, Central Africa. Nature, 418(6894), 145-151.',
      doi: '10.1038/nature00879'
    },
    white2009: {
      cita: 'White, T. D., et al. (2009). Ardipithecus ramidus and the paleobiology of early hominids. Science, 326(5949), 75-86.',
      doi: '10.1126/science.1175802'
    },
    woldegabriel2009: {
      cita: 'WoldeGabriel, G., et al. (2009). The geological, isotopic, botanical, invertebrate, and lower vertebrate surroundings of Ardipithecus ramidus. Science, 326(5949), 65e1-65e5.',
      doi: '10.1126/science.1175817'
    },
    green2010: {
      cita: 'Green, R. E., et al. (2010). A draft sequence of the Neandertal genome. Science, 328(5979), 710-722.',
      doi: '10.1126/science.1188021'
    },
    deinoRenneSwisher1998: {
      cita: 'Deino, A. L., Renne, P. R., y Swisher, C. C. (1998). 40Ar/39Ar dating in paleoanthropology and archeology. Evolutionary Anthropology, 6(2), 63-75.',
      doi: '10.1002/(SICI)1520-6505(1998)6:2<63::AID-EVAN4>3.0.CO;2-X'
    },
    blasco2022: {
      cita: 'Blasco, R. (2022). Quaternary taphonomy: understanding the past through traces. Scientific Reports, 12, 7112.',
      doi: '10.1038/s41598-022-10473-9'
    },
    potts1998ea: {
      cita: 'Potts, R. (1998). Variability selection in hominid evolution. Evolutionary Anthropology, 7(3), 81-96.',
      doi: '10.1002/(SICI)1520-6505(1998)7:3<81::AID-EVAN3>3.0.CO;2-A'
    },
    potts1998ajpa: {
      cita: 'Potts, R. (1998). Environmental hypotheses of hominin evolution. American Journal of Physical Anthropology, 107(S27), 93-136.',
      doi: '10.1002/(SICI)1096-8644(1998)107:27+<93::AID-AJPA5>3.0.CO;2-X'
    },
    pottsFaith2015: {
      cita: 'Potts, R., y Faith, J. T. (2015). Alternating high and low climate variability: the context of natural selection and speciation in Plio-Pleistocene hominin evolution. Journal of Human Evolution, 87, 5-20.',
      doi: '10.1016/j.jhevol.2015.06.014'
    },
    hublin2017: {
      cita: 'Hublin, J.-J., et al. (2017). New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens. Nature, 546(7657), 289-292.',
      doi: '10.1038/nature22336'
    },
    richter2017: {
      cita: 'Richter, D., et al. (2017). The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone Age. Nature, 546(7657), 293-296.',
      doi: '10.1038/nature22335'
    },
    dirks2017: {
      cita: 'Dirks, P. H. G. M., et al. (2017). The age of Homo naledi and associated sediments in the Rising Star Cave, South Africa. eLife, 6, e24231.',
      doi: '10.7554/eLife.24231'
    },
    sutikna2016: {
      cita: 'Sutikna, T., et al. (2016). Revised stratigraphy and chronology for Homo floresiensis at Liang Bua in Indonesia. Nature, 532(7599), 366-369.',
      doi: '10.1038/nature17179'
    },
    martinonTorres2023: {
      cita: 'Martinón-Torres, M., Garate, D., Herries, A. I. R., y Petraglia, M. D. (2024). No scientific evidence that Homo naledi buried their dead and produced rock art. Journal of Human Evolution, 195, 103464.',
      doi: '10.1016/j.jhevol.2023.103464'
    },
    veatch2026: {
      cita: 'Veatch, E. G., et al. (2026). Taphonomic analysis at Liang Bua reveals the behavioral and technological capabilities of Homo floresiensis. Science Advances.',
      doi: '10.1126/sciadv.aeb7219'
    },
    detroit2019: {
      cita: 'Détroit, F., Mijares, A. S., Corny, J., Daver, G., Zanolli, C., Dizon, E., Robles, E., Grün, R., y Piper, P. J. (2019). A new species of Homo from the Late Pleistocene of the Philippines. Nature, 568(7751), 181-186.',
      doi: '10.1038/s41586-019-1067-9'
    },
    grun2023: {
      cita: 'Grün, R., y Stringer, C. (2023). Direct dating of human fossils and the ever-changing story of human evolution. Quaternary Science Reviews, 322, 108379.',
      doi: '10.1016/j.quascirev.2023.108379'
    },
    ji2021: {
      cita: 'Ji, Q., Wu, W., Ji, Y., Li, Q., y Ni, X. (2021). Late Middle Pleistocene Harbin cranium represents a new Homo species. The Innovation, 2(3), 100132.',
      doi: '10.1016/j.xinn.2021.100132'
    },
    white2003idaltu: {
      cita: 'White, T. D., Asfaw, B., DeGusta, D., Gilbert, H., Richards, G. D., Suwa, G., y Howell, F. C. (2003). Pleistocene Homo sapiens from Middle Awash, Ethiopia. Nature, 423(6941), 742-747.',
      doi: '10.1038/nature01669'
    },
    stringer2016: {
      cita: 'Stringer, C. (2016). The origin and evolution of Homo sapiens. Philosophical Transactions of the Royal Society B, 371(1698), 20150237.',
      doi: '10.1098/rstb.2015.0237'
    },
    woodCollard1999: {
      cita: 'Wood, B., y Collard, M. (1999). The human genus. Science, 284(5411), 65-71.',
      doi: '10.1126/science.284.5411.65'
    },
    roksandic2022: {
      cita: 'Roksandic, M., Radović, P., Wu, X.-J., y Bae, C. J. (2022). Resolving the muddle in the middle: the case for Homo bodoensis sp. nov. Evolutionary Anthropology, 31(1), 20-29.',
      doi: '10.1002/evan.21929'
    },
    gebo1997: {
      cita: 'Gebo, D. L., et al. (1997). A hominoid genus from the early Miocene of Uganda. Science, 276(5311), 401-404.',
      doi: '10.1126/science.276.5311.401'
    },
    arsuaga2014: {
      cita: 'Arsuaga, J. L., et al. (2014). Neandertal roots: Cranial and chronological evidence from Sima de los Huesos. Science, 344(6190), 1358-1363.',
      doi: '10.1126/science.1253958'
    },
    deviese2021: {
      cita: 'Devièse, T., Abrams, G., Hajdinjak, M., et al. (2021). Reevaluating the timing of Neanderthal disappearance in Northwest Europe. PNAS, 118(12), e2022466118.',
      doi: '10.1073/pnas.2022466118'
    },
    macho2026: {
      cita: 'Macho, G. A., Neubauer, S., Zanolli, C., et al. (2026). The Taung child and the biogeographic and palaeoclimatic drivers of southern African hominin diversity. npj Palaeoecosystems, 1, 7.',
      doi: '10.1038/s44513-026-00008-2'
    },
    frost2022: {
      cita: 'Frost, S. R., White, F. J., Reda, H. G., y Gilbert, C. C. (2022). Biochronology of South African hominin-bearing sites: A reassessment using cercopithecid primates. PNAS, 119(45), e2210627119.',
      doi: '10.1073/pnas.2210627119'
    },
    granger2015: {
      cita: 'Granger, D. E., Gibbon, R. J., Kuman, K., et al. (2015). New cosmogenic burial ages for Sterkfontein Member 2 Australopithecus and Member 5 Oldowan. Nature, 522, 85-88.',
      doi: '10.1038/nature14268'
    },
    kramers_dirks2017: {
      cita: 'Kramers, J. D., y Dirks, P. H. G. M. (2017). The age of fossil StW573 (\'Little Foot\'): An alternative interpretation of 26Al/10Be burial data. South African Journal of Science, 113(3/4).',
      doi: '10.17159/sajs.2017/20160085'
    },
    martin2025: {
      cita: 'Martin, J. M., Morris-Obst, L., Leece, A. B., Baker, S., Herries, A. I. R., y Strait, D. S. (2025). The StW 573 Little Foot fossil should not be attributed to Australopithecus prometheus. American Journal of Biological Anthropology, 188(4), e70177.',
      doi: '10.1002/ajpa.70177'
    },
    ferring2011: {
      cita: 'Ferring, R., et al. (2011). Earliest human occupations at Dmanisi (Georgian Caucasus) dated to 1.85-1.78 Ma. PNAS, 108(26), 10432-10436.',
      doi: '10.1073/pnas.1106638108'
    },
    grun1996: {
      cita: 'Grün, R., Brink, J. S., Spooner, N. A., et al. (1996). Direct dating of Florisbad hominid. Nature, 382, 500-501.',
      doi: '10.1038/382500a0'
    },
    ecker2026: {
      cita: 'Ecker, M., Richard, M., Andersen, N., et al. (2026). Non-analog environments supported early Homo sapiens in southern Africa 200 000 years ago. Communications Earth & Environment, 7, 829.',
      doi: '10.1038/s43247-026-04116-4'
    },
    berger_hawks2023: {
      cita: 'Berger, L. R., y Hawks, J. (2023). Revisiting the age of the Florisbad hominin material. HOMO, 74(1), 55-60.',
      doi: '10.1127/homo/2023/1541'
    },
    mcnulty2015: {
      cita: 'McNulty, K. P., Begun, D. R., Kelley, J., Manthi, F. K., y Mbua, E. N. (2015). A systematic revision of Proconsul with the description of a new genus of early Miocene hominoid. Journal of Human Evolution, 84, 42-61.',
      doi: '10.1016/j.jhevol.2015.03.009'
    },
    spoor2015: {
      cita: 'Spoor, F., et al. (2015). Reconstructed Homo habilis type OH 7 suggests deep-rooted species diversity in early Homo. Nature, 519, 83-86.',
      doi: '10.1038/nature14224'
    },
    casanovasvilar2011: {
      cita: 'Casanovas-Vilar, I., et al. (2011). Updated chronology for the Miocene hominoid radiation in Western Eurasia. PNAS, 108(14), 5554-5559.',
      doi: '10.1073/pnas.1018562108'
    },
    herries2011: {
      cita: 'Herries, A. I. R., y Shaw, J. (2011). Palaeomagnetic analysis of the Sterkfontein palaeocave deposits. Journal of Human Evolution, 60(5).',
      doi: '10.1016/j.jhevol.2010.09.001'
    },
    curnoe2010: {
      cita: 'Curnoe, D. (2010). A review of early Homo in southern Africa focusing on cranial, mandibular and dental remains, with the description of a new species (Homo gautengensis sp. nov.). HOMO, 61(3), 151-177.',
      doi: '10.1016/j.jchb.2010.04.002'
    },
    shao2026: {
      cita: 'Shao, Q., Wang, F., Ge, J., Bahain, J.-J., Voinchet, P., Hu, G., Jin, X., Grün, R., Bae, C. J., y Song, X. (2026). New U-series and coupled ESR/U-series dating of Xujiayao (northern China), the type site for Homo juluensis. Quaternary Science Reviews, 373, 109742.',
      doi: '10.1016/j.quascirev.2025.109742'
    },
    duval2018: {
      cita: 'Duval, M., et al. (2018). The first direct ESR dating of a hominin tooth from Atapuerca Gran Dolina TD-6 (Spain) supports the antiquity of Homo antecessor. Quaternary Geochronology, 47, 120-137.',
      doi: '10.1016/j.quageo.2018.05.001'
    },
    matsuura2020: {
      cita: 'Matsu\'ura, S., et al. (2020). Age control of the first appearance datum for Javanese Homo erectus in the Sangiran area. Science, 367(6474), 210-214.',
      doi: '10.1126/science.aau8556'
    },
    joordens2015: {
      cita: 'Joordens, J. C. A., et al. (2015). Homo erectus at Trinil on Java used shells for tool production and engraving. Nature, 518, 228-231.',
      doi: '10.1038/nature13962'
    },
    alba2017: {
      cita: 'Alba, D. M., Casanovas-Vilar, I., Garcés, M., y Robles, J. M. (2017). Ten years in the dump: An updated review of the Miocene primate-bearing localities from Abocador de Can Mata (NE Iberian Peninsula). Journal of Human Evolution, 102, 12-20.',
      doi: '10.1016/j.jhevol.2016.09.012'
    },
    clark1994: {
      cita: 'Clark, J. D., de Heinzelin, J., Schick, K. D., et al. (1994). African Homo erectus: Old radiometric ages and young Oldowan assemblages in the Middle Awash Valley, Ethiopia. Science, 264(5167), 1907-1910.',
      doi: '10.1126/science.8009220'
    },
    grun2020: {
      cita: 'Grün, R., et al. (2020). Dating the skull from Broken Hill, Zambia, and its position in human evolution. Nature, 580, 372-375.',
      doi: '10.1038/s41586-020-2165-4'
    },
    douka2019: {
      cita: 'Douka, K., et al. (2019). Age estimates for hominin fossils and the onset of the Upper Palaeolithic at Denisova Cave. Nature, 565(7741), 640-644.',
      doi: '10.1038/s41586-018-0870-z'
    },
    xia2024: {
      cita: 'Xia, H., et al. (2024). Middle and Late Pleistocene Denisovan subsistence at Baishiya Karst Cave. Nature, 632(8023), 108-113.',
      doi: '10.1038/s41586-024-07612-9'
    },
    maclatchy2023: {
      cita: 'MacLatchy, L. M., et al. (2023). The evolution of hominoid locomotor versatility: Evidence from Moroto, a 21 Ma site in Uganda. Science, 380(6641), eabq2835.',
      doi: '10.1126/science.abq2835'
    },
    maclatchy2000: {
      cita: 'MacLatchy, L., et al. (2000). The positional behavior of Morotopithecus bishopi. Journal of Human Evolution, 39(2), 159-183.',
      doi: '10.1006/jhev.2000.0407'
    },
    moyaSola2004: {
      cita: 'Moyà-Solà, S., et al. (2004). Pierolapithecus catalaunicus, a new Middle Miocene great ape from Spain. Science, 306(5700), 1339-1344.',
      doi: '10.1126/science.1103094'
    },
    alba2012: {
      cita: 'Alba, D. M. (2012). Fossil apes from the Vallès-Penedès Basin. Evolutionary Anthropology, 21(6), 254-269.',
      doi: '10.1002/evan.21312'
    },
    moyaSola2009: {
      cita: 'Moyà-Solà, S., et al. (2009). A unique Middle Miocene European hominoid and the origins of the great ape and human clade. PNAS, 106(24), 9601-9606.',
      doi: '10.1073/pnas.0811730106'
    },
    kunimatsu2007: {
      cita: 'Kunimatsu, Y., et al. (2007). A new Late Miocene great ape from Kenya and its implications for the origins of African great apes and humans. PNAS, 104(49), 19220-19225.',
      doi: '10.1073/pnas.0706190104'
    },
    suwa2007: {
      cita: 'Suwa, G., et al. (2007). A new species of great ape from the late Miocene epoch in Ethiopia. Nature, 448, 921-924.',
      doi: '10.1038/nature06113'
    },
    katoh2016: {
      cita: 'Katoh, S., et al. (2016). New geological and palaeontological age constraint for the gorilla-human lineage split. Nature, 530, 215-218.',
      doi: '10.1038/nature16510'
    },
    bohme2017: {
      cita: 'Böhme, M., et al. (2017). Messinian age and savannah environment of the possible hominin Graecopithecus from Europe. PLOS ONE, 12(5), e0177347.',
      doi: '10.1371/journal.pone.0177347'
    },
    fuss2017: {
      cita: 'Fuss, J., et al. (2017). Potential hominin affinities of Graecopithecus from the Late Miocene of Europe. PLOS ONE, 12(5), e0177127.',
      doi: '10.1371/journal.pone.0177127'
    },
    wuAthreya2013: {
      cita: 'Wu, X.-J., y Athreya, S. (2013). A description of the geological context, discrete traits, and linear morphometrics of the Middle Pleistocene hominin from Dali, Shaanxi Province, China. American Journal of Physical Anthropology, 150(1), 141-157.',
      doi: '10.1002/ajpa.22188'
    },
    athreyaWu2017: {
      cita: 'Athreya, S., y Wu, X.-J. (2017). A multivariate assessment of the Dali hominin cranium from China. American Journal of Physical Anthropology, 164(4), 679-701.',
      doi: '10.1002/ajpa.23305'
    },
    wuBae2025: {
      cita: 'Wu, X.-J., y Bae, C. J. (2025). The Xujiayao hominin: a new form of large brained hominin in eastern Asia. PaleoAnthropology, 2025(2), 1011.',
      doi: '10.48738/2025.iss2.1011'
    },
    chang2015: {
      cita: 'Chang, C.-H., et al. (2015). The first archaic Homo from Taiwan. Nature Communications, 6, 6037.',
      doi: '10.1038/ncomms7037'
    },
    tsutaya2025: {
      cita: 'Tsutaya, T., et al. (2025). A male Denisovan mandible from Pleistocene Taiwan. Science.',
      doi: '10.1126/science.ads3888'
    },
    // Observatorio de novedades (06-12-2026): DOI comprobados en dos fuentes independientes cada uno.
    fu2025proteoma: {
      cita: 'Fu, Q., et al. (2025). The proteome of the late Middle Pleistocene Harbin individual. Science, 389(6761), 704.',
      doi: '10.1126/science.adu9677'
    },
    fu2025adnmt: {
      cita: 'Fu, Q., et al. (2025). Denisovan mitochondrial DNA from dental calculus of the >146,000-year-old Harbin cranium. Cell.',
      doi: '10.1016/j.cell.2025.05.040'
    },
    huguet2025: {
      cita: 'Huguet, R., Rodríguez-Álvarez, X. P., Martinón-Torres, M., et al. (2025). The earliest human face of Western Europe. Nature, 640, 707-713.',
      doi: '10.1038/s41586-025-08681-0'
    },
    alemseged2026: {
      cita: 'Alemseged, Z., Spoor, F., Reed, D., Barr, W. A., Geraads, D., Bobe, R., y Wynn, J. G. (2026). Afar fossil shows broad distribution and versatility of Paranthropus. Nature, 650, 381-388.',
      doi: '10.1038/s41586-025-09826-x'
    },
    mongle2025: {
      cita: 'Mongle, C. S., Orr, C. M., Tocheri, M. W., et al. (2025). New fossils reveal the hand of Paranthropus boisei. Nature, 647.',
      doi: '10.1038/s41586-025-09594-8'
    },
    granger2022: {
      cita: 'Granger, D. E., Stratford, D., Bruxelles, L., et al. (2022). Cosmogenic nuclide dating of Australopithecus at Sterkfontein, South Africa. Proceedings of the National Academy of Sciences, 119(27), e2123516119.',
      doi: '10.1073/pnas.2123516119'
    },
    madupe2025sajs: {
      cita: 'Madupe, P. P., Munir, F., Dickinson, M., et al. (2025). Results from an Australopithecus africanus dental enamel fragment confirm the potential of palaeoproteomics for South African Plio-Pleistocene fossil sites. South African Journal of Science, 121(1/2).',
      doi: '10.17159/sajs.2025/18571'
    },
    martin2026: {
      cita: 'Martin, J. M., Leece, A. B., Baker, S. E., Herries, A. I. R., y Strait, D. S. (2026). New hominin cranial and mandibular remains from Drimolen Main Quarry, South Africa. Annals of Human Biology, 53(1), 2725046.',
      doi: '10.1080/03014460.2026.2725046'
    },
    spoor2007: {
      cita: 'Spoor, F., Leakey, M. G., Gathogo, P. N., et al. (2007). Implications of new early Homo fossils from Ileret, east of Lake Turkana, Kenya. Nature, 448, 688-691.',
      doi: '10.1038/nature05986'
    },
    rizal2020: {
      cita: 'Rizal, Y., Westaway, K. E., Zaim, Y., et al. (2020). Last appearance of Homo erectus at Ngandong, Java, 117,000-108,000 years ago. Nature, 577, 381-385.',
      doi: '10.1038/s41586-019-1863-2'
    },
    madupe2025: {
      cita: 'Madupe, P. P., Koenig, C., Patramanis, I., et al. (2025). Enamel proteins reveal biological sex and genetic variability in southern African Paranthropus. Science, 388(6750), 969-973.',
      doi: '10.1126/science.adt9539'
    },
    mcdougall2005: {
      cita: 'McDougall, I., Brown, F. H., y Fleagle, J. G. (2005). Stratigraphic placement and age of modern humans from Kibish, Ethiopia. Nature, 433, 733-736.',
      doi: '10.1038/nature03258'
    },
    vidal2022: {
      cita: 'Vidal, C. M., et al. (2022). Age of the oldest known Homo sapiens from eastern Africa. Nature, 601, 579-583.',
      doi: '10.1038/s41586-021-04275-8'
    },
    krause2010: {
      cita: 'Krause, J., et al. (2010). The complete mitochondrial DNA genome of an unknown hominin from southern Siberia. Nature, 464, 894-897.',
      doi: '10.1038/nature08976'
    },
    reich2010: {
      cita: 'Reich, D., et al. (2010). Genetic history of an archaic hominin group from Denisova Cave in Siberia. Nature, 468, 1053-1060.',
      doi: '10.1038/nature09710'
    },
    chen2019: {
      cita: 'Chen, F., et al. (2019). A late Middle Pleistocene Denisovan mandible from the Tibetan Plateau. Nature, 569, 409-412.',
      doi: '10.1038/s41586-019-1139-x'
    },
    macchiarelli2020: {
      cita: 'Macchiarelli, R., Bergeret-Medina, A., Marchi, D., y Wood, B. (2020). Nature and relationships of Sahelanthropus tchadensis. Journal of Human Evolution, 149, 102898.',
      doi: '10.1016/j.jhevol.2020.102898'
    },
    daver2022: {
      cita: 'Daver, G., et al. (2022). Postcranial evidence of late Miocene hominin bipedalism in Chad. Nature, 609, 94-100.',
      doi: '10.1038/s41586-022-04901-z'
    },
    cazenave2025: {
      cita: 'Cazenave, M., et al. (2025). Postcranial evidence does not support habitual bipedalism in Sahelanthropus tchadensis: A reply to Daver et al. (2022). Journal of Human Evolution, 198, 103557.',
      doi: '10.1016/j.jhevol.2024.103557'
    },
    williams2026: {
      cita: 'Williams, S. A., et al. (2026). Earliest evidence of hominin bipedalism in Sahelanthropus tchadensis. Science Advances, 12(1), eadv0130.',
      doi: '10.1126/sciadv.adv0130'
    },
    haileSelassie2025: {
      cita: 'Haile-Selassie, Y., et al. (2025). New finds shed light on diet and locomotion in Australopithecus deyiremeda. Nature, 648, 640-648.',
      doi: '10.1038/s41586-025-09714-4'
    },
    ludecke2025: {
      cita: 'Lüdecke, T., et al. (2025). Australopithecus at Sterkfontein did not consume substantial mammalian meat. Science, 387(6731), 309-314.',
      doi: '10.1126/science.adq7315'
    },
    mussi2023: {
      cita: 'Mussi, M., et al. (2023). Early Homo erectus lived at high altitudes and produced both Oldowan and Acheulean tools. Science, 382(6671), 713-718.',
      doi: '10.1126/science.add9115'
    },
    kimbelVillmoare2016: {
      cita: 'Kimbel, W. H., y Villmoare, B. (2016). From Australopithecus to Homo: The transition that wasn\'t. Philosophical Transactions of the Royal Society B, 371(1698), 20150248.',
      doi: '10.1098/rstb.2015.0248'
    },
    lebatard2008: {
      cita: 'Lebatard, A.-E., et al. (2008). Cosmogenic nuclide dating of Sahelanthropus tchadensis and Australopithecus bahrelghazali: Mio-Pliocene hominids from Chad. PNAS, 105(9), 3226-3231.',
      doi: '10.1073/pnas.0708015105'
    },
    manzi2010: {
      cita: 'Manzi, G., et al. (2010). The new chronology of the Ceprano calvarium (Italy). Journal of Human Evolution, 59(5), 580-585.',
      doi: '10.1016/j.jhevol.2010.06.010'
    },
    nomade2011: {
      cita: 'Nomade, S., Muttoni, G., Guillou, H., Robin, E., y Scardia, G. (2011). First 40Ar/39Ar age of the Ceprano man (central Italy). Quaternary Geochronology, 6(5), 453-457.',
      doi: '10.1016/j.quageo.2011.03.008'
    },
    phillips2023: {
      cita: 'Phillips, D., Matchan, E. L., Gleadow, A. J., et al. (2023). 40Ar/39Ar eruption ages of Turkana Basin tuffs: millennial-scale resolution constrains palaeoclimate proxy tuning models and hominin fossil ages. Journal of the Geological Society, 180(4), jgs2022-171.',
      doi: '10.1144/jgs2022-171'
    },
    suwa2025: {
      cita: 'Suwa, G., et al. (2025). A normal magnetostratigraphic polarity interval in the Main Ethiopian Rift at 1.6 Ma: Implications for Acheulean and Homo erectus chronology. Journal of Human Evolution, 207, 103748.',
      doi: '10.1016/j.jhevol.2025.103748'
    },
    lukova2026: {
      cita: 'Lukova, A., Cazenave, M., Bachmann, S., et al. (2026). Insights into foot loading in Homo naledi from trabecular and cortical bone architecture. Scientific Reports, 16, 40396.',
      doi: '10.1038/s41598-026-82518-2'
    },
    madupe2026: {
      cita: 'Madupe, P. P., et al. (2026). Proteomic analysis of dental enamel from 20 Homo naledi individuals shows no male markers. Cell, 189(14), 4415-4424.',
      doi: '10.1016/j.cell.2026.05.044'
    },
    hublin2026: {
      cita: 'Hublin, J.-J., et al. (2026). Early hominins from Morocco basal to the Homo sapiens lineage. Nature, 649, 902-908.',
      doi: '10.1038/s41586-025-09914-y'
    }
  };

  // Clados. El color se expresa como token CSS para preservar el tema.
  var clados = {
    // 02-01-2027 · Antes había un solo grupo, «Hominoideos miocenos y formas basales», que reunía simios de hace 22 Ma con
    // Ardipithecus. Ninguno de los dos es un clado: son agrupaciones para leer el atlas. Graecopithecus queda con los simios
    // porque su propuesta como hominino no tiene consenso (véase su nota).
    mioceno: { nombre: 'Simios del Mioceno', color: 'var(--c-mioceno)' },
    primeros: { nombre: 'Posibles primeros homininos', color: 'var(--c-primeros)' },
    austra:  { nombre: 'Australopithecus', color: 'var(--c-austra)' },
    kenya:   { nombre: 'Kenyanthropus', color: '#7d8fb3' },
    paran:   { nombre: 'Paranthropus', color: 'var(--c-paran)' },
    homo:    { nombre: 'Homo', color: 'var(--c-homo)' }
  };

  // Taxones. desde = límite más antiguo; hasta = más reciente (0 = presente).
  // fuentes = lista de identificadores de la tabla `fuentes`.
  var taxones = [
    { id:'proconsul', n:'Proconsul', c:'mioceno', desde:22.5, hasta:19.0, debatido:true,
      nota:'Hominoideo africano del Mioceno temprano incluido como contexto evolutivo; no es un hominino. En sentido estricto (Tinderet y Uganda) va de unos 22,5 a 19 Ma; los fósiles de Rusinga y Mfangano pasaron al género Ekembo. Se retira el intervalo heredado de 23-14 Ma, que no se ha podido verificar.',
      fuentes:['mcnulty2015'] },
    { id:'morotopithecus', n:'Morotopithecus bishopi', c:'mioceno', desde:21.0, hasta:20.95, debatido:true,
      nota:'Hominoideo del Mioceno temprano de Uganda; los basaltos que cubren el yacimiento le dan una edad mínima de unos 21 Ma. Su anatomía axial ha sido relevante para discutir el origen de la postura ortógrada, pero su posición filogenética sigue debatida.',
      fuentes:['gebo1997','maclatchy2000','maclatchy2023'] },
    { id:'dryopithecus', n:'Dryopithecus', c:'mioceno', desde:12.5, hasta:11.1, debatido:true,
      nota:'Género de grandes simios europeos del Mioceno. Se incorpora como contexto de la radiación de hominoideos, no como antepasado humano directo demostrado. La barra es la edad de la localidad tipo de D. fontani (Saint-Gaudens), por correlación faunística (MN7+8).',
      fuentes:['casanovasvilar2011','alba2012'] },
    { id:'pierolapithecus', n:'Pierolapithecus catalaunicus', c:'mioceno', desde:12.0, hasta:11.9, debatido:true,
      nota:'Hominoideo del Mioceno medio de Cataluña con un mosaico de rasgos asociados a la locomoción ortógrada. Su relación con los grandes simios actuales es discutida.',
      fuentes:['moyaSola2004','alba2012','alba2017'] },
    { id:'anoiapithecus', n:'Anoiapithecus brevirostris', c:'mioceno', desde:12.0, hasta:11.9, debatido:true,
      nota:'Hominoideo del Vallès-Penedès con rostro muy corto. Su interpretación filogenética y su valor como género diferenciado permanecen en discusión.',
      fuentes:['moyaSola2009','alba2012','alba2017'] },
    { id:'nakalipithecus', n:'Nakalipithecus nakayamai', c:'mioceno', desde:9.9, hasta:9.8, debatido:true,
      nota:'Gran simio del Mioceno tardío de Kenia. Aporta evidencia africana al debate sobre el origen de los grandes simios africanos y humanos.',
      fuentes:['kunimatsu2007'] },
    { id:'chororapithecus', n:'Chororapithecus abyssinicus', c:'mioceno', desde:8.0, hasta:7.8, debatido:true,
      nota:'Hominoideo etíope conocido principalmente por dientes. Se ha propuesto una afinidad con el linaje de los gorilas, interpretación todavía controvertida.',
      fuentes:['suwa2007','katoh2016'] },
    { id:'graecopithecus', n:'Graecopithecus freybergi', c:'mioceno', desde:7.24, hasta:7.17, debatido:true,
      nota:'Hominoideo del Mioceno final de Grecia y Bulgaria. Su propuesta como posible hominino es muy discutida y no constituye un consenso.',
      fuentes:['bohme2017','fuss2017'] },
    { id:'sahelanthropus', n:'Sahelanthropus tchadensis', c:'primeros', desde:7.2, hasta:6.8, debatido:true,
      nota:'Uno de los taxones más antiguos atribuidos a la línea humana. Su condición de hominino es objeto de debate. Su bipedia también se discute: dos estudios la defienden (Daver et al., 2022; Williams et al., 2026) y otros dos no la ven demostrada (Macchiarelli et al., 2020; Cazenave et al., 2025).',
      fuentes:['brunet2002','daver2022','macchiarelli2020','cazenave2025','williams2026'] },
    { id:'orrorin', n:'Orrorin tugenensis', c:'primeros', desde:6.1, hasta:5.7,
      nota:'Restos del Mioceno superior de Kenia, con indicios de bipedismo temprano.',
      fuentes:['woodBoyle2016'] },
    { id:'ardipithecus', n:'Ardipithecus ramidus', c:'primeros', desde:4.5, hasta:4.3,
      nota:'Esqueleto parcial (Ardi) del Afar etíope, datado por 40Ar/39Ar en 4,4 Ma. Ilumina la paleobiología previa a Australopithecus.',
      fuentes:['white2009','woldegabriel2009'] },
    { id:'anamensis', n:'Australopithecus anamensis', c:'austra', desde:4.2, hasta:3.8,
      nota:'Considerado ancestro probable de A. afarensis.',
      fuentes:['woodBoyle2016'] },
    { id:'afarensis', n:'Australopithecus afarensis', c:'austra', desde:3.9, hasta:2.9,
      nota:'Especie de Lucy. Bipedismo consolidado con capacidades arbóreas.',
      fuentes:['woodBoyle2016'] },
    { id:'africanus', n:'Australopithecus africanus', c:'austra', desde:3.4, hasta:2.0, debatido:true,
      nota:'Primer australopiteco descrito. Taung, el holotipo, tiene entre 2,96 y 3,03 Ma. La edad del Miembro 4 de Sterkfontein, de donde procede la mayoría de los fósiles, se discute según el método: unos 3,4 Ma por nucleidos cosmogénicos o unos 2,6-2,0 Ma por biocronología. Los isótopos del esmalte de Sterkfontein indican una dieta basada en plantas, sin consumo regular de carne de mamíferos. El mismo equipo que fechó Taung sostiene que es el único fósil asignado con seguridad a la especie, aunque admite que otros podrían pertenecer a ella; la clasificación habitual incluye también los de Sterkfontein y Makapansgat.',
      fuentes:['woodBoyle2016','macho2026','granger2022','frost2022','madupe2025sajs','ludecke2025'] },
    { id:'boisei', n:'Paranthropus boisei', c:'paran', desde:2.3, hasta:1.2,
      nota:'Robusto, con gran aparato masticatorio adaptado a dietas duras. En 2025 se describieron la mano y el pie asociados a un cráneo de esta especie (KNM-ER 101000, Koobi Fora, Kenia, ~1,52 Ma): su capacidad manipuladora era comparable a la de Homo, lo que muestra que pudo usar herramientas, no que las fabricara.',
      fuentes:['woodBoyle2016','mongle2025'] },
    { id:'robustus', n:'Paranthropus robustus', c:'paran', desde:2.2, hasta:1.0,
      nota:'Forma robusta sudafricana, coetánea de los primeros Homo. En 2025, las proteínas del esmalte de cuatro dientes de Swartkrans (~2 Ma) permitieron identificar dos varones y dos mujeres y detectar variabilidad genética dentro del grupo.',
      fuentes:['woodBoyle2016','madupe2025'] },
    { id:'habilis', n:'Homo habilis', c:'homo', desde:2.3, hasta:1.44, debatido:true,
      nota:'Asociado a las primeras industrias líticas olduvayenses. Su intervalo va del maxilar A.L. 666-1 (Hadar, unos 2,3 Ma), atribuido a Homo aff. habilis, al maxilar KNM-ER 42703 (Ileret, unos 1,44 Ma). Se discute si pertenece al género Homo: Wood y Collard (1999) propusieron incluirlo en Australopithecus.',
      fuentes:['woodBoyle2016','spoor2007','spoor2015','woodCollard1999'] },
    { id:'erectus', n:'Homo erectus', c:'homo', desde:2.0, hasta:0.108,
      nota:'Amplia distribución y larga persistencia; primera salida sostenida de África. Sus fósiles más antiguos, de Drimolen (Sudáfrica), rondan los 2,0 Ma, aunque otro equipo plantea que podrían ser algo más recientes (Phillips et al., 2023). La mandíbula etíope de Garba IV se fechó en unos 2 Ma (Mussi et al., 2023), pero otro equipo la sitúa en torno a 1,6 Ma (Suwa et al., 2025).',
      fuentes:['woodBoyle2016','martin2026','phillips2023','mussi2023','suwa2025','rizal2020'] },
    { id:'heidelbergensis', n:'Homo heidelbergensis', c:'homo', desde:0.7, hasta:0.2, debatido:true,
      nota:'Forma del Pleistoceno medio, vinculada al origen de neandertales y sapiens según distintas hipótesis. Se discute qué fósiles reúne y si el nombre sirve para los africanos: hay autores que proponen abandonarlo (Roksandic et al., 2022).',
      fuentes:['woodBoyle2016','roksandic2022'] },
    { id:'naledi', n:'Homo naledi', c:'homo', desde:0.335, hasta:0.236, debatido:true,
      nota:'Hallado en la cámara de Dinaledi (Sudáfrica); mosaico de rasgos primitivos y derivados. Su datación en 335-236 ka revela que un hominino de morfología primitiva persistió hasta la segunda mitad del Pleistoceno medio. El equipo de Rising Star le ha atribuido enterramientos deliberados y grabados, afirmaciones fuertemente contestadas en la literatura revisada por pares. En 2026, las proteínas del esmalte de al menos 20 individuos no permitieron identificar con seguridad ningún varón: puede que todos fueran mujeres o que los varones carecieran del marcador. Otro estudio del mismo año, sobre el interior de los huesos del pie, indicó que caminaba erguido de forma habitual, pero con el tobillo y la parte media del pie más móviles que los nuestros. No muestra las adaptaciones a la carrera de larga distancia.',
      fuentes:['dirks2017','martinonTorres2023','madupe2026','lukova2026'] },
    { id:'neanderthalensis', n:'Homo neanderthalensis', c:'homo', desde:0.43, hasta:0.04,
      nota:'Neandertales. El intervalo va de la Sima de los Huesos (unos 430 ka), que documenta el linaje neandertal temprano, a las últimas fechas directas de huesos neandertales (unos 40 ka). El ADN antiguo documenta flujo génico con poblaciones de sapiens no africanas.',
      fuentes:['green2010','arsuaga2014','deviese2021'] },
    { id:'floresiensis', n:'Homo floresiensis', c:'homo', desde:0.10, hasta:0.06, debatido:true,
      nota:'Forma de talla reducida de la isla de Flores. Su cronología fue revisada a 100-60 ka para los restos esqueléticos. Un estudio tafonómico de 2026 atribuye a los dragones de Komodo el acceso primario a los grandes herbívoros del yacimiento, lo que matiza las conductas avanzadas que antes se le suponían.',
      fuentes:['sutikna2016','veatch2026'] },
    { id:'sapiens', n:'Homo sapiens', c:'homo', desde:0.315, hasta:0.0,
      nota:'Nuestra especie. Los fósiles más antiguos conocidos, los de Jebel Irhoud (Marruecos), se sitúan hacia 315 ka, lo que apunta a un origen panafricano. Los fósiles de la cantera Thomas (Casablanca), de unos 773 ka, son muy anteriores a nuestra especie y se sitúan cerca de la separación entre su linaje y el de neandertales y denisovanos.',
      fuentes:['hublin2017','richter2017','hublin2026'] },
    { id:'kadabba', n:'Ardipithecus kadabba', c:'primeros', desde:5.8, hasta:5.2,
      nota:'Del Mioceno final del Afar etíope; conocido sobre todo por dientes y fragmentos poscraneales. A veces se considera subespecie de Ar. ramidus.',
      fuentes:['woodBoyle2016'] },
    { id:'platyops', n:'Kenyanthropus platyops', c:'kenya', desde:3.5, hasta:3.3, debatido:true,
      nota:'Cráneo de rostro plano del oeste de Turkana. Su validez como género propio está discutida: podría ser una variante de A. afarensis o reflejar distorsión tafonómica.',
      fuentes:['woodBoyle2016'] },
    { id:'bahrelghazali', n:'Australopithecus bahrelghazali', c:'austra', desde:3.85, hasta:3.31, debatido:true,
      nota:'Hallado en Chad (Abel), lejos del Rift, lo que amplía la distribución de los australopitecos hacia el centro de África. Su validez específica es discutida. Solo hay un yacimiento fechado: el intervalo es el margen de esa fecha, 3,58 ± 0,27 Ma, no la duración de la especie.',
      fuentes:['woodBoyle2016','lebatard2008'] },
    { id:'garhi', n:'Australopithecus garhi', c:'austra', desde:2.5, hasta:2.45,
      nota:'Del Awash medio (Etiopía); se ha relacionado con las primeras evidencias de uso de herramientas y procesamiento de carcasas.',
      fuentes:['woodBoyle2016'] },
    { id:'sediba', n:'Australopithecus sediba', c:'austra', desde:2.0, hasta:1.95,
      nota:'De Malapa (Sudáfrica); mosaico de rasgos de Australopithecus y de Homo, con datación en torno a 1,98 Ma.',
      fuentes:['woodBoyle2016'] },
    { id:'aethiopicus', n:'Paranthropus aethiopicus', c:'paran', desde:2.7, hasta:2.3,
      nota:'Forma robusta más antigua, representada por el «cráneo negro» (KNM-WT 17000) del oeste de Turkana. En 2026 se describió en Mille-Logya (Afar, Etiopía) una mandíbula de Paranthropus de ~2,6 Ma, la primera de la región y 1000 km al norte de los hallazgos anteriores; las fuentes consultadas la asignan al género, no a una especie.',
      fuentes:['woodBoyle2016','alemseged2026'] },
    { id:'rudolfensis', n:'Homo rudolfensis', c:'homo', desde:2.4, hasta:1.8, debatido:true,
      nota:'Homo temprano de rostro ancho (KNM-ER 1470); su distinción respecto de H. habilis es objeto de debate. Wood y Collard (1999) propusieron incluir ambas en Australopithecus. Fósiles atribuidos a ambas especies coinciden en la cuenca del lago Turkana hacia 1,9 Ma (Phillips et al., 2023). El límite de 2,4 Ma es dudoso: depende de una mandíbula de Malaui (UR 501) que podría tener solo 1,9 Ma (Kimbel y Villmoare, 2016).',
      fuentes:['woodBoyle2016','phillips2023','kimbelVillmoare2016','woodCollard1999'] },
    { id:'ergaster', n:'Homo ergaster', c:'homo', desde:1.9, hasta:1.4, debatido:true,
      nota:'Homo temprano africano de piernas largas y proporciones próximas a las actuales; con frecuencia se considera la forma africana de H. erectus. Su comienzo depende de qué fósiles se incluyan: Wood y Boyle (2016) lo sitúan en 1,7 Ma, y llega a 1,9 Ma si se cuenta un occipital de Koobi Fora (KNM-ER 2598) que otros autores asignan a H. erectus.',
      fuentes:['woodBoyle2016','kimbelVillmoare2016'] },
    { id:'antecessor', n:'Homo antecessor', c:'homo', desde:0.95, hasta:0.77,
      nota:'Del Pleistoceno inferior de Atapuerca (Gran Dolina, España); primer hominino europeo bien documentado, con evidencias de canibalismo. La barra es la edad del nivel TD6 de Gran Dolina (950-770 ka). Los restos más antiguos de la Sima del Elefante (~1,2 Ma) no se incluyen: hoy se atribuyen a Homo sp. y, en el caso de la cara ATE7-1, a Homo aff. erectus.',
      fuentes:['woodBoyle2016','duval2018','huguet2025'] },
    { id:'luzonensis', n:'Homo luzonensis', c:'homo', desde:0.134, hasta:0.134,
      nota:'Descrito en 2019 a partir de restos de la cueva de Callao (Luzón, Filipinas), con una edad mínima de unos 134 ka (Grün y Stringer, 2023); antes se daban unos 67 ka. Combina rasgos primitivos y derivados y refuerza el papel del sudeste asiático insular.',
      fuentes:['detroit2019','grun2023'] },
    { id:'longi', n:'Homo longi', c:'homo', desde:0.309, hasta:0.146, debatido:true,
      nota:'Propuesto en 2021 sobre el cráneo de Harbin (China), datado en al menos 146 ka; los 309 ka son el límite antiguo de la formación geológica de la que probablemente procede. En 2025, el proteoma del cráneo y el ADN mitocondrial de su sarro dental lo vincularon al linaje denisovano; el nombre Homo longi sigue en discusión.',
      fuentes:['ji2021','fu2025proteoma','fu2025adnmt'] },
    { id:'daliensis', n:'Homo daliensis', c:'homo', desde:0.27, hasta:0.26, debatido:true,
      nota:'Nombre propuesto para el cráneo de Dali (China). Su combinación de rasgos arcaicos y derivados es informativa, pero Homo daliensis no cuenta con aceptación taxonómica general. El intervalo es la edad estimada de ese cráneo, no la duración de una especie.',
      fuentes:['wuAthreya2013','athreyaWu2017'] },
    { id:'juluensis', n:'Homo juluensis', c:'homo', desde:0.199, hasta:0.138, debatido:true,
      nota:'Hipótesis taxonómica reciente para agrupar fósiles del Pleistoceno medio y tardío de Asia oriental, incluidos los de Xujiayao. Se presenta como propuesta en revisión, no como especie consensuada. La barra es la edad de los homininos de Xujiayao, su localidad tipo.',
      fuentes:['wuBae2025','shao2026'] },
    { id:'penghu', n:'Homo sp. (Penghu 1)', c:'homo', desde:0.19, hasta:0.01, debatido:true,
      nota:'Mandíbula fósil recuperada en el canal de Penghu, Taiwán. La paleoproteómica la relaciona con el linaje denisovano; Homo sp. indica que no se asigna aquí a una especie formal.',
      fuentes:['chang2015','tsutaya2025'] },
    { id:'deyiremeda', n:'Australopithecus deyiremeda', c:'austra', desde:3.5, hasta:3.3, debatido:true,
      nota:'Descrito en 2015 a partir de restos mandibulares del Afar; sugiere la coexistencia de varias especies de australopitecos. Su validez es debatida. En 2025 se le atribuyó el pie de Burtele, con el dedo gordo oponible, y se le reconoció una dieta dominada por recursos C3.',
      fuentes:['woodBoyle2016','haileSelassie2025'] },
    { id:'prometheus', n:'Australopithecus prometheus', c:'austra', desde:3.83, hasta:3.51, debatido:true,
      nota:'Nombre aplicado al esqueleto de Little Foot (StW 573, Sterkfontein). La barra es su edad cosmogénica, 3,67 ± 0,16 Ma; otra lectura de los mismos datos la deja en 2,8 Ma como máximo. Martin et al. (2025) rechazan atribuirlo a A. prometheus.',
      fuentes:['woodBoyle2016','granger2015','kramers_dirks2017','martin2025'] },
    { id:'gautengensis', n:'Homo gautengensis', c:'homo', desde:1.78, hasta:1.49, debatido:true,
      nota:'Propuesto en 2010 para restos sudafricanos atribuidos antes a Homo habilis; su validez está discutida. La barra es la edad del relleno de Sterkfontein que contiene el holotipo, StW 53.',
      fuentes:['curnoe2010','herries2011'] },
    { id:'georgicus', n:'Homo georgicus', c:'homo', desde:1.78, hasta:1.76, debatido:true,
      nota:'Nombre aplicado a los fósiles de Dmanisi (Georgia), una de las salidas de África más tempranas documentadas. En 2026 se propuso que ʿUbeidiya (Israel) es probablemente más antigua. Los fósiles tienen unos 1,78-1,76 Ma; las primeras herramientas del yacimiento, 1,85-1,78 Ma. Con frecuencia se incluyen en un Homo erectus de sentido amplio.',
      fuentes:['woodBoyle2016','ferring2011'] },
    { id:'rhodesiensis', n:'Homo rhodesiensis', c:'homo', desde:0.324, hasta:0.274, debatido:true,
      nota:'Nombre del cráneo de Kabwe (Zambia). Su uso está en revisión: se ha propuesto abandonarlo, en parte por su asociación colonial, en favor de otras denominaciones. El intervalo es el margen de la fecha del cráneo, 299 ± 25 ka, no la duración de una especie.',
      fuentes:['woodBoyle2016','grun2020'] },
    { id:'bodoensis', n:'Homo bodoensis', c:'homo', desde:0.64, hasta:0.30, debatido:true,
      nota:'Propuesto en 2021 como especie del Pleistoceno medio de distribución panafricana, para sustituir usos problemáticos de H. heidelbergensis y H. rhodesiensis. Su validez es contestada. La barra va del holotipo, Bodo 1 (~640 ka), al cráneo de Kabwe (~299 ka), que sus autores incluyen en la especie.',
      fuentes:['roksandic2022','clark1994','grun2020'] },
    { id:'cepranensis', n:'Homo cepranensis', c:'homo', desde:0.43, hasta:0.35, debatido:true,
      nota:'Nombre aplicado a un calvario del Pleistoceno medio de Ceprano (Italia); su estatus específico es discutido. El intervalo reúne dos fechas del mismo cráneo que no coinciden: 430-385 ka (Manzi et al., 2010) y 353 ± 4 ka (Nomade et al., 2011).',
      fuentes:['woodBoyle2016','manzi2010','nomade2011'] },
    { id:'helmei', n:'Homo helmei', c:'homo', desde:0.212, hasta:0.154, debatido:true,
      nota:'Nombre asociado al cráneo de Florisbad (Sudáfrica), a veces vinculado al origen de H. sapiens; su validez es debatida. La barra es la edad del cráneo según las capas anterior y posterior (212-154 ka; Ecker et al., 2026). Antes se usaba la de un molar, 259 ± 35 ka: se discuten su cálculo y su relación con el cráneo.',
      fuentes:['woodBoyle2016','ecker2026','grun1996','berger_hawks2023'] },
    { id:'idaltu', n:'Homo sapiens idaltu', c:'homo', desde:0.16, hasta:0.154, debatido:true,
      nota:'Subespecie descrita en 2003 sobre cráneos de Herto (Afar, Etiopía), datados en 160-154 ka. Sus descriptores la propusieron como probable antecesora inmediata de los humanos anatómicamente modernos; otros autores los incluyen en Homo sapiens sin distinguir una subespecie (Stringer, 2016).',
      fuentes:['white2003idaltu','stringer2016'] },
    { id:'jebel_irhoud', n:'H. sapiens (Jebel Irhoud)', c:'homo', desde:0.315, hasta:0.300,
      nota:'Serie fósil marroquí fundamental para investigar las fases tempranas de Homo sapiens. Es una entrada paleopoblacional y no una especie distinta.',
      fuentes:['hublin2017','richter2017'] },
    { id:'omo_i', n:'H. sapiens (Omo I)', c:'homo', desde:0.233, hasta:0.233,
      nota:'Esqueleto parcial de Kibish, Etiopía, con una edad mínima revisada de unos 233 ka. Es un espécimen de Homo sapiens, no un taxón separado.',
      fuentes:['mcdougall2005','vidal2022'] },
    { id:'denisovanos', n:'Linaje denisovano', c:'homo', desde:0.20, hasta:0.032, debatido:true,
      nota:'Linaje humano arcaico identificado inicialmente por ADN antiguo y ampliado mediante fósiles y paleoproteómica. No se presenta como una especie formal ni bajo el nombre no consensuado Homo denisova. Su registro fósil publicado va de unos 200 ka (cueva de Denisova) a unos 32 ka (Baishiya).',
      fuentes:['krause2010','reich2010','chen2019','douka2019','xia2024'] },
    { id:'erectus_erectus', n:'Homo erectus erectus', c:'homo', desde:1.3, hasta:0.43,
      nota:'Subespecie nominal de Java (Trinil, Sangiran), sobre la que Dubois fundó en 1894 el género Pithecanthropus, hoy incluido en Homo erectus. Los primeros homininos de Sangiran se sitúan hacia 1,3 Ma (menos de 1,5 Ma) y la capa principal de Trinil, entre 0,54 y 0,43 Ma.',
      fuentes:['woodBoyle2016','matsuura2020','joordens2015'] },
    { id:'erectus_pekinensis', n:'Homo erectus pekinensis', c:'homo', desde:0.78, hasta:0.4,
      nota:'Subespecie del este de Asia (Zhoukoudian, China), descrita por Black en 1927 como Sinanthropus pekinensis, hoy incluida en Homo erectus.',
      fuentes:['woodBoyle2016'] },
    { id:'erectus_soloensis', n:'Homo erectus soloensis', c:'homo', desde:0.117, hasta:0.108, debatido:true,
      nota:'Subespecie tardía de Ngandong (río Solo, Java), descrita por Oppenoorth en 1932; representa una persistencia tardía de Homo erectus en el sudeste asiático. Su categoría taxonómica (subespecie o especie) se discute.',
      fuentes:['woodBoyle2016','rizal2020'] }
  ];

  var meta = {
    ejeMaxMa: 23.0,
    notaDatos: 'El atlas integra cincuenta y dos entradas taxonómicas y paleopoblacionales procedentes de sus dos recorridos. La selección distingue especies y subespecies de hominoideos miocenos contextuales, linajes genéticos y series fósiles; por tanto, no todas las entradas equivalen a especies formales. El número de especies homininas es objeto de debate y depende de posturas más agrupadoras o más divisoras. Los rangos son aproximados, están redondeados en millones de años (Ma) y son revisables. Las propuestas controvertidas se marcan expresamente como debatidas y se anclan a bibliografía primaria.'
  };

  // Dimensión geográfica. ESCALA REGIONAL, no de yacimiento: las coordenadas son
  // centroides aproximados de la región principal de cada taxón, no ubicaciones
  // de excavación. Sirven para orientar, no como dato posicional preciso.
  var regiones = {
    victoria:  { nombre: 'Cuenca del lago Victoria, Kenia', lat: -0.5, lon: 34.5 },
    uganda:    { nombre: 'Moroto, Uganda', lat: 2.5, lon: 34.7 },
    cataluna:  { nombre: 'Vallès-Penedès, Cataluña', lat: 41.5, lon: 2.0 },
    nakali:    { nombre: 'Nakali, Kenia', lat: 1.1, lon: 36.3 },
    chorora:   { nombre: 'Chorora, Etiopía', lat: 9.5, lon: 40.2 },
    balcanes:  { nombre: 'Grecia y Bulgaria', lat: 41.5, lon: 24.0 },
    chad:      { nombre: 'Djurab, Chad', lat: 16.2, lon: 18 },
    tugen:     { nombre: 'Colinas Tugen, Kenia', lat: 1, lon: 36 },
    turkana:   { nombre: 'Rift oriental (Turkana y Olduvai)', lat: -1, lon: 36 },
    afar:      { nombre: 'Afar, Etiopía', lat: 11, lon: 40 },
    sudafrica: { nombre: 'Cuna de la Humanidad, Sudáfrica', lat: -26, lon: 28 },
    florisbad: { nombre: 'Florisbad, Estado Libre, Sudáfrica', lat: -28.8, lon: 26.1 },
    europa:    { nombre: 'Europa', lat: 47, lon: 8 },
    flores:    { nombre: 'Flores, Indonesia', lat: -8.6, lon: 121 },
    filipinas: { nombre: 'Luzón, Filipinas', lat: 17.7, lon: 121.8 },
    china:     { nombre: 'Harbin y China oriental', lat: 45.8, lon: 126.5 },
    shaanxi:   { nombre: 'Dali, Shaanxi, China', lat: 34.8, lon: 109.9 },
    xujiayao:  { nombre: 'Xujiayao, norte de China', lat: 40.1, lon: 113.9 },
    taiwan:    { nombre: 'Canal de Penghu, Taiwán', lat: 23.6, lon: 119.6 },
    magreb:    { nombre: 'Jebel Irhoud, Marruecos', lat: 31.9, lon: -8.9 },
    omo:       { nombre: 'Kibish, valle del Omo, Etiopía', lat: 5.4, lon: 35.9 },
    altai:     { nombre: 'Denisova y Asia interior', lat: 51.4, lon: 84.7 },
    java:      { nombre: 'Java, Indonesia', lat: -7.4, lon: 111 },
    caucaso:   { nombre: 'Dmanisi, Cáucaso (Georgia)', lat: 41.3, lon: 44.3 },
    africa:    { nombre: 'África (origen de H. sapiens)', lat: 6, lon: 20 }
  };
  var regionDe = {
    proconsul:'victoria', morotopithecus:'uganda', dryopithecus:'europa',
    pierolapithecus:'cataluna', anoiapithecus:'cataluna', nakalipithecus:'nakali',
    chororapithecus:'chorora', graecopithecus:'balcanes',
    sahelanthropus:'chad', orrorin:'tugen', ardipithecus:'afar', anamensis:'turkana',
    afarensis:'afar', africanus:'sudafrica', boisei:'turkana', robustus:'sudafrica',
    habilis:'turkana', erectus:'turkana', heidelbergensis:'europa', naledi:'sudafrica',
    neanderthalensis:'europa', floresiensis:'flores', sapiens:'africa',
    kadabba:'afar', platyops:'turkana', bahrelghazali:'chad', garhi:'afar', sediba:'sudafrica',
    aethiopicus:'turkana', rudolfensis:'turkana', ergaster:'turkana', antecessor:'europa',
    luzonensis:'filipinas', longi:'china', daliensis:'shaanxi', juluensis:'xujiayao',
    penghu:'taiwan', jebel_irhoud:'magreb', omo_i:'omo', denisovanos:'altai',
    deyiremeda:'afar', prometheus:'sudafrica', gautengensis:'sudafrica', georgicus:'caucaso',
    rhodesiensis:'africa', bodoensis:'africa', cepranensis:'europa', helmei:'florisbad',
    idaltu:'afar', erectus_erectus:'java', erectus_pekinensis:'china', erectus_soloensis:'java'
  };
  var geoNota = {
    proconsul:'Género documentado en varios yacimientos del África oriental; el punto representa una región orientativa.',
    dryopithecus:'El género reúne material de distintos yacimientos europeos; la coordenada es regional.',
    graecopithecus:'Material atribuido en Grecia y Bulgaria; su afinidad hominina está fuertemente debatida.',
    juluensis:'Agrupación propuesta para material del este de Asia; no representa una distribución taxonómica consensuada.',
    penghu:'La mandíbula fue recuperada del fondo marino; la coordenada es aproximada.',
    denisovanos:'Linaje documentado genéticamente en Siberia y relacionado con fósiles de otras regiones de Asia.',
    afarensis:'Documentado también en Laetoli (Tanzania).',
    africanus:'El primer fósil, el niño de Taung, procede de otro lugar de Sudáfrica.',
    erectus:'De origen africano, se dispersó por Eurasia (por ejemplo, Dmanisi, en el Cáucaso, y Java).',
    heidelbergensis:'Registrado tanto en Europa como en África, según distintas interpretaciones.',
    neanderthalensis:'Presente también en Asia occidental.',
    sapiens:'Origen africano y posterior distribución mundial.',
    antecessor:'Documentado en el yacimiento de la Gran Dolina, sierra de Atapuerca (Burgos).',
    ergaster:'Representado también por fósiles del Rift oriental, como el niño de Turkana.'
  };
  taxones.forEach(function (t) { t.region = regionDe[t.id]; if (geoNota[t.id]) t.geoNota = geoNota[t.id]; });

  // Etimología del nombre (glosa filológica). Los nombres binomiales latinizan
  // raíces griegas, latinas, geográficas o patronímicas; su significado consta
  // en las descripciones originales y en la literatura de referencia.
  var etimologia = {
    proconsul: 'Nombre creado en referencia al célebre chimpancé de exhibición Consul; pro- indica anterioridad.',
    morotopithecus: '«Mono de Moroto», por el distrito ugandés y el griego píthēkos, «mono»; bishopi honra a W. W. Bishop.',
    dryopithecus: 'Del griego drýs, «roble», y píthēkos, «mono»: «mono de los robles».',
    pierolapithecus: '«Mono de Pierola», por Els Hostalets de Pierola; catalaunicus alude a Cataluña.',
    anoiapithecus: '«Mono de Anoia», por la comarca catalana; brevirostris significa «de rostro corto».',
    nakalipithecus: '«Mono de Nakali», por la localidad keniana; nakayamai honra al geólogo E. Nakayama.',
    chororapithecus: '«Mono de Chorora», por la formación etíope; abyssinicus remite a Abisinia.',
    graecopithecus: '«Mono griego»; freybergi honra a Bruno von Freyberg.',
    sahelanthropus: '«Hombre del Sahel» (del árabe sāḥil, "orilla", y el griego ánthropos, "hombre"); el epíteto tchadensis remite a Chad.',
    orrorin: '«Hombre original» en lengua tugen; el epíteto tugenensis alude a las colinas Tugen (Kenia).',
    ardipithecus: 'Del afar ardi, "suelo" o "raíz", y el griego píthēkos, "mono"; ramidus procede de ramid, "raíz" en afar.',
    anamensis: 'Del griego, «mono austral» (Australopithecus); anamensis deriva de anam, "lago" en lengua turkana, por el lago Turkana.',
    afarensis: '«Mono austral del Afar», por la depresión del Afar (Etiopía).',
    africanus: '«Mono austral africano», por el continente donde se halló.',
    boisei: 'Paranthropus, «junto al hombre» (griego pará y ánthropos); boisei honra al mecenas Charles Boise.',
    robustus: 'Paranthropus robustus, «robusto», por su morfología masticatoria recia.',
    habilis: 'Homo, «hombre»; habilis, «hábil», por su asociación con las primeras herramientas.',
    erectus: 'Homo erectus, «hombre erguido», por su postura bípeda plenamente establecida.',
    heidelbergensis: '«De Heidelberg», por la mandíbula de Mauer hallada cerca de esa ciudad alemana.',
    naledi: 'Homo naledi; naledi significa "estrella" en sesotho, por la cueva Rising Star (Sudáfrica).',
    neanderthalensis: '«Del valle de Neander» (Neandertal), en Alemania, donde se describió por primera vez.',
    floresiensis: '«De Flores», por la isla indonesia donde se descubrió.',
    sapiens: 'Homo sapiens, «hombre sabio» o «que sabe», del latín sapere, "saber".',
    kadabba: 'Del afar kadabba, "ancestro basal de una familia"; el género Ardipithecus combina ardi, "suelo", y el griego píthēkos, "mono".',
    platyops: 'Del griego platys, "plano", y óps, "rostro" (Kenyanthropus, «hombre de Kenia»), por su cara plana.',
    bahrelghazali: 'Por el Bahr el Ghazal, río estacional del Chad próximo al hallazgo.',
    garhi: 'Del afar garhi, "sorpresa", por lo inesperado del descubrimiento.',
    sediba: 'Del sesotho sediba, "manantial" o "fuente", por el yacimiento de Malapa.',
    aethiopicus: 'Paranthropus aethiopicus, «de Etiopía», región de procedencia de los primeros restos.',
    rudolfensis: 'Por el lago Rodolfo, nombre histórico del lago Turkana (Kenia).',
    ergaster: 'Del griego ergastḗs, "trabajador", en alusión a la fabricación de herramientas.',
    antecessor: 'Del latín antecessor, "explorador" o "el que va delante", como posible antepasado europeo.',
    luzonensis: '«De Luzón», por la isla filipina donde se descubrió.',
    longi: 'Del chino lóng, "dragón", por la provincia de Heilongjiang («río del dragón negro»); de ahí el apodo «hombre dragón».',
    daliensis: '«De Dali», por el condado de la provincia china de Shaanxi donde apareció el cráneo.',
    juluensis: 'Del chino jùlù, «cabeza enorme», en referencia a la gran capacidad craneal del material agrupado en la propuesta.',
    penghu: 'Penghu 1 es la designación del espécimen recuperado cerca del archipiélago taiwanés de Penghu; Homo sp. mantiene abierta su asignación específica.',
    deyiremeda: 'Del afar deyi, "cercano", y remeda, "pariente": «pariente cercano».',
    prometheus: 'Por Prometeo, el titán del fuego, en alusión a un supuesto uso temprano del fuego planteado al describir el material.',
    gautengensis: 'Por la provincia de Gauteng (Sudáfrica), donde se sitúan los yacimientos.',
    georgicus: 'Por Georgia, país donde se halla el yacimiento de Dmanisi.',
    rhodesiensis: 'Por Rhodesia del Norte, nombre colonial de Zambia; denominación hoy en revisión por su carga histórica.',
    bodoensis: 'Por Bodo (Etiopía), yacimiento del holotipo.',
    cepranensis: 'Por Ceprano (Italia), localidad del hallazgo.',
    helmei: 'En honor de A. Helme, vinculado al hallazgo de Florisbad (Sudáfrica).',
    idaltu: 'Del afar idaltu, "el mayor" o "anciano" o "primogénito", por su carácter ancestral.',
    jebel_irhoud: 'Designación geográfica de una serie de Homo sapiens procedente del yacimiento marroquí de Jebel Irhoud.',
    omo_i: 'Designación del primer individuo reconocido en la Formación Kibish, junto al río Omo, Etiopía.',
    denisovanos: 'Nombre informal derivado de la cueva de Denisova, en el macizo de Altái, donde se identificó genéticamente el linaje.',
    erectus_erectus: 'Homo erectus, «hombre erguido»; la repetición del epíteto marca la subespecie nominal de Java.',
    erectus_pekinensis: '«De Pekín», por el yacimiento de Zhoukoudian, próximo a esa ciudad; descrita como Sinanthropus, «hombre de China».',
    erectus_soloensis: '«Del Solo», por el río Solo (Java), junto al que se halló en Ngandong.'
  };
  taxones.forEach(function (t) { if (etimologia[t.id]) t.etimologia = etimologia[t.id]; });

  // Nombres históricos y sinónimos menores. La historia de la disciplina ha
  // propuesto numerosos géneros y especies hoy considerados sinónimos de taxones
  // válidos. Se recogen aquí, con su equivalencia actual, por su valor histórico
  // y para explicar por qué el recuento de "nombres" supera al de taxones válidos.
  var sinonimos = [
    { nombre: 'Pithecanthropus erectus', autor: 'Dubois, 1894', equivale: 'Homo erectus' },
    { nombre: 'Sinanthropus pekinensis', autor: 'Black, 1927', equivale: 'Homo erectus pekinensis' },
    { nombre: 'Javanthropus soloensis', autor: 'Oppenoorth, 1932', equivale: 'Homo erectus soloensis' },
    { nombre: 'Meganthropus palaeojavanicus', autor: 'von Koenigswald, 1950', equivale: 'Homo erectus (atribución discutida)' },
    { nombre: 'Atlanthropus mauritanicus', autor: 'Arambourg, 1954', equivale: 'Homo erectus' },
    { nombre: 'Telanthropus capensis', autor: 'Broom y Robinson, 1949', equivale: 'Homo ergaster / Homo erectus' },
    { nombre: 'Zinjanthropus boisei', autor: 'Leakey, 1959', equivale: 'Paranthropus boisei' },
    { nombre: 'Paraustralopithecus aethiopicus', autor: 'Arambourg y Coppens, 1968', equivale: 'Paranthropus aethiopicus' },
    { nombre: 'Praeanthropus africanus', autor: 'Weinert, 1950', equivale: 'Australopithecus afarensis' },
    { nombre: 'Cyphanthropus rhodesiensis', autor: 'Pycraft, 1928', equivale: 'Homo rhodesiensis' },
    { nombre: 'Plesianthropus transvaalensis', autor: 'Broom, 1936', equivale: 'Australopithecus africanus' },
    { nombre: 'Palaeoanthropus', autor: 'diversos autores', equivale: 'Homo neanderthalensis y formas afines' }
  ];



  // Métodos inferenciales de la disciplina. Cada uno con la pregunta que responde,
  // su fundamento, su aportación y sus límites, anclado a su referencia primaria.
  var metodos = [
    {
      id: 'datacion',
      nombre: 'Datación radiométrica',
      pregunta: '¿Cuántos años tiene?',
      como: 'Ciertos isótopos radiactivos se desintegran a un ritmo constante y conocido. Midiendo la proporción entre el isótopo original y el resultante se estima el tiempo transcurrido. En paleoantropología, los métodos de potasio-argón (K-Ar) y argón-argón (40Ar/39Ar) datan los minerales de las rocas volcánicas que envuelven los yacimientos del Rift.',
      aporta: 'Un marco cronológico absoluto que ordena el registro y permite comparar yacimientos distantes, condición sin la cual no hay línea del tiempo posible.',
      limita: 'Requiere materiales datables, como niveles volcánicos, próximos al fósil; cada método tiene un rango de aplicación y un margen de error. El potasio-argón y el argón-argón fechan la roca volcánica asociada, no directamente el hueso; otros métodos pueden fechar dientes o huesos, como la serie del uranio o la resonancia de espín electrónico (ESR), que no mide una proporción de isótopos, sino la radiación natural acumulada.',
      fuentes: ['deinoRenneSwisher1998', 'woldegabriel2009', 'dirks2017']
    },
    {
      id: 'tafonomia',
      nombre: 'Tafonomía',
      pregunta: '¿Qué le ocurrió al resto entre la muerte y el hallazgo?',
      como: 'Estudia los procesos de descomposición, transporte, enterramiento, fosilización y alteración. Distingue las marcas de origen biológico o humano, como cortes o mordeduras, de las producidas por procesos físicos, químicos o geológicos posteriores.',
      aporta: 'Permite separar la señal, lo que el resto dice del organismo y de su conducta, del ruido introducido por el azar y el tiempo; es el paso previo para interpretar cualquier conjunto fósil.',
      limita: 'La reconstrucción es inferencial y a veces ambigua: procesos distintos pueden dejar marcas semejantes, un problema conocido como equifinalidad.',
      fuentes: ['blasco2022']
    },
    {
      id: 'adn',
      nombre: 'ADN antiguo (paleogenómica)',
      pregunta: '¿Qué relaciones genéticas hubo entre las poblaciones?',
      como: 'Recupera y secuencia fragmentos degradados de ADN conservados en restos antiguos y los compara con genomas actuales y de otros fósiles.',
      aporta: 'Documenta parentescos, mestizajes y flujo génico invisibles para la morfología; así se estableció el flujo génico entre neandertales y poblaciones de Homo sapiens no africanas.',
      limita: 'La conservación del ADN depende del clima y decae con el tiempo, lo que restringe su alcance a contextos favorables y a los últimos cientos de miles de años; además, existe riesgo de contaminación con material moderno.',
      fuentes: ['green2010']
    }
  ];

  // Bloque de clima y ecología. Ideas clave sobre el contexto paleoambiental de
  // la evolución humana, ancladas a estudios revisados por pares. La relación
  // clima-evolución se presenta como contexto y correlación, no como causa lineal.
  var clima = [
    {
      id: 'variabilidad',
      titulo: 'De un paisaje fijo a la variabilidad',
      llana: 'Durante mucho tiempo se explicó nuestra evolución por un solo paisaje, como la sabana o el bosque, o por un clima cada vez más frío o seco. Otra hipótesis propone algo distinto: lo importante habría sido que el ambiente cambiaba una y otra vez. Esos cambios habrían favorecido a quienes podían comer cosas variadas y desplazarse, y también el aumento del cerebro.',
      idea: 'Las hipótesis clásicas explicaban la evolución humana por un hábitat concreto, como la sabana o el bosque, o por una tendencia única, como el enfriamiento o la aridez. Frente a ellas, la hipótesis de la selección por variabilidad sostiene que fue la propia inestabilidad ambiental, y no un entorno fijo, la que favoreció rasgos de versatilidad adaptativa, como la flexibilidad de la dieta, la movilidad y el aumento del cerebro.',
      fuentes: ['potts1998ea', 'potts1998ajpa']
    },
    {
      id: 'pulsos',
      titulo: 'Variabilidad alternante y ciclos orbitales',
      llana: 'El clima de África oriental no cambió siempre al mismo ritmo: hubo épocas de muchos altibajos y otras más estables. Lo indican el polvo y los sedimentos del fondo del mar, los restos de antiguos lagos y los suelos fósiles. Muchas especies parecen surgir o desaparecer en las épocas de más cambios, y muchas técnicas, aparecer. Coincidir, sin embargo, no demuestra que el clima fuera la causa.',
      idea: 'Los registros del clima de África oriental (el polvo terrígeno del mar Arábigo y los sapropeles del Mediterráneo oriental y, en el propio Rift, los sedimentos lacustres y los paleosuelos) muestran una alternancia de fases de alta y baja variabilidad, modulada por los ciclos orbitales de la insolación. Las apariciones y desapariciones de linajes y las innovaciones técnicas tienden a concentrarse en los intervalos de mayor variabilidad.',
      fuentes: ['pottsFaith2015']
    },
    {
      id: 'sesgo',
      titulo: 'El ambiente condiciona lo que se conserva',
      llana: 'El ambiente también decide qué llega hasta nosotros. Por ejemplo, junto a un lago el barro puede cubrir pronto los huesos y conservarlos; en una ladera es más fácil que se pierdan. Por eso, que no haya fósiles en un lugar no significa que nadie viviera allí.',
      idea: 'El contexto ecológico no solo influyó en la evolución: también determina qué restos se conservan. Ciertos ambientes favorecen la fosilización, lo que introduce un sesgo en el registro y obliga a la cautela tafonómica. Por eso el clima se estudia junto con los métodos de datación y de análisis del contexto.',
      fuentes: ['potts1998ajpa']
    }
  ];

  global.AtlasPaleo = { meta: meta, clados: clados, fuentes: fuentes, regiones: regiones, taxones: taxones, sinonimos: sinonimos, metodos: metodos, clima: clima };
})(window);
