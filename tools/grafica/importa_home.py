"""Icone della barra della home: art-raw/icons/home.png (4 in fila, magenta) -> docs/img/eq_home.webp (3 celle da 96: squadra, stelle, frammento)
e docs/img/nt_ico_energia.webp (160, fulmine con anello, usato in tutto il gioco)."""
import numpy as np
from PIL import Image
from scipy import ndimage
im=np.asarray(Image.open('art-raw/icons/home.png').convert('RGB')).astype(float);H,W,_=im.shape
bg=np.median(np.concatenate([im[:8].reshape(-1,3),im[-8:].reshape(-1,3)]),0);key=min(bg[0],bg[2])-bg[1]
m=np.minimum(im[...,0],im[...,2])-im[...,1]
# solo il magenta collegato al fondo diventa trasparente: il rubino della stella resta intatto
lab,n=ndimage.label(m>key*.6);big=[i+1 for i,s in enumerate(ndimage.sum(m>0,lab,range(1,n+1))) if s>300];near=ndimage.binary_dilation(np.isin(lab,big),iterations=4)
a=np.where(near,1-np.clip((m-20)/(key*.93-20),0,1),1.);a=np.where(a>.96,1,np.where(a<.08,0,a))
rgb=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.08),0).clip(0,255)
def cell(i,C,pad):
    x0,x1=W*i//4,W*(i+1)//4;al=a[:,x0:x1];l,n=ndimage.label(al>.3);k=1+int(np.argmax(ndimage.sum(al>.3,l,range(1,n+1))));al=np.where(ndimage.binary_dilation(l==k,iterations=3),al,0)
    ys,xs=np.where(al>.1);q=Image.fromarray(np.dstack([rgb[:,x0:x1],al*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('uint8'),'RGBA');k=(C-pad)/max(q.size)
    q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);o=Image.new('RGBA',(C,C));o.paste(q,((C-q.width)//2,(C-q.height)//2));return o
C=96;out=Image.new('RGBA',(C*3,C))
for i in range(3):out.paste(cell(i,C,2),(i*C,0))
out.save('docs/img/eq_home.webp',quality=92,method=6);e=cell(3,160,2);e.save('docs/img/nt_ico_energia.webp',quality=92,method=6)
b=Image.new('RGB',(C*3+170,170),'#150c2c');b.paste(out,(0,0),out);b.paste(e,(C*3+5,5),e);b.resize((b.width*2,b.height*2)).save('/tmp/s1.png')
