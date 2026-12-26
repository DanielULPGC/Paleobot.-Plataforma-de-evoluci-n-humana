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
for k,p in {'melka':'PMC5809588','larache':'PMC10806055'}.items():
    for v in range(8):
        try:
            z=zipfile.ZipFile(io.BytesIO(raw(f'https://www.ebi.ac.uk/europepmc/webservices/rest/{p}/supplementaryFiles?includeInlineImage=true')))
            for m in z.infolist():
                b=m.filename.split('/')[-1]
                if re.search(r'Fig\d+_HTML\.jpe?g$',b,re.I): (D/f'{k}__{b}').write_bytes(z.read(m)); print(k,b)
            break
        except Exception as e: print('ERR',k,v,e); time.sleep(30)
(D/'fin.txt').write_text(time.strftime('%H:%M'))
