"""Guide e sfondi dei menu Inferi e Battaglia. Da art-raw/inferi/ (e art-raw/viaggi/):
   <k>.png 2:3 (dante, virgilio, caronte, fogg, passepartout) -> docs/img/pt_<k>.png scontornato (rembg isnet, mezzo busto) + <pre>_<k>_carta.jpg 400x600
   banner.png -> inf_banner.jpg + inf_discesa_carta.jpg;  inf_bg<N>.png (1:1) -> bg_inf_<N>.jpg 720x720.  Salta i file che mancano."""
import os,sys
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));D=os.path.join(R,'docs','img')
G={'inferi':['dante','virgilio','caronte'],'viaggi':['fogg','passepartout'],'eventi':['kairos','kronos']};PRE={'inferi':'inf','viaggi':'via','eventi':'evt'}
ses=None
# pezzi di sfondo rimasti attaccati al soggetto, da cancellare (coordinate del ritratto finale, alto 420)
ERASE={'kairos':[[(0,0),(150,0),(150,110),(125,131),(60,133),(15,142),(0,146)],[(125,80),(232,80),(232,150),(215,168),(185,160),(150,132),(110,125)]]}
def erase(im,k):
    if k not in ERASE:return im
    m=Image.new('L',im.size,0);d=ImageDraw.Draw(m)
    for poly in ERASE[k]:d.polygon(poly,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(2));a=im.getchannel('A')
    a=Image.composite(Image.new('L',im.size,0),a,m);im.putalpha(a);return im
def cut(im,k):
    global ses
    from rembg import remove,new_session
    ses=ses or new_session('isnet-general-use')
    c=remove(im,session=ses);a=c.getchannel('A').point(lambda v:0 if v<24 else v);c.putalpha(a)
    x0,y0,x1,y1=a.getbbox();h=round((y1-y0)*{'caronte':.78,'fogg':.5,'passepartout':.5,'kairos':.36,'kronos':.5}.get(k,.62))
    if k in ('fogg','passepartout','kairos','kronos'):# figure larghe (orologio, borse): ritaglio stretto attorno alla testa, così nel dialogo appaiono grandi come le altre
        hb=a.crop((x0,y0,x1,y0+round(h*.35))).getbbox();cx=x0+(hb[0]+hb[2])//2;w=round(h*.95);x0,x1=max(0,cx-w//2),min(c.width,cx+w//2)
    c=c.crop((x0,y0,x1,y0+h))
    return c.resize((round(c.width*420/c.height),420),Image.LANCZOS)
for g,ks in G.items():
    A=os.path.join(R,'art-raw',g)
    for k in ks:
        f=os.path.join(A,k+'.png')
        if not os.path.exists(f):continue
        im=Image.open(f).convert('RGB');im.resize((400,600),Image.LANCZOS).save(os.path.join(D,f'{PRE[g]}_{k}_carta.jpg'),quality=88)
        erase(cut(im,k),k).save(os.path.join(D,f'pt_{k}.png'),optimize=True);print('guida',k)
A=os.path.join(R,'art-raw','inferi')
f=os.path.join(A,'banner.png')
if os.path.exists(f):
    b=Image.open(f).convert('RGB');b.resize((900,600),Image.LANCZOS).save(os.path.join(D,'inf_banner.jpg'),quality=85)
    w=round(b.height*2/3);b.crop((220,0,220+w,b.height)).resize((400,600),Image.LANCZOS).save(os.path.join(D,'inf_discesa_carta.jpg'),quality=88)
for n in range(1,11):
    f=os.path.join(A,f'inf_bg{n}.png')
    if not os.path.exists(f):continue
    im=Image.open(f).convert('RGB');s=min(im.size);x=(im.width-s)//2;y=(im.height-s)//2
    im.crop((x,y,x+s,y+s)).resize((720,720),Image.LANCZOS).save(os.path.join(D,f'bg_inf_{n}.jpg'),quality=85);print('sfondo',n)
