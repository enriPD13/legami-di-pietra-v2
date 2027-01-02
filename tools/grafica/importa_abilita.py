"""Icone abilità attiva e passiva: art-raw/icons/abilita.png (2 in fila, fondo verde) -> docs/img/eq_attiva.webp e eq_passiva.webp (128 px)."""
import numpy as np
from PIL import Image,ImageEnhance
im=np.asarray(Image.open('art-raw/icons/abilita.png').convert('RGB')).astype(float);H,W,_=im.shape
bg=np.median(im[:8].reshape(-1,3),0);key=bg[1]-max(bg[0],bg[2]);m=im[...,1]-np.maximum(im[...,0],im[...,2])
a=1-np.clip((m-14)/(key*.93-14),0,1);a=np.where(a>.96,1,np.where(a<.08,0,a))
rgb=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.08),0).clip(0,255)
for i,n in enumerate(['attiva','passiva']):
    al=a[:,W*i//2:W*(i+1)//2];ys,xs=np.where(al>.3);q=np.dstack([rgb[:,W*i//2:W*(i+1)//2],al*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('uint8')
    # stesso diametro del disco: i raggi dell'attiva possono sporgere
    q=Image.fromarray(q,'RGBA');k=126/max(q.size);q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);al=q.getchannel('A');q=ImageEnhance.Brightness(ImageEnhance.Color(q.convert('RGB')).enhance(1.25)).enhance(1.04).convert('RGBA');q.putalpha(al);o=Image.new('RGBA',(128,128));o.paste(q,((128-q.width)//2,(128-q.height)//2));o.save(f'docs/img/eq_{n}.webp',quality=92,method=6)
