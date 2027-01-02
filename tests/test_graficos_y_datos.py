"""Los gráficos representan los datos que dicen representar (2-1-2027)."""
import json
import re
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
NUCLEO = leer("atlas/assets/js/00-core/002-script.js")
CAPA_007 = leer("atlas/assets/js/10-legacy-ui/007-paleobot-v34-layer.js")
CAPA_008 = leer("atlas/assets/js/10-legacy-ui/008-paleobot-v34-m11m20-layer.js")
CAPA_035 = leer("atlas/assets/js/40-media/035-paleobot-v64-real-image-visuals-runtime.js")
CSS = leer("atlas/assets/css/95-sistema/graficos.css")
CLIMA = leer("atlas/recorrido/clima.html")


def nodo(codigo):
    return json.loads(subprocess.run(["node", "-e", codigo], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


@unittest.skipUnless(shutil.which("node"), "Node no disponible")
class GraficosDelAtlas(unittest.TestCase):
    def test_leyendas_con_el_color_del_grafico(self):
        colores = dict(re.findall(r"(\w+):'(#[0-9a-f]{6})'", re.search(r"const CLADE_COLORS = \{(.+?)\};", NUCLEO).group(1)))
        self.assertEqual(set(colores), {"basal", "australo", "paran", "homo"})
        for grupo, color in colores.items():
            self.assertRegex(CSS, r"\.legend-swatch, \.clima-legend-dot, \.context-legend-swatch\)\." + grupo + r" \{ background: " + color)
            self.assertRegex(CSS, r"#mapSelectionCard \.pt-badge-" + grupo + r" \{ border-left-color: " + color)

    def test_barras_de_paleogenomica_solo_con_porcentaje(self):
        bloque = NUCLEO[NUCLEO.index("const GENOMICS_DATA = ["):NUCLEO.index("function renderGenomicsView()")]
        filas = [f for g in nodo(bloque + ";console.log(JSON.stringify(GENOMICS_DATA))") for f in g["intro"]]
        self.assertEqual(len([f for f in filas if f[1]]), 2)
        for etiqueta, valor, texto in filas:
            if valor is None:
                self.assertNotIn("%", texto, etiqueta)
            else:
                self.assertEqual("-".join(str(v).replace(".", ",") for v in valor) + " %", texto, etiqueta)
                self.assertLessEqual(valor[1], 10)

    def test_introgresion_con_flechas_y_sin_laminas(self):
        self.assertNotIn("<img", CAPA_035)
        self.assertIn("ev.pct_max * ESCALA_FLECHA", CAPA_035)
        self.assertIn("ev.pct_min * ESCALA_FLECHA", CAPA_035)
        self.assertIn("La anchura de la flecha es proporcional", NUCLEO)

    def test_lugares_del_simulador(self):
        bloque = CAPA_007[CAPA_007.index("  const geo = "):CAPA_007.index("  // PB-GH-11 (04, fila 4)")]
        lugares = nodo(bloque + ";console.log(JSON.stringify(OUT_OF_AFRICA_EVENTS))")
        self.assertEqual([l["ka"] for l in lugares], sorted((l["ka"] for l in lugares), reverse=True))
        for l in lugares:
            primera = int(re.search(r"\d+ 000", l["edad"]).group(0).replace(" 000", ""))
            self.assertEqual(primera, l["ka"], l["label"])
            self.assertTrue(l["doi"].startswith("10."), l["label"])
            self.assertIn("'" + l["label"] + "':", CAPA_008)
            self.assertAlmostEqual(l["x"], (l["lon"] + 180) / 360 * 1000)
            self.assertAlmostEqual(l["y"], (90 - l["lat"]) / 180 * 500)
        irhoud = lugares[0]
        self.assertTrue(-10 < irhoud["lon"] < -7 and 31 < irhoud["lat"] < 33)
        # Misma edad que en la página de huellas
        huellas = re.search(r"id: 'white-sands'.*?ka: \[(\d+), (\d+)\]", leer("atlas/recorrido/huellas-datos.js")).groups()
        self.assertEqual((lugares[-1]["label"], lugares[-1]["ka"]), ("White Sands", int(huellas[1])))

    def test_el_simulador_no_dibuja_rutas(self):
        dibujo = CAPA_008[CAPA_008.index("renderDispersalSimulator = function"):CAPA_008.index("  function buildM13Bank(){")]
        self.assertNotIn("polyline", dibujo)
        self.assertIn("no un camino", dibujo)

    def test_un_solo_porcentaje_denisovano(self):
        for f in ("atlas/assets/js/00-core/002-script.js", "ligera/index.html"):
            self.assertNotRegex(leer(f), r"4[-–]6 ?% (de ADN )?denisovano", f)
        self.assertIn("pct_min: 1.9, pct_max: 6,", NUCLEO)
        self.assertIn("['ADN denisovano en Melanesia', [1.9, 6], '1,9-6 %']", NUCLEO)

    def test_reproducir_vuelve_a_empezar(self):
        self.assertIn("if (dispersalState.playing && dispersalState.ka <= 0) dispersalState.ka = 315;", CAPA_007)

    def test_contexto_con_leyenda_completa(self):
        leyenda = leer("atlas/index.html").split('<div class="context-legend">', 1)[1].split("</div>", 1)[0]
        for grupo in ("basal", "australo", "paran", "homo"):
            self.assertIn("context-legend-swatch " + grupo, leyenda)

    def test_alcance_del_adn_y_de_las_proteinas_a_escala(self):
        fig = leer("atlas/index.html").split('<div class="pb-alcance"', 1)[1].split("</ol>", 1)[0]
        puntos = {int(n): float(p) * 2 / 100 for p, n in re.findall(r'style="left:([\d.]+)%">(\d)</span>', fig)}
        self.assertEqual(set(puntos), {1, 2, 3, 4})
        for n, ma in ((1, .43), (2, .949), (3, 1.9), (4, 2)):
            self.assertAlmostEqual(puntos[n], ma, places=3)
        self.assertIn('style="width:21.5%;', fig)
        self.assertIn('En homínidos', fig)


@unittest.skipUnless(shutil.which("node"), "Node no disponible")
class CurvaClimatica(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.p = nodo("global.window={};require('./atlas/recorrido/lr04.js');const P=[];window.PB_LR04.forEach((t,i)=>"
                     "t.v.forEach((v,k)=>{if(k||!i)P.push([t.desde+k*t.paso,v])}));console.log(JSON.stringify(P))")

    def test_es_la_serie_del_atlas(self):
        r = subprocess.run([sys.executable, "scripts/generar_curva_clima.py", "--check"], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout)
        atlas = re.findall(r"\[([\d.]+),([\d.]+)\]", leer("atlas/assets/js/00-core/006-script.js").split("const LR04 = [", 1)[1].split("];", 1)[0])
        self.assertEqual(sorted((round(float(a) * 1000, 3), float(b)) for a, b in atlas), [(round(a, 3), b) for a, b in self.p])
        self.assertIn(f"{len(self.p)} valores", CLIMA)

    def test_la_explicacion_coincide_con_los_datos(self):
        franja = lambda a, b: (lambda v: max(v) - min(v))([y for x, y in self.p if a <= x < b])
        self.assertAlmostEqual(franja(4000, 5321), .65, places=2)
        self.assertIn("0,65&nbsp;‰", CLIMA)
        self.assertTrue(1.9 < franja(0, 1000) < 2)
        media = lambda a, b: (lambda v: sum(v) / len(v))([y for x, y in self.p if a <= x < b])
        medias = [media(k, k + 1000) for k in range(4000, -1, -1000)]
        self.assertEqual(medias, sorted(medias))   # de antiguo a reciente, cada tramo es más frío

    def test_no_presenta_la_curva_como_causa_ni_como_clima_de_africa(self):
        self.assertIn("El clima de África, que pudo cambiar de otra manera", CLIMA)
        self.assertIn("Tampoco que el clima causara", CLIMA)


if __name__ == "__main__":
    unittest.main()
