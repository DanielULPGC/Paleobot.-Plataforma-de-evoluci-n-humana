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
G={'craneo-220067':('a91dc246-0f24-414d-b236-840244c325c3','USNM220067_Cranium_-700_dec-150k-1024-low.glb')}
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
(S/'registro2.json').write_text(json.dumps(reg,ensure_ascii=False,indent=1),encoding='utf-8')
