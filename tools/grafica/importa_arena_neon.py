"""Icone al neon della barra dell'Arena: art-raw/icons/arena-neon.png (4 in fila, bianco su nero) -> maschera unica (luminosita' = trasparenza)
incorporata in src/style.css (tra i segni arnx:), cosi' non serve un file in piu'. Il colore lo da' il CSS."""
import numpy as np,io,base64,re
from PIL import Image
a=np.asarray(Image.open('art-raw/icons/arena-neon.png').convert('L')).astype(float);H,W=a.shape;a=np.clip((a-24)/(235-24),0,1)*255
C=132;out=Image.new('L',(C*4,C));S=max(0,0);box=[]
for i in range(4):
    c=a[:,W*i//4:W*(i+1)//4];ys,xs=np.where(c>60);box.append((c,xs.min()-2,xs.max()+3,ys.min()-2,ys.max()+3))
k=(C-8)/max(max(x1-x0,y1-y0) for _,x0,x1,y0,y1 in box)
for i,(c,x0,x1,y0,y1) in enumerate(box):
    q=Image.fromarray(c[max(0,y0):y1,max(0,x0):x1].astype('uint8'));q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);out.paste(q,(i*C+(C-q.width)//2,(C-q.height)//2))
im=Image.new('RGBA',out.size,(255,255,255,0));im.putalpha(out);b=io.BytesIO();im.save(b,'WEBP',lossless=True,method=6);print(len(b.getvalue()),'byte')
u='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();p='src/style.css';s=open(p).read();r=f'/*arnx:*/:root{{--arnx:url({u})}}/*:arnx*/'
s=re.sub(r'/\*arnx:\*/.*?/\*:arnx\*/',lambda m:r,s,flags=re.S) if '/*arnx:*/' in s else s+r+'\n';open(p,'w').write(s)
