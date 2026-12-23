"""Figuras didácticas y glosario contextual del recorrido (16-12-2026).

Comprueba, sin navegador, que cada figura cita fuentes que existen en datos.js,
declara qué muestra y qué no muestra, y se dibuja como imagen con nombre; y que
cada término del glosario contextual existe en el glosario del Atlas, de modo
que la capa no introduce definiciones propias.
"""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REC = ROOT / "atlas/recorrido"

SONDA = r"""
global.window = {location: {pathname: '/atlas/recorrido/' + process.argv[2]}};
global.document = {readyState: 'complete', querySelector: () => null, querySelectorAll: () => [],
  getElementById: () => null, addEventListener: () => {}, dispatchEvent: () => {}};
global.CustomEvent = function () {};
require(process.argv[3] + '/atlas/recorrido/datos.js');
require(process.argv[3] + '/dea/glosario.js');
require(process.argv[3] + '/atlas/recorrido/figuras.js');
const defs = window.PBFiguras.definiciones;
const out = {fuentes: Object.keys(window.AtlasPaleo.fuentes), glosario: window.DEA_GLOSARIO.map(e => e[0]), figuras: {}};
for (const [pag, lista] of Object.entries(defs)) {
  out.figuras[pag] = lista.map(d => ({id: d.id, ancla: d.ancla, fuentes: d.fuentes, nota: d.nota || '',
    muestra: d.muestra, noMuestra: d.noMuestra, lectura: d.lectura, svg: d.svg(d.id + '-svg'), movil: window.PBFiguras.dibujoMovil(d, d.id + '-svg'),
    dinamica: /AtlasPaleo/.test(d.svg.toString())}));
}
// Recuento independiente del corte de 3,5 Ma (mismo criterio inclusivo que la guía).
out.corte35 = window.AtlasPaleo.taxones.filter(t => t.desde >= 3.5 && t.hasta <= 3.5).length;
console.log(JSON.stringify(out));
"""


@unittest.skipUnless(shutil.which("node"), "Node no disponible")
class FigurasRecorrido(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        res = subprocess.run(["node", "-e", SONDA, "-", "metodos.html", str(ROOT)],
                             capture_output=True, text=True, check=True)
        cls.d = json.loads(res.stdout)

    def test_cada_figura_tiene_pie_completo_y_fuente(self):
        fuentes = set(self.d["fuentes"])
        for pag, lista in self.d["figuras"].items():
            self.assertTrue((REC / pag).is_file(), pag)
            html = (REC / pag).read_text(encoding="utf-8")
            self.assertIn('src="figuras.js"', html, pag)
            self.assertIn('href="figuras.css"', html, pag)
            for f in lista:
                for campo in ("lectura", "muestra", "noMuestra"):
                    self.assertTrue(f[campo].strip(), f"{f['id']}: falta {campo}")
                self.assertTrue(f["fuentes"] or f["nota"], f"{f['id']}: sin fuente ni nota")
                for k in f["fuentes"]:
                    self.assertIn(k, fuentes, f"{f['id']}: fuente {k} no está en datos.js")

    def test_cada_esquema_es_una_imagen_con_nombre(self):
        for lista in self.d["figuras"].values():
            for f in lista:
                svg = f["svg"]
                self.assertIn('role="img"', svg, f["id"])
                self.assertRegex(svg, r"<title id=\"[^\"]+\">[^<]{10,}</title>", f["id"])
                self.assertRegex(svg, r"<desc id=\"[^\"]+\">[^<]{20,}</desc>", f["id"])
                self.assertNotRegex(svg.replace('xmlns="http://www.w3.org/2000/svg"', ""), r"https?://", f"{f['id']}: el esquema no debe cargar nada externo")

    def test_cifras_hipoteticas_declaradas(self):
        for lista in self.d["figuras"].values():
            for f in lista:
                # Cifras en el dibujo: o son hipotéticas y se declaran, o la figura lee datos.js y lo dice.
                if re.search(r"\d,\d+ Ma", f["svg"]):
                    texto = (f["nota"] + f["svg"]).lower()
                    if f["dinamica"]:
                        self.assertRegex(f["nota"].lower(), r"calculad[oa]s? a partir de datos\.js", f["id"])
                    else:
                        self.assertIn("hipot", texto, f["id"])

    def test_corte_dibujado_coincide_con_datos(self):
        figs = {f["id"]: f for lista in self.d["figuras"].values() for f in lista}
        svg = figs["fig-corte"]["svg"]
        n = self.d["corte35"]
        self.assertGreater(n, 0)
        self.assertIn(f"3,5 Ma: {n} entradas", svg)
        self.assertEqual(svg.count("f-cruza"), n)

    def test_version_para_el_telefono(self):
        # 24-12-2026: cada esquema tiene un dibujo de 320 unidades, bien formado y con las mismas cifras.
        import xml.dom.minidom
        for lista in self.d["figuras"].values():
            for f in lista:
                self.assertIn('viewBox="0 0 320 ', f["movil"], f["id"])
                for version in ("svg", "movil"):
                    xml.dom.minidom.parseString(f[version])
                cifras = lambda s: set(re.findall(r"\d+(?:,\d+)?(?= ?(?:%|Ma\b))", re.sub(r"<(title|desc)[\s\S]*?</\1>", "", s)))
                self.assertEqual(cifras(f["svg"]), cifras(f["movil"]), f["id"])
                corchete = lambda s: re.search(r"<desc[^>]*>([^<]+)", s).group(1)
                self.assertEqual(corchete(f["svg"]), corchete(f["movil"]), f["id"])

    def test_parentesco_a_escala_y_enlaces_entre_grupos(self):
        html = (REC / "parentesco.html").read_text(encoding="utf-8")
        self.assertNotIn("No es proporcional al tiempo", html)
        self.assertNotIn("hip(tail(", html, "los enlaces hipotéticos no deben salir de una especie concreta")
        self.assertIn("Relación hipotética entre grupos", html)
        for js in ("guia.js", "figuras.js"):
            self.assertNotIn("proporcional al tiempo", (REC / js).read_text(encoding="utf-8"), js)

    def test_glosario_contextual_solo_usa_entradas_del_atlas(self):
        js = (REC / "glosario-contextual.js").read_text(encoding="utf-8")
        claves = re.findall(r"\[/[^\n]+?/, '([^']+)'(?:, '[^']+')?\]", js)
        self.assertTrue(claves)
        glosario = set(self.d["glosario"])
        for c in claves:
            self.assertIn(c, glosario, f"«{c}» no está en dea/glosario.js")
        for pag in re.findall(r"'([a-z]+\.html)': \{", js):
            html = (REC / pag).read_text(encoding="utf-8")
            self.assertLess(html.index('src="../../dea/glosario.js"'), html.index('src="glosario-contextual.js"'), pag)


if __name__ == "__main__":
    unittest.main()
