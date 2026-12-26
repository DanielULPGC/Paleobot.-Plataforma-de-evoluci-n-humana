"""Actividad de «Huellas del mundo» (26-12-2026): nueve frases equilibradas, guía de estudio y comparador."""
import json
import subprocess
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class ActividadHuellas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = "global.window={};require('./atlas/recorrido/huellas-datos.js');console.log(JSON.stringify(window.PB_HUELLAS))"
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_tres_fotos_con_una_frase_de_cada_tipo(self):
        sitios = {s["id"]: s for s in self.d["sitios"]}
        self.assertEqual(len(self.d["actividad"]), 3)
        for t in self.d["actividad"]:
            self.assertTrue(sitios[t["id"]].get("foto"), t["id"])
            self.assertEqual(Counter(f[1] for f in t["frases"]), {"ve": 1, "deduce": 1, "nose": 1}, t["id"])
            for f in t["frases"]:
                self.assertGreater(len(f[2]), 30)

    def test_guia_de_estudio_y_comparador_en_la_pagina(self):
        h = leer("atlas/recorrido/huellas.html")
        for x in ('src="guia.js"', 'id="actividad"', 'id="cmp-africa"', 'id="cmp-fuera"', "Para llevarla a clase"):
            self.assertIn(x, h)
        self.assertIn("'huellas.html': {", leer("atlas/recorrido/guia.js"))


if __name__ == "__main__":
    unittest.main()
