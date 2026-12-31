"""Etiqueta «Debatida» común y textos antiguos del atlas corregidos (31-12-2026)."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
ATLAS = leer("atlas/assets/js/00-core/002-script.js")
# Identificadores que cambian de un recurso a otro: recorrido -> atlas.
IGUALES = {"sahelanthropus": "sahel", "ardipithecus": "ramidus", "platyops": "kenyanthropus", "floresiensis": "flores",
           "neanderthalensis": "neander", "luzonensis": "luzon", "denisovanos": "denisova", "erectus_soloensis": "soloensis"}
SIN_FICHA = {"erectus_erectus", "erectus_pekinensis"}


class Etiqueta(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node no disponible")
    def test_atlas_y_recorrido_dan_la_misma_respuesta(self):
        js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.AtlasPaleo.taxones.map(t=>[t.id,!!t.debatido])))"
        datos = dict(json.loads(subprocess.run(["node", "-e", js, str(ROOT / "atlas/recorrido/datos.js")], capture_output=True, text=True, check=True).stdout))
        fichas = list(re.finditer(r'\{ id: "([^"]+)", clado: "', ATLAS))
        atlas = {}
        for k, m in enumerate(fichas):
            fin = fichas[k + 1].start() if k + 1 < len(fichas) else m.start() + 6000
            cabecera = ATLAS[m.start():fin].split("descripcion:", 1)[0]
            e = re.findall(r'estado: "(\w+)"', cabecera)
            self.assertLessEqual(len(e), 1, m.group(1))
            atlas[m.group(1)] = bool(e) and e[0] != "aceptada"
        self.assertEqual(len(atlas), 50)
        for i, debatido in datos.items():
            if i not in SIN_FICHA:
                self.assertEqual(atlas[IGUALES.get(i, i)], debatido, i)


class Textos(unittest.TestCase):
    def test_afirmaciones_retiradas(self):
        ligera = leer("ligera/index.html")
        for x in ("glándulas sudoríparas", "para cazar Stegodon", "~700 ka según", "la especie australopitecina más longeva", "el hominino más longevo del Pleistoceno", "entre 200-150 ka en África"):
            self.assertNotIn(x, ATLAS, x)
            self.assertNotIn(x, ligera, x)
        for x in ("es el eslabón entre", "venimos del árbol", "certifica a 4.2", "disloca definitivamente"):
            self.assertNotIn(x, ATLAS, x)
        self.assertIn('holo: "ARA-VP-6/1"', ATLAS)

    def test_autores_de_graecopithecus(self):
        for t in (ATLAS, leer("ligera/index.html")):
            self.assertRegex(t, r"Fuss et al\.[^{]{0,20}2017[^{]{0,12}Potential hominin affinities")
            self.assertRegex(t, r"Böhme et al\.[^{]{0,20}2017[^{]{0,12}Messinian age")

    @unittest.skipUnless(shutil.which("node"), "Node no disponible")
    def test_el_glosario_no_marca_dentro_de_sus_atributos(self):
        f = ATLAS.split("function aplicarGlosario(texto) {", 1)[1].split("\n}\n", 1)[0]
        js = ("const glosario={'introgresión':'x','hibridación':'y'};"
              "const getGlossaryDefinition=t=>t==='introgresión'?'genes tras hibridación':'cruce';"
              "const escapeHtmlAttr=x=>x;const buildGlossRegex=t=>new RegExp('('+t+')','g');"
              "function g(texto){" + f + "\n}"
              "console.log(g('La introgresión y la hibridación <b title=\"hibridación\">z</b>').replace(/<[^>]*>/g,''))")
        salida = subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout.strip()
        self.assertEqual(salida, "La introgresión y la hibridación z")


if __name__ == "__main__":
    unittest.main()
