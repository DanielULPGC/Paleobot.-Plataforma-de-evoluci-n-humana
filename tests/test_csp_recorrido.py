"""Seguridad y controles del recorrido (T-2, T-3 y T-4) · 31-12-2026."""
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class CspRecorrido(unittest.TestCase):
    def test_politica_al_dia_en_todas_las_paginas(self):
        r = subprocess.run([sys.executable, str(ROOT / "scripts/poner_csp_recorrido.py"), "--check"], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        for f in (ROOT / "atlas/recorrido").glob("*.html"):
            if 'src="integracion.js"' in f.read_text(encoding="utf-8"):
                self.assertIn('http-equiv="Content-Security-Policy"', f.read_text(encoding="utf-8"), f.name)

    def test_botones_de_opcion_grandes(self):
        self.assertIn('input[type="checkbox"]) { width: 1.5rem; height: 1.5rem;', (ROOT / "atlas/recorrido/integracion.css").read_text(encoding="utf-8"))

    def test_las_copias_antiguas_lo_advierten(self):
        for d in ("experimental", "baselines"):
            self.assertIn("Copia antigua", (ROOT / d / "README.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
