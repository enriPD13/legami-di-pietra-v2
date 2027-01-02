"""Materiali della Nave: art-raw/icons/nave-materiali.png (6 pezzi su magenta) -> docs/img/nave_m_{trave,ottone,insegna,cornice,asse,carta,lanterna}.webp.
trave = testata; ottone = pulsanti (border-image); insegna = riquadri appesi; cornice = insegna senza anelli (border-image); asse = una tavola da ripetere; carta = pergamena (border-image)."""
import numpy as np
from PIL import Image,ImageEnhance
from scipy import ndimage
im=np.asarray(Image.open('art-raw/icons/nave-materiali.png').convert('RGB')).astype(float)
bg=np.median(im[:8].reshape(-1,3),0);key=min(bg[0],bg[2])-bg[1];m=np.minimum(im[...,0],im[...,2])-im[...,1]
a=1-np.clip((m-18)/(key*.9-18),0,1);a=np.where(a>.95,1,np.where(a<.1,0,a));rgb=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.1),0).clip(0,255)
# bordo senza riflessi magenta: marrone scuro
near=ndimage.binary_dilation(a<1,iterations=3)&(a>0)&(rgb[...,2]>rgb[...,1]*.92);rgb[near]=[52,31,16]
lab,n=ndimage.label(a>.3);ob=ndimage.find_objects(lab);sz=ndimage.sum(a>.3,lab,range(1,n+1));P=[(ob[i],i+1) for i in np.argsort(-sz)[:8] if sz[i]>1500]
def cut(x,y):
    """pezzo che contiene il punto (x,y)"""
    k=lab[y,x];s=ob[k-1];al=np.where(lab[s]==k,a[s],0);return Image.fromarray(np.dstack([rgb[s],al*255]).astype('uint8'),'RGBA')
def tone(i,b,c=1.08):
    al=i.getchannel('A');o=ImageEnhance.Brightness(ImageEnhance.Color(i.convert('RGB')).enhance(c)).enhance(b).convert('RGBA');o.putalpha(al);return o
def save(i,n,**k):i.save(f'docs/img/nave_m_{n}.webp',quality=90,method=6);print(n,i.size)
trave=cut(300,110);save(tone(trave,.9),'trave');save(tone(cut(860,120),1.05),'ottone')
ins=tone(cut(320,380),.84);
x=np.asarray(ins).copy();h=x.shape[0];top=next(y for y in range(h) if (x[y,:,3]>128).mean()>.8);print('anelli fino a',top)
# sotto gli anelli resta un forellino trasparente: lo riempio di legno scuro
bd=x[top:];hole=bd[...,3]<250;hole[:3]=hole[-3:]=False;hole[:,:4]=hole[:,-4:]=False;bd[hole]=[58,32,14,255];x[top:]=bd;ins=Image.fromarray(x,'RGBA');save(ins,'insegna')
# cornice: corpo dell'insegna; al posto degli anelli si copia il bordo in basso, capovolto
c=x[top:].copy();H=c.shape[0];c[:H//2]=c[H-H//2:][::-1];save(Image.fromarray(c,'RGBA'),'cornice')
pan=tone(cut(320,680),.84);p=np.asarray(pan);d=p[...,:3].sum(2)[:,80:-80].mean(1);H=p.shape[0]
g=[int(np.argmin(d[int(H*k/5)-8:int(H*k/5)+8])+int(H*k/5)-8) for k in range(1,5)];print('fessure',g);save(Image.fromarray(p[g[1]+1:g[2]+1],'RGBA'),'asse')
save(cut(860,300),'carta');save(cut(864,740),'lanterna')
