"""Scontorna uno sprite generato su sfondo bianco (art-raw/sprites/spr_<nome>.png) e lo salva in docs/img/spr_<nome>.webp.
I nomi elencati in tools/flip.txt vengono specchiati, cosi' guardano verso sinistra (verso la squadra).
Se lo sfondo non è bianco (il generatore ha disegnato un paesaggio) usa rembg (modello isnet-anime), se installato.
Se il png ha già la trasparenza, la usa così com'è.
Uso: python tools/cut_sprite.py [nome ...]   (senza nomi: tutti)"""
# scontorna sprite su sfondo bianco: flood fill dai bordi dei pixel quasi bianchi, rimuove ombra a terra grigio-chiara, ritaglia, ridimensiona
import sys,os,numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageFilter
from scipy import ndimage
flip=set(open(os.path.join(ROOT,'tools','flip.txt')).read().split()) if os.path.exists(os.path.join(ROOT,'tools','flip.txt')) else set()
NOTE=[]
def finish(name,rgba):
    bb=rgba.getbbox();rgba=rgba.crop(bb)
    if name in flip: rgba=rgba.transpose(Image.FLIP_LEFT_RIGHT)
    s=420/max(rgba.size);rgba=rgba.resize((max(1,int(rgba.width*s)),max(1,int(rgba.height*s))),Image.LANCZOS)
    rgba.save(os.path.join(ROOT,'docs','img',f'spr_{name}.webp'),quality=90)
    with open(os.path.join(ROOT,'art-raw','sprites','_direzione.txt'),'a') as q: q.write(f'spr_{name}.webp\n')  # da verificare con tools/grafica/rev_direzione.py
    return rgba.size
def cut(name):
    src=Image.open(os.path.join(ROOT,'art-raw','sprites',f'spr_{name}.png'))
    if src.mode in ('RGBA','LA') and np.asarray(src.convert('RGBA'))[:,:,3].min()<20:
        return finish(name,src.convert('RGBA'))          # già scontornato
    im=src.convert('RGB')
    a=np.asarray(im).astype(int);h,w,_=a.shape
    mx=a.max(2);mn=a.min(2);sat=mx-mn
    bg=(mn>222)&(sat<22)                       # quasi bianco
    border=np.concatenate([bg[0,:],bg[-1,:],bg[:,0],bg[:,-1]])
    if border.mean()<.6:                       # sfondo disegnato: serve un ritaglio "intelligente"
        try:
            from rembg import remove,new_session
            out=remove(im,session=new_session('isnet-anime')).convert('RGBA');o=np.array(out);o[:,:,3][o[:,:,3]<25]=0
            NOTE.append(f'{name}: sfondo non bianco, scontornato in automatico (controlla il risultato)')
            return finish(name,Image.fromarray(o))
        except ImportError:
            NOTE.append(f'{name}: sfondo non bianco e rembg non installato, il ritaglio può essere sbagliato')
    shadow=(mn>150)&(sat<30)&(np.arange(h)[:,None]>h*.78)  # ombra grigia in basso
    cand=bg|shadow
    lab,n=ndimage.label(cand)
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    mask=np.isin(lab,list(edge))
    # piccole sacche bianche interne grandi (spazi tra gambe) restano: rimuovi le regioni bianche interne > 400px
    for i in range(1,n+1):
        if i in edge: continue
        r=lab==i
        if r.sum()>400 and (mn[r]>235).mean()>.9: mask|=r
    alpha=(~mask).astype(np.uint8)*255
    alpha=ndimage.binary_opening(alpha>0,iterations=1)
    lab2,n2=ndimage.label(alpha)
    if n2>1:
        sizes=ndimage.sum(alpha,lab2,range(1,n2+1));keep=np.isin(lab2,[i+1 for i,s in enumerate(sizes) if s>max(sizes)*.02])
        alpha=keep
    A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7))
    rgba=im.convert('RGBA');rgba.putalpha(A)
    return finish(name,rgba)
for f in sorted(os.listdir(os.path.join(ROOT,'art-raw','sprites'))):
    if f.startswith('spr_') and f.endswith('.png'):
        n=f[4:-4]
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        print(n,cut(n))
for n in NOTE: print('ATTENZIONE', n)
if NOTE:
    with open(os.path.join(ROOT,'art-raw','sprites','_avvisi.txt'),'a') as f: f.write(''.join(n+'\n' for n in NOTE))
