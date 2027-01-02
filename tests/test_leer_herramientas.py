"""Leer las herramientas (2-1-2027): estructura, respuestas, medidas, fuentes y accesos."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
H = leer("atlas/recorrido/herramientas.html")
JS = leer("atlas/recorrido/herramientas.js")
EST = re.findall(r'<section class="hu-seccion mv-est".*?</section>', H, re.S)


class LeerHerramientas(unittest.TestCase):
    def test_cuatro_pruebas_con_fuentes_y_solidez(self):
        self.assertEqual(len(EST), 4)
        self.assertEqual(H.count('class="mv-sol"'), 4)
        for e in EST:
            for x in ("Qué se observa", "Qué se deduce", "Qué no permite saber", 'href="https://doi.org/10.', "<title id=", "<desc id="):
                self.assertIn(x, e)

    def test_cada_opcion_tiene_su_explicacion(self):
        pr = re.findall(r'<fieldset class="hu-frase mv-preg" data-ok="(\d)">(.*?)</fieldset>', H, re.S)
        self.assertEqual(len(pr), 8)
        for ok, x in pr:
            n = x.count('type="radio"')
            self.assertEqual(n, len(re.findall(r"<p>", x.split("<template>")[1])))
            self.assertLess(int(ok), n)

    def test_la_respuesta_no_se_ve_antes_de_predecir(self):
        for s in EST:
            i = s.index('class="mv-pliega mv-comprueba"')
            self.assertLess(s.index("<fieldset"), i)
            self.assertGreater(s.index("Qué se observa"), i)
        self.assertNotIn("<details open", H)

    def test_medias_de_konso_a_escala(self):
        # Beyene et al. (2013), tabla 2: media de huecos de talla por bifaz.
        v = [(float(a), float(b)) for a, b in re.findall(r'width="([\d.]+)" height="18" rx="3" class="barra" data-v="([\d.]+)"', H)]
        self.assertEqual([x[1] for x in v], [12.3, 12.3, 10.6, 17.1, 18.2, 30.4])
        for ancho, media in v:
            self.assertAlmostEqual(ancho, media * 6.6, delta=0.06)
        self.assertEqual(re.findall(r'data-tal="(\d+)"', H), ["12", "17", "30"])

    def test_tiempo_a_escala(self):
        x = lambda ma: round(14 + (3.5 - ma) / 3.5 * 332, 1)
        g = re.search(r'aria-labelledby="g5-t.*?</svg>', H, re.S)[0]
        r = [(float(a), float(b)) for a, b in re.findall(r'<rect x="([\d.]+)" y="\d+" width="([\d.]+)"', g)]
        for (a, b), (ini, fin) in zip(r, [(2.9, 2.75), (2.75, 1.26), (1.26, 0.5), (1.75, 0.17), (0.32, 0.011)]):
            self.assertAlmostEqual(a, x(ini), delta=0.06)
            self.assertAlmostEqual(a + b, x(fin), delta=0.12)

    def test_sirve_en_papel_y_sin_javascript(self):
        self.assertEqual(H.count('class="hr-papel"'), 2)
        papel = re.search(r'<div class="hr-papel">.*?</div>', H, re.S)[0]
        self.assertEqual([papel.count(f'data-b="{n}"') for n in (12, 17, 30)], [1, 1, 1])
        self.assertEqual(papel.count("data-hueco"), 12 + 17 + 30)

    def test_no_atribuye_una_tecnica_a_una_especie(self):
        self.assertIn("Una técnica no es una especie ni un escalón", H)
        self.assertIn("Otros investigadores han dudado", H)
        self.assertIn("no talle piedra en clase", H)

    def test_fotografias_con_autoria(self):
        im = re.findall(r'<img src="\.\./\.\./([^"]+)"', H)
        self.assertEqual(len(im), 3)
        cr = leer("img/herramientas/CREDITOS.md")
        for i in im:
            self.assertTrue((ROOT / i).is_file(), i)
            self.assertIn(i, cr)
        for x in ("BabelStone", "Mary Harrsch", "Vassil"):
            self.assertIn(x, H)

    def test_se_encuentra(self):
        for r in ("atlas/recorrido/portada-estrato.html", "atlas/recorrido/index.html", "atlas/index.html", "atlas/recorrido/integracion.js", "atlas/recorrido/metodos.html", "dea/dea.js"):
            self.assertIn("herramientas.html", leer(r), r)
        self.assertNotRegex(JS, r"innerHTML|fetch\(|eval\(")
        self.assertLess(H.index('src="actividad.js"'), H.index('src="herramientas.js"'))


if __name__ == "__main__":
    unittest.main()
