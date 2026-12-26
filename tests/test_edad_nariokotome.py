"""Edad del niño de Turkana (26-12-2026): la misma datación en el atlas, la versión ligera y la cronología tipada."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def leer(ruta):
    return (ROOT / ruta).read_text(encoding="utf-8")


class EdadNariokotome(unittest.TestCase):
    def test_datacion_original_con_su_fuente(self):
        for ruta in ("assets/cronologia-tipada.js", "ligera/index.html", "atlas/assets/js/95-sistema/yacimientos-fechas.js"):
            texto = leer(ruta)
            self.assertIn("1,60 ± 0,05 Ma en la datación original", texto, ruta)
            self.assertIn("10.1038/316794a0", texto, ruta)

    def test_tabla_de_fosiles_dentro_del_margen(self):
        m = re.search(r'especimen:"KNM-WT 15000"[^\n]*?edad_ma:([\d.]+)', leer("atlas/assets/js/00-core/002-script.js"))
        self.assertIsNotNone(m)
        self.assertTrue(1.55 <= float(m.group(1)) <= 1.65)

    def test_la_prosa_no_da_otra_edad(self):
        for ruta in ("ligera/index.html", "atlas/assets/js/00-core/002-script.js"):
            self.assertNotRegex(leer(ruta), r"KNM-WT 15000, ~1[.,]5 Ma", ruta)


if __name__ == "__main__":
    unittest.main()
