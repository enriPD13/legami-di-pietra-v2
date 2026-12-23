#!/usr/bin/env python3
"""Pagina di revisione delle DIMENSIONI degli sprite in battaglia (boss esclusi).
Ogni sprite è mostrato alla sua altezza reale in battaglia accanto ai riferimenti (Silvana V1 e Aurea V1, stessa linea di terra).
Con − / + si cambia la scala del 5%; «Copia» produce il testo da incollare in chat.
Uso:  python3 tools/grafica/rev_dimensioni.py                      → build/rev_dimensioni.html
      python3 tools/grafica/rev_dimensioni.py --applica "DIMENSIONI: file=1.1 …"   → aggiorna CHIBI_SC in src/game.js
La scala per file vive in CHIBI_SC (game.js): per le eroine moltiplica il riquadro 100×150, per i nemici l'altezza 150 (élite 185)."""
import os,re,sys,json,io,base64,asyncio,subprocess
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));D=os.path.join(ROOT,'docs','img');G=os.path.join(ROOT,'src','game.js')
REF=['v1_silvanaChibi.png','v1_aureaChibi.png']
def sc_map():
    m=re.search(r"CHIBI_SC=\{([^}]*)\}",open(G).read());return {k:float(v) for k,v in re.findall(r"'([^']+)':([\d.]+)",m.group(1))}
def elites():
    subprocess.run([sys.executable,os.path.join(ROOT,'tools','build.py'),'--test'],check=True,stdout=subprocess.DEVNULL)
    from playwright.async_api import async_playwright
    async def go():
        async with async_playwright() as p:
            b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file://'+os.path.join(ROOT,'build','test.html'));await pg.wait_for_timeout(1000)
            return json.loads(await pg.evaluate("__ev('JSON.stringify(Object.values(EN).filter(e=>e.elite&&!e.boss).map(e=>e.img))')"))
    return set(asyncio.run(go()))
def kind(f):
    if re.match(r'(hero|v1)_\w+Chibi\.png$',f) or re.match(r'spr_(rc|alt)_\w+\.webp$',f) or re.match(r'spr_xm_[a-z]{4,}\.webp$',f) or re.match(r'nave_corsara_\w+_chibi\.webp$',f): return 'H'
    if re.match(r'spr_(c\d+|k\w+)_[0-3m](_v)?\.webp$',f) or re.match(r'spr_xm_[0-3m](_v)?\.webp$',f) or re.match(r'spr_nv\d_[0-2]\.webp$',f): return 'E'
def build():
    S=sc_map();EL=elites();L=[]
    for f in sorted(os.listdir(D)):
        k=kind(f)
        if not k: continue
        im=Image.open(os.path.join(D,f)).convert('RGBA');W,H=im.size
        if k=='H': base=H*min(100/H,150/W);grp='Eroine e reclute'
        else:
            n=f[4:-5].replace('_v','');base=185 if n in EL else 150;grp='Nemici'+(' élite' if base==185 else '')
        t=im.copy();t.thumbnail((int(W*min(1,190/H)),190));b=io.BytesIO();t.save(b,'WEBP',quality=50)
        L.append([f,k,grp,round(base,1),round(W/H,3),S.get(f,1),base64.b64encode(b.getvalue()).decode()])
    os.makedirs(os.path.join(ROOT,'build'),exist_ok=True)
    tpl=open(os.path.join(ROOT,'tools','grafica','rev_dimensioni_tpl.html')).read()
    out=tpl.replace('__DATA__',json.dumps(L,separators=(',',':'))).replace('__REF__',json.dumps(REF))
    open(os.path.join(ROOT,'build','rev_dimensioni.html'),'w').write(out);print(len(L),'sprite in build/rev_dimensioni.html')
def applica(txt):
    S=sc_map();
    for f,v in re.findall(r'([\w.]+\.(?:png|webp))=([\d.]+)',txt): S[f]=float(v)
    body=','.join("'%s':%s"%(k,('%g'%v)) for k,v in sorted(S.items()) if abs(v-1)>1e-9)
    s=open(G).read();s=re.sub(r"CHIBI_SC=\{[^}]*\}",lambda m:'CHIBI_SC={'+body+'}',s,count=1);open(G,'w').write(s);print(len(S),'scale aggiornate')
if __name__=='__main__':
    if '--applica' in sys.argv: applica(sys.argv[sys.argv.index('--applica')+1])
    else: build()
