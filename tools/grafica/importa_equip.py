"""Icone degli 8 tipi di oggetto: art-raw/icons/equipaggiamento.png (4x2, sfondo magenta) -> docs/img/eq_tipi.webp
(una sola immagine: 8 celle da 120 px in fila, nell'ordine di GSLOT; il gioco le mostra con slotIc(k) e la classe .sqi)."""
import numpy as np
from PIL import Image
from scipy import ndimage
im=np.asarray(Image.open('art-raw/icons/equipaggiamento.png').convert('RGB')).astype(float);H,W,_=im.shape
bg=np.median(np.concatenate([im[:8].reshape(-1,3),im[-8:].reshape(-1,3)]),0);key=min(bg[0],bg[2])-bg[1]
m=np.minimum(im[...,0],im[...,2])-im[...,1];a=1-np.clip((m-30)/(key*.93-30),0,1);a=np.where(a>.96,1,np.where(a<.06,0,a))
rgb=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.06),0).clip(0,255)
lab,n=ndimage.label(a>.3);sz=ndimage.sum(a>.3,lab,range(1,n+1))
for i,s in enumerate(sz):
    if s<400:a[lab==i+1]=0
C=120;out=Image.new('RGBA',(C*8,C))
# ordine del foglio -> ordine di GSLOT
import re
names=re.findall(r"\{n:'([^']+)',ic:",open('src/gear.js').read())[:8];SHEET=['Arma','Elmo','Armatura','Guanti','Scudo','Collana','Anello','Stivali'];print(names)
for i,n in enumerate(SHEET):
    r,c=divmod(i,4);y0,y1,x0,x1=H*r//2,H*(r+1)//2,W*c//4,W*(c+1)//4
    al=a[y0:y1,x0:x1];ys,xs=np.where(al>.1);print(n,xs.min(),x1-x0-xs.max(),ys.min(),al.shape[0]-ys.max())
    cell=np.dstack([rgb[y0:y1,x0:x1],al*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('uint8');q=Image.fromarray(cell,'RGBA');k=(C-6)/max(q.size);q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS)
    j=names.index(n);out.paste(q,(j*C+(C-q.width)//2,(C-q.height)//2),q)
out.save('docs/img/eq_tipi.webp',quality=90,method=6);b=Image.new('RGB',out.size,'#150c2c');b.paste(out,(0,0),out);b.save('/tmp/s1.png')
