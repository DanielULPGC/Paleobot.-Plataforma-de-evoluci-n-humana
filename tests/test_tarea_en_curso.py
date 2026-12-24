"""Curso del DEA: respuesta inicial, cierre y «Tarea en curso» (24-12-2026)."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "dea/dea.js").read_text(encoding="utf-8")
HTML = (ROOT / "dea/index.html").read_text(encoding="utf-8")


class TareaEnCurso(unittest.TestCase):
    def test_cada_opcion_erronea_de_interpretacion_se_explica(self):
        bloques = re.findall(r"var malas = barajar\(\[\n(.*?)\n      \]\)", JS, re.S)
        self.assertEqual(len(bloques), 4)
        for b in bloques:
            pares = re.findall(r"^        \['Que [^']+', '[^']{25,}'\],?$", b, re.M)
            self.assertEqual(len(pares), 3, b)

    def test_no_se_pregunta_por_la_extincion_de_nuestra_especie(self):
        self.assertIn("!/sapiens/.test(t.n)", JS)

    def test_notas_descargadas_y_borradas_con_las_nuevas_partes(self):
        for clave in ("'-antes'", "'-cierre'"):
            self.assertGreaterEqual(JS.count(clave), 2, clave)
        self.assertIn(".nota textarea, .abierta textarea, .tarea-notas textarea", JS)

    def test_la_tarea_no_sale_del_dispositivo(self):
        self.assertIn('id="tarea-en-curso"', HTML)
        self.assertIn("sessionStorage.setItem('dea-tarea'", JS)
        self.assertNotRegex(JS, r"fetch\(|XMLHttpRequest|sendBeacon")


if __name__ == "__main__":
    unittest.main()
