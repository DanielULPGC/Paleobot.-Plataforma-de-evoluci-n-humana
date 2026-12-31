"""Preguntas y dudas abiertas (27-12-2026): estructura fija, fuentes con DOI y aviso de vigencia."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/preguntas.html")


class Preguntas(unittest.TestCase):
    def test_cada_entrada_tiene_etiqueta_y_fuentes(self):
        faq = re.findall(r"<details id=.*?</details>", H, re.S)
        hip = re.findall(r'<article class="pr-hip".*?</article>', H, re.S)
        self.assertEqual((len(faq), len(hip)), (18, 10))
        for e in faq + hip:
            self.assertEqual(len(re.findall(r'class="pr-et (?:amplio|parcial|abierto)"', e)), 1, e[:80])
            self.assertIn('href="https://doi.org/10.', e, e[:80])
        for e in hip:
            for x in ("Qué se propone", "A favor", "En contra o con dudas", "Qué ayudaría a decidir"):
                self.assertIn(x, e, e[:80])
        ids = re.findall(r'\bid="([^"]+)"', H)
        self.assertEqual(len(ids), len(set(ids)))

    def test_aviso_de_vigencia(self):
        self.assertRegex(H, r'data-revision="\d{4}-\d\d-\d\d"')
        self.assertIn("Esta página puede quedarse anticuada", H)
        self.assertIn("meses >= 12", leer("atlas/recorrido/preguntas.js"))

    def test_se_encuentra(self):
        for ruta in ("atlas/recorrido/portada-estrato.html", "atlas/recorrido/index.html", "atlas/index.html", "atlas/recorrido/integracion.js", "dea/dea.js"):
            self.assertIn("preguntas.html", leer(ruta), ruta)


if __name__ == "__main__":
    unittest.main()
