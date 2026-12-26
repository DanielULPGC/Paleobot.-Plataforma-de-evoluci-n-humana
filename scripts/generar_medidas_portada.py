#!/usr/bin/env python3
"""Copias WebP a la medida de las fotografías de la portada del atlas. Los originales no se tocan.

Uso: python3 scripts/generar_medidas_portada.py   (necesita Pillow; solo al cambiar una fotografía)
"""
from pathlib import Path
from PIL import Image

MEDIA = Path(__file__).resolve().parents[1] / "atlas/assets/media"
MEDIDAS = {
    "landing": {"hero": (480, 800), "chronology": (480, 800), "territory": (480, 800), "climate": (480, 800),
                "methods": (480, 800), "classroom": (480, 800)},
    "portada": {"sapiens-neandertal": (480, 960), "canto-tallado-olduvai": (480, 960), "gibraltar-1": (480, 960)},
}

for carpeta, fotos in MEDIDAS.items():
    for nombre, anchos in fotos.items():
        origen = next(p for p in (MEDIA / carpeta).glob(nombre + ".*") if p.suffix in (".jpg", ".png"))
        with Image.open(origen) as im:
            im = im.convert("RGB")
            for ancho in anchos:
                copia = im if ancho == im.width else im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
                destino = MEDIA / carpeta / f"{nombre}-{ancho}.webp"
                copia.save(destino, "WEBP", quality=80, method=6)
                print(destino.name, destino.stat().st_size)
