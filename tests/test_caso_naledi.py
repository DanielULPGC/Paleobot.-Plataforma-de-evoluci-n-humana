"""Caso para decidir sobre Homo naledi (31-12-2026): estructura, fuentes, y lectura completa sin guion ni al imprimir."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/caso-naledi.html")
JS = leer("atlas/recorrido/caso.js")


class CasoNaledi(unittest.TestCase):
    def test_cinco_pruebas_con_objecion_y_fuente(self):
        pruebas = re.findall(r'<article class="ca-prueba".*?</article>', H, re.S)
        self.assertEqual(len(pruebas), 5)
        for p in pruebas:
            self.assertIn("Qué se encontró", p)
            self.assertIn("Qué se objeta", p)
            self.assertIn('href="https://doi.org/10.', p)
            self.assertEqual(p.count('type="radio"'), 3)
        ids = re.findall(r'\bid="([^"]+)"', H)
        self.assertEqual(len(ids), len(set(ids)))

    def test_se_lee_entero_sin_guion_y_al_imprimir(self):
        self.assertNotIn("ca-espera", H)
        self.assertIn("@media screen{.ca-espera{display:none}}", leer("atlas/recorrido/caso.css"))

    def test_guion_no_guarda_ni_envia(self):
        self.assertNotRegex(JS, r"innerHTML|fetch\(|eval\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon")

    def test_no_da_un_veredicto(self):
        self.assertIn("No hay una respuesta correcta", H)
        self.assertNotRegex(JS, r"[Cc]orrecto|[Ii]ncorrecto|[Aa]cierto")

    def test_se_llega_desde_la_ficha(self):
        self.assertIn('href="caso-naledi.html"', leer("atlas/recorrido/preguntas.html"))
        self.assertIn('href="preguntas.html#enterraba-homo-naledi-a-sus-muertos"', H)
        self.assertIn("'caso-naledi.html'", leer("atlas/recorrido/integracion.js"))


if __name__ == "__main__":
    unittest.main()
