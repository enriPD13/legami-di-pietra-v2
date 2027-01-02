"""Posa le tappe sulle strade disegnate delle mappe (pagina Missione) -> src/mappe_dati.js.
Per ogni mappa: riconosce le strade dal colore, sceglie il taglio dello schermo (61% della larghezza) e il percorso più «su strada» dal basso all'alto,
distribuisce le tappe lungo il percorso. Le correzioni a mano stanno in MANO: {mappa: [[x,y],…]} in % dell'immagine; il sentiero si ricalcola comunque sulle strade.
Uso: python3 tools/grafica/tappe_mappe.py [foglio.png nomi…] (con i nomi disegna solo un foglio di controllo)."""
import numpy as np,json,sys,os,glob
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage
from skimage.graph import route_through_array,MCP_Geometric
W,H=180,208;VW=.61
HAND='tools/grafica/tappe_mano.json'
MANO=json.load(open(HAND)) if os.path.exists(HAND) else {}
IMGF=lambda n:'docs/img/'+('bg_map' if n.startswith('bg_map') else n)+'.jpg'
def cost(name):
    im=np.asarray(Image.open(IMGF(name)).convert('RGB').resize((W*2,H*2),Image.LANCZOS)).astype(float)
    r,g,b=im[...,0],im[...,1],im[...,2];mx=im.max(2);mn=im.min(2);s=(mx-mn)/np.maximum(mx,1)
    road=(mx>168)&(r>=g-4)&(g>b+8)&(s>.12)&(s<.62)
    thick=ndimage.binary_opening(road,iterations=9);thin=road&~ndimage.binary_dilation(thick,iterations=3)
    thin=ndimage.binary_opening(thin,iterations=1);lab,k=ndimage.label(ndimage.binary_dilation(thin,iterations=1));sz=ndimage.sum(thin,lab,range(1,k+1));thin&=np.isin(lab,[i+1 for i,q in enumerate(sz) if q>260])
    m=thin.reshape(H,2,W,2).mean((1,3))
    return np.where(m>.45,1,np.where(m>.15,2.2,9)).astype(float)
def route(c,a,b):return route_through_array(c,a,b,fully_connected=True,geometric=True)
def auto(c,n):
    best=None
    for cx in np.linspace(VW/2,1-VW/2,9):
        x0=int((cx-VW/2+.07)*W);x1=int((cx+VW/2-.07)*W);d=np.full_like(c,-1);y0=int(.125*H);y1=int(.895*H);d[y0:y1,x0:x1]=c[y0:y1,x0:x1]
        M=MCP_Geometric(d);st=[(y1-1-k,x) for k in range(0,6,2) for x in range(x0,x1,3)];C,_=M.find_costs(st);en=[(y0+k,x) for k in range(0,10,3) for x in range(x0,x1,2)];e=min(en,key=lambda q:C[q]);v=C[e]*(1+.12*abs(cx-.5))
        if best is None or v<best[0]:best=(v,cx,M.traceback(e))
    v,cx,p=best;p=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    return cx,[tuple(int(np.interp(t,L,p[:,k])) for k in(0,1)) for t in np.linspace(0,L[-1],n)]
def simp(p,e=1.1):
    p=np.array(p,float)
    def f(a,b):
        if b<=a+1:return[]
        d=p[b]-p[a];q=p[a+1:b]-p[a];t=abs(d[0]*q[:,1]-d[1]*q[:,0])/max(np.hypot(*d),1e-6);i=t.argmax()
        return f(a,a+1+i)+[a+1+i]+f(a+1+i,b) if t[i]>e else[]
    return[p[i] for i in f(0,len(p)-1)]
def snap(c,y,x,boss,r=5):
    if boss:return y,x
    b=(1e9,y,x)
    for j in range(max(0,y-r),min(H,y+r+1)):
        for i in range(max(0,x-r),min(W,x+r+1)):
            d=np.hypot(j-y,i-x)
            if c[j,i]==1 and d<=r and d<b[0]:b=(d,j,i)
    return b[1],b[2]
def one(name,n):
    iw,ih=Image.open(IMGF(name)).size;ar=iw/ih;VW=.61*.8675/ar
    c=cost(name);h=MANO.get(name)
    if h:
        P=[snap(c,min(H-1,int(y/100*H)),min(W-1,int(x/100*W)),k==len(h)-1) for k,(x,y) in enumerate(h)];xs=[x for x,y in h];cx=np.clip((min(xs)+max(xs))/200,VW/2,1-VW/2)
    else:cx,P=auto(c,n)
    a=int(max(0,cx-VW/2+.03)*W);b=int(min(1,cx+VW/2-.03)*W);c=np.where(c==9,5,c);c[:,:a]=-1;c[:,b:]=-1;c[:int(.05*H)]=-1;c[int(.96*H):]=-1
    pc=lambda q:[round(q[1]/W*100,1),round(q[0]/H*100,1)]
    R=[[pc(q) for q in simp(route(c,a,b)[0])] for a,b in zip(P,P[1:])]
    return dict(**({'a':round(ar,3)} if abs(ar-.8675)>.01 else {}),c=round(float(cx)*100,1),p=[pc(q) for q in P],r=R),c
def sheet(out,names,res):
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17);o=Image.new('RGB',(4*400,-(-len(names)//4)*466),'black')
    for i,nm in enumerate(names):
        im=Image.open(IMGF(nm)).convert('RGB').resize((400,461));d=ImageDraw.Draw(im,'RGBA');q=res[nm];X=lambda p:(p[0]*4,p[1]*4.61)
        l=(q['c']/100-VW/2)*400;d.rectangle([0,0,l,461],fill=(0,0,0,120));d.rectangle([l+VW*400,0,400,461],fill=(0,0,0,120))
        for k in range(1,10):
            d.line([k*40,0,k*40,461],fill=(255,255,255,45));d.line([0,k*46.1,400,k*46.1],fill=(255,255,255,45))
        for a,b,m in zip(q['p'],q['p'][1:],q['r']):d.line([X(a),*map(X,m),X(b)],fill=(255,0,200,255),width=4)
        for k,p in enumerate(q['p']):
            x,y=X(p);z=19 if k<len(q['p'])-1 else 26;d.ellipse([x-z,y-z,x+z,y+z],fill=(255,120,0,190),outline='white');d.text((x,y),str(k+1),font=F,fill='white',anchor='mm')
        d.text((5,3),nm[4:],font=F,fill='white',stroke_width=3,stroke_fill='black');o.paste(im,(i%4*400,i//4*466))
    o.save(out)
if __name__=='__main__':
    al=[f'map_c{i:02d}' for i in range(4,105)]+['map_roma','map_egitto','map_grecia','map_sengoku','map_anime','map_heroes','map_neon','map_orbit','map_xm','map_c01','map_c02','map_c03','map_ktasso']
    a=sys.argv[1:];nm=a[1:] or al;res={m:one(m,len(MANO.get(m,[])) or 7)[0] for m in nm}
    if a:sheet(a[0],nm,res)
    else:
        open('src/mappe_dati.js','w').write('/* generato da tools/grafica/tappe_mappe.py: taglio (c), tappe (p) e sentiero (r) in % dell\'immagine */\nconst MAP_DT='+json.dumps(res,separators=(',',':')).replace('"','')+';\n');print(len(res),os.path.getsize('src/mappe_dati.js'))
