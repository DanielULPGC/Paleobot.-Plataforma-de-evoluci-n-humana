"""Repaso ampliado, regreso a la sesión y acceso a los casos (31-12-2026)."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
DEA = leer("dea/dea.js")


class Repaso(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node no disponible")
    def test_banco(self):
        cuerpo = DEA.split("  var BANCO = ", 1)[1].split("\n  };\n", 1)[0] + "\n}"
        b = json.loads(subprocess.run(["node", "-e", f"console.log(JSON.stringify({cuerpo}))"], capture_output=True, text=True, check=True).stdout)
        self.assertEqual(sorted(b), ["2", "4", "5", "6"])
        todas = [q for qs in b.values() for q in qs]
        larga = 0
        for q in todas:
            objetivo, enunciado, bien, malas = q[:4]
            self.assertIn(objetivo, ("situar", "saber", "interpretar"))
            self.assertEqual(len(malas), 2, enunciado)
            self.assertEqual(len({bien, *(m[0] for m in malas)}), 3, enunciado)
            self.assertTrue(all(m[1] for m in malas), enunciado)
            larga += len(bien) > max(len(m[0]) for m in malas)
        # La longitud no delata la respuesta correcta.
        self.assertLessEqual(larga, len(todas) // 3)
        ids = set(re.findall(r'<details id="([^"]+)"', leer("atlas/recorrido/preguntas.html")))
        for q in todas:
            if len(q) > 4:
                self.assertIn(q[4].split("#")[1], ids)

    def test_interpretacion_con_claves_distintas(self):
        for v in ("v5", "v6", "v7", "v8"):
            self.assertIn(f"{v} === 1", DEA)
            self.assertIn(f"{v} === 2", DEA)
        self.assertIn("[2, 4, 5, 6].forEach(function (n) { elegidos.push", DEA)


class Regreso(unittest.TestCase):
    def test_enlaces_y_casos(self):
        integra = leer("atlas/recorrido/integracion.js")
        self.assertIn("../../dea/index.html#inicio/'+curso", integra)
        self.assertIn("/^[1-6]$/", integra)
        for f in ("dea/dea.js", "atlas/recorrido/ficha.html", "atlas/recorrido/index.html", "atlas/recorrido/integracion.js"):
            for caso in ("caso-naledi.html", "caso-sapiens.html"):
                self.assertIn(caso, leer(f), (f, caso))


if __name__ == "__main__":
    unittest.main()
