"""Materiali della pagina Eventi (orologio.js) e del Natale: art-raw/icons/eventi-*.jpg e natale-*.jpg -> docs/img/or_* e xn_*.
Le parti di vetro (clessidra, sfera) restano trasparenti: la sabbia e la scena si disegnano dietro."""
import numpy as np,os
from PIL import Image
from scipy import ndimage
A='art-raw/icons/';O='docs/img/'
def key(f,lo=26,hi=.86,glass=False):
    im=np.asarray(Image.open(A+f+'.jpg').convert('RGB')).astype(float);bg=np.median(im[:8].reshape(-1,3),0);m=np.minimum(im[...,0],im[...,2])-im[...,1];k=min(bg[0],bg[2])-bg[1]
    a=1-np.clip((m-lo)/(k*hi-lo),0,1)
    if glass:a=1-np.clip(m/(k*.97),0,1);a=np.where(a>.93,1,np.where(a<.05,0,a))
    else:a=np.where(a>.94,1,np.where(a<.12,0,a))
    rgb=((im-(1-a[...,None])*bg)/np.maximum(a[...,None],.1)).clip(0,255)
    e=ndimage.binary_dilation(a<1,iterations=3)&(a>0)&(np.minimum(rgb[...,0],rgb[...,2])>rgb[...,1]*1.08);g=rgb[...,1]
    if glass:rgb[e]=np.stack([g[e]*.96,g[e]*1.02,g[e]*1.1+8],1)
    else:rgb[e]=np.stack([g[e]*1.1+5,g[e]*.98+2,g[e]*.82],1)
    return np.dstack([rgb.clip(0,255),a*255])
def save(x,n,w,h=None,q=88):
    i=Image.fromarray(x.clip(0,255).astype('uint8'),'RGBA');i.resize((w,h or round(i.height*w/i.width)),Image.LANCZOS).save(O+n+'.webp',quality=q,method=6);return i.size
def parts(x,n,rows,d=3):
    s=ndimage.binary_fill_holes(x[...,3]>110);lab,k=ndimage.label(ndimage.binary_dilation(s,iterations=d));z=ndimage.sum(s,lab,range(1,k+1));f=ndimage.find_objects(lab);B=[f[i] for i in np.argsort(z)[::-1][:n]];H=x.shape[0];B.sort(key=lambda b:(int((b[0].start+b[0].stop)/2/H*rows),b[1].start));return B
x=key('eventi-materiali');B=parts(x,7,3);N=['testata','targa','bottone','carta','anello','lancetta','clessidra'];P={n:x[b] for n,b in zip(N,B)};print([(n,p.shape[1],p.shape[0]) for n,p in P.items()])
save(P['testata'],'or_testata',1000);save(P['targa'],'or_targa',420);b=P['bottone'];W=b.shape[1];m=int(W*.3);b=b.copy();u=np.linspace(0,1,W-2*m)[None,:,None];b[:,m:W-m]=b[:,m-6:m-2].mean(1,keepdims=True)*(1-u)+b[:,W-m+2:W-m+6].mean(1,keepdims=True)*u;save(b,'or_bottone',560);save(P['carta'],'or_carta',560);save(P['anello'],'or_anello',480,480);
def orlo(x,r=5):  # contorno scuro e oro piu' chiaro: la lancetta si stacca dai segni d'oro
    x=np.pad(x,((r+2,r+2),(r+2,r+2),(0,0)));x[...,:3]=np.clip(x[...,:3]*1.18+10,0,255);yy,xx=np.mgrid[-r:r+1,-r:r+1];a=x[...,3:]/255;d=ndimage.gaussian_filter(ndimage.binary_dilation(x[...,3]>120,structure=xx**2+yy**2<=r*r).astype(float),1.2)[...,None]
    o=a+d*(1-a);return np.dstack([(x[...,:3]*a+np.array([34,14,4])*d*(1-a))/np.maximum(o,.01),o*255])
save(orlo(P['lancetta'],max(5,P['lancetta'].shape[1]//28)),'or_lancetta',150)
save(key('eventi-materiali',glass=True)[B[6]],'or_clessidra',240)
x=key('eventi-quadrante');b=parts(x,1,1)[0];print('quadrante',save(x[b],'or_quadrante',900,900,84))
x=key('eventi-zodiaco')
Z=['ariete','toro','gemelli','cancro','leone','vergine','sole','scorpione','sagittario','capricorno','acquario','pesci'];h,w=x.shape[:2]
for i,n in enumerate(Z):  # lo scorpione non si mette in un quadrato: sulla ruota occupa due mesi
    c=x[i//4*h//3:(i//4+1)*h//3,i%4*w//4:(i%4+1)*w//4];ys,xs=np.where(c[...,3]>60);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();c[...,:3]=np.clip(c[...,:3]*np.array([1.34,1.28,1.05])+14,0,255)
    if n=='scorpione':save(c,'or_z_'+n,150,q=84);continue
    s=max(c.shape[:2]);q=np.zeros((s,s,4));q[(s-c.shape[0])//2:(s-c.shape[0])//2+c.shape[0],(s-c.shape[1])//2:(s-c.shape[1])//2+c.shape[1]]=c;save(q,'or_z_'+n,120,120,82)
x=key('natale-sfera',glass=True);b=parts(x,1,1)[0];print('sfera',b,save(x[b],'xn_sfera',720))
x=key('natale-icone');h,w=x.shape[:2]
for i,n in enumerate(['bancarella','sacco','mantella','oracolo','regalo','aperto','prezioso','slitta','fiocco']):
    c=x[i//3*h//3:(i//3+1)*h//3,i%3*w//3:(i%3+1)*w//3];lab,k=ndimage.label(c[...,3]>60);z=ndimage.sum(c[...,3]>60,lab,range(1,k+1));c[...,3]*=ndimage.binary_dilation(np.isin(lab,1+np.where(z>z.max()*.02)[0]),iterations=2);ys,xs=np.where(c[...,3]>60);save(c[ys.min():ys.max()+1,xs.min():xs.max()+1],'xn_'+n,170)
# torre: il cerchio magenta diventa pietra (sta tutto sotto la ruota). Cerchio: centro (470,834), anello di pietra largo 458, su 941x1672
def torre():
    a=np.asarray(Image.open(A+'eventi-torre.jpg').convert('RGB')).astype(float);m=(np.minimum(a[...,0],a[...,2])-a[...,1])>25;lab,k=ndimage.label(m);m=ndimage.binary_dilation(lab==1+np.argmax(ndimage.sum(m,lab,range(1,k+1))),iterations=3);a[m]=(206,170,122)
    i=Image.fromarray(a.astype('uint8'));i.save(O+'or_torre.jpg',quality=88,progressive=True,optimize=True);print('torre',i.size)
torre()
