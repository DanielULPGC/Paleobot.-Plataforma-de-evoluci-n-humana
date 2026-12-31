#!/usr/bin/env python3
"""Genera assets/cronologia-tipada.js desde la cronología tipada de src/entrada_ligera/catalog.json.

10-12-2026 · Decisión de la titular: la cronología revisada (tipo de evidencia, dato, método y relación de la datación)
se muestra en todo el recurso «de la misma manera» que en la consulta ligera. Este generador reutiliza las funciones y
la capa de correcciones de src/entrada_ligera/build.py, de modo que el atlas, el recorrido, el DEA y la consulta ligera
dicen lo mismo. Uso: python3 scripts/generar_cronologia_tipada.py [--check]
"""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SALIDA = RAIZ / "assets" / "cronologia-tipada.js"


def cargar_build():
    spec = importlib.util.spec_from_file_location("build_ligera", RAIZ / "src" / "entrada_ligera" / "build.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def generar() -> str:
    b = cargar_build()
    catalogo = json.loads((RAIZ / "src" / "entrada_ligera" / "catalog.json").read_text(encoding="utf-8"))
    registros = b.cronologia_revisada(catalogo["chronology"]["records"])
    fuentes = b.FUENTES_CRONOLOGIA
    datos = {}
    for clave, r in sorted(registros.items()):
        datos[clave] = {
            "tipo": b.chronology_type(r),
            "incierta": r.get("kind") not in {"point_estimate", "minimum_age", "maximum_age", "closed_interval", "alternative_intervals"},
            "entidad": b.ENTIDAD.get(r.get("entity_type"), r.get("entity_type")) or "entidad no indicada",
            "dato": b.rae(r.get("display") or "Indeterminado"),
            "metodo": b.rae(r.get("method") or "No indicado"),
            "relacion": b.RELACION_DATACION.get(r.get("dating_relation"), r.get("dating_relation")) or "No indicada",
            "orientativo": b.texto_orientativo(clave, r, b.INTERVALOS_ORIENTATIVOS),
            "fuentes": [fuentes[s] for s in r.get("source_ids", [])],
            # 11-12-2026 · Para la línea del tiempo: qué se fechó (direct/indirect/mixed) y si es edad mínima o ventanas alternativas.
            "rel": r.get("dating_relation") or "",
            "clase": r.get("kind") or "",
        }
        if clave in b.FECHAS_REVISION_PROPIAS:
            datos[clave]["revisado"] = b.FECHAS_REVISION_PROPIAS[clave]
    # Identificadores del recorrido y del DEA (datos.js) que difieren de los del catálogo y del atlas.
    alias = {"sahelanthropus": "sahel", "ardipithecus": "ramidus", "platyops": "kenyanthropus", "neanderthalensis": "neander",
             "floresiensis": "flores", "luzonensis": "luzon", "denisovanos": "denisova", "erectus_soloensis": "soloensis"}
    cuerpo = json.dumps({"fecha": b.FECHA_REVISION_CRONOLOGIA, "alias": alias, "registros": datos}, ensure_ascii=False, indent=1, sort_keys=True)
    return (PLANTILLA.replace("__DATOS__", cuerpo))


PLANTILLA = r"""/* PaleoBot · cronología tipada común (GENERADO: no editar a mano).
   Origen: src/entrada_ligera/catalog.json (chronology.records) + correcciones de src/entrada_ligera/build.py.
   Regenerar: python3 scripts/generar_cronologia_tipada.py
   10-12-2026 · Decisión de la titular: la cronología revisada se muestra en todo el recurso con el mismo formato que en
   la consulta ligera, tras revisar uno a uno los 50 registros contra la bibliografía. */
(function () {
  'use strict';
  var D = __DATOS__;
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function registro(id) { return D.registros[id] || D.registros[D.alias[id]] || null; }
  function cita(f) {
    var t = e(f.cita);
    if (f.doi) t += ' <a href="https://doi.org/' + e(f.doi) + '" rel="noopener" target="_blank">https://doi.org/' + e(f.doi) + '</a>';
    return '<li>' + t + '</li>';
  }
  /* 27-12-2026 · Aviso de vigencia (petición de la titular). La fecha es la de la revisión de los registros
     (FECHA_REVISION_CRONOLOGIA, en build.py). Pasados doce meses se refuerza solo; no busca novedades. */
  function vencida() {
    var f = D.fecha.split('-').map(Number), hoy = new Date();
    var meses = (hoy.getFullYear() - f[2]) * 12 + hoy.getMonth() + 1 - f[1] - (hoy.getDate() < f[0] ? 1 : 0);
    return meses >= 12 ? 'Atención: han pasado ' + meses + ' meses desde esa revisión. Compruebe si hay estudios posteriores.' : '';
  }
  function vigencia() {
    var f = D.fecha.split('-').map(Number), v = vencida();
    var mes = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][f[1] - 1];
    return '<aside class="pb-vigencia' + (v ? ' pb-vencida' : '') + '" aria-label="Vigencia de las fechas"><p><strong>Estas fechas pueden quedarse anticuadas.</strong> Se revisaron una a una el ' +
      f[0] + ' de ' + mes + ' de ' + f[2] + '. Antes de citar una, busque si hay estudios posteriores.</p>' + (v ? '<p><strong>' + v + '</strong></p>' : '') + '</aside>';
  }
  /* Bloque HTML con el mismo contenido que la ficha de la consulta ligera. nivel: nivel del encabezado (2-4). */
  function html(id, nivel) {
    var r = registro(id);
    if (!r) return '';
    var h = 'h' + (nivel || 3);
    var s = '<section class="pb-crono" aria-label="Cronología revisada">' +
      '<' + h + ' class="pb-crono-t">Cronología revisada <span class="pb-crono-tipo' + (r.incierta ? ' pb-etiqueta' : '') + '">' + e(r.tipo) + '</span></' + h + '>' +
      '<p><strong>Dato cronológico revisado:</strong> ' + e(r.dato) + '.' +
      (r.orientativo ? ' <strong>Intervalo orientativo del atlas y del recorrido:</strong> ' + e(r.orientativo) + '.' : '') + '</p>' +
      '<p><strong>Tipo de evidencia:</strong> ' + e(r.tipo) + '; ' + e(r.entidad) + '. <strong>Método:</strong> ' + e(r.metodo) +
      '. <strong>Relación de la datación:</strong> ' + e(r.relacion) + '.</p>';
    if (r.fuentes.length) s += '<details class="pb-crono-fuentes"><summary>Fuentes de la datación</summary><ul>' + r.fuentes.map(cita).join('') + '</ul></details>';
    s += '<p class="pb-crono-nota">Registro revisado uno a uno con la bibliografía el ' + e(r.revisado || D.fecha) + '. Una datación posterior puede cambiarlo.' + (vencida() ? ' <strong>' + vencida() + '</strong>' : '') + ' «Directa» significa que se fechó el propio resto; «indirecta», los sedimentos o materiales asociados.</p></section>';
    return s;
  }
  window.PBCronologia = { registro: registro, html: html, vigencia: vigencia, datos: D };
})();
"""


def main() -> int:
    texto = generar()
    if "--check" in sys.argv:
        actual = SALIDA.read_text(encoding="utf-8") if SALIDA.exists() else ""
        if actual != texto:
            print("assets/cronologia-tipada.js no está al día: ejecute python3 scripts/generar_cronologia_tipada.py")
            return 1
        print("cronologia-tipada.js al día")
        return 0
    SALIDA.write_text(texto, encoding="utf-8")
    print(f"Escrito {SALIDA.relative_to(RAIZ)} ({len(texto)} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
