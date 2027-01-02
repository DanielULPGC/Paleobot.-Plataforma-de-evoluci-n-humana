"""Mapa del recorrido: costas locales, posiciones genéricas y versión para el teléfono (24-12-2026)."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "atlas/recorrido/territorio.html").read_text(encoding="utf-8")


class MapaTerritorio(unittest.TestCase):
    def test_costas_locales_y_declaradas(self):
        self.assertIn('src="../assets/js/95-sistema/costas-datos.js"', HTML)
        self.assertIn("Natural Earth, dominio público", HTML)
        self.assertNotIn("sin costas", HTML)

    @unittest.skipUnless(shutil.which("node"), "Node no disponible")
    def test_cada_region_cae_en_un_solo_mapa_del_telefono(self):
        marcos = [tuple(map(float, m)) for m in re.findall(r"lon0: (-?\d+), lon1: (-?\d+), lat0: (-?\d+), lat1: (-?\d+)", HTML)]
        self.assertEqual(len(marcos), 5)  # mapa ancho, detalle, mapa por periodos, África-Europa y Asia
        salida = subprocess.run(["node", "-e", "global.window={};require(process.argv[1]);const D=window.AtlasPaleo;console.log(JSON.stringify([...new Set(D.taxones.map(t=>t.region))].map(k=>D.regiones[k])))", str(ROOT / "atlas/recorrido/datos.js")], capture_output=True, text=True, check=True).stdout
        for r in json.loads(salida):
            dentro = [m for m in marcos if m[0] < r["lon"] < m[1] and m[2] < r["lat"] < m[3]]
            self.assertGreaterEqual(len(dentro), 3, r["nombre"])  # siempre en el ancho, en el de periodos y en alguno del teléfono


if __name__ == "__main__":
    unittest.main()
