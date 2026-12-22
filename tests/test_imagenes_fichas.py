"""Imagen, crédito y ampliación en las fichas del recorrido y del curso DEA (decisión de la titular, 22-12-2026)."""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
leer = lambda p: (ROOT / p).read_text(encoding="utf-8")


class ImagenesFichas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        guion = ("global.window={};require('./dea/imagenes.js');require('./atlas/recorrido/datos.js');"
                 "console.log(JSON.stringify({im:window.DEA_IMAGENES,ids:window.AtlasPaleo.taxones.map(t=>t.id)}))")
        cls.d = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

    def test_cada_imagen_existe_y_lleva_credito_y_licencia(self):
        for i, im in self.d["im"].items():
            self.assertIn(i, self.d["ids"])
            # La ficha del recorrido cambia «../» por «../../»: la ruta debe empezar así y existir en el sitio.
            self.assertTrue(im["src"].startswith("../img/taxones/"), i)
            self.assertTrue((ROOT / im["src"][3:]).is_file(), i)
            for campo in ("alt", "objeto", "credito", "licencia", "licenciaUrl", "fuente"):
                self.assertTrue(im.get(campo), f"{i}: {campo}")

    def test_entradas_sin_imagen_declaradas(self):
        self.assertEqual({i for i in self.d["ids"] if i not in self.d["im"]},
                         {"anoiapithecus", "chororapithecus", "gautengensis"})
        self.assertIn("Sin imagen: todavía no tenemos", leer("atlas/recorrido/ficha.html"))

    def test_ficha_y_dea_cargan_el_visor(self):
        ficha, dea = leer("atlas/recorrido/ficha.html"), leer("dea/index.html")
        for ruta in ("../../dea/imagenes.js", "../../assets/visor-imagen.js", "../../assets/visor-imagen.css"):
            self.assertIn(ruta, ficha)
        self.assertLess(dea.index("../assets/visor-imagen.js"), dea.index('src="dea.js"'))
        self.assertNotRegex(leer("assets/visor-imagen.js"), r"innerHTML|fetch\(|eval")

    def test_erectus_se_presenta_como_vaciado(self):
        for ruta in ("dea/imagenes.js", "ligera/index.html", "img/taxones/CREDITOS.md",
                     "atlas/assets/js/95-sistema/imagenes-locales-datos.js"):
            t = leer(ruta)
            self.assertIn("Avgjutning skalltak", t, ruta)
            self.assertIsNone(re.search(r"Hombre de Pekín» y Homo erectus en Commons", t), ruta)

    def test_pekinensis_muestra_el_hombre_de_pekin(self):
        self.assertTrue(self.d["im"]["erectus_pekinensis"]["src"].endswith("/erectus.jpg"))

    def test_dibujos_y_cautelas(self):
        for i in ("bahrelghazali", "kadabba"):
            self.assertTrue(self.d["im"][i]["objeto"].startswith("Dibujo de"), i)
            self.assertTrue(self.d["im"][i]["alt"].startswith("Dibujo de"), i)
        self.assertIn("no es el fósil original", self.d["im"]["orrorin"]["objeto"])
        self.assertIn("es el fósil original", self.d["im"]["denisovanos"]["objeto"])
        self.assertIn("holotipo", self.d["im"]["heidelbergensis"]["objeto"])
        for i, aviso in {"sapiens": "más reciente que las primeras evidencias", "africanus": "no es el fósil original",
                         "luzonensis": "no aclara si son los fósiles originales", "erectus_erectus": "como una reconstrucción"}.items():
            self.assertIn(aviso, self.d["im"][i]["objeto"], i)

    def test_copias_registradas_y_subespecie_fuera_del_atlas(self):
        m = json.loads(leer("img/taxones/MANIFIESTO.json"))
        self.assertEqual(set(m["images_subspecies"]), {"erectus_erectus"})
        self.assertNotIn("erectus_erectus", m["images"])  # el atlas solo admite las 50 claves del catálogo
        anchos = [x["width"] for x in {**m["images"], **m["images_subspecies"]}.values()]
        self.assertLessEqual(max(anchos), 960)
        self.assertGreaterEqual(sum(a == 960 for a in anchos), 38)

    def test_la_ficha_monta_ruta_pie_y_credito(self):
        f = leer("atlas/recorrido/ficha.html")
        self.assertIn(r"im.src.replace(/^\.\.\//, '../../')", f)
        for trozo in ("im.objeto + '.'", "im.credito + ' · '", "im.licenciaUrl", "im.fuente", "pie.append(cred)",
                      "fig.append(vista, pie)", "hueco.replaceWith(fig)", "PBVisor.boton(img"):
            self.assertIn(trozo, f)
        self.assertIn("window.PBVisor.boton(img", leer("dea/dea.js"))

    def test_escape_en_el_visor_no_saca_de_la_proyeccion(self):
        self.assertIn(".panel-secciones.abierto, dialog[open]", leer("dea/dea.js"))

    def test_el_visor_abre_muestra_credito_y_devuelve_el_foco(self):
        # DOM mínimo simulado en Node: no sustituye a la prueba en navegador, pero falla si el visor deja de funcionar.
        guion = """
global.window={};global.HTMLDialogElement=function(){};let foco=null;
class N{constructor(t){this.t=t;this.h=[];this.o={};this.a={};this.isConnected=true;this._x=''}
 setAttribute(k,v){this.a[k]=v}getAttribute(k){return this.a[k]}appendChild(n){this.h.push(n);return n}
 addEventListener(e,f){(this.o[e]=this.o[e]||[]).push(f)}emitir(e,d){(this.o[e]||[]).forEach(f=>f(d||{}))}
 set textContent(v){this._x=v;this.h=[]}get textContent(){return this._x+this.h.map(n=>n.textContent).join('')}
 showModal(){this.open=true}close(){this.open=false;this.emitir('close')}focus(){foco=this}}
const body=new N('body');
global.document={body,createElement:t=>new N(t),createTextNode:v=>{const n=new N('#');n.textContent=v;return n}};
require('./assets/visor-imagen.js');
const img=new N('img');img.src='x.jpg';img.alt='Un cráneo';
const b=window.PBVisor.boton(img,{pie:'Pie. Autor. ',licencia:'CC0 1.0',licenciaUrl:'l',fuente:'f'});
b.emitir('click');const d=body.h[0];const r={abre:d.open===true,texto:d.textContent,nombre:b.a['aria-label']};
d.h[0].emitir('click');r.cierra=d.open===false;r.foco=foco===b;console.log(JSON.stringify(r));"""
        r = json.loads(subprocess.run(["node", "-e", guion], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
        self.assertTrue(r["abre"] and r["cierra"] and r["foco"], r)
        self.assertIn("Pie. Autor. CC0 1.0", r["texto"])
        self.assertIn("Un cráneo", r["nombre"])


if __name__ == "__main__":
    unittest.main()
