"""Comprobación de cada paso del curso (D-6) y orden de «Siguiente» en el recorrido (D-8) · 31-12-2026."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
DEA, INTEG = leer("dea/dea.js"), leer("atlas/recorrido/integracion.js")


class PasosYSiguiente(unittest.TestCase):
    def test_los_dieciocho_pasos_tienen_comprobacion(self):
        claves = re.findall(r"^    '([1-6]-\d)': function", DEA, re.M)
        self.assertEqual(claves, [f"{n}-{i}" for n in range(1, 7) for i in range(3)])

    def test_siguiente_recorre_todas_las_vistas_y_no_acaba_en_aula(self):
        self.assertIn("PASOS.slice(0,4).forEach(p=>(p.sub||[p])", INTEG)
        self.assertIn("../../dea/index.html#repaso", INTEG)
        self.assertIn('id="repaso"', leer("dea/index.html"))
        for f in ("evolucion", "parentesco", "huellas", "huesos", "herramientas", "preguntas", "caso-naledi", "caso-sapiens"):
            self.assertIn(f"f:'{f}.html'", INTEG)


if __name__ == "__main__":
    unittest.main()
