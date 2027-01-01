"""Costumi «Gran Gala» (Capodanno 2027): art-raw/cap27/<id>_carta.jpg e _chibi.jpg -> docs/img/gala_<id>Card.jpg (400x600) e spr_gala_<id>.webp (alto 420).
Sfondo bianco tolto partendo dai bordi, più le zone chiuse dentro i rettangoli IN (riccioli, nastri), escluse quelle in OUT (perle, guanti, occhi): pixel dell'originale."""
import os,sys
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');S=R+'/art-raw/cap27/';D=R+'/docs/img/'
IN={'bramante':[(590,230,832,830),(120,60,300,330),(200,690,240,810)],'nausicaa':[(180,110,610,480),(205,770,290,890)]}
OUT={'bramante':[(630,545,735,700),(690,0,760,255)],'nausicaa':[(295,172,552,275),(400,330,550,400)]}
KEEP={'brace':[(350,370,545,520)],'nerea':[(360,350,550,480)],'silvana':[(385,350,590,500)],'aurea':[(430,310,650,450),(735,510,810,590),(665,290,770,425)]}
PT={'bramante':(170,40,400),'nausicaa':(290,50,290),'brace':(300,80,330),'aurea':(230,50,330),'silvana':(250,20,400),'nerea':(300,40,360)}
# chibi: scollature chiuse con la stoffa dell'abito (regola: chibi mai sessualizzati). Riquadro e colore del tessuto
NECK={'silvana':[((345,583,492,662),(38,104,66))],'aurea':[((478,508,560,574),(226,178,62))],'nerea':[((405,553,492,600),(44,84,176))],'brace':[((408,552,496,604),(186,34,34))]}
# aloni luminosi su bianco (spada di Brace): trasparenza graduale
GLOW={'brace':[(545,350,790,660),(494,530,546,665)]}
def neck(a,key):
    for(x0,y0,x1,y1),c in NECK.get(key,[]):
        r=a[y0:y1,x0:x1];R,G,B=r[...,0],r[...,1],r[...,2];m=(R>170)&(G>105)&(B>88)&(R-B>18)&(R-B<115)&(R>G)
        m=N.binary_opening(m,iterations=1);m=N.binary_dilation(m,iterations=1)
        l=(r.mean(2)/225)[...,None];soft=N.gaussian_filter(m.astype(float),.8)[...,None];r[:]=r*(1-soft)+np.clip(np.array(c)*l*1.05,0,255)*soft
    return a
def cut(f,minhole,key):
    a=neck(np.asarray(Image.open(f).convert('RGB')).astype(float).copy(),key);d=255-a.min(2)
    near=d<11;lab,n=N.label(near);edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0};bg=np.isin(lab,list(edge))
    nb=d<16;lb,nn=N.label(nb&~bg);ob=N.find_objects(lb);inn=lambda q,L:any(a<=q[0]<=c and b<=q[1]<=e for a,b,c,e in L)
    for i,o in enumerate(ob):
        m=lb[o]==i+1;k=int(m.sum());ys,xs=np.where(m);q=(xs.mean()+o[1].start,ys.mean()+o[0].start)
        if key in IN:
            if k>=minhole and inn(q,IN[key]) and not inn(q,OUT[key]):bg[o]|=m
        elif k>=45 and np.median(d[o][m])<4:print(key,'zona chiusa',k,[int(v) for v in q]);bg[o]|=m if not inn(q,KEEP.get(key,[])) else False
    bg=N.binary_dilation(bg,iterations=1)
    near2=N.binary_dilation(bg,iterations=3);al=np.where(bg,0,255.).astype(float)
    # bordo: alfa dalla distanza dal bianco, e colore ripulito dal bianco
    rim=near2&~bg;t=np.clip(d/70,0,1);al=np.where(rim,255*np.maximum(t,.12),al)
    for x0,y0,x1,y1 in GLOW.get(key,[]):
        z=np.zeros_like(rim);z[y0:y1,x0:x1]=1;z&=~bg&(d<80);al=np.where(z,np.minimum(al,255*np.clip(d/80,0,1)),al);rim=rim|z
    A=np.maximum(al/255,.02)[...,None];c=np.where(rim[...,None],np.clip((a-255*(1-A))/A,0,255),a)
    l2,m=N.label(al>40);s2=N.sum(al>40,l2,range(1,m+1))
    for i in range(m):
        if s2[i]<60:al[l2==i+1]=0
    im=Image.fromarray(np.dstack([c,al]).astype('uint8'),'RGBA');im=im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox());return im.resize((round(im.width*420/im.height),420),Image.LANCZOS)
for k in(sys.argv[1:] or['bramante','nausicaa','brace','nerea','silvana','aurea']):
    Image.open(S+k+'_carta.jpg').convert('RGB').resize((400,600),Image.LANCZOS).save(D+f'gala_{k}Card.jpg',quality=88)
    im=Image.open(S+k+'_carta.jpg').convert('RGB');x,y,w=PT[k];im.crop((x,y,x+w,y+round(w*1.25))).resize((240,300),Image.LANCZOS).save(D+f'pt_gala_{k}.jpg',quality=88)
    cut(S+k+('_chibi.png' if os.path.exists(S+k+'_chibi.png') else '_chibi.jpg'),14,k).save(D+f'spr_gala_{k}.webp',quality=92)
