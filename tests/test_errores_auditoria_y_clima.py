"""Series climáticas originales y errores de la auditoría del conjunto (31-12-2026)."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
S6 = leer("atlas/assets/js/00-core/006-script.js")


def serie(nombre):
    cuerpo = re.search(rf"const {nombre} = \[\n(.*?)\n\];", S6, re.S).group(1)
    return dict(json.loads("[" + cuerpo + "]"))


class Clima(unittest.TestCase):
    def test_lr04_es_la_serie_publicada(self):
        # Valores leídos en el archivo de la NOAA (study 5847): edad en ka, δ18O en ‰.
        noaa = {0: 3.23, 18: 5.02, 20: 4.99, 123: 3.1, 140: 4.98, 240: 3.44, 405: 3.11, 433: 5.08, 630: 5.08, 1000: 3.94, 2000: 3.85, 5000: 2.79}
        s = {round(k * 1000, 3): v for k, v in serie("LR04").items()}
        self.assertEqual(len(s), 2115)
        for ka, v in noaa.items():
            self.assertEqual(s[ka], v, ka)

    def test_epica_no_contradice_los_estadios(self):
        s = serie("EPICA")
        self.assertGreater(s[405.5], 0)  # MIS 11, cálido
        self.assertLess(s[140.5], -5)    # MIS 6, glacial
        self.assertLess(s[20.5], -7)     # último máximo glacial
        self.assertNotIn("PAGES2K", S6)

    def test_el_pie_cita_las_series_que_se_usan(self):
        pie = leer("atlas/index.html").split('class="clima-footer"', 1)[1].split("</footer>", 1)[0]
        self.assertIn("10.1029/2004PA001071", pie)
        self.assertIn("10.1126/science.1141038", pie)
        self.assertNotIn("Westerhold", pie)
        self.assertNotIn("PAGES", pie)


class Errores(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node no disponible")
    def test_la_respuesta_modelo_cuenta_lo_que_dicen_los_datos(self):
        js = "global.window={};require(process.argv[1]);console.log(window.AtlasPaleo.taxones.filter(t=>t.desde>=1.9&&t.hasta<=1.9).length)"
        n = subprocess.run(["node", "-e", js, str(ROOT / "atlas/recorrido/datos.js")], capture_output=True, text=True, check=True).stdout.strip()
        self.assertEqual(n, "6")
        self.assertIn("'Seis: <i>Homo habilis</i>", leer("dea/dea.js"))

    def test_regiones_del_repaso_y_textos_de_la_ligera(self):
        self.assertIn("tambien.indexOf(r) < 0", leer("dea/dea.js"))
        ligera = leer("ligera/index.html")
        for x in ("africanus avanzado", "redatado en 2022", "Sutton et al.", "más antiguo conocido fuera de África"):
            self.assertNotIn(x, ligera)


if __name__ == "__main__":
    unittest.main()
