"""Edades mínimas (16-12-2026): Omo I no baja de su edad mínima y Harbin no lleva la flecha de edad mínima.

Verificación independiente de la PR n.º 77 y de su corrección: una barra cuyo dato es una edad mínima no puede
quedar por debajo de esa edad, y la flecha «podría ser más antigua» solo va donde el extremo antiguo es la mínima.
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATOS = (ROOT / "atlas/recorrido/datos.js").read_text(encoding="utf-8")
CRONO = (ROOT / "atlas/recorrido/cronologia.html").read_text(encoding="utf-8")
ESTRATO = (ROOT / "atlas/recorrido/estrato/estrato.js").read_text(encoding="utf-8")
DEA = (ROOT / "dea/dea.js").read_text(encoding="utf-8")


class EdadesMinimas(unittest.TestCase):
    def test_omo_i_no_baja_de_233_ka(self):
        m = re.search(r"id:'omo_i'[^\n]*?desde:([\d.]+), hasta:([\d.]+)", DATOS)
        self.assertIsNotNone(m)
        self.assertGreaterEqual(float(m.group(2)), 0.233)

    def test_harbin_sin_flecha_en_linea_del_tiempo_y_portada(self):
        for texto in (CRONO, ESTRATO):
            self.assertIn("MINIMA_FUERA_DE_DESDE = { longi: true }", texto)

    def test_dea_entrada_puntual_dentro_de_otra_coincide(self):
        self.assertIn("Hace al menos unos ", DEA)
        self.assertIn("a.desde === a.hasta && b.desde > a.desde && b.hasta < a.desde", DEA)

    def test_luzonensis_edad_minima_de_134_ka(self):
        self.assertRegex(DATOS, r"id:'luzonensis'[^\n]*?desde:0\.134, hasta:0\.134")

    def test_las_entradas_puntuales_son_edades_minimas(self):
        # El recorrido escribe «≥» en toda entrada puntual: si se añade otra que no sea edad mínima, hay que revisarlo.
        puntos = [m[0] for m in re.findall(r"id:'([^']+)'[^\n]*?desde:([\d.]+), hasta:([\d.]+)", DATOS) if m[1] == m[2]]
        self.assertEqual(sorted(puntos), ["luzonensis", "omo_i"])

    def test_dea_no_afirma_ni_niega_coincidencias_con_una_edad_minima(self):
        self.assertIn("Pudieron coincidir: la edad mínima de ", DEA)
        self.assertIn("No consta que coincidieran", DEA)
        self.assertLess(DEA.index("soloMinima(a) || soloMinima(b)"), DEA.index("No coincidieron en el tiempo"))


if __name__ == "__main__":
    unittest.main()
