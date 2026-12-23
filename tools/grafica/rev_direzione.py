#!/usr/bin/env python3
"""Pagina di revisione della direzione degli sprite (nemici/boss ← sinistra, eroine/reclute → destra).
Uso: python3 tools/grafica/rev_direzione.py            sprite importati e non ancora verificati (art-raw/sprites/_direzione.txt)
     python3 tools/grafica/rev_direzione.py --tutti    tutti gli sprite
     python3 tools/grafica/rev_direzione.py --applica "SPRITE: gira anche … | non girare …"   (numeri della pagina)
Scrive build/rev_direzione.html e build/rev_direzione.json; --applica specchia i file, aggiorna tools/flip.txt e svuota la coda."""
import os,re,sys,json,io,base64
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));D=os.path.join(ROOT,'docs','img')
Q=os.path.join(ROOT,'art-raw','sprites','_direzione.txt');J=os.path.join(ROOT,'build','rev_direzione.json')
def side(f):
    if re.match(r'spr_nv\d_[0-2b]\.webp$',f): return 'L'
    if re.match(r'nave_corsara_\w+_chibi\.webp$',f): return 'R'
    if re.match(r'spr_(c\d+|k\w+)_[0-3bm](_v)?\.webp$',f) or re.match(r'spr_xm_[0-3bm](_v)?\.webp$',f): return 'L'
    if re.match(r'spr_(rc|alt)_\w+\.webp$',f) or re.match(r'spr_xm_[a-z]{4,}\.webp$',f) or re.match(r'(hero|v1)_\w+Chibi\.png$',f): return 'R'
def build(files):
    L=[(f,side(f)) for f in files if side(f) and os.path.exists(os.path.join(D,f))];os.makedirs(os.path.dirname(J),exist_ok=True);json.dump(L,open(J,'w'))
    it=[]
    for i,(f,e) in enumerate(L):
        im=Image.open(os.path.join(D,f)).convert('RGBA');im.thumbnail((80,92));b=io.BytesIO();im.save(b,'WEBP',quality=55)
        it.append([i,f,e,0,0,base64.b64encode(b.getvalue()).decode()])
    t=open(os.path.join(ROOT,'tools','grafica','rev_direzione_tpl.html')).read().replace('__DATA__',json.dumps(it,separators=(',',':')))
    open(os.path.join(ROOT,'build','rev_direzione.html'),'w').write(t);print(len(L),'sprite in build/rev_direzione.html')
def applica(txt):
    L=json.load(open(J));a,r=txt.split('gira anche')[1].split('| non girare');n=set(map(int,re.findall(r'\d+',a)))-set(map(int,re.findall(r'\d+',r)))
    fl=set(open(os.path.join(ROOT,'tools','flip.txt')).read().split());raw=set(os.listdir(os.path.join(ROOT,'art-raw','sprites')))
    for i in sorted(n):
        f=L[i][0];p=os.path.join(D,f);im=Image.open(p).transpose(Image.FLIP_LEFT_RIGHT);im.save(p,quality=90) if f.endswith('.webp') else im.save(p)
        if f.startswith('spr_') and 'spr_'+f[4:-5]+'.png' in raw: fl^={f[4:-5]}
    open(os.path.join(ROOT,'tools','flip.txt'),'w').write('\n'.join(sorted(fl))+'\n')
    if os.path.exists(Q): os.remove(Q)
    print(len(n),'sprite girati')
if __name__=='__main__':
    if '--applica' in sys.argv: applica(sys.argv[sys.argv.index('--applica')+1])
    elif '--tutti' in sys.argv: build(sorted(os.listdir(D)))
    else: build(sorted(set(open(Q).read().split())) if os.path.exists(Q) else [])
