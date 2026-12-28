"""Guide della Porta degli Inferi: art-raw/inferi/<k>.png (2:3) ->
   docs/img/pt_<k>.png  scontornato (rembg isnet) a mezzo busto per i dialoghi
   docs/img/inf_<k>_carta.jpg 400x600 per la carta speciale; banner.png -> inf_banner.jpg (sfondo della torre) + inf_discesa_carta.jpg"""
import os
from PIL import Image
from rembg import remove,new_session
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));A=os.path.join(R,'art-raw','inferi');D=os.path.join(R,'docs','img')
s=new_session('isnet-general-use')
for k in ['dante','virgilio','caronte']:
    im=Image.open(os.path.join(A,k+'.png')).convert('RGB')
    im.resize((400,600),Image.LANCZOS).save(os.path.join(D,f'inf_{k}_carta.jpg'),quality=88)
    c=remove(im,session=s);a=c.getchannel('A').point(lambda v:0 if v<24 else v);c.putalpha(a)
    x0,y0,x1,y1=a.getbbox();h=round((y1-y0)*(.78 if k=='caronte' else .62));c=c.crop((x0,y0,x1,y0+h))
    sc=420/c.height;c=c.resize((round(c.width*sc),420),Image.LANCZOS);c.save(os.path.join(D,f'pt_{k}.png'),optimize=True);print(k,c.size)
b=Image.open(os.path.join(A,'banner.png')).convert('RGB')
b.resize((900,600),Image.LANCZOS).save(os.path.join(D,'inf_banner.jpg'),quality=85)
w=round(b.height*2/3);x=220;b.crop((x,0,x+w,b.height)).resize((400,600),Image.LANCZOS).save(os.path.join(D,'inf_discesa_carta.jpg'),quality=88);print('banner')
