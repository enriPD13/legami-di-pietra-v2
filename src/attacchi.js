/* ================= EFFETTI D'ATTACCO (dic 2026) =================
   Ogni attacco di eroine e reclute mostra uno di tre effetti della sua classe, scelto a caso, colorato con l'elemento:
     Guerriero: fendente, croce di tagli, impatto a terra      Mago: fulmine, sfera esplosiva, cerchio runico
     Arciere:  freccia, pioggia di frecce, bomba               Ladro: pugnalate rapide, shuriken, colpo ninja dall'ombra
   I boss usano gli stessi effetti in versione «esagerata» (×1,8, più lunghi e con alone), scelti in base al loro elemento,
   sull'eroina colpita. Disegnati sul canvas, nessuna immagine. Riduci movimento: solo l'impatto, senza scie. */
let AFX=[];
const afxRM=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const AFX_KIND={1:['slash','cross','quake'],2:['bolt','orb','rune'],3:['arrow','rain','bomb'],4:['stab','shuriken','ninja']};
const AFX_EL={fire:['quake','orb','bomb'],water:['rune','bolt','rain'],earth:['cross','quake','arrow'],light:['bolt','slash','shuriken']};
function afxAdd(kind,sx,sy,tx,ty,el,big){const E=EL[el]||EL.light;AFX.push({k:kind,sx,sy,tx,ty,c:E.c,l:E.l,d:E.d,t:0,T:(big?1.6:1)*(kind==='rain'||kind==='stab'?34:26),S:big?1.8:1,big:!!big,r:Math.random()*6.28})}
/* eroina → nemico */
function afxHero(u,f){if(!u||!f)return;const cls=u.h&&u.h.cls||1,L=AFX_KIND[cls]||AFX_KIND[1],k=L[Math.random()*L.length|0];
 afxAdd(k,u.pos[0]+30,u.pos[1]-55,f.x,f.y-f.h*.5,u.el,0)}
/* boss → eroina */
function afxBoss(f){const tg=TEAM.filter(u=>u.pos);if(!tg.length)return;const u=tg[Math.random()*tg.length|0],el=f.el||(f.weak?ELS.find(e=>e!==f.weak):'fire')||'fire',L=AFX_EL[el]||AFX_EL.fire;
 afxAdd(L[Math.random()*L.length|0],f.x-20,f.y-f.h*.55,u.pos[0],u.pos[1]-50,el,1)}
const ease=p=>1-Math.pow(1-p,3);
function afxGlow(c,b){ctx.shadowColor=c;ctx.shadowBlur=b}
function drawAtkFx(){if(!AFX.length)return;const rm=afxRM();ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 AFX=AFX.filter(a=>{a.t++;const p=a.t/a.T;if(p>=1)return false;const S=a.S*1.25,{tx,ty,sx,sy}=a,fly=Math.min(1,p/.45),hit=Math.max(0,(p-.4)/.6),al=1-Math.max(0,(p-.7)/.3);
  ctx.globalAlpha=al;afxGlow(a.c,a.big?30:18);
  if(hit>0&&!a.hb){a.hb=1;burst(tx,ty,a.c,a.big?30:14,a.big?9:6);burst(tx,ty,a.l,a.big?14:6,a.big?6:4)}
  if(hit>0&&hit<.5){ctx.fillStyle=a.l;ctx.globalAlpha=al*(.5-hit)*1.2;ctx.beginPath();ctx.arc(tx,ty,(a.big?70:42)*ease(hit*2),0,7);ctx.fill();ctx.globalAlpha=al}
  const impact=(r,w)=>{ctx.strokeStyle=a.l;ctx.lineWidth=w*S;ctx.beginPath();ctx.arc(tx,ty,r*S*ease(hit),0,7);ctx.stroke()};
  const proj=(draw)=>{if(rm||fly>=1)return;const x=sx+(tx-sx)*ease(fly),y=sy+(ty-sy)*ease(fly)-Math.sin(fly*Math.PI)*(a.k==='bomb'?70:a.k==='arrow'?18:0);ctx.save();draw(x,y,Math.atan2(ty-sy,tx-sx));ctx.restore()};
  switch(a.k){
   case'slash':{const q=ease(Math.min(1,p/.5));ctx.strokeStyle=a.l;ctx.lineWidth=(10-8*p)*S;ctx.beginPath();ctx.arc(tx-30*S,ty+30*S,62*S,-1.9,-1.9+2.2*q);ctx.stroke();ctx.strokeStyle=a.c;ctx.lineWidth=(4-3*p)*S;ctx.stroke();break}
   case'cross':{const q=ease(Math.min(1,p/.45));[[-1,1],[1,1]].forEach(([dx],i)=>{const qq=Math.max(0,Math.min(1,q*2-i*.6));ctx.strokeStyle=i?a.c:a.l;ctx.lineWidth=(9-7*p)*S;ctx.beginPath();ctx.moveTo(tx-48*S*dx,ty-48*S);ctx.lineTo(tx-48*S*dx+96*S*dx*qq,ty-48*S+96*S*qq);ctx.stroke()});break}
   case'quake':{const gy=ty+40*S;ctx.strokeStyle=a.c;ctx.lineWidth=5*S*(1-p);ctx.beginPath();ctx.ellipse(tx,gy,90*S*ease(p),22*S*ease(p),0,0,7);ctx.stroke();ctx.fillStyle=a.l;for(let i=0;i<7;i++){const ang=a.r+i*.9,d=60*S*ease(p);ctx.fillRect(tx+Math.cos(ang)*d,gy-Math.abs(Math.sin(ang))*40*S*Math.sin(p*Math.PI),6*S,6*S)}impact(40,6);break}
   case'bolt':{if(p<.6){ctx.strokeStyle=a.l;ctx.lineWidth=(a.big?14:7)*(1-p*.8);ctx.beginPath();let x=tx+(Math.random()-.5)*20,y=ty-220*S;ctx.moveTo(x,y);for(let i=1;i<=8;i++){x=tx+(Math.random()-.5)*36*S*(1-i/8);y=ty-220*S+i*220*S/8;ctx.lineTo(x,y)}ctx.stroke();ctx.strokeStyle=a.c;ctx.lineWidth*=0.45;ctx.stroke()}impact(46,5);break}
   case'orb':{proj((x,y)=>{ctx.fillStyle=a.c;ctx.beginPath();ctx.arc(x,y,12*S,0,7);ctx.fill();ctx.fillStyle=a.l;ctx.beginPath();ctx.arc(x,y,6*S,0,7);ctx.fill()});if(fly>=1){ctx.fillStyle=a.c;ctx.globalAlpha=al*.55;ctx.beginPath();ctx.arc(tx,ty,58*S*ease(hit),0,7);ctx.fill();ctx.globalAlpha=al;impact(64,4)}break}
   case'rune':{const R=54*S;ctx.strokeStyle=a.c;ctx.lineWidth=3*S;ctx.save();ctx.translate(tx,ty+30*S);ctx.scale(1,.38);ctx.rotate(a.r+p*4);ctx.beginPath();ctx.arc(0,0,R*ease(Math.min(1,p*2)),0,7);ctx.stroke();ctx.beginPath();for(let i=0;i<6;i++){const g=i*Math.PI/3;ctx.lineTo(Math.cos(g)*R,Math.sin(g)*R)}ctx.closePath();ctx.stroke();ctx.restore();if(p>.35){ctx.fillStyle=a.l;ctx.globalAlpha=al*(1-hit)*.8;ctx.fillRect(tx-10*S,ty-160*S*hit,20*S,190*S*hit)}break}
   case'arrow':{proj((x,y,ang)=>{ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle=a.l;ctx.lineWidth=3*S;ctx.beginPath();ctx.moveTo(-34*S,0);ctx.lineTo(10*S,0);ctx.stroke();ctx.fillStyle=a.c;ctx.beginPath();ctx.moveTo(16*S,0);ctx.lineTo(4*S,-6*S);ctx.lineTo(4*S,6*S);ctx.fill();});if(fly>=1)impact(34,4);break}
   case'rain':{for(let i=0;i<6;i++){const q=Math.max(0,Math.min(1,p*1.6-i*.1)),x=tx+(i-2.5)*16*S,y=ty-140*S+150*S*ease(q);if(q<=0||q>=1)continue;ctx.strokeStyle=a.l;ctx.lineWidth=2.5*S;ctx.beginPath();ctx.moveTo(x,y-26*S);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=a.c;ctx.beginPath();ctx.moveTo(x,y+7*S);ctx.lineTo(x-4*S,y-2*S);ctx.lineTo(x+4*S,y-2*S);ctx.fill()}if(p>.6)impact(42,3);break}
   case'bomb':{proj((x,y)=>{ctx.fillStyle='#222';ctx.beginPath();ctx.arc(x,y,10*S,0,7);ctx.fill();ctx.fillStyle=a.l;ctx.beginPath();ctx.arc(x+7*S,y-9*S,3*S+Math.random()*2,0,7);ctx.fill()});if(fly>=1){const r=70*S*ease(hit);ctx.fillStyle=a.l;ctx.globalAlpha=al*(1-hit);ctx.beginPath();ctx.arc(tx,ty,r*.6,0,7);ctx.fill();ctx.fillStyle=a.c;ctx.globalAlpha=al*(1-hit)*.7;ctx.beginPath();for(let i=0;i<14;i++){const g=a.r+i*Math.PI/7,rr=i%2?r:r*.55;ctx.lineTo(tx+Math.cos(g)*rr,ty+Math.sin(g)*rr)}ctx.fill()}break}
   case'stab':{for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,p*2-i*.35));if(q<=0||q>=1)continue;const g=a.r+i*2.1,dx=Math.cos(g)*44*S,dy=Math.sin(g)*44*S;ctx.strokeStyle=i%2?a.c:a.l;ctx.lineWidth=(6-5*q)*S;ctx.beginPath();ctx.moveTo(tx-dx*(1-q),ty-dy*(1-q));ctx.lineTo(tx+dx*q*.4,ty+dy*q*.4);ctx.stroke()}break}
   case'shuriken':{proj((x,y)=>{ctx.translate(x,y);ctx.rotate(a.t*.6);ctx.fillStyle=a.l;ctx.beginPath();for(let i=0;i<8;i++){const g=i*Math.PI/4,rr=i%2?4*S:14*S;ctx.lineTo(Math.cos(g)*rr,Math.sin(g)*rr)}ctx.fill();ctx.fillStyle=a.d;ctx.beginPath();ctx.arc(0,0,2.5*S,0,7);ctx.fill();});if(fly>=1)impact(30,3);break}
   case'ninja':{if(p<.5){ctx.fillStyle='#000';ctx.globalAlpha=al*.45*(1-p*2);ctx.beginPath();ctx.ellipse(tx,ty+36*S,40*S,10*S,0,0,7);ctx.fill();ctx.globalAlpha=al}const q=ease(Math.max(0,(p-.25)/.5));if(q>0&&q<1){ctx.strokeStyle=a.l;ctx.lineWidth=7*S*(1-q);ctx.beginPath();ctx.moveTo(tx+60*S,ty-50*S);ctx.lineTo(tx+60*S-120*S*q,ty-50*S+100*S*q);ctx.stroke();ctx.strokeStyle=a.c;ctx.lineWidth=3*S*(1-q);ctx.stroke()}if(p>.5)impact(36,3);break}
  }
  ctx.globalAlpha=1;ctx.shadowBlur=0;return true});
 ctx.restore()}
