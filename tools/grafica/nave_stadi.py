#!/usr/bin/env python3
"""Ritaglia le 4 navi del Porto da art-raw/nave/stadi2/s1-4.jpg (Perchance, fondo bianco) in docs/img/nave_stadio1-4.webp:
fondo e celle bianche del sartiame trasparenti (non nella 3: le vele sono bianche pure), bordo «sbiancato», +12% di luminosità,
le prime tre specchiate per navigare verso destra, altezza 420."""
import os,numpy as np
from PIL import Image,ImageFilter,ImageEnhance
from scipy import ndimage
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
for i in range(1,5):
  im=Image.open(os.path.join(R,f'art-raw/nave/stadi2/s{i}.jpg')).convert('RGB');a=np.array(im).astype(float);mn=a.min(2)
  w=mn>=222;lab,n=ndimage.label(w);edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  sz=ndimage.sum(w,lab,range(n+1));bg=np.isin(lab,list(edge|{k for k in range(1,n+1) if sz[k]>600}))
  if i!=3:
    w2=mn>=236;l2,n2=ndimage.label(w2);s2=ndimage.sum(w2,l2,range(n2+1));sd=ndimage.standard_deviation(mn,l2,range(n2+1))
    bg|=np.isin(l2,[k for k in range(1,n2+1) if 25<=s2[k]<=2500 and sd[k]<5])
  fg=~bg;fl,fn=ndimage.label(fg);fs=ndimage.sum(fg,fl,range(fn+1));big=fs.max()
  fg=np.isin(fl,[k for k in range(1,fn+1) if fs[k]>=big*(0.2 if i==1 else 0.02)])
  band=fg&~ndimage.binary_erosion(fg,iterations=3);ua=np.clip((255-mn)/255*1.8,0,1)
  al=np.where(band,np.minimum(1,ua),np.where(fg,1.0,0.0))
  al=np.array(Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6)))/255
  rgb=(a-255*(1-al[...,None]))/np.maximum(al[...,None],1e-3)
  o=Image.fromarray(np.dstack([np.clip(rgb,0,255),al*255]).astype(np.uint8),'RGBA')
  o=Image.merge('RGBA',[*ImageEnhance.Brightness(o.convert('RGB')).enhance(1.12).split(),o.getchannel('A')]);o=o.crop(o.getbbox())
  if i<=3:o=o.transpose(Image.FLIP_LEFT_RIGHT)
  o=o.resize((round(o.width*420/o.height),420),Image.LANCZOS);o.save(os.path.join(R,f'docs/img/nave_stadio{i}.webp'),quality=90,method=6)
