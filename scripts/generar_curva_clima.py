#!/usr/bin/env python3
"""Genera atlas/recorrido/lr04.js a partir de la serie LR04 del atlas completo (una sola fuente de datos).

La serie completa (Lisiecki y Raymo, 2005, 10.1029/2004PA001071) está en atlas/assets/js/00-core/006-script.js como pares
[Ma, valor]. Aquí se guarda por tramos de paso constante, sin perder ningún punto: { desde, paso, v: [...] } en miles de años.

    python3 scripts/generar_curva_clima.py           escribe el archivo
    python3 scripts/generar_curva_clima.py --check   falla si el archivo no coincide con la serie del atlas
"""
import json, pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parents[1]
ORIGEN = RAIZ / "atlas/assets/js/00-core/006-script.js"
DESTINO = RAIZ / "atlas/recorrido/lr04.js"


def serie():
    texto = ORIGEN.read_text(encoding="utf-8").split("const LR04 = [", 1)[1].split("];", 1)[0]
    puntos = [(round(float(a) * 1000, 3), float(b)) for a, b in re.findall(r"\[([\d.]+),([\d.]+)\]", texto)]
    return sorted(puntos)


def tramos(puntos):
    salida, i = [], 0
    while i < len(puntos) - 1:
        paso, j = round(puntos[i + 1][0] - puntos[i][0], 3), i + 1
        while j + 1 < len(puntos) and abs(puntos[j + 1][0] - puntos[j][0] - paso) < 1e-6:
            j += 1
        salida.append({"desde": puntos[i][0], "paso": paso, "v": [v for _, v in puntos[i:j + 1]]})
        i = j
    return salida


def contenido():
    p = serie()
    num = lambda x: int(x) if float(x).is_integer() else x
    t = [{"desde": num(s["desde"]), "paso": num(s["paso"]), "v": [num(v) for v in s["v"]]} for s in tramos(p)]
    return (
        "/* Serie LR04 completa (Lisiecki y Raymo, 2005, 10.1029/2004PA001071; datos: NOAA NCEI, study 5847).\n"
        "   GENERADO por scripts/generar_curva_clima.py desde la serie del atlas. No editar a mano.\n"
        "   Miles de años antes del presente y oxígeno-18 de los foraminíferos del fondo oceánico (‰). "
        f"{len(p)} puntos. */\n"
        "window.PB_LR04 = " + json.dumps(t, separators=(",", ":")) + ";\n"
    )


if __name__ == "__main__":
    c = contenido()
    if "--check" in sys.argv:
        ok = DESTINO.exists() and DESTINO.read_text(encoding="utf-8") == c
        print("lr04.js coincide con la serie del atlas" if ok else "lr04.js NO coincide: ejecute scripts/generar_curva_clima.py")
        sys.exit(0 if ok else 1)
    DESTINO.write_text(c, encoding="utf-8")
    print("escrito", DESTINO.relative_to(RAIZ), len(c), "bytes")
