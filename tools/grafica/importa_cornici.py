"""Cornici rotonde per l'icona del giocatore -> docs/img/fr_<nome>.webp (384x384).
   Fogli generati con Perchance in art-raw/icons/cornici/foglio1-8.jpg (sfondo viola sfumato, non uniforme): SCELTE dice da quale foglio e
   da quale riquadro viene ogni cornice. Lo sfondo si toglie a partire dai bordi e dal foro, seguendo la tinta viola (ombre comprese).
   Il foro viene misurato e portato sempre a raggio 18,75% dell'immagine (intorno c'e' posto per corone e fiamme): combacia con .avf in style.css."""
import os
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# nome: (foglio, riquadro x0,y0,x1,y1, foro da svuotare a forza)
SCELTE={'podio1':(2,(14,44,276,382),0),'podio2':(2,(270,100,500,382),0),'podio3':(2,(494,404,758,662),0),
 'luce':(6,(22,14,232,240),0),'natura':(7,(264,24,504,252),0),'onde':(8,(516,4,760,250),0),'gelo':(8,(12,262,246,498),0),'magia':(6,(16,234,228,484),0),
 'fiamme':(6,(12,508,240,752),0),'fulmini':(8,(262,264,500,502),0),'ombra':(8,(10,502,254,756),0),'stelle':(6,(520,514,756,752),1)}
K=3;OUT=384;FORO=.1875
SAT={2:128}   # saturazione minima dello sfondo: piu' alta dove l'argento ha riflessi viola
ALLARGA={'fulmini':1.14,'magia':1.05,'gelo':1.05,'luce':1.04}   # anelli molto spessi: coprono un po' il bordo dell'icona
def main():
    for n,(f,b,vuoto) in SCELTE.items():
        im=Image.open(os.path.join(R,'art-raw','icons','cornici',f'foglio{f}.jpg')).convert('RGB').crop(b);im=im.resize((im.width*K,im.height*K),Image.LANCZOS)
        h,s,v=[np.asarray(c).astype(float) for c in im.convert('HSV').split()];h=h*360/255
        viola=(h>283)&(h<334)&(s>SAT.get(f,92))&(v>18);viola=nd.binary_closing(viola,iterations=2)
        L,k=nd.label(viola);H,W=viola.shape;tieni=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]))
        c=L[H//2-12:H//2+12,W//2-12:W//2+12];tieni|=set(np.unique(c));tieni.discard(0)
        for i,a in enumerate(nd.sum(viola,L,range(1,k+1)),1):
            if a>260*K:tieni.add(i)          # spazi chiusi tra foglie e lingue di fuoco
        fg=~np.isin(L,list(tieni));fg=nd.binary_opening(fg,iterations=2)
        L2,k2=nd.label(fg);ar=nd.sum(fg,L2,range(1,k2+1));fg=np.isin(L2,[i+1 for i,a in enumerate(ar) if a>110*K*K/3])
        # centro e raggio del foro
        big=nd.binary_closing(np.isin(L2,[int(np.argmax(ar))+1]),iterations=6)
        cy,cx=H/2,W/2
        if vuoto:
            cx,cy=(636-b[0])*K,(633-b[1])*K;rad=64*K;fg&=((np.arange(W)[None]-cx)**2+(np.arange(H)[:,None]-cy)**2)>rad**2
        else:
            for _ in range(8):
                P=[]
                for t in np.linspace(0,2*np.pi,96,endpoint=False):
                    d=6
                    while True:
                        u,w=int(cx+d*np.cos(t)),int(cy+d*np.sin(t))
                        if not(0<=u<W and 0<=w<H) or big[w,u]:break
                        d+=1
                    P.append((d,t))
                m=np.median([d for d,_ in P]);Q=[(min(max(d,m*.8),m*1.2),t) for d,t in P];cx+=2*np.mean([d*np.cos(t) for d,t in Q]);cy+=2*np.mean([d*np.sin(t) for d,t in Q])
            rad=float(np.percentile([d for d,_ in P],62))
        fg=nd.binary_erosion(fg,iterations=2);al=np.asarray(Image.fromarray((fg*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6)))
        # bordi: il viola che resta nel contorno diventa il bruno scuro della linea
        A=np.asarray(im).astype(float);orlo=nd.binary_dilation(~fg,iterations=6)&viola
        lum=A.mean(2,keepdims=True)*.55;A=np.where(orlo[...,None],np.concatenate([lum*.95,lum*.72,lum*.62],2),A)
        q=Image.fromarray(np.dstack([np.clip(A,0,255),al]).astype('uint8'),'RGBA');rad*=ALLARGA.get(n,1);side=rad/FORO
        o=q.transform((OUT*2,OUT*2),Image.EXTENT,(cx-side/2,cy-side/2,cx+side/2,cy+side/2),Image.BICUBIC).resize((OUT,OUT),Image.LANCZOS)
        o.save(os.path.join(R,'docs','img','fr_'+n+'.webp'),quality=88,method=6);print(n,'foro',round(rad/K),'centro',round(cx/K+b[0]),round(cy/K+b[1]),'bordo',o.getchannel('A').getbbox())
main()
