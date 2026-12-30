#!/usr/bin/env python3
"""Importa le immagini della Cripta dei Golem (design/prompt-cripta-perchance.txt).
Uso: python3 tools/grafica/importa_cripta.py chiave=file.png ...   (chiave = cr_carta, cr_chibi, ..., cas_banner_cr, item_90300, tg_pr_win)"""
import sys,os,re,shutil,subprocess
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));D=os.path.join(R,'docs/img/')
sys.path.insert(0,os.path.join(R,'tools/grafica'));from importa import fit,pt
src=open(os.path.join(R,'tools/grafica/importa_mulinello.py')).read();exec('import numpy as np\nfrom scipy import ndimage\n'+src[src.index('def cutout'):src.index('raw=')])  # stessi ritagli di Mulinello
raw=os.path.join(R,'art-raw','cr');os.makedirs(raw,exist_ok=True);spr=[]
for a in sys.argv[1:]:
  k,f=a.split('=',1);shutil.copy(f,os.path.join(raw,k+os.path.splitext(f)[1]));im=Image.open(f).convert('RGB')
  if k=='cr_carta':fit(im,400,600,D+'hero_ossidianaCard.jpg',top=True);pt(im,D+'pt_ossidiana.jpg')
  elif k=='cr_suprema':fit(im,400,600,D+'sup_ossidiana.jpg',top=True)
  elif k=='cr_v1_carta':fit(im,400,600,D+'v1_ossidianaCard.jpg',top=True)
  elif k=='cr_bestiario':fit(im,420,630,D+'cr_bestiario.jpg',top=True)
  elif k in('cr_chibi','cr_v1_chibi'):
    n='rc_ossidiana'+('_v1' if 'v1' in k else '');im.save(os.path.join(R,'art-raw/sprites','spr_%s.png'%n));spr.append(n)
  elif k=='cr_sfondo':fit(im,900,1600,D+'cr_sfondo.jpg')
  elif k=='cr_titolo':small(cutout(im),720,D+'cr_titolo.webp')
  elif k in('cr_golem','cr_golem_dorme','cr_golem_amico','cr_torcia'):small(cutout(im),160,D+k+'.webp')
  elif k.startswith('item_'):fit(im,240,360,D+k+'.jpg')
  elif k=='cas_banner_cr':fit(im,720,240,D+k+'.jpg')
  elif k.startswith('tg_'):small(cutout(im),180,D+k+'.webp')
  else:print('chiave sconosciuta',k);continue
  print('ok',k)
if spr:subprocess.run([sys.executable,os.path.join(R,'tools/cut_sprite.py')]+spr,check=True)
