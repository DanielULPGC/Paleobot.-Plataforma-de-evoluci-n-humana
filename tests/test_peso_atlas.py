"""Peso de la portada del atlas (26-12-2026): fotografías a la medida y nada de descargar portadas ocultas."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS = (ROOT / "atlas/index.html").read_text(encoding="utf-8")
FOTOS = [t for t in re.findall(r"<img\b[^>]*>", ATLAS) if "assets/media/landing/" in t or "assets/media/portada/" in t]


class PesoAtlas(unittest.TestCase):
    def test_copias_existen_y_son_ligeras(self):
        rutas = set(re.findall(r"assets/media/(?:landing|portada)/[\w-]+\.webp", ATLAS))
        self.assertEqual(len(rutas), 18)
        for r in rutas:
            self.assertLess((ROOT / "atlas" / r).stat().st_size, 130_000, r)

    def test_solo_la_imagen_inicial_se_carga_sin_esperar(self):
        self.assertEqual(sum('loading="eager"' in t for t in FOTOS), 1)

    def test_nadie_pide_el_original_de_1600(self):
        self.assertNotIn("landing/hero.jpg", ATLAS)
        for js in (ROOT / "atlas/assets/js").rglob("*.js"):
            self.assertNotIn("landing/hero.jpg", js.read_text(encoding="utf-8"), js.name)

    def test_los_originales_siguen(self):
        for n in ("hero", "chronology", "territory", "climate", "methods", "classroom"):
            self.assertTrue((ROOT / f"atlas/assets/media/landing/{n}.jpg").is_file(), n)


if __name__ == "__main__":
    unittest.main()
