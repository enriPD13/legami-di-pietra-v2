"""Icone dei cerchi della pagina principale: art-raw/icons/home/orb_<k>.png (sfondo verde #00FF00) -> docs/img/orb_<k>.png (max 280 px).
   Chiave sul verde: la trasparenza viene da quanto il verde supera rosso e blu; i bordi si ripuliscono dal riflesso verde."""
import os,glob
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for f in sorted(glob.glob(os.path.join(R,'art-raw','icons','home','orb_*.png'))):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
    ex=np.clip((g-np.maximum(r,b))/255,0,1);al=np.clip(1-ex*1.06,0,1);al[al<.06]=0
    col=(a-np.array([0,255,0])*(1-al[...,None]))/np.maximum(al[...,None],.05)
    col[...,1]=np.minimum(col[...,1],np.maximum(col[...,0],col[...,2]))
    im=Image.fromarray(np.dstack([np.clip(col,0,255),al*255]).astype('uint8'),'RGBA')
    im=im.crop(im.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox());im.thumbnail((280,280),Image.LANCZOS)
    im.save(os.path.join(R,'docs','img',os.path.basename(f)),optimize=True);print(os.path.basename(f),im.size)
