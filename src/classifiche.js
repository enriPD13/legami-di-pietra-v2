/* ================= CLASSIFICHE DELL'ARENA, BANNER DEI GIOCATORI, AURE, BOTTEGA › ONLINE (30/12/2026) =================
   Pagina a tutto schermo: podio animato per i primi tre, poi un banner personale per ogni giocatore (icona, livello, motto, sfondo, aura),
   separatori con le fasce dei premi e, sempre in basso, la mia posizione con quanto manca per superare chi sta sopra.
   L'aspetto viaggia nella voce della classifica: campo b = «livello~sfondo~cornice~aura~motto» (bnStr); chi non lo manda ancora
   viene completato leggendo la sua scheda. Le aure sono animate in CSS (solo transform e opacità); se esistono le immagini
   fr_<aura>.webp e fr_podio1-3.webp (tools/grafica/importa_cornici.py) la cornice disegnata si appoggia sopra.
   Aure in S.sch.au (in uso) e S.sch.oa (comprate). Le cornici del podio non si comprano: compaiono da sole finché si è tra i primi tre. */
const AURE=[['luce','Luce sacra',400,'#fff3b0','#ffd23a'],['natura','Edera viva',400,'#8dff7a','#1f9d4a'],['onde','Alta marea',400,'#8ff0ff','#1a7fe0'],
 ['gelo','Gelo eterno',500,'#ffffff','#6fd0ff'],['magia','Arcano',500,'#ff9af5','#7a3aff'],['fiamme','Fiamme',600,'#ffe14a','#ff3a0a'],['fulmini','Tempesta',600,'#ffffff','#3a7bff'],
 ['ombra','Ombra viva',800,'#ff4a6a','#2a0a3a'],['stelle','Polvere di stelle',1200,'#ffe68a','#3f74ff']].map(([k,n,p,a,b])=>({k,n,p,a,b}));
const auOf=k=>AURE.find(a=>a.k===k),auHas=k=>!!(schS().oa&&schS().oa[k]);
const auP=k=>auOf(k)?`<span class="aup" aria-hidden="true">${'<i></i>'.repeat(9)}</span>`:'',auR=k=>auOf(k)?'<span class="bnr" aria-hidden="true"></span>':'';
const auC=k=>auOf(k)?' au au-'+k:'';
/* icona del giocatore: anello, aura, cornice disegnata, livello. pos = 1-3 → cornice del podio */
frFace=function(e,fr,lv,au,pos){const f=SPX_FR.find(q=>q[0]===fr),a=auOf(au),im=[pos?'fr_podio'+pos+'.webp':'',a?'fr_'+a.k+'.webp':'',fr==='y27'?'fr_y27.webp':''].find(x=>x&&ARTF.has(x));
 return`<span class="frav${a?auC(au):fr==='arc'?' arc':''}${pos?' pos'+pos:''}${im?' cor':''}" style="--fc:${pos?['','#ffd21a','#d6e2f2','#e8955a'][pos]:f&&f[3]||'#e8b85a'}">${a||pos?'<s></s>':''}<i style="background-image:url('${pfImg(e)||pfImg('aurea')}')"></i>${im?`<img class="avf" src="img/${im}" alt="">`:''}${lv?`<em>${lv}</em>`:''}</span>`};
/* strisce disegnate delle aure (SVG ripetuti in orizzontale), messe una volta sola nelle variabili CSS */
{const U=(w,h,b)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${b}</svg>`)}")`,R=document.documentElement.style;
 const fl=c=>U(120,46,`<path fill='${c}' d='M0 46V31C5 29 7 22 5 14c7 4 10 10 10 16 4-6 4-15 0-26 11 7 17 17 17 27 3-3 4-7 3-12 6 4 9 9 9 14 4-7 5-15 2-24 10 6 16 15 16 25 3-4 4-9 2-17 8 5 12 11 12 18 5-8 6-18 1-31 12 8 19 20 18 32 4-4 5-10 3-16 7 4 11 8 12 14 2 3 5 5 10 7V46z'/>`);
 const wv=(c,f)=>U(96,34,`<path fill='${c}' d='M0 12C12 12 14 2 28 2c12 0 14 12 26 14 10 1 14-4 20-4 9 0 12 0 22 0V34H0z'/><path fill='none' stroke='${f}' stroke-width='2.4' stroke-linecap='round' d='M0 12C12 12 14 2 28 2c12 0 14 12 26 14 10 1 14-4 20-4 9 0 12 0 22 0'/>`);
 const sm=c=>U(130,46,`<g fill='${c}'><circle cx='12' cy='34' r='16'/><circle cx='36' cy='26' r='19'/><circle cx='62' cy='34' r='15'/><circle cx='84' cy='24' r='20'/><circle cx='112' cy='32' r='17'/><circle cx='130' cy='36' r='13'/><circle cx='0' cy='36' r='13'/><rect y='34' width='130' height='12'/></g>`);
 const lf=(x,y,r,s=1)=>`<path transform='translate(${x} ${y}) rotate(${r}) scale(${s})' d='M0 0C4-9 13-11 19-8 18 0 11 6 0 0z' fill='#4fd05a' stroke='#14602c' stroke-width='1.2'/>`;
 R.setProperty('--sf1',fl('#e0200a'));R.setProperty('--sf2',fl('#ff7a12'));R.setProperty('--sf3',fl('#ffe36a'));R.setProperty('--sw1',wv('#0d4fa8','#5cc8ff'));R.setProperty('--sw2',wv('#1f86dd','#d6f6ff'));R.setProperty('--sm1',sm('#1c0a2c'));R.setProperty('--sm2',sm('#3d1258'));
 R.setProperty('--sv',U(140,26,`<path d='M0 8C24-2 44 18 70 8s46-10 70 0' fill='none' stroke='#2a7a34' stroke-width='3.4'/>`+lf(14,5,20)+lf(34,8,-60,.8)+lf(52,11,35,.9)+lf(76,7,-35)+lf(98,3,50,.85)+lf(120,4,10)));
 R.setProperty('--si',U(110,30,`<g fill='#dff6ff' stroke='#7fd4ff' stroke-width='1'><path d='M0-2h14L8 22z'/><path d='M13-2h12l-5 13z'/><path d='M24-2h15l-7 30z'/><path d='M39-2h12l-6 15z'/><path d='M50-2h14l-6 21z'/><path d='M63-2h12l-5 11z'/><path d='M74-2h16l-8 27z'/><path d='M89-2h11l-5 14z'/><path d='M99-2h12l-6 19z'/></g>`));
 R.setProperty('--sc',U(160,160,`<g fill='none' stroke='#ffb8fa' stroke-width='2.4'><circle cx='80' cy='80' r='74'/><circle cx='80' cy='80' r='62'/><path d='M80.0 18.0L106.9 135.9L31.5 41.3L140.4 93.8L19.6 93.8L128.5 41.3L53.1 135.9z'/><circle cx='80' cy='80' r='20'/></g><g fill='#ffb8fa'><circle cx='80' cy='6' r='5'/><circle cx='80' cy='154' r='5'/><circle cx='6' cy='80' r='5'/><circle cx='154' cy='80' r='5'/></g>`))}
/* ---- dati del banner ---- */
const myBan=()=>({lv:plS().lv,bg:schS().bg,fr:S.spx&&S.spx.cf||'',au:schS().au||'',mo:pfS().motto||''});
const bnStr=c=>[c.lv,c.bg,c.fr,c.au||'',c.mo].join('~').slice(0,120);
function bnParse(s){const[lv,bg,fr,au,...mo]=String(s).split('~');return{lv:frN(lv,1,200),bg:schBg(bg).k,fr:SPX_FR.some(f=>f[0]===fr)?fr:'',au:auOf(au)?au:'',mo:mo.join('~').slice(0,40)}}
const bnOf=x=>x.uid===(OLU&&OLU.uid)?myBan():x.b?bnParse(x.b):x.c||null;
/* aure anche nella scheda pubblica e nei giocatori simulati */
{const f=schMake;schMake=function(){return{...f(),au:schS().au||''}}}
{const f=schClean;schClean=function(u,d){const r=f(u,d);let j={};try{j=JSON.parse(d.data||'{}')||{}}catch(e){}r.au=auOf(j.au)?j.au:'';return r}}
{const f=botCard;botCard=function(b){const r=f(b),q=botRng(b.sd+3131),L=AURE.filter(a=>a.p<=200+r.lv*12);q();r.au=r.lv>14&&L.length&&q()<.42?L[Math.floor(q()*L.length)].k:'';return r}}
const botBn={};{const f=botRows;botRows=async function(tab){const R=await f(tab),h=Math.floor(Date.now()/36e5);R.forEach(x=>{const k=x.uid+h;x.b=botBn[k]=botBn[k]||bnStr(botCard(frBot(x.uid)))});return R}}
frCardHTML=(c,at)=>`<button type="button" class="frc${auC(c.au)}" ${at} style="--bg:url('${schBg(c.bg).f}')" aria-label="Scheda di ${esc(c.nome)}">${auP(c.au)}${frTop(c)}${auR(c.au)}</button>`;
{const f=frTop;frTop=(c,big)=>f(c,big).replace(/<span class="frav[^]*?<\/span>(?=<span class="frin")/,frFace(c.e,c.fr,c.lv,c.au))}
/* ---- invio: la voce porta con sé l'aspetto. Se le regole del server sono ancora quelle vecchie si manda senza ---- */
async function bnSet(path,d){try{await OL.set(path,{...d,b:bnStr(myBan())})}catch(e){if(!/permission/.test(String(e&&e.code||e)))throw e;await OL.set(path,d)}}
let bnT=0;/* cambio d'aspetto: si aggiornano le voci di questa settimana */
function bnSync(){clearTimeout(bnT);bnT=setTimeout(()=>{const A=arnS(),L=A.sent||{};let n=0;Object.entries(L).forEach(([t,x])=>{if(+t.split('-')[1]!==hellWeek()){delete L[t];return}if(!A.pend[t]){A.pend[t]={...x,e:pfAv()};n++}});if(n)arnFlush()},4000)}
/* ---- un banner ---- */
function bnVal(v){const m=/^([\d.,:]+)\s*(Mln|Mrd|s)?\s*(.*)$/.exec(String(v||''));if(!m)return[String(v||''),'',''];const[a,b]=(m[3]||'').split(' · ');return[m[1]+(m[2]?' '+m[2]:''),a||(m[2]==='s'?'tempo':''),b||'']}
function bnHTML(x,i,me,sm){const c=bnOf(x)||{lv:'',bg:'valle',fr:'',au:'',mo:''},[big,un,sub]=bnVal(x.v),mine=x.uid===me;
 return`<button type="button" class="bn${sm?' sm':''}${mine?' me':''}${i<3?' top'+(i+1):''}${auC(c.au)}" data-u="${esc(x.uid)}" data-n="${esc(x.nome)}" style="--i:${Math.min(i,14)};--bg:url('${schBg(c.bg).f}')" aria-label="${i+1}°, ${esc(x.nome)}, ${esc(x.v)}">${auP(c.au)}
  <span class="bnp">${i<3&&arnImg(['oro','argento','bronzo'][i])||''}<b>${i+1}</b></span>${frFace(x.e,c.fr,c.lv,c.au,i<3&&!sm?i+1:0)}
  <span class="bnt"><b>${esc(x.nome)}</b>${c.mo&&!sm?`<small>${esc(c.mo)}</small>`:''}${mine?'<em>tu</em>':''}</span><span class="bnv"><b>${esc(big)}</b><small>${esc(un)}</small>${sub&&!sm?`<small>${esc(sub)}</small>`:''}</span>${auR(c.au)}</button>`}
arnRow=(x,i,me)=>bnHTML(x,i,me,1);
/* ---- podio ---- */
function pdHTML(L,me){return`<div class="pdw"><span class="pdray" aria-hidden="true"></span><span class="pdcf" aria-hidden="true">${'<i></i>'.repeat(14)}</span><div class="pd">${[1,0,2].map(i=>{const x=L[i];
  if(!x)return`<div class="pdc p${i+1} vu"><span class="pdn">posto libero</span><span class="pdb"><b>${i+1}</b></span></div>`;const c=bnOf(x)||{lv:'',bg:'valle',fr:'',au:'',mo:''},[big,un]=bnVal(x.v),h=HERO[x.e];
  return`<button type="button" class="pdc p${i+1}${x.uid===me?' me':''}${auC(c.au)}" data-u="${esc(x.uid)}" data-n="${esc(x.nome)}" aria-label="${i+1}°, ${esc(x.nome)}, ${esc(x.v)}">${i?'':arnImg('corona')}${frFace(x.e,c.fr,c.lv,c.au,i+1)}<span class="pdn">${esc(x.nome)}</span>${c.mo?`<small class="pdm">${esc(c.mo)}</small>`:''}
   <span class="pdb" style="--bg:url('${schBg(c.bg).f}')">${auP(c.au)}${h?`<i style="background-image:url('${heroChibi(h)}')"></i>`:''}<b>${i+1}</b><em>${esc(big)}<small>${esc(un)}</small></em>${auR(c.au)}</span></button>`}).join('')}</div></div>`}
/* ---- pagina ---- */
const LB={k:'raid',d:0,back:null};
const lbGrp=k=>hbIs(k)?HB_K:['raid','vs','ff'];
const lbDiff=(k,d)=>k==='raid'?arnBig(d+1)+' danni':k==='ff'?arnTime(Math.max(10,d)):fmt(d+1)+(d?' punti':' punto');
const lbMine=(k,d)=>{if(hbIs(k))return hbMine(k,d);const W=arnS().wk;return k==='raid'?W.raid.dmg:k==='vs'?W.vs.pts:W.ff.d===d&&W.ff.best?ffScore(W.ff.best):0};
async function lbPage(k,d,keep){const B=OL_BOARDS[k];if(!keep){LB.back=$('pkov').classList.contains('on')&&$('pkov').querySelector('.arw')?arPg:null;LB.n=50}
 if(k==='ff'&&d==null)d=Math.max(0,arnS().wk.ff.d>=0?arnS().wk.ff.d:1);const hb=hbIs(k);if(hb&&d==null)d=LB.d;LB.k=k;LB.d=d=d||0;const tab=B.id(d),tk=LB.t=(LB.t||0)+1,M=ARN_M[k];
 const back=()=>{const b=LB.back;if(hb)infPage();else if(b==='vs')vsPage(1);else if(b==='raid')rdPage();else if(b==='ff')ffPage();else if(b==='amici')frPage();else if(b&&arnOk())arnHome();else arnClose()};
 closeModal();arnShell('lb','Classifiche',`<div class="lbt" role="tablist">${lbGrp(k).map(q=>`<button type="button" role="tab" data-k="${q}" aria-selected="${q===k}" style="--c:${ARN_M[q].c}">${arnIc(q)}<b>${ARN_M[q].n.replace(' settimanale','')}</b></button>`).join('')}</div>
  ${B.ds?`<div class="lbd">${B.ds.map((n,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===d}">${n}</button>`).join('')}</div>`:''}${hb?hbChest(k,d):''}<div id="lbL">${'<div class="bnsk"></div>'.repeat(6)}</div>`,'<div class="lbme" id="lbMe"></div>');
 const pk=$('pkov'),w=pk.querySelector('.arw');w.style.setProperty('--ac',M.c);w.style.setProperty('--ac2',M.c2);w.style.setProperty('--lb',`url('${arnBgUrl(k)}')`);if(hb){hbSkin(w,k);$('hbPz').onclick=()=>arnPrizes(k)}$('arBk').onclick=back;$('arBk').textContent=hb||LB.back?'‹':'✕';
 pk.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>lbPage(b.dataset.k,null,1));pk.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>lbPage(k,+b.dataset.d,1));
 if(!keep)pk.querySelector('.arb').scrollTop=0;
 if(!arnOn()){$('lbL').innerHTML='<div class="lbno"><p>Accedi con Google e scegli un nome per vedere le classifiche e comparirci.</p><button type="button" class="btn" id="lbIn">Accedi</button></div>';$('lbIn').onclick=arnNeed;return}
 const live=()=>LB.t===tk&&arnIs('lb'),me=OLU.uid;let L,G;
 try{const c=olLb[tab];if(LB.n>50){L=await OL.top(tab,LB.n)}else L=(await olBoard(tab)).top;G=await arnAgg(tab)}catch(e){console.warn('classifica',e);if(live())$('lbL').innerHTML='<div class="lbno"><p>Classifica non raggiungibile in questo momento.</p><button type="button" class="btn" id="lbIn">Riprova</button></div>',$('lbIn').onclick=()=>lbPage(k,d,1);return}
 if(!live())return;const n=Math.max(G.n||0,L.length),idx=L.findIndex(x=>x.uid===me),mine=lbMine(k,d);
 const list=()=>{let last=null;return L.slice(3).map((x,j)=>{const i=j+3,T=arnTier(i+1,n),h=T!==last?`<button type="button" class="lbs" style="--c:${T.c}" data-pz="1"><b>${T.n}</b><span>${(hb?arnRwScale(T.rw,HB_RW[d]):T.rw).slice(0,2).map(qRw).map(r=>esc(r.t)).join(' · ')}</span></button>`:'';last=T;return h+bnHTML(x,i,me)}).join('')};
 const draw=()=>{$('lbL').innerHTML=L.length?pdHTML(L,me)+`<div class="lbl">${list()}</div>${n>L.length&&L.length>=LB.n?'<button type="button" class="btn2 wide" id="lbMo">Mostra altri giocatori</button>':''}<p class="note lbn">${fmt(n)} ${n===1?'giocatore':'giocatori'} questa settimana · tocca un banner per aprire la scheda</p>`
   :'<div class="lbno"><p>Ancora nessuno in classifica.<br>Il primo posto è libero.</p><button type="button" class="btn" id="lbIn">Gioca</button></div>';
  if($('lbIn'))$('lbIn').onclick=()=>arnMode(k);if($('lbMo'))$('lbMo').onclick=()=>{LB.n+=50;const y=pk.querySelector('.arb').scrollTop;lbPage(k,d,1).then(()=>{const a=pk.querySelector('.arb');if(a)a.scrollTop=y})};
  pk.querySelectorAll('[data-pz]').forEach(b=>b.onclick=()=>arnPrizes(k))};draw();
 /* la mia posizione, sempre in vista */
 const foot=async()=>{const e=$('lbMe');if(!mine&&idx<0){e.innerHTML=`<span class="lbmt"><b>Non sei ancora in classifica</b><small>Gioca una partita per entrare</small></span><button type="button" class="btn" id="lbGo">Gioca</button>`;$('lbGo').onclick=()=>arnMode(k);return}
  let r=idx>=0?idx+1:await OL.rank(tab,mine).catch(()=>0);if(!live()||!r)return;const A=arnS(),R=A.rk=A.rk||{},was=R[tab],T=arnTier(r,n),up=r>1&&L[r-2]&&L[r-2].uid!==me?L[r-2]:null,sc=idx>=0?L[idx].score:mine;Object.keys(R).forEach(t=>{if(+t.split('-')[1]!==hellWeek())delete R[t]});R[tab]=r;save0();
  const ch=was&&was!==r?`<i class="${r<was?'su':'giu'}">${r<was?'▲ +'+(was-r):'▼ '+(r-was)}</i>`:'';
  e.innerHTML=`<button type="button" class="lbmr" id="lbTo" style="--c:${T.c}"><b>${r}°</b>${ch}</button><span class="lbmt"><b>${r===1?'Sei in testa a tutti':r<=3?'Sei sul podio':T.n}</b><small>${up&&hb?`${hbGap(k,up.score,sc)} per superare ${esc(up.nome)}`:up?`Ti ${k==='ff'?'manca un tempo più basso di '+lbDiff(k,up.score-sc):'mancano '+lbDiff(k,up.score-sc)} per superare ${esc(up.nome)}`:r===1?(L[1]?hb?`${esc(L[1].nome)} ti insegue: ${esc(L[1].v.split(' · ')[0])}`:`${esc(L[1].nome)} ti insegue: vantaggio di ${lbDiff(k,sc-L[1].score-1)}`:'Difendi il primo posto fino a lunedì'):`su ${fmt(n)} giocatori`}</small></span><button type="button" class="btn2" id="lbPe">Personalizza</button>`;
  $('lbTo').onclick=()=>{const m=pk.querySelector('#lbL .me');if(m)m.scrollIntoView({block:'center',behavior:'smooth'})};$('lbPe').onclick=onlOpen;
  if(r<=3&&!LB.fx){LB.fx=1;const m=pk.querySelector('.pdc.me');if(m&&typeof burstFx==='function')setTimeout(()=>live()&&burstFx(pk,m.getBoundingClientRect(),T.c,34,.5),700)}};
 foot();
 /* chi non manda ancora l'aspetto: si legge dalla scheda */
 const miss=L.filter(x=>!x.b&&!x.c&&x.uid!==me).slice(0,50);if(miss.length){await Promise.all(miss.map(async x=>{try{x.c=await frCard(x.uid)}catch(e){}}));if(live()&&miss.some(x=>x.c)){const a=pk.querySelector('.arb'),y=a.scrollTop;w.classList.add('fermo');draw();a.scrollTop=y}}}
/* le classifiche dell'Arena si aprono nella pagina nuova; le tabelle nascoste restano nella vecchia finestra (solo test) */
{const f=olBoards;olBoards=function(k,d){k=k||'raid';if(!OL_BOARDS[k].arn)return f.apply(this,arguments);return lbPage(k,k==='ff'?d:0)}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('.bn[data-u],.pdc[data-u]');if(t&&arnOn()&&!t.closest('.onpv'))frView(t.dataset.u,t.dataset.n)});
/* fine partita: posizione raggiunta e quanti posti guadagnati */
{const f=arnFinish;arnFinish=function(){const m=stage.arena,fr=m==='vs'&&VS&&VS.fr,A=arnS(),d=A.wk.ff.d,tab=m==='ff'?arnTab.ff(hellWeek(),Math.max(0,d)):arnTab[m](hellWeek()),r=f.apply(this,arguments),sc=lbMine(m,d);
 if(!fr&&arnOn()&&sc)Promise.resolve(arnFlush()).then(async()=>{if(A.pend[tab])return;const p=await OL.rank(tab,sc).catch(()=>0),e=$('arSv');if(!p||!e)return;const R=A.rk=A.rk||{},was=R[tab];R[tab]=p;save();
  e.insertAdjacentHTML('beforebegin',`<p class="arpo${was&&p<was?' su':''}"><b>${p}°</b> in classifica${was&&p<was?`<i>▲ +${was-p} ${was-p===1?'posto':'posti'}</i>`:''}</p>`)});return r}}
/* ================= BOTTEGA › ONLINE ================= */
let onPv=null;/* aspetto in prova: {au,bg} */
function onlOpen(){closeModal();$('pkov').classList.remove('on');$('pkov').innerHTML='';arPg=null;shopTab='onl';show('shop');renderShop();appEl().scrollTop=0}
function onlHTML(){schCheck();const X=schS(),P={au:X.au||'',bg:X.bg,...(onPv||{})},c={...myBan(),...P},x={uid:'pv',nome:pfName(),e:pfAv(),v:arnS().wk.vs.pts?arnS().wk.vs.pts+' punti · '+arnS().wk.vs.w+' vinte':'128 punti · 4 vinte',b:bnStr(c)};
 const b=(id,own,on,pv,lab,no)=>own?`<button type="button" class="btn2" data-on="${id}">${on?'Togli':'Usa'}</button>`:`<button type="button" class="${pv?'btn':'btn2'}" data-on="${id}"${pv&&no?' disabled':''}>${pv?'Compra':'Prova'}</button>`;
 return`<div class="onpv shn"><small>${onPv?'Anteprima: così ti vedranno gli altri':'Così ti vedono gli altri giocatori'}</small>${bnHTML(x,3,'')}</div>
 <div class="onh"><h3>Aure</h3><p>Animano icona, banner e scheda in tutto l'online. Toccane una per provarla.</p></div>
 <div class="ong shn">${AURE.map(a=>{const own=auHas(a.k),on=X.au===a.k,pv=P.au===a.k;return`<div class="ont${on?' on':''}${pv?' pv':''}" data-try="au:${a.k}">${frFace(pfAv(),'',plS().lv,a.k)}<b>${a.n}</b><small>${own?(on?'In uso':'Tua'):fmt(a.p)+' 💎'}</small>${b('au:'+a.k,own,on,pv,'',dia()<a.p)}</div>`}).join('')}</div>
 <div class="onh"><h3>Sfondi</h3><p>Per il banner delle classifiche e la scheda che vedono gli amici.</p></div>
 <div class="schg shn">${SCH_BG.map(g=>{const own=schHas(g),on=X.bg===g.k,pv=P.bg===g.k;return`<div class="schb${on?' on':''}${own?'':' no'}${pv?' pv':''}" data-try="bg:${g.k}"><img src="${g.f}" alt="" loading="lazy"><span><b>${esc(g.n)}</b>${own?(on?'<small class="ok">In uso</small>':b('bg:'+g.k,1,0,pv)):g.g?`<small>${fmt(g.g)} oro</small>${b('bg:'+g.k,0,0,pv,'',S.gold<g.g)}`:`<small>${arnImg('lucchetto')}${esc(g.r[1])}</small>`}</span></div>`}).join('')}</div>
 <div class="onh"><h3>Cornici del podio</h3><p>Non si comprano: compaiono da sole sulla tua icona finché sei tra i primi tre di una classifica dell'Arena.</p></div>
 <div class="ong shn">${[1,2,3].map(i=>`<div class="ont">${frFace(pfAv(),'',plS().lv,'',i)}<b>${['Primo','Secondo','Terzo'][i-1]} posto</b></div>`).join('')}</div>`}
function onlBind(){const X=schS(),R=$('shop'),again=()=>{const y=appEl().scrollTop;renderShop();appEl().scrollTop=y},done=()=>{save();schUp();bnSync();again()};
 R.querySelectorAll('[data-try]').forEach(t=>t.onclick=e=>{if(e.target.closest('[data-on]'))return;const[k,v]=t.dataset.try.split(':');onPv={...(onPv||{}),[k]:v};again()});
 R.querySelectorAll('[data-on]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.on.split(':'),P={au:X.au||'',bg:X.bg,...(onPv||{})};
  if(k==='au'){if(!auHas(v)){const a=auOf(v);if(P.au!==v){onPv={...(onPv||{}),au:v};again();return}if(!spendDia(a.p)){toast('Diamanti insufficienti');return}X.oa=X.oa||{};X.oa[v]=1;X.au=v;if(onPv)delete onPv.au;toast('Aura acquistata: '+a.n);setGold();done();const p=R.querySelector('.onpv');if(p&&typeof burstFx==='function')burstFx(document.body,p.getBoundingClientRect(),a.a,30,.5);return}
   X.au=X.au===v?'':v;if(onPv)delete onPv.au;done();return}
  const g=schBg(v);if(!schHas(g)){if(P.bg!==v){onPv={...(onPv||{}),bg:v};again();return}if(!g.g||S.gold<g.g)return;S.gold-=g.g;X.own[v]=1;setGold();toast('Sfondo acquistato: '+g.n)}X.bg=v;if(onPv)delete onPv.bg;done()})}
UIC.onl='<svg class="uic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="5.2" fill="currentColor" fill-opacity=".28"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>';
{const tb=document.querySelector('.shtabs');if(tb&&!tb.querySelector('[data-t=onl]')){const b=document.createElement('button');b.type='button';b.dataset.t='onl';b.setAttribute('aria-pressed','false');b.innerHTML='<i>'+UIC.onl+'</i>Online';tb.insertBefore(b,tb.querySelector('[data-t=dia]'));
 b.onclick=()=>{shopTab='onl';onPv=null;appEl().scrollTop=0;tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderShop()}}}
{const rs=renderShop;renderShop=function(){if(shopTab==='onl'){$('shop').innerHTML=onlHTML();onlBind();return}onPv=null;return rs.apply(this,arguments)}}
schPick=onlOpen;/* «Personalizza» da Amici e dalla scheda porta qui */
NEWS.unshift('Classifiche nuove: podio, banner personali e aure in Bottega › Online');
