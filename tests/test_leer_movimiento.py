"""Leer el movimiento en los huesos (28-12-2026): estructura, respuestas, fuentes y accesos."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/huesos.html")


class LeerMovimiento(unittest.TestCase):
    def test_cuatro_pistas_con_fuentes(self):
        est = re.findall(r'<section class="hu-seccion mv-est".*?</section>', H, re.S)
        self.assertEqual(len(est), 4)
        for e in est:
            for x in ("Qué se observa", "Qué se deduce", "Qué no permite saber", 'href="https://doi.org/10.', "<title id=", "<desc id="):
                self.assertIn(x, e)

    def test_cada_opcion_tiene_su_explicacion(self):
        pr = re.findall(r'<fieldset class="hu-frase mv-preg" data-ok="(\d)">(.*?)</fieldset>', H, re.S)
        self.assertEqual(len(pr), 8)
        for ok, x in pr:
            n = x.count('type="radio"')
            self.assertEqual(n, len(re.findall(r"<p>", x.split("<template>")[1])))
            self.assertLess(int(ok), n)

    def test_intervalos_del_femur(self):
        for x in ("Chimpancé, 1°-2°", "Nuestra especie, 8°-11°", "</i>, 12°-15°"):
            self.assertIn(x, H)

    def test_el_dibujo_muestra_el_angulo_indicado(self):
        js = leer("atlas/recorrido/huesos.js")
        # La diáfisis va de (cadera + 9, y0 + 4) a (rodilla, y1 - 8): alto y1 - y0 - 12.
        self.assertIn("rod = cad + 9 - (y1 - y0 - 12) * Math.tan(v * Math.PI / 180)", js)
        self.assertIn("(xc + k * 9) + ' ' + (y0 + 4) + ' L' + xr + ' ' + (y1 - 8)", js)

    def test_se_encuentra(self):
        for r in ("atlas/recorrido/portada-estrato.html", "atlas/recorrido/index.html", "atlas/index.html", "atlas/recorrido/integracion.js", "atlas/recorrido/preguntas.html", "dea/dea.js"):
            self.assertIn("huesos.html", leer(r), r)
        self.assertNotRegex(leer("atlas/recorrido/huesos.js"), r"innerHTML|fetch\(|eval\(")


if __name__ == "__main__":
    unittest.main()
