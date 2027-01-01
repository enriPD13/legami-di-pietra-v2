/* ================= TRAGUARDI (achievements) =================
   22 traguardi (4 dei minigiochi: Nave e Non t'arrabbiare), ognuno con 8 gradi che hanno i colori delle rarità delle carte (C grigio … LMAX arcobaleno).
   Il badge del traguardo si colora del grado raggiunto e mostra il numero di avanzamento verso il grado successivo.
   Pagina in stile «Achievements»: Sfida del mese (TGM_GOAL missioni giornaliere → badge del mese S.tg.mb[aaaa-mm] + premio,
   avanzamento in S.tg.mo), griglia «Premi» con le illustrazioni tg_<id>.webp, griglia «Badge <anno>» con tg_m01…tg_m12.webp.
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
 {id:'mis',n:'Costanza',d:'Missioni giornaliere completate',ic:'✔︎',t:[5,30,100,250,600,1200,2500,5000]},
 {id:'hell',n:'Discesa agli Inferi',d:'Piano più alto raggiunto',ic:'♨',t:[1,2,3,5,7,8,9,10],max:1},
 {id:'nv_tappa',n:'Lupo di mare',d:'Tappe superate con la Nave',ic:'⚓',t:[5,25,60,120,250,500,1000,2000]},
 {id:'nv_rotta',n:'Capitano',d:'Rotte della Nave completate',ic:'⛵',t:[1,3,7,15,30,60,120,250]},
 {id:'nv_sp',n:'Armatore',d:'Spedizioni della Nave raccolte',ic:'🧭',t:[1,10,30,75,150,300,600,1200]},
 {id:'nt_eat',n:'Mangiapedine',d:'Pedine mangiate a Non t\'arrabbiare',ic:'🎲',t:[1,10,30,75,150,300,600,1200]},
 {id:'ml_vetta',n:'Re della Vetta',d:'Eroine portate in Vetta alla Scalata del Mulinello',ic:'⛰',t:[1,5,15,40,80,160,320,640]},
 {id:'pr_win',n:'Passo di piuma',d:'Cripte illuminate alla Cripta dei Golem',ic:'⬢',t:[1,5,15,40,80,160,320,640]},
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
const tgReady=()=>TG.some(a=>tgTier(a)>tgGot(a))||(()=>{const T=tgMo(),k=tgPk();return!T.mb[k]&&(T.mo[k]||0)>=TGM_GOAL})();
/* badge: esagono del colore dell'ultimo grado raggiunto (grigio spento se nessuno) */
function tgBadge(a,big){const g=tgTier(a),c=g===8?'#ff2a6a':g?RK[g-1].c:'#4a4560';
 return`<svg class="tgb${g?'':' off'}${g===8?' rb':''}${big?' big':''}" viewBox="0 0 48 52"><polygon points="24,2 45,14 45,38 24,50 3,38 3,14" fill="${c}" stroke="#000" stroke-width="2"/><polygon points="24,8 40,17 40,35 24,44 8,35 8,17" fill="#0006"/>
 <text x="24" y="31" text-anchor="middle" font-size="17" fill="${g?'#fff':'#8a85a0'}" font-family="sans-serif">${a.ic}</text></svg>`}
function tgDraw(){const top=document.getElementById('topbar');if(!top)return;let b=document.getElementById('tgbtn');
 if(!b){b=document.createElement('button');b.type='button';b.id='tgbtn';b.className='tgbtn';b.onclick=tgOpen;const row=document.getElementById('plrow');if(row)row.appendChild(b);else top.prepend(b)}
 {const row=document.getElementById('plrow');if(row&&b.parentElement!==row)row.appendChild(b)}const tot=TG.reduce((x,a)=>x+tgTier(a),0);b.innerHTML=`<span class="tgi">🏆</span><b>${tot}/${TG.length*8}</b>`;b.classList.toggle('dot',tgReady());b.setAttribute('aria-label',`Traguardi: ${tot} gradi su ${TG.length*8}`)}
/* ---- pagina Traguardi in stile «Achievements»: Sfida del mese, Premi (griglia di badge illustrati), Badge mensili ---- */
const TG_MESI=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
let tgTab='p';/* pagina aperta: p = Premi, m = Badge mensili */
const TGM_GOAL=300,TGM_FROM='2026-12';/* primo badge mensile *//* missioni giornaliere da completare nel mese per il badge mensile */
const tgMk=()=>{const d=new Date(dToday()*864e5);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')};
function tgMo(){const t=tgS();if(!t.mo)t.mo={};if(!t.mb)t.mb={};return t}
/* mese da mostrare: uno completato e non ancora ritirato (anche se il mese è finito), altrimenti quello in corso */
const tgPk=()=>{const T=tgMo();return Object.keys(T.mo).sort().find(k=>T.mo[k]>=TGM_GOAL&&!T.mb[k])||tgMk()};
const tgMRw=()=>[{k:'dia',v:150},{k:'card',v:[5,5]},{k:'item',v:4}].map(qRw);
const tgArt=f=>typeof ARTF!=='undefined'&&ARTF.has(f)?'img/'+f:null;
/* figura del badge: illustrazione tg_<id>.webp in una cornice del colore del grado; senza immagine, il simbolo */
function tgFig(a){const g=tgTier(a),c=g===8?'#ff2a6a':g?RK[g-1].c:'#6a6580',im=tgArt('tg_'+a.id+'.webp'),nx=g<8?a.t[g]:a.t[7];
 return`<span class="tgf${g?'':' tgoff'}${g===8?' rb':''}" style="--tc:${c}"><span class="tgfr"></span>${im?`<img src="${im}" alt="" loading="lazy">`:`<i>${a.ic}</i>`}<em>${(g?a.t[g-1]:nx).toLocaleString('it-IT')}</em></span>`}
function tgMFig(k,st){const m=+k.slice(5)-1,im=tgArt('tg_m'+k.replace('-','')+'.webp')||tgArt('tg_m'+String(m+1).padStart(2,'0')+'.webp');/* tg_m202612 = dicembre 2026, poi tg_m12 generico */
 return`<span class="tgmf ${st}${im?' hasimg':''}">${im?`<img src="${im}" alt="" loading="lazy">`:`<i>${TG_MESI[m].slice(0,3)}</i>`}</span>`}
function tgHTML(){const T=tgMo(),mk=tgPk(),mv=T.mo[mk]||0,mok=mv>=TGM_GOAL,tot=TG.reduce((x,a)=>x+tgTier(a),0),yr=+mk.slice(0,4);
 const years=[...new Set([yr,...Object.keys(T.mb).map(k=>+k.slice(0,4))])].sort((a,b)=>b-a);
 const cell=a=>{const g=tgTier(a);return`<button type="button" class="tga${tgGot(a)<g?' rdy':''}" data-tgo="${a.id}">${tgFig(a)}<b>${esc(a.n)}</b><small>${g} di 8</small></button>`};
 const mcell=(y,m)=>{const k=y+'-'+String(m+1).padStart(2,'0'),own=!!T.mb[k],cur=k===mk;return`<div class="tgm${cur?' cur':''}">${tgMFig(k,own?'on':'tgoff')}<b>${TG_MESI[m]}</b></div>`};
 const mrdy=mok&&!T.mb[mk],prdy=TG.some(a=>tgTier(a)>tgGot(a));
 return`<div class="tgpage"><div class="tgh"><button type="button" class="ntclose" id="tgx" aria-label="Chiudi">‹</button><h2>Traguardi</h2><span class="tgtot">🏆 ${tot}/${TG.length*8}</span></div>
 <div class="tgtabs" role="tablist">${[['p','Premi',prdy],['m','Badge mensili',mrdy]].map(([k,n,d])=>`<button type="button" role="tab" aria-selected="${tgTab===k}" class="${tgTab===k?'on':''}${d?' dot':''}" data-tgt="${k}">${n}</button>`).join('')}</div>
 ${tgTab==='m'?`<section class="tgmc"><div>${tgMFig(mk,T.mb[mk]?'on':'cur')}</div><div class="tgmct"><b>Sfida di ${TG_MESI[+mk.slice(5)-1]}</b><small>Completa ${TGM_GOAL} missioni giornaliere, di qualsiasi modalità, entro fine mese per il badge del mese e un premio.</small>
  <div class="qbar"><i style="width:${Math.min(100,mv/TGM_GOAL*100)}%"></i><span>${Math.min(mv,TGM_GOAL)} / ${TGM_GOAL}</span></div>
  ${mrdy?'<button type="button" class="btn" id="tgmgo">Ritira il badge</button>':T.mb[mk]?'<span class="tgok">Badge ottenuto ✔︎</span>':''}</div></section>
 ${years.map(y=>`<h3 class="tgsh">Badge ${y}</h3><div class="tgg">${TG_MESI.map((_,m)=>y+'-'+String(m+1).padStart(2,'0')>=TGM_FROM?mcell(y,m):'').join('')}</div>`).join('')}`
 :`${prdy?'<button type="button" class="btn wide tgallb" id="tgall">Ritira tutti i premi</button>':''}
 <div class="tgg tgg1">${TG.map(cell).join('')}</div>`}</div>`}
/* scheda di un traguardo */
function tgDet(a){const g=tgTier(a),got=tgGot(a),v=tgVal(a),nx=g<8?a.t[g]:a.t[7],prev=g?a.t[g-1]:0,pc=g>=8?100:Math.round((v-prev)/(nx-prev)*100);
 return`<div class="tgdet"><div class="tgdbox">${tgFig(a)}<h3>${esc(a.n)}</h3><p>${esc(a.d)}</p><small>Grado ${g} di 8${g?' · '+RK[g-1].n:''}</small>
 <div class="qbar"><i style="width:${Math.max(0,Math.min(100,pc))}%;${g<8?`background:${RK[g].c}`:''}"></i><span>${v.toLocaleString('it-IT')} / ${nx.toLocaleString('it-IT')}${g>=8?' · completato':' → '+RK[g].k}</span></div>
 <ol class="tgsteps">${a.t.map((t,i)=>`<li class="${i<g?'ok':''}" style="--c:${RK[i].c}">${t.toLocaleString('it-IT')}</li>`).join('')}</ol>
 ${got<g?`<button type="button" class="btn wide" data-tg="${a.id}">Ritira ${g-got>1?(g-got)+' premi':'il premio'}</button>`:''}<button type="button" class="btn2 wide" id="tgdx">Chiudi</button></div></div>`}
async function tgClaim(ids){const list=[],cards=[];for(const id of ids){const a=TGB[id];while(tgGot(a)<tgTier(a)){const g=tgGot(a)+1;tgS().got[id]=g;tgRw(g).forEach(r=>list.push(r))}}
 if(!list.length)return;save();const tot={},merged=[];list.forEach(r=>{if(r.k==='card'||r.k==='item'){merged.push(r);return}tot[r.k]=tot[r.k]?{...tot[r.k],v:tot[r.k].v+r.v}:{...r}});
 Object.values(tot).forEach(r=>merged.unshift(qRw({k:r.k,v:r.v})));
 for(const rw of merged){const c=await giveRw(rw);if(c)cards.push(c)}save();setGold();
 await rwPop(merged,ids.length>1?'Traguardi raggiunti!':TGB[ids[0]].n+': grado '+tgGot(TGB[ids[0]])+'!');if(cards.length)await cardReveal(cards,{title:'Premi dei traguardi',chest:1})}
function tgOpen(){const ov=$('pkov');let sc=0;const draw=(det)=>{const pg=ov.querySelector('.tgpage');if(pg)sc=pg.scrollTop;ov.innerHTML=tgHTML()+(det?tgDet(TGB[det]):'');ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;ov.querySelector('.tgpage').scrollTop=sc;
  $('tgx').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';tgDraw()};
  if($('tgall'))$('tgall').onclick=async()=>{await tgClaim(TG.filter(a=>tgGot(a)<tgTier(a)).map(a=>a.id));draw()};
  if($('tgmgo'))$('tgmgo').onclick=async()=>{const T=tgMo(),k=tgPk();if(T.mb[k]||(T.mo[k]||0)<TGM_GOAL)return;T.mb[k]=1;save();const L=tgMRw(),cards=[];for(const r of L){const c=await giveRw(r);if(c)cards.push(c)}save();setGold();await rwPop(L,'Badge di '+TG_MESI[+k.slice(5)-1]+'!');if(cards.length)await cardReveal(cards,{title:'Premio del mese',chest:1});draw()};
  ov.querySelectorAll('[data-tgt]').forEach(b=>b.onclick=()=>{tgTab=b.dataset.tgt;sc=0;const pg=ov.querySelector('.tgpage');if(pg)pg.scrollTop=0;draw()});
  ov.querySelectorAll('[data-tgo]').forEach(b=>b.onclick=()=>draw(b.dataset.tgo));
  if($('tgdx'))$('tgdx').onclick=()=>draw();
  ov.querySelectorAll('[data-tg]').forEach(b=>b.onclick=async()=>{await tgClaim([b.dataset.tg]);draw(b.dataset.tg)})};draw()}
/* ---- contatori: si agganciano agli stessi eventi delle missioni ---- */
let tgNote={};
function tgCheck(){TG.forEach(a=>{const g=tgTier(a);if(g>(tgNote[a.id]??tgGot(a))){tgNote[a.id]=g;toast(`🏆 ${a.n}: grado ${RK[g-1].k} raggiunto!`)}});tgDraw()}
{const q=qEv;qEv=function(k,n=1){const st=tgS().st,before=qState().list.filter(qDone).length;if(TGB[k]&&!TGB[k].get&&!TGB[k].max)st[k]=(st[k]||0)+n;q(k,n);const after=qState().list.filter(qDone).length;if(after>before){st.mis=(st.mis||0)+(after-before);const T=tgMo(),k=tgMk();T.mo[k]=(T.mo[k]||0)+(after-before)}save();tgCheck()}}
{const hp=hellPay;hellPay=function(f){const r=hp(f);const st=tgS().st;st.hell=Math.max(st.hell||0,f);save();tgCheck();return r}}
{const p=plXP;plXP=function(n,w){p(n,w);tgCheck()}}
{const rl=renderLobby;renderLobby=function(){rl();tgS();TG.forEach(a=>{if(tgNote[a.id]==null)tgNote[a.id]=tgTier(a)});tgDraw()}}
/* regalo una tantum: Inferi, Nave e Arena non facevano avanzare le missioni, quindi chi giocava già riceve i punti che mancano al badge di dicembre 2026 */
function tgGift(){const T=tgMo(),k='2026-12';if(T.g2612)return T.g2612===1;const mk=tgMk(),v=T.mo[k]||0;
 if(!(tgS().st.mis>0)||mk>'2027-01'||T.mb[k]||v>=TGM_GOAL){T.g2612=2;save();return false}
 T.g2612=1;T.gn=TGM_GOAL-v;T.mo[k]=TGM_GOAL;save();return true}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{if(!window.__NODRAGON&&tgGift())setTimeout(()=>{const T=tgMo();
 if(T.g2612!==1||!$('v-lobby').classList.contains('on')||$('modal').classList.contains('on')||$('pkov').classList.contains('on')||document.body.classList.contains('inbattle'))return;/* riprova al prossimo passaggio dalla Principale */
 T.g2612=2;save();$('modalBox').innerHTML=`<h2>Un regalo per te</h2><p>Le battaglie di Inferi, Nave e Arena non facevano avanzare le missioni del giorno. Ora contano tutte.</p><p>Per scusarci ricevi <b>${T.gn} punti missione</b>: il badge di dicembre è completo.</p><div class="row2"><button type="button" class="btn2" id="cls">Più tardi</button><button type="button" class="btn" id="tgGo">Ritira il badge</button></div>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;$('tgGo').onclick=()=>{closeModal();tgTab='m';tgOpen()}},900)}catch(e){}return r}}
