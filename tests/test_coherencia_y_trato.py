"""Comprobaciones de coherencia entre fuentes y de trato de usted (09-12-2026).

1. Fechas: las mismas entradas viven en el recorrido (`atlas/recorrido/datos.js`, rangos `desde`/`hasta` en Ma) y en
   las fichas del atlas (`atlas/assets/js/00-core/002-script.js`, campo `anos`). Esta prueba falla si una cifra del
   atlas cae fuera del rango del recorrido (con un margen de redondeo), salvo las diferencias ya documentadas en
   `DIFERENCIAS_CONOCIDAS`, cada una con su motivo. Así las dos fuentes no pueden volver a divergir sin que se note.
2. Trato de usted (decisión de la titular, 27-11-2026): falla si reaparecen formas inequívocas de tú en el texto del
   atlas, el recorrido o la entrada DEA. Solo se buscan formas que no pueden ser tercera persona descriptiva
   («puedes», «tu ficha», «No confundas», «Pregunta si…» al comienzo de una consigna…), para no dar falsos positivos.
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS = (ROOT / "atlas/assets/js/00-core/002-script.js").read_text(encoding="utf-8")
DATOS = (ROOT / "atlas/recorrido/datos.js").read_text(encoding="utf-8")

# Diferencias aceptadas a sabiendas. Cada una necesita un motivo; retirarla de aquí exige corregir una de las fuentes.
DIFERENCIAS_CONOCIDAS: dict = {
    # 10-12-2026 · Resueltas con fuentes: A. africanus, H. habilis, H. erectus, neandertales y H. e. soloensis.
    # 10-12-2026 · H. bodoensis: atlas y recorrido dan 640-300 ka, del holotipo Bodo 1 (~640 ka; Clark et al., 1994) a
    # Kabwe 1 (299 ± 25 ka; Grün et al., 2020), que Roksandic et al. (2022, https://doi.org/10.1002/evan.21929) incluyen en
    # la especie. 774-129 ka era la duración del Chibaniense, no la edad de ningún fósil (Datador, 10-12-2026).
}


# Identificadores distintos para la misma entrada en el recorrido (clave) y en el atlas (valor).
ALIAS = {"sahelanthropus": "sahel", "ardipithecus": "ramidus", "platyops": "kenyanthropus", "neanderthalensis": "neander",
         "floresiensis": "flores", "luzonensis": "luzon", "denisovanos": "denisova", "erectus_soloensis": "soloensis"}
# Entradas del recorrido sin ficha propia en el atlas (52 entradas frente a 50 fichas; dosier de revisión experta, cuestión 5).
SIN_FICHA_EN_ATLAS = {"erectus_erectus", "erectus_pekinensis"}


def margen(desde):
    """Redondeo real de las fuentes: 0,05 Ma desde 1 Ma; por debajo, 5 % del valor (mínimo 5 ka)."""
    return 0.05 if desde >= 1 else max(0.05 * desde, 0.005)


def rangos_recorrido():
    out = {}
    for m in re.finditer(r"\{\s*id:'([^']+)'[^\n]*?desde:([\d.]+),\s*hasta:([\d.]+)", DATOS):
        out[m.group(1)] = (float(m.group(2)), float(m.group(3)))
    return out


def cifras_atlas():
    out = {}
    for m in re.finditer(r'\{\s*id:\s*"([^"]+)"[^\n]*?anos:\s*"([^"]*)"', ATLAS):
        out[m.group(1)] = m.group(2)
    for rec, atl in ALIAS.items():
        if atl in out:
            out[rec] = out[atl]
    return out


def a_ma(texto):
    """Convierte «2.3-1.2 Ma», «~2.0 Ma-110 ka», «≥233 ka» o «700-200 ka» en una lista de valores en Ma."""
    valores = []
    for tramo in re.finditer(r"((?:[\d.,]+\s*-\s*)*[\d.,]+)\s*(Ma|ka)\b", texto):
        factor = 1.0 if tramo.group(2) == "Ma" else 0.001
        for n in re.findall(r"[\d.,]+", tramo.group(1)):
            valores.append(float(n.replace(",", ".")) * factor)
    return valores


class CoherenciaDeFechas(unittest.TestCase):
    def test_se_cotejan_casi_todas_las_entradas(self):
        rec, atl = rangos_recorrido(), cifras_atlas()
        self.assertEqual(len(rec), 52)
        sin_cotejo = sorted(k for k in rec if k not in SIN_FICHA_EN_ATLAS and not (k in atl and a_ma(atl[k])))
        # Las 52 entradas deben poder cotejarse; si una deja de encontrarse, hay que añadir su alias.
        self.assertEqual(sin_cotejo, [], f"entradas sin cifra comparable en el atlas: {sin_cotejo}")

    def test_cifras_del_atlas_dentro_del_rango_del_recorrido(self):
        rec, atl = rangos_recorrido(), cifras_atlas()
        fuera = []
        for k, (desde, hasta) in rec.items():
            if k not in atl or k in DIFERENCIAS_CONOCIDAS:
                continue
            # «~» en el atlas declara una cifra aproximada: se admite el doble de margen.
            m = margen(desde) * (2 if "~" in atl[k] else 1)
            for v in a_ma(atl[k]):
                if not (hasta - m <= v <= desde + m):
                    fuera.append(f"{k}: atlas «{atl[k]}» frente a recorrido {desde}-{hasta} Ma")
        self.assertEqual(fuera, [], "\n".join(fuera))

    def test_extremos_coinciden_cuando_el_atlas_da_un_intervalo(self):
        # Si el atlas da un intervalo cerrado («2.3-1.2 Ma», «700-200 ka»), sus extremos deben coincidir con los del
        # recorrido dentro del margen de redondeo; así también se detecta que el recorrido se amplíe por su cuenta.
        rec, atl = rangos_recorrido(), cifras_atlas()
        distintos = []
        for k, (desde, hasta) in rec.items():
            if k not in atl or k in DIFERENCIAS_CONOCIDAS or atl[k].strip().startswith(("~", "≥")):
                continue
            vals = a_ma(atl[k])
            if len(vals) < 2:
                continue
            m = margen(desde)
            if abs(max(vals) - desde) > m or abs(min(vals) - hasta) > m:
                distintos.append(f"{k}: atlas «{atl[k]}» frente a recorrido {desde}-{hasta} Ma")
        self.assertEqual(distintos, [], "\n".join(distintos))

    def test_primera_aparicion_de_homo_erectus(self):
        # La prueba general admite doble margen cuando el atlas escribe «~»; la primera aparición de H. erectus, que fue
        # una contradicción real (1,9 frente a ~2,0 Ma), se vigila con el margen simple (Martin et al., 2026).
        rec, atl = rangos_recorrido(), cifras_atlas()
        self.assertAlmostEqual(max(a_ma(atl["erectus"])), rec["erectus"][0], delta=margen(rec["erectus"][0]) / 2)

    def test_diferencias_conocidas_siguen_existiendo(self):
        # Si una diferencia se corrige, debe salir de la lista para que la prueba vuelva a vigilar esa entrada.
        rec, atl = rangos_recorrido(), cifras_atlas()
        for k in DIFERENCIAS_CONOCIDAS:
            self.assertIn(k, rec, f"{k} no es una entrada del recorrido")
            self.assertIn(k, atl, f"{k} no tiene cifra en el atlas (¿falta su alias?)")
            desde, hasta = rec[k]
            vals = a_ma(atl[k])
            m = margen(desde)
            self.assertTrue(abs(max(vals) - desde) > m or abs(min(vals) - hasta) > m,
                            f"{k} ya coincide: retírelo de DIFERENCIAS_CONOCIDAS")


TUTEO = re.compile(
    r"(?i:\b(?:puedes|tienes|podrás|verás|quieres|debes|necesitas|sabes"
    r"|has (?:visto|usado|recorrido|hecho|leído|elegido|completado|aprendido|respondido|extraído)"
    r"|contigo|para ti\b|tus (?:respuestas|notas|ideas|datos|fichas)|tu (?:respuesta|ficha|árbol|lienzo|ruta|progreso|hipótesis|nivel|selección))\b)"
    r"|\b(?:No (?:conviertas|confundas|uses|olvides|infieras|sobrerrepresentes|ordenes|mezcles|asumas|leas)"
    r"|Fíjate|Recuerda:)\b"
)
# Imperativos de tú tras una flecha de indicación («Mapa → observa…»), un patrón de las pistas del atlas.
TUTEO_FLECHA = re.compile(r"→\s*(?:busca|observa|ajusta|filtra|compara|cruza|elige|pulsa|mira|abre|usa|lee|selecciona|activa|explora|revisa)\b")
# «Pregunta si…» / «Pregunta qué…» al comienzo de una cadena o de un elemento: imperativo de tú.
PREGUNTA_TU = re.compile(r"""(?:['"`>]\s*)Pregunta (?:si|qué)\b""")


def archivos_texto():
    base = [ROOT / "atlas/index.html"]
    base += sorted((ROOT / "atlas/assets/js").rglob("*.js"))
    base += sorted((ROOT / "atlas/recorrido").glob("*.html")) + sorted((ROOT / "atlas/recorrido").glob("*.js"))
    base += sorted((ROOT / "dea").glob("*.html")) + sorted((ROOT / "dea").glob("*.js"))
    excluir = {"portada-sylva.html", "medir-rendimiento.html", "costas-datos.js"}
    return [p for p in base if p.name not in excluir and ".snapshot" not in p.name]


class TratoDeUsted(unittest.TestCase):
    def test_sin_formas_de_tu(self):
        hallazgos = []
        for p in archivos_texto():
            for i, linea in enumerate(p.read_text(encoding="utf-8").split("\n"), 1):
                if linea.lstrip().startswith(("//", "/*", "*")):
                    continue  # comentarios de código
                for rx in (TUTEO, PREGUNTA_TU, TUTEO_FLECHA):
                    m = rx.search(linea)
                    if m:
                        hallazgos.append(f"{p.relative_to(ROOT)}:{i}: «{m.group(0)}»")
        self.assertEqual(hallazgos, [], "\n".join(hallazgos[:40]))


if __name__ == "__main__":
    unittest.main()


class PistasDelRepasoDEA(unittest.TestCase):
    """Las opciones de interpretación del Repaso del DEA no deben delatar la clave (Haladyna, Downing y Rodriguez, 2002,
    https://doi.org/10.1207/S15324818AME1503_5): ni por matiz (atenuadores en unas opciones y no en otras) ni por longitud."""

    ATENUADORES = re.compile(r"probablemente|en principio|aproximadamente|en parte\b|en general|es probable|con toda probabilidad|quizá|tal vez", re.I)

    def test_sin_pistas_de_matiz_ni_de_longitud(self):
        dea = (ROOT / "dea/dea.js").read_text(encoding="utf-8")
        bloques = re.findall(r"var malas = barajar\(\[(.*?)\]\)\.slice\(0, 2\);.*?\{ nodo: '([^']*)', bien: true \}", dea, re.S)
        self.assertEqual(len(bloques), 4, "se esperaban cuatro generadores de interpretación")
        for malas, clave in bloques:
            distractores = re.findall(r"'([^']*)'", malas)
            for texto in distractores + [clave]:
                self.assertIsNone(self.ATENUADORES.search(texto), f"atenuador en «{texto}»")
            self.assertLessEqual(len(clave), max(len(d) for d in distractores) + 5,
                                 f"la clave «{clave}» es claramente más larga que sus distractores")


class IntervalosOrientativosLigera(unittest.TestCase):
    """La consulta ligera muestra, para las entradas sin estimación tipada única, el intervalo del recorrido. Sus valores
    se copian en src/entrada_ligera/build.py (construcción aislada) y deben coincidir con datos.js."""

    def test_coinciden_con_datos_js(self):
        build = (ROOT / "src/entrada_ligera/build.py").read_text(encoding="utf-8")
        bloque = build[build.index("INTERVALOS_ORIENTATIVOS = {"):]
        bloque = bloque[:bloque.index("\n}\n")]
        copiados = {k: (float(a), float(b)) for k, a, b in re.findall(r'"(\w+)": \(([\d.]+), ([\d.]+)\)', bloque)}
        rec = rangos_recorrido()
        inverso = {v: k for k, v in ALIAS.items()}
        for k, (desde, hasta) in copiados.items():
            clave = k if k in rec else {"neander": "neanderthalensis", "denisova": "denisovanos"}.get(k, k)
            self.assertIn(clave, rec, k)
            self.assertEqual((desde, hasta), rec[clave], f"{k}: build.py {desde}-{hasta} frente a datos.js {rec[clave]}")


class CronologiaComun(unittest.TestCase):
    """Decisión de la titular (10-12-2026): la cronología revisada se muestra igual en el atlas, el recorrido, el DEA y la
    consulta ligera. assets/cronologia-tipada.js debe estar al día con build.py y cada fuente de datación, citada."""

    def test_generado_al_dia_y_cargado(self):
        import subprocess, sys
        r = subprocess.run([sys.executable, str(ROOT / "scripts/generar_cronologia_tipada.py"), "--check"], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        for p in ("atlas/index.html", "atlas/recorrido/ficha.html", "dea/index.html"):
            self.assertIn("assets/cronologia-tipada.js", (ROOT / p).read_text(encoding="utf-8"), p)

    def test_fuentes_citadas_y_correcciones_validas(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("build_ligera", ROOT / "src/entrada_ligera/build.py")
        b = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(b)
        cat = json.loads((ROOT / "src/entrada_ligera/catalog.json").read_text(encoding="utf-8"))
        reg = b.cronologia_revisada(cat["chronology"]["records"])
        self.assertEqual(len(reg), 50)
        sin_cita = sorted({s for r in reg.values() for s in r.get("source_ids", []) if s not in b.FUENTES_CRONOLOGIA})
        self.assertEqual(sin_cita, [])
        for clave, corr in b.CORRECCIONES_CRONOLOGIA.items():
            self.assertTrue(corr.get("_fuente"), f"la corrección de {clave} no indica su fuente")


class UnaSolaRespuestaPorEntrada(unittest.TestCase):
    """Decisión de la titular (11-12-2026): una entrada no puede figurar como «cronología no determinada» en la
    cronología revisada mientras el recorrido le da un intervalo, y en las entradas revisadas ese día la barra del
    recorrido coincide con el dato revisado."""

    REVISADAS = {  # id del recorrido -> (desde, hasta) en ka, igual que CORRECCIONES_CRONOLOGIA
        "sapiens": (315, 0), "neanderthalensis": (430, 40), "habilis": (2300, 1440), "africanus": (3400, 2000),
        "georgicus": (1780, 1760), "helmei": (294, 224), "denisovanos": (200, 32), "proconsul": (22500, 19000),
        "graecopithecus": (7240, 7170), "dryopithecus": (12500, 11100), "gautengensis": (1780, 1490),
        "juluensis": (199, 138), "prometheus": (3830, 3510),
    }

    def setUp(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("build_ligera", ROOT / "src/entrada_ligera/build.py")
        b = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(b)
        cat = json.loads((ROOT / "src/entrada_ligera/catalog.json").read_text(encoding="utf-8"))
        self.reg = b.cronologia_revisada(cat["chronology"]["records"])

    def test_ninguna_indeterminada(self):
        self.assertEqual(sorted(k for k, r in self.reg.items() if r.get("kind") == "unknown"), [])

    def test_barras_revisadas(self):
        rec = rangos_recorrido()
        for k, (desde, hasta) in self.REVISADAS.items():
            d, h = rec[k]
            self.assertEqual((round(d * 1000), round(h * 1000)), (desde, hasta), k)
