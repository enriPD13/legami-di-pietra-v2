"""Titolo-logo della pagina di apertura: art-raw/logo/logo_titolo.png (su nero) -> docs/img/logo_titolo.webp scontornato.
   Il soggetto pieno lo stacca rembg; i bagliori (scie viola, scintille) li tiene un canale alfa ricavato dalla luminosità,
   con i colori «de-moltiplicati» sul nero, così il logo si fonde su qualsiasi sfondo senza alone scuro."""
import os
import numpy as np
from PIL import Image
from rembg import remove,new_session
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src=Image.open(os.path.join(R,'art-raw','logo','logo_titolo.png')).convert('RGB')
m=np.asarray(remove(src,session=new_session('isnet-general-use')).getchannel('A'),dtype=np.float32)/255
a=np.asarray(src,dtype=np.float32)/255
lum=a.max(axis=2)
glow=np.clip((lum-0.04)/0.5,0,1)
al=np.maximum(m,glow)
col=np.where(m[...,None]>0.5,a,np.clip(a/np.maximum(al[...,None],1e-3),0,1))
out=np.dstack([col,al])
im=Image.fromarray((out*255).astype(np.uint8),'RGBA')
bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox();im=im.crop(bb)
im.thumbnail((900,900),Image.LANCZOS)
im.save(os.path.join(R,'docs','img','logo_titolo.webp'),quality=88,method=6);print(im.size)
