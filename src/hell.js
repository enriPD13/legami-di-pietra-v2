/* ---- Porta degli Inferi: torre settimanale ----
   Tre difficoltà fisse, sempre aperte: Facile, Intermedio, Difficile. I nemici non dipendono dalla squadra: ogni difficoltà
   corrisponde a un tratto della storia (modello PW) e i piani salgono al suo interno; si vince se la squadra è all'altezza,
   con una probabilità che la schermata stima. 10 piani di fila (1 ondata nei piani 1-4, 2 nei piani 5-10), l'ultimo è il boss.
   Nemici e boss cambiano ogni settimana a rotazione regolare tra i capitoli 1-40 (non dipendono dal capitolo raggiunto).
   La vita della squadra si conserva tra i piani (+10% di cura). Se perdi, ti ritiri o chiudi il gioco, si ricomincia dal piano 1.
   Ingresso: 6 energia per corsa. Premi:
   - ogni piano vinto paga subito oro (e diamanti dal piano 6);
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
function hellAll(){const w=hellWeek();if(!S.hell||S.hell.w!==w||!S.hell.d)S.hell={w,d:[0,1,2].map(()=>({best:0,got:{},clears:0}))};return S.hell}
/* stato (record, premi ★, completamenti) della difficoltà in corso o scelta */
function hellS(d){return hellAll().d[d!=null?d:HR&&HR.d!=null?HR.d:hellDsel()]}
/* capitolo di riferimento: l'ultimo il cui boss è stato battuto */
function hellRef(){let c=0;Object.keys(CHAPTERS).map(Number).forEach(k=>{if((S.stars[k+'-7']||0)>0)c=Math.max(c,k)});return c}
const hellOpen=()=>hellRef()>=2;
let HR=null; /* corsa in corso (solo in memoria: chiudere il gioco la annulla) */
/* bilanciamento sulla squadra reale: più corta (16 ondate invece di 30) ma più dura piano dopo piano.
   Vita dei nemici = mosse volute × danno medio della squadra; attacco = quota della Vita della squadra per colpo. */
const HELL_W=f=>f<=4?1:2;
function hellRef2(){const ids=[...new Set(S.team)],st=ids.map(id=>stats(HERO[id]));return{atk:st.reduce((a,x)=>a+x.atk,0)/Math.max(1,st.length),hp:st.reduce((a,x)=>a+x.hp,0)}}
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
  STAGES.push({ch:'H',dw:bc,id:'hell-'+d+'-'+f,hell:1,hd:d,hf:f,world:'hell',wi:0,boss:f===HELL_N?1:0,at:[50,50],n:'Inferi '+D.n+' · Piano '+f,d:'',par:99,gold:0,exp:0,foe:boss.foe,waves})}})}
/* probabilità stimata di superare un piano: forza della squadra schierata rispetto al punto della storia del piano */
function hellChance(d,f){const R=hellRef2(),P=pwTeam(hellX(d,f)),r=Math.sqrt((R.atk/P.atk)*(R.hp/P.hp));return Math.max(.02,Math.min(.98,1/(1+Math.exp(-(r-1)*7))))}
const hellChanceTxt=p=>p>=.85?'Molto alta':p>=.6?'Alta':p>=.35?'Media':p>=.15?'Bassa':'Molto bassa';
function hellGo(f){const i=STAGES.findIndex(s=>s.id==='hell-'+HR.d+'-'+f);const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}
function hellStartRun(){const e=enS();if(!window.__NOENERGY&&e.v<HELL_COST){openEnergy(HELL_COST,hellStartRun);return}
 if(!window.__NOENERGY){e.v-=HELL_COST;if(e.v<EN_MAX&&e.v+HELL_COST>=EN_MAX)e.t=Date.now();save();enDraw();qEv('energy',HELL_COST)}
 hellBuild();HR={f:1,hp:null,d:hellDsel()};$('pkov').classList.remove('on');hellGo(1)}
/* la vita si conserva tra i piani */
{const ss=startStage;startStage=function(i){const r=ss(i);if(STAGES[i]&&STAGES[i].hell&&HR&&HR.hp!=null)team.hp=Math.max(1,Math.min(team.max,Math.round(team.max*Math.min(1,HR.hp+.1))));return r}}
/* oro del piano: oro di un livello del punto della storia del piano × (0,3 + 0,1 × piano) */
const hellGold=(d,f)=>Math.round(pwGold(hellX(d,f))*(.45+.15*f)/50)*50;
function hellPay(f){const H=hellS(),out=[];const g=hellGold(HR.d,f);S.gold+=g;out.push(`+${g.toLocaleString('it-IT')} oro`);if(f>=6){addDia(5*(HR.d+1));out.push('+'+5*(HR.d+1)+' 💎')}
 if(f>H.best&&[4,7,10].includes(f)){const n=Math.max(1,Math.round(.08*cpNeed(pwNow())));cpGive(n);out.push(`+${n} ${n>1?'copie':'copia'} per i titolari`)}/* record della settimana: copie per le fusioni */
 const ms=[];if(f>H.best){for(let k=H.best+1;k<=f;k++)if(HELL_MS[k]&&!H.got[k]){H.got[k]=1;const o=HELL_MS[k].g();wishGive(o);if(HELL_MS[k].x)HELL_MS[k].x();ms.push({k,o})}H.best=f}
 if(f===HELL_N){H.clears++;if(H.clears>1){addDia(100*(HR.d+1));out.push('+'+100*(HR.d+1)+' 💎 (torre ripetuta)')}}
 save();setGold();return{out,ms}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.hell))return fi(win,retired);busy=true;const f=stage.hf,box=$('overIn');
 if(!win){HR=null;box.innerHTML=`<h2>${retired?'Ritirata':'Sconfitta'} al piano ${f}</h2><p class="note">Negli Inferi non si torna indietro: la corsa riparte dal piano 1. Il tuo record della settimana è il piano ${hellS().best}.</p><div class="row2"><button class="btn2" type="button" id="hOut">Esci</button><button class="btn" type="button" id="hAgain">Riprova (${HELL_COST} ⚡)</button></div>`;
  $('over').classList.add('on');$('hOut').onclick=()=>{show('lobby')};$('hAgain').onclick=()=>{$('over').classList.remove('on');hellStartRun()};return}
 HR.hp=team.hp/team.max;const p=hellPay(f),end=f===HELL_N;
 box.innerHTML=`<h2>${end?'Inferi conquistati!':'Piano '+f+' superato'}</h2>${end?'<p class="note">Hai attraversato tutti i 10 piani della Porta degli Inferi.</p>':`<p class="note">Vita della squadra: ${Math.round(HR.hp*100)}% (+10% al prossimo piano). Se esci, la corsa finisce.</p>`}
  <ul class="rew">${p.out.map(t=>`<li>Premio del piano<b>${t}</b></li>`).join('')}${p.ms.map(m=>`<li>★ Record piano ${m.k}<b>${esc(m.o.card?m.o.card.n:m.o.t)}</b></li>`).join('')}</ul>
  ${p.ms.length?`<div class="hcards">${p.ms.map(m=>wishFace(m.o)).join('')}</div>`:''}
  <div class="row2">${end?'<button class="btn" type="button" id="hOut">Torna al menu</button>':`<button class="btn2" type="button" id="hQuit">Abbandona</button><button class="btn" type="button" id="hNext">Piano ${f+1} ▸</button>`}</div>`;
 $('over').classList.add('on');
 if(end){HR=null;$('hOut').onclick=()=>show('lobby')}else{$('hNext').onclick=()=>{HR.f=f+1;$('over').classList.remove('on');hellGo(f+1)};$('hQuit').onclick=()=>{HR=null;show('lobby')}}}}
/* schedina di un piano: colore che scende dall'oro al viola, sfondo dall'archivio, anteprima dei chibi dei nemici a destra;
   l'ultimo piano è grande il doppio, con l'illustrazione del boss come sfondo e il suo chibi a destra */
const HELL_BG=['bg_c05','bg_roma','bg_egitto','bg_sengoku','bg_c10','bg_battle','bg_neon','bg_team','bg_orbit'];
const HELL_BP=[27,38,32,43,30,30,33,44,47,33];
function hellCard(f,H,d){const ms=HELL_MS[f],done=H.best>=f,st=STAGES.find(s=>s.id==='hell-'+d+'-'+f),last=f===HELL_N;
 const ks=st?[...new Set(st.waves.flat().map(q=>q.k))].filter(k=>EN[k]):[],bk=ks.find(k=>EN[k].boss),hu=(405-(f-1)*12)%360;
 const shown=last&&bk?[bk]:ks.filter(k=>!EN[k].boss).slice(0,3),bg=last&&bk&&EN[bk].ill?`img/ill_${EN[bk].ill}.jpg`:`img/${HELL_BG[(f-1)%HELL_BG.length]}.jpg`,ni=ARTF.has('bg_inf_'+f+'.jpg');/* anteprima = sfondo di battaglia del girone; HELL_BP: altezza da inquadrare */
 const K=HELL_D[d].rw,mt=ms?ms.t.replace(/(\d+) 💎/g,(_,n)=>n*K+' 💎'):'',rw=ms?(H.got[f]?'✔︎ ':'★ ')+esc(mt):`${dfmt(hellGold(d,f))} oro${f>=6?' + '+5*(d+1)+' 💎':''}`;
 return`<div class="hrow${done?' ok':''}${last?' hfin':''}" style="--hc:hsla(${hu},85%,30%,.94);--hc2:hsl(${hu},95%,62%);--bg:url(${ni?'img/bg_inf_'+f+'.jpg':bg})${ni?';--bp:'+HELL_BP[f-1]+'%':''}">
  <span class="hf">${f}${last?'':`<em>${HELL_W(f)} ${HELL_W(f)>1?'ondate':'ondata'}</em>`}</span><span class="hin"><b>${last?'Piano finale':'Piano '+f}</b>${last?`<small>${bk?esc(EN[bk].n)+' · ':''}${HELL_W(f)} ondate</small>`:''}<span class="hr">${rw}</span></span>
  <span class="hch">${shown.map(k=>`<i style="background-image:url(img/spr_${EN[k].img}.webp)"></i>`).join('')}</span>${done?'<span class="hok">✔︎</span>':''}</div>`}
function openHell(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 if(!hellOpen()){toast('La Porta degli Inferi si apre dopo aver battuto il boss del mondo 2');return}
 if(!STAGES.some(s=>s.hell&&s.hd!=null))hellBuild();
 const d=hellDsel(),H=hellS(d),days=7-((new Date().getDay()+6)%7),bc=hellWeekCh(),p=hellChance(d,HELL_N);
 ov.innerHTML=`<div class="pkbox gsf hellp"><h2>Porta degli Inferi</h2>
  <div class="hdiff">${HELL_D.map((D,k)=>`<button type="button" data-hd="${k}" style="--dc:${D.c}"${k===d?' aria-pressed="true"':''}><b>${D.n}</b><small>record ${hellS(k).best}/10</small></button>`).join('')}</div>
  <p class="sub"><span>Nemici della settimana: ${esc(chInfo(bc).n)} e dintorni · probabilità di farcela: <b style="color:${HELL_D[d].c}">${hellChanceTxt(p)}</b></span></p>
  <div class="hlad">${Array.from({length:HELL_N},(_,k)=>hellCard(HELL_N-k,H,d)).join('')}</div>
  <p class="sub hft">10 piani di fila · +10% di vita a ogni piano · se perdi riparti dal piano 1${H.clears?` · completata ${H.clears} ${H.clears===1?'volta':'volte'}`:''} · premi ★ una volta a settimana</p>
  <div class="row2"><button class="btn2" type="button" id="hClose">Chiudi</button><button class="btn" type="button" id="hGo" aria-label="Entra, difficoltà ${HELL_D[d].n}, ${HELL_COST} energia">Entra (${HELL_COST} ⚡)</button></div></div>`;
 ov.classList.add('on');$('hClose').onclick=()=>ov.classList.remove('on');uiPage({info:'.hft',close:'hClose',cls:'hlpg',ac:'#ff7a3a',ac2:'#ffe0c8',bg:'img/inf_banner.jpg',right:`<div class="arcd"><small>cambia tra</small><b>${days} ${days===1?'giorno':'giorni'}</b></div>`});$('hGo').onclick=hellStartRun;
 ov.querySelectorAll('[data-hd]').forEach(b=>b.onclick=()=>{S.hellD=+b.dataset.hd;save();openHell()})}
{const b=document.querySelector('.o-hell');if(b){b.classList.remove('soon');b.removeAttribute('data-soon');b.setAttribute('aria-label','Porta degli Inferi: torre settimanale');b.onclick=openHell}}
