"""Pacchetto di 16 icone: art-raw/icons/pacchetto.png (griglia 4x4, sfondo magenta #FF00FF) -> docs/img/ic_<nome>.webp (max 128 px).
   Con «2»: pacchetto2.png, griglia 6x6 (icone della Guida)."""
import os,sys
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P={'1':('pacchetto.png',4,'trofeo dono boss duello cronometro corona podio scudo oro argento bronzo stella spunta croce lucchetto ricambio'),
 '2':('pacchetto2.png',6,'catena arcobaleno anello combo cuore bersaglio colori critico passiva suprema bandiera goblin fiamma campana alfa rarita allenamento costume squadra zaino spada armatura attenzione frammento jolly x10 borsa destino album speciale calendario missioni mondo espansioni esperienza bottega')}
F,G,N=P[sys.argv[1] if len(sys.argv)>1 else '1'];N=N.split()
a=np.asarray(Image.open(os.path.join(R,'art-raw','icons',F)).convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
al=np.clip(1-np.clip((np.minimum(r,b)-g)/255,0,1)*1.06,0,1);al[al<.06]=0
c=(a-np.array([255,0,255])*(1-al[...,None]))/np.maximum(al[...,None],.05)
im=Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype('uint8'),'RGBA');W,H=im.size
for i,n in enumerate(N):
    x,y=i%G,i//G;q=im.crop((x*W//G,y*H//G,(x+1)*W//G,(y+1)*H//G))
    q=q.crop(q.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox());q.thumbnail((128,128),Image.LANCZOS)
    q.save(os.path.join(R,'docs','img','ic_'+n+'.webp'),quality=90,method=6);print(n,q.size)
