"""Huellas del mundo (26-12-2026): datos completos, con fuente, y África diferenciada."""
import hashlib
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REC = ROOT / "atlas/recorrido"
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class HuellasMundo(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = "global.window={};require('./atlas/recorrido/huellas-datos.js');console.log(JSON.stringify(window.PB_HUELLAS))"
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_cada_sitio_esta_completo_y_tiene_fuente(self):
        usadas = set()
        for s in self.d["sitios"]:
            for c in ("id", "zona", "n", "pais", "cuando", "quien", "hay", "permite", "no"):
                self.assertTrue(s[c], (s["id"], c))
            self.assertLessEqual(s["ka"][0], s["ka"][1], s["id"])
            self.assertTrue(-60 < s["lat"] < 75 and -180 <= s["lon"] <= 180, s["id"])
            self.assertTrue(s["f"], s["id"])
            usadas |= set(s["f"])
        self.assertEqual(usadas, set(self.d["fuentes"]))
        for cita, doi in self.d["fuentes"].values():
            self.assertRegex(doi, r"^10\.\d{4,}/\S+$")

    def test_recuentos_que_dice_la_pagina(self):
        s = self.d["sitios"]
        africa = [x for x in s if x["zona"] == "africa"]
        self.assertEqual((len(s), len(africa)), (22, 7))
        self.assertIn("22 lugares publicados en revistas científicas, siete de ellos en África", leer("atlas/recorrido/huellas.html"))
        debate = [x for x in s if x.get("discutido")]
        self.assertEqual((len(debate), len([x for x in debate if x["zona"] != "africa"])), (7, 5))
        # «Fuera de África», salvo Creta, ninguna supera el millón de años.
        self.assertEqual([x["id"] for x in s if x["zona"] != "africa" and x["ka"][1] > 1000], ["trachilos"])

    def test_fotografias_con_credito_licencia_y_huella(self):
        creditos = leer("img/huellas/CREDITOS.md") + leer("img/herramientas/CREDITOS.md")
        fotos = [s["foto"] for s in self.d["sitios"] if s.get("foto")]
        self.assertEqual(len(fotos), 13)
        self.assertIn("Trece fichas incluyen una fotografía", leer("atlas/recorrido/huellas.html"))
        for f in fotos:
            for c in ("alt", "pie", "credito", "licencia", "licenciaUrl", "pagina"):
                self.assertTrue(f[c], (f["src"], c))
            ruta = ROOT / f["src"].replace("../../", "")
            datos = ruta.read_bytes()
            self.assertLess(len(datos), 700_000, ruta.name)
            self.assertIn(hashlib.sha256(datos).hexdigest(), creditos, ruta.name)

    def test_koobi_fora_no_da_la_especie_por_segura(self):
        k = next(x for x in self.d["sitios"] if x["id"] == "koobi-fora")
        self.assertIn("no descartan Homo erectus", k["no"])

    def test_enlazada_y_sin_html_insertado(self):
        for ruta in ("atlas/recorrido/index.html", "atlas/recorrido/metodos.html", "atlas/recorrido/integracion.js", "dea/dea.js"):
            self.assertIn("huellas.html", leer(ruta), ruta)
        self.assertNotRegex(leer("atlas/recorrido/huellas.js"), r"innerHTML|fetch\(|eval\(")


if __name__ == "__main__":
    unittest.main()
