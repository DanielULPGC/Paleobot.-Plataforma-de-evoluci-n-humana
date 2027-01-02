"""Línea del tiempo con tres escalas, grupos separados y notas plegadas (2-1-2027)."""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
CRONO = leer("atlas/recorrido/cronologia.html")


class EscalasYGrupos(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = "global.window={};require('./atlas/recorrido/datos.js');console.log(JSON.stringify(window.AtlasPaleo))"
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_simios_del_mioceno_y_posibles_homininos_van_aparte(self):
        self.assertEqual(list(self.d["clados"]), ["mioceno", "primeros", "austra", "kenya", "paran", "homo"])
        self.assertEqual({t["id"] for t in self.d["taxones"] if t["c"] == "primeros"}, {"sahelanthropus", "orrorin", "kadabba", "ardipithecus"})
        # Graecopithecus no tiene consenso como hominino: queda con los simios y la página lo dice.
        self.assertEqual(next(t["c"] for t in self.d["taxones"] if t["id"] == "graecopithecus"), "mioceno")
        self.assertIn("Aquí figura también <em>Graecopithecus</em>", leer("atlas/recorrido/parentesco.html"))
        copia = {x["id"]: x["clado"] for x in json.loads(leer("atlas/data/taxones.json"))["taxones"]}
        for t in self.d["taxones"]:
            self.assertEqual(copia[t["id"]], t["c"], t["id"])

    def test_ninguna_linea_sale_de_los_simios_del_mioceno(self):
        enlaces = re.search(r"\[\[('\w+', '\w+', [\d.]+\](?:, )?\[?)+", leer("atlas/recorrido/parentesco.html")).group(0)
        self.assertIn("'primeros', 'austra'", enlaces)
        self.assertNotIn("mioceno", enlaces)

    def test_tres_escalas_y_los_textos_dicen_lo_que_se_ve(self):
        self.assertEqual(re.findall(r'data-escala="(\w+)" aria-pressed="(\w+)"', CRONO), [("siete", "true"), ("millon", "false"), ("todo", "false")])
        maximos = {k: float(v) for k, v in re.findall(r"(siete|millon): \{ max: ([\d.]+)", CRONO)}
        # «Faltan 7 entradas más antiguas, todas simios del Mioceno» y «Aquí solo quedan entradas de Homo».
        self.assertEqual({t["c"] for t in self.d["taxones"] if t["hasta"] >= maximos["siete"]}, {"mioceno"})
        self.assertTrue(all(t["desde"] <= maximos["siete"] for t in self.d["taxones"] if t["c"] != "mioceno"))
        self.assertEqual({t["c"] for t in self.d["taxones"] if t["hasta"] < maximos["millon"]}, {"homo"})
        self.assertGreaterEqual(self.d["meta"]["ejeMaxMa"], max(t["desde"] for t in self.d["taxones"]))

    def test_muestremelo_y_el_enlace_directo_eligen_la_escala(self):
        self.assertIn("window.PBEscala.para(a.ma)", leer("atlas/recorrido/guia.js"))
        self.assertIn("ver(menorQueContiene(t.desde));", CRONO)
        self.assertNotIn("text-overflow:ellipsis", CRONO)

    def test_notas_plegadas_y_boton_a_la_grafica(self):
        for pagina in ("parentesco", "territorio"):
            h = leer(f"atlas/recorrido/{pagina}.html")
            self.assertLess(h.index('class="pb-ir"><a href="#lienzo"'), h.index('class="aviso"'), pagina)
            aviso = h[h.index('class="aviso"'):h.index('<script src="guia.js">')]
            self.assertIn('<details class="pb-plegable pb-detalle">', aviso, pagina)

    def test_titulo_de_la_sesion_1(self):
        primera = min(t["hasta"] for t in self.d["taxones"] if t["id"] == "sahelanthropus")
        self.assertGreater(primera, 6.5)
        for ruta in ("dea/dea.js", "atlas/recorrido/portada-estrato.html"):
            self.assertIn("Siete millones de años en África", leer(ruta), ruta)
            self.assertNotIn("Seis millones de años en África", leer(ruta), ruta)
        registro = json.loads(leer("provenance/PB_GH_10_CORRECCIONES.json"))["textos_sesion_sustituidos"]
        self.assertEqual(list(registro), ["Seis millones de años en África"])


if __name__ == "__main__":
    unittest.main()
