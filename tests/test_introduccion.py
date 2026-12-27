"""Introducción animada (27-12-2026): guion único, fechas iguales a las del recorrido, imágenes con crédito y controles."""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "atlas/recorrido/introduccion.html").read_text(encoding="utf-8")


class Introduccion(unittest.TestCase):
    def test_las_barras_usan_las_fechas_del_recorrido(self):
        guion = "global.window={};require('./atlas/recorrido/datos.js');console.log(JSON.stringify(window.AtlasPaleo.taxones))"
        tax = {x["id"]: x for x in json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)}
        barras = re.findall(r'class="barra-sp( coincide)?" data-sp="(\w+)" data-desde="([\d.]+)" data-hasta="([\d.]+)"', HTML)
        self.assertEqual(len(barras), 15)
        for coincide, sp, a, b in barras:
            self.assertEqual((float(a), float(b)), (tax[sp]["desde"], tax[sp]["hasta"]), sp)
            if coincide:
                self.assertTrue(float(a) >= 1.9 >= float(b), sp)

    def test_transcripcion_igual_al_guion(self):
        guion = json.loads(re.search(r"var GUION = (\[.*?\n\]);", HTML, re.S)[1])
        self.assertEqual(len(guion), 8)
        self.assertEqual(len(re.findall(r'<div class="escena" data-escena="\d">', HTML)), 8)
        texto = re.sub(r"</?i>", "", HTML[HTML.index("Leer el texto del vídeo"):])
        for escena in guion:
            self.assertIn(" ".join(escena["f"]), texto)

    def test_imagenes_locales_con_credito(self):
        usadas = set(re.findall(r"img/intro/([\w-]+\.webp)", HTML))
        self.assertEqual(usadas, {p.name for p in (ROOT / "img/intro").glob("*.webp")})
        creditos = (ROOT / "img/intro/CREDITOS.md").read_text(encoding="utf-8")
        for u in usadas:
            self.assertIn(u, creditos)

    def test_narracion_en_archivo_propio(self):
        self.assertIn('src="audio/introduccion.mp3"', HTML)
        self.assertGreater((ROOT / "atlas/recorrido/audio/introduccion.mp3").stat().st_size, 500_000)
        self.assertNotIn("speechSynthesis", HTML)
        guion = json.loads(re.search(r"var GUION = (\[.*?\n\]);", HTML, re.S)[1])
        fin = json.loads(re.search(r"var FIN = (\[.*?\]);", HTML)[1])
        self.assertEqual(len(fin), sum(len(e["f"]) for e in guion))
        self.assertEqual(fin, sorted(fin))

    def test_huellas_del_mundo_se_encuentra(self):
        for pagina, enlace in (("portada-estrato.html", "huellas.html"), ("index.html", "huellas.html"), ("../index.html", "recorrido/huellas.html")):
            self.assertIn(f'href="{enlace}"', (ROOT / "atlas/recorrido" / pagina).read_text(encoding="utf-8"), pagina)

    def test_controles_accesibles(self):
        for x in ('id="btnVoz"', 'id="btnCC"', 'role="slider"', "aria-valuetext", "prefers-reduced-motion", 'href="#cine"'):
            self.assertIn(x, HTML)


if __name__ == "__main__":
    unittest.main()
