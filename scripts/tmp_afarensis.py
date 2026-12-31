# Temporal: comprueba licencia, tamaño y md5 del modelo A.L. 444-2 (Zenodo 6658313) y guarda una muestra. No ejecuta nada de lo descargado.
import collections, hashlib, json, os, urllib.request
os.makedirs('candidatas', exist_ok=True)
UA = {'User-Agent': 'PaleoBot (ULPGC)'}
def pedir(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120)
r = json.load(pedir('https://zenodo.org/api/records/6658313'))
lic = (r['metadata'].get('license') or {}).get('id', '')
f = [x for x in r['files'] if x['key'] == 'AL4442_M2.txt']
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

import array, gzip
nod = {}; caras = []; grupos = collections.Counter()
for l in open('/tmp/m.txt', errors='replace'):
    c = l.split()
    if not c: continue
    if c[0] == 'Node': nod[int(c[1])] = tuple(float(v) for v in c[-3:])
    elif c[0] == 'Tetra4':
        a = sorted(int(v) for v in c[-4:]); grupos[tuple(c[2:-4])] += 1
        for q in ((a[0],a[1],a[2]),(a[0],a[1],a[3]),(a[0],a[2],a[3]),(a[1],a[2],a[3])): caras.append((q[0] << 40) | (q[1] << 20) | q[2])
caras.sort(); borde = []; i = 0
while i < len(caras):
    j = i + 1
    while j < len(caras) and caras[j] == caras[i]: j += 1
    if j - i == 1: borde.append(caras[i])
    i = j
del caras
M = (1 << 20) - 1
borde = [(k >> 40, (k >> 20) & M, k & M) for k in borde]
usados = sorted({v for t in borde for v in t}); idx = {v: i for i, v in enumerate(usados)}
P = array.array('f', [x for v in usados for x in nod[v]]); T = array.array('I', [idx[v] for t in borde for v in t])
with gzip.open('candidatas/superficie.bin.gz', 'wb') as s: s.write(P.tobytes()); s.write(T.tobytes())
json.dump({'vertices': len(usados), 'triangulos': len(borde), 'grupos': [[list(k), v] for k, v in grupos.items()], 'md5_origen': h.hexdigest()}, open('candidatas/superficie.json', 'w'), indent=1)
