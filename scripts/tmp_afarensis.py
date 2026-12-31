# Temporal: comprueba licencia, tamaño y md5 del modelo A.L. 444-2 (Zenodo 6658313) y guarda una muestra. No ejecuta nada de lo descargado.
import collections, hashlib, json, os, urllib.request
os.makedirs('candidatas', exist_ok=True)
UA = {'User-Agent': 'PaleoBot (ULPGC)'}
def pedir(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120)
r = json.load(pedir('https://zenodo.org/api/records/6658313'))
lic = (r['metadata'].get('license') or {}).get('id', '')
f = [x for x in r['files'] if x['key'].startswith('AL4442') and x['key'].endswith('.txt')]
info = {'doi': r['metadata'].get('doi'), 'titulo': r['metadata']['title'], 'autoria': [c['name'] for c in r['metadata']['creators']], 'licencia': lic,
        'descripcion': r['metadata'].get('description', '')[:6000], 'archivos': [(x['key'], x['size'], x['checksum']) for x in r['files']]}
json.dump(info, open('candidatas/registro.json', 'w'), ensure_ascii=False, indent=1)
assert lic.startswith('cc-zero') or lic.startswith('cc0'), lic
for x in r['files']:
    if x['key'].lower().startswith('readme') and x['size'] < 200000:
        open('candidatas/LEAME.txt', 'wb').write(pedir(x['links']['self']).read())
assert len(f) == 1 and f[0]['size'] < 300_000_000, f
h = hashlib.md5(); n = 0
with pedir(f[0]['links']['self']) as e, open('/tmp/m.txt', 'wb') as s:
    while b := e.read(1 << 20):
        n += len(b); assert n < 300_000_000; h.update(b); s.write(b)
assert 'md5:' + h.hexdigest() == f[0]['checksum']
sec = []; cab = []; forma = collections.Counter(); ant = None
for i, l in enumerate(open('/tmp/m.txt', errors='replace')):
    if i < 150: cab.append(l[:300])
    k = (l.split() or [''])[0]
    if not k[:1].isdigit() and k[:1] != '-':
        if k != ant and len(sec) < 1500: sec.append(f'{i}: {l[:160].rstrip()}\n')
    ant = k; forma[k if not k[:1].isdigit() else 'num'] += 1
open('candidatas/cabecera.txt', 'w').writelines(cab); open('candidatas/secciones.txt', 'w').writelines(sec)
json.dump({'md5': h.hexdigest(), 'bytes': n, 'lineas': i + 1, 'formas': forma.most_common(60)}, open('candidatas/resumen.json', 'w'), indent=1)
