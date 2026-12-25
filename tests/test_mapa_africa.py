"""Mapa regional de la vista «África» con contorno real (25-12-2026)."""
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "atlas/assets/js/00-core/002-script.js").read_text(encoding="utf-8")
REGIONES = JS[JS.index("const AFRICA_REGIONS"):JS.index("\n];", JS.index("const AFRICA_REGIONS"))]
IDS = re.findall(r"^    id: '(\w+)'", REGIONES, re.M)


def dentro(x, y, trazo):
    n = False
    for sub in re.findall(r"M([^MZ]+)Z", trazo):
        p = [tuple(map(float, q.split())) for q in sub.split("L")]
        c = False
        for (x1, y1), (x2, y2) in zip(p, p[1:] + p[:1]):
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
                c = not c
        n = n or c
    return n


class MapaAfrica(unittest.TestCase):
    def test_contorno_generado_y_sincronizado(self):
        r = subprocess.run([sys.executable, str(ROOT / "scripts/generar_contorno_africa.py"), "--check"], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_misma_escala_en_los_dos_ejes_y_ecuador_en_su_sitio(self):
        self.assertIn("return { x: (lng + 20) * 10, y: (38 - lat) * 10 };", JS)
        self.assertIn('class="africa-ecuador" d="M0 380H880"', JS)

    def test_cada_region_tiene_rotulo_y_cae_en_tierra(self):
        contorno = re.search(r'"africa":"([^"]+)"', (ROOT / "atlas/assets/js/95-sistema/africa-contorno.js").read_text(encoding="utf-8")).group(1)
        rotulos = JS[JS.index("const AFRICA_ROTULOS"):JS.index("};", JS.index("const AFRICA_ROTULOS"))]
        centros = re.findall(r"center: \[(-?[\d.]+), (-?[\d.]+)\]", REGIONES)
        self.assertEqual(len(IDS), 8)
        self.assertEqual(len(centros), 8)
        for rid, (lat, lng) in zip(IDS, centros):
            self.assertIn(f"  {rid}: {{ n: '", rotulos)
            self.assertTrue(dentro(float(lng) + 20, 38 - float(lat), contorno), rid)
        self.assertTrue(dentro(45 + 20, 38 - 9.5, contorno), "Somalilandia")

    def test_intervalos_con_coma_decimal_y_sin_la_cifra_retirada(self):
        self.assertNotRegex(REGIONES, r"range: '[^']*\d\.\d")
        self.assertIn("range: '≈22,5-6 Ma'", REGIONES)

    def test_con_el_dedo_los_controles_actuan_al_soltar(self):
        # Si actúan en pointerdown, desplazarse apoyando el dedo sobre una especie abría su ficha (25-12-2026).
        self.assertEqual(JS.count("  if (esInicioDeToque(e)) return;"), 8)
        for ruta in ("20-navigation/037-paleobot-v55-nav.js", "20-navigation/028-paleobot-v55-functional-router.js"):
            self.assertRegex((ROOT / "atlas/assets/js" / ruta).read_text(encoding="utf-8"), r"pointerType [!=]== 'touch'", ruta)


if __name__ == "__main__":
    unittest.main()
