"""Aviso de vigencia de las fechas (27-12-2026): una sola fecha de revisión y refuerzo a los doce meses."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class AvisoVigencia(unittest.TestCase):
    def test_visible_en_cronologia_y_fichas(self):
        for p in ("atlas/recorrido/cronologia.html", "atlas/recorrido/ficha.html"):
            self.assertIn("PBCronologia.vigencia()", leer(p), p)
        self.assertEqual(leer("ligera/index.html").count("Una datación posterior puede cambiarlo."),
                         leer("ligera/index.html").count("Registro revisado uno a uno"))

    @unittest.skipUnless(shutil.which("node"), "sin node")
    def test_se_refuerza_al_ano(self):
        guion = """
const R=Date;let hoy;global.window={};
global.Date=class extends R{constructor(...a){a.length?super(...a):super(hoy)}};
eval(require('fs').readFileSync('assets/cronologia-tipada.js','utf8'));
const f=window.PBCronologia.datos.fecha.split('-').map(Number),s=[];
for(const d of [-1,0]){hoy=new R(f[2]+1,f[1]-1,f[0]+d,12).getTime();s.push([window.PBCronologia.vigencia(),window.PBCronologia.html('naledi',2)].map(x=>x.includes('han pasado 12 meses')))}
console.log(JSON.stringify(s))"""
        r = subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True)
        self.assertEqual(json.loads(r.stdout), [[False, False], [True, True]])


if __name__ == "__main__":
    unittest.main()
