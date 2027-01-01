"""Disegna le immagini del regalo di Capodanno: docs/img/bg_cap27.jpg (la Valle di notte con i fuochi) e docs/img/fr_y27.webp (cornice 2027).
uso: python3 tools/grafica/capodanno.py"""
import asyncio,base64,io,os
from playwright.async_api import async_playwright
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
src='data:image/jpeg;base64,'+base64.b64encode(open(R+'/docs/img/bg_menu.jpg','rb').read()).decode()
JS=r"""async(src)=>{let a=2027;const R=()=>(a=(a*16807)%2147483647)/2147483647;
const fw=(g,x,y,r,c1,c2,n=54,w=1)=>{g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 const h=g.createRadialGradient(x,y,0,x,y,r*1.15);h.addColorStop(0,c1);h.addColorStop(.1,c1+'77');h.addColorStop(.35,c2+'33');h.addColorStop(1,c2+'00');g.fillStyle=h;g.beginPath();g.arc(x,y,r*1.15,0,7);g.fill();
 for(const k of[1,.62]){const m=Math.round(n*k);for(let i=0;i<m;i++){const t=i/m*6.283+R()*.08,l=r*k*(.7+R()*.3),x1=x+Math.cos(t)*l*.25,y1=y+Math.sin(t)*l*.25,x2=x+Math.cos(t)*l,y2=y+Math.sin(t)*l+l*.1,q=g.createLinearGradient(x1,y1,x2,y2);
  q.addColorStop(0,c2+'00');q.addColorStop(.6,c2+'cc');q.addColorStop(1,c1);g.strokeStyle=q;g.lineWidth=(k===1?2.1:1.6)*w;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(x+Math.cos(t)*l*.7,y+Math.sin(t)*l*.7,x2,y2);g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(x2,y2,1.3*w,0,7);g.fill();g.fillStyle=c1+'66';g.beginPath();g.arc(x2,y2,3.4*w,0,7);g.fill()}}
 g.restore()};
/* sfondo */
const im=new Image();im.src=src;await im.decode();const B=document.createElement('canvas');B.width=B.height=720;const b=B.getContext('2d');
b.filter='brightness(.98) saturate(1.1) contrast(1.12)';b.drawImage(im,0,40,720,720,0,0,720,720);b.filter='none';
b.globalCompositeOperation='multiply';let q=b.createLinearGradient(0,0,0,720);q.addColorStop(0,'#1a2470');q.addColorStop(.5,'#4a4aa8');q.addColorStop(1,'#5a4a9a');b.fillStyle=q;b.fillRect(0,0,720,720);
/* luci: i cristalli e la porta restano accesi */
b.globalCompositeOperation='lighter';for(const[x,y,r,c]of[[110,545,95,'#4aa0ff'],[605,555,95,'#a06aff'],[490,660,90,'#5ab0ff'],[362,500,70,'#ffcf7a']]){q=b.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c+'70');q.addColorStop(1,c+'00');b.fillStyle=q;b.fillRect(x-r,y-r,2*r,2*r)}
for(let i=0;i<120;i++){b.fillStyle=`rgba(255,255,255,${.25+R()*.6})`;b.beginPath();b.arc(R()*720,R()*330,.5+R()*1.2,0,7);b.fill()}
b.globalCompositeOperation='source-over';
fw(b,160,160,138,'#ffe9a0','#ffb020',64);fw(b,572,138,122,'#ffc0e8','#ff3a9a',58);fw(b,375,78,66,'#d0f4ff','#38a8ff',44);fw(b,655,318,56,'#d8ffd0','#3ad45a',40);fw(b,62,348,52,'#f0d0ff','#a050ff',38);
/* cornice: raggio interno = 0,1875 del lato (vedi .avf) */
const C=document.createElement('canvas');C.width=C.height=768;const g=C.getContext('2d'),O=384,r0=144;
fw(g,O-148,O-150,120,'#ffe9a0','#ff9a1a',34,1.5);fw(g,O+152,O-146,112,'#ffc8ec','#ff3a9a',32,1.5);fw(g,O-172,O+96,82,'#d0f4ff','#38a8ff',26,1.5);fw(g,O+176,O+70,70,'#d8ffd0','#3ad45a',22,1.5);
g.globalCompositeOperation='destination-out';g.beginPath();g.arc(O,O,r0,0,7);g.fill();g.globalCompositeOperation='source-over';
q=g.createLinearGradient(O-170,O-170,O+170,O+170);q.addColorStop(0,'#fff6c8');q.addColorStop(.3,'#f0b63a');q.addColorStop(.52,'#8a4e10');q.addColorStop(.72,'#ffd76a');q.addColorStop(1,'#a8661a');
g.lineWidth=36;g.strokeStyle='#2a1405';g.beginPath();g.arc(O,O,r0+13,0,7);g.stroke();g.lineWidth=28;g.strokeStyle=q;g.beginPath();g.arc(O,O,r0+13,0,7);g.stroke();g.lineWidth=8;g.strokeStyle='#16205a';g.beginPath();g.arc(O,O,r0+13,0,7);g.stroke();
for(let i=0;i<12;i++){const t=i/12*6.283-Math.PI/2,x=O+Math.cos(t)*(r0+13),y=O+Math.sin(t)*(r0+13);q=g.createRadialGradient(x-3,y-3,1,x,y,11);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ffe08a');q.addColorStop(1,'#b06a12');g.fillStyle=q;g.beginPath();g.arc(x,y,10,0,7);g.fill()}
/* targa */
const y0=O-r0-20;g.fillStyle='#2a1405';const P=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};P(O-82,y0-33,164,66,26);q=g.createLinearGradient(0,y0-30,0,y0+30);q.addColorStop(0,'#fff3b0');q.addColorStop(.5,'#f2b632');q.addColorStop(1,'#a8661a');g.fillStyle=q;P(O-77,y0-28,154,56,22);g.fillStyle='#1a1550';P(O-70,y0-21,140,42,16);
g.font='900 42px Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe9a0';g.fillText('2027',O,y0+3);
return[B.toDataURL('image/png'),C.toDataURL('image/png')]}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page();o=await pg.evaluate(JS,src);I=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))) for x in o]
    I[0].convert('RGB').save(R+'/docs/img/bg_cap27.jpg',quality=86);I[1].resize((384,384),Image.LANCZOS).save(R+'/docs/img/fr_y27.webp',quality=90);await b.close()
asyncio.run(m())
