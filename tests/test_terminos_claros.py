"""Términos claros (26-12-2026): «taxón» se explica, «corpus» no se usa ante el alumnado y «Diagnóstico» sale de la barra."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REC = ROOT / "atlas/recorrido"


def leer(ruta):
    return ruta.read_text(encoding="utf-8")


def sin_comentarios(t):
    t = re.sub(r"<!--.*?-->|/\*.*?\*/", "", t, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$", "", t)


class TerminosClaros(unittest.TestCase):
    def test_sin_corpus_en_el_recorrido(self):
        for n in ("index.html", "cronologia.html", "territorio.html", "parentesco.html", "ficha.html", "metodos.html",
                  "clima.html", "aula.html", "guia.js", "figuras.js", "datos.js"):
            self.assertNotRegex(sin_comentarios(leer(REC / n)), r"(?i)(?<![-\w])corpus\b(?!-)", n)

    def test_taxon_se_define(self):
        js = leer(REC / "glosario-contextual.js")
        for pagina in ("territorio.html", "parentesco.html", "cronologia.html"):
            bloque = js[js.index("'" + pagina + "'"):]
            self.assertIn("'taxon', 'taxón'", bloque[:bloque.index("]\n    }")], pagina)
        self.assertIn("50 taxones (especies y otros grupos de clasificación)", leer(ROOT / "atlas/index.html"))

    def test_diagnostico_fuera_de_la_barra_y_dentro_de_aula(self):
        sis = ROOT / "atlas/assets/js/95-sistema"
        self.assertIn("tecnico.parentNode.removeChild(tecnico)", leer(sis / "barra.js"))
        self.assertIn("aula:Diagnóstico técnico", leer(sis / "pliegues.js"))


if __name__ == "__main__":
    unittest.main()
