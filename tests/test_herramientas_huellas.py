"""Bloque «Herramientas y huellas» de la DEA y de Métodos (aprobado por la titular, 22-12-2026)."""
import hashlib
import json
import re
import struct
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class HerramientasHuellas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = ("global.window={};require('./assets/herramientas-huellas.js');"
                 "console.log(JSON.stringify([window.PBHerramientas.piezas,window.PBHerramientas.fuentes]))")
        cls.piezas, cls.fuentes = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_cada_pieza_tiene_imagen_credito_cautela_y_fuente(self):
        self.assertEqual(len(self.piezas), 6)
        creditos = leer("img/herramientas/CREDITOS.md")
        for p in self.piezas:
            datos = (ROOT / p["src"]).read_bytes()
            i = 2  # medidas reales del JPEG, para que el hueco reservado sea el correcto
            while datos[i + 1] not in (0xC0, 0xC1, 0xC2):
                i += 2 + struct.unpack(">H", datos[i + 2:i + 4])[0]
            self.assertEqual(struct.unpack(">HH", datos[i + 5:i + 9]), (p["h"], p["w"]), p["id"])
            for campo in ("titulo", "donde", "cuando", "alt", "ve", "permite", "no", "credito", "licencia"):
                self.assertTrue(p[campo], (p["id"], campo))
            self.assertRegex(p["licenciaUrl"], r"^https://creativecommons\.org/")
            self.assertRegex(p["fuente"], r"^https://commons\.wikimedia\.org/wiki/File:")
            self.assertTrue(p["fuentes"] and all(f in self.fuentes for f in p["fuentes"]))
            self.assertIn(p["src"], creditos)
            self.assertIn(hashlib.sha256(datos).hexdigest(), creditos)

    def test_las_dos_paginas_cargan_el_mismo_bloque(self):
        for ruta in ("dea/index.html", "atlas/recorrido/metodos.html"):
            t = leer(ruta)
            self.assertIn('id="herramientas-huellas"', t)
            self.assertLess(t.index("assets/visor-imagen.js"), t.index("assets/herramientas-huellas.js"))
        self.assertNotRegex(leer("assets/herramientas-huellas.js"), r"innerHTML|fetch\(|eval\(")

    def test_no_se_atribuye_especie_sin_cautela(self):
        no = {p["id"]: p["no"] for p in self.piezas}
        self.assertIn("se discute", no["laetoli"])
        self.assertIn("Paranthropus", no["canto-tallado"])
        self.assertTrue(re.search(r"Cuándo se hizo", no["bifaz"]))


if __name__ == "__main__":
    unittest.main()
