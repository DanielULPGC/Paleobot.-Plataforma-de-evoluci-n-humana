"""Contador de visitas (decisión de la titular, 11-12-2026): píxel de GoatCounter solo en la publicación, sin cookies,
con la ruta sin el prefijo del repositorio y sin contar si el navegador pide no ser rastreado."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node")

PRUEBA = r"""
const vm = require('vm'); const fs = require('fs');
const codigo = fs.readFileSync(process.argv[1], 'utf8');
function ejecuta(host, ruta, nav) {
  const pedidas = [];
  function Image() { const o = {}; Object.defineProperty(o, 'src', { set(v) { pedidas.push(v); } }); return o; }
  const ctx = { location: { hostname: host, pathname: ruta }, navigator: nav || {}, window: {}, document: { title: 'Cronología' }, Image };
  vm.runInNewContext(codigo, ctx);
  return pedidas;
}
const R = '/Paleobot.-Plataforma-de-evoluci-n-humana/atlas/recorrido/cronologia.html';
console.log(JSON.stringify({
  publicado: ejecuta('danielulpgc.github.io', R),
  local: ejecuta('localhost', R),
  dnt: ejecuta('danielulpgc.github.io', R, { doNotTrack: '1' }),
  gpc: ejecuta('danielulpgc.github.io', R, { globalPrivacyControl: true }),
}));
"""


@unittest.skipUnless(NODE, "sin Node")
class Contador(unittest.TestCase):
    def setUp(self):
        r = subprocess.run([NODE, "-e", PRUEBA, str(ROOT / "assets/contador.js")], capture_output=True, text=True, timeout=30)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.res = json.loads(r.stdout)

    def test_cuenta_en_la_publicacion(self):
        self.assertEqual(self.res["publicado"], [
            "https://paleobot-ulpgc.goatcounter.com/count?p=%2Fatlas%2Frecorrido%2Fcronologia.html&t=Cronolog%C3%ADa"])

    def test_no_cuenta_en_local_ni_con_no_rastrear(self):
        self.assertEqual(self.res["local"], [])
        self.assertEqual(self.res["dnt"], [])
        self.assertEqual(self.res["gpc"], [])


if __name__ == "__main__":
    unittest.main()
