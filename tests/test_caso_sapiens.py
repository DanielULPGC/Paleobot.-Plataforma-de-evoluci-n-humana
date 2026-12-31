"""Caso para decidir sobre el origen de Homo sapiens (31-12-2026): estructura, fuentes y equilibrio entre posturas."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/caso-sapiens.html")


class CasoSapiens(unittest.TestCase):
    def test_seis_pruebas_con_objecion_y_fuente(self):
        pruebas = re.findall(r'<article class="ca-prueba".*?</article>', H, re.S)
        self.assertEqual(len(pruebas), 6)
        for p in pruebas:
            self.assertIn("Qué se encontró", p)
            self.assertIn("Qué se objeta", p)
            self.assertIn('href="https://doi.org/10.', p)
            self.assertEqual(p.count('type="radio"'), 3)
        ids = re.findall(r'\bid="([^"]+)"', H)
        self.assertEqual(len(ids), len(set(ids)))

    def test_estan_las_tres_posturas(self):
        for k in ("antes", "despues"):
            self.assertEqual(len(re.findall(rf'name="{k}"', H)), 4)
        for x in ("10.1016/j.tree.2018.05.005", "10.1002/evan.21955", "10.1016/j.jas.2021.105374"):
            self.assertIn(x, H)

    def test_se_lee_entero_sin_guion(self):
        self.assertNotIn("ca-espera", H)
        self.assertIn('src="caso.js"', H)

    def test_guion_lee_los_rotulos_de_la_pagina(self):
        self.assertNotIn("entierro", leer("atlas/recorrido/caso.js"))

    def test_recoge_lo_publicado_en_2026(self):
        for doi in ("10.1038/s41586-025-09914-y", "10.1038/s43247-026-04116-4", "10.1038/s41586-025-09811-4", "10.1126/science.aef8874"):
            self.assertIn(doi, H)

    def test_mapa_y_fotos_con_procedencia(self):
        self.assertIn("Natural Earth", H)
        for f in re.findall(r'<img src="\.\./\.\./(img/taxones/[^"]+)"', H):
            self.assertTrue((ROOT / f).is_file(), f)
            self.assertIn(Path(f).name, leer("img/taxones/CREDITOS.md"))
        self.assertGreaterEqual(H.count("creativecommons.org/licenses/by-sa/4.0"), 2)

    def test_se_llega_desde_preguntas(self):
        self.assertEqual(leer("atlas/recorrido/preguntas.html").count('href="caso-sapiens.html"'), 2)
        self.assertIn("'caso-sapiens.html'", leer("atlas/recorrido/integracion.js"))


if __name__ == "__main__":
    unittest.main()
