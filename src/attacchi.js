/* ================= EFFETTI D'ATTACCO (dic 2026) =================
   Ogni attacco di eroine e reclute mostra uno di tre effetti della sua classe, scelto a caso, colorato con l'elemento:
     Guerriero: fendente, croce di tagli, impatto a terra      Mago: fulmine, sfera esplosiva, cerchio runico
     Arciere:  freccia, pioggia di frecce, bomba               Ladro: pugnalate rapide, shuriken, colpo ninja dall'ombra
   I boss usano gli stessi effetti in versione «esagerata» (×1,8, più lunghi e con alone), scelti in base al loro elemento,
   sull'eroina colpita. Disegnati sul canvas, nessuna immagine. Riduci movimento: solo l'impatto, senza scie. */
let AFX=[],AFX_DARK=0,AFX_SLOW=0;
const afxRM=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const AFX_KIND={1:['slash','cross','quake'],2:['bolt','orb','rune'],3:['arrow','rain','bomb'],4:['stab','shuriken','ninja']};
const AFX_EL={fire:['quake','orb','bomb'],water:['rune','bolt','rain'],earth:['cross','quake','arrow'],light:['bolt','slash','shuriken']};
function afxAdd(kind,sx,sy,tx,ty,el,big,o={}){const E=EL[el]||EL.light;AFX.push({k:kind,sx,sy,tx,ty,c:E.c,l:E.l,d:E.d,t:0,w:o.w||0,T:(o.T||1)*(big?1.6:1)*(kind==='rain'||kind==='stab'?34:26),S:o.S||(big?1.8:1),big:!!big,r:Math.random()*6.28,ang:o.ang||0})}
/* eroina → nemico */
/* n = gemme collegate di quel colore: più gemme, effetto più grande e ricco
   1-5 normale · 6-8 grande + bagliore · 9-11 enorme + secondo colpo + scossa · 12+ massimo + aura, terzo colpo, lampo */
function afxHero(u,f,n){if(!u||!f)return;const cls=u.h&&u.h.cls||1,L=AFX_KIND[cls]||AFX_KIND[1],pick=()=>L[Math.random()*L.length|0],k=pick(),
 lv=!n||n<6?0:n<9?1:n<12?2:3,S=[1,1.3,1.6,2][lv],sx=u.pos[0]+30,sy=u.pos[1]-55,tx=f.x,ty=f.y-f.h*.5;
 afxAdd(k,sx,sy,tx,ty,u.el,0,{S});
 if(lv>=1)afxAdd('ring',tx,ty,tx,ty,u.el,0,{w:8,S:.7+lv*.3});
 if(lv>=2){const k2=L.find(x=>x!==k)||k;afxAdd(k2,sx,sy,tx,ty,u.el,0,{w:6,S:S*.8});if(typeof shake!=='undefined')shake=Math.max(shake,lv*4)}
 if(lv>=3){afxAdd('aura',u.pos[0],u.pos[1]-50,u.pos[0],u.pos[1]-50,u.el,0,{S:.9,T:1.6});afxAdd(pick(),sx,sy,tx,ty,u.el,0,{w:12,S:1.4});if(!afxRM())setTimeout(()=>{afxWhite=Math.max(afxWhite,.45)},260)}}
/* boss → eroina */
function afxBoss(f){const tg=TEAM.filter(u=>u.pos);if(!tg.length)return;const u=tg[Math.random()*tg.length|0],el=f.el||(f.weak?ELS.find(e=>e!==f.weak):'fire')||'fire',L=AFX_EL[el]||AFX_EL.fire;
 afxAdd(L[Math.random()*L.length|0],f.x-20,f.y-f.h*.55,u.pos[0],u.pos[1]-50,el,1)}
const ease=p=>1-Math.pow(1-p,3);
function afxGlow(c,b){ctx.shadowColor=c;ctx.shadowBlur=b}
function drawAtkFx(){if(!AFX.length)return;const rm=afxRM();if(AFX_SLOW>0)AFX_SLOW--;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 if(AFX_DARK>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(5,0,15,${Math.min(.62,AFX_DARK/12*.62)})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore();AFX_DARK--}
 AFX=AFX.filter(a=>{if(a.w>0){a.w--;return true}a.t+=AFX_SLOW>0?.35:1;const p=a.t/a.T;if(p>=1)return false;const S=a.S*1.25,{tx,ty,sx,sy}=a,fly=Math.min(1,p/.45),hit=Math.max(0,(p-.4)/.6),al=1-Math.max(0,(p-.7)/.3);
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
   case'aura':{const q=Math.sin(p*Math.PI);ctx.fillStyle=a.c;ctx.globalAlpha=al*.35*q;ctx.beginPath();ctx.ellipse(tx,ty,48*S,70*S,0,0,7);ctx.fill();ctx.strokeStyle=a.l;ctx.lineWidth=4*S;ctx.globalAlpha=al*q;ctx.beginPath();ctx.ellipse(tx,ty,(48+10*p)*S,(70+14*p)*S,0,0,7);ctx.stroke();for(let i=0;i<6;i++){const g=a.r+i*1.05,yy=ty+40*S-90*S*((p+i/6)%1);ctx.fillStyle=a.l;ctx.fillRect(tx+Math.cos(g)*38*S,yy,4*S,10*S)}break}
   case'heal':{for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,p*1.5-i*.2));ctx.strokeStyle=i%2?'#8dffb0':'#d4ffd0';ctx.lineWidth=4*S*(1-q);ctx.globalAlpha=al*(1-q);ctx.save();ctx.translate(tx,ty+40*S-90*S*q);ctx.scale(1,.35);ctx.beginPath();ctx.arc(0,0,40*S,0,7);ctx.stroke();ctx.restore()}ctx.globalAlpha=al;ctx.fillStyle='#8dffb0';ctx.font=`900 ${22*S|0}px Nunito`;ctx.fillText('+',tx+20*S,ty-30*S-40*S*p);break}
   case'dome':{const q=ease(Math.min(1,p/.4));ctx.strokeStyle=a.l;ctx.lineWidth=6*S*(1-p*.6);ctx.fillStyle=a.c;ctx.globalAlpha=al*.18;ctx.beginPath();ctx.ellipse(tx,ty+40,170*S*q,130*S*q,0,Math.PI,0);ctx.fill();ctx.globalAlpha=al;ctx.beginPath();ctx.ellipse(tx,ty+40,170*S*q,130*S*q,0,Math.PI,0);ctx.stroke();break}
   case'beam':{const q=ease(Math.min(1,p/.35)),x0=sx,dr=tx<sx?-1:1,len=(Math.abs(tx-sx)+260)*q;ctx.save();ctx.translate(x0,ty);ctx.scale(dr,1);ctx.rotate(a.ang);ctx.fillStyle=a.c;ctx.globalAlpha=al*.55;ctx.fillRect(0,-22*S*(1-p*.5),len,44*S*(1-p*.5));ctx.fillStyle=a.l;ctx.globalAlpha=al;ctx.fillRect(0,-8*S*(1-p*.5),len,16*S*(1-p*.5));ctx.restore();break}
   case'pillar':{const q=ease(Math.min(1,p/.3)),w=34*S*(1-p*.6);ctx.fillStyle=a.c;ctx.globalAlpha=al*.6;ctx.fillRect(tx-w,ty+50*S-320*S*q,w*2,320*S*q);ctx.fillStyle=a.l;ctx.globalAlpha=al;ctx.fillRect(tx-w*.35,ty+50*S-320*S*q,w*.7,320*S*q);break}
   case'meteor':{if(fly<1){const x=tx+140*S*(1-ease(fly)),y=ty-300*S*(1-ease(fly));ctx.fillStyle=a.c;ctx.globalAlpha=al*.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+90*S,y-160*S);ctx.lineTo(x+60*S,y-170*S);ctx.fill();ctx.globalAlpha=al;ctx.fillStyle=a.l;ctx.beginPath();ctx.arc(x,y,16*S,0,7);ctx.fill()}else impact(80,8);break}
   case'ring':{for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,p*1.4-i*.15));ctx.strokeStyle=i%2?a.c:a.l;ctx.lineWidth=(10-8*q)*S;ctx.globalAlpha=al*(1-q);ctx.beginPath();ctx.arc(tx,ty,110*S*ease(q),0,7);ctx.stroke()}break}
   case'spin':{ctx.save();ctx.translate(tx,ty);ctx.rotate(a.r+p*14);for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.strokeStyle=i%2?a.c:a.l;ctx.lineWidth=7*S*(1-p);ctx.beginPath();ctx.arc(0,0,58*S,0,1.1);ctx.stroke()}ctx.restore();break}
   case'wave':{const x=sx+(tx-sx+(tx<sx?-200:200))*ease(p);ctx.fillStyle=a.c;ctx.globalAlpha=al*.45;ctx.beginPath();ctx.ellipse(x,ty+30*S,36*S,120*S*(1-p*.4),0,0,7);ctx.fill();ctx.strokeStyle=a.l;ctx.lineWidth=6*S;ctx.globalAlpha=al;ctx.beginPath();ctx.ellipse(x,ty+30*S,36*S,120*S*(1-p*.4),0,-1.4,1.4);ctx.stroke();break}
  }
  ctx.globalAlpha=1;ctx.shadowBlur=0;return true});
 ctx.restore()}

/* ---- Mosse Supreme: dopo l'immagine, un colpo spettacolare (< 1 s) scelto a caso tra 10 della classe ----
   schermo che si oscura, rallentatore sull'impatto, lampo bianco e scossa forte. Ogni ricetta: [tipo, attesa in frame, bersaglio, scala]
   bersaglio: f = nemico principale, a = tutti i nemici, r = un nemico a caso (ripetuto) */
const SUPFX={
 1:[[['slash',0,'f',2.6],['slash',5,'f',2.2],['ring',9,'f',1.4]],[['cross',0,'a',2],['quake',6,'f',2.2]],[['meteor',0,'f',2.2],['quake',10,'f',2.4]],[['wave',0,'a',1.6],['slash',8,'a',1.8]],[['spin',0,'f',2.4],['spin',4,'f',1.8],['ring',10,'f',1.2]],
    [['slash',0,'r',1.8],['slash',3,'r',1.8],['slash',6,'r',1.8],['cross',9,'f',2.4]],[['pillar',0,'a',1.4],['quake',6,'a',1.6]],[['beam',0,'f',1.8],['cross',7,'f',2.2]],[['quake',0,'f',2.6],['ring',4,'f',1.6],['ring',9,'f',1.2]],[['rain',0,'a',1.8],['slash',8,'f',2.6]]],
 2:[[['bolt',0,'a',2.2],['bolt',5,'a',2],['ring',9,'f',1.4]],[['orb',0,'f',2.6],['ring',10,'f',1.6]],[['rune',0,'a',2],['pillar',6,'a',1.4]],[['meteor',0,'r',1.8],['meteor',4,'r',1.8],['meteor',8,'r',1.8]],[['beam',0,'f',2.4],['bolt',6,'f',2.4]],
    [['pillar',0,'f',2],['ring',5,'f',1.8],['bolt',8,'a',1.8]],[['orb',0,'r',1.8],['orb',3,'r',1.8],['orb',6,'r',1.8],['orb',9,'r',1.8]],[['wave',0,'a',1.8],['rune',8,'a',1.6]],[['spin',0,'f',2.2],['bolt',6,'f',2.6]],[['rune',0,'f',2.6],['meteor',4,'f',2.4]]],
 3:[[['rain',0,'a',2],['rain',6,'a',2]],[['arrow',0,'r',1.8],['arrow',2,'r',1.8],['arrow',4,'r',1.8],['arrow',6,'r',1.8],['arrow',8,'r',1.8]],[['bomb',0,'f',2.4],['ring',12,'f',1.6]],[['bomb',0,'r',1.8],['bomb',4,'r',1.8],['bomb',8,'r',1.8]],[['beam',0,'f',2],['arrow',4,'f',2.4]],
    [['meteor',0,'f',2],['rain',6,'a',1.8]],[['arrow',0,'f',2.6],['pillar',10,'f',1.6]],[['wave',0,'a',1.6],['rain',8,'a',1.6]],[['rain',0,'f',2.6],['bomb',8,'f',2]],[['spin',0,'a',1.6],['arrow',6,'a',2]]],
 4:[[['stab',0,'f',2.4],['stab',4,'f',2.4],['stab',8,'f',2.4]],[['shuriken',0,'r',1.8],['shuriken',2,'r',1.8],['shuriken',4,'r',1.8],['shuriken',6,'r',1.8]],[['ninja',0,'a',2],['cross',8,'f',2.2]],[['spin',0,'f',2.6],['stab',6,'f',2.4]],[['ninja',0,'r',1.8],['ninja',4,'r',1.8],['ninja',8,'r',1.8]],
    [['shuriken',0,'f',2.8],['ring',8,'f',1.4]],[['cross',0,'r',1.8],['cross',3,'r',1.8],['cross',6,'r',1.8]],[['beam',0,'f',1.6],['stab',5,'f',2.6]],[['bomb',0,'f',2],['ninja',8,'a',1.8]],[['stab',0,'a',2],['spin',6,'a',1.6]]]};
/* tipo della Suprema dalla sua descrizione: solo cura → effetti di cura sulla squadra; colpo singolo → tutto sul bersaglio */
function supKind(u){const d=((SUP[u.id]&&SUP[u.id].d)||'').toLowerCase().replace(/^riempi[^.]*\.|^si carica[^.]*\./,''),atk=/atk|colpi|colpo|raffic|dard|tagli|avvelena|incendia/.test(d);
 return{heal:/cura|rigenera/.test(d),atk,all:/tutti|raffic|a caso|dardi|tagli/.test(d),guard:/non si può cadere|dimezza/.test(d)}}
function supFx(u){const K=supKind(u),al=alive();if(!al.length)return Promise.resolve();
 const LL=SUPFX[(u.h&&u.h.cls)||1]||SUPFX[1],R0=LL[Math.random()*LL.length|0];
 let R=!K.atk?[]:K.all?R0:R0.map(([k,w,tg,sc])=>[k,w,'f',sc]);
 if(K.heal||K.guard){R=R.length?R:[['rune',0,'f',1.6]];}
 const f=curTarget()||al[0],el=u.el,sx=u.pos[0]+30,sy=u.pos[1]-55,rm=afxRM();AFX_DARK=rm?0:40;
 if(K.heal)TEAM.forEach((t,i)=>afxAdd('heal',t.pos[0],t.pos[1]-50,t.pos[0],t.pos[1]-50,'earth',0,{w:i*2,S:1.6,T:1.4}));if(K.guard)afxAdd('dome',150,330,150,330,'light',0,{w:4,S:1.4,T:1.4});if(!K.atk)R=[];
 R.forEach(([k,w,tg,sc])=>{const L2=tg==='a'?al:tg==='r'?[al[Math.random()*al.length|0]]:[f];L2.forEach(q=>afxAdd(k,sx,sy,q.x,q.y-q.h*.5,el,0,{w,S:sc*1.25,T:1.15}))});
 const last=R.length?Math.max(...R.map(r=>r[1])):6;
 setTimeout(()=>{AFX_SLOW=rm?0:10;flash=0;if(typeof shake!=='undefined')shake=24;afxWhite=1},Math.round((last+12)*16));
 return new Promise(r=>setTimeout(r,820))}
let afxWhite=0;
{const d=drawAtkFx;drawAtkFx=function(){d();if(afxWhite>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(255,255,255,${afxWhite*.55})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore();afxWhite-=.2}}}
/* ---- Mosse speciali (tocco sull'eroina): effetto a metà tra attacco e Suprema, scelto dal tipo di mossa ----
   tipo dedotto dalla descrizione: tutti i nemici → onda + anelli; bersaglio → meteora o raggio; cura → anelli verdi sulle eroine;
   scudo → cupola; gemme/board → cerchio runico; rallenta → vortici sui nemici. Sempre: bagliore sull'eroina e scossa leggera. */
function skType(sk){const d=((sk&&(sk.d||sk.t))||'').toLowerCase();
 if(/ripulisce|gemm|blocch|board/.test(d))return'board';if(/metà danni|dimezz|scudo|barriera|protegg/.test(d))return'shield';
 if(/ritard|turni|congel|stord/.test(d))return'slow';if(/tutti i nemici|raffich|a caso/.test(d))return/recuper|ripristin/.test(d)?'aoeheal':'aoe';
 if(/ripristina|recupera|cura|hp massimi/.test(d)&&!/atk/.test(d))return'heal';return'single'}
function skFx(h){const ty=skType(h.sk),el=h.el,al=alive(),f=curTarget()||al[0],sx=h.pos[0]+30,sy=h.pos[1]-55,o=(w,S)=>({w,S,T:1.1});
 afxAdd('aura',h.pos[0],h.pos[1]-50,h.pos[0],h.pos[1]-50,el,0,{S:.75,T:2});if(typeof shake!=='undefined')shake=Math.max(shake||0,8);
 const onAll=(k,w,S)=>al.forEach(q=>afxAdd(k,sx,sy,q.x,q.y-q.h*.5,el,0,o(w,S)));
 if(ty==='aoe'||ty==='aoeheal'){afxAdd('wave',sx,sy,(f||{x:340}).x,(f?f.y-f.h*.5:300),el,0,o(2,1.4));onAll('ring',8,1.1);if(ty==='aoeheal')TEAM.forEach(u=>afxAdd('heal',u.pos[0],u.pos[1]-50,u.pos[0],u.pos[1]-50,'earth',0,o(10,1)))}
 else if(ty==='single'&&f){Math.random()<.5?afxAdd('meteor',sx,sy,f.x,f.y-f.h*.5,el,0,o(2,1.7)):afxAdd('beam',sx,sy,f.x,f.y-f.h*.5,el,0,o(2,1.5));afxAdd('ring',sx,sy,f.x,f.y-f.h*.5,el,0,o(10,1.2))}
 else if(ty==='heal')TEAM.forEach((u,i)=>afxAdd('heal',u.pos[0],u.pos[1]-50,u.pos[0],u.pos[1]-50,'earth',0,o(i*3,1.2)));
 else if(ty==='shield')afxAdd('dome',150,330,150,330,'light',0,o(2,1.3));
 else if(ty==='slow')onAll('spin',2,1.3);
 else afxAdd('rune',sx,sy,h.pos[0]+10,h.pos[1]-60,el,0,o(0,1.4))}
{const us=useSkill;useSkill=async function(h){try{if(h&&h.sk)skFx(h)}catch(e){}return us.apply(this,arguments)}}
{const d=drawAtkFx;drawAtkFx=function(){AFX.forEach(a=>{if(a.k==='aura'||a.k==='heal'||a.k==='dome')a.cust=1});d()}}
/* abilità dell'equipaggiamento: effetto coerente con ciò che fanno */
function afxAb(u,fx,f){const al=alive(),sk=(k,x,y,o)=>afxAdd(k,x,y,x,y,k==='heal'?'earth':u.el,0,o||{S:1.2});
 if(fx==='volley')al.forEach(q=>afxHero(u,q));else if(fx==='nova'){if(f)afxHero(u,f)}
 else if(fx==='slow')al.forEach(q=>afxAdd('spin',u.pos[0],u.pos[1],q.x,q.y-q.h*.5,u.el,0,{S:1}));
 else if(fx==='heal')TEAM.forEach((t,i)=>sk('heal',t.pos[0],t.pos[1]-50,{w:i*3,S:1.1}));
 else if(fx==='ward')afxAdd('dome',150,330,150,330,'light',0,{S:1.1});
 else sk('aura',u.pos[0],u.pos[1]-50,{S:.7,T:2})}
/* anello chiuso: onda che unisce le eroine partecipanti al bersaglio */
function afxRing(P,f,R){const tx=f.x,ty=f.y-f.h*.5;afxAdd('ring',tx,ty,tx,ty,P[0].el,0,{S:1+R.lv*.35,T:1.4});
 P.forEach((u,i)=>afxAdd('aura',u.pos[0],u.pos[1]-50,u.pos[0],u.pos[1]-50,u.el,0,{w:i*2,S:.9,T:1.4}));
 if(R.lv>=2&&!afxRM())setTimeout(()=>{afxWhite=Math.max(afxWhite,.35+R.lv*.1)},300)}
