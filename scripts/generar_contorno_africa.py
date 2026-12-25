#!/usr/bin/env python3
"""Genera atlas/assets/js/95-sistema/africa-contorno.js (mapa regional de la vista «África»).

Entradas del propio repositorio, ambas de Natural Earth (dominio público) vía world-atlas@2.0.2:
  - dea/mapa-africa.js: África a 1:50m, con x = lon + 20, y = 38 - lat (grados).
  - atlas/assets/js/95-sistema/costas-datos.js: tierras emergidas a 1:110m, en grados (lon, lat).
Transformación: simplificación de Douglas-Peucker (0,12 grados) y recorte del contexto a la ventana del mapa.
Uso: python3 scripts/generar_contorno_africa.py [--check]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SALIDA = RAIZ / "atlas/assets/js/95-sistema/africa-contorno.js"
ANCHO, ALTO, TOL = 88, 75, 0.12


def simplificar(p, tol):
    if len(p) < 3:
        return p
    (ax, ay), (bx, by) = p[0], p[-1]
    dx, dy = bx - ax, by - ay
    largo = (dx * dx + dy * dy) ** 0.5
    dist = [abs(dy * (x - ax) - dx * (y - ay)) / largo if largo else ((x - ax) ** 2 + (y - ay) ** 2) ** 0.5 for x, y in p]
    k = max(range(len(p)), key=dist.__getitem__)
    if dist[k] <= tol:
        return [p[0], p[-1]]
    return simplificar(p[:k + 1], tol)[:-1] + simplificar(p[k:], tol)


def recortar(p):
    for eje, lim, mayor in ((0, 0, True), (0, ANCHO, False), (1, 0, True), (1, ALTO, False)):
        dentro = lambda q: q[eje] >= lim if mayor else q[eje] <= lim
        sal = []
        for a, b in zip(p, p[1:] + p[:1]):
            if dentro(a):
                sal.append(a)
            if dentro(a) != dentro(b):
                t = (lim - a[eje]) / (b[eje] - a[eje])
                sal.append((a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])))
        p = sal
        if not p:
            break
    return p


def trazo(anillos):
    num = lambda v: f"{v:.1f}".rstrip("0").rstrip(".") or "0"
    return "".join("M" + "L".join(f"{num(x)} {num(y)}" for x, y in a) + "Z" for a in anillos if len(a) > 2)


def generar():
    dea = (RAIZ / "dea/mapa-africa.js").read_text(encoding="utf-8")
    datos = json.loads(re.search(r"window\.DEA_MAPA = (\{.*\});", dea, re.S).group(1))
    africa = []
    for sub in re.findall(r"M([^MZ]+)Z", datos["africa"] + datos["canarias"]):
        p = [tuple(map(float, q.split())) for q in sub.split("L")]
        area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2
        if area > 0.02:
            africa.append(simplificar(p + p[:1], TOL))
    costas = (RAIZ / "atlas/assets/js/95-sistema/costas-datos.js").read_text(encoding="utf-8")
    anillos = json.loads(re.search(r"anillos:(\[\[.*\]\])", costas, re.S).group(1))
    contexto = []
    for a in anillos:
        p = recortar([(a[i] + 20, 38 - a[i + 1]) for i in range(0, len(a), 2)])
        if len(p) > 2:
            contexto.append(simplificar(p + p[:1], TOL))
    cuerpo = json.dumps({"africa": trazo(africa), "contexto": trazo(contexto)}, separators=(",", ":"))
    return ("/* Contorno de África (Natural Earth 1:50m) y tierras vecinas (1:110m), dominio público, vía world-atlas@2.0.2.\n"
            "   x = lon + 20, y = 38 - lat, en grados. GENERADO por scripts/generar_contorno_africa.py; no editar a mano. */\n"
            f"window.PB_AFRICA_CONTORNO = {cuerpo};\n")


if __name__ == "__main__":
    texto = generar()
    if "--check" in sys.argv:
        igual = SALIDA.is_file() and SALIDA.read_text(encoding="utf-8") == texto
        print("contorno de África sincronizado" if igual else "contorno de África desactualizado")
        sys.exit(0 if igual else 1)
    SALIDA.write_text(texto, encoding="utf-8")
    print(SALIDA.relative_to(RAIZ), len(texto), "bytes")
