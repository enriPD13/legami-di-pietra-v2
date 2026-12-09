/* ================= TRAGUARDI (achievements) =================
   18 traguardi, ognuno con 8 gradi che hanno i colori delle rarità delle carte (C grigio … LMAX arcobaleno).
   Il badge del traguardo si colora del grado raggiunto e mostra il numero di avanzamento verso il grado successivo.
   Ogni grado raggiunto dà un premio da ritirare (sempre più ricco: diamanti, oro, clessidre, carte personaggio, equipaggiamento).
   Contatori a vita in S.tg.st; gradi ritirati in S.tg.got[id]. Alcuni traguardi leggono valori del gioco (livello, album, squadra). */
const TG=[
 {id:'win',n:'Vincitore',d:'Livelli vinti',ic:'⚔',t:[1,10,25,50,100,250,500,1000]},
 {id:'kill',n:'Cacciatore',d:'Nemici sconfitti',ic:'☠',t:[10,100,500,1500,4000,10000,25000,60000]},
 {id:'boss',n:'Ammazzaboss',d:'Boss sconfitti',ic:'♛',t:[1,5,15,30,60,120,250,500]},
 {id:'win3',n:'Perfezionista',d:'Livelli vinti con 3 stelle',ic:'★',t:[1,10,30,75,150,300,600,1200]},
 {id:'skill',n:'Stratega',d:'Abilità usate in battaglia',ic:'✦',t:[10,100,400,1000,2500,6000,15000,40000]},
 {id:'weak',n:'Colpo mirato',d:'Colpi sui punti deboli',ic:'◎',t:[20,200,800,2000,5000,12000,30000,80000]},
 {id:'chain6',n:'Maestro delle catene',d:'Livelli con una catena da 6 gemme',ic:'⬡',t:[1,10,40,100,250,600,1500,4000]},
 {id:'sup',n:'Supremo',d:'Mosse Supreme usate',ic:'✹',t:[1,10,40,100,250,600,1500,4000]},
 {id:'open',n:'Collezionista di buste',d:'Buste aperte',ic:'✉',t:[1,5,20,50,100,200,400,800]},
 {id:'fuse',n:'Alchimista',d:'Fusioni di carte e oggetti',ic:'⚗',t:[1,5,20,50,120,300,700,1500]},
 {id:'spend',n:'Mecenate',d:'Oro speso',ic:'◉',t:[1000,10000,50000,150000,400000,1000000,3000000,10000000]},
 {id:'energy',n:'Instancabile',d:'Energia spesa',ic:'⚡',t:[50,500,2000,5000,12000,30000,70000,150000]},
 {id:'mis',n:'Costanza',d:'Missioni giornaliere completate',ic:'✔',t:[5,30,100,250,600,1200,2500,5000]},
 {id:'hell',n:'Discesa agli Inferi',d:'Piano più alto raggiunto',ic:'♨',t:[1,2,3,5,7,8,9,10],max:1},
 {id:'plv',n:'Veterano',d:'Livello giocatore',ic:'⬆',t:[5,10,20,35,50,75,100,150],get:()=>plv()},
 {id:'album',n:'Album',d:'Carte diverse possedute',ic:'▦',t:[10,25,50,100,150,200,300,400],get:()=>CARDS.filter(x=>x.cat!=='off'&&hasCard(x)).length},
 {id:'team',n:'Squadra',d:'Eroine possedute',ic:'♥',t:[4,6,8,12,16,24,32,50],get:()=>HEROES.filter(owned).length},
 {id:'rare',n:'Rarità',d:'Somma delle rarità delle eroine',ic:'◆',t:[1,5,10,20,35,60,100,150],get:()=>HEROES.filter(owned).reduce((a,h)=>a+rkOf(h,'h'),0)}];
const TGB=Object.fromEntries(TG.map(a=>[a.id,a]));
function tgS(){if(!S.tg){S.tg={st:{},got:{}};
  /* per chi ha già giocato: si parte da ciò che risulta dai salvataggi */
  const main=STAGES.filter(s=>!s.world&&!s.hell);S.tg.st.win=main.filter(s=>S.stars[s.id]).length;S.tg.st.win3=main.filter(s=>S.stars[s.id]>=3).length;S.tg.st.boss=main.filter(s=>s.boss&&S.stars[s.id]).length}
 return S.tg}
const tgVal=a=>a.get?a.get():(tgS().st[a.id]||0);
const tgTier=a=>{const v=tgVal(a);let t=0;while(t<8&&v>=a.t[t])t++;return t}; /* gradi raggiunti 0..8 */
const tgGot=a=>tgS().got[a.id]||0;
/* premio del grado g (1..8) */
function tgRw(g){const L=[[{k:'dia',v:10},{k:'gold',m:1}],[{k:'dia',v:20},{k:'gold',m:1.5},{k:'hg',v:1}],[{k:'dia',v:30},{k:'card',v:[5,5]},{k:'gold',m:2}],
 [{k:'dia',v:50},{k:'card',v:[5,5]},{k:'item',v:2}],[{k:'dia',v:80},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'item',v:3}],
 [{k:'dia',v:120},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'item',v:4},{k:'whg',v:3}],[{k:'dia',v:200},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'item',v:5}],
 [{k:'dia',v:300},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'card',v:[5,5]},{k:'item',v:5},{k:'whg',v:5}]][g-1];return L.map(qRw)}
const tgReady=()=>TG.some(a=>tgTier(a)>tgGot(a));
/* badge: esagono del colore dell'ultimo grado raggiunto (grigio spento se nessuno) */
function tgBadge(a,big){const g=tgTier(a),c=g===8?'#ff2a6a':g?RK[g-1].c:'#4a4560';
 return`<svg class="tgb${g?'':' off'}${g===8?' rb':''}${big?' big':''}" viewBox="0 0 48 52"><polygon points="24,2 45,14 45,38 24,50 3,38 3,14" fill="${c}" stroke="#000" stroke-width="2"/><polygon points="24,8 40,17 40,35 24,44 8,35 8,17" fill="#0006"/>
 <text x="24" y="31" text-anchor="middle" font-size="17" fill="${g?'#fff':'#8a85a0'}" font-family="sans-serif">${a.ic}</text></svg>`}
function tgDraw(){const top=document.getElementById('topbar');if(!top)return;let b=document.getElementById('tgbtn');
 if(!b){b=document.createElement('button');b.type='button';b.id='tgbtn';b.className='tgbtn';b.onclick=tgOpen;const row=document.getElementById('plrow');if(row)row.appendChild(b);else top.prepend(b)}
 {const row=document.getElementById('plrow');if(row&&b.parentElement!==row)row.appendChild(b)}const tot=TG.reduce((x,a)=>x+tgTier(a),0);b.innerHTML=`<span class="tgi">🏆</span><b>${tot}/${TG.length*8}</b>`;b.classList.toggle('dot',tgReady());b.setAttribute('aria-label',`Traguardi: ${tot} gradi su ${TG.length*8}`)}
function tgHTML(){const rows=TG.map(a=>{const g=tgTier(a),got=tgGot(a),v=tgVal(a),nx=g<8?a.t[g]:a.t[7],prev=g?a.t[g-1]:0,pc=g>=8?100:Math.round((v-prev)/(nx-prev)*100);
  return`<li class="tgr${got<g?' rdy':''}">${tgBadge(a)}<div class="tgt"><b>${esc(a.n)}</b><small>${esc(a.d)} · grado ${g}/8${g?' '+RK[g-1].k:''}</small>
  <div class="qbar"><i style="width:${Math.max(0,Math.min(100,pc))}%;${g<8?`background:${RK[g].c}`:''}"></i><span>${v.toLocaleString('it-IT')} / ${nx.toLocaleString('it-IT')}${g>=8?' · completato':' → '+RK[g].k}</span></div></div>
  ${got<g?`<button type="button" class="btn qgo" data-tg="${a.id}">Ritira</button>`:'<span class="qok off">'+(g>=8?'✔':'○')+'</span>'}</li>`}).join('');
 const tot=TG.reduce((x,a)=>x+tgTier(a),0);
 return`<div class="dlw qw"><div class="clh dlh"><b>Traguardi</b><button type="button" class="clx" id="tgx" aria-label="Chiudi">✕</button></div><div class="dlbody">
 <div class="qtop"><span><b>${tot}/${TG.length*8}</b> gradi</span><small>C → NC → R → SR → UR → M → L → LMAX</small></div>
 ${tgReady()?'<button type="button" class="btn wide" id="tgall">Ritira tutti i premi</button>':''}
 <p class="dnote">Ogni traguardo ha 8 gradi con i colori delle rarità delle carte: a ogni grado il badge cambia colore e ricevi un premio, più ricco grado dopo grado.</p>
 <ul class="qlist">${rows}</ul></div></div>`}
async function tgClaim(ids){const list=[],cards=[];for(const id of ids){const a=TGB[id];while(tgGot(a)<tgTier(a)){const g=tgGot(a)+1;tgS().got[id]=g;tgRw(g).forEach(r=>list.push(r))}}
 if(!list.length)return;save();const tot={},merged=[];list.forEach(r=>{if(r.k==='card'||r.k==='item'){merged.push(r);return}tot[r.k]=tot[r.k]?{...tot[r.k],v:tot[r.k].v+r.v}:{...r}});
 Object.values(tot).forEach(r=>merged.unshift(qRw({k:r.k,v:r.v})));
 for(const rw of merged){const c=await giveRw(rw);if(c)cards.push(c)}save();setGold();
 await rwPop(merged,ids.length>1?'Traguardi raggiunti!':TGB[ids[0]].n+': grado '+tgGot(TGB[ids[0]])+'!');if(cards.length)await cardReveal(cards,{title:'Premi dei traguardi',chest:1})}
function tgOpen(){const ov=$('pkov');const draw=()=>{ov.innerHTML=tgHTML();ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
  $('tgx').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';tgDraw()};
  if($('tgall'))$('tgall').onclick=async()=>{await tgClaim(TG.filter(a=>tgGot(a)<tgTier(a)).map(a=>a.id));draw()};
  ov.querySelectorAll('[data-tg]').forEach(b=>b.onclick=async()=>{await tgClaim([b.dataset.tg]);draw()})};draw()}
/* ---- contatori: si agganciano agli stessi eventi delle missioni ---- */
let tgNote={};
function tgCheck(){TG.forEach(a=>{const g=tgTier(a);if(g>(tgNote[a.id]??tgGot(a))){tgNote[a.id]=g;toast(`🏆 ${a.n}: grado ${RK[g-1].k} raggiunto!`)}});tgDraw()}
{const q=qEv;qEv=function(k,n=1){const st=tgS().st,before=qState().list.filter(qDone).length;if(TGB[k]&&!TGB[k].get&&!TGB[k].max)st[k]=(st[k]||0)+n;q(k,n);const after=qState().list.filter(qDone).length;if(after>before)st.mis=(st.mis||0)+(after-before);save();tgCheck()}}
{const hp=hellPay;hellPay=function(f){const r=hp(f);const st=tgS().st;st.hell=Math.max(st.hell||0,f);save();tgCheck();return r}}
{const p=plXP;plXP=function(n,w){p(n,w);tgCheck()}}
{const rl=renderLobby;renderLobby=function(){rl();tgS();TG.forEach(a=>{if(tgNote[a.id]==null)tgNote[a.id]=tgTier(a)});tgDraw()}}
