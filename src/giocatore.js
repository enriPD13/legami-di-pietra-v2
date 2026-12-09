/* ================= LIVELLO GIOCATORE =================
   Il livello giocatore è il tetto entro cui si possono allenare le eroine (insieme al tetto della rarità della carta).
   Si sale con l'esperienza giocatore (PE), che arriva da tutto ciò che si fa, pesata per rarità dell'evento:
   nemico 2 · nemico élite 6 · boss 20 · livello vinto 10 · piano degli Inferi 5+2×piano · busta 5 · premio di accesso 10
   missione 3 · forziere delle missioni 10…50 · fusione: 5 (NC) … 320 (LMAX), gli oggetti metà.
   Ogni livello dà premi che crescono con il livello: oro ed energia sempre, poi diamanti, clessidre,
   carte personaggio ed equipaggiamento sempre migliori; ogni 10 livelli un premio grande. */
const PL_MAX=200,PLXP=L=>Math.round(12+4*L+.15*L*L);
const PL_FUSE=[0,5,10,20,40,80,160,320];
function plS(){if(!S.pl){const mx=Math.max(1,...HEROES.filter(owned).map(h=>S.heroes[h.id].lv||1));S.pl={lv:mx,xp:0,pend:[]}}return S.pl}
const plv=()=>plS().lv;
/* premi del livello L */
function plRw(L){const out=[{k:'gold',v:Math.round(150*Math.pow(L,1.1)/50)*50},{k:'en',v:10+Math.floor(L/10)*2}];
 if(L%3===0)out.push({k:'dia',v:10+2*L});
 if(L%4===0)out.push({k:'hg',v:1+Math.floor(L/20)});
 if(L%5===0){for(let i=0;i<1+Math.floor(L/25);i++)out.push({k:'card',v:[5,5]});out.push({k:'item',v:Math.min(5,1+Math.floor(L/10))})}
 if(L%10===0){out.push({k:'whg',v:3},{k:'dia',v:50+5*L},{k:'card',v:[5,5]})}
 return out.map(r=>{const T={gold:v=>`${dfmt(v)} oro`,en:v=>`${v} Energia`,dia:v=>`${v} Diamanti`,hg:v=>`${v} Clessidr${v>1?'e':'a'} busta`,whg:v=>`${v} Clessidre Scelta`,item:v=>`Equipaggiamento ${GQ[v].n.toLowerCase()}`,card:()=>'Carta personaggio'};return{...r,t:T[r.k](r.v),ic:r.k==='card'?'card2':r.k}})}
function plXP(n,why){if(!n||!S||!S.heroes)return;const p=plS();if(p.lv>=PL_MAX)return;p.xp+=Math.round(n);let up=0;
 while(p.lv<PL_MAX&&p.xp>=PLXP(p.lv)){p.xp-=PLXP(p.lv);p.lv++;p.pend.push(p.lv);up++}
 if(up)HEROES.filter(owned).forEach(h=>gainExp(h,0));save();plDraw();if(up){toast(`⬆ Livello giocatore ${p.lv}!`);setTimeout(plFlush,400)}}
let plBusy=false;
async function plFlush(){const p=plS();if(plBusy||!p.pend.length)return;if($('v-battle').classList.contains('on')||$('pkov').classList.contains('on')||$('modal').classList.contains('on'))return;
 plBusy=true;try{while(p.pend.length){const L=p.pend.shift();save();const list=plRw(L),cards=[];for(const rw of list){const c=await giveRw(rw);if(c)cards.push(c)}save();setGold();
  $('pkov').classList.add('on');await rwPop(list,`Livello giocatore ${L}!`);if(cards.length){await cardReveal(cards,{title:`Livello ${L}`,chest:1})}$('pkov').classList.remove('on');$('pkov').innerHTML=''}}finally{plBusy=false;plDraw()}}
/* badge del livello nel menu principale */
function plDraw(){const p=plS();let b=document.getElementById('plbadge');const top=document.getElementById('topbar');if(!top)return;
 if(!b){let row=document.getElementById('plrow');if(!row){row=document.createElement('div');row.id='plrow';row.className='plrow';top.prepend(row)}b=document.createElement('button');b.type='button';b.id='plbadge';b.className='plb';b.onclick=plOpen;row.prepend(b)}
 const need=PLXP(p.lv),pc=p.lv>=PL_MAX?100:Math.round(p.xp/need*100);
 b.innerHTML=`<span class="plv"><small>LIV</small>${p.lv}</span><span class="plx"><i style="width:${pc}%"></i><b>${p.lv>=PL_MAX?'MAX':p.xp+' / '+need+' PE'}</b></span>`;b.setAttribute('aria-label',`Livello giocatore ${p.lv}`)}
function plOpen(){const p=plS(),nx=[p.lv+1,p.lv+2,p.lv+3].filter(L=>L<=PL_MAX);
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Livello giocatore ${p.lv}</h2>
 <p class="note">Le eroine non possono superare il livello giocatore. Si sale con tutto quello che fai: più è raro, più conta.</p>
 <ul class="rew"><li>Nemico sconfitto<b>2 PE</b></li><li>Nemico élite<b>6 PE</b></li><li>Boss<b>20 PE</b></li><li>Livello vinto<b>10 PE</b></li><li>Piano degli Inferi<b>5 + 2 × piano</b></li><li>Missione · busta · accesso<b>3 · 5 · 10 PE</b></li><li>Forzieri delle missioni<b>10 … 50 PE</b></li><li>Fusione (NC … LMAX)<b>5 … 320 PE</b></li></ul>
 <h3 class="sub">Prossimi premi</h3>${nx.map(L=>`<p class="note"><b>Livello ${L}</b>: ${plRw(L).map(r=>esc(r.t)).join(' · ')}</p>`).join('')}
 <button type="button" class="btn wide" id="cls2">Chiudi</button>`;
 $('modal').classList.add('on');$('cls').onclick=$('cls2').onclick=closeModal}
/* tetto di allenamento: il più basso tra rarità della carta e livello giocatore */
lvCap=h=>Math.min(RCAP[hrk(h)],plv());
/* ---- fonti di esperienza ---- */
let plTok=0;
{const ss=startStage;startStage=function(i){plTok=1;return ss(i)}}
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs(win,retired,rc);try{if(win&&plTok&&stage){plTok=0;plXP(10+stage.waves.flat().reduce((a,q)=>{const e=EN[q.k]||{};return a+(e.boss?20:e.elite?6:2)},0))}}catch(e){}return r}}
{const hp=hellPay;hellPay=function(f){const r=hp(f);plXP(5+2*f);return r}}
{const f=doFuse;doFuse=function(h,line,r){const ok=f(h,line,r);if(ok)plXP(PL_FUSE[Math.min(7,r+1)]);return ok}}
{const f=doEvolveItem;doEvolveItem=function(id){const ok=f(id);if(ok)plXP(PL_FUSE[Math.min(7,ok.s||1)]/2);return ok}}
{const ms=mission;mission=function(k){ms(k);if(k==='open1')plXP(5)}}
{const f=dClaim;dClaim=async function(){const was=dState().done;await f();if(!was&&dState().done)plXP(10)}}
{/* missioni e forzieri: si aggancia ai tasti della schermata */
 document.addEventListener('click',ev=>{const q=ev.target.closest('#pkov [data-q]'),c=ev.target.closest('#pkov [data-ch]');
  if(q){const m=qState().list[+q.dataset.q];if(m&&!m.c&&qDone(m))plXP(3)}
  if(c){const i=+c.dataset.ch,s=qState();if(!s.ch[i]&&qCount()>=QCH[i])plXP(10*(i+1))}},true)}
{const rl=renderLobby;renderLobby=function(){rl();plDraw();setTimeout(plFlush,700)}}
{const sh=show;show=function(v){const r=sh(v);if(v!=='battle')setTimeout(plFlush,600);return r}}

/* direzione dei personaggi nei dialoghi (impostata per ultima, dopo tutti i file che definiscono SPK): i buoni a sinistra guardano a destra, i cattivi a destra guardano a sinistra; flip:1 = ritratto specchiato */
['lumen','gnocco','bramante','cesare','cleopatra','elena','tomoe','kaori','rancore','vipra','ix9','grifo','splendore'].forEach(k=>{if(SPK[k])SPK[k].side='l'});
['lumen','bramante','splendore','coll','coll2','eco','ruk','hammurabi'].forEach(k=>{if(SPK[k])SPK[k].flip=1});
