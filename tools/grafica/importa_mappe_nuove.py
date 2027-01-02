"""Mappe verticali 3:4 (capitoli 1-3 e Tana del Tasso): taglio a 4:5, specchio se serve -> docs/img/map_*.jpg.
Uso: importa_mappe_nuove.py file nome [taglio in alto 0-1] [specchia]. Poi le tappe in tappe_mano.json e tappe_mappe.py."""
import sys
from PIL import Image,ImageOps
f,n,t=sys.argv[1],sys.argv[2],float(sys.argv[3]) if len(sys.argv)>3 else .3
im=Image.open(f).convert('RGB');W,H=im.size;h=min(H,round(W/.8));y=round((H-h)*t);im=im.crop((0,y,W,y+h))
if 'specchia' in sys.argv:im=ImageOps.mirror(im)
im.resize((864,1080),Image.LANCZOS).save(f'docs/img/{n}.jpg',quality=84,optimize=True,progressive=True);print(n,im.size)
