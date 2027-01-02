"""Materiali della Porta degli Inferi: art-raw/icons/inferi-materiali.jpg (7 pezzi su magenta) e inferi-porta.jpg -> docs/img/inf_m_*.webp.
Cornici: 1 brace, 2 sangue, 3 cenere livida (stesse crepe, altro colore), 4 ghiaccio; inf_m_crepe = solo le crepe accese, da far pulsare in trasparenza."""
import numpy as np,colorsys
from PIL import Image
from scipy import ndimage
im=np.asarray(Image.open('art-raw/icons/inferi-materiali.jpg').convert('RGB')).astype(float);H,W,_=im.shape;print(W,H)
bg=np.median(im[:10].reshape(-1,3),0);m=np.minimum(im[...,0],im[...,2])-im[...,1];key=min(bg[0],bg[2])-bg[1]
a=1-np.clip((m-22)/(key*.88-22),0,1);a=np.where(a>.94,1,np.where(a<.12,0,a));rgb=((im-(1-a[...,None])*bg)/np.maximum(a[...,None],.12)).clip(0,255)
edge=ndimage.binary_dilation(a<1,iterations=3)&(a>0)&(np.minimum(rgb[...,0],rgb[...,2])>rgb[...,1]*1.12);g=rgb[...,1];rgb[edge]=np.stack([g[edge]*1.05+6,g[edge]*.97+3,g[edge]*.95+3],1)
# pezzi = componenti (la cornice è un anello: il suo interno vuoto resta trasparente)
lab,k=ndimage.label(ndimage.binary_dilation(a>.5,iterations=3));sz=ndimage.sum(a>.5,lab,range(1,k+1));B=[ndimage.find_objects(lab)[i] for i in np.argsort(sz)[::-1][:7]];B.sort(key=lambda s:(round((s[0].start+s[0].stop)/2/H*3.2),s[1].start));print([(s[1].start,s[0].start,s[1].stop-s[1].start,s[0].stop-s[0].start) for s in B])
def cut(s):return np.dstack([rgb[s],a[s]*255])
def save(x,n,w,h=None,q=88):
    i=Image.fromarray(x.clip(0,255).astype('uint8'),'RGBA');h=h or round(i.height*w/i.width);i.resize((w,h),Image.LANCZOS).save(f'docs/img/inf_m_{n}.webp',quality=q,method=6)
N=['architrave','lastra','ferro','sigillo','f1','f4','catena'];P=dict(zip(N,map(cut,B)))
save(P['architrave'],'architrave',900);save(P['lastra'],'lastra',480);save(P['ferro'],'ferro',480);save(P['sigillo'],'sigillo',150,150)
c=P['catena'];save(c,'catena',28)
f=P['f1'];R,G,Bl=f[...,0],f[...,1],f[...,2];hot=np.clip((R-Bl-55)/70,0,1)*np.clip((R-95)/60,0,1);hot=ndimage.gaussian_filter(hot,1.2);L=f[...,:3].max(2)
def recol(col,k=1.0):
    o=f.copy()
    t=np.stack([L*v for v in col],2)*k;w=hot[...,None];o[...,:3]=o[...,:3]*(1-w)+t*w;return o
save(f,'f1',300,300);save(recol((1.05,.16,.12)),'f2',300,300);save(recol((.62,.72,1.0),.95),'f3',300,300);save(P['f4'],'f4',300,300)
cr=np.dstack([np.full_like(L,255),np.full_like(L,190),np.full_like(L,110),ndimage.gaussian_filter(hot,2.2)*255*1.3]);save(cr,'crepe',300,300,80)
d=Image.open('art-raw/icons/inferi-porta.jpg').convert('RGB');w,h=d.size;print('porta',w,h);d.crop((0,0,w//2,h)).resize((470,round(h*470/(w/2))),Image.LANCZOS).save('docs/img/inf_m_porta_s.jpg',quality=84,progressive=True);d.crop((w-w//2,0,w,h)).resize((470,round(h*470/(w/2))),Image.LANCZOS).save('docs/img/inf_m_porta_d.jpg',quality=84,progressive=True)
