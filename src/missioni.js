/* ================= MISSIONI GIORNALIERE =================
   Ispirate ad Archero (missioni del giorno con barra di attività), Pokémon Pocket e Marvel Snap (forzieri a soglia).
   - Ogni giorno escono 30 missioni (sempre "Entra nel gioco" + 29 pescate dal mazzo di 59: 19 tipi in 3 gradi + 2 singole)
     e una si può cambiare gratis. Tutti i premi sono triplicati rispetto alla prima versione.
   - Ogni missione completata dà subito un piccolo premio (energia, oro, diamanti, clessidre).
   - Le missioni completate sbloccano 5 forzieri: a 6, 9, 15, 18 e 24 missioni. Per aprire l'ultimo ne bastano 24 su 30:
     il giocatore sceglie quali fare.
   - A mezzanotte tutto si rinnova (missioni non ritirate e forzieri non aperti si perdono). */
const QBASE=[
 {k:'login',t:'Entra nel gioco',n:1,rw:{k:'en',v:5},one:1},
 {k:'win',t:'Vinci {n} livelli',n:3,rw:{k:'gold',m:.6}},
 {k:'win3',t:'Vinci {n} livelli con 3 stelle',n:2,rw:{k:'dia',v:5}},
 {k:'boss',t:'Sconfiggi {n} boss',t1:'Sconfiggi un boss',n:1,rw:{k:'en',v:10}},
 {k:'kill',t:'Sconfiggi {n} nemici',n:30,rw:{k:'gold',m:.5}},
 {k:'skill',t:'Usa {n} abilità in battaglia',n:8,rw:{k:'en',v:5}},
 {k:'weak',t:'Colpisci {n} volte un punto debole',n:15,rw:{k:'gold',m:.5}},
 {k:'chain6',t:'Fai una catena da 6 gemme in {n} livelli',n:2,rw:{k:'dia',v:5}},
 {k:'par',t:'Vinci {n} livelli entro le mosse previste',n:2,rw:{k:'gold',m:.6}},
 {k:'hp50',t:'Vinci {n} livelli con più di metà vita',n:2,rw:{k:'en',v:5}},
 {k:'sup',t:'Usa {n} Mosse Supreme',t1:'Usa una Mossa Suprema',n:1,rw:{k:'dia',v:5}},
 {k:'energy',t:'Spendi {n} energia',n:25,rw:{k:'en',v:10}},
 {k:'open',t:'Apri {n} buste',t1:'Apri una busta',n:1,rw:{k:'hg',v:1}},
 {k:'wonder',t:'Usa {n} Scelte del Destino',t1:'Usa una Scelta del Destino',n:1,rw:{k:'whg',v:1}},
 {k:'fuse',t:'Fai {n} fusioni di carte o oggetti',t1:'Fondi una carta o un oggetto',n:1,rw:{k:'gold',m:.7}},
 {k:'train',t:'Fai salire di livello le eroine {n} volte',n:2,rw:{k:'en',v:5}},
 {k:'equip',t:'Equipaggia {n} oggetti',n:3,rw:{k:'gold',m:.4}},
 {k:'buy',t:'Compra {n} oggetti nel Negozio',t1:'Compra un oggetto nel Negozio',n:1,rw:{k:'dia',v:5}},
 {k:'spend',t:'Spendi {n} oro',n:2000,rw:{k:'en',v:10}},
 {k:'bonus',t:'Gioca {n} battaglie speciali (mondi bonus, Inferi, Nave, Arena)',t1:'Gioca una battaglia speciale (mondi bonus, Inferi, Nave, Arena)',n:1,rw:{k:'dia',v:5}},
 {k:'claim',t:'Ritira il premio di accesso',n:1,rw:{k:'gold',m:.4},one:1}];
/* ogni missione esiste in 3 gradi (obiettivo ×1, ×2, ×3, premio in proporzione); tutti i premi sono triplicati */
const QRWX=3,QPOOL=QBASE.flatMap(b=>(b.one?[1]:[1,2,3]).map(g=>{const n=b.n*g,rw={...b.rw};if(rw.v)rw.v*=g*QRWX;if(rw.m)rw.m*=g*QRWX;return{...b,id:b.k+'#'+g,g,n,rw,t:n===1&&b.t1?b.t1:b.t}}));
const QBY=Object.fromEntries(QPOOL.map(q=>[q.id,q])),QN=30,QCH=[6,9,15,18,24];
const QCHEST=[
 {n:'Forziere di legno',c:'#b07a45',rw:()=>[{k:'gold',m:4.5},{k:'en',v:30}]},
 {n:'Forziere di bronzo',c:'#d08a4a',rw:()=>[{k:'dia',v:45},{k:'item',v:2},{k:'item',v:2},{k:'item',v:2}]},
 {n:'Forziere d\'argento',c:'#c8d4e4',rw:()=>[{k:'copy',m:.1},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'gold',m:6},{k:'hg',v:6}]},
 {n:'Forziere d\'oro',c:'#ffd21a',rw:()=>[{k:'dia',v:75},{k:'item',v:3},{k:'item',v:3},{k:'item',v:3},{k:'en',v:45}]},
 {n:'Forziere leggendario',c:'#c04bff',rw:()=>[{k:'copy',m:.2},...[...Array(4)].map(()=>({k:'card',v:[5,5]}))].concat([{k:'dia',v:150},{k:'item',v:4},{k:'item',v:4},{k:'item',v:4},{k:'whg',v:9}])}];
/* premio con testo e icona, nel formato di giveRw/rwPop */
function qRw(r){const x={...r};if(x.k==='copy'&&x.m!=null){const v=x.m*cpNeed(pwNow());if(v<.75){x.k='card';x.v=[5,5];delete x.m}else x.v=Math.round(v)}/* a inizio storia servono poche copie: al loro posto una carta personaggio */if(x.k==='gold'&&x.m!=null){x.v=Math.max(50,Math.round(goldRw(x.m)/50)*50)}
 const T={gold:v=>`${dfmt(v)} oro`,en:v=>`${v} Energia`,dia:v=>`${v} Diamanti`,hg:v=>`${v} Clessidr${v>1?'e':'a'} d'oro`,whg:v=>`${v} Clessidr${v>1?'e':'a'} d'argento`,item:v=>`Equipaggiamento ${GQ[v].n.toLowerCase()}`,card:()=>'Carta personaggio',copy:v=>`${v} ${v>1?'copie':'copia'} per i titolari`};
 x.t=T[x.k](x.v);x.ic=x.k==='card'||x.k==='copy'?'card2':x.k;return x}
const qTxt=q=>q.t.replace('{n}',q.n.toLocaleString('it-IT'));
/* ---- stato del giorno ---- */
function qState(){const t=dToday();if(!S.qd||S.qd.day!==t||S.qd.v!==2){const rng=seeded(t*7919+17),rest=QPOOL.filter(q=>q.k!=='login').map(q=>q.id);
  for(let i=rest.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
  S.qd={day:t,v:2,list:['login#1',...rest.slice(0,QN-1)].map(id=>({id,k:QBY[id].k,p:0,c:0})),ch:[0,0,0,0,0],sw:0};save()}
 return S.qd}
const qDone=m=>m.p>=QBY[m.id].n,qCount=()=>qState().list.filter(qDone).length;
const qReady=()=>{const s=qState();return s.list.some(m=>qDone(m)&&!m.c)||QCH.some((n,i)=>qCount()>=n&&!s.ch[i])};
function qBadge(){document.querySelectorAll('[data-side=missions]').forEach(b=>b.classList.toggle('dot',qReady()))}
function qEv(k,n=1){if(!S||!S.heroes)return;const s=qState();let any=0;
 s.list.forEach(m=>{if(m.k!==k||qDone(m))return;m.p=Math.min(QBY[m.id].n,m.p+n);any=1;if(qDone(m))toast('✔ Missione completata: '+qTxt(QBY[m.id]))});if(any){save();qBadge()}}
/* ---- eventi del gioco ---- */
{const ms=mission;mission=function(k){ms(k);if(k==='login')qEv('login');else if(k==='open1')qEv('open');else if(k==='wonder')qEv('wonder')}}
let qTok=0;/* una sola registrazione per battaglia */
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs(win,retired,rc);try{if(stage&&!retired&&qTok){qTok=0;qEv('skill',BS.skill||0);qEv('weak',BS.weak||0);
  const special=!!stage.world||typeof stage.ch!=='number';if(special)qEv('bonus');
  if(win){qEv('win');if((S.stars[stage.id]||0)>=3||BS.st3)qEv('win3');if(stage.boss)qEv('boss');if(moves<=stage.par)qEv('par');if((BS.hp||0)>50)qEv('hp50');if((BS.chain||0)>=6)qEv('chain6');
   qEv('kill',stage.waves.reduce((a,w)=>a+w.length,0))}}}catch(e){}return r}}
{const sd=supDo;supDo=async function(u){qEv('sup');return sd(u)}}
{const ss=startStage;startStage=function(i){qTok=1;const b=typeof enS==='function'?enS().v:0;const r=ss(i);const a=typeof enS==='function'?enS().v:0;if(b>a)qEv('energy',b-a);return r}}
{const f=doFuse;doFuse=function(...a){const r=f(...a);if(r)qEv('fuse');return r}}
{const f=doEvolveItem;doEvolveItem=function(...a){const r=f(...a);if(r)qEv('fuse');return r}}
{const f=equipOn;equipOn=function(...a){const r=f(...a);qEv('equip');return r}}
{const f=dClaim;dClaim=async function(){const was=dState().done;await f();if(!was&&dState().done)qEv('claim')}}
{const sg=setGold;let last=null;setGold=function(){sg();if(!S)return;if(last!=null&&S.gold<last){qEv('spend',last-S.gold);if($('v-shop')&&$('v-shop').classList.contains('on'))qEv('buy')}last=S.gold}}
$('squad').addEventListener('click',ev=>{const b=ev.target.closest('[data-act=train],[data-act=trainmax]');if(!b||b.disabled)return;const g=S.gold;setTimeout(()=>{if(S.gold<g)qEv('train')},0)},true);
/* ---- grafica: forziere disegnato ---- */
const qChestSVG=(c,open)=>`<svg viewBox="0 0 48 40" class="qchs"><path d="M6 16h36v20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="${c}" stroke="#2a1a10" stroke-width="2"/>${open?`<path d="M6 16 L10 4h28l4 12z" fill="${c}" stroke="#2a1a10" stroke-width="2" opacity=".85" transform="translate(0,-5) rotate(-12 6 16)"/><circle cx="24" cy="18" r="9" fill="#fff6c8" opacity=".55"/>`:`<path d="M6 16a18 11 0 0 1 36 0z" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`}<path d="M6 22h36" stroke="#2a1a10" stroke-width="2" opacity=".6"/><rect x="20" y="18" width="8" height="9" rx="1.5" fill="#ffd36b" stroke="#2a1a10" stroke-width="1.5"/><path d="M14 16v22M34 16v22" stroke="#00000044" stroke-width="3"/></svg>`;
/* ---- schermata ---- */
function qLeft(){const d=new Date(),e=new Date(d);e.setHours(24,0,0,0);const m=Math.max(1,Math.ceil((e-d)/6e4));return`${Math.floor(m/60)} h ${m%60} min`}
function questHTML(){const s=qState(),n=qCount();let pct=100;for(let i=0;i<QCH.length;i++)if(n<QCH[i]){const pv=i?QCH[i-1]:0;pct=(i+(n-pv)/(QCH[i]-pv))/QCH.length*100;break}
 const chests=QCH.map((need,i)=>{const C=QCHEST[i],ok=n>=need,got=s.ch[i];return`<button type="button" class="qch${got?' got':ok?' rdy':''}" data-ch="${i}" style="left:${(i+1)/QCH.length*100}%;--cc:${C.c}" aria-label="${esc(C.n)}: ${need} missioni">${qChestSVG(C.c,got)}<small>${got?'✔':need}</small></button>`}).join('');
 const rowOf=(m,i)=>{const q=QBY[m.id],d=qDone(m),rw=qRw(q.rw),pc=Math.round(m.p/q.n*100);
  return`<li class="qm${d?' done':''}${m.c?' got':''}"><div class="qmt"><b>${esc(qTxt(q))}</b><div class="qbar"><i style="width:${pc}%"></i><span>${m.p.toLocaleString('it-IT')} / ${q.n.toLocaleString('it-IT')}</span></div></div>
  <div class="qmr">${rwIc(rw)}<small>${esc(rw.t)}</small></div>
  ${m.c?'<span class="qok">✔</span>':d?`<button type="button" class="btn qgo" data-q="${i}">Ritira</button>`:(!s.sw&&!m.x&&m.k!=='login'&&m.k!=='claim'?`<button type="button" class="btn2 qsw" data-sw="${i}" title="Cambia missione (1 al giorno)">↻</button>`:'<span class="qok off">○</span>')}</li>`},rows=s.list.map((m,i)=>m.x?'':rowOf(m,i)).join(''),
  xrows=QXG.map(([g,h])=>{const r=s.list.map((m,i)=>m.x===g?rowOf(m,i):'').join('');return r?`<h4 class="qxh">${h}</h4><ul class="qlist">${r}</ul>`:''}).join('');
 return`<div class="dlw qw"><div class="clh dlh"><b>Missioni del giorno</b><button type="button" class="clx" id="qx" aria-label="Chiudi">✕</button></div>
 <div class="dlbody">
 <div class="qtop"><span><b>${n}/${s.list.length}</b> fatte</span><small>Nuove tra ${qLeft()}</small></div>${s.list.some(m=>qDone(m)&&!m.c)?`<button type="button" class="btn wide" id="qall">Ritira tutti i premi (${s.list.filter(m=>qDone(m)&&!m.c).length})</button>`:''}
 <div class="qtrack"><div class="qline"><i style="width:${pct}%"></i></div>${chests}</div>
 <p class="dnote">Ogni missione completata ti avvicina ai forzieri: ne bastano ${QCH[4]} su ${s.list.length} per aprirli tutti, scegli tu quali fare. Contano anche le missioni speciali di Nave, Casinò e Arena, in fondo alla lista. Le battaglie valgono in ogni modalità, Inferi compresi. Puoi cambiare una missione al giorno (↻).</p>
 <ul class="qlist">${rows}</ul>${xrows}
 <button type="button" class="btn2 wide" id="qstars">Stelle dei capitoli</button></div></div>`}
function openQuests(){const ov=$('pkov');const draw=()=>{ov.innerHTML=questHTML();ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;bind()};
 const close=()=>{ov.classList.remove('on');ov.innerHTML='';qBadge()};
 const bind=()=>{$('qx').onclick=close;$('qstars').onclick=()=>{close();qOldMissions&&qOldMissions()};
  ov.querySelectorAll('[data-q]').forEach(b=>b.onclick=async()=>{const s=qState(),m=s.list[+b.dataset.q];if(!m||m.c||!qDone(m))return;m.c=1;const rw=qRw(QBY[m.id].rw);await giveRw(rw);save();setGold();await rwPop([rw],'Missione completata');draw()});
  if($('qall'))$('qall').onclick=async()=>{const s=qState(),ms=s.list.filter(m=>qDone(m)&&!m.c);if(!ms.length)return;const tot={};
   ms.forEach(m=>{m.c=1;const r=QBY[m.id].rw;const key=r.k;tot[key]=tot[key]||{...r,v:0,m:0};if(r.v)tot[key].v+=r.v;if(r.m)tot[key].m+=r.m});
   const list=Object.values(tot).map(r=>{if(!r.m)delete r.m;if(!r.v)delete r.v;return qRw(r)});for(const rw of list)await giveRw(rw);if(typeof plXP==='function')plXP(3*ms.length);save();setGold();await rwPop(list,ms.length+' missioni completate');draw()};
  ov.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const s=qState();if(s.sw)return;const i=+b.dataset.sw,have=s.list.map(m=>m.id),pool=QPOOL.filter(q=>!have.includes(q.id)&&!q.one);if(!pool.length)return;const q=pool[Math.random()*pool.length|0];s.list[i]={id:q.id,k:q.k,p:0,c:0};s.sw=1;save();draw()});
  ov.querySelectorAll('[data-ch]').forEach(b=>b.onclick=async()=>{const s=qState(),i=+b.dataset.ch;if(s.ch[i]){toast(QCHEST[i].n+': già aperto oggi');return}
   if(qCount()<QCH[i]){toast(`${QCHEST[i].n}: servono ${QCH[i]} missioni completate (${qCount()} ora)`);return}
   s.ch[i]=1;save();const list=QCHEST[i].rw().map(qRw),cards=[];for(const rw of list){const c=await giveRw(rw);if(c)cards.push(c)}save();setGold();
   await rwPop(list,QCHEST[i].n);if(cards.length){await cardReveal(cards,{title:QCHEST[i].n,chest:1})}draw()})};
 draw()}
/* il tasto «Missioni» del menu apre le missioni del giorno; le stelle dei capitoli restano raggiungibili da lì */
let qOldMissions=null;document.querySelectorAll('[data-side=missions]').forEach(b=>{qOldMissions=b.onclick;b.onclick=()=>openQuests()});
{const rl=renderLobby;renderLobby=function(){rl();qState();qEv('login');qBadge()}}

/* ---- missioni speciali dei minigiochi (in fondo alla lista, premi propri, contano per i forzieri e per il badge del mese, non si possono cambiare) ----
   La Nave dell'Avventura: 4 al giorno (dopo l'apertura della Nave); Non t'arrabbiare: 3 al giorno. */
const QXG=[['nave','⛵ La Nave dell\'Avventura'],['nt','🎲 Non t\'arrabbiare'],['ml','🌪 La Scalata del Mulinello'],['pr','🌼 Il Prato dei Goblin'],['arn','🏛️ Arena online']];
const QX=[
 {k:'nv_tappa',x:'nave',t:'Supera {n} tappe di un viaggio in mare',n:4,rw:{k:'nvsh',v:30}},
 {k:'nv_bat',x:'nave',t:'Vinci {n} battaglie in mare',n:2,rw:{k:'nvmat',v:4}},
 {k:'nv_ev',x:'nave',t:'Affronta {n} eventi del diario di bordo',n:2,rw:{k:'nvsh',v:25}},
 {k:'nv_rotta',x:'nave',t:'Completa una rotta fino al boss',n:1,rw:{k:'nvpv',v:1}},
 {k:'nv_sp',x:'nave',t:'Raccogli {n} spedizioni',n:2,rw:{k:'nvmat',v:5}},
 {k:'nv_spgo',x:'nave',t:'Manda {n} eroine in spedizione',n:3,rw:{k:'nvsh',v:20}},
 {k:'nv_yard',x:'nave',t:'Migliora una parte della nave',n:1,rw:{k:'dia',v:15}},
 {k:'nv_map',x:'nave',t:'Scopri {n} esagoni della mappa del tesoro',n:2,rw:{k:'nvsh',v:30}},
 {k:'nv_shop',x:'nave',t:'Compra qualcosa nella Bottega del Porto',n:1,rw:{k:'nvmat',v:3}},
 {k:'nt_roll',x:'nt',t:'Tira i dadi {n} volte',n:5,rw:{k:'fic',v:15}},
 {k:'nt_eat',x:'nt',t:'Mangia {n} pedine avversarie',n:2,rw:{k:'dado',v:2}},
 {k:'nt_out',x:'nt',t:'Fai uscire {n} pedine dalla base',n:2,rw:{k:'fic',v:20}},
 {k:'nt_home',x:'nt',t:'Porta una pedina nel corridoio d\'arrivo',n:1,rw:{k:'dado',v:2}},
 {k:'nt_shield',x:'nt',t:'Salva una pedina con lo scudo',n:1,rw:{k:'fic',v:25}},
 {k:'nt_sq',x:'nt',t:'Fermati su {n} caselle premio',n:2,rw:{k:'dia',v:10}},
 {k:'ml_draw',x:'ml',t:'Pesca {n} carte alla Scalata',n:5,rw:{k:'fic',v:15}},
 {k:'ml_tor',x:'ml',t:'Libera il Mulinello',n:1,rw:{k:'pes',v:1}},
 {k:'ml_cave',x:'ml',t:'Porta un\'eroina in una grotta',n:1,rw:{k:'fic',v:10}},
 {k:'ml_climb',x:'ml',t:'Sali di {n} caselle sul sentiero',n:30,rw:{k:'fic',v:20}},
 {k:'pr_win',x:'pr',t:'Fai fiorire un prato',n:1,rw:{k:'fic',v:15}},
 {k:'pr_open',x:'pr',t:'Scopri {n} caselle del prato',n:60,rw:{k:'dia',v:10}},
 {k:'pr_flag',x:'pr',t:'Segna {n} goblin con la bandierina',n:8,rw:{k:'fic',v:10}},
 {k:'pr_ab',x:'pr',t:'Usa {n} abilità nel prato',n:2,rw:{k:'en',v:10}},
 {k:'pr_clean',x:'pr',t:'Fai fiorire un prato senza svegliare goblin',n:1,rw:{k:'fic',v:25}},
 {k:'ar_gio',x:'arn',t:'Gioca {n} sfide nell\'Arena',n:3,rw:{k:'dia',v:15}},
 {k:'ar_raid',x:'arn',t:'Affronta il boss settimanale',n:1,rw:{k:'hg',v:3}},
 {k:'ar_vsw',x:'arn',t:'Vinci una sfida VS',n:1,rw:{k:'dia',v:20}},
 {k:'ar_vs',x:'arn',t:'Gioca {n} sfide VS',n:2,rw:{k:'gold',m:2}},
 {k:'ar_ff',x:'arn',t:'Completa una corsa di Fast & Furious',n:1,rw:{k:'en',v:20}},
 {k:'ar_rec',x:'arn',t:'Gioca {n} corse di Fast & Furious',n:2,rw:{k:'whg',v:3}},
 {k:'ml_vetta',x:'ml',t:'Porta un\'eroina in Vetta',n:1,rw:{k:'pes',v:2}}];
QX.forEach(q=>{const id=q.k+'#x';QBY[id]={...q,id,g:1}});
const qxOpen=g=>g==='nave'?typeof navOpen==='function'&&navOpen():g==='ml'?typeof mlS==='function':g==='pr'?typeof prS==='function':g==='arn'?typeof arnOk==='function'&&arnOk():typeof ntS==='function';
{const qs=qState;qState=function(){const s=qs();if(s.xd!==s.day)s.list=s.list.filter(m=>!m.x);if(s.xd!==s.day||[['nave'],['nt'],['ml'],['pr'],['arn']].some(([g])=>qxOpen(g)&&!s.list.some(m=>m.x===g))){const rng=seeded(s.day*131+7);
  [['nave',4],['nt',3],['ml',3],['pr',3],['arn',3]].forEach(([g,n])=>{if(!qxOpen(g)||s.list.some(m=>m.x===g))return;const L=QX.filter(q=>q.x===g).map(q=>q.k+'#x');for(let i=L.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
   L.slice(0,n).forEach(id=>s.list.push({id,k:QBY[id].k,p:0,c:0,x:g}))});s.xd=s.day;save()}return s}}
