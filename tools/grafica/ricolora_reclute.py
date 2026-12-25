#!/usr/bin/env python3
"""Varietà delle reclute maschili: sposta il colore della classe dell'abito su un'altra tonalità della stessa famiglia
(il colore resta quello della classe: rosso, giallo, blu, verde). Stessa trasformazione su carta, chibi, ritratto, Suprema e variante.
Uso: donne      -> python3 tools/grafica/ricolora_reclute.py donne   (build/rev_toni_donne.html, le 49 reclute femminili)
     strumento  -> python3 tools/grafica/ricolora_reclute.py strumento   (build/rev_toni.html, cursori per ogni recluta)
     applica    -> python3 tools/grafica/ricolora_reclute.py applica "id=tonalità:saturazione:luminosità,..."  (es. dartagnan=-8:0.9:0.7; 0:1:1 = nessuna modifica)"""
import os,sys,io,base64,json,numpy as np
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
CEN={1:0,4:48,2:220,3:125}           # tonalità centrale della classe (gradi): Guerriero rosso, Ladro giallo, Mago blu, Arciere verde
WID={1:(18,13),4:(10,14),2:(35,35),3:(40,35)}   # quanto sotto/sopra il centro si considera «colore della classe»
SMIN={1:.5,4:.45,2:.3,3:.3}
TONI={1:[('Bordeaux',-6,.95,.6),('Scarlatto',5,1.1,1.05),('Ruggine',13,.8,.78),('Corallo',10,.75,1.15),('Cremisi scuro',-10,1,.75)],
 4:[('Ocra',-7,.9,.75),('Oro antico',-3,.75,.85),('Limone',6,1.1,1.1),('Ambra',-12,1,.9),('Senape',2,.7,.7)],
 2:[('Blu notte',0,.9,.55),('Ceruleo',-20,1,1.1),('Indaco',22,1,.85),('Acciaio',-5,.45,.9),('Zaffiro',8,1.15,.95)],
 3:[('Verde bosco',0,.9,.6),('Smeraldo',12,1.1,1),('Oliva',-28,.7,.8),('Giada',30,.8,.95),('Salvia',-10,.45,1.05)]}
LISTA=['gilgamesh','hiram','alessandro','augusto','clelia','zhangqian','odoacre','antarah','eracle','artu','cromagn','linchong','sohayato','nemo','dartagnan','jeanvaljean','gulliver','munchhausen']
import re as _re
CLS0={'gilgamesh':1,'hiram':4,'alessandro':1,'augusto':1,'clelia':1,'zhangqian':3,'odoacre':1,'antarah':3,'eracle':1,'artu':1,'cromagn':3,'linchong':3,'sohayato':3,'nemo':1,'dartagnan':1,'jeanvaljean':1,'gulliver':3,'munchhausen':3}
CLS=dict(CLS0,**{l.split(';')[0]:int(l.split(';')[1]) for l in open(os.path.join(R,'src/reclute.js')) if _re.match(r'^[a-z0-9]+;[1-4];',l)})
# reclute femminili (tutte): pelle e capelli chiari/rossi sono meno saturi dell'abito, quindi soglia di saturazione più alta per rosso e giallo
DONNE='iska catalhoyuk selvaggia enheduanna nausicaa tanit maitreyi talestri sofonisba vedovaqing fioccogiada elenaflavia ipazia teodora dihya dhuoda bradamante lagertha liqingzhao sherazade teofano matilde teodolinda sorghaghtani caterina albane mara malinche nayeli katharina agnese okuni elizabethfry elizabethlavenza olympe aurore cristinabelgiojoso rosalia harriet curie ida kollontaj vera arendt nancywake margot nia ilse malika'.split()
SMIN_F={1:.62,4:.62,2:.3,3:.3}
def smin(i):return SMIN_F if i in DONNE else SMIN
FILES=lambda i:[f for f in ['hero_%sCard.jpg'%i,'spr_rc_%s.webp'%i,'pt_%s.jpg'%i,'sup_%s.jpg'%i,'sup_%s_v.jpg'%i,'v1_%sCard.jpg'%i,'spr_rc_%s_v1.webp'%i] if os.path.exists(os.path.join(R,'docs/img',f))]
def rgb2hsv(a):
  r,g,b=a[...,0],a[...,1],a[...,2];mx=a.max(-1);mn=a.min(-1);d=mx-mn+1e-9
  h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60;s=np.where(mx>0,d/(mx+1e-9),0);return h,s,mx
def hsv2rgb(h,s,v):
  h=(h%360)/60;i=np.floor(h).astype(int)%6;f=h-np.floor(h);p=v*(1-s);q=v*(1-s*f);t=v*(1-s*(1-f))
  out=np.zeros(h.shape+(3,));
  for k,(a,b,c) in enumerate([(v,t,p),(q,v,p),(p,v,t),(p,q,v),(t,p,v),(v,p,q)]):m=i==k;out[m]=np.stack([a[m],b[m],c[m]],-1)
  return out
def recolor(im,cls,tono,sm=None):
  sm=sm or SMIN;_,dh,ks,kv=tono;a=np.asarray(im.convert('RGBA')).astype(float)/255;rgb=a[...,:3];h,s,v=rgb2hsv(rgb)
  c=CEN[cls];lo,hi=WID[cls];dist=((h-c+180)%360)-180
  w=np.clip(1-np.maximum(-dist-lo,dist-hi)/8,0,1)*np.clip((s-sm[cls]+.08)/.16,0,1)*np.clip((v-.12)/.1,0,1)
  nh=h+dh;ns=np.clip(s*ks,0,1);nv=np.clip(v*kv,0,1);nr=hsv2rgb(nh,ns,nv)
  out=rgb*(1-w[...,None])+nr*w[...,None];o=np.dstack([out,a[...,3]]);return Image.fromarray((o*255).round().astype(np.uint8),'RGBA')
def b64(im,w,fmt='WEBP'):
  im=im.copy();im.thumbnail((w,w*2));bio=io.BytesIO();im.save(bio,fmt,quality=80);return 'data:image/webp;base64,'+base64.b64encode(bio.getvalue()).decode()
def strumento(donne=False):
  """pagina con cursori (tonalità, saturazione, luminosità) per ogni recluta: build/rev_toni.html"""
  rows=[]
  for i in (sorted(DONNE,key=lambda i:CLS[i]) if donne else LISTA):
    card=Image.open(os.path.join(R,'docs/img/hero_%sCard.jpg'%i)).convert('RGB');chi=Image.open(os.path.join(R,'docs/img/spr_rc_%s.webp'%i))
    def enc(im,w,fmt):
      im=im.copy();im.thumbnail((w,w*2));bio=io.BytesIO();im.save(bio,fmt,quality=85);return 'data:image/%s;base64,'%fmt.lower()+base64.b64encode(bio.getvalue()).decode()
    rows.append(dict(id=i,cls=CLS[i],card=enc(card,280,'JPEG'),chi=enc(chi,160,'WEBP')))
  cfg=dict(CEN=CEN,WID=WID,SMIN=SMIN_F if donne else SMIN);out='build/rev_toni_donne.html' if donne else 'build/rev_toni.html'
  html=open(os.path.join(R,'tools/grafica/rev_toni_tpl.html')).read().replace('__DATA__',json.dumps(rows)).replace('__CFG__',json.dumps(cfg))
  if donne:html=html.replace('reclute maschili','reclute femminili')
  open(os.path.join(R,out),'w').write(html);print(len(rows),'reclute in',out)
def anteprima():
  rows=[]
  for i in LISTA:
    cl=CLS[i];card=Image.open(os.path.join(R,'docs/img/hero_%sCard.jpg'%i));chi=Image.open(os.path.join(R,'docs/img/spr_rc_%s.webp'%i))
    opts=[('Originale',b64(card,150),b64(chi,80))]+[(t[0],b64(recolor(card,cl,t),150),b64(recolor(chi,cl,t),80)) for t in TONI[cl][:4]]
    rows.append((i,opts))
  html=open(os.path.join(R,'tools/grafica/rev_toni_tpl.html')).read().replace('__DATA__',json.dumps(rows))
  open(os.path.join(R,'build/rev_toni.html'),'w').write(html);print(len(rows),'reclute in build/rev_toni.html')
def applica(sel):
  for kv in sel.replace(' ','').split(','):
    if '=' not in kv:continue
    i,n=kv.split('=')
    if ':' in n:
      dh,ks,kv_=[float(x) for x in n.split(':')]
      if dh==0 and ks==1 and kv_==1:continue
      t=('su misura',dh,ks,kv_)
    else:
      n=int(n)
      if not n:continue
      t=TONI[CLS[i]][n-1]
    for f in FILES(i):
      p=os.path.join(R,'docs/img',f);im=recolor(Image.open(p),CLS[i],t,smin(i))
      if f.endswith('.jpg'):im.convert('RGB').save(p,quality=90)
      else:im.save(p,quality=90,method=6)
    print(i,t[0],len(FILES(i)),'immagini')
if __name__=='__main__':
  {'anteprima':anteprima,'strumento':strumento,'donne':lambda:strumento(True)}.get(sys.argv[1],lambda:applica(sys.argv[2]))()
