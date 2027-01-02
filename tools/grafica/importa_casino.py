"""Materiali del Casinò, il tavolo verde (casino_ui.js): art-raw/icons/casino-*.jpg -> docs/img/cs_*.
Il magenta cambia tono da un'immagine all'altra e il bordeaux gli somiglia: si toglie solo ciò che è collegato al fondo (o un buco di puro fondo), e i bordi prendono il colore dell'interno."""
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
A='art-raw/icons/casino-';O='docs/img/cs_'
def key(f):
    im=np.asarray(Image.open(A+f+'.jpg').convert('RGB')).astype(float);bg=np.median(im[:10].reshape(-1,3),0);d=np.sqrt(((im-bg)**2).sum(-1))
    # ombre sul fondo: stessa tinta, piu' scure
    t=(im*bg).sum(-1)/(bg*bg).sum();sh=(np.sqrt(((im-t[...,None]*bg)**2).sum(-1))<30)&(t>.45)
    lab,n=ndimage.label((d<105)|sh);core=d<55;z=ndimage.sum(core,lab,range(1,n+1));g=np.isin(lab,1+np.where(z>40)[0]);g=ndimage.binary_dilation(g,iterations=1)
    i=ndimage.distance_transform_edt(ndimage.binary_dilation(g,iterations=2),return_distances=False,return_indices=True);im=np.where(ndimage.binary_dilation(g,iterations=2)[...,None],im[i[0],i[1]],im)
    a=ndimage.gaussian_filter((~g).astype(float),.8);a=np.clip((a-.25)/.6,0,1);return np.dstack([im,a*255])
def parts(x,n,rows,d=5):
    s=ndimage.binary_dilation(x[...,3]>110,iterations=d);lab,k=ndimage.label(s);z=ndimage.sum(s,lab,range(1,k+1));f=ndimage.find_objects(lab);B=[f[i] for i in np.argsort(z)[::-1][:n]];H=x.shape[0];B.sort(key=lambda b:(int((b[0].start+b[0].stop)/2/H*rows),b[1].start));return[tight(x[b]) for b in B]
def tight(c):
    ys,xs=np.where(c[...,3]>100);return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
def big(c,w,h=None):
    i=Image.fromarray(c.clip(0,255).astype('uint8'),'RGBA');h=h or round(i.height*w/i.width);a=np.asarray(i).astype(float);a[...,:3]*=a[...,3:]/255;L=[np.asarray(Image.fromarray(a[...,k].astype('float32'),'F').resize((w,h),Image.LANCZOS)) for k in range(4)];al=L[3].clip(0,255)
    o=np.dstack([(L[k]/np.maximum(al,1)*255).clip(0,255) for k in range(3)]+[al]).astype('uint8');i=Image.fromarray(o,'RGBA');r=i.convert('RGB').filter(ImageFilter.UnsharpMask(1.6,70,2));r.putalpha(i.getchannel('A'));return r
def save(i,n,q=88):i.save(O+n+'.webp',quality=q,method=6);print(n,i.size)
# tavolo: via il nero attorno; in pagina la fascia di panno liscio (righe 590-1000) si allunga, il resto no
t=Image.open(A+'tavolo.jpg').convert('RGB').crop((12,18,708,1248));t=t.resize((1044,1845),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4,50,2));t.save(O+'tavolo.jpg',quality=82,progressive=True,optimize=True);print('tavolo',t.size)
Image.open(A+'cassa.jpg').convert('RGB').resize((900,1600),Image.LANCZOS).save(O+'cassa.jpg',quality=82,progressive=True,optimize=True)
b,f=parts(key('carte'),2,1)
k=np.clip((b[...,2]-b[...,1]-4)/24,0,1)[...,None];b[...,:3]=b[...,:3]*(1-k)+b[...,:3]*np.array([.9,1,.5])*k  # bordeaux piu' caldo, l'oro non cambia
save(big(b,690,920),'dorso');
P=parts(key('materiali'),6,3);save(big(P[0],1000),'testata');save(big(P[4],660),'oro');save(big(P[5],500),'verde')
def strip(L,w,h,n,sq=False):
    o=Image.new('RGBA',(w*len(L),h))
    for k,c in enumerate(L):
        s=min(w/c.shape[1],h/c.shape[0]);i=big(c,round(c.shape[1]*s));o.paste(i,(w*k+(w-i.width)//2,(h-i.height)//2 if sq else h-i.height))
    save(o,n)
strip(P[1:4],132,76,'fiches')
# bordi delle carte nei quattro colori del gioco: l'avorio diventa smalto metallico, gli ornamenti restano d'oro. Ordine: giallo, rosso, verde, blu (pronto per il prossimo gioco)
def smalto(f,sc,mid,hi):
    c=f[...,:3]/255;mx=c.max(-1);mn=c.min(-1);sat=(mx-mn)/np.maximum(mx,.01);w=np.clip((.40-sat)/.14,0,1)*np.clip((mx-.5)/.2,0,1);w=ndimage.gaussian_filter(w,.7)[...,None];H,W=mx.shape
    yy,xx=np.mgrid[:H,:W];t=(.5+.5*np.cos((xx/W*1.1+yy/H*1.6)*2*np.pi))**2;t=np.clip(t*.8+(mx-.85)*1.5,0,1)[...,None];L=np.array(sc)*(1-np.clip(t*2,0,1))+np.array(mid)*np.clip(t*2,0,1);L=L*(1-np.clip(t*2-1,0,1))+np.array(hi)*np.clip(t*2-1,0,1)
    o=f.copy();o[...,:3]=f[...,:3]*(1-w)+L*np.clip(mx,.6,1)[...,None]*w;return o
strip([smalto(f,*q) for q in(((196,128,10),(244,188,40),(255,236,140)),((120,10,16),(196,32,30),(255,150,90)),((8,78,40),(24,142,72),(170,226,120)),((14,42,120),(34,92,196),(150,200,255)))],600,795,'fronti')
x=key('emblemi');W=x.shape[1];strip([tight(x[:,a:b]) for a,b in((0,430),(430,840),(840,W))],330,330,'emblemi',True)
