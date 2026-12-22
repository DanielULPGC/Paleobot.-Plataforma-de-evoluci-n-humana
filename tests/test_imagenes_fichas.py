"""Imagen, crédito y ampliación en las fichas del recorrido y del curso DEA (decisión de la titular, 22-12-2026)."""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class ImagenesFichas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = ("global.window={};require('./dea/imagenes.js');require('./atlas/recorrido/datos.js');"
                 "console.log(JSON.stringify({im:window.DEA_IMAGENES,ids:window.AtlasPaleo.taxones.map(t=>t.id)}))")
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_cada_imagen_existe_y_lleva_credito_y_licencia(self):
        for i, im in self.d["im"].items():
            self.assertIn(i, self.d["ids"])
            # La ficha del recorrido cambia «../» por «../../»: la ruta debe empezar así y existir en el sitio.
            self.assertTrue(im["src"].startswith("../img/taxones/"), i)
            self.assertTrue((ROOT / im["src"][3:]).is_file(), i)
            for campo in ("alt", "objeto", "credito", "licencia", "licenciaUrl", "fuente"):
                self.assertTrue(im.get(campo), f"{i}: {campo}")

    def test_entradas_sin_imagen_declaradas(self):
        self.assertEqual({i for i in self.d["ids"] if i not in self.d["im"]},
                         {"anoiapithecus", "chororapithecus", "gautengensis", "erectus_erectus"})
        self.assertIn("Sin imagen: no disponemos", leer("atlas/recorrido/ficha.html"))

    def test_ficha_y_dea_cargan_el_visor(self):
        ficha, dea = leer("atlas/recorrido/ficha.html"), leer("dea/index.html")
        for ruta in ("../../dea/imagenes.js", "../../assets/visor-imagen.js", "../../assets/visor-imagen.css"):
            self.assertIn(ruta, ficha)
        self.assertLess(dea.index("../assets/visor-imagen.js"), dea.index('src="dea.js"'))
        self.assertNotRegex(leer("assets/visor-imagen.js"), r"innerHTML|fetch\(|eval")

    def test_erectus_se_presenta_como_vaciado(self):
        for ruta in ("dea/imagenes.js", "ligera/index.html", "img/taxones/CREDITOS.md"):
            t = leer(ruta)
            self.assertIn("Avgjutning skalltak", t, ruta)
            self.assertIsNone(re.search(r"Hombre de Pekín» y Homo erectus en Commons", t), ruta)


if __name__ == "__main__":
    unittest.main()
