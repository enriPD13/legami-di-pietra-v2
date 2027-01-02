/* ================= RECLUTE: legami d'epoca, spedizioni, allenamento della panchina (riequilibrio dic 2026) =================
   - Legame d'epoca: due o più reclute della stessa epoca (l'epoca N e il suo filler N) in squadra: +10% ATK a ciascuna e una battuta a inizio battaglia.
   - Spedizioni: dal capitolo 20, a capitolo finito, sulla mappa c'è «Spedizione»: si gioca il livello N-6 con una squadra di sole reclute
     (scelta prima di partire). Una volta al giorno per capitolo: +1 copia a ogni recluta della spedizione e 30 fiches; la prima volta anche 50 diamanti.
   - Allenamento della panchina: ogni 10 vittorie i personaggi posseduti fuori squadra che sono più di 5 livelli sotto la media della squadra salgono di 1.
   - Allenamento scontato: le reclute sotto il livello medio della squadra salgono di livello a metà prezzo. */
const bondKey=h=>h&&h.rc&&typeof h.ch==='number'&&typeof EPOCHE!=='undefined'&&EPOCHE[h.ch-4]?EPOCHE[h.ch-4].num:null;
function bondGroups(ids){const g={};(ids||S.team).forEach(id=>{const k=bondKey(HERO[id]);if(k!=null)(g[k]=g[k]||[]).push(id)});return Object.entries(g).filter(([,l])=>l.length>=2).map(([k,l])=>({k:+k,ids:l,ep:(EPOCHE.find(E=>E.kind==='epoca'&&E.num===+k)||{}).n||''}))}
const BOND_SAY=['Come ai vecchi tempi, {b}!','{b}, copriamoci le spalle come allora.','Stessa epoca, stessa testardaggine. Andiamo, {b}!','{b}! Non pensavo di rivederti qui.'];
function bondApply(){const G=bondGroups(TEAM.map(u=>u.id));if(!G.length)return;G.forEach(g=>{const us=TEAM.filter(u=>g.ids.includes(u.id));us.forEach(u=>u.atk=Math.round(u.atk*1.1));
  const[a,b]=us;setTimeout(()=>{try{float(a.pos[0]+30,a.pos[1]-150,'Legame d\'epoca · +10% ATK','#ffd36a',1);say(a,BOND_SAY[Math.random()*BOND_SAY.length|0].replace('{b}',b.h.name.split(' ')[0]))}catch(e){}},700)})}
/* nella Formazione: i legami attivi */
{const ts=teamSummary;teamSummary=function(mode){const G=bondGroups(),r=ts(mode);if(mode==='abil'){/* qui servono i dati, non il testo */G.forEach(g=>r.bon.push({who:g.ids.map(id=>HERO[id]),t:'Legame d\'epoca',d:'+10% ATK'+(g.ep?' · '+esc(g.ep):'')}));return r}return r+(G.length?`<p class="note ok">🔗 Legame d'epoca${G.length>1?'i':''}: ${G.map(g=>g.ids.map(id=>esc(HERO[id].name)).join(' e ')+(g.ep?' ('+esc(g.ep)+')':'')).join(' · ')} → +10% ATK</p>`:'')}}

/* ---- allenamento scontato per le reclute sotto la media della squadra ---- */
const teamAvgLv=()=>{const t=S.team.filter(id=>S.heroes[id]);return t.length?t.reduce((a,id)=>a+S.heroes[id].lv,0)/t.length:1};
{const lg=lvGold;lvGold=function(h,L){const c=lg(h,L),l=L||S.heroes[h.id].lv;if(h.rc&&l<teamAvgLv()&&l>lvTopOwned()-10)return Math.round(c/2/10)*10;return c}}

/* ---- allenamento della panchina ---- */
function benchTrain(){S.bench=(S.bench||0)+1;if(S.bench%10)return;const avg=teamAvgLv();HEROES.forEach(h=>{if(!owned(h)||S.team.includes(h.id)||h.guest)return;const st=S.heroes[h.id];if(st.lv<avg-5&&st.lv<lvCap(h)){st.lv++;/* l'esperienza presa in mare resta */}})}

/* ---- spedizioni ---- */
const spedS=()=>{if(!S.sped)S.sped={d:0,done:{},first:{}};if(S.sped.d!==dToday()){S.sped.d=dToday();S.sped.done={}}return S.sped};
const spedOk=c=>typeof c==='number'&&c>=20&&CHAPTERS[c]&&chDone(c);
const spedStage=c=>STAGES.findIndex(s=>s.id===c+'-6');
const spedPool=()=>HEROES.filter(h=>owned(h)&&h.rc&&!h.guest&&!STARTERS.includes(h.id)).sort((a,b)=>{const p=x=>{const s=stats(x);return s.atk+s.hp/10};return p(b)-p(a)});
let spedPick=[];
function spedOpen(c){const P=spedPool();if(P.length<1){toast('Ti serve almeno una recluta');return}if(!spedPick.length||spedPick.some(id=>!P.find(h=>h.id===id)))spedPick=P.slice(0,4).map(h=>h.id);const done=spedS().done[c];
 const draw=()=>{$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>🧭 Spedizione · ${esc(chShort(CHAPTERS[c],c))}</h2>
  <p class="note">Solo reclute: scegline fino a 4. Si gioca il livello ${c}-6. ${done?'<b>Oggi l\'hai già fatta</b>: puoi rigiocarla, ma senza i premi della spedizione.':'Premio di oggi: +1 copia a ogni recluta della squadra e 30 fiches'+(spedS().first[c]?'':', la prima volta anche 50 💎')+'.'}</p>
  ${bondGroups(spedPick).length?`<p class="note ok">🔗 Legame d'epoca attivo: +10% ATK</p>`:''}
  <div class="spedl">${P.map(h=>{const on=spedPick.includes(h.id),st=S.heroes[h.id],s=stats(h);return`<button type="button" class="spedh${on?' on':''}" data-h="${h.id}" style="--c:${EL[h.el].c}"><img src="${heroChibi(h)}" alt=""><b>${esc(h.name)}</b><small>Liv. ${st.lv} · ${CLS[h.cls]} · ⚔ ${fmt(s.atk)}</small></button>`}).join('')}</div>
  <button type="button" class="btn wide" id="spedGo"${spedPick.length?'':' disabled'}>Parti con ${spedPick.length} recluta${spedPick.length===1?'':'e'}</button>`;
  $('modal').classList.add('on','big');$('cls').onclick=closeModal;
  $('modalBox').querySelectorAll('.spedh').forEach(b=>b.onclick=()=>{const id=b.dataset.h,i=spedPick.indexOf(id);if(i>=0)spedPick.splice(i,1);else if(spedPick.length<4)spedPick.push(id);else{toast('Massimo 4 reclute');return}draw()});
  $('spedGo').onclick=()=>{const i=spedStage(c);if(i<0)return;closeModal();const sp=spedS();sp.prev=S.team.slice();sp.on=c;S.team=spedPick.slice();save();window.__sped=c;startStage(i)}};draw()}
function spedRestore(){const sp=S.sped;if(sp&&sp.prev){S.team=sp.prev;delete sp.prev;delete sp.on;save()}window.__sped=0}
try{if(S.sped&&S.sped.prev)spedRestore()}catch(e){}/* app chiusa a metà spedizione */
{const f=finish;finish=function(win,retired){if(win)try{benchTrain()}catch(e){}
  const c=window.__sped;if(c&&win){const sp=spedS();if(!sp.done[c]){sp.done[c]=1;const ids=S.team.slice(),cc=ensureC().cards,rw=[{k:'fic',v:30}];ids.forEach(id=>{cc['h:'+id]=(cc['h:'+id]||0)+1});ntFicAdd(30);
   if(!sp.first[c]){sp.first[c]=1;addDia(50);rw.push({k:'dia',v:50})}save();
   setTimeout(()=>rwPop([...rw.map(qRw),...ids.map(id=>({t:'1 copia di '+HERO[id].name,ic:'card'}))],'Spedizione riuscita!'),1400)}}
  return f(win,retired)}}
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs(win,retired,rc);if(window.__sped)spedRestore();return r}}
{const ss=startStage;startStage=function(i){if(window.__sped&&!(S.sped&&S.sped.prev))window.__sped=0;return ss(i)}}
/* pulsante sulla mappa */
{const rm=renderMap;renderMap=function(){rm();try{const c=selCh;if(!spedOk(c)||typeof c!=='number')return;const l=$('mapfoot');if(!l||l.querySelector('.spedbtn'))return;const b=document.createElement('button');b.type='button';b.className='spedbtn';
  b.innerHTML=`<span>🧭 Spedizione</span><small>${spedS().done[c]?'fatta oggi':'solo reclute'}</small>`;b.onclick=()=>spedOpen(c);l.insertBefore(b,l.firstChild)}catch(e){}}}
