"""Materiali della pagina Battaglia (giro.js): art-raw/icons/battaglia-*.jpg -> docs/img/gm_*.
Prompt: design/prompt-materiali-battaglia-gemini.txt. L'oblò tiene solo la fascia incisa (il bordo interno liscio toglieva spazio al paesaggio);
l'iride è il disco delle lame con un foro al centro: ingrandendola girando si apre."""
import numpy as np
from PIL import Image
from scipy import ndimage
A='art-raw/icons/battaglia-';O='docs/img/gm_'
def key(f):
    im=np.asarray(Image.open(A+f+'.jpg').convert('RGB')).astype(float);bg=np.median(im[:10].reshape(-1,3),0);m=np.minimum(im[...,0],im[...,2])-im[...,1];k=min(bg[0],bg[2])-bg[1]
    a=1-np.clip((m-26)/(k*.86-26),0,1);a=np.where(a>.94,1,np.where(a<.12,0,a));rgb=((im-(1-a[...,None])*bg)/np.maximum(a[...,None],.12)).clip(0,255)
    e=ndimage.binary_dilation(a<1,iterations=3)&(a>0)&(np.minimum(rgb[...,0],rgb[...,2])>rgb[...,1]*1.08);g=rgb[...,1];rgb[e]=np.stack([g[e]*1.1+5,g[e]*.98+2,g[e]*.82],1)
    return np.dstack([rgb,a*255])
def save(x,n,w,h=None,q=88):
    i=Image.fromarray(x.clip(0,255).astype('uint8'),'RGBA');i.resize((w,h or round(i.height*w/i.width)),Image.LANCZOS).save(O+n+'.webp',quality=q,method=6);return i.size
def parts(x,n,rows):
    s=x[...,3]>128;lab,k=ndimage.label(ndimage.binary_dilation(s,iterations=3));z=ndimage.sum(s,lab,range(1,k+1));f=ndimage.find_objects(lab);B=[f[i] for i in np.argsort(z)[::-1][:n]];H=x.shape[0];B.sort(key=lambda b:(int((b[0].start+b[0].stop)/2/H*rows),b[1].start));return B
x=key('materiali');B=parts(x,7,3);N=['testata','targa','bottone','carta','oblo','iride','biglietto'];print([(n,b[1].stop-b[1].start,b[0].stop-b[0].start) for n,b in zip(N,B)])
P={n:x[b] for n,b in zip(N,B)}
save(P['testata'],'testata',1000);save(P['targa'],'targa',360);save(P['bottone'],'bottone',520);save(P['carta'],'carta',520);print('biglietto',save(P['biglietto'],'biglietto',500))
def disc(p):
    h,w=p.shape[:2];al=p[...,3]>128;ys,xs=np.where(al);cy,cx=(ys.min()+ys.max())/2,(xs.min()+xs.max())/2;R=(xs.max()-xs.min()+ys.max()-ys.min())/4;Y,X=np.mgrid[:h,:w];return np.hypot(X-cx,Y-cy)/R,cx,cy,R
p=P['oblo'].copy();r,cx,cy,R=disc(p);p[...,3]*=np.clip((r-.795)*R/1.2,0,1);d=np.clip(1-(r-.795)/.03,0,1)[...,None];p[...,:3]*=1-.62*d*(r>.78)[...,None];save(p,'oblo',520,520)
p=P['iride'].copy();r,cx,cy,R=disc(p);q=.668;s=slice(int(cy-R*q),int(cy+R*q)),slice(int(cx-R*q),int(cx+R*q));p[...,3]*=np.clip((q-r)*R,0,1);save(p[s],'iride',380,380)
p=key('mongolfiera');b=parts(p,1,1)[0];print('mongolfiera',save(p[b],'mongolfiera',420))
for n in('cielo-basso','cielo-alto'):
    i=Image.open(A+n+'.jpg').convert('RGB');w=1170;i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(O+n.replace('-','_')+'.jpg',quality=80,progressive=True,optimize=True);print(n,i.size)
c=np.asarray(Image.open(A+'nuvole.jpg').convert('RGB')).astype(float);L=c.max(2);a=np.clip((L-14)/190,0,1);rgb=np.clip(c/np.maximum(a[...,None],.05),0,255);rgb=np.where(rgb<225,225+(rgb-225)*.45,rgb);x=np.dstack([rgb,a*255]);h,w=L.shape
for k,(j,i) in enumerate([(0,0),(0,1),(1,0),(1,1)]):
    t=x[j*h//2:(j+1)*h//2,i*w//2:(i+1)*w//2];ys,xs=np.where(t[...,3]>14);save(t[ys.min():ys.max()+1,xs.min():xs.max()+1],f'nuvola{k+1}',380,q=82)
t=np.asarray(Image.open(A+'timbri.jpg').convert('RGB')).astype(float);al=np.clip((250-t[...,1])/190,0,1);x=np.dstack([np.full(al.shape,168.),np.full(al.shape,30.),np.full(al.shape,42.),al*255]);B=parts(np.dstack([x[...,:3],ndimage.binary_fill_holes(al>.4)*255.]),9,3)
for k,b in zip(['G','B4','B5','B6','B7','B8','B9','B10','B11'],B):save(x[b],'timbro_'+k,180,180,70)
# mondi chiusi: targa e anello spenti (immagini a parte: niente filtri CSS su elementi che si muovono)
for n in('targa','oblo'):
    i=np.asarray(Image.open(O+n+'.webp').convert('RGBA')).astype(float);g=i[...,:3].mean(2,keepdims=True);i[...,:3]=(g*.72+i[...,:3]*.28)*.74;Image.fromarray(i.clip(0,255).astype('uint8'),'RGBA').save(O+n+'_s.webp',quality=86,method=6)
