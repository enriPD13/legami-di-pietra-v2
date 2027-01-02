/* ================= PREMI DELL'ARENA: pagina e consegna di fine settimana (30/12/2026) =================
   arnPrizes(m): pagina a tutto schermo. In alto il forziere della fascia scelta (frecce, scorrimento o tocco sulla scala), con le quantità vere
   per il giocatore; gli interruttori (boss abbattuto ×2,5, difficoltà di Fast & Furious) fanno correre i numeri. Sotto: la scala delle fasce con
   «Sei qui», le ricompense esclusive del podio e, per il boss, i forzieri di gruppo. In basso la mia posizione e quanto manca alla fascia sopra.
   arnClaim(): a settimana finita. Il conto si fa una volta sola e resta in S.arn.due finché non si apre il forziere: chiudere la pagina
   prima di ritirare non fa perdere niente. Al tocco si consegna tutto e si salva, poi parte l'animazione. */
const arnDue=()=>{const A=arnS();return!!(A.prev.length||A.due)};
const arnRwScale=(rw,x,big)=>rw.map(r=>{const q={...r};if(big||r.k==='dia'||r.k==='gold'||r.k==='copy'){if(q.v&&['dia','hg','whg'].includes(q.k))q.v=Math.round(q.v*x/5)*5||5;if(q.m)q.m*=x}return q});
const PZ={k:'raid',d:1,t:0,x:0,kill:0,back:null,n:0,r:0,num:{}};
const PZ_IC={dia:'diamanti',gold:'monete',hg:'clo',whg:'cl',card:'carta',copy:'copie',item:'oggetto'};
const PZ_SC=[1,.94,.88,.82,.76,.7];/* il forziere cresce con la fascia */
/* premi raggruppati: {id,k,n,lab} */
function pzList(rw){const G={};rw.map(qRw).forEach(r=>{const id=r.k+(r.k==='item'?r.v:''),one=['card','item'].includes(r.k);G[id]=G[id]||{id,k:r.k,n:0,lab:{dia:'Diamanti',gold:'Oro',copy:'Copie per i titolari',card:'Carta personaggio'}[r.k]||(one?r.t.replace('Equipaggiamento','Oggetto'):r.t.replace(/^\d+ /,''))};G[id].n+=one?1:r.v});
 return Object.values(G).map(g=>g.k==='card'&&g.n>1?{...g,lab:'Carte personaggio'}:g.k==='copy'&&g.n===1?{...g,lab:'Copia per un titolare'}:g.k==='item'&&g.n>1?{...g,lab:g.lab.replace('Oggetto','Oggetti').replace(/e$/,'i').replace(/([^e])o$/,'$1i')}:g)}
const pzMul=()=>hbIs(PZ.k)?HB_RW[PZ.d]:PZ.k==='raid'?(PZ.kill?ARN_KILLX:1):PZ.k==='ff'?ARN_FD[PZ.d].rw:1;
const pzMulTxt=x=>'×'+String(x).replace('.',',');
/* posti di una fascia con n giocatori: [primo, ultimo] oppure null se è vuota */
function pzRange(t,n){let a=0,b=0;for(let r=1;r<=Math.min(n,3000);r++)if(arnTier(r,n)===t){a=a||r;b=r}else if(a)break;return a?[a,b]:null}
const pzPos=(t,n)=>{if(!n)return{oro:'1° posto',podio:'2° e 3° posto',d10:'nel primo 10% dei giocatori',d25:'nel primo 25% dei giocatori',d50:'nella prima metà',part:'basta una partita'}[t.k];const R=pzRange(t,n);return!R?'per ora nessun posto: servono più giocatori':R[0]===R[1]?R[0]+'° posto':R[1]===R[0]+1?`${R[0]}° e ${R[1]}° posto`:`dal ${R[0]}° al ${R[1]}° posto`};
/* forziere disegnato: il coperchio si apre con la classe «op» */
let pzId=0;const pzChest=(c,s=1)=>{const i='pz'+(++pzId),m=(p,w)=>`color-mix(in srgb,${c} ${p}%,${w})`;return`<span class="pzc" style="--c:${c};--s:${s}" aria-hidden="true"><svg viewBox="0 0 220 200"><defs>
 <linearGradient id="${i}w" x2="0" y2="1"><stop stop-color="#a55d26"/><stop offset="1" stop-color="#54270d"/></linearGradient><linearGradient id="${i}m" x2="0" y2="1"><stop style="stop-color:${m(35,'#fff')}"/><stop offset=".45" style="stop-color:${c}"/><stop offset="1" style="stop-color:${m(55,'#1a0a20')}"/></linearGradient>
 <radialGradient id="${i}g"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff3b8"/><stop offset="1" stop-color="#ffd23a" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="110" cy="188" rx="88" ry="10" fill="#0008"/><g class="pzg0"><ellipse cx="110" cy="92" rx="104" ry="66" fill="url(#${i}g)"/></g>
 <g stroke="#2a1206" stroke-width="5" stroke-linejoin="round"><path d="M30 94h160v14H30z" fill="#1c0a05"/>
 <path d="M26 100h168l-6 80a8 8 0 0 1-8 7H40a8 8 0 0 1-8-7z" fill="url(#${i}w)"/><path d="M31 128h158M33 156h154" stroke-width="3" opacity=".5"/>
 <path d="M46 100h24l3 87H51zM150 100h24l-5 87h-22z" fill="url(#${i}m)"/><path d="M26 100h168l-1 16H27z" fill="url(#${i}m)"/><path d="M31 172h158l-1 8a8 8 0 0 1-8 7H40a8 8 0 0 1-8-7z" fill="url(#${i}m)"/></g>
 <g fill="#fff" opacity=".75"><circle cx="59" cy="108" r="3"/><circle cx="161" cy="108" r="3"/><circle cx="62" cy="179" r="3"/><circle cx="158" cy="179" r="3"/></g>
 <g class="pzl" stroke="#2a1206" stroke-width="5" stroke-linejoin="round"><path d="M24 100c0-46 26-66 86-66s86 20 86 66z" fill="url(#${i}w)"/><path d="M36 74c20-6 128-6 148 0" fill="none" stroke-width="3" opacity=".5"/><path d="M44 100c0-36 6-52 20-60l20-5c-10 10-14 28-14 65zM176 100c0-36-6-52-20-60l-20-5c10 10 14 28 14 65z" fill="url(#${i}m)"/><path d="M22 88h176v14H22z" fill="url(#${i}m)"/><path d="M54 52c20-10 80-14 108-2" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>
 <path d="M88 78h44v32l-22 20-22-20z" fill="url(#${i}m)"/><path d="M110 84l13 13-13 17-13-17z" style="fill:${c}" stroke-width="3.5"/><path d="M110 88l-8 9 8 2z" fill="#fff" stroke="none" opacity=".8"/></g></svg></span>`};
/* numeri che corrono */
function pzCount(el,a,b,ms=650){if(!el)return;if(a===b||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=fmt(b);return}const t0=performance.now(),f=t=>{if(!el.isConnected)return;const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(a+(b-a)*e));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---- pagina ---- */
function pzStage(){const T=ARN_T[PZ.t],L=pzList(arnRwScale(T.rw,pzMul())),me=PZ.r&&arnTier(PZ.r,PZ.n)===T,m=PZ.k;
 return`<div class="pzh${PZ.dir?' d'+(PZ.dir>0?'r':'l'):''}" style="--c:${T.c};--bg:url('${arnBgUrl(m)}')"><span class="pdray" aria-hidden="true"></span>${PZ.t<2?`<span class="pdcf" aria-hidden="true">${'<i></i>'.repeat(14)}</span>`:''}
  <div class="pzt">${arnImg(['corona','podio','trofeo','argento','bronzo','spunta'][PZ.t])}<span><b>${T.n}</b><small>${esc(pzPos(T,PZ.n))}</small></span>${me?'<em>Sei qui</em>':''}</div>
  <div class="pzs"><button type="button" class="pza" data-go="-1" aria-label="Fascia più alta"${PZ.t?'':' disabled'}>‹</button><button type="button" class="pzo" id="pzOp" aria-label="Forziere: ${T.n}">${pzChest(T.c,PZ_SC[PZ.t])}${L.slice(0,6).map((r,i)=>`<i class="pzf" style="--i:${i}">${arnImg(PZ_IC[r.k])}</i>`).join('')}</button><button type="button" class="pza" data-go="1" aria-label="Fascia più bassa"${PZ.t<ARN_T.length-1?'':' disabled'}>›</button></div>
  <div class="pzg">${L.map((r,i)=>`<div class="pzi" style="--i:${i}">${arnImg(PZ_IC[r.k])}<b data-n="${r.id}">${fmt(r.n)}</b><small>${esc(r.lab)}</small></div>`).join('')}${PZ.t<2?`<div class="pzi ex" style="--i:${L.length}">${arnImg('stella')}<b>${PZ.t?3:4}</b><small>Esclusive del podio</small></div>`:''}</div>
  ${m==='raid'?`<button type="button" class="pzk" id="pzK" role="switch" aria-checked="${!!PZ.kill}"><i></i><span><b>Se abbattiamo il boss</b><small>oro, diamanti e copie di tutti</small></span><em>${pzMulTxt(ARN_KILLX)}</em></button>`
   :m==='ff'||hbIs(m)?`<div class="pzd">${(hbIs(m)?HELL_D.map((D,i)=>({n:D.n,c:D.c,rw:HB_RW[i]})):ARN_FD).map((d,i)=>`<button type="button" data-fd="${i}" aria-pressed="${i===PZ.d}" style="--dc:${d.c}">${d.n}<b>${pzMulTxt(d.rw)}</b></button>`).join('')}</div>`:''}</div>`}
function pzStairs(){const mt=PZ.r?arnTier(PZ.r,PZ.n):null;return`<div class="arh3"><span>La scala dei premi</span></div><div class="pzr">${ARN_T.map((t,i)=>{const L=pzList(arnRwScale(t.rw,pzMul())),v=k=>L.find(r=>r.k===k);
  return`<button type="button" data-t="${i}" class="${i===PZ.t?'on':''}${t===mt?' me':''}" style="--c:${t.c};--i:${i}"><span class="pzn">${t===mt?frFace(pfAv(),'',0,schS().au||'',PZ.r<=3?PZ.r:0):arnImg(['corona','podio'][i])||'<i></i>'}</span><span class="pzw"><b>${t.n}</b><small>${t===mt?`Sei qui: ${PZ.r}° posto`:esc(pzPos(t,PZ.n))}</small></span><span class="pzv"><b>${arnImg('diamanti')}${fmt(v('dia').n)}</b><small>${arnImg('monete')}${fmt(v('gold').n)}</small></span></button>`}).join('')}</div>`}
function pzExcl(){const m=PZ.k,A=arnS(),X=spxS(),C=CARD['arn:pod-'+m],F=SPX_FR.find(f=>f[0]===ARN_FRM[m]),own=b=>b?'<em>Già tua</em>':'',tt=(n,s)=>`<div class="pzx tt"><span class="pzrb">${esc(n)}</span><b>Titolo</b><small>${s}</small>${A.tit.includes(n)?'<em>Già tuo</em>':''}</div>`,B=CARD['arn:t-'+arnRB().k];
 return`<div class="arh3"><span>Solo per il podio</span></div><div class="pzxs">${C?`<div class="pzx"><span class="pzcd" style="background-image:url('${C.img}')"></span><b>${esc(C.n)}</b><small>Carta dei primi tre</small>${own(hasCard(C))}</div>`:''}
  <div class="pzx">${frFace(pfAv(),F[0],plS().lv)}<b>${esc(F[1])}</b><small>Per la tua icona, ai primi tre</small>${own(X.own[F[0]])}</div>${tt(ARN_TIT[m],'Solo al primo posto')}${tt(ARN_TITP[m],'Ai primi tre')}
  ${m==='raid'&&B?`<div class="pzx"><span class="pzcd${/spr_/.test(B.img)?' sp':''}" style="background-image:url('${B.img}')"></span><b>${esc(B.n.split(',')[0])}</b><small>Trofeo: a chi partecipa, se il boss cade</small>${own(hasCard(B))}</div>`:''}</div>`}
function pzGroup(){if(PZ.k!=='raid')return'';const W=arnS().wk.raid,f=RDI?Math.min(1,RDI.sum/RDI.h0):0;return`<div class="arh3"><span>Forzieri di gruppo</span><small>${RDI?`vita tolta: ${Math.floor(f*100)}%`:''}</small></div><div class="pzgr"><div class="pzgb"><i style="transform:scaleX(${f})"></i></div>${ARN_MS.map(([q,rw],i)=>{const ok=f>=q-1e-9,got=W.ms[i];return`<button type="button" data-gm="${i}" class="${got?'got':ok&&W.n?'rdy':''}">${pzChest(['#c07a40','#c8d4e4','#ffd21a','#ff5a3a'][i],1)}<b>${got?'Ritirato':ok&&W.n?'Ritira':q===1?'Boss giù':'−'+q*100+'%'}</b><span>${pzList(rw).map(r=>`<i>${arnImg(PZ_IC[r.k])}${fmt(r.n)}</i>`).join('')}</span></button>`}).join('')}</div>`}
const pzOn=()=>arnIs('pz');
function pzDraw(from){const w=$('pkov').querySelector('.arw'),h=w&&w.querySelector('#pzH');if(!h)return;h.innerHTML=pzStage();$('pzS').innerHTML=pzStairs();
 const L=pzList(arnRwScale(ARN_T[PZ.t].rw,pzMul())),N={};L.forEach(r=>{N[r.id]=r.n;pzCount(h.querySelector(`[data-n="${r.id}"]`),from?from[r.id]||0:0,r.n)});PZ.num=N;PZ.dir=0;
 const go=i=>{if(i<0||i>=ARN_T.length||i===PZ.t)return;PZ.dir=i>PZ.t?1:-1;PZ.t=i;pzDraw(PZ.num)};
 h.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(PZ.t+ +b.dataset.go));$('pzS').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{go(+b.dataset.t);w.querySelector('.arb').scrollTo({top:0,behavior:'smooth'})});
 const o=$('pzOp');o.onclick=()=>{const c=o.querySelector('.pzc'),op=c.classList.toggle('op');o.classList.toggle('op',op);if(op)burstFx(w,o.getBoundingClientRect(),ARN_T[PZ.t].c,28,.45)};
 const z=h.firstElementChild;let x0=null;z.onpointerdown=e=>{x0=e.clientX};z.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>50)go(PZ.t+(e.clientX<x0?1:-1));x0=null};
 if($('pzK'))$('pzK').onclick=()=>{PZ.kill=PZ.kill?0:1;const f=PZ.num;pzDraw(f);if(PZ.kill)burstFx(w,$('pzOp').getBoundingClientRect(),'#ff7a3a',26,.45)};
 h.querySelectorAll('[data-fd]').forEach(b=>b.onclick=()=>{if(+b.dataset.fd===PZ.d)return;PZ.d=+b.dataset.fd;PZ.r=PZ.n=0;pzDraw(PZ.num);pzMine()})}
function arnPrizes(k,keep){if(!keep){PZ.back=arPg==='lb'&&arnIs('lb')?'lb':null;PZ.d=hbIs(k)?LB.d:arnS().wk.ff.d>=0?arnS().wk.ff.d:1;PZ.kill=0}const hb=hbIs(k);PZ.k=k;PZ.t=0;PZ.r=PZ.n=0;PZ.dir=0;const M=ARN_M[k];closeModal();
 arnShell('pz','Premi',`<div class="lbt" role="tablist">${lbGrp(k).map(q=>`<button type="button" role="tab" data-k="${q}" aria-selected="${q===k}" style="--c:${ARN_M[q].c}">${arnIc(q)}<b>${ARN_M[q].n.replace(' settimanale','')}</b></button>`).join('')}</div>
  <div id="pzH"></div><div id="pzS"></div><div>${pzExcl()}</div><div id="pzG">${pzGroup()}</div><p class="note lbn">La posizione conta a fine settimana. ${hb?'Per ogni classifica ricevi un solo premio, quello della difficoltà che ti rende di più. Si ritirano dal lunedì, nella pagina degli Inferi.':'I premi si ritirano dal lunedì, qui nell\'Arena.'}</p>`,'<div class="lbme" id="pzM"></div>');
 const pk=$('pkov'),w=pk.querySelector('.arw');w.style.setProperty('--ac',M.c);w.style.setProperty('--ac2',M.c2);w.style.setProperty('--lb',`url('${arnBgUrl(k)}')`);pk.querySelector('.arb').scrollTop=0;
 if(hb)hbSkin(w,k);$('arBk').onclick=()=>PZ.back==='lb'?lbPage(PZ.k,hb||PZ.k==='ff'?PZ.d:0,1):hb?infPage():arnHome();pk.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>arnPrizes(b.dataset.k,1));
 const gm=()=>pk.querySelectorAll('[data-gm]').forEach(b=>b.onclick=()=>rdMs(+b.dataset.gm));gm();pzDraw();pzMine();
 if(k==='raid'&&arnOn())rdInfo().then(()=>{if(pzOn()&&PZ.k==='raid'){$('pzG').innerHTML=pzGroup();gm()}}).catch(()=>{})}
/* la mia posizione e la fascia sopra */
async function pzMine(){const k=PZ.k,d=PZ.d,tk=PZ.tk=(PZ.tk||0)+1,e=$('pzM'),live=()=>PZ.tk===tk&&pzOn();if(!e)return;
 const box=(b,s,t='Gioca')=>{e.innerHTML=`<span class="lbmt"><b>${b}</b><small>${s}</small></span><button type="button" class="btn" id="pzGo">${t}</button>`;$('pzGo').onclick=()=>arnOn()?arnMode(k):arnNeed()};
 if(!arnOn()){box('Vuoi questi premi?','Accedi e gioca una partita: basta partecipare per riceverne','Accedi');return}
 const mine=lbMine(k,d),W=arnS().wk;box(k==='ff'&&W.ff.d>=0&&W.ff.d!==d?`Questa settimana corri in ${ARN_FD[W.ff.d].n}`:mine?'Leggo la tua posizione…':'Il primo forziere è a una partita',mine?'Un attimo':'Basta partecipare per riceverne uno');
 const tab=OL_BOARDS[k].id(d);let L,G,r;try{L=(await olBoard(tab)).top;G=await arnAgg(tab);r=L.findIndex(x=>x.uid===OLU.uid)+1||(mine?await OL.rank(tab,mine):0)}catch(x){if(live()&&mine)box('Posizione non disponibile','Il server non risponde: riprova tra poco');return}
 if(!live())return;const n=PZ.n=Math.max(G.n||0,L.length,r);PZ.r=r;if(!r){pzDraw(PZ.num);return}
 const T=arnTier(r,n),ti=ARN_T.indexOf(T);PZ.t=ti;pzDraw(PZ.num);
 let u=ti-1;while(u>=0&&!pzRange(ARN_T[u],n))u--;const x=pzMul(),dv=t=>pzList(arnRwScale(t.rw,x)).find(q=>q.k==='dia').n;
 if(u<0){box(`${r}° posto: ${T.n}`,r===1?'Se resti in testa fino a lunedì, il forziere d\'oro è tuo':'Continua così');return}
 const U=ARN_T[u],last=pzRange(U,n)[1],S0=L[r-1]&&L[r-1].uid===OLU.uid?L[r-1].score:mine,tg=L[last-1],gp=tg?tg.score-S0:0;
 box(`${r}° posto: ${T.n}`,`${tg?(hbIs(k)?hbGap(k,tg.score,S0):k==='ff'?`Ti serve un tempo più basso di ${lbDiff(k,gp)}`:`Ti mancano ${lbDiff(k,gp)}`):`Sali di ${r-last} posti`} per «${U.n}»: +${fmt(dv(U)-dv(T))} diamanti`)}
/* ================= FINE SETTIMANA ================= */
/* conto dei premi: una volta sola, poi resta in A.due */
/* somma delle valute uguali */
function pzSum(tot){const sum={},L=[];tot.forEach(r=>{if(['card','item'].includes(r.k)){L.push(qRw(r));return}const s=sum[r.k]=sum[r.k]||{k:r.k};if(r.v)s.v=(s.v||0)+r.v;if(r.m)s.m=(s.m||0)+r.m});return[...Object.values(sum).map(qRw),...L]}
async function pzSettle(){const A=arnS();while(!A.due&&A.prev.length){const W=A.prev[0],out=[];
  const one=async(m,tab,score)=>{const[r,g]=await Promise.all([OL.rank(tab,score),arnAgg(tab)]),n=Math.max(g.n||0,r);return{m,r,n,s:g.s||0,T:arnTier(r,n)}};
  if(W.raid.n&&W.raid.dmg)out.push(await one('raid',arnTab.raid(W.w),W.raid.dmg));if(W.vs.pts)out.push(await one('vs',arnTab.vs(W.w),W.vs.pts));if(W.ff.best)out.push(await one('ff',arnTab.ff(W.w,W.ff.d),ffScore(W.ff.best)));
  await botCount(W.w);const tot=[],ext=[];
  for(const o of out){let x=o.m==='ff'?ARN_FD[W.ff.d].rw:1;if(o.m==='raid'&&W.raid.h0&&o.s>=W.raid.h0+botRaid(W.bots||0,W.w)){o.kill=1;x=ARN_KILLX}tot.push(...arnRwScale(o.T.rw,x));
   if(o.r<=3)A.car.pod++;if(o.r===1)A.car.win++;if(o.kill){A.car.kill++;ext.push(['card','t-'+arnRB(W.w).k])}
   if(o.r<=3){ext.push(['card','pod-'+o.m],['tit',ARN_TITP[o.m]],['fr',ARN_FRM[o.m]]);if(o.r===1)ext.push(['tit',ARN_TIT[o.m]])}}
  A.prev.shift();if(out.length)A.due={out:out.map(o=>({m:o.m,r:o.r,n:o.n,t:ARN_T.indexOf(o.T),kill:o.kill||0})),list:pzSum(tot),ext};save()}
 return A.due||null}
/* da dove vengono i premi: Arena oppure Inferi (HB_SRC in inferi_classifiche.js) */
const PZ_SRC={k:'arn',due:arnDue,settle:pzSettle,get:()=>arnS().due,clear:()=>{arnS().due=null},home:()=>arnHome(),tt:'Premi dell\'Arena',note:'esclusiva dell\'Arena',
 line:D=>['cinisca',D.out.some(o=>o.r<=3)?'Sul podio. Tieni la testa alta: te la guardano tutti.':'La settimana è chiusa. Questi sono i tuoi premi, guadagnati.']};
async function arnClaim(Q=PZ_SRC){if(!Q.due()||arnClaim.b)return;arnClaim.b=1;let D;try{D=await Q.settle()}catch(e){console.warn('premi',e);toast('Server non raggiungibile: i premi restano qui');return}finally{arnClaim.b=0}
 if(!D){if(Q.k!=='arn'||arnIs('home'))Q.home();return}const best=Math.min(...D.out.map(o=>o.t)),B=ARN_T[best],kill=D.out.some(o=>o.kill),A=arnS(),n=D.out.length;closeModal();
 arnShell('fin','Fine settimana',`${arnLine(Q.line(D))}
  <div class="pzfl0">${D.out.map((o,i)=>{const T=ARN_T[o.t];return`<div class="pzfr0" style="--c:${T.c};--i:${i};--bg:url('${arnBgUrl(o.m)}')">${o.r<=3?frFace(pfAv(),'',0,schS().au||'',o.r):`<span class="pzfi">${arnIc(o.m)}</span>`}<span class="pzw"><small>${ARN_M[o.m].n}</small><b>${T.n}</b>${o.kill?`<em>Boss abbattuto: premi ${pzMulTxt(ARN_KILLX)}</em>`:o.sub?`<em>${o.sub}</em>`:''}</span><span class="pzrk"><b><u data-rk="${i}">${o.n}</u>°</b><small>su ${fmt(o.n)}</small></span></div>`}).join('')}</div>
  <button type="button" class="pzbig" id="pzBg" style="--c:${B.c};--i:${n}" aria-label="Apri il forziere"><span class="pdray" aria-hidden="true"></span>${pzChest(B.c,1)}</button>`,'<button type="button" class="btn wide" id="arRit">Apri il forziere</button>');
 const pk=$('pkov'),w=pk.querySelector('.arw');w.style.setProperty('--ac',B.c);if(Q.k==='inf')hbSkin(w,D.out[0].m);$('arBk').onclick=()=>Q.home();
 D.out.forEach((o,i)=>setTimeout(()=>{const e=w.querySelector(`[data-rk="${i}"]`);if(!e)return;pzCount(e,Math.max(o.r,Math.min(o.n,o.r+80)),o.r,1100);if(o.r<=3)setTimeout(()=>e.isConnected&&burstFx(w,e.getBoundingClientRect(),ARN_T[o.t].c,26,.5),1100)},350+i*450));
 let go=0;const open=async()=>{if(go||!Q.get())return;go=1;$('arRit').disabled=true;
  /* prima si consegna e si salva, poi si festeggia */
  Q.clear();const cards=[],nw=[];for(const r of D.list){const c=await giveRw(r);if(c)cards.push(c)}
  D.ext.forEach(([k,v])=>{if(k==='card'){const c=CARD['arn:'+v];if(c&&!hasCard(c)){arnCard(v);cards.push({card:c,isNew:true,note:Q.note})}}
   if(k==='tit'&&!A.tit.includes(v)){A.tit.push(v);nw.push(['tit',v])}if(k==='fr'){const X=spxS();if(!X.own[v]){X.own[v]=1;nw.push(['fr',v])}}});save();setGold();
  const c=w.querySelector('.pzbig .pzc');if(c){c.classList.add('sh');await new Promise(r=>setTimeout(r,650));c.classList.replace('sh','op');$('pzBg').classList.add('op');for(let i=0;i<3;i++)setTimeout(()=>c.isConnected&&burstFx(w,c.getBoundingClientRect(),[B.c,'#fff','#ffd23a'][i],26,.45),i*160);await new Promise(r=>setTimeout(r,850))}
  pk.classList.add('on');await rwPop(pzList(D.list).map(g=>({t:g.k==='item'||g.k==='card'?g.n+' '+g.lab.toLowerCase():D.list.find(r=>r.k===g.k).t,ic:D.list.find(r=>r.k===g.k).ic})),Q.tt);if(cards.length){await cardReveal(cards,{title:Q.tt,chest:1});pk.classList.add('on')}
  if(nw.length)await pzNew(nw,Q.k==='inf'&&D.out[0].m);if(Q.due())arnClaim(Q);else Q.home()};
 $('arRit').onclick=$('pzBg').onclick=open}
/* titoli e cornici appena vinti: si possono usare subito */
function pzNew(nw,sk){return new Promise(res=>{const tit=v=>pfS().motto===v,fr=v=>spxS().cf===v;
 const draw=()=>{arnShell('fin','Solo per te',`<div class="pzxs pznw">${nw.map(([k,v],i)=>{const F=SPX_FR.find(f=>f[0]===v),on=k==='tit'?tit(v):fr(v);return`<div class="pzx${k==='tit'?' tt':''}" style="--i:${i}">${k==='tit'?`<span class="pzrb">${esc(v)}</span><b>Titolo</b>`:`${frFace(pfAv(),v,plS().lv)}<b>${esc(F[1])}</b>`}<button type="button" class="${on?'btn2':'btn'}" data-us="${i}"${on?' disabled':''}>${on?'In uso':'Usa ora'}</button></div>`}).join('')}</div><p class="note lbn">Si cambiano quando vuoi: i titoli dal profilo, toccando il motto; le cornici da Bottega › Ricordi.</p>`,'<button type="button" class="btn wide" id="pzOk">Magnifico</button>');if(sk)hbSkin($('pkov').querySelector('.arw'),sk);
  $('arBk').onclick=$('pzOk').onclick=res;$('pkov').querySelectorAll('[data-us]').forEach(b=>b.onclick=()=>{const[k,v]=nw[+b.dataset.us];if(k==='tit')pfS().motto=v;else spxS().cf=v;save();spxFrame();try{schUp();bnSync()}catch(e){}draw();$('pkov').querySelector('.arw').classList.add('fermo')})};draw()})}
NEWS.unshift('Premi dell\'Arena: forzieri per ogni fascia, la tua posizione sulla scala e quanto manca al premio più ricco');
