"""Phillips et al. (2023), aportado por la titular (26-12-2026): cautela sobre DNH 134 y fechas de Koobi Fora."""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class PhillipsTurkana(unittest.TestCase):
    def test_cautela_de_drimolen_con_fuente(self):
        for ruta in ("assets/cronologia-tipada.js", "ligera/index.html"):
            self.assertIn("de entre 1,98 y 1,93 Ma", leer(ruta), ruta)
            self.assertIn("10.1144/jgs2022-171", leer(ruta), ruta)

    def test_fechas_de_koobi_fora(self):
        t = leer("atlas/assets/js/95-sistema/yacimientos-fechas.js")
        self.assertIn("1,915 ± 0,015 Ma", t)
        self.assertIn("1,591 ± 0,039 Ma", t)

    def test_recorrido_cita_la_fuente(self):
        self.assertEqual(leer("atlas/recorrido/datos.js").count("'phillips2023'"), 2)


if __name__ == "__main__":
    unittest.main()
