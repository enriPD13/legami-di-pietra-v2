/* ================= ARENA: VS (30/12/2026) =================
   Due squadre, un solo tabellone, un turno a testa. La squadra dell'avversario è una copia salvata nel cloud (o una squadra fantasma)
   e la guida il computer. Il motore è quello normale: a ogni cambio di turno si scambiano le variabili globali della squadra
   (TEAM, team, GT, guard, SUPS) e i «nemici» diventano un unico bersaglio finto (F) che ha la vita dell'altra squadra.
   VS.s[0] = giocatore, VS.s[1] = avversario; VS.side = di chi è il turno. */
let VS=null;
const VS_K=.36,/* i danni tra squadre sono ridotti: una sfida dura 6-10 round */VS_MAX=15,VS_HOT=8;/* dal round 8 i danni crescono del 15% a round */
const VS_P0=[[50,298],[146,298],[92,350],[190,350]],VS_P1=VS_P0.map(([x,y])=>[W-x,y]);
/* elemento della settimana: quelle gemme fanno +50% (vale per tutti e due) */
const vsWeak=()=>ELS[(hellWeek()*7+3)%ELS.length];
/* ---- copia della squadra: valori di battaglia già calcolati (stesse formule di startStage in battle.js) ---- */
function vsSnap(ids){const T=ids.map(id=>{const h=HERO[id],s=stats(h),g=gearStats(h),pf={};g.ab.filter(a=>a.t==='p').forEach(a=>pf[a.fx]=(pf[a.fx]||0)+(a.v||1));
  return{id,a:s.atk,h:s.hp,cd:Math.max(0,h.sk.cd-g.rapid),cr:g.crit,cx:pf.deadly||1.5,ab:g.ab.filter(a=>a.t==='a').map(a=>({n:a.n,fx:a.fx,v:a.v,cd:a.cd})),pf,im:String(heroChibi(h)).split('/').pop(),s:supRk(h)&&(!supH(h).g||supH(h).o)?1:0,vk:cosOf(h)||'',lv:S.heroes[id].lv,rk:hrk(h)}});
 const bf=1+.1*T.filter(u=>HERO[u.id].ps&&HERO[u.id].ps.id==='atkbuf').length;T.forEach(u=>u.a=Math.round(u.a*bf));
 bondGroups(ids).forEach(g=>T.filter(u=>g.ids.includes(u.id)).forEach(u=>u.a=Math.round(u.a*1.1)));
 const G={...teamGear(ids),guard:1,regen:0,evade:0,revive:0};T.forEach(({pf})=>{if(pf.guard)G.guard*=1-pf.guard;if(pf.regen)G.regen+=pf.regen;if(pf.evade)G.evade+=pf.evade;if(pf.revive)G.revive=Math.max(G.revive,pf.revive)});
 return{T,G}}
/* dal cloud arriva testo di altri: si tiene solo ciò che è valido */
const vsNum=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
function vsClean(o){if(!o||!Array.isArray(o.T))return null;const AB=['volley','nova','slow','heal','ward','haste'],T=o.T.slice(0,4).filter(u=>u&&HERO[u.id]).map(u=>({id:u.id,a:vsNum(u.a,1,5e6,100),h:vsNum(u.h,1,5e7,1000),cd:vsNum(u.cd,0,9,4),cr:vsNum(u.cr,0,100,0),cx:vsNum(u.cx,1,5,1.5),
   ab:(Array.isArray(u.ab)?u.ab:[]).slice(0,8).filter(a=>a&&AB.includes(a.fx)).map(a=>({n:String(a.n||'Abilità').slice(0,30),fx:a.fx,v:vsNum(a.v,0,20,1),cd:vsNum(a.cd,1,20,5)})),
   pf:Object.fromEntries(Object.entries(u.pf||{}).filter(([k])=>/^[a-z]{2,12}$/.test(k)).map(([k,v])=>[k,vsNum(v,0,10,0)])),im:/^[\w.-]+(\?v=\d+)?$/.test(u.im||'')?u.im:'',s:u.s?1:0,vk:/^[vaxkg]$/.test(u.vk||'')?u.vk:'',lv:vsNum(u.lv,1,100,1),rk:vsNum(u.rk,0,7,0)}));
 if(!T.length)return null;const g=o.G||{};return{T,G:{def:vsNum(g.def,0,40,0),dodge:vsNum(g.dodge,0,25,0),cure:vsNum(g.cure,0,200,0),guard:vsNum(g.guard,.3,1,1),regen:vsNum(g.regen,0,.2,0),evade:vsNum(g.evade,0,.4,0),revive:vsNum(g.revive,0,1,0)}}}
const vsChibi=u=>u.im?'img/'+u.im:A[HERO[u.id].chibi];
const vsPow=o=>Math.round(o.T.reduce((a,u)=>a+u.a*6+u.h/2,0));
/* ---- squadre fantasma: personaggi a caso con la forza richiesta ---- */
function vsGhost(seed,pow){const rn=seeded(seed>>>0);for(let i=0;i<6;i++)rn();const P=HEROES.filter(h=>!h.guest&&A[h.chibi]&&(h.start||h.rc||h.ch)),out=[];const els=shuffle(ELS.slice(),rn);
 els.forEach((e,i)=>{const L=P.filter(h=>h.el===(i<3?e:els[rn()*4|0])&&!out.includes(h.id));if(L.length)out.push(L[rn()*L.length|0].id)});
 const per=pow/out.length,T=out.map(id=>{const k=.85+.3*rn(),a=per*k*.5/6,h=per*(2-k)*.5*2;return{id,a:Math.round(a),h:Math.round(h),cd:HERO[id].sk0.cd,cr:8,cx:1.5,ab:[],pf:{},im:'',s:pow>2e4?1:0,lv:1,rk:0}});
 return{ghost:1,uid:'g'+seed,nome:ARN_GH[rn()*ARN_GH.length|0],e:out[0],pow:Math.round(pow),sn:{T,G:{def:5,dodge:3,cure:0,guard:1,regen:0,evade:0,revive:0}}}}
/* ---- punti ---- */
const vsPts=(me,op)=>Math.max(18,Math.min(50,Math.round(30+(op/Math.max(1,me)-1)*50)));
/* ---- avvio ---- */
function vsStart(op,fr){const A=arnS();if(!fr){A.day.vs++;A.day.rf=0;A.wk.vs.n++;A.wk.vs.seen[op.uid]=1;save()}
 VS={op,fr,s:[],side:0,round:1,dmg:[0,0],max:[0,0],over:0,hot:1};arnGo(arnStage({arena:'vs',ids:arnTeam('vs'),hs:.82,pos:VS_P0,waves:[[]]}))}
const vsF=(o,x)=>{const f={k:'vs',n:'',x,y:336,h:104,max:o.team.max,atk:0,turns:99,cd:99,def:0,weak:vsWeak(),hit:0,atkA:0,in:1,dead:0,ph:0,s:1,col:'#fff'};Object.defineProperty(f,'hp',{get:()=>o.team.hp,set:v=>{o.team.hp=v},enumerable:true});return f};
/* chiamata da startStage quando la mia squadra è pronta: costruisce l'avversaria */
function vsReady(){const me={T:TEAM,team,GT,guard:0,SUPS},sn=VS.op.sn,T=sn.T.map((u,i)=>{const h=HERO[u.id],im=new Image();im.src=vsChibi(u);
  return{h,id:u.id,el:h.el,vk:u.vk||'',sk:skH(h,u.vk||''),ps:h.ps&&h.ps.id,atk:u.a,hp:u.h,cd:u.cd,pos:VS_P1[i],img:im,lunge:0,hit:0,fc:0,say:null,crit:u.cr,cx:u.cx,ab:u.ab.map(a=>({...a,c:a.cd})),pf:u.pf,sp:0,spc:0,spCol:new Set(),spLow:0,spM:1,supOn:!!(u.s&&(x=>x&&(!x.g||x.o))(supH(h,u.vk||''))),opp:1}});
 const mx=T.reduce((a,u)=>a+u.hp,0),op={T,team:{hp:mx,max:mx},GT:{...sn.G,used:0},guard:0,SUPS:{atk:0,crit:0,und:0,hot:0,hotv:0,wave:-1}};
 me.F=vsF(me,120);op.F=vsF(op,W-120);VS.s=[me,op]}
function vsWave(){foes=[VS.s[1].F];target=0;VS.t0=t;setTimeout(()=>{float(240,220,'Tocca a te!','#ffe27a',1)},300)}
function vsLoad(k){const o=VS.s[k];TEAM=o.T;team=o.team;GT=o.GT;guard=o.guard;SUPS=o.SUPS;foes=[VS.s[1-k].F];target=0;VS.side=k}
function vsStore(){const o=VS.s[VS.side];o.guard=guard;o.SUPS=SUPS}
/* ---- danni: riduzione generale, difese di chi subisce, furia dei round finali, prima mossa più leggera ---- */
function vsHit(f,d){const D=VS.s[1-VS.side];if(D.T.length&&Math.random()<(D.GT.dodge||0)/100+(D.GT.evade||0)){float(f.x,f.y-f.h-10,'Schivato!','#9af0ff',1);return 0}
 let m=VS_K*VS.hot*(1-(D.GT.def||0)/100)*(D.GT.guard||1)*Math.pow(.9,D.T.filter(u=>u.ps==='def').length);if(D.guard>0)m*=.5;if(VS.round===1&&VS.side===0)m*=.8;
 d=Math.max(1,Math.round(d*m));if(D.SUPS.und>0)d=Math.min(d,Math.max(0,D.team.hp-1));VS.dmg[VS.side]+=Math.min(d,D.team.hp);VS.took=1;D.T.forEach(u=>u.hit=1);return d}
/* ---- fine mossa o abilità ---- */
async function vsCheck(et){if(VS.over)return;const O=VS.s[1-VS.side];
 if(O.team.hp<=0){if(O.GT.revive&&!O.GT.used){O.GT.used=1;O.F.dead=0;O.team.hp=Math.round(O.team.max*O.GT.revive);float(O.F.x,280,'Rinascita!','#ffe27a',1);await sleep(500)}
  else{VS.over=1;await sleep(900);finish(VS.side===0?1:0);return}}
 if(!et){ensureMove();if(VS.side===0)busy=false;return}
 /* «ritarda i nemici» nel VS allunga la ricarica delle abilità avversarie */
 const dl=O.F.turns-99;if(dl>0){O.T.forEach(u=>u.cd+=dl);O.F.turns=99}if(O.guard>0&&VS.took)O.guard--;
 vsStore();const hurt=VS.took;VS.took=0;
 if(VS.side===1){VS.round++;if(VS.round>VS_MAX){VS.over=1;const r=VS.s.map(o=>o.team.hp/o.team.max);float(240,230,'Ultimo round!','#ffe27a',1);await sleep(1000);finish(r[0]>=r[1]?1:0);return}
  VS.hot=VS.round>VS_HOT?1+.15*(VS.round-VS_HOT):1;if(VS.round===VS_HOT+1)float(240,230,'La folla si scalda: danni in aumento!','#ff9a5a',0);if(VS.round%4===0)VS.s.forEach(o=>o.SUPS.wave=-1)}
 vsLoad(1-VS.side);if(hurt)supEv('hit');ensureMove();
 if(VS.side===0){float(240,220,'Tocca a te!','#ffe27a',1);busy=false}else{busy=true;await sleep(450);if(!VS||VS.over||!document.body.classList.contains('inbattle'))return;await vsAI()}}
/* i numeri di cura e simili hanno posizioni fisse a sinistra: nel turno dell'avversario si specchiano */
{const fl=float;float=function(x,y,s,c,b){if(VS&&VS.side===1&&stage&&stage.arena==='vs'&&(x===150||x===200))x=W-x;return fl(x,y,s,c,b)}}
/* ================= IL COMPUTER =================
   1. usa le abilità pronte quando servono (cura se la vita scende, scudo se è sotto, attacchi subito);
   2. cerca le catene possibili (ricerca in profondità con un tetto di passi) e ne stima il danno: gemme per colore × attacco di chi
      le usa, elemento della settimana, anello chiuso, blocchi abilità, pozioni quando servono;
   3. per le migliori guarda anche il tabellone che resta: toglie valore se lascia al giocatore una mossa forte. */
const vsEl=o=>{const r={};o.T.forEach(u=>r[u.el]=(r[u.el]||0)+u.atk*(1+(u.crit||0)/200));const w=vsWeak();if(r[w])r[w]*=1.5;return r};
const vsB=()=>grid.map(c=>c.map(g=>({t:g.t,el:g.el,k:g.k,sup:g.sup,no:g.lk>0||g.t==='x'})));
function vsSearch(B,A,o){const best=[],av=Object.values(A).reduce((a,b)=>a+b,0)/4,lost=1-o.hp,maxL=o.len||12;let n=0;
 const val=(ch,cnt,sk,ring)=>{let v=0;for(const e in cnt)v+=cnt[e]*(A[e]||0);let x=0;ch.forEach(([c,r])=>{const g=B[c][r];if(g.t==='s')x+=g.k==='potion'?lost*(g.sup?14:7):g.k==='sword'?(g.sup?8:4):g.k==='bomb'?(g.sup?12:5):g.sup?11:6});
  v+=x*av;if(sk)v*=1.1;if(ring)v*=ch.length>=16?3:ch.length>=12?2:1.5;return v};
 for(const[c0,r0]of CELLS){const g0=B[c0]&&B[c0][r0];if(!g0||g0.no||g0.t==='-')continue;n=0;const ch=[],cnt={};
  const rec=(c,r,col,sk,last)=>{if(++n>o.bud)return;const g=B[c][r];ch.push([c,r]);let nc=col,ns=sk,nl=last,add=null;
   if(g.t==='n'){nc=g.el;nl=g.el;add=g.el}else if(g.t==='r'){nc=null;add=last}else ns=g.k;if(add)cnt[add]=(cnt[add]||0)+1;
   if(ch.length>=3&&nl){const ring=ch.length>=8&&nb(c,r).some(q=>q[0]===c0&&q[1]===r0),v=val(ch,cnt,ns,ring);if(best.length<o.top||v>best[best.length-1].v){best.push({v,ch:ch.slice()});best.sort((a,b)=>b.v-a.v);if(best.length>o.top)best.pop()}}
   if(ch.length<maxL)for(const[q,w]of nb(c,r)){const h=B[q]&&B[q][w];if(!h||h.no||h.t==='-'||ch.some(p=>p[0]===q&&p[1]===w))continue;
    if(h.t==='s'){if(ns&&h.k!==ns)continue}else if(h.t==='n'&&g.t!=='r'&&nc!=null&&nc!==h.el)continue;rec(q,w,nc,ns,nl)}
   ch.pop();if(add)cnt[add]--};
  rec(c0,r0,null,null,null)}
 return best}
/* tabellone dopo la catena: le gemme cadono, quelle nuove non si conoscono */
function vsAfter(B,ch){const R=B.map(c=>c.slice());ch.forEach(([c,r])=>R[c][r]=null);return R.map((c,i)=>{const k=c.filter(Boolean);return[...Array(rowsOf(i)-k.length).fill({t:'-'}),...k]})}
/* bravura per fascia di avversario (più debole, alla pari, più forte): passi di ricerca, lunghezza massima, peso della mossa lasciata, incertezza */
const VS_Q=[{bud:140,len:7,la:.1,no:.35},{bud:280,len:8,la:.25,no:.22},{bud:700,len:10,la:.4,no:.1}];
function vsPick(){const Q=VS_Q[VS.op.q==null?1:VS.op.q];const me=VS.s[VS.side],op=VS.s[1-VS.side],B=vsB(),L=vsSearch(B,vsEl(me),{bud:Q.bud,len:Q.len,top:14,hp:me.team.hp/me.team.max});if(!L.length)return null;const Ao=vsEl(op);
 L.forEach(c=>{const o=vsSearch(vsAfter(B,c.ch),Ao,{bud:160,top:1,hp:op.team.hp/op.team.max,len:8})[0];c.s=c.v*(1-Q.no*Math.random())-Q.la*(o?o.v:0);if(c.v*VS_K*VS.hot>=op.team.hp)c.s+=1e12});
 return L.sort((a,b)=>b.s-a.s)[0].ch}
async function vsAI(){const o=VS.s[1];let k=0;
 for(const u of o.T){if(u.cd>0||k>=2)continue;const p=o.team.hp/o.team.max,id=u.sk.id,use=id==='heal'?p<.75:id==='guard'?p<.85||VS.round>5:id==='smoke'?p<.92||VS.round>3:id==='aura'?p>.25:id==='hack'?CELLS.some(q=>{const g=G(q);return g.lk||g.bn||g.t==='x'})||VS.round>2:true;
  if(!use)continue;k++;await sleep(350);await useSkill(u);if(!VS||VS.over||!document.body.classList.contains('inbattle'))return;busy=true;await sleep(300)}
 await sleep(500);let ch=vsPick();if(!ch){ensureMove();ch=vsPick()}if(!ch){await vsCheck(true);return}
 chain=[];for(const p of ch){chain.push(p);await sleep(ch.length>8?70:95)}await sleep(260);if(!VS||VS.over||!document.body.classList.contains('inbattle')){chain=[];return}
 const c=chain.slice();chain=[];await resolve(c)}
/* ================= DISEGNO ================= */
function arnVsTeams(){const a=VS.side,glow=(x)=>{const p=.35+.15*Math.sin(t/12),g=ctx.createRadialGradient(x,340,10,x,340,130);g.addColorStop(0,`rgba(${a?'190,110,255':'255,210,90'},${p})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-130,230,260,170)};
 if(!VS.over)glow(a?W-120:120);drawTeam(VS.s[1].T,.82,-1);drawTeam(VS.s[0].T,.82,1)}
/* boss gigante con alone di furia; nel VS il bersaglio finto non si disegna */
const RD_T={};
function rdTint(im){const k=im.src;if(RD_T[k])return RD_T[k];const w=Math.min(300,im.naturalWidth),h=Math.round(w*im.naturalHeight/im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0,w,h);g.globalCompositeOperation='source-atop';const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ff2a1a');q.addColorStop(1,'#7a0010');g.fillStyle=q;g.fillRect(0,0,w,h);return RD_T[k]=c}
function arnFoe(f,x,k){if(stage.arena==='vs')return true;if(stage.arena!=='raid')return false;const im=spriteOf(f);if(!im)return true;
 const fu=RD.fu+Math.min(2,RD.rage),ar=im.naturalHeight/im.naturalWidth,mw=236+6*fu;f.h=Math.min(DYT+215,340+12*fu,mw*ar);
 const pul=.5+.5*Math.sin(t/(16-2*fu)),br=Math.sin(t/16+f.ph)*.02,h=f.h*f.in,w=h/ar,sh=RD.hitT&&t-RD.hitT<10?Math.sin(t*2)*5:0;
 ctx.save();ctx.globalAlpha=k;const g=ctx.createRadialGradient(x,f.y-h*.45,20,x,f.y-h*.45,h*.62);g.addColorStop(0,`rgba(255,60,20,${.28+.1*fu+.12*pul})`);g.addColorStop(.6,`rgba(160,0,20,${.14+.05*fu})`);g.addColorStop(1,'rgba(80,0,20,0)');ctx.fillStyle=g;ctx.fillRect(x-h*.65,f.y-h*1.1,h*1.3,h*1.25);
 ctx.fillStyle='#0009';ctx.beginPath();ctx.ellipse(x,f.y,w*.42,13,0,0,7);ctx.fill();
 ctx.translate(x+sh,f.y);ctx.scale(1-br,1+br);const tn=rdTint(im),gl=5+2.5*fu;
 ctx.globalAlpha=k*(.35+.3*pul);[[gl,0],[-gl,0],[0,-gl],[gl*.7,-gl*.7],[-gl*.7,-gl*.7]].forEach(([a,b])=>ctx.drawImage(tn,-w/2+a,-h+b,w,h));
 ctx.globalAlpha=k;ctx.drawImage(im,-w/2,-h,w,h);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=k*(.08+.035*fu)*(.6+.4*pul);ctx.drawImage(tn,-w/2,-h,w,h);
 if(f.hit>0){ctx.globalAlpha=k*Math.min(.6,f.hit*.8);ctx.globalCompositeOperation='lighter';ctx.drawImage(im,-w/2,-h,w,h)}ctx.restore();
 if(ctx!==CSTUB&&t%Math.max(2,7-fu)===0)parts.push({x:x+(Math.random()-.5)*w,y:f.y-Math.random()*h*.8,vx:(Math.random()-.5)*1.2,vy:-2.5-Math.random()*2.5,l:.9,col:Math.random()<.5?'#ff7a2a':'#ffcf4a',s:3});return true}
const arT=(s,x,y,fs,al,col,f)=>{ctx.font=(f||'800')+` ${fs}px ${f==='400'?'Metamorphous, Nunito':'Nunito'}`;ctx.textAlign=al;ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='#000c';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y)};
const arFit=(s,mx,fs,f)=>{do{ctx.font=(f||'800')+` ${fs}px ${f==='400'?'Metamorphous, Nunito':'Nunito'}`}while(ctx.measureText(s).width>mx&&(fs-=.5)>8);return fs};
function arnHud(){const y0=-DYT;ctx.save();
 if(stage.arena==='ff'){ffTick();const s=arnTime(FT?FT.t:0),b=arnS().wk.ff.best;ctx.fillStyle='#0b0614c8';ctx.beginPath();ctx.roundRect(12,y0+12,206,58,14);ctx.fill();ctx.strokeStyle=busy?'#7a8aa8':'#22b8ff';ctx.lineWidth=2;ctx.stroke();
  arT(s,26,y0+46,31,'left',busy?'#c8d4e4':'#ffe14a','900');arT(busy?'fermo':'corre!',206,y0+28,11,'right',busy?'#9aa8c0':'#7be0ff');arT(`Mosse ${moves}`+(b?` · record ${arnTime(b)}`:''),26,y0+63,11.5,'left','#d6e8ff')}
 if(stage.arena==='raid'){const f=foes[0],L=RD.L,p=f?Math.max(0,f.hp)/L.h:0,n=String(f?f.n:'').toUpperCase(),fs=arFit(n,300,19,'400');arT(n,16,y0+30,fs,'left','#ffd9c0','400');
  const bx=16,bw=448,by=y0+66;ctx.fillStyle='#000b';ctx.beginPath();ctx.roundRect(bx-2,by-2,bw+4,22,9);ctx.fill();const g=ctx.createLinearGradient(0,by,0,by+18);g.addColorStop(0,'#ff8a5a');g.addColorStop(.5,'#e8202a');g.addColorStop(1,'#8a0a18');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(bx,by,Math.max(3,bw*p),18,7);ctx.fill();
  [.25,.5,.75].forEach(q=>{ctx.fillStyle=p>q?'#0008':'#ffffff55';ctx.fillRect(bx+bw*q-1,by,2,18)});arT(`${arnBig(Math.max(0,f?f.hp:0))} / ${arnBig(L.h)}`,240,by+14,12.5,'center');
  arT(`Mosse ${moves}/${ARN_MV}`,16,y0+55,14,'left',ARN_MV-moves<=3?'#ff9a7a':'#fff');arT('Danni '+arnBig(RD.dmg),130,y0+55,14,'left','#ffe27a');
  if(f&&f.turns!=null&&!f.dead){const tx=464,ty=by+44;ctx.fillStyle='#0b0614d0';ctx.beginPath();ctx.roundRect(tx-128,ty-15,128,26,13);ctx.fill();arT(`attacca tra ${f.turns}`,tx-22-12,ty+3,12.5,'right',f.turns<=1?'#ff8a6a':'#ffd9c0');if(f.weak){ctx.fillStyle=EL[f.weak].c;ctx.strokeStyle='#fff';ctx.lineWidth=1.5;hexPath(ctx,tx-16,ty-2,8);ctx.fill();ctx.stroke()}}}
 if(stage.arena==='vs'){const me=VS.s[0],op=VS.s[1];arT(`Round ${Math.min(VS.round,VS_MAX)}/${VS_MAX}`,16,y0+30,16,'left');const wk=vsWeak();ctx.fillStyle=EL[wk].c;ctx.strokeStyle='#fff';ctx.lineWidth=1.5;hexPath(ctx,24,y0+48,8);ctx.fill();ctx.stroke();arT('+50% danni questa settimana'+(VS.hot>1?` · folla ×${VS.hot.toFixed(2).replace('.',',')}`:''),38,y0+52,12,'left','#ffe7a8');
  const pl=(x,al,nm,pw,on,c)=>{const w=212,px=al==='left'?x:x-w;ctx.fillStyle=on?'#1a1030e8':'#0b0614a8';ctx.beginPath();ctx.roundRect(px,168,w,38,12);ctx.fill();ctx.strokeStyle=on?c:'#ffffff30';ctx.lineWidth=on?2.5:1;ctx.stroke();const n=nm.toUpperCase(),fs=arFit(n,w-20,15,'400');arT(n,al==='left'?px+10:px+w-10,185,fs,al,'#fff','400');arT('Potenza '+fmt(pw),al==='left'?px+10:px+w-10,200,11,al,'#cdb8ff')};
  pl(12,'left',pfName(),VS.mp||0,VS.side===0,'#ffd36b');pl(W-12,'right',VS.op.nome,VS.op.pow,VS.side===1,'#c07aff');
  [[me,16,'#5be07a'],[op,254,'#c07aff']].forEach(([o,x,c])=>bar(x,380,210,16,Math.max(0,o.team.hp)/o.team.max,c,`${fmt(Math.max(0,o.team.hp))}`));
  ctx.fillStyle='#1a1030';ctx.strokeStyle='#ffd36b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(240,388,15,0,7);ctx.fill();ctx.stroke();arT('VS',240,393,12,'center','#ffd36b','900')}
 ctx.restore()}
/* cornice del tabellone: di chi è il turno (VS); bordo che batte quando mancano poche mosse (boss) */
{const d=drawAtkFx;drawAtkFx=function(){d.apply(this,arguments);if(!stage||!stage.arena)return;ctx.save();ctx.globalAlpha=1;
  if(stage.arena==='vs'){const a=VS.side,p=.55+.25*Math.sin(t/10);ctx.strokeStyle=a?`rgba(192,122,255,${p})`:`rgba(255,211,107,${p})`;ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(4,414,W-8,H-DYT-420,18);ctx.stroke();
   if(a&&!chain.length){ctx.fillStyle='#0b061470';ctx.beginPath();ctx.roundRect(4,414,W-8,H-DYT-420,18);ctx.fill()}
   if(a)arT('Turno di '+VS.op.nome,240,436,13,'center','#e0c0ff')}
  ctx.restore()}}
