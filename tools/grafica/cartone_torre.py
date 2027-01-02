"""Torre dell'Orologio in stile cartone: art-raw/icons/eventi-torre-x2.jpg -> eventi-torre-cartone.jpg.
Campiture lisce a pochi toni, contorni a inchiostro, colori più vivi, finestre e lampioni più caldi. La geometria non cambia (il quadrante deve combaciare)."""
import cv2,numpy as np
A='art-raw/icons/eventi-torre';im=cv2.imread(A+'-x2.jpg');H,W=im.shape[:2]
# 1. via le texture: smusso che rispetta i bordi
s=cv2.pyrMeanShiftFiltering(cv2.resize(im,(W//2,H//2),interpolation=cv2.INTER_AREA),14,26);s=cv2.resize(s,(W,H),interpolation=cv2.INTER_CUBIC)
for _ in range(5):s=cv2.bilateralFilter(s,11,32,9)
s=cv2.medianBlur(s,7)
# leone, capitelli, balaustra e cornici: meno smusso, sono ciò che fa riconoscere la torre
fine=im.copy()
for _ in range(3):fine=cv2.bilateralFilter(fine,9,26,5)
M=np.zeros((H,W),np.float32)
for x0,y0,x1,y1 in[(622,730,892,885),(470,130,1040,720),(286,1000,410,1095),(1104,1000,1226,1095),(470,2260,660,2400),(860,2260,1040,2400),(190,2260,290,2560),(1220,2260,1330,2560)]:M[y0:y1,x0:x1]=1
M=cv2.GaussianBlur(M,(0,0),8)[...,None];s=(s*(1-M)+fine*M).astype(np.uint8)
# intonaco: una campitura unica, con ombre larghe e morbide al posto delle macchie
hv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV);pl=((hv[...,0]>7)&(hv[...,0]<20)&(hv[...,1]>105)&(hv[...,2]>45)).astype(np.uint8);pl[:int(H*.5)]=0;pl[int(H*.83):,int(W*.1):int(W*.9)]=0
pl=cv2.morphologyEx(cv2.morphologyEx(pl,cv2.MORPH_CLOSE,np.ones((25,25))),cv2.MORPH_OPEN,np.ones((31,31))).astype(np.float32);e=lambda a:cv2.GaussianBlur(a,(0,0),70);w=e(pl)+1e-3
flat=np.dstack([e(s[...,c].astype(np.float32)*pl)/w for c in range(3)]);pm=cv2.GaussianBlur(pl,(0,0),1.5)[...,None];s=(s*(1-pm)+flat*pm).clip(0,255).astype(np.uint8)
# 2. luce a gradini morbidi, colori più vivi
lab=cv2.cvtColor(s,cv2.COLOR_BGR2LAB).astype(np.float32);L=lab[...,0]/255;n=8;q=L*n;f=np.floor(q);t=np.clip((q-f-.5)*5+.5,0,1);t=t*t*(3-2*t);L2=(f+t)/n
sky=np.zeros((H,W),np.float32);hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV);sky[(hsv[...,0]>100)&(hsv[...,0]<140)&(hsv[...,1]>70)]=1;cv2.ellipse(sky,(756,1362),(330,300),0,0,360,0,-1);sky[int(H*.525):]=0;sky=cv2.GaussianBlur(cv2.morphologyEx(sky,cv2.MORPH_OPEN,np.ones((15,15))),(0,0),3)
L=L2*(1-np.maximum(sky,cv2.GaussianBlur(pl,(0,0),2)))+L*np.maximum(sky,cv2.GaussianBlur(pl,(0,0),2));L=np.clip((L-.04)*1.16,0,1)**.9;lab[...,0]=L*255;lab[...,1]=128+(lab[...,1]-128)*(1.45-.35*sky);lab[...,2]=128+(lab[...,2]-128)*(1.45-.4*sky)
# pietra un po' più calda e chiara, ombre verso il blu
o=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32);d=(1-L)[...,None]**2*(1-sky[...,None]);o=o*(1-d*.35)+np.array([96,44,40],np.float32)*d*.35
# 3. contorni a inchiostro: differenza di gaussiane sull'immagine già liscia, due spessori
g=cv2.cvtColor(cv2.bilateralFilter(s,9,40,9),cv2.COLOR_BGR2GRAY).astype(np.float32)/255
def ink(sg,tau,eps,ph):
    a=cv2.GaussianBlur(g,(0,0),sg);b=cv2.GaussianBlur(g,(0,0),sg*1.6);x=a-tau*b;return np.where(x>eps,1,1+np.tanh(ph*(x-eps)))
k=np.minimum(ink(2.6,.985,-.0065,150),ink(1.5,.985,-.011,130));m=(k<.55).astype(np.uint8);c,lb,st,_=cv2.connectedComponentsWithStats(m,connectivity=8);keep=np.isin(lb,np.where(st[:,4]>160)[0][1:] if c>1 else []);k=np.where(cv2.dilate(keep.astype(np.uint8),np.ones((3,3)))>0,k,1);k=cv2.GaussianBlur(k.astype(np.float32),(0,0),.8);k=k*(1-sky)+sky
o=o*k[...,None]+np.array([46,26,30],np.float32)*(1-k[...,None])
def mattoni(cx,cy,rows,w=46,h=19):
    for j in range(rows):
        for i in range(-2,3):
            if abs(i)+abs(j-rows/2)>2.6:continue
            x=int(cx+(i+(j%2)*.5)*w);y=cy+j*h
            if x<6 or x+w>W-6 or pl[y:y+h,max(0,x):x+w].min()<1:continue
            b=o[y+h//2,x+w//2].copy();cv2.rectangle(o,(x,y),(x+w-5,y+h-5),(b*np.array([.78,.74,.86])).tolist(),-1,cv2.LINE_AA);cv2.rectangle(o,(x,y),(x+w-5,y+h-5),(b*.42).tolist(),2,cv2.LINE_AA);cv2.line(o,(x+4,y+3),(x+w-12,y+3),(b*1.22).clip(0,255).tolist(),2,cv2.LINE_AA)
for a in[(120,1640,5),(1400,1740,5),(470,1880,4),(1060,1850,5),(1420,2060,4),(90,2010,4),(760,1960,3)]:mattoni(*a)
# 4. alone dei lampioni
hot=((im[...,2]>225)&(im[...,1]>170)&(im[...,0]<175)).astype(np.float32);hot[:int(H*.8)]=0;h=cv2.GaussianBlur(hot,(0,0),46);h=(h/max(h.max(),1e-3))[...,None];o=o+h*np.array([40,110,190],np.float32)*.6
# stelle disegnate
r=np.random.RandomState(7)
for _ in range(70):
    x,y=r.randint(W),r.randint(int(H*.48))
    if sky[max(0,y-9):y+9,max(0,x-9):x+9].min()>.97:
        z=r.choice([2,2,3,5]);
        if z>3:cv2.line(o,(x-9,y),(x+9,y),(190,230,255),2,cv2.LINE_AA);cv2.line(o,(x,y-9),(x,y+9),(190,230,255),2,cv2.LINE_AA)
        cv2.circle(o,(x,y),int(z),(215,240,255),-1,cv2.LINE_AA)
# 5. pietra crema e colori da cartone
z=np.clip(o,0,255).astype(np.uint8);hh=cv2.cvtColor(z,cv2.COLOR_BGR2HSV).astype(np.float32);st=((1-hh[...,1]/90).clip(0,1)*(hh[...,2]/255)**1.2*(1-sky))[...,None];o=o*(1+.16*st)*(1+st*(np.array([.84,1.0,1.1],np.float32)-1))
hh=cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32);hh[...,1]=np.clip(hh[...,1]*(1.22-.12*sky),0,255);hh[...,2]=np.clip(hh[...,2]*1.07,0,255);o=cv2.cvtColor(hh.astype(np.uint8),cv2.COLOR_HSV2BGR)
cv2.imwrite(A+'-cartone.jpg',np.clip(o,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])
