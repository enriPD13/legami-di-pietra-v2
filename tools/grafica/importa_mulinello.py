#!/usr/bin/env python3
"""Importa le immagini della Scalata del Mulinello (design/prompt-mulinello-perchance.txt).
Uso: python3 tools/grafica/importa_mulinello.py chiave=file.png ...   (chiave = ml_carta, ml_chibi, ..., cas_sfondo, item_90200, tg_ml_vetta)"""
import sys,os,shutil,subprocess,numpy as np
from PIL import Image
from scipy import ndimage
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));D=os.path.join(R,'docs/img/')
sys.path.insert(0,os.path.join(R,'tools/grafica'));from importa import fit,pt
def cutout(im):
  """sfondo bianco collegato ai bordi -> trasparente, con bordo sfumato"""
  a=np.asarray(im.convert('RGB')).astype(int);mn=a.min(2);sat=a.max(2)-mn
  bg=(mn>225)&(sat<24);lab,_=ndimage.label(bg);ed=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  m=np.isin(lab,list(ed));soft=(mn>200)&(sat<30)&ndimage.binary_dilation(m,iterations=2)
  al=np.where(m,0,255).astype(np.uint8);al[soft&~m]=110
  al=np.asarray(Image.fromarray(al).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(.7)))
  o=im.convert('RGBA');o.putalpha(Image.fromarray(al));return o.crop(o.getbbox())
def small(im,M,dst):
  s=M/max(im.size);im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS).save(dst,quality=90)
def wide(im,W,H,dst):fit(im,W,H,dst)
raw=os.path.join(R,'art-raw','ml');os.makedirs(raw,exist_ok=True);spr=[]
for a in sys.argv[1:]:
  k,f=a.split('=',1);shutil.copy(f,os.path.join(raw,k+os.path.splitext(f)[1]));im=Image.open(f).convert('RGB')
  if k=='ml_carta':fit(im,400,600,D+'hero_mulinelloCard.jpg',top=True);pt(im,D+'pt_mulinello.jpg')
  elif k=='ml_suprema':fit(im,400,600,D+'sup_mulinello.jpg',top=True)
  elif k=='ml_v1_carta':fit(im,400,600,D+'v1_mulinelloCard.jpg',top=True)
  elif k=='ml_bestiario':fit(im,420,630,D+'ml_bestiario.jpg',top=True)
  elif k in('ml_chibi','ml_v1_chibi'):
    n='rc_mulinello'+('_v1' if 'v1' in k else '');im.save(os.path.join(R,'art-raw/sprites','spr_%s.png'%n));spr.append(n)
  elif k=='ml_trottola':small(cutout(im),300,D+'ml_trottola.webp')
  elif k=='ml_monte':fit(im,720,1080,D+'ml_monte.jpg')
  elif k=='ml_titolo':small(cutout(im),720,D+'ml_titolo.webp')
  elif k=='ml_dorso':fit(im,200,300,D+'ml_dorso.jpg')
  elif k.startswith('ml_ico_'):small(cutout(im),160,D+k+'.webp')
  elif k=='item_90200':fit(im,240,360,D+'item_90200.jpg')
  elif k=='cas_sfondo':fit(im,900,1600,D+'cas_sfondo.jpg')
  elif k.startswith('cas_banner'):fit(im,720,240,D+k+'.jpg')
  elif k.startswith('tg_'):small(cutout(im),180,D+k+'.webp')
  print('ok',k)
if spr:subprocess.run([sys.executable,os.path.join(R,'tools/cut_sprite.py')]+spr,check=True)
