import numpy as np,cv2,math
from PIL import Image,ImageDraw,ImageFilter
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/'
src=np.array(Image.open(R+'art-raw/blocchi_abilita.jpg').convert('RGB'))
CX=[190,491,791,1092];CY=[188,507];KS=['sword','bomb','arrow','potion'];S=330
def crop(row,i):return src[CY[row]-S//2:CY[row]+S//2,CX[i]-S//2:CX[i]+S//2].copy()
def hexmask(r,size=S):
  m=Image.new('L',(size,size),0);c=size/2;ImageDraw.Draw(m).polygon([(c+r*math.cos(math.pi/3*j),c+r*math.sin(math.pi/3*j)) for j in range(6)],fill=255);return np.array(m)>0
def extract(c,thr=32,rin=100):
  bg=cv2.medianBlur(c,41).astype(int);d=np.abs(c.astype(int)-bg).sum(2)
  m=((d>thr)&hexmask(rin)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
  n,lab,st,_=cv2.connectedComponentsWithStats(m);keep=np.zeros_like(m)
  hsv=cv2.cvtColor(c,cv2.COLOR_RGB2HSV);sat=hsv[...,1].astype(int);cen=hexmask(60)
  for j in range(1,n):
    cm=lab==j
    if st[j,4]>=300 and (cm&cen).any():keep[cm]=1
    elif st[j,4]>=20 and sat[cm].mean()>70:keep[cm]=1
  keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
  strong=((d>60)|(sat>60)).astype(np.uint8);keep=keep&strong
  keep=cv2.morphologyEx(keep,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n2,l2,s2,_=cv2.connectedComponentsWithStats(keep);k2=np.zeros_like(keep)
  for j in range(1,n2):
    if s2[j,4]>=25:k2[l2==j]=1
  keep=ndfill(cv2.morphologyEx(k2,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)));keep=cv2.dilate(keep,np.ones((3,3),np.uint8))
  bgf=cv2.inpaint(c,keep,9,cv2.INPAINT_TELEA)
  al=cv2.GaussianBlur(keep.astype(np.float32),(5,5),0)
  obj=Image.fromarray(np.dstack([c,(al*255).astype(np.uint8)]),'RGBA');bb=obj.getbbox();return Image.fromarray(bgf),obj.crop(bb)
def ndfill(k):
  from scipy import ndimage;return ndimage.binary_fill_holes(k).astype(np.uint8)
def gloss(bg,sup):
  im=bg.convert('RGBA');S=im.width;ov=Image.new('RGBA',(S,S),(0,0,0,0));d=ImageDraw.Draw(ov)
  r=0.8*129
  for y in range(S):
    t=(y-(S/2-r*0.87))/(r*0.95)
    if 0<=t<=1:d.line([(0,y),(S,y)],fill=(255,255,255,int(80*(1-t))))
  m=Image.fromarray((hexmask(r*1.0,S)*255).astype(np.uint8));ov.putalpha(Image.fromarray(np.minimum(np.array(ov.getchannel('A')),np.array(m))))
  e=Image.new('RGBA',(S,S),(0,0,0,0));ImageDraw.Draw(e).ellipse([S/2-r*.55,S/2-r*.68,S/2-r*.05,S/2-r*.5],fill=(255,255,255,70));e=e.rotate(20,center=(S/2-r*.3,S/2-r*.59)).filter(ImageFilter.GaussianBlur(2))
  im.alpha_composite(ov);im.alpha_composite(e);return im
FREE=1  # 1 = solo l'oggetto, senza la tessera esagonale (Super con alone dorato)
def build():
  C=420;out=round(C*148/258)
  arrow_v=extract(crop(0,2))[1]
  for row in range(2):
    for i,k in enumerate(KS):
      bg,obj=extract(crop(row,i))
      if k=='arrow' and row==0: obj=arrow_v.rotate(45,resample=Image.BICUBIC,expand=True)
      if k=='arrow' and row==1:
        sz=max(arrow_v.size)*1.2;L=Image.new('RGBA',(int(sz)+20,int(sz)+20),(0,0,0,0))
        for a in (60,0,-60):
          r_=arrow_v.rotate(a,resample=Image.BICUBIC,expand=True);L.alpha_composite(r_,((L.width-r_.width)//2,(L.height-r_.height)//2))
        # scintille della super originale
        spark=extract(crop(1,2))[1]
        obj=L.crop(L.getbbox())
      bgg=gloss(bg,row)
      # maschera dell'esagono (+alone delle super) come prima
      a=np.array(bgg).astype(float);rr=131 if row==0 else 134
      hm=np.array(Image.fromarray((hexmask(rr)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)))/255
      if row==1:
        mn=np.array(Image.fromarray(crop(1,i))).min(2).astype(float);ua=np.clip((255-mn)/255,0,1)
        yy,xx=np.mgrid[0:S,0:S];dd=np.minimum.reduce([xx,yy,S-1-xx,S-1-yy]);ua*=np.clip(dd/18,0,1);hm=np.maximum(hm,ua)
        raw=np.array(Image.fromarray(crop(1,i))).astype(float);base=np.where(hexmask(rr)[...,None],a[...,:3],raw)
        rgb=(base-255*(1-hm[...,None]))/np.maximum(hm[...,None],1e-3);a=np.dstack([np.clip(rgb,0,255),hm*255])
      else: a[...,3]=hm*255
      tile=Image.fromarray(a.astype(np.uint8),'RGBA')
      Cv=Image.new('RGBA',(C,C),(0,0,0,0))
      if not FREE:Cv.alpha_composite(tile,((C-S)//2,(C-S)//2))
      tgt=(212 if k!='bomb' else 200) if FREE else (168 if k!='bomb' else 158)
      sc=tgt/max(obj.size);o=obj.resize((round(obj.width*sc),round(obj.height*sc)),Image.LANCZOS)
      sh=Image.new('RGBA',o.size,(0,0,0,0));sh.putalpha(o.getchannel('A').point(lambda v:int(v*.35)));sh=sh.filter(ImageFilter.GaussianBlur(4))
      A_=np.array(o.getchannel('A')).astype(float);yy_,xx_=np.mgrid[0:o.height,0:o.width];mcx=(A_*xx_).sum()/A_.sum();mcy=(A_*yy_).sum()/A_.sum()
      if k=='bomb':x,y=round(C/2-mcx),round(C/2-mcy)
      else:x,y=(C-o.width)//2,(C-o.height)//2
      if FREE and row==1:
        A0=Image.new('L',(C,C),0);A0.paste(o.getchannel('A'),(x,y));ga=A0.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10)).point(lambda v:min(255,int(v*1.4)))
        pad=Image.new('RGBA',(C,C),(255,205,60,0));pad.putalpha(ga);Cv.alpha_composite(pad);Cv.alpha_composite(pad)
      Cv.alpha_composite(sh,(x+3,y+5));Cv.alpha_composite(o,(x,y))
      Cv.resize((out,out),Image.LANCZOS).save(R+f"docs/img/sk_{k}{'S' if row else ''}.webp",quality=92,method=6)
build()
