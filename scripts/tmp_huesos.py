"""Temporal: descarga una lista cerrada de modelos y los valida. Solo biblioteca estándar; no ejecuta nada de lo descargado."""
import hashlib, io, json, re, struct, urllib.request, zipfile
from pathlib import Path
UA={'User-Agent':'PaleoBot-ULPGC/1.0 (recurso educativo)'}
OK=('https://3d-api.si.edu/','https://3d.si.edu/','https://dbarchive.biosciencedbc.jp/')
class SinSaltos(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,h,new):
        if not new.startswith(OK): raise ValueError('redirección no permitida: '+new[:120])
        return super().redirect_request(req,fp,code,msg,h,new)
ab=urllib.request.build_opener(SinSaltos)
def leer(u,tope):
    assert u.startswith(OK),u
    with ab.open(urllib.request.Request(u,headers=UA),timeout=300) as r:
        d=r.read(tope+1); assert len(d)<=tope,'demasiado grande'; return d
S=Path('candidatas/modelos'); S.mkdir(parents=True,exist_ok=True); reg=[]
B='https://3d-api.si.edu/content/document/3d_package:'
G={'craneo-220062':('ee734d95-b451-42f8-89ce-3507bbde41a7','USNM220062_Cranium_-600_dec-150k-2048-medium.glb'),
'femur-d-220062':('f9d4c750-b0b2-4769-9ae5-0604112e430e','USNM220062_femur_right_-500_dec-150k-2048-medium.glb'),
'femur-d-220063':('1ef5e73b-faab-490c-8b0c-c881caccafc0','USNM220063_femur_right_-500_dec-150k-1024-low.glb'),
'femur-d-176231':('a7a4f2d5-c8b6-467a-a5f2-179ce351560f','USNM176231_femur_right_-500-150k-1024-low.glb'),
'femur-d-395820':('fbd3a368-be6f-4f14-8320-648a167d347d','USNM395820_femur_right_-600-150k-1024-low.glb')}
for n,(u,f) in G.items():
    r={'nombre':n,'uri':B+u+'/'+f}
    try:
        d=leer(r['uri'],25_000_000); m,v,l=struct.unpack('<4sII',d[:12]); assert m==b'glTF' and v==2 and l==len(d),'cabecera GLB'
        k,t=struct.unpack('<I4s',d[12:20]); j=json.loads(d[20:20+k]); assert t==b'JSON'
        ext=[b.get('uri') for b in j.get('buffers',[])+j.get('images',[]) if b.get('uri')]; assert not ext,'recursos externos '+str(ext)
        r.update(sha256=hashlib.sha256(d).hexdigest(),bytes=len(d),extensiones=j.get('extensionsUsed'),asset=j.get('asset')); (S/(n+'.glb')).write_bytes(d)
    except Exception as e: r['error']=repr(e)
    for q in ('https://3d.si.edu/object/3d/3d_package:'+u,'https://3d.si.edu/object/3d/x:'+u,B+u+'/scene.svx.json'):
        try:
            h=leer(q,6_000_000).decode('utf-8','replace'); r.setdefault('licencia',{})[q[:60]]=sorted(set(re.findall(r'CC0|public domain|Usage Conditions Apply|(?:Female|Male|Unknown)\b',h)))
        except Exception as e: r.setdefault('licencia',{})[q[:60]]=repr(e)[:120]
    reg.append(r)
CR='FJ1282 FJ1285 FJ1286 FJ1289 FJ1297 FJ1299 FJ1305 FJ1317 FJ1320 FJ1331 FJ1336 FJ1337 FJ1340 FJ1348 FJ1350 FJ1356 FJ1368 FJ1371 FJ1382 FJ2772 FJ3199 FJ3200 FJ3201 FJ3263 FJ3265 FJ3269 FJ3272 FJ3273 FJ3274 FJ3281 FJ3287 FJ3309 FJ3369 FJ3371 FJ3375 FJ3378 FJ3379 FJ3380 FJ3386 FJ3392 FJ3394 FJ3395 FJ3365 FJ3259'.split()
try:
    u='https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_BP3D_4.0_obj_99.zip'; d=leer(u,90_000_000); z=zipfile.ZipFile(io.BytesIO(d)); r={'nombre':'bodyparts3d','uri':u,'sha256':hashlib.sha256(d).hexdigest(),'bytes':len(d),'piezas':{}}
    N={Path(i.filename).stem:i for i in z.infolist() if i.filename.endswith('.obj')}
    for c in CR:
        if c not in N: r['piezas'][c]='no está'; continue
        assert N[c].file_size<30_000_000; t=z.read(N[c]).decode('ascii')
        raras={l.split(' ')[0] for l in t.splitlines() if l and not re.match(r'(#|v |vn |vt |f |g |o |s |usemtl |mtllib )',l)}; assert not raras,raras
        (S/(c+'.obj')).write_text('\n'.join(l for l in t.splitlines() if l[:2] in('v ','f '))+'\n'); r['piezas'][c]=hashlib.sha256(t.encode()).hexdigest()
except Exception as e: r={'nombre':'bodyparts3d','error':repr(e)}
reg.append(r); (S/'registro.json').write_text(json.dumps(reg,ensure_ascii=False,indent=1),encoding='utf-8')
