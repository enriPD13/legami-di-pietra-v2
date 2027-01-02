"""Decorazioni della Nave (src/nave_deco.js).
1) Maschere delle vele: nave_stadio1..4.webp -> docs/img/nave_vele1..4.webp (serve per tingerle; si rifanno sempre).
2) Se c'è art-raw/icons/nave-decorazioni.png (4x3 su magenta, prompt in design/): 12 immagini docs/img/nave_d_<id>.webp, e la pagina «Vesti la nave» si accende da sola."""
import numpy as np,os,colorsys
from PIL import Image,ImageFilter
from scipy import ndimage
for n in range(1,5):
    im=np.asarray(Image.open(f'docs/img/nave_stadio{n}.webp').convert('RGBA')).astype(float);H,W=im.shape[:2];r,g,b,al=[im[...,i] for i in range(4)];mx=np.maximum(np.maximum(r,g),b);mn=np.minimum(np.minimum(r,g),b);sat=(mx-mn)/np.maximum(mx,1);yy=np.mgrid[0:H,0:W][0]/H
    if n<4:m=(mx>140)&((sat<.3)|((b>=r)&(sat<.55)))&(yy<(.66,.69,.7)[n-1])
    else:m=(mx>95)&(((b>r*.95)&(b>g*1.05))|((sat<.35)&(mx>170))|((mx>215)&(r>b)&(sat<.45)))&(yy<.735)
    m&=al>150;m=ndimage.binary_opening(m,iterations=2);m=ndimage.binary_closing(m,iterations=3);lab,k=ndimage.label(m);sz=ndimage.sum(m,lab,range(1,k+1));keep=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>W*H*.004]);keep=ndimage.binary_fill_holes(keep)&(al>150)
    a=Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8));o=Image.new('RGBA',(W,H),(255,255,255,0));o.putalpha(a);o.save(f'docs/img/nave_vele{n}.webp',quality=80,method=6);print('vele',n,round(keep.mean()*100),'%')
F='art-raw/icons/nave-decorazioni.png'
if os.path.exists(F):
    IDS=['sirena','drago','gufo','cristallo','band_gufo','band_stelle','band_corsara','band_regina','lant_verde','lant_luna','lant_medusa','lant_fenice']
    im=np.asarray(Image.open(F).convert('RGB')).astype(float);H,W,_=im.shape;bg=np.median(im[:8].reshape(-1,3),0);key=min(bg[0],bg[2])-bg[1];m=np.minimum(im[...,0],im[...,2])-im[...,1]
    a=1-np.clip((m-18)/(key*.9-18),0,1);a=np.where(a>.95,1,np.where(a<.1,0,a));rgb=np.where(a[...,None]>0,(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.1),0).clip(0,255)
    near=ndimage.binary_dilation(a<1,iterations=2)&(a>0)&(np.minimum(rgb[...,0],rgb[...,2])>rgb[...,1]*1.15);rgb[near]=[45,28,18]
    for i,d in enumerate(IDS):
        r,c=divmod(i,4);s=np.s_[H*r//3:H*(r+1)//3,W*c//4:W*(c+1)//4];al=a[s];lab,k=ndimage.label(al>.3);sz=ndimage.sum(al>.3,lab,range(1,k+1));al=np.where(ndimage.binary_dilation(np.isin(lab,[j+1 for j,q in enumerate(sz) if q>120]),iterations=2),al,0);ys,xs=np.where(al>.1)
        q=Image.fromarray(np.dstack([rgb[s],al*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].astype('uint8'),'RGBA');q.thumbnail((220,220),Image.LANCZOS);q.save(f'docs/img/nave_d_{d}.webp',quality=90,method=6);print(d,q.size)
