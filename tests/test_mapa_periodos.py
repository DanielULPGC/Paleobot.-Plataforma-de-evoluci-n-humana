"""Mapa de Territorio por periodos (2-1-2027): lo que dice cada nota coincide con lo que se dibuja."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
HTML = leer("atlas/recorrido/territorio.html")


@unittest.skipUnless(shutil.which("node"), "Node no disponible")
class MapaPorPeriodos(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        bloque = HTML[HTML.index("  const ERECTUS"):HTML.index("  let periodo = PERIODOS[0];")]
        cont = re.search(r"var CONT = (\{.*?\n    \});", leer("atlas/recorrido/figuras.js"), re.S).group(1)
        guion = ("global.window={};require('./atlas/recorrido/datos.js');const D=window.AtlasPaleo;" + bloque +
                 ";const CONT=" + cont + ";console.log(JSON.stringify({p:PERIODOS.map(p=>({id:p.id,nota:p.nota+' '+(p.matiz||''),"
                 "e:D.taxones.filter(t=>enPeriodo(t,p)).map(t=>({id:t.id,c:t.c,k:continente(t.region)}))})),"
                 "total:D.taxones.length,CONT,cont:Object.keys(D.regiones).map(k=>[k,continente(k)])}))")
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
        cls.p = {p["id"]: p["e"] for p in cls.d["p"]}

    def test_todas_las_entradas_salen_en_algun_periodo(self):
        self.assertEqual(len(self.p["todo"]), self.d["total"])
        vistas = {t["id"] for k, e in self.p.items() if k != "todo" for t in e}
        self.assertEqual(vistas, {t["id"] for t in self.p["todo"]})

    def test_mismos_continentes_que_la_figura_de_recuento(self):
        for region, continente in self.d["cont"]:
            self.assertIn(region, self.d["CONT"][continente], region)

    def test_las_notas_dicen_lo_que_se_ve(self):
        fuera = lambda k: {t["id"] for t in self.p[k] if t["k"] != "África"}
        self.assertEqual({t["c"] for t in self.p["mioceno"]}, {"mioceno"})
        self.assertEqual({t["k"] for t in self.p["mioceno"]}, {"África", "Europa"})
        self.assertEqual(fuera("primeros"), {"graecopithecus"})
        self.assertEqual(fuera("austra"), set())
        self.assertEqual(fuera("salida"), {"georgicus", "erectus_erectus"})
        for k in ("medio", "reciente"):
            self.assertEqual({t["c"] for t in self.p[k]}, {"homo"})
            self.assertEqual({t["k"] for t in self.p[k]}, {"África", "Europa", "Asia"})

    def test_no_confunde_ausencia_en_el_atlas_con_ausencia_de_fosiles(self):
        nota = {p["id"]: p["nota"] for p in self.d["p"]}
        self.assertIn("En el atlas: ${e} entradas", HTML)
        self.assertIn("que no son entradas del atlas", nota["salida"])
        self.assertIn("sin fósiles que digan quién las hizo", nota["austra"])

    def test_erectus_no_se_dibuja_en_el_rift_hace_cien_mil_anos(self):
        for k in ("medio", "reciente"):
            self.assertNotIn("erectus", {t["id"] for t in self.p[k]})
            self.assertTrue(any(t["id"].startswith("erectus_") for t in self.p[k]), k)
            self.assertIn("En África, el mapa solo lo dibuja hasta hace 1 Ma", next(p["nota"] for p in self.d["p"] if p["id"] == k))

    def test_la_guia_pide_predecir_y_vuelve_al_mapa_completo(self):
        guia = leer("atlas/recorrido/guia.js")
        self.assertIn("¿en qué periodo aparecerán los primeros fósiles humanos fuera de África?", guia)
        self.assertIn("window.PBPeriodo('todo')", guia)

    def test_mismo_rotulo_de_grupo_en_el_atlas(self):
        for ruta in ("atlas/index.html", "atlas/assets/js/00-core/002-script.js", "atlas/assets/js/70-export/063-paleobot-v66-svg-export.js",
                     "atlas/assets/js/80-features/081-paleobot-paleolab50.js"):
            self.assertNotRegex(leer(ruta), r"Basal(es)? ?(/|y) ?Mioceno|Mioceno ?/ ?Basales", ruta)
            self.assertIn("Mioceno y primeros homininos", leer(ruta), ruta)
        self.assertIn("cinco especies africanas sobre siete millones de años", leer("dea/index.html"))


if __name__ == "__main__":
    unittest.main()
