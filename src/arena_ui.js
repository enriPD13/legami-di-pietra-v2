/* ================= ARENA: schermate (30/12/2026) =================
   Pagina principale (tre schede), una pagina per modalità, scelta della squadra, fine partita, premi della settimana.
   Tutto dentro #pkov in una pagina a schermo intero (.arw). I dati del server arrivano dopo: la pagina si apre subito e si completa. */
const arnTalk=l=>window.__NODRAGON?Promise.resolve():playDialog(l);
let arPg=null;/* pagina aperta: home, raid, vs, ff, premi */
const arnChi=(id,cls)=>{const h=HERO[id];return h?`<i class="archi${cls?' '+cls:''}" style="--c:${EL[h.el].c};background-image:url('${heroChibi(h)}')"></i>`:''};
const arnAva=e=>{const u=HERO[e]&&pfImg(e);return`<i class="arava"${u?` style="background-image:url('${u}')"`:''}></i>`};
const arnPips=m=>{if(ARN_EN[m])return`<span class="aren" aria-label="Costa ${ARN_EN[m]} energia">${ARN_EN[m]} ⚡</span>`;const n=ARN_LIM[m],l=arnLeft(m);return`<span class="arpip" aria-label="Tentativi rimasti oggi: ${l} su ${n}">${[...Array(n)].map((_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span>`};
/* icone dell'Arena: prima quelle del pacchetto (ic_<nome>.webp, tools/grafica/importa_pacchetto.py), poi quelle che il gioco ha già, infine i disegni SVG */
const arnImg=n=>{const f=['ic_'+n+'.webp',{duello:'orb_battle.png',diamanti:'nt_ico_diamanti.webp',monete:'nt_ico_oro.webp',cl:'nt_ico_clessidra.webp',clo:'nt_ico_clessidra_oro.webp',carta:'nt_ico_carta.webp',copie:'ml_ico_carte.webp',oggetto:'nt_ico_oggetto.webp',cronometro:'nt_ico_tempo.webp',trofeo:'orb_arena.png',dono:'nave_ico_tesoro.webp',regole:'nt_ico_regole.webp',amici:'nave_ico_alleato.webp',inferi:'orb_hell.png'}[n]].find(x=>x&&ARTF.has(x));return f?`<img class="aric" src="img/${f}" alt="">`:''};
const arnIc=(m)=>arnImg({raid:'boss',vs:'duello',ff:'cronometro'}[m])||({raid:'<svg viewBox="0 0 40 40"><path d="M8 6c0 7 3 9 6 11M32 6c0 7-3 9-6 11" stroke="#ffd9a0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M9 20c0-8 5-11 11-11s11 3 11 11c0 5-2 8-5 10v5H14v-5c-3-2-5-5-5-10z" fill="#ff5a3a" stroke="#3a0a08" stroke-width="2"/><path d="M13 19l6 3-5 3zM27 19l-6 3 5 3z" fill="#ffe14a"/><path d="M15 31v4M20 31v4M25 31v4" stroke="#3a0a08" stroke-width="2"/></svg>',
 vs:'<svg viewBox="0 0 40 40"><g stroke="#1a0a30" stroke-width="1.6"><path d="M6 6l4-1 18 18-4 4L6 10z" fill="#ffd36b"/><path d="M34 6l-4-1L12 23l4 4 18-17z" fill="#c07aff"/><path d="M22 29l7-7 3 3-3 1 5 5-3 3-5-5-1 3z" fill="#8a5a10"/><path d="M18 29l-7-7-3 3 3 1-5 5 3 3 5-5 1 3z" fill="#5a2a9a"/></g></svg>',
 ff:'<svg viewBox="0 0 40 40"><path d="M16 3h8v4h-8z" fill="#ffe14a" stroke="#0a2a4a" stroke-width="1.6"/><circle cx="20" cy="22" r="14" fill="#1fa8ff" stroke="#0a2a4a" stroke-width="2"/><circle cx="20" cy="22" r="10" fill="#eaf8ff"/><path d="M22 14l-6 9h4l-2 7 7-10h-4z" fill="#ff9a1a" stroke="#0a2a4a" stroke-width="1.2" stroke-linejoin="round"/></svg>'})[m];
function arnShell(m,title,html,foot){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;const M=ARN_M[m];const same=ov.querySelector('.arw')&&ov.dataset.ar===m,sc=same?ov.querySelector('.arb').scrollTop:0;ov.dataset.ar=m;
 ov.innerHTML=`<div class="arw ar-${m}"${M?` style="--ac:${M.c};--ac2:${M.c2}"`:''}><div class="arh"><button type="button" class="arbk" id="arBk" aria-label="${m==='home'?'Chiudi':'Torna all\'Arena'}">${m==='home'?'✕':'‹'}</button><h2>${title}</h2><span class="arcd" title="Fine della settimana"><small>finisce tra</small><b>${arnLeftTxt()}</b></span></div><div class="arb">${html}</div>${foot?`<div class="arf">${foot}</div>`:''}</div>`;
 ov.classList.add('on');arPg=m;ov.querySelector('.arb').scrollTop=sc;$('arBk').onclick=()=>m==='home'?arnClose():arnHome()}
const arnClose=()=>{$('pkov').classList.remove('on');$('pkov').innerHTML='';arPg=null;arnBadge()};
const arnIs=m=>arPg===m&&$('pkov').classList.contains('on')&&!!$('pkov').querySelector('.ar-'+m);
/* frase della guida in cima alle pagine */
const arnLine=([k,t])=>`<div class="arline ${SPK[k].side}">${portrait(k)}<p><b>${esc(SPK[k].n.split(' ')[0])}</b>${esc(t).replace(/«([^»]+)»/g,'<q class="cit">$1</q>')}</p></div>`;
const arnDay=L=>L[dToday()%L.length];
/* invito ad accedere */
function arnNeed(){if(arnOn())return true;$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>L'Arena è online</h2>${typeof olHTML==='function'&&olOn()?olHTML():'<p class="note">Le funzioni online non sono disponibili qui.</p>'}`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;olBind();if(OLU&&!olS().nome)olName();return false}
/* ================= PAGINA PRINCIPALE ================= */
async function arnOpen(){if(!arnOk()){toast(`L'Arena si apre dopo il boss del capitolo ${ARN_CH}`);return}const A=arnS();
 if(!A.seen.intro){A.seen.intro=1;save();await arnTalk(ARN_INTRO);arnCard('milone')}rdRecover();arnHome();arnFlush();if(A.prev.length&&arnOn())arnClaim()}
function arnRankTxt(m){const W=arnS().wk;if(m==='raid')return W.raid.n?`${arnBig(W.raid.dmg)} danni`:'Nessun attacco ancora';if(m==='vs')return W.vs.n||W.vs.pts?`${W.vs.pts} punti · ${W.vs.w} vinte su ${W.vs.n}`:'Nessuna sfida ancora';return W.ff.best?`${ARN_FD[W.ff.d].n} · ${arnTime(W.ff.best)}`:W.ff.d>=0?`${ARN_FD[W.ff.d].n} · nessun tempo`:'Non ancora iscritto'}
function arnHome(){const B=arnRB(),F=arnFB(),A=arnS();
 const card=(m,art,sub)=>`<button type="button" class="arc ${m}" data-m="${m}" style="--bg:url('${arnBgUrl(m)}');--ac:${ARN_M[m].c};--ac2:${ARN_M[m].c2}"><span class="arcart">${art}</span><span class="arcin"><em>${ARN_M[m].s}</em><b>${ARN_M[m].n}</b><small>${sub}</small><span class="arcr" id="arR-${m}">${esc(arnRankTxt(m))}</span></span><span class="arcp">${arnPips(m)}</span></button>`;
 const spr=e=>`<i class="arboss" style="background-image:url('img/spr_${ARTF.has('spr_'+e.img+'_v.webp')?e.img+'_v':e.img}.webp')"></i>`,tm=arnTeam('vs').slice(0,2);
 arnShell('home','Arena',`${arnLine(arnDay(ARN_SAY))}${!arnOn()?`<button type="button" class="arlog" id="arIn"><b>Accedi per giocare</b><small>Serve l'account Google: così i tuoi risultati entrano nelle classifiche</small></button>`:''}
  ${A.prev.length?`<button type="button" class="arlog win" id="arCl"><b>${arnImg('dono')}Premi da ritirare</b><small>La settimana scorsa è finita: guarda com'è andata</small></button>`:''}
  <div class="arcs">${card('raid',`<i class="arflm"></i>${spr(B.e)}`,`${esc(B.e.n)}, ${esc(B.s)}`)}${card('vs',tm.map((id,i)=>arnChi(id,i?'b':'a')).join(''),`Elemento della settimana: ${CLS_GEM[vsWeak()]}`)}${card('ff',spr(F.e),`Questa settimana: ${esc(F.e.n)}`)}</div>`,
  `<button type="button" class="btn2" id="arLb">${arnImg('trofeo')}Classifiche</button><button type="button" class="btn2" id="arPr">${arnImg('dono')}Premi</button><button type="button" class="btn2" id="arRg">${arnImg('regole')}Regole</button>`);
 $('pkov').querySelectorAll('.arc').forEach(b=>b.onclick=()=>arnMode(b.dataset.m));
 if($('arIn'))$('arIn').onclick=arnNeed;if($('arCl'))$('arCl').onclick=()=>{if(arnNeed())arnClaim()};
 $('arLb').onclick=()=>olBoards('raid',0);$('arPr').onclick=()=>arnPrizes('raid');$('arRg').onclick=arnRules;
 /* posizione in classifica, appena il server risponde */
 if(arnOn())['raid','vs','ff'].forEach(async m=>{const W=A.wk,s=m==='raid'?W.raid.dmg:m==='vs'?W.vs.pts:W.ff.best?ffScore(W.ff.best):0;if(!s)return;try{const r=await OL.rank(m==='ff'?arnTab.ff(W.w,W.ff.d):arnTab[m](W.w),s),e=$('arR-'+m);if(e&&arnIs('home'))e.innerHTML=`<b class="arpos">${r}°</b> ${esc(arnRankTxt(m))}`}catch(e){}})}
const CLS_GEM={fire:'gemme rosse',water:'gemme blu',earth:'gemme verdi',light:'gemme gialle'};
async function arnMode(m){const A=arnS();if(!A.seen[m]){A.seen[m]=1;save();await arnTalk(ARN_FIRST[m](arnRB().e.n))}({raid:rdPage,vs:vsPage,ff:ffPage})[m]()}
/* ---- striscia con la squadra ---- */
const arnStrip=(m,lab)=>{const T=arnTeam(m),n=arnN(m);return`<div class="arteam"><div class="artt"><b>${lab||'La tua squadra'}</b><small>Potenza ${fmt(arnPow(T))}</small><button type="button" class="btn2" data-pick="${m}">Cambia</button></div><div class="arts${n>4?' n8':''}">${T.map(id=>`<span>${arnChi(id)}<small>${esc(HERO[id].name.split(' ')[0])}</small></span>`).join('')}${[...Array(Math.max(0,n-T.length))].map(()=>'<span class="vu"><i class="archi"></i><small>libero</small></span>').join('')}</div></div>`};
const arnBindPick=()=>$('pkov').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>arnPick(b.dataset.pick));
function arnPick(m){const n=arnN(m),P=arnPool();let T=arnTeam(m).slice(),fil='';
 const back=()=>({raid:rdPage,vs:vsPage,ff:ffPage})[m]();
 const draw=()=>{const sc=$('modalBox').querySelector('.spedl');const top=sc?sc.scrollTop:0,cnt=ELS.map(e=>T.filter(id=>HERO[id].el===e).length);
  $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Squadra · ${ARN_M[m].n}</h2><p class="note">Scegli fino a ${n} personaggi. Ne hai scelti <b>${T.length}</b> · potenza <b>${fmt(T.length?arnPow(T):0)}</b></p>
  <div class="arfil">${ELS.map((e,i)=>`<button type="button" data-e="${e}" aria-pressed="${fil===e}" style="--c:${EL[e].c}"><i></i>${cnt[i]}</button>`).join('')}<button type="button" class="arau" id="arAu">Consigliata</button></div>
  ${cnt.some(c=>!c)&&T.length>=Math.min(4,P.length)?`<p class="note arwn">Manca un colore: quelle gemme non faranno danni.</p>`:''}
  <div class="spedl">${P.filter(h=>!fil||h.el===fil).map(h=>{const on=T.includes(h.id),i=T.indexOf(h.id);return`<button type="button" class="spedh${on?' on':''}" data-h="${h.id}" style="--c:${EL[h.el].c}">${on?`<em>${i+1}</em>`:''}<img src="${heroChibi(h)}" alt="" loading="lazy"><b>${esc(h.name)}</b><small>Liv. ${S.heroes[h.id].lv} · ${fmt(arnForce(h))}</small></button>`}).join('')}</div>
  <button type="button" class="btn wide" id="arOk"${T.length?'':' disabled'}>Conferma squadra</button>`;
  $('modal').classList.add('on','big');$('modalBox').querySelector('.spedl').scrollTop=top;$('cls').onclick=closeModal;
  $('modalBox').querySelectorAll('.spedh').forEach(b=>b.onclick=()=>{const id=b.dataset.h,i=T.indexOf(id);if(i>=0)T.splice(i,1);else if(T.length<n)T.push(id);else{toast(`Massimo ${n}: togline uno prima`);return}draw()});
  $('modalBox').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{fil=fil===b.dataset.e?'':b.dataset.e;draw()});
  $('arAu').onclick=()=>{T=arnAuto(m);draw()};$('arOk').onclick=()=>{arnS().team[m]=T;save();closeModal();if(m==='vs')vsEnroll();back()}};draw()}
/* ---- mini classifica dentro le pagine ---- */
const arnRow=(x,i,me)=>`<div class="olrow${x.uid===me?' me':''}" data-u="${esc(x.uid)}" data-n="${esc(x.nome)}"><b class="${i<3?'md m'+(i+1):''}">${i+1}</b>${arnAva(x.e)}<span>${esc(x.nome)}</span><em>${esc(x.v)}</em></div>`;
async function arnMini(tab,k,d){const el=()=>document.getElementById('arMini');if(!el())return;if(!arnOn()){el().innerHTML='<p class="note">Accedi per vedere la classifica.</p>';return}
 try{const L=await olBoard(tab);const e=el();if(!e||e.dataset.tab!==tab)return;const me=OLU.uid,i=L.top.findIndex(x=>x.uid===me);
  e.innerHTML=(L.top.length?L.top.slice(0,5).map((x,j)=>arnRow(x,j,me)).join('')+(i>=5?arnRow(L.top[i],i,me):''):'<p class="note">Ancora nessuno: il primo posto è libero.</p>')+(L.top.length>5?`<button type="button" class="linkb" id="arAll">Classifica completa</button>`:'');if($('arAll'))$('arAll').onclick=()=>olBoards(k,d||0)}
 catch(x){const e=el();if(e)e.innerHTML='<p class="note">Classifica non raggiungibile. Riprova tra poco.</p>'}}
const arnMiniBox=(tab,t)=>`<h3 class="arh3">${t||'Classifica'}</h3><div id="arMini" class="armini" data-tab="${tab}"><p class="note">Caricamento…</p></div>`;
const arnGoBtn=(m,txt,off)=>{const l=arnLeft(m),c=ARN_EN[m];if(c)return`<button type="button" class="btn argo" id="arGo"${off?' disabled':''}>${txt}<small>${c} ⚡ · ne hai ${enS().v}</small></button>`;return`<button type="button" class="btn argo" id="arGo"${off||!l?' disabled':''}>${l?txt:'Tentativi finiti: torna domani'}${l?`<small>${l} ${l===1?'tentativo':'tentativi'} oggi</small>`:''}</button>`};
/* ================= BOSS SETTIMANALE ================= */
async function rdPage(){const B=arnRB(),W=arnS().wk.raid,tab=arnTab.raid(hellWeek()),spr=ARTF.has('spr_'+B.e.img+'_v.webp')?B.e.img+'_v':B.e.img;
 const body=()=>{const L=rdNow(),fu=L?rdFury(L.p):0,first=RDI?Math.min(1,RDI.sum/RDI.h0):0,pc=L?Math.max(.4,L.p*100):100;
  return`<div class="rdh" style="--bg:url('${arnBgUrl('raid')}')"><i class="arflm"></i><i class="rdb f${fu}" style="background-image:url('img/spr_${spr}.webp')"></i><div class="rdn"><span class="rdf f${fu}">${ARN_FURY[fu].n}${L&&L.k?` · rialzato ${L.k} ${L.k===1?'volta':'volte'}`:''}</span><b>${esc(B.e.n)}</b><small>${esc(B.s)}</small></div></div>
  <div class="rdbar"><div class="rdbi"><i style="width:${pc}%"></i>${[25,50,75].map(q=>`<u style="left:${q}%"></u>`).join('')}<span>${L?`${arnBig(L.left)} / ${arnBig(L.h)}`:arnOn()?'Lettura della vita…':'Accedi per vedere la vita del boss'}</span></div>${L?`<small>${RDI.sum?`${RDI.n} ${RDI.n===1?'giocatore ha':'giocatori hanno'} tolto ${arnBig(RDI.sum)} di vita questa settimana`:'Nessuno l\'ha ancora colpito: comincia tu'}</small>`:''}</div>
  <div class="rdms">${ARN_MS.map(([q,rw],i)=>{const ok=first>=q-1e-9,got=W.ms[i];return`<button type="button" class="rdm${got?' got':ok&&W.n?' rdy':''}" data-ms="${i}">${qChestSVG(['#b07a45','#c8d4e4','#ffd21a','#ff5a3a'][i],got)}<small>${got?'✔ ritirato':q===1?'Abbattuto':'−'+q*100+'% vita'}</small></button>`}).join('')}</div>
  <div class="arst"><div><b>${arnBig(W.dmg)}</b><small>i tuoi danni</small></div><div><b>${W.n?arnBig(W.best):'—'}</b><small>miglior partita</small></div><div><b id="arPos">—</b><small>posizione</small></div></div>
  ${arnStrip('raid','I tuoi otto')}${arnMiniBox(tab,'Chi ha fatto più danni')}`};
 const draw=()=>{arnShell('raid','Boss settimanale',body(),arnGoBtn('raid','Attacca',arnOn()&&!RDI));arnBindPick();
  $('arGo').onclick=()=>{if(!arnNeed())return;if(!RDI){toast('Sto leggendo la vita del boss, un attimo');return}if(arnTeam('raid').length<2){toast('Servono almeno 2 personaggi');return}rdStart()};
  $('pkov').querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>rdMs(+b.dataset.ms));arnMini(tab,'raid')};
 draw();if(!arnOn())return;const pos=()=>{if(W.dmg)OL.rank(tab,W.dmg).then(r=>{if(arnIs('raid')&&$('arPos'))$('arPos').textContent=r+'°'}).catch(()=>{})};
 if(RDI)pos();try{const had=RDI;await rdInfo(!had||Date.now()-had.t>15000);if(arnIs('raid')&&RDI!==had)draw();pos()}catch(e){console.warn('boss',e);if(arnIs('raid')){const s=$('pkov').querySelector('.rdbi span');if(s&&!RDI)s.textContent='Server non raggiungibile'}}}
async function rdMs(i){const W=arnS().wk.raid,[q,rw]=ARN_MS[i];if(W.ms[i]){toast('Forziere già ritirato');return}const list=rw.map(qRw),txt=list.map(r=>r.t).join(' · ');
 if(!RDI||RDI.sum/RDI.h0<q-1e-9){toast((q===1?'Quando il boss cade: ':`Quando la vita scende del ${q*100}%: `)+txt);return}if(!W.n){toast('Attacca almeno una volta per avere i forzieri');return}
 W.ms[i]=1;save();await arnGive(list,q===1?'Boss abbattuto!':`Vita del boss −${q*100}%`);if(i===3)arnCard('t-'+arnRB().k);rdPage()}
/* consegna: valute, poi carte */
async function arnGive(list,title){const cards=[];for(const r of list){const c=await giveRw(r);if(c)cards.push(c)}save();setGold();await rwPop(list,title);if(cards.length){await cardReveal(cards,{title,chest:1});$('pkov').classList.add('on')}}
/* ================= VS ================= */
let VSO=null;/* avversari proposti: {w, L} */
/* la mia squadra nel cloud: gli altri combattono contro questa copia */
const vsPath=()=>`arena/${hellWeek()}/squadre/${OLU.uid}`;
async function vsEnroll(){if(!arnOn())return;const ids=arnTeam('vs'),sn=vsSnap(ids);try{await OL.set(vsPath(),{nome:olS().nome,e:pfAv(),lv:plS().lv,pow:vsPow(sn),team:JSON.stringify(sn),ts:1});arnS().wk.vs.en=dToday();save()}catch(e){console.warn('squadra VS',e)}}
async function vsFind(force){const w=hellWeek(),W=arnS().wk.vs;if(!force&&VSO&&VSO.w===w&&VSO.L.length)return VSO.L;const mp=vsPow(vsSnap(arnTeam('vs')));let R=[];
 if(arnOn()&&OL.near)try{R=(await OL.near(`arena/${w}/squadre`,mp)).filter(x=>x.uid!==OLU.uid).map(x=>{let sn=null;try{sn=vsClean(JSON.parse(x.team))}catch(e){}return sn&&{uid:x.uid,nome:String(x.nome||'?').slice(0,16),e:x.e,pow:vsPow(sn),sn}}).filter(Boolean)}catch(e){console.warn('avversari',e)}
 const fresh=R.filter(x=>!W.seen[x.uid]),L=[];/* tre fasce: più debole, alla pari, più forte; prima chi non ho ancora sfidato */
 [[.0,.9,.78],[.9,1.1,.95],[1.1,99,1.15]].forEach(([a,b,g],i)=>{const q=x=>x.pow/mp>=a&&x.pow/mp<b&&x.pow/mp>.45&&x.pow/mp<2.2&&!L.includes(x),c=fresh.filter(q),o=c.length?c:[];
  L.push(o.length?o[Math.random()*o.length|0]:vsGhost(w*1000+(W.gh=(W.gh||0)+1)*7+i,mp*(g-.04+.08*Math.random())))});
 L.forEach((o,i)=>o.q=i);save();VSO={w,L,mp};return L}
/* sfide subite: ognuna respinta vale 8 punti (al massimo 10 al giorno) */
async function vsDef(){if(!arnOn()||!OL.list)return;const A=arnS(),W=A.wk.vs;try{const D=(await OL.list(vsPath()+'/difese',40).catch(()=>[])).concat(await botAttacks());if(!D.length)return;let add=0;W.log=W.log||[];
  for(const x of D){const w=!!x.win;W.log.unshift({n:String(x.nome||'?').slice(0,16),e:x.e,w,t:Date.now(),u:x.uid||String(x.id||'').replace(/_\d+_\d+$/,'')});if(w&&A.day.df<10){A.day.df++;add+=8;W.dw++}if(!x.bot)OL.del(vsPath()+'/difese/'+x.id).catch(()=>{})}
  W.log=W.log.slice(0,8);if(add){W.pts+=add;vsPush()}save();if(add)toast(`La tua difesa ha retto: +${add} punti`);if(arnIs('vs'))vsPage(1)}catch(e){console.warn('difese',e)}}
const vsPush=()=>{const W=arnS().wk.vs;return arnPush(arnTab.vs(hellWeek()),W.pts,`${W.pts} punti · ${W.w} vinte`,W.n)};
async function vsPage(noDef){const W=arnS().wk.vs,tab=arnTab.vs(hellWeek()),en=enS().v;
 const opp=(o,i)=>{const p=vsPts(VSO.mp,o.pow),lb=['Più debole','Alla pari','Più forte'][i];return`<button type="button" class="vso v${i}" data-o="${i}"><span class="vsot">${lb}</span><span class="vsoc">${o.sn.T.map(u=>`<i class="archi" style="--c:${EL[HERO[u.id].el].c};background-image:url('${vsChibi(u)}')"></i>`).join('')}</span><b>${esc(o.nome)}</b><small>${o.ghost?'squadra fantasma':'giocatore'} · potenza ${fmt(o.pow)}</small><em>+${p}</em></button>`};
 const draw=()=>{arnShell('vs','VS',`<div class="arst"><div><b>${W.pts}</b><small>punti</small></div><div><b>${W.w}<u>/${W.n}</u></b><small>vinte</small></div><div><b>${W.dw}</b><small>difese riuscite</small></div><div><b id="arPos">—</b><small>posizione</small></div></div>
   <div class="vsel" style="--c:${EL[vsWeak()].c}"><i></i>Questa settimana le <b>${CLS_GEM[vsWeak()]}</b> fanno il 50% di danni in più, a tutti</div>
   ${arnStrip('vs','Attacco e difesa')}<h3 class="arh3">Scegli l'avversario<button type="button" class="linkb" id="vsRf">${arnImg('ricambio')||'↻ '}Cambia (${Math.max(0,3-arnS().day.rf)})</button></h3>
   <div class="vsos">${VSO?VSO.L.map(opp).join(''):'<p class="note">Cerco avversari…</p>'}</div><button type="button" class="linkb vsfr" id="vsFr">Allenamento: sfida la tua stessa squadra, senza punti</button>
   ${W.log&&W.log.length?`<h3 class="arh3">Chi ti ha sfidato</h3><div class="armini">${W.log.map(x=>`<div class="olrow"${x.u?` data-u="${esc(x.u)}" data-n="${esc(x.n)}"`:''}><b class="${x.w?'vw':'vl'}">${arnImg(x.w?'spunta':'croce')||(x.w?'✔':'✖')}</b>${arnAva(x.e)}<span>${esc(x.n)}</span><em>${x.w?'respinto, +8':'ha vinto lui'}</em></div>`).join('')}</div>`:''}
   ${arnMiniBox(tab)}`,`<div class="arfn"><span>${arnOn()?`Tocca un avversario per sfidarlo<br>Ogni sfida costa ${ARN_EN.vs} ⚡ · ne hai ${en}`:'Accedi per sfidare gli altri giocatori'}</span></div>`);arnBindPick();
  $('pkov').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(!arnNeed())return;const o=VSO.L[+b.dataset.o];arnPay('vs',()=>vsIntro(o))});
  $('vsRf').onclick=async()=>{const A=arnS();if(A.day.rf>=3){toast('Puoi cambiare avversari 3 volte: poi gioca una sfida');return}A.day.rf++;save();await vsFind(1);if(arnIs('vs'))draw()};
  $('vsFr').onclick=()=>{const sn=vsSnap(arnTeam('vs')),o={nome:'Il tuo riflesso',e:pfAv(),pow:vsPow(sn),sn,uid:'me'};vsIntro(o,1)};arnMini(tab,'vs')};
 draw();if(!VSO||VSO.w!==hellWeek()){await vsFind();if(arnIs('vs'))draw()}
 if(arnOn()){if(W.pts)OL.rank(tab,W.pts).then(r=>{if(arnIs('vs')&&$('arPos'))$('arPos').textContent=r+'°'}).catch(()=>{});if(!noDef){if(W.en!==dToday())vsEnroll();vsDef()}}}
/* presentazione della sfida: le due squadre faccia a faccia, poi si comincia */
function vsIntro(o,fr){const T=arnTeam('vs'),mp=vsPow(vsSnap(T)),go=()=>{el.remove();vsStart(o,fr);if(VS)VS.mp=mp};const el=document.createElement('div');el.className='vsin';
 el.innerHTML=`<div class="vsa">${T.map(id=>arnChi(id)).join('')}<b>${esc(pfName())}</b><small>Potenza ${fmt(mp)}</small></div><span class="vsx">VS</span><div class="vsd">${o.sn.T.map(u=>`<i class="archi" style="--c:${EL[HERO[u.id].el].c};background-image:url('${vsChibi(u)}')"></i>`).join('')}<b>${esc(o.nome)}</b><small>Potenza ${fmt(o.pow)}</small></div>`;
 document.body.appendChild(el);setTimeout(go,window.__NODRAGON?60:2100)}
/* ================= FAST & FURIOUS ================= */
const ffScore=ms=>Math.max(1,3600000-Math.round(ms));
function ffPage(){const F=arnFB(),W=arnS().wk.ff,T=arnTeam('ff');let sel=W.d>=0?W.d:Math.max(0,Math.min(2,ffPage.s==null?(pwNow()>=60?2:pwNow()>=25?1:0):ffPage.s));
 const cap=d=>{const R=pwTeam(ARN_FD[d].x),st=T.map(id=>stats(HERO[id])),a=st.reduce((x,s)=>x+s.atk,0)/Math.max(1,st.length);return a/(R.atk*1.25)};
 const draw=()=>{const D=ARN_FD[sel],q=cap(sel),tab=arnTab.ff(hellWeek(),sel);
  arnShell('ff','Fast & Furious',`<div class="ffh" style="--bg:url('${arnBgUrl('ff')}')"><i class="ffl"></i><i class="rdb" style="background-image:url('img/spr_${F.e.img}.webp')"></i><div class="ffn"><small>Boss della settimana</small><b>${esc(F.e.n)}</b><span class="fft">${W.best?arnTime(W.best):'--,-- s'}</span><small>${W.best?'il tuo tempo migliore':'nessun tempo ancora'}</small></div></div>
   <div class="ffd">${ARN_FD.map((d,i)=>`<button type="button" data-d="${i}" style="--dc:${d.c}" aria-pressed="${i===sel}"${W.d>=0&&W.d!==i?' disabled':''}><b>${d.n}</b><small>premi ×${String(d.rw).replace('.',',')}</small>${W.d===i?'<em>iscritto</em>':''}</button>`).join('')}</div>
   <p class="note ffi">${W.d>=0?`Questa settimana corri in <b>${D.n}</b>. Lunedì potrai cambiare.`:'Scegli bene: alla prima corsa ti iscrivi a questa difficoltà per tutta la settimana.'} ${q>=1?'La tua squadra supera il tetto di potenza: qui conta solo la velocità.':q<.55?'<span class="arwn">La tua squadra è debole per questa difficoltà.</span>':'La tua squadra è adatta.'}</p>
   <ul class="ffr"><li><b>${arnImg('cronometro')||'⏱'}</b>Il tempo corre solo mentre pensi, le animazioni non contano</li><li><b>+1,5 s</b>ogni mossa</li><li><b>+1 s</b>ogni abilità attiva</li><li><b>⬡</b>Stesso tabellone per tutti, tutta la settimana</li></ul>
   ${arnStrip('ff')}${arnMiniBox(tab,'I più veloci · '+D.n)}`,arnGoBtn('ff',W.d>=0?'Corri':`Iscriviti in ${D.n} e corri`));arnBindPick();
  $('pkov').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{sel=ffPage.s=+b.dataset.d;draw()});
  $('arGo').onclick=()=>{if(!arnNeed())return;arnPay('ff',()=>ffStart(sel))};arnMini(tab,'ff',sel)};draw()}
/* ================= FINE PARTITA ================= */
function arnFinish(win,retired){const m=stage.arena,box=$('overIn'),A=arnS(),W=A.wk;let h='',say=null,again=null;$('splash').classList.remove('on');
 const fr=m==='vs'&&VS.fr;if(!fr){qEv('ar_gio');plXP(15)}
 if(m==='ff'){const ms=Math.round(FT.t),D=ARN_FD[FT.d],old=W.ff.best;qEv('ar_rec');if(win){W.ff.ok++;qEv('ar_ff');const rec=!old||ms<old;if(rec){W.ff.best=ms;arnPush(arnTab.ff(hellWeek(),FT.d),ffScore(ms),arnTime(ms),W.ff.n)}
   const g=Math.round(goldRw(.8*D.rw)/50)*50;S.gold+=g;setGold();h=`<h2>${rec?'Nuovo record!':'Traguardo!'}</h2><div class="artm${rec?' rec':''}">${arnTime(ms)}</div>${old?`<p class="note">${rec?`Hai tolto ${arnTime(old-ms)} al tuo record`:`Il tuo record resta ${arnTime(old)}: +${arnTime(ms-old)}`}</p>`:'<p class="note">Il tuo primo tempo della settimana è in classifica.</p>'}
   <ul class="rew"><li>Tempo per decidere<b>${arnTime(Math.max(0,ms-moves*ARN_COST.move-BS.skill*ARN_COST.skill))}</b></li><li>${moves} mosse<b>+${arnTime(moves*ARN_COST.move)}</b></li>${BS.skill?`<li>${BS.skill} abilità<b>+${arnTime(BS.skill*ARN_COST.skill)}</b></li>`:''}<li>Oro<b>+${fmt(g)}</b></li></ul>`;say=ARN_WIN}
  else{h=`<h2>${retired?'Ritirata':'Fuori pista'}</h2><p class="note">Senza vittoria il tempo non vale. ${old?`Il tuo record resta ${arnTime(old)}.`:''}</p>`;say=ARN_LOSE}again=()=>ffStart(FT.d)}
 if(m==='raid'){const d=RD.dmg,best=W.raid.best,kill=RD.kill;delete A.run;rdBank(d);qEv('ar_raid');const L=rdNow(),R0=RD.L,g=Math.round(goldRw(1)/50)*50;S.gold+=g;setGold();
  h=`<h2>${kill?'Boss abbattuto!':win?'Tempo scaduto':retired?'Ritirata':'Squadra a terra'}</h2><div class="artm dmg">${arnBig(d)}</div><p class="note">danni in ${moves} mosse${d>best&&best?' · nuovo record personale!':''}</p>
   <div class="rdbar"><div class="rdbi"><i style="width:${Math.max(.4,(L?L.p:0)*100)}%"></i><span>${L?arnBig(L.left)+' / '+arnBig(L.h):''}</span></div></div>
   <ul class="rew"><li>Totale della settimana<b>${arnBig(W.raid.dmg)}</b></li><li>Vita tolta al boss<b>${(d/R0.h*100).toLocaleString('it-IT',{maximumFractionDigits:2})}%</b></li><li>Oro<b>+${fmt(g)}</b></li></ul>${kill?ARN_KILL.map(arnLine).join(''):''}`;
  if(!kill)say=win||d>best?ARN_WIN:ARN_LOSE;again=rdStart;if(kill)burst(240,200,'#ffd36b',60,10)}
 if(m==='vs'){const o=VS.op,p=VS.s.map(q=>Math.max(0,q.team.hp)/q.team.max),dn=1-p[1];let pts=0;
  if(!fr){pts=win?vsPts(VS.mp,o.pow)+Math.round(10*p[0]):retired?0:5+Math.round(10*dn);W.vs.pts+=pts;if(win)W.vs.w++;else W.vs.l++;vsPush();qEv('ar_vs');if(win){qEv('ar_vsw');arnCard('cinisca')}
   if(!o.ghost&&!/^bot/.test(o.uid)&&arnOn()&&OL.set){OL.set(`arena/${hellWeek()}/squadre/${o.uid}/difese/${OLU.uid}_${dToday()}_${Math.min(999,A.day.vs)}`,{nome:olS().nome,e:pfAv(),win:!win,ts:1}).catch(e=>console.warn('difesa',e))}
   vsFind(1)}
  h=`<h2>${win?'Vittoria!':retired?'Ritirata':'Sconfitta'}</h2><p class="note">${esc(o.nome)} · round ${Math.min(VS.round,VS_MAX)}</p>${fr?'':`<div class="artm">+${pts}<small> punti</small></div>`}
   <div class="vsres"><div><b>${esc(pfName())}</b><i style="--p:${p[0]*100}%;--c:#5be07a"></i><small>${fmt(VS.dmg[0])} danni</small></div><div><b>${esc(o.nome)}</b><i style="--p:${p[1]*100}%;--c:#c07aff"></i><small>${fmt(VS.dmg[1])} danni</small></div></div>
   ${fr?'<p class="note">Allenamento: nessun punto.</p>':`<ul class="rew"><li>Totale della settimana<b>${W.vs.pts} punti</b></li></ul>`}`;say=win?ARN_WIN:ARN_LOSE;again=null}
 save();const l=arnLeft(m);
 box.innerHTML=`<div class="arend" style="--ac:${ARN_M[m].c};--ac2:${ARN_M[m].c2}">${h}${say?arnLine(say[Math.random()*say.length|0]):''}<p class="note arsv" id="arSv"></p><div class="row2"><button type="button" class="btn2" id="arOut">Arena</button>${again&&l?`<button type="button" class="btn" id="arAg">Ancora (${ARN_EN[m]?ARN_EN[m]+' ⚡':l})</button>`:m==='vs'?'<button type="button" class="btn" id="arAg">Avversari</button>':''}</div></div>`;
 $('over').classList.add('on');const back=pg=>{VS=null;show('lobby');pg()};$('arOut').onclick=()=>back(arnHome);
 if($('arAg'))$('arAg').onclick=()=>{if(m==='vs')back(()=>vsPage(1));else arnPay(m,()=>{$('over').classList.remove('on');again()})};
 /* esito dell'invio al server */
 if(!fr)Promise.resolve(arnFlush()).then(()=>{const e=$('arSv');if(!e)return;const n=Object.keys(arnS().pend).length;e.textContent=n?(arnErr.includes('permission')?'Il server non ha accettato il risultato: resta sul telefono e riprovo.':'Risultato salvato sul telefono: lo mando appena possibile.'):'Risultato in classifica';if(!n)e.insertAdjacentHTML('afterbegin',arnImg('spunta')||'✔ ')})}
/* ================= PREMI DELLA SETTIMANA ================= */
const arnRwScale=(rw,x,big)=>rw.map(r=>{const q={...r};if(big||r.k==='dia'||r.k==='gold'||r.k==='copy'){if(q.v&&['dia','hg','whg'].includes(q.k))q.v=Math.round(q.v*x/5)*5||5;if(q.m)q.m*=x}return q});
async function arnClaim(){const A=arnS();if(!A.prev.length)return;const W=A.prev[0],out=[];if(arnClaim.b)return;arnClaim.b=1;
 try{const one=async(m,tab,score)=>{const[r,g]=await Promise.all([OL.rank(tab,score),arnAgg(tab)]);return{m,r,n:Math.max(g.n||0,r),s:g.s||0,T:arnTier(r,Math.max(g.n||0,r))}};
  if(W.raid.n&&W.raid.dmg)out.push(await one('raid',arnTab.raid(W.w),W.raid.dmg));if(W.vs.pts)out.push(await one('vs',arnTab.vs(W.w),W.vs.pts));if(W.ff.best)out.push(await one('ff',arnTab.ff(W.w,W.ff.d),ffScore(W.ff.best)))}
 catch(e){arnClaim.b=0;toast('Server non raggiungibile: i premi restano qui');return}
 await botCount(W.w);A.prev.shift();const tot=[],ext=[];
 for(const o of out){let x=o.m==='ff'?ARN_FD[W.ff.d].rw:1;if(o.m==='raid'&&W.raid.h0&&o.s>=W.raid.h0+botRaid(W.bots||0,W.w)){o.kill=1;x=ARN_KILLX}tot.push(...arnRwScale(o.T.rw,x));
  if(o.r<=3)A.car.pod++;if(o.r===1)A.car.win++;if(o.kill)A.car.kill++;
  if(o.kill)ext.push(['card','t-'+arnRB(W.w).k]);if(o.r<=3){ext.push(['card','pod-'+o.m],['tit',ARN_TITP[o.m]],['fr',ARN_FRM[o.m]]);if(o.r===1)ext.push(['tit',ARN_TIT[o.m]])}}
 /* somma delle valute uguali */
 const sum={},L=[];tot.forEach(r=>{if(['card','item'].includes(r.k)){L.push(qRw(r));return}const s=sum[r.k]=sum[r.k]||{k:r.k};if(r.v)s.v=(s.v||0)+r.v;if(r.m)s.m=(s.m||0)+r.m});const list=[...Object.values(sum).map(qRw),...L];
 save();arnClaim.b=0;if(!out.length)return;
 $('modalBox').innerHTML=`<h2>Fine settimana</h2><p class="note">${arnLine(['cinisca',out.some(o=>o.r<=3)?'Sul podio. Tieni la testa alta: te la guardano tutti.':'La settimana è chiusa. Questi sono i tuoi premi, guadagnati.'])}</p><div class="arfin">${out.map(o=>`<div class="arfr" style="--c:${o.T.c}"><span class="arfi">${arnIc(o.m)}</span><span><b>${ARN_M[o.m].n}</b><small>${o.T.n}${o.kill?' · boss abbattuto: premi ×2,5':''}</small></span><em>${o.r}°<small>su ${o.n}</small></em></div>`).join('')}</div><button type="button" class="btn wide" id="arRit">Ritira i premi</button>`;
 $('modal').classList.add('on');$('arRit').onclick=async()=>{closeModal();$('pkov').classList.add('on');await arnGive(list,'Premi dell\'Arena');
  const nw=[];ext.forEach(([k,v])=>{if(k==='card')arnCard(v);if(k==='tit'&&!A.tit.includes(v)){A.tit.push(v);nw.push('titolo «'+v+'»')}if(k==='fr'){const X=spxS();if(!X.own[v]){X.own[v]=1;nw.push(SPX_FR.find(q=>q[0]===v)[1].toLowerCase())}}});save();
  if(nw.length)$('modalBox').innerHTML=`<h2>Ricompense esclusive</h2><p>Hai vinto: ${esc(nw.join(', '))}.</p><p class="note">I titoli si scelgono dal tuo profilo toccando il motto, le cornici da Bottega › Ricordi.</p><button type="button" class="btn wide" id="cls">Magnifico</button>`,$('modal').classList.add('on'),$('cls').onclick=closeModal;
  if(A.prev.length)arnClaim();else arnHome()}}
/* tabella dei premi */
function arnPrizes(m){const x=ARN_M[m];$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Premi della settimana</h2><div class="tabs oltabs">${Object.keys(ARN_M).map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===m}">${ARN_M[k].n}</button>`).join('')}</div>
 <p class="note">${m==='raid'?'Se il boss viene abbattuto, oro, diamanti e copie di tutti valgono ×2,5 e chi ha partecipato riceve il suo trofeo. In più i forzieri di gruppo durante la settimana.':m==='ff'?'Oro, diamanti e copie: Facile ×0,6, Intermedio ×1, Difficile ×1,5.':'Conta il totale dei punti: vittorie, danni fatti, difese respinte.'} Si ritirano dal lunedì.</p>
 <div class="arpz">${ARN_T.map((t,i)=>`<div class="arpr" style="--c:${t.c}"><b>${arnImg(['corona','podio'][i])}${t.n}</b><span>${t.rw.map(qRw).map(x=>({...x,ico:arnImg({dia:'diamanti',gold:'monete',hg:'clo',whg:'cl',card:'carta',copy:'copie',item:'oggetto'}[x.k])})).filter((r,j,L)=>L.findIndex(q=>q.t===r.t)===j).map(r=>{const n=t.rw.map(qRw).filter(q=>q.t===r.t).length;return`<i>${r.ico}${n>1?n+'× ':''}${esc(r.t)}</i>`}).join('')}${i<2?`<i class="ex">${CARD['arn:pod-'+m]?'Cornice e carta esclusive':'Cornice esclusiva'}</i><i class="ex">Titolo «${esc(i?ARN_TITP[m]:ARN_TIT[m])}»</i>`:''}</span></div>`).join('')}</div>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;$('modalBox').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>arnPrizes(b.dataset.k))}
function arnRules(){$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Regole dell'Arena</h2><div class="arrg">
 <h3>${arnIc('raid')}Boss settimanale</h3><p>Fino a 8 personaggi insieme, ${ARN_MV} mosse, ${ARN_LIM.raid} partite al giorno. La vita del boss è la stessa per tutti e i danni restano. A 75, 50 e 25% di vita si infuria; ogni 5 mosse in battaglia attacca più forte. Se cade, si rialza più forte e i premi di classifica di tutti salgono.</p>
 <h3>${arnIc('vs')}VS</h3><p>4 contro 4 sullo stesso tabellone, un turno a testa contro la squadra di un altro giocatore. Ogni sfida costa ${ARN_EN.vs} ⚡, senza limiti. Vincere contro chi è più forte vale di più; anche una sconfitta dà qualche punto, secondo i danni fatti. Dal round ${VS_HOT+1} i danni crescono; dopo ${VS_MAX} round vince chi ha più vita. La tua squadra difende da sola: ogni attacco respinto vale 8 punti.</p>
 <h3>${arnIc('ff')}Fast & Furious</h3><p>4 personaggi contro un boss, corse senza limiti da ${ARN_EN.ff} ⚡ l'una, una sola difficoltà a settimana. Conta solo il tempo migliore: il cronometro corre mentre decidi, più 1,5 secondi per mossa e 1 per abilità. Il tabellone è uguale per tutti e la forza della squadra ha un tetto.</p>
 <p class="note">Gli attacchi al boss tornano a mezzanotte. La settimana finisce lunedì all'una di notte (alle due con l'ora legale).</p></div>`;$('modal').classList.add('on','big');$('cls').onclick=closeModal}
/* ================= CLASSIFICHE CON IMMAGINI, PULSANTE DELLA HOME, GUIDA ================= */
/* avviso sul pulsante: premi da ritirare o attacchi al boss non ancora fatti oggi */
function arnBadge(){const b=$('orbArena');if(!b)return;b.classList.toggle('lk',!arnOk());if(!arnOk()){b.classList.remove('dot');return}const A=arnS();b.classList.toggle('dot',!!A.prev.length||(arnOn()&&A.day.raid===0))}
{const orbs=document.querySelector('.orbs');if(orbs&&!$('orbArena')){const b=document.createElement('button');b.type='button';b.className='orb o-arena';b.id='orbArena';b.setAttribute('aria-label','Arena: sfide online');
 b.innerHTML=(ARTF.has('orb_arena.png')?'<img class="orbic" src="img/orb_arena.png" alt="">':`<svg class="orbic" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2a1405" stroke-width="2.4" stroke-linejoin="round"><path d="M14 26C6 38 10 50 24 56M50 26c8 12 4 24-10 30" fill="none" stroke="#2f8a3a" stroke-width="5"/><path d="M12 30l-6-1 5 7zM10 40l-6 2 7 4zM15 49l-4 5 8 0zM52 30l6-1-5 7zM54 40l6 2-7 4zM49 49l4 5-8 0z" fill="#5fd06a" stroke-width="1.4"/><path d="M19 12h26v11c0 9-5 15-13 15S19 32 19 23z" fill="#ffd23a"/><path d="M19 15h-7c0 8 3 12 9 13M45 15h7c0 8-3 12-9 13" fill="none" stroke="#e8a51a" stroke-width="4"/><path d="M28 38h8v6h-8z" fill="#e8a51a"/><path d="M22 44h20v7H22z" fill="#b8741a"/><path d="M32 16l5 6-5 8-5-8z" fill="#4ac8ff" stroke-width="1.8"/></g><path d="M23 15v8c0 4 1 7 3 9" stroke="#fff6c8" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`)+'<span>Arena</span>';b.onclick=()=>arnOpen();orbs.appendChild(b)}}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{arnBadge()}catch(e){}return r}}
/* al collegamento: punteggi in sospeso, premi pronti */
{const ou=olOnUser;olOnUser=async function(){const r=await ou.apply(this,arguments);try{if(arnOn()){rdRecover();arnFlush();arnBadge();if(arPg==='home')arnHome()}}catch(e){}return r}}
/* eliminazione dell'account: anche la squadra di difesa */
{const od=olDelete;olDelete=async function(){if(OLU)await OL.del(vsPath()).catch(()=>{});return od.apply(this,arguments)}}
{const G=GUIDE.find(g=>g.k==='pre')||GUIDE[0],i=GUIDE.indexOf(G);GUIDE.splice(i,0,{k:'arn',n:'Arena online',ic:'🏛️',rows:[
 ['👹','Boss settimanale',`Fino a 8 personaggi, ${ARN_MV} mosse, ${ARN_LIM.raid} partite al giorno. La vita è in comune con tutti i giocatori: i danni restano. Forzieri di gruppo a ogni quarto di vita. Se cade, i premi di classifica valgono ×2,5.`],
 ['⚔️','VS',`4 contro 4 su un tabellone in comune, un turno a testa contro la squadra di un altro giocatore. Ogni sfida costa ${ARN_EN.vs} ⚡, senza limiti. Quello che lasci sul tabellone lo usa l'avversario.`],
 ['⏱️','Fast & Furious',`Un boss contro il tempo, corse senza limiti da ${ARN_EN.ff} ⚡ l'una, una difficoltà a settimana. Il cronometro corre solo mentre decidi: +1,5 s a mossa, +1 s ad abilità. Stesso tabellone per tutti.`],
 ['🏆','Classifiche e premi','Tre classifiche che ripartono ogni lunedì. I premi dipendono dalla posizione: oro, diamanti, copie, carte; sul podio anche cornici, titoli e carte esclusive.'],
 ['🔐','Account','Per giocare nell\'Arena serve l\'accesso con Google e un nome pubblico. Gli altri vedono solo nome, immagine e squadra.']]})}
NEWS.unshift('Arena online: boss settimanale, sfide VS e Fast & Furious, con classifiche e premi');
/* ================= MISSIONI DEL GIORNO: contano le battaglie di TUTTE le modalità (30/12/2026) =================
   Inferi, Nave (rotte e taglie) e Arena chiudono la partita con un «finish» proprio e saltavano finishShow, dove missioni.js registra
   i risultati. Questo gancio sta fuori da tutti gli altri. Allenamento VS e ritirate non contano. */
{const fi=finish;finish=function(win,retired){const st=stage;
 if(st&&(st.hell||st.nv||st.nvt||st.arena)&&qTok&&!retired&&!(st.arena==='vs'&&VS&&VS.fr)){qTok=0;try{
  const vs=st.arena==='vs',F=st.waves.flat(),k=vs?.5:1,/* in VS metà delle mosse sono dell'avversario */w=win&&(st.arena!=='raid'||!!(RD&&RD.kill)),hp=team&&team.max?team.hp/team.max:0;
  const n1=Math.round((BS.skill||0)*k),n2=Math.round((BS.weak||0)*k);if(n1)qEv('skill',n1);if(n2)qEv('weak',n2);qEv('bonus');
  if(w){qEv('win');if(st.boss||F.some(q=>EN[q.k]&&EN[q.k].boss))qEv('boss');if(st.par&&moves<=st.par)qEv('par');if(hp>.5)qEv('hp50');if(!vs&&(BS.chain||0)>=6)qEv('chain6');qEv('kill',vs?4:Math.max(1,F.length))}}catch(e){console.warn('missioni',e)}}
 return fi.apply(this,arguments)}}
