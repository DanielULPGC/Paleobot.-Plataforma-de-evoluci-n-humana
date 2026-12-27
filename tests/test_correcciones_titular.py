"""Correcciones científicas señaladas por la titular (27-12-2026)."""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
ATLAS = leer("atlas/assets/js/00-core/002-script.js")
TEXTO = leer("ligera/index.html")


class CorreccionesTitular(unittest.TestCase):
    def test_esr_tambien_data_cuarzo(self):
        c = leer("atlas/recorrido/cronologia.html")
        self.assertNotIn("solo sirve con dientes", c)
        self.assertIn("granos de cuarzo", c)
        self.assertIn("10.1016/j.quageo.2022.101292", c)

    def test_morotopithecus_arbolado_seco_con_c4(self):
        for t in (ATLAS, TEXTO):
            self.assertNotIn("Bosque húmedo del Mioceno inferior", t)
            self.assertIn("gramíneas C4", t)
            self.assertIn("10.1126/science.abq2835", t)

    def test_naledi_intervalo_y_locomocion(self):
        self.assertIn('cc: 560, ccRango: "465-610"', ATLAS)
        for t in (ATLAS, TEXTO):
            self.assertIn("de 465 a 610 cc", t)
            self.assertNotIn("~465 cc", t)
            self.assertNotIn("plenamente modernos y bípedos", t)
            self.assertIn("10.7554/eLife.24232", t)

    def test_laetoli_no_prueba_un_encuentro(self):
        h = leer("atlas/recorrido/huellas.html")
        self.assertNotIn("en Laetoli y en el lago Turkana convivieron", h)
        self.assertIn("indican diversidad, no un encuentro", h)


if __name__ == "__main__":
    unittest.main()
