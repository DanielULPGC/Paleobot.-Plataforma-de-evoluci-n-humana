"""Temporal: catálogo de modelos. Solo biblioteca estándar; no ejecuta nada de lo descargado."""
import json, urllib.request, urllib.parse
from pathlib import Path
UA={'User-Agent':'PaleoBot-ULPGC/1.0 (recurso educativo)'}
def leer(u,tope):
    assert u.startswith(('https://3d-api.si.edu/','https://dbarchive.biosciencedbc.jp/')),u
    with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=90) as r:
        d=r.read(tope+1); assert len(d)<=tope,'demasiado grande'; return d
S=Path('candidatas'); S.mkdir(exist_ok=True)
for q in ('Pan troglodytes','Homo sapiens','pelvis','innominate','os coxae','sacrum'):
    for ini in range(0,4000,1000):
        try:
            d=json.loads(leer('https://3d-api.si.edu/api/v1.0/content/file/search?'+urllib.parse.urlencode({'q':q,'model_type':'glb','start':ini,'rows':1000}),30_000_000))
        except Exception as e:
            (S/'errores.txt').open('a').write(f'{q} {ini} {e!r}\n'); break
        f=d.get('rows',[]); (S/f'{q.replace(" ","_")}_{ini}.json').write_text(json.dumps(d,ensure_ascii=False)[:6_000_000],encoding='utf-8')
        if len(f)<1000: break
for u in ('https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/README_e.html','https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_element_parts.txt','https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_element_parts.txt'):
    try: (S/u.split('/')[-1]).write_bytes(leer(u,20_000_000))
    except Exception as e: (S/'errores.txt').open('a').write(f'{u} {e!r}\n')
