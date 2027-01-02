"""Leer el movimiento en los huesos (28-12-2026): estructura, respuestas, fuentes y accesos."""
import hashlib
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
        for x in ("Chimpancé, 1°-4°", "Nuestra especie, 8°-11°", "Lucy, 12°", "Rodilla A.L. 129-1, 15°"):
            self.assertIn(x, H)

    def test_el_dibujo_muestra_el_angulo_indicado(self):
        js = leer("atlas/recorrido/huesos.js")
        # La diáfisis va de (cadera + 20, yt) a (rodilla, yb): su tangente es la del ángulo indicado.
        self.assertIn("rod = cad + 20 - (yb - yt) * Math.tan(v * Math.PI / 180)", js)
        self.assertIn("' 34 L' + xt + ' ' + yt + ' L' + xr + ' ' + yb", js)

    def grafico(self, i):
        g = re.search(r'aria-labelledby="%s-t.*?</svg>' % i, H, re.S)[0]
        return [float(x) for x in re.findall(r'<circle cx="([\d.]+)"[^>]*class="fosil"', g)]

    def test_graficos_con_los_valores_publicados(self):
        x = lambda v, a, b: round(112 + 226 * (v - a) / (b - a), 1)
        # Kimbel y Rak (2010), tabla 2; Miller y DeSilva (2024), tabla 2; Gill et al. (2015).
        self.assertEqual(self.grafico("g1"), [x(v, 0, 40) for v in (19, 23, 24)])
        self.assertEqual(self.grafico("g3"), [x(v, 0, 16) for v in (9, 10.5, 12, 15, 14, 15, 11, 9)])
        self.assertEqual(self.grafico("g4"), [x(v, 80, 130) for v in (94.0, 103.7, 104.8)])

    def test_agujero_del_craneo_a_escala(self):
        d = re.search(r'aria-labelledby="d1-t.*?</svg>', H, re.S)[0]
        y = [float(v) for v in re.findall(r'<path d="M0 ([\d.]+) V120" class="cota"', d)]
        self.assertEqual([round(100 - v / 1.2) for v in y], [13, 22, 31])

    def test_dedo_gordo_segun_la_media(self):
        self.assertEqual(re.findall(r'--a:(-?[\d.]+)deg', H), ["-25.5", "-0.6", "0.0"])

    def test_cada_pista_dice_su_solidez(self):
        self.assertEqual(H.count('class="mv-sol"'), 4)

    def test_fotografias_con_autoria(self):
        for i in re.findall(r'<img src="\.\./\.\./([^"]+)"', H):
            self.assertTrue((ROOT / i).is_file(), i)
        for x in ("Vicpeters", "Jonathan Chen", "Didier Descouens"):
            self.assertIn(x, H)
        self.assertIn("little-foot.webp", leer("img/huesos/CREDITOS.md"))

    def test_la_respuesta_no_se_ve_antes_de_predecir(self):
        est = re.findall(r'<section class="hu-seccion mv-est".*?</section>', H, re.S)
        for s in est:
            i = s.index('class="mv-pliega mv-comprueba"')
            self.assertLess(s.index("<fieldset"), i)
            self.assertGreater(s.index("Qué se observa"), i)
            if "mv-real" in s:
                self.assertGreater(s.index("mv-real"), i)
        self.assertNotIn("<details open", H)
        # Ni el dibujo inicial ni su descripción adelantan la posición del agujero.
        d = re.search(r'aria-labelledby="d1-t.*?</svg>', H, re.S)[0]
        self.assertNotIn("%", re.search(r"<desc.*?</desc>", d, re.S)[0])
        for m in re.findall(r"M-7 37\.2 ", d):
            self.assertEqual(d.count('<g class="fm"><path d="' + m), 3)
        self.assertIn("beforeprint", leer("atlas/recorrido/actividad.js"))

    def test_portada_con_tres_entradas_y_temas_aparte(self):
        p = leer("atlas/recorrido/portada-estrato.html")
        a, b = p.index("Tres maneras de entrar"), p.index("Temas para profundizar")
        self.assertEqual(p[a:b].count('<article class="camino'), 3)
        self.assertEqual(p.count('<article class="camino'), 3)
        self.assertEqual(p.count('<article class="tema"'), 4)

    def test_huesos_reales(self):
        cr = leer("img/huesos/CREDITOS.md")
        im = re.findall(r'<image href="\.\./\.\./(img/huesos/[^"]+)"', H)
        self.assertEqual(len(im), 5)
        for i in im:
            self.assertIn(hashlib.sha256((ROOT / i).read_bytes()).hexdigest(), cr, i)
        for x in ("USNM 84655", "USNM 220063", "A.L. 444-2", "10.5061/dryad.4b8gthtd7", "no todo lo que se ve es hueso conservado", "The Database Center for Life Science", "publicdomain/zero/1.0"):
            self.assertIn(x, H)
        # Solo imágenes: el sitio no distribuye los modelos 3D.
        self.assertEqual([p for p in (ROOT / "img/huesos").iterdir() if p.suffix not in (".webp", ".md")], [])

    def test_se_encuentra(self):
        for r in ("atlas/recorrido/portada-estrato.html", "atlas/recorrido/index.html", "atlas/index.html", "atlas/recorrido/integracion.js", "atlas/recorrido/preguntas.html", "dea/dea.js"):
            self.assertIn("huesos.html", leer(r), r)
        self.assertNotRegex(leer("atlas/recorrido/huesos.js") + leer("atlas/recorrido/actividad.js"), r"innerHTML|fetch\(|eval\(")
        self.assertLess(H.index('src="actividad.js"'), H.index('src="huesos.js"'))


if __name__ == "__main__":
    unittest.main()
