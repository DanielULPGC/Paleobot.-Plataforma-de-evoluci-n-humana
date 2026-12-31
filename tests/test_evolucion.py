"""Cómo funciona la evolución (31-12-2026): estructura, respuestas, fuentes y accesos."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/evolucion.html")
JS = leer("atlas/recorrido/evolucion.js")


class Evolucion(unittest.TestCase):
    def test_preguntas(self):
        for f in ("post", "p2"):
            campo = re.search(rf'<fieldset class="ca-voto ev-op" id="{f}" data-ok="(\d)">(.*?)</fieldset><div class="ev-res" role="status">(.*?)</div>', H, re.S)
            self.assertEqual(campo.group(2).count('type="radio"'), 3)
            avisos = re.findall(r'data-v="(\d)" hidden>([^<]+)', campo.group(3))
            self.assertEqual([a[0] for a in avisos], ["0", "1", "2"])
            self.assertEqual([a[0] for a in avisos if a[1].startswith("Sí")], [campo.group(1)])
        # La predicción no revela la respuesta.
        self.assertNotIn("data-ok", re.search(r'id="pred".*?</fieldset>', H, re.S).group(0))

    def test_fuentes_y_limites(self):
        self.assertGreaterEqual(len(set(re.findall(r'https://doi\.org/(10\.[^"]+)', H))), 11)
        self.assertIn("Es un modelo muy simple", H)
        self.assertIn('id="ev-lab" class="ev-lab" hidden', H)
        ids = re.findall(r'\bid="([^"]+)"', H)
        self.assertEqual(len(ids), len(set(ids)))

    def test_accesos(self):
        for r in ("atlas/recorrido/index.html", "atlas/recorrido/portada-estrato.html", "atlas/recorrido/integracion.js", "atlas/recorrido/preguntas.html", "atlas/index.html", "dea/dea.js", "dea/index.html"):
            self.assertIn("evolucion.html", leer(r), r)

    def test_no_guarda_ni_envia(self):
        self.assertNotRegex(JS, r"innerHTML|fetch\(|eval\(|localStorage|sessionStorage")


if __name__ == "__main__":
    unittest.main()
