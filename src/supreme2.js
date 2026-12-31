/* ================= SUPREME DELLE RECLUTE + CATENA SUPREMA (Enrico, 31/12/2026) =================
   Vale SOLO nel boss settimanale online: livelli, Inferi, VS e il resto restano com'erano.
   1) Le reclute senza una Suprema scritta a mano (supreme.js) ne ricevono una della loro classe: 4 modelli per classe, a rotazione.
      Nome: quello già pensato per la carta (SPX_SUPN), immagine sup_<id>.jpg se c'è.
      Campi: k/need = come si carica; all/one = ATK × su tutti o sul bersaglio; heal, hot, atk, crit, dot, turns, clean, guard = effetti.
   2) Boss settimanale: ogni Suprema parte appena è carica, anche più d'una nella stessa mossa. Ognuna dà carica alle altre e +10% danni alla successiva;
      da 4 in su tutta la squadra chiude con l'Assalto finale. */
const SUP_GEN={
 1:[{k:'el',need:16,all:5,dot:[.8,3,'Bruciatura']},{k:'hit',need:4,one:8,guard:2},{k:'long',need:3,one:7,atk:2},{k:'skill',need:3,all:4,atk:2}],
 2:[{k:'el',need:15,all:3.5,heal:.1},{k:'skill',need:3,all:3,turns:1},{k:'el',need:16,all:4.5,clean:1},{k:'hit',need:4,all:2.5,heal:.12,hot:[.04,3]}],
 3:[{k:'el',need:15,all:3.5,dot:[1,3,'Veleno']},{k:'long',need:3,one:9},{k:'skill',need:3,all:4,turns:1},{k:'el',need:16,one:7,crit:2}],
 4:[{k:'el',need:15,all:4,crit:2},{k:'skill',need:3,one:8},{k:'long',need:3,all:4.5},{k:'el',need:16,one:6,dot:[1.2,3,'Sanguina']}]};
const SUP_COL={1:['#ff4a2a','#ffcf6a','fire','rosse'],2:['#2a8aff','#c0f0ff','water','blu'],3:['#3fbf5c','#d8ffa0','leaf','verdi'],4:['#ffc531','#fff3b0','gold','gialle']};
{const num=v=>String(v).replace('.',','),cnt={};
 HEROES.filter(h=>!h.guest&&!SUP[h.id]&&SUP_GEN[h.cls]).forEach(h=>{const i=cnt[h.cls]=(cnt[h.cls]??-1)+1,g=SUP_GEN[h.cls][i%4],C=SUP_COL[h.cls],e=[];
  if(g.heal)e.push('cura il '+Math.round(g.heal*100)+'%');if(g.hot)e.push('rigenera il '+Math.round(g.hot[0]*100)+'% a turno per '+g.hot[1]+' turni');if(g.dot)e.push(g.dot[2]+' per '+g.dot[1]+' turni');
  if(g.atk)e.push('la squadra fa +30% danni per '+g.atk+' turni');if(g.crit)e.push('critici garantiti per '+g.crit+' turni');if(g.turns)e.push('i nemici aspettano 1 turno in più');if(g.clean)e.push('libera la board');if(g.guard)e.push('dimezza i '+g.guard+' attacchi successivi');
  SUP[h.id]={n:(typeof SPX_SUPN==='object'&&SPX_SUPN[h.id])||h.sk&&h.sk.n||'Suprema',k:g.k,el:h.el,need:g.need,c:[C[0],C[1]],p:C[2],g,
   d:({el:`Riempi con ${g.need} gemme ${C[3]}.`,hit:`Riempi subendo ${g.need} attacchi.`,long:`Riempi con ${g.need} catene da 6 gemme o più.`,skill:`Riempi usando ${g.need} abilità.`})[g.k]+' '+(g.all?`Colpisce tutti (ATK ×${num(g.all)})`:`Colpo al bersaglio (ATK ×${num(g.one)})`)+(e.length?'; '+e.join(', '):'')+'. Solo contro il Boss settimanale.'}})}
async function supGen(u,g,a){const all=alive(),f=curTarget();
 if(g.clean)supClean();
 (g.all?all:f?[f]:[]).forEach(q=>{fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a*(g.all||g.one),u.el),u.el,1);if(g.dot)supDot(q,Math.round(a*g.dot[0]),g.dot[1],u.el,g.dot[2])});
 if(g.turns)all.forEach(q=>{q.turns+=g.turns;float(q.x,q.y-q.h-20,'+'+g.turns,'#ffe27a',1)});
 if(g.heal){const v=Math.round(team.max*g.heal);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1)}
 if(g.hot){SUPS.hot=g.hot[1];SUPS.hotv=g.hot[0]}if(g.atk){SUPS.atk=Math.max(SUPS.atk,g.atk+1);float(150,340,'+30% danni','#ffd36a',1)}
 if(g.crit){SUPS.crit=Math.max(SUPS.crit,g.crit+1);float(150,320,'Critici garantiti','#ffe27a',1)}if(g.guard){guard+=g.guard;float(150,340,'Barriera ×'+g.guard,'#fff3b0',1)}}
/* ---- Catena Suprema (solo boss settimanale) ---- */
const SUPC_MOVE=.05,SUPC_LINK=.12,SUPC_DMG=.1,SUPC_FIN=4;/* carica a tutti per mossa · alle altre per ogni Suprema · danni in più per anello · anelli per l'Assalto finale */
const supRaid=()=>!!stage&&stage.arena==='raid';
function supPlus(u,v){if(!u.supOn||u.sp>=1)return;const s=SUP[u.id];if(s.need)u.spc+=v*s.need*u.spM;u.sp=Math.min(1,u.sp+v);if(u.sp>.999)u.sp=1;if(u.sp>=1)float(u.pos[0],u.pos[1]-130,'Pronta!','#ffe27a',1)}
async function supRaidMove(mv){const did=new Set();let n=0;if(mv)TEAM.forEach(u=>supPlus(u,SUPC_MOVE));
 for(;;){const u=TEAM.filter(u=>u.supOn&&u.sp>=1&&!did.has(u)).sort((a,b)=>a.spN-b.spN)[0];if(!u||!alive().length)break;/* prima chi l'ha usata meno */
  did.add(u);n++;u.spN++;u.sp=0;u.spc=0;u.spCol=new Set();SUPS.lk=n-1;await supCut(u,n);if(typeof supFx==='function')await supFx(u);await supDo(u);
  BS.supc=Math.max(BS.supc||0,n);TEAM.forEach(o=>{if(!did.has(o))supPlus(o,SUPC_LINK)})}
 SUPS.lk=0;if(n>=SUPC_FIN&&alive().length)await supFinale(n)}
async function supFinale(n){const L=TEAM.filter(u=>u.atk),f=curTarget();if(!f)return;const o=document.createElement('div');o.className='supfin';o.innerHTML=`<b>Assalto finale!</b><small>Catena Suprema ×${n}</small>`;document.body.appendChild(o);shake=26;flash=1;
 for(const u of L){u.lunge=1;if(typeof afxHero==='function')afxHero(u,f,12);await sleep(70)}await sleep(260);
 const a=L.reduce((s,u)=>s+u.atk,0);hitFoe(f,dmgVs(f,a*.35*n,L[0].el),L[0].el,1);burst(f.x,f.y-f.h*.5,'#ffe27a',60,12);shake=34;if(typeof afxWhite!=='undefined')afxWhite=1;await sleep(650);o.classList.add('out');setTimeout(()=>o.remove(),300)}
/* scene da meno di un secondo: le illustrazioni delle 8 Supreme si caricano appena comincia la partita */
const supPre=[];
{const r=supReset;supReset=function(){r.apply(this,arguments);if(supRaid()){supPre.length=0;TEAM.forEach(u=>{if(!u.supOn)return;const l=ARTF.has('sup_'+u.id+'.jpg')?['img/sup_'+u.id+'.jpg']:[supArt(u.h)];if(ARTF.has('sup_'+u.id+'_v.jpg'))l.push('img/sup_'+u.id+'_v.jpg');l.forEach(s=>{const i=new Image();i.src=s;supPre.push(i)})})}}}
