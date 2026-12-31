"""Lectura más fácil (31-12-2026): texto llano en Clima, abreviaturas explicadas y acceso directo a la gráfica."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class LecturaFacil(unittest.TestCase):
    def test_clima_en_llano_y_con_detalle(self):
        llanas = re.findall(r"llana: '([^']+)'", leer("atlas/recorrido/datos.js"))
        self.assertEqual(len(llanas), 3)
        for t in llanas:
            for frase in re.split(r"(?<=\.)\s+", t):
                self.assertLessEqual(len(frase.split()), 27, frase)
        for p in ("atlas/recorrido/clima.html", "dea/dea.js"):
            self.assertIn("Con más detalle", leer(p), p)
            self.assertIn("c.idea", leer(p), p)

    def test_abreviaturas(self):
        g = leer("dea/glosario.js")
        for k in ("hominino", "Ma (millones de años)", "ka (miles de años)"):
            self.assertIn('["%s"' % k, g)
        self.assertIn("Tres palabras para empezar", leer("dea/dea.js"))

    def test_acceso_a_la_grafica(self):
        h = leer("atlas/recorrido/cronologia.html")
        self.assertLess(h.index('href="#grafico">Ir a la gráfica'), h.index('class="aviso"'))


if __name__ == "__main__":
    unittest.main()
