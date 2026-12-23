"""Portada «Estrato»: auditoría didáctica aprobada por la titular (16-12-2026).

Comprueba sin navegador que la corona 3D lee la cronología revisada común, que la leyenda distingue la
incertidumbre cronológica de la taxonómica, que la escena se puede recorrer con teclado y que la vitrina
no recorta las piezas.
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "atlas/recorrido/portada-estrato.html").read_text(encoding="utf-8")
JS = (ROOT / "atlas/recorrido/estrato/estrato.js").read_text(encoding="utf-8")
CSS = (ROOT / "atlas/recorrido/estrato/estrato.css").read_text(encoding="utf-8")


class PortadaEstrato(unittest.TestCase):
    def test_vitrina_en_orden_cronologico_y_con_region(self):
        # Segunda auditoría aprobada por la titular (20-12-2026): de la más antigua a la más reciente, por la
        # edad inicial que muestra cada pieza, y con su región.
        edades = re.findall(r'<span class="pieza-edad">([\d,]+)-[\d,]+ (Ma|ka) · [^<]+</span>', HTML)
        self.assertEqual(len(edades), len(re.findall(r'<li class="pieza">', HTML)))
        ma = [float(n.replace(",", ".")) / (1000 if u == "ka" else 1) for n, u in edades]
        self.assertEqual(ma, sorted(ma, reverse=True))

    def test_recuento_de_la_consulta_ligera_coincide_con_los_datos(self):
        # Cuenta las entradas en datos.js y las fichas en la consulta ligera, y exige que la portada diga eso.
        datos = (ROOT / "atlas/recorrido/datos.js").read_text(encoding="utf-8")
        entradas = len(re.findall(r"\{ id:'[^']+', n:'", datos))
        ligera = (ROOT / "ligera/index.html").read_text(encoding="utf-8")
        fichas = int(re.search(r'id="search-status"[^>]*>(\d+) fichas', ligera).group(1))
        self.assertIn(f"<dd>{entradas} en el catálogo</dd>", HTML)
        self.assertIn(f"sin animaciones, {fichas} de {entradas} entradas.", HTML)

    def test_menu_de_tres_entradas(self):
        # Decisión de la titular (23-12-2026): curso, recorrido y atlas, en el mismo orden en el menú y en las tarjetas.
        orden = ["../../dea/", "index.html", "../index.html"]
        self.assertEqual(re.findall(r'class="dock-item" href="([^"]+)"', HTML), orden)
        self.assertEqual(re.findall(r'<h3><a href="([^"]+)"', HTML), orden)
        self.assertIn('class="boton boton-principal" href="../../dea/"', HTML)
        self.assertEqual(HTML.count('href="../../ligera/">versión en texto</a>') + HTML.count('href="../../ligera/">Versión en texto</a>'), 2)

    def test_indicacion_de_la_corona_solo_si_hay_escena_y_tambien_tactil(self):
        self.assertRegex(HTML, r'<p class="columna-ayuda" id="columna-ayuda" hidden>[^<]*toque[^<]*</p>')
        self.assertRegex(JS, r"renderer\.setPixelRatio[^\n]*\n[^\n]*getElementById\('columna-ayuda'\);\n[^\n]*hidden = false")
        cuerpo = JS[JS.index("function sinEscena()"):JS.index("if (!D || !window.THREE")]
        self.assertIn("getElementById('columna-ayuda')", cuerpo)
        self.assertIn("ayuda.hidden = true", cuerpo)
        self.assertIn("touch-action: pan-y", CSS)
        self.assertIn("sobre === tocada", JS)

    def test_orientacion_del_recorrido_tras_su_titulo(self):
        self.assertRegex(HTML, r'<h3><a href="index\.html">Recorrido guiado</a></h3>\s*<span class="tarjeta-guia">Recomendado para una primera visita</span>')
        # Toda etiqueta de tarjeta va justo detrás de un título.
        self.assertEqual(len(re.findall(r'</h3>\s*<span class="tarjeta-guia">', HTML)), HTML.count('class="tarjeta-guia"'))

    def test_carga_la_cronologia_tipada_antes_de_la_corona(self):
        i = HTML.index('src="../../assets/cronologia-tipada.js"')
        self.assertLess(HTML.index('src="datos.js"'), i)
        self.assertLess(i, HTML.index('src="estrato/estrato.js"'))
        self.assertIn("PBCronologia", JS)
        for clase in ("minimum_age", "alternative_intervals"):
            self.assertIn(clase, JS)

    def test_leyenda_separa_las_dos_incertidumbres(self):
        self.assertIn("incertidumbre cronológica", JS)
        self.assertIn("incertidumbre taxonómica", JS)

    def test_teclado_y_movimiento(self):
        self.assertRegex(HTML, r'id="columna"[^>]*tabindex="0"')
        self.assertIn('id="corona-anuncio" aria-live="polite"', HTML)
        for clave in ("ArrowRight", "ArrowLeft", "Enter", "Escape", "pointercancel"):
            self.assertIn(clave, JS)
        self.assertIn("addEventListener('change'", JS)
        self.assertRegex(JS, r"addEventListener\('pointerdown', function \(e\) \{\s*if \(teclado\) \{ teclado = false;")
        self.assertIn("function sinEscena()", JS)

    def test_punta_solo_donde_desde_es_la_edad_minima(self):
        self.assertIn("MINIMA_FUERA_DE_DESDE = { longi: true }", JS)

    def test_textos_y_vitrina(self):
        self.assertNotIn("especie a especie", HTML)
        self.assertNotIn(">Taxones<", HTML)
        self.assertIn("5 bloques", HTML)
        self.assertIn("¿Por qué la escala es logarítmica?", HTML)
        self.assertEqual(HTML.count('class="pieza-lee"'), HTML.count('class="pieza"'))
        self.assertRegex(CSS, r"\.pieza img \{[^}]*object-fit: contain")


if __name__ == "__main__":
    unittest.main()
