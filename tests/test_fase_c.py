"""Fase C (25-12-2026): índice único del recorrido, estilo común y entrada directa al atlas."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REC = ROOT / "atlas/recorrido"
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")
INDICE, INTEG, ATLAS = leer("atlas/recorrido/index.html"), leer("atlas/recorrido/integracion.js"), leer("atlas/index.html")


class FaseC(unittest.TestCase):
    def test_indice_unico_con_cinco_bloques_en_el_orden_de_la_barra(self):
        paradas = re.findall(r'<li class="parada[^"]*" id="(\w+)" data-pagina="(\w+\.html)"', INDICE)
        self.assertEqual([f for _, f in paradas], ["cronologia.html", "territorio.html", "clima.html", "metodos.html", "aula.html"])
        self.assertEqual(re.findall(r"^    \{f:'(\w+\.html)'", INTEG, re.M), [f for _, f in paradas])

    def test_preguntas_y_tiempos_iguales_a_los_de_la_guia(self):
        guia = leer("atlas/recorrido/guia.js")
        for pregunta in re.findall(r'<p class="parada-pregunta">(¿[^<]+)</p>', INDICE):
            self.assertIn(pregunta, guia)
        for tiempo in re.findall(r'<p class="parada-tiempo">[^<]*?([\d-]+ minutos)', INDICE):
            self.assertIn(f"tiempo: '{tiempo}'", guia)

    def test_la_direccion_antigua_redirige_y_nadie_la_enlaza(self):
        self.assertIn("location.replace('index.html' + location.hash)", leer("atlas/recorrido/atlas.html"))
        for p in REC.glob("*.html"):
            if p.name in ("atlas.html", "portada-sylva.html"):
                continue
            self.assertNotIn('href="atlas.html', p.read_text(encoding="utf-8"), p.name)
        self.assertNotIn("atlas.html", INTEG)

    def test_el_indice_no_entra_en_bucle_y_no_promete_lo_retirado(self):
        # Hallazgos del Datador (25-12-2026): «Volver» del índice va siempre a la portada, sin history.back().
        self.assertIn("if(volver&&page==='index.html'){", INTEG)
        self.assertIn('href="portada-estrato.html" id="volver"', INDICE)
        self.assertNotIn("situación de aprendizaje", INDICE)

    def test_sin_notas_internas_de_desarrollo_a_la_vista(self):
        for p in REC.glob("*.html"):
            self.assertNotIn("Punto de extensión", p.read_text(encoding="utf-8"), p.name)

    def test_contenido_plegado_se_abre_al_imprimir_y_por_enlace(self):
        self.assertRegex(leer("atlas/recorrido/cronologia.html"), r'<details class="pb-plegable">\s*<summary>Abrir la tabla de las 52 entradas</summary>')
        self.assertIn("pb-plegable", leer("atlas/recorrido/figuras.js"))
        self.assertIn("'beforeprint'", INTEG)
        self.assertIn("abrirDestino", INTEG)

    def test_atlas_sin_portada_propia(self):
        for resto in ("pb-pathways-title", "pb-learning-outcomes", "pb-landing-steps", "pb-landing-hero-media"):
            self.assertNotIn(f'"{resto}', ATLAS)
        self.assertLess(ATLAS.index('id="pb-hub-blocks"'), ATLAS.index('id="pb-landing-index"'))
        self.assertIn('id="pb-skip-intro-bar">Abrir la cronología</a>', ATLAS)

    def test_imagen_inicial_con_alternativa_y_credito(self):
        fig = re.search(r'<figure class="pb-landing-figura">.*?</figure>', ATLAS, re.S).group(0)
        self.assertRegex(fig, r'alt="[^"]{40,}"')
        self.assertIn("Daderot, CC0", fig)
        for img in re.findall(r"assets/media/landing/[\w-]+\.jpg", fig):
            self.assertTrue((ROOT / "atlas" / img).is_file(), img)


if __name__ == "__main__":
    unittest.main()
