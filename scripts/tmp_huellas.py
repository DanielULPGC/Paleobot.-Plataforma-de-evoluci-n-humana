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
P={'melka':('PMC5809588',['Fig2_','Fig3_','Fig4_']),'cabo':('PMC5830700',['Fig7_','Fig2_']),'engare':('PMC7224389',['Fig3_']),'larache':('PMC10806055',['Fig']),
 'happisburgh':('PMC3917592',['g005','g004','g007']),'matalascanas':('PMC7952904',['Fig4_','Fig1_']),'basura':('PMC6548500',['fig']),'alathar':('PMC7500939',['F4','F5']),
 'pilauco':('PMC6481816',['g003']),'calvert':('PMC5873988',['g005','g007','g009']),'ileret':('PMC4941528',['f'])}
for k,(p,q) in P.items():
    try:
        z=zipfile.ZipFile(io.BytesIO(raw(f'https://www.ebi.ac.uk/europepmc/webservices/rest/{p}/supplementaryFiles?includeInlineImage=true')))
        L=[m for m in z.infolist() if re.search(r'\.(jpe?g|png)$',m.filename,re.I)]
        print(k,[(m.filename,m.file_size//1000) for m in L][:30])
        for m in L:
            b=m.filename.split('/')[-1]
            if any(x in b for x in q) and m.file_size<6_000_000: (D/f'{k}__{b}').write_bytes(z.read(m))
    except Exception as e: print('ERR',k,e)
    time.sleep(3)
API='https://commons.wikimedia.org/w/api.php?format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=960&gsrsearch='
for k,q in {'roccamonfina':'Ciampate del diavolo','trachilos':'Trachilos footprints','rozel':'Le Rozel empreinte Néandertal','white':'White Sands fossil human footprints','willandra':'Willandra Mungo footprints'}.items():
    try:
        r=json.loads(raw(API+urllib.parse.quote(q)))
        for pg in (r.get('query') or {}).get('pages',{}).values():
            i=pg['imageinfo'][0]; e=i['extmetadata']; g=lambda c:re.sub('<[^>]+>','',e.get(c,{}).get('value',''))[:400]
            M[pg['title']]={'clave':k,'w':i['width'],'h':i['height'],'lic':g('LicenseShortName'),'licurl':g('LicenseUrl'),'autor':g('Artist'),'desc':g('ImageDescription'),'pagina':i['descriptionurl']}
            if re.search(r'\.(jpe?g|png)$',pg['title'],re.I) and i.get('thumburl'):
                time.sleep(20); (D/(k+'__'+re.sub(r'[^\w.-]','_',pg['title'][5:]))).write_bytes(raw(i['thumburl']))
    except Exception as e: print('ERR',k,e)
    time.sleep(5)
try: (D/'white__nps.jpg').write_bytes(raw('https://npgallery.nps.gov/GetAsset/fbf95d0c-47a9-4863-9836-bc2b57f702d8/proxy/hires'))
except Exception as e: print('ERR nps',e)
(D/'commons.json').write_text(json.dumps(M,ensure_ascii=False,indent=1))
