"""Temporal: candidatas de fotografías de huellas con licencia abierta. Fuentes: Europe PMC (figuras de artículos CC),
Wikimedia Commons (con sus metadatos de licencia) y el Servicio de Parques Nacionales de EE. UU. (dominio público)."""
import io,json,re,time,urllib.parse,urllib.request,zipfile
from pathlib import Path
UA={'User-Agent':'PaleoBotDEA/1.0 (https://github.com/DanielULPGC/Paleobot.-Plataforma-de-evoluci-n-humana; recurso docente)'}
D=Path('candidatas'); D.mkdir(exist_ok=True); M={}
def raw(u,t=120):
    err=None
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=t).read()
        except Exception as e: err=e; print('reintento',u[:110],e); time.sleep(15*(i+1))
    raise err
SN='https://media.springernature.com/full/springer-static/image/art%3A10.1038%2F{}/MediaObjects/{}_HTML.jpg'
PL='https://journals.plos.org/plosone/article/figure/image?size=large&id=10.1371/journal.pone.{}'
U={'melka__Fig2':SN.format('s41598-018-21158-7','41598_2018_21158_Fig2'),'melka__Fig4':SN.format('s41598-018-21158-7','41598_2018_21158_Fig4'),
 **{f'larache__Fig{n}':SN.format('s41598-024-52344-5',f'41598_2024_52344_Fig{n}') for n in (1,2,3,4)},
 'happisburgh__g005':PL.format('0088329.g005'),'happisburgh__g004':PL.format('0088329.g004'),'pilauco__g003':PL.format('0213572.g003')}
for k,u in U.items():
    try:
        d=raw(u); print(k,len(d),d[:4]); 
        if d[:3]==b'\xff\xd8\xff' or d[:4]==b'\x89PNG': (D/(k+'.jpg')).write_bytes(d)
    except Exception as e: print('ERR',k,e)
    time.sleep(5)
API='https://commons.wikimedia.org/w/api.php?format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=960&gsrsearch='
for k,q in {'happisburgh':'Happisburgh footprints','alathar':'Alathar footprints','larache':'Larache footprints','trachilos':'Trachilos'}.items():
    try:
        r=json.loads(raw(API+urllib.parse.quote(q)))
        for pg in (r.get('query') or {}).get('pages',{}).values():
            i=pg['imageinfo'][0]; e=i['extmetadata']; g=lambda c:re.sub('<[^>]+>','',e.get(c,{}).get('value',''))[:400]
            M[pg['title']]={'clave':k,'w':i['width'],'h':i['height'],'lic':g('LicenseShortName'),'licurl':g('LicenseUrl'),'autor':g('Artist'),'desc':g('ImageDescription'),'pagina':i['descriptionurl']}
            if re.search(r'\.(jpe?g|png)$',pg['title'],re.I) and i.get('thumburl'):
                time.sleep(20); (D/(k+'__'+re.sub(r'[^\w.-]','_',pg['title'][5:]))).write_bytes(raw(i['thumburl']))
    except Exception as e: print('ERR',k,e)
    time.sleep(5)
(D/'commons2.json').write_text(json.dumps(M,ensure_ascii=False,indent=1))
