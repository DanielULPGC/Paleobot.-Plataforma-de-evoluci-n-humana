"""El atlas y el recorrido dan el mismo intervalo a cada entrada (26-12-2026), y taxones.json es copia fiel del recorrido."""
import json
import subprocess
import unittest
from pathlib import Path

from tests.test_coherencia_y_trato import ALIAS, SIN_FICHA_EN_ATLAS, a_ma, cifras_atlas

ROOT = Path(__file__).resolve().parents[1]


class IntervalosComunes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = "global.window={};require('./atlas/recorrido/datos.js');console.log(JSON.stringify(window.AtlasPaleo))"
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_mismo_intervalo_en_atlas_y_recorrido(self):
        atl = cifras_atlas()
        for t in self.d["taxones"]:
            if t["id"] in SIN_FICHA_EN_ATLAS or t["id"] == "sapiens":
                continue
            v = a_ma(atl[ALIAS.get(t["id"], t["id"])])
            for dato, ref in ((v[0], t["desde"]), (v[-1], t["hasta"])):
                self.assertLessEqual(abs(dato - ref), 0.0501 * ref, f"{t['id']}: {v} frente a {t['desde']}-{t['hasta']}")

    def test_taxones_json_es_copia_del_recorrido(self):
        copia = {x["id"]: x for x in json.loads((ROOT / "atlas/data/taxones.json").read_text(encoding="utf-8"))["taxones"]}
        for t in self.d["taxones"]:
            x = copia[t["id"]]
            self.assertEqual((x["rangoMa"]["desde"], x["rangoMa"]["hasta"], x["notasIncertidumbre"], x["fuentes"]),
                             (t["desde"], t["hasta"], t["nota"], t["fuentes"]), t["id"])

    def test_todas_las_fuentes_existen(self):
        for t in self.d["taxones"]:
            for f in t["fuentes"]:
                self.assertIn(f, self.d["fuentes"], t["id"])


if __name__ == "__main__":
    unittest.main()
