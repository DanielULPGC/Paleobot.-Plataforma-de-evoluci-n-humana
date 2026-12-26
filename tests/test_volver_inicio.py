"""Toda página principal ofrece un regreso visible a la portada de PaleoBot (25-12-2026)."""
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
leer = lambda r: (RAIZ / r).read_text(encoding="utf-8")


class VolverInicio(unittest.TestCase):
    def test_atlas_en_la_barra_y_en_la_primera_pantalla(self):
        self.assertIn("href: 'recorrido/portada-estrato.html'", leer("atlas/assets/js/95-sistema/barra.js"))
        self.assertRegex(leer("atlas/index.html"), r'class="pb-landing-inicio" href="recorrido/portada-estrato\.html"')

    def test_recorrido(self):
        js = leer("atlas/recorrido/integracion.js")
        self.assertIn("enlace('portada-estrato.html','pb-barra-enlace pb-barra-inicio')", js)
        for p in ("cronologia", "parentesco", "ficha", "territorio", "clima", "metodos", "aula", "index"):
            with self.subTest(p):
                html = leer(f"atlas/recorrido/{p}.html")
                self.assertIn('src="integracion.js"', html)
                self.assertRegex(html, r'class="barra')
        self.assertRegex(leer("atlas/recorrido/index.html"), r'class="volver" href="portada-estrato\.html"')

    def test_curso_y_portada_anterior(self):
        self.assertRegex(leer("dea/index.html"), r'class="a-portada"[^>]*href="\.\./atlas/recorrido/portada-estrato\.html"')
        self.assertRegex(leer("atlas/recorrido/portada-sylva.html"), r'dock-mark"[^>]*href="portada-estrato\.html"')

    def test_destino_existe(self):
        self.assertTrue((RAIZ / "atlas/recorrido/portada-estrato.html").is_file())


if __name__ == "__main__":
    unittest.main()
