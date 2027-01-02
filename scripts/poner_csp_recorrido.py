#!/usr/bin/env python3
"""Política de seguridad de contenidos (CSP) de las páginas del recorrido.

Cada página solo puede cargar recursos propios y ejecutar los guiones propios o los que lleva escritos, autorizados por su
huella. Si se edita un <script> en línea, hay que volver a ejecutarlo; con --check solo se comprueba.
"""
import base64, hashlib, re, sys
from pathlib import Path

REC = Path(__file__).resolve().parents[1] / "atlas/recorrido"
PAGINAS = ("aula", "caso-naledi", "caso-sapiens", "clima", "cronologia", "evolucion", "ficha", "herramientas", "huellas", "huesos", "index",
           "introduccion", "metodos", "parentesco", "preguntas", "territorio")
META = re.compile(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n')


def politica(html):
    sin_comentarios = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    propios = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", sin_comentarios, re.S)
    huellas = "".join(" 'sha256-%s'" % base64.b64encode(hashlib.sha256(s.encode("utf-8")).digest()).decode() for s in dict.fromkeys(propios))
    return ("default-src 'self'; script-src 'self'" + huellas + "; style-src 'self' 'unsafe-inline'; font-src 'self'; "
            "img-src 'self' data: https://paleobot-ulpgc.goatcounter.com; media-src 'self'; connect-src 'none'; frame-src 'none'; "
            "object-src 'none'; base-uri 'self'; form-action 'none'")


def con_csp(html):
    limpio = META.sub("", html)
    etiqueta = '<meta http-equiv="Content-Security-Policy" content="%s">\n' % politica(limpio)
    nuevo, n = re.subn(r'(<meta charset="[^"]+">\n)', lambda m: m[1] + etiqueta, limpio, count=1, flags=re.I)
    if n != 1:
        raise SystemExit("Página sin <meta charset> en su propia línea")
    return nuevo


def main():
    pendientes = []
    for p in PAGINAS:
        f = REC / (p + ".html")
        html = f.read_text(encoding="utf-8")
        nuevo = con_csp(html)
        if nuevo != html:
            pendientes.append(p)
            if "--check" not in sys.argv:
                f.write_text(nuevo, encoding="utf-8")
    if "--check" in sys.argv and pendientes:
        raise SystemExit("CSP desactualizada: " + ", ".join(pendientes))
    print("CSP del recorrido: %d páginas" % len(PAGINAS))


if __name__ == "__main__":
    main()
