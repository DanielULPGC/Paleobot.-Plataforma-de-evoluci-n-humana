"""«Aula» y «África» plegadas (26-12-2026): todo apartado que pinta 002 tiene su sitio en pliegues.js."""
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
leer = lambda r: (RAIZ / r).read_text(encoding="utf-8")
JS = leer("atlas/assets/js/95-sistema/pliegues.js")
NUCLEO = leer("atlas/assets/js/00-core/002-script.js")


class Pliegues(unittest.TestCase):
    def test_cargado_en_el_atlas(self):
        html = leer("atlas/index.html")
        self.assertIn("95-sistema/pliegues.js", html)
        self.assertIn("95-sistema/pliegues.css", html)

    def test_cada_apartado_del_aula_tiene_grupo(self):
        cuerpo = NUCLEO[NUCLEO.index("function renderTeachingCenter()"):NUCLEO.index("const ITINERARIES")]
        titulos = [re.sub(r"[^\w\s]", "", t).strip() for t in re.findall(r'teaching-section-title"><h3>([^<]+)</h3>', cuerpo)]
        self.assertEqual(len(titulos), 19)
        grupos = JS[JS.index("var GRUPOS"):JS.index("var abiertos")]
        for t in titulos:
            with self.subTest(t):
                self.assertEqual(grupos.count(f"'{t}'"), 1)

    def test_paneles_internos_al_final(self):
        ultimo = re.findall(r"\{ t: '([^']+)'", JS)[-1]
        self.assertEqual(ultimo, "Revisión del recurso")

    def test_bloques_de_africa_existen_en_el_nucleo(self):
        for clase in ("africa-didactic-box", "africa-learning-card", "africa-evidence-guide", "africa-classroom-card", "africa-rubric-card", "africa-question-bank", "africa-sources"):
            with self.subTest(clase):
                self.assertIn(clase, NUCLEO)
                self.assertIn(clase, JS)

    def test_yacimientos_y_recursos(self):
        for clave in ("siteGrid", "resourceBankContent", "pbnm-bank", "resource-links-panel"):
            with self.subTest(clave):
                self.assertIn(clave, JS)

    def test_cada_yacimiento_tiene_edad_con_fuente(self):
        import json
        bruto = leer("atlas/assets/js/95-sistema/yacimientos-fechas.js")
        fechas = json.loads(bruto[bruto.index("= {") + 2:bruto.index("};") + 1])
        catalogo = NUCLEO[NUCLEO.index("const SITE_CATALOG"):]
        catalogo = catalogo[:catalogo.index("\n];")]
        self.assertEqual(set(re.findall(r"\{ id: '(\w+)'", catalogo)), set(fechas))
        for sitio, f in fechas.items():
            with self.subTest(sitio):
                self.assertTrue(any(d["fuentes"] for d in f["detalle"]))
                for d in f["detalle"]:
                    if not d["fuentes"]:
                        self.assertRegex(d["edad"], "sin fecha comprobada|no se da una fecha")
        vista = NUCLEO[NUCLEO.index("function renderSiteView()"):NUCLEO.index("function renderDebateView()")]
        self.assertNotIn("getSpeciesTimeRange", vista)

    def test_restos_sin_especie_asignada(self):
        for sitio, prohibidas in (("ledi_geraru", ("habilis", "afarensis")), ("sima_elefante_te7", ("antecessor",))):
            linea = next(l for l in NUCLEO.split("\n") if f"id: '{sitio}'" in l)
            with self.subTest(sitio):
                self.assertIn("species: []", linea)
                self.assertIn("hallazgos:", linea)
                for p in prohibidas:
                    self.assertNotIn(f"'{p}'", linea)


if __name__ == "__main__":
    unittest.main()
