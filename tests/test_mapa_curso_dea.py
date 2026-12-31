"""Mapa del curso (26-12-2026): ninguna región que reúne lugares alejados se dibuja en un punto intermedio."""
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
JS = (RAIZ / "dea/dea.js").read_text(encoding="utf-8")


class MapaCurso(unittest.TestCase):
    def test_un_punto_por_lugar(self):
        bloque = JS[JS.index("var LUGARES = {"):JS.index("function puntosDe(clave)")]
        for clave, lugares in (("turkana", ("Turkana", "Olduvai")), ("africa", ("Kabwe", "Bodo"))):
            with self.subTest(clave):
                parte = re.search(rf"{clave}: \{{.*?nota:", bloque, re.S).group(0)
                self.assertEqual(tuple(re.findall(r"lugar: '(\w+)'", parte)), lugares)
        self.assertIn("Homo sapiens no tiene punto propio", bloque)
        self.assertIn("Florisbad", bloque)
        self.assertIn("['sudafrica', 'florisbad']", JS)
        self.assertIn("puntosDe(clave).forEach", JS)

    def test_nakali_al_norte_de_tugen(self):
        datos = (RAIZ / "atlas/recorrido/datos.js").read_text(encoding="utf-8")
        lat = lambda r: float(re.search(rf"{r}: +\{{ nombre: '[^']+', lat: (-?[\d.]+)", datos).group(1))
        self.assertGreater(lat("nakali"), lat("tugen"))


if __name__ == "__main__":
    unittest.main()
