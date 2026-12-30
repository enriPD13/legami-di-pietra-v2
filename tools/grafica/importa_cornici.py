"""Cornici rotonde per l'icona del giocatore (sfondo magenta #FF00FF, centro magenta) -> docs/img/fr_<nome>.webp, 256x256.
   python3 tools/grafica/importa_cornici.py podio   : art-raw/icons/cornici_podio.png, 3 in fila -> fr_podio1, fr_podio2, fr_podio3
   python3 tools/grafica/importa_cornici.py aure    : art-raw/icons/cornici_aure.png, griglia 3x3 -> fr_luce ... fr_stelle
   Il foro centrale viene misurato e portato sempre alla stessa grandezza (raggio 34% dell'immagine), cosi' combacia con l'icona (.avf in style.css)."""
import os,sys
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P={'podio':('cornici_podio.png',3,1,'podio1 podio2 podio3'),'aure':('cornici_aure.png',3,3,'luce natura onde gelo magia fiamme fulmini ombra stelle')}
F,CX,CY,N=P[sys.argv[1]];OUT=256
a=np.asarray(Image.open(os.path.join(R,'art-raw','icons',F)).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
al=np.clip(1-np.clip((np.minimum(r,b)-g)/255,0,1)*1.06,0,1);al[al<.06]=0
c=(a-np.array([255,0,255])*(1-al[...,None]))/np.maximum(al[...,None],.05)
im=Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype('uint8'),'RGBA');W,H=im.size
for i,n in enumerate(N.split()):
    x,y=i%CX,i//CX;q=im.crop((x*W//CX,y*H//CY,(x+1)*W//CX,(y+1)*H//CY));A=np.asarray(q.getchannel('A'))>90
    ys,xs=np.nonzero(A);cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2
    for _ in range(4):  # centro e raggio del foro: primo pixel opaco lungo 72 raggi
        D=[]
        for t in np.linspace(0,2*np.pi,72,endpoint=False):
            for d in range(4,max(A.shape)):
                u,v=int(cx+d*np.cos(t)),int(cy+d*np.sin(t))
                if not(0<=u<A.shape[1] and 0<=v<A.shape[0]) or A[v,u]:break
            D.append((d,t))
        dx=2*np.mean([d*np.cos(t) for d,t in D]);dy=2*np.mean([d*np.sin(t) for d,t in D]);cx+=dx;cy+=dy
    rad=float(np.median([d for d,_ in D]));side=rad/.34;box=(cx-side/2,cy-side/2,cx+side/2,cy+side/2)
    o=q.transform((OUT,OUT),Image.EXTENT,box,Image.BICUBIC);o.save(os.path.join(R,'docs','img','fr_'+n+'.webp'),quality=90,method=6);print(n,'foro',round(rad),'su',q.size)
