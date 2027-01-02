/* ---- Porta degli Inferi: torre settimanale ----
   Tre difficoltà fisse, sempre aperte: Facile, Intermedio, Difficile. I nemici non dipendono dalla squadra: ogni difficoltà
   corrisponde a un tratto della storia (modello PW) e i piani salgono al suo interno; si vince se la squadra è all'altezza,
   con una probabilità che la schermata stima. 10 piani di fila (1 ondata nei piani 1-4, 2 nei piani 5-10), l'ultimo è il boss.
   Nemici e boss cambiano ogni settimana a rotazione regolare tra i capitoli 1-40 (non dipendono dal capitolo raggiunto).
   Tra un piano e l'altro si torna nella voragine (pausa): si prosegue toccando il piano successivo. La vita si conserva (+10% di cura).
   Una sola discesa alla volta (S.hrun, salvata): difficoltà e piano bloccati, niente «Ritirati», niente abbandono; finisce con la sconfitta o a Cocito.
   Se il gioco si chiude in battaglia, quel piano riparte con la vita che restava. Ingresso: 6 energia per discesa.
   Premi, tutti alla fine della discesa (hellClose), anche se si perde:
   - ogni piano vinto vale oro (e diamanti dal piano 6);
   - il record della settimana sblocca, una volta sola, i premi ai piani 3, 5, 7, 9;
   - completare tutti i 10 piani dà la ricompensa degli Inferi: una carta Variante 1 (rarissima) + 300 diamanti.
   Ogni lunedì la torre cambia composizione e i premi settimanali si azzerano (record e premi ★ separati per difficoltà). */
/* difficoltà: x0→x1 = punto della storia equivalente dal piano 1 al piano 10; rw = moltiplicatore dei diamanti dei premi ★ */
const HELL_D=[{n:'Facile',x0:5,x1:15,rw:1,c:'#39d06a'},{n:'Intermedio',x0:18,x1:42,rw:2,c:'#ffb21a'},{n:'Difficile',x0:45,x1:85,rw:3,c:'#ff3a5a'}];
const hellX=(d,f)=>HELL_D[d].x0+(HELL_D[d].x1-HELL_D[d].x0)*(f-1)/(HELL_N-1);
const hellDsel=()=>Math.max(0,Math.min(2,S.hellD|0));
const HELL_N=10,HELL_COST=6;
const hellWeek=()=>Math.floor((Date.now()/864e5+3)/7);
const HR_K=()=>HELL_D[HR&&HR.d!=null?HR.d:hellDsel()].rw;
const HELL_MS={3:{t:'50 💎',g:()=>({k:'dia',v:50*HR_K(),t:50*HR_K()+' Diamanti',ic:'dia',tag:'Rara',r:6})},
 5:{t:'Oggetto raro',g:()=>{const l=chItems(hellRef()||1);return{card:CARD['i:'+l[Math.random()*l.length|0].id],tag:'Rara',r:7}}},
 7:{t:'150 💎 + 6 clessidre d\'argento',g:()=>({k:'dia',v:150*HR_K(),t:150*HR_K()+' Diamanti',ic:'dia',tag:'Rara',r:7}),x:()=>{ensureC().whg+=6}},
 9:{t:'Carta eroina + 100 💎',g:()=>{const own=HEROES.filter(owned),h=own[Math.random()*own.length|0];return{card:CARD['h:'+h.id],tag:'Rarissima',r:8}},x:()=>addDia(100*HR_K())},
 10:{t:'Variante 1 + 300 💎',g:()=>{const v=typeof v1Pick==='function'&&v1Pick();return v?{card:v,tag:'Rarissima',r:9}:{k:'dia',v:600,t:'600 Diamanti',ic:'dia',tag:'Rarissima',r:9}},x:()=>addDia(300*HR_K())}};
let hellFz=null;/* settimana «congelata» mentre si paga una discesa della settimana prima */
function hellAll(){const w=hellFz!=null?hellFz:hellWeek();if(S.hell&&S.hell.d&&S.hell.w!==w&&HR&&HR.w===S.hell.w&&hellFz==null)HR.H=S.hell;if(!S.hell||S.hell.w!==w||!S.hell.d)S.hell={w,d:[0,1,2].map(()=>({best:0,got:{},clears:0}))};return S.hell}
/* stato (record, premi ★, completamenti) della difficoltà in corso o scelta */
function hellS(d){return hellAll().d[d!=null?d:HR&&HR.d!=null?HR.d:hellDsel()]}
/* capitolo di riferimento: l'ultimo il cui boss è stato battuto */
function hellRef(){let c=0;Object.keys(CHAPTERS).map(Number).forEach(k=>{if((S.stars[k+'-7']||0)>0)c=Math.max(c,k)});return c}
const hellOpen=()=>hellRef()>=2||!!HR;
/* discesa in corso, salvata in S.hrun: d difficoltà, f prossimo piano, hp quota di Vita (null = piena), L piani vinti da pagare, w settimana, in 1 = battaglia aperta */
Object.defineProperty(window,'HR',{configurable:true,get:()=>S&&S.hrun||null,set:v=>{if(v)S.hrun={w:hellWeek(),L:[],in:0,...v};else delete S.hrun}});
/* bilanciamento sulla squadra reale: più corta (16 ondate invece di 30) ma più dura piano dopo piano.
   Vita dei nemici = mosse volute × danno medio della squadra; attacco = quota della Vita della squadra per colpo. */
const HELL_W=f=>f<=4?1:2;
function hellRef2(){const ids=[...new Set(hellTeam())],st=ids.map(id=>stats(HERO[id]));return{atk:st.reduce((a,x)=>a+x.atk,0)/Math.max(1,st.length),hp:st.reduce((a,x)=>a+x.hp,0)}}
/* composizione della settimana: boss dal capitolo 1 + (settimana mod 40), nemici dei piani dai capitoli vicini; uguale per le tre difficoltà */
function hellWeekCh(){const w=hellWeek();return((w%40)+40)%40+1}
function hellBuild(){const w=hellWeek(),bc=hellWeekCh();for(let i=STAGES.length-1;i>=0;i--)if(STAGES[i].hell)STAGES.splice(i,1);
 let sd=w*97+13;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
 const chs=[0,1,2,3].map(k=>((bc-1+k)%40)+1),pool=STAGES.filter(s=>chs.includes(s.ch)&&!s.world&&!s.boss).flatMap(s=>s.waves),boss=STAGES.find(s=>s.id===(lastOf(bc)||bc+'-7'))||STAGES.find(s=>s.boss&&typeof s.ch==='number');
 WCH.H=Object.assign({},chInfo(bc),{n:'Porta degli Inferi'});
 const comp=[];for(let f=1;f<=HELL_N;f++){const n=HELL_W(f),ws=[];for(let k=0;k<n;k++){const last=f===HELL_N&&k===n-1;ws.push(last?boss.waves[boss.waves.length-1]:pool[rnd()*pool.length|0])}comp.push(ws)}
 HELL_D.forEach((D,d)=>{for(let f=1;f<=HELL_N;f++){const R=pwTeam(hellX(d,f)),dC=2.3+.25*(f-1),n=HELL_W(f),waves=[];
  for(let k=0;k<n;k++){const last=f===HELL_N&&k===n-1,src=comp[f-1][k];
   /* mosse per ondata: 3,5 al piano 1, ~6,5 al piano 10; il boss finale ne vuole il 60% in più */
   const T=(3.5+.35*(f-1))*(last?1.6:1)*(k===n-1&&!last?1.1:1),hpTot=T*EPB.K*R.atk*.75,sum=src.reduce((a,q)=>a+q.hp,0)||1;
   waves.push(src.map(q=>{const e=EN[q.k]||{},hf=e.boss?.16:e.elite?.1:.06;
    return{...q,hp:Math.max(100,Math.round(hpTot*q.hp/sum/50)*50),atk:Math.max(10,Math.round(hf*dC*2.2*R.hp*(q.cd||2)/10/10)*10),def:e.boss?Math.round(R.atk*.6):e.elite?Math.round(R.atk*.3):0}}))}
  STAGES.push({ch:'H',dw:bc,id:'hell-'+d+'-'+f,hell:1,hw:w,hd:d,hf:f,world:'hell',wi:0,boss:f===HELL_N?1:0,at:[50,50],n:'Inferi '+D.n+' · Piano '+f,d:'',par:99,gold:0,exp:0,foe:boss.foe,waves})}})}
/* probabilità stimata di superare un piano: forza della squadra schierata rispetto al punto della storia del piano */
function hellChance(d,f){const R=hellRef2(),P=pwTeam(hellX(d,f)),r=Math.sqrt((R.atk/P.atk)*(R.hp/P.hp));return Math.max(.02,Math.min(.98,1/(1+Math.exp(-(r-1)*7))))}
const hellChanceTxt=p=>p>=.85?'Molto alta':p>=.6?'Alta':p>=.35?'Media':p>=.15?'Bassa':'Molto bassa';
/* squadra bloccata per tutta la discesa: personaggi ed equipaggiamento come alla partenza */
const hellLock=()=>{const tm=S.team.slice();return{tm,eq:Object.fromEntries(tm.map(id=>[id,(S.heroes[id].eq||[]).slice()]))}};
const hellTeam=()=>HR&&HR.tm||S.team;
function hellGo(f){if(!HR.tm)Object.assign(HR,hellLock());const i=STAGES.findIndex(s=>s.id==='hell-'+HR.d+'-'+f);STAGES[i].ids=HR.tm.slice();const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}
function hellStartRun(){if(HR){infPage();return}const e=enS();if(!window.__NOENERGY&&e.v<HELL_COST){openEnergy(HELL_COST,hellStartRun);return}
 if(!window.__NOENERGY){e.v-=HELL_COST;if(e.v<EN_MAX&&e.v+HELL_COST>=EN_MAX)e.t=Date.now();save();enDraw();qEv('energy',HELL_COST)}
 hellBuild();HR={f:1,hp:null,d:hellDsel(),dan:0,ms:0,mv:0,...hellLock()};save();$('pkov').classList.remove('on');hellGo(1)}
/* si prosegue: il piano che tocca, e solo quello */
function hellNext(){if(!HR)return;if(HR.w!==hellWeek()||HR.in&&HR.hp<=0){infPage();return}if(!STAGES.some(s=>s.id==='hell-'+HR.d+'-'+HR.f))hellBuild();$('over').classList.remove('on');$('pkov').classList.remove('on');hellGo(HR.f)}
/* la vita si conserva tra i piani; niente «Ritirati» negli Inferi */
{const ss=startStage;startStage=function(i){const H=!!(STAGES[i]&&STAGES[i].hell),own={};let r;if(H&&HR&&HR.eq)Object.keys(HR.eq).forEach(id=>{const s=S.heroes[id];if(s){own[id]=s.eq;s.eq=HR.eq[id].slice()}});try{r=ss(i)}finally{for(const id in own)S.heroes[id].eq=own[id]}$('retire').style.display=H?'none':'';if(H&&HR){if(HR.hp!=null)team.hp=Math.max(1,Math.min(team.max,Math.round(team.max*HR.hp)));HR.in=1;HR.hp=team.hp/team.max;save()}return r}}
/* la vita si salva a ogni turno e quando il gioco va in secondo piano: chiudere non serve a salvarsi */
const hellKeep=()=>{try{if(stage&&stage.hell&&HR&&HR.in&&team&&team.max){HR.hp=Math.max(0,team.hp/team.max);save()}}catch(e){}};
{const cw=checkWave;checkWave=async function(){const r=await cw.apply(this,arguments);if(stage&&stage.hell&&team.hp>0)hellKeep();return r}}
addEventListener('pagehide',hellKeep);document.addEventListener('visibilitychange',()=>{if(document.hidden)hellKeep()});
/* bottino ancora da incassare: oro, diamanti e premi con la stella dei piani già vinti */
function hellLoot(){const r={g:0,dia:0,ms:[]};if(!HR)return r;const H=hellS();HR.L.forEach(f=>{r.g+=hellGold(HR.d,f);if(f>=6)r.dia+=5*(HR.d+1);if(HELL_MS[f]&&!H.got[f])r.ms.push(f)});return r}
/* fine della discesa: si pagano tutti i piani vinti */
function hellClose(){const r={g:0,dia:0,cp:0,ms:[],L:[]};if(!HR)return r;r.L=HR.L.slice();const old=HR.w!==hellWeek()?HR.w:null;let cur=null;
 if(old!=null){cur=hellAll();hellFz=old;S.hell=HR.H||{w:old,d:[0,1,2].map(()=>({best:0,got:{},clears:0}))}}
 try{r.L.forEach(f=>{const p=hellPay(f);r.g+=p.g;r.dia+=p.dia;r.cp+=p.cp;r.ms.push(...p.ms)})}finally{if(old!=null){hellFz=null;S.hell=cur}else if(typeof hbBank==='function')r.lb=hbBank(HR);HR=null;save();setGold()}return r}
/* oro del piano: oro di un livello del punto della storia del piano × (0,3 + 0,1 × piano) */
const hellGold=(d,f)=>Math.round(pwGold(hellX(d,f))*(.45+.15*f)/50)*50;
function hellPay(f){const H=hellS(),r={g:hellGold(HR.d,f),dia:0,cp:0,ms:[]};S.gold+=r.g;if(f>=6)r.dia+=5*(HR.d+1);
 if(f>H.best&&[4,7,10].includes(f)){r.cp=Math.max(1,Math.round(.08*cpNeed(pwNow())));cpGive(r.cp)}/* record della settimana: copie per le fusioni */
 if(f>H.best){for(let k=H.best+1;k<=f;k++)if(HELL_MS[k]&&!H.got[k]){H.got[k]=1;const o=HELL_MS[k].g();wishGive(o);if(HELL_MS[k].x)HELL_MS[k].x();r.ms.push({k,o})}H.best=f}
 if(f===HELL_N){H.clears++;if(H.clears>1)r.dia+=100*(HR.d+1)}/* torre ripetuta */
 if(r.dia)addDia(r.dia);save();setGold();return r}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.hell))return fi(win,retired);if(!HR)return;busy=true;const f=stage.hf,box=$('overIn'),end=win&&f===HELL_N;infOv(f);HR.in=0;
 if(win){HR.L.push(f);if(HR.mv!=null)HR.cl={ms:Math.round(HR.ms),mv:HR.mv};if(!end){const a=team.hp/team.max;HR.f=f+1;HR.hp=Math.min(1,a+.1);save();box.innerHTML=infEndHTML('win',{f,hp:a,p:hellLoot(),st:HR});$('over').classList.add('on');$('hNext').onclick=()=>{show('lobby');infPage()};return}}
 const d=HR.d,p=hellClose();box.innerHTML=infEndHTML(end?'end':'lose',{f,p,best:hellS(d).best});$('over').classList.add('on');hbRanks(p.lb);
 $('hOut').onclick=()=>show('lobby');if(!end)$('hAgain').onclick=()=>{show('lobby');infPage()}}}
/* altezza da inquadrare nello sfondo di ogni piano (pagina in inferi_ui.js) */
const HELL_BP=[27,38,32,43,30,30,33,44,47,33];
function openHell(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 if(!hellOpen()){toast('La Porta degli Inferi si apre dopo aver battuto il boss del mondo 2');return}
 hellBuild();
 infPage(1)}/* la pagina è in inferi_ui.js */
{const b=document.querySelector('.o-hell');if(b){b.classList.remove('soon');b.removeAttribute('data-soon');b.setAttribute('aria-label','Porta degli Inferi: torre settimanale');b.onclick=openHell}}
