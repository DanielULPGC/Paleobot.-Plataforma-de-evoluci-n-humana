"""Dibujos rehechos el 2-1-2027: «corte o pisoteo», secuencia del Rift, caso naledi y mapa del caso sapiens."""
import json
import re
import shutil
import subprocess
import unittest
import xml.dom.minidom
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
NALEDI = leer("atlas/recorrido/caso-naledi.html")
SAPIENS = leer("atlas/recorrido/caso-sapiens.html")

SONDA = """global.window={location:{pathname:'/metodos.html'},matchMedia:null,addEventListener(){}};
global.document={readyState:'loading',addEventListener(){},querySelector(){return null}};
require('./atlas/recorrido/datos.js');require('./atlas/recorrido/figuras.js');
const F={};Object.values(window.PBFiguras.definiciones).flat().forEach(d=>{F[d.id]={svg:d.svg(d.id),movil:window.PBFiguras.dibujoMovil(d,d.id+'m'),pie:[d.titulo,d.lectura,d.muestra,d.noMuestra,d.nota].join(' '),extra:(d.fuentesExtra||[]).map(x=>x[1])}});
console.log(JSON.stringify({e:F['fig-equifinalidad'],r:F['fig-rift']}))"""


@unittest.skipUnless(shutil.which("node"), "Node no disponible")
class Figuras(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.d = json.loads(subprocess.run(["node", "-e", SONDA], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_corte_o_pisoteo_ensena_en_que_fijarse(self):
        e = self.d["e"]
        for version in ("svg", "movil"):
            dibujo = re.sub(r"<(title|desc)[\s\S]*?</\1>", "", e[version])
            self.assertEqual(re.findall(r"(\d+) %", dibujo), ["97", "30", "4", "96", "90"], version)
            self.assertEqual(dibujo.count("f-lupa"), 2)
        self.assertIn("Ningún rasgo basta por sí solo", e["svg"])
        self.assertIn("lascas retocadas", e["pie"])          # el dato del 4 % solo vale para lascas simples
        for version in ("svg", "movil"):
            self.assertIn("con lascas simples", e[version])
            self.assertIn("En los experimentos", e[version])
        self.assertEqual(e["extra"], ["10.1016/j.jas.2009.07.017", "10.1073/pnas.1013711107"])

    def test_el_fosil_del_rift_acaba_entre_dos_tobas(self):
        escenas = self.d["r"]["svg"].split('<g transform="translate(')[1:4]
        tobas = [e.count('class="f-capa-toba"') - e.count("M6 2") for e in escenas]
        self.assertEqual(tobas, [1, 2, 2])
        self.assertEqual([e.count('class="f-hueso"') for e in escenas], [1, 1, 1])
        self.assertEqual(["f-agua" in e for e in escenas], [True, True, False])


class Casos(unittest.TestCase):
    def test_cuatro_explicaciones_y_solo_dos_cortan_las_capas(self):
        bloque = NALEDI.split('<div class="ca-tres ca-escenas">', 1)[1].split('<p class="ca-cred">', 1)[0]
        svg = re.findall(r"<svg [\s\S]*?</svg>", bloque)
        self.assertEqual(len(svg), 4)
        for s in svg:
            xml.dom.minidom.parseString(s)
        self.assertEqual(['class="co' in s for s in svg], [True, False, False, True])
        self.assertEqual(len(set(re.search(r'aria-label="([^"]+)"', s).group(1) for s in svg)), 4)
        # No solo el entierro tiene huesos unidos: si no, el dibujo daría la respuesta.
        for s in (svg[1], svg[3]):
            self.assertIn("siguen unidas" if s is svg[1] else "todavía unidas", s)
        self.assertIn("La línea amarilla marca dónde se interrumpen las capas", NALEDI)

    def test_mapa_sin_fronteras_actuales(self):
        costa = re.search(r'id="af" d="([^"]+)"', SAPIENS).group(1)
        self.assertLessEqual(costa.count("M"), 16)           # costa e islas; con países eran decenas
        self.assertIn("No se dibujan las fronteras actuales", SAPIENS)
        self.assertEqual(SAPIENS.count('<use href="#af"/>'), 4)
        for lugar, lon, lat in (("Jebel Irhoud", -8.9, 31.9), ("Omo Kibish", 35.9, 5.4), ("Herto", 40.6, 10.3), ("Florisbad", 26.1, -28.8)):
            x, y = re.search(r'<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*/><text[^>]*>' + lugar, SAPIENS).groups()
            self.assertAlmostEqual(float(x), lon + 20, delta=.5, msg=lugar)
            self.assertAlmostEqual(float(y), 38 - lat, delta=.5, msg=lugar)


if __name__ == "__main__":
    unittest.main()
