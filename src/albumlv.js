/* ================= LIVELLO COLLEZIONE: IL GRANDE ALBUM (Enrico, 01/01/2027) =================
   Ogni 5 livelli un premio; 8 premi = una pagina dell'album. Il gufo Lumen accoglie e commenta.
   L'ottavo premio della pagina è il Gran premio: equipaggiamento + diamanti (100, +10 a pagina fino a 250) + 1 busta Jolly, e spesso un titolo per il profilo.
   I titoli delle pagine già finite si ricevono alla prima apertura; i premi in più valgono da qui in avanti.
   Stato: S.cl = {xp: livello, got: premi riscattati}. */
const CL_PG=8,CL_TIT={1:'Apprendista dell\'Album',2:'Cercacarte',3:'Custode delle Figurine',4:'Archivista',5:'Mano da Antiquario',6:'Voce di Catalogo',7:'Occhio di Gufo',8:'Topo di Biblioteca',9:'Memoria di Ferro',10:'Custode dell\'Archivio',12:'Enciclopedia Vivente',15:'Guardia delle Epoche',20:'Maestria del Catalogo',25:'Custode dei Tesori',30:'Custode dei Ricordi',40:'Leggenda dell\'Album',50:'Memoria del Mondo',75:'Biblioteca di Alessandria',100:'Collezione Eterna'};
const clGrand=m=>m%CL_PG===0,clPage=m=>Math.ceil(m/CL_PG),clPgDia=p=>Math.min(250,90+10*p);
/* il Gran premio arricchisce l'ottavo premio; .parts = le singole voci da consegnare */
{const r0=clReward;clReward=function(m){const r=r0(m);if(!clGrand(m))return r;const d=clPgDia(clPage(m));
 return{...r,grand:1,t0:r.t,dia:d,t:`Gran premio: oggetto ${GQ[r.v].n.toLowerCase()}, ${d} diamanti e busta Jolly`,parts:[{...r},{k:'dia',v:d,t:d+' Diamanti',ic:'dia'},{k:'bus',v:1,p:'jolly',t:'1 busta Jolly',ic:'bus'}]}}}
const CL_SAY={ready:['C\'è un premio pronto. Io l\'ho già guardato due volte. Solo guardato.','Le tue carte hanno fruttato qualcosa. Ritiralo, prima che lo cataloghi io.','Un premio aspetta. Ho lucidato la casella apposta.'],
 near:['Ci siamo quasi: una carta nuova e si apre la casella.','Manca pochissimo. Non mi agito, sono un gufo. Ma manca pochissimo.'],
 grand:['Il prossimo è il Gran premio della pagina. Ho messo gli occhiali buoni.','L\'ultima casella della pagina è la più grande. Un motivo c\'è.'],
 page:['Pagina completa! La volto io. Con delicatezza, è carta antica.','Una pagina intera! Ai miei tempi se ne riempiva una ogni secolo.'],
 idle:['Ogni carta nuova è una riga in più nel grande album. E io adoro le righe.','Un album vuoto è solo un libro timido. Riempiamolo.','Fondere, scoprire, catalogare. La terza parte è la più bella.','Ho letto questo album dall\'inizio. Finisce bene, se lo finisci tu.','Chi colleziona pietre fa danni. Chi colleziona carte fa amicizia con me.','Cerchi carte nuove? Le buste profumano di inchiostro fresco.']};
/* illustrazione della pagina: un luogo della storia già raggiunto, così niente anticipazioni */
function clArt(p){const c=(p-1)%Math.max(1,Math.min(104,maxCh()))+1,f='bg_c'+String(c).padStart(2,'0')+'.jpg';return'img/'+(ARTF.has(f)?f:['bg_menu','bg_battle','bg_heroes'][(c-1)%3]+'.jpg')}
function clTitles(){const A=arnS(),out=[],n=Math.floor(clS().got/CL_PG);Object.entries(CL_TIT).forEach(([p,t])=>{if(+p<=n&&!A.tit.includes(t)){A.tit.push(t);out.push(t)}});if(out.length)save();return out}
let clPg=0,clNew=[];
function clSay(){const r=clReady(),lv=clLevel(),next=clS().got+1,miss=next*CL_STEP-lv,k=clNew.some(clGrand)?'page':r?'ready':clGrand(next)?'grand':miss<=2?'near':'idle',L=CL_SAY[k];return L[(dToday()+lv)%L.length]}
function clSlot(m){const c=clS(),rw=clReward(m),nx=c.got+1,st=m<=c.got?'done':m*CL_STEP<=clLevel()?'ready':m===nx?'next':'lock',mis=m*CL_STEP-clLevel(),lab=rw.grand?rw.t0:rw.t;
 return`<button type="button" class="lcs ${st}${rw.grand?' gr':''}${clNew.includes(m)?' new':''}" data-m="${m}" style="--r:${[-1.6,1.1,-.7,1.7,-1.2,.8,-1.5,.5][(m-1)%8]}deg"${st==='ready'?'':' aria-disabled="true"'} aria-label="${esc(rw.t)}, livello ${m*CL_STEP}${st==='done'?', riscattato':st==='ready'?', da riscattare':''}">
  ${rw.grand?'<em class="lcrb">Gran premio</em>':''}<span class="lcim" style="background-image:url(img/rw_${rw.ic}.jpg)"></span>
  <span class="lctx"><b>${esc(lab)}</b>${rw.grand?`<span class="lcex"><i style="background-image:url(img/rw_dia.jpg)"></i>${rw.dia}<i style="background-image:url('${BUS_JOLLY_ART}')"></i>Jolly</span>`:''}<small>${st==='done'?'Riscattato':st==='ready'?'Riscatta':st==='next'?(mis===1?'Manca 1':'Mancano '+mis):'Liv. '+m*CL_STEP}</small></span>${st==='done'?'<i class="lcwx">✔︎</i>':''}</button>`}
function clBook(){const p=clPg,got=clS().got,a=(p-1)*CL_PG+1,n=Math.max(0,Math.min(CL_PG,got-a+1)),last=clPage(Math.max(got,Math.floor(clLevel()/CL_STEP))+1)+1,t=CL_TIT[p];
 return`<div class="lcnav"><button type="button" id="lcL" aria-label="Pagina precedente"${p<=1?' disabled':''}>‹</button><div><b>Pagina ${p}</b><small>${n===CL_PG?'completa':n+' di '+CL_PG}</small></div><button type="button" id="lcR" aria-label="Pagina successiva"${p>=last?' disabled':''}>›</button></div>
 <div class="lcpg"><div class="lcart" style="background-image:url(${clArt(p)})">${t?`<span>${n===CL_PG?'Titolo ottenuto':'Completa la pagina per il titolo'}<b>${esc(t)}</b></span>`:''}</div><div class="lcgr">${Array.from({length:CL_PG},(_,i)=>clSlot(a+i)).join('')}</div></div>`}
openCL=function(anim=0){return new Promise(res=>{const ov=$('pkov');clTitles();clNew=[];clPg=clPage(clS().got+1);let busy=false;
 const close=()=>{ov.classList.remove('on');ov.innerHTML='';if($('v-team').classList.contains('on'))renderTeam();res()};
 const turn=d=>{const b=$('lcBk'),x=d<0?$('lcL'):$('lcR');if(!b||!x||x.disabled)return;clPg+=d;clNew=[];b.innerHTML=clBook();b.querySelector('.lcpg').classList.add(d>0?'tr':'tl');bind()};
 const claim=async m=>{if(busy)return;busy=true;const L=await clClaimUpTo(m,ov);clNew=L;clPg=clPage(L[L.length-1]||1);busy=false;draw()};
 const bind=()=>{$('lcL').onclick=()=>turn(-1);$('lcR').onclick=()=>turn(1);ov.querySelectorAll('.lcs').forEach(b=>b.onclick=()=>{const m=+b.dataset.m;if(b.classList.contains('ready'))return claim(m);if(b.classList.contains('done'))return;toast(clReward(m).t+' · livello '+m*CL_STEP)})};
 const draw=n0=>{const lv=clLevel(),r=clReady(),nx=clS().got+1,to=nx*CL_STEP,mis=to-lv,pc=r?100:Math.max(0,100-mis/CL_STEP*100);
  ov.innerHTML=`<div class="arw uibg lcw" style="--ac:#c08aff;--ac2:#eadcff;--pbg:url(img/bg_shop.jpg)"><div class="arh"><button type="button" class="arbk" id="clx" aria-label="Chiudi">‹</button><h2>Livello Collezione</h2><div class="arr"></div></div>
  <div class="arb">${arnLine(['lumen',clSay()]).replace('<b>Gufo</b>','<b>Lumen</b>')}
   <div class="lclv"><div class="clhex"><span id="cllv">${lv-(n0||0)}</span></div><div><b>${r?(r===1?'1 premio da riscattare':r+' premi da riscattare'):mis===1?'Manca 1 livello al premio':`Mancano ${mis} livelli al premio`}</b><span class="lcbar"><i style="width:${pc}%"></i></span></div></div>
   <div class="lcbk" id="lcBk">${clBook()}</div></div>
  <div class="arf"><button type="button" class="btn argo" id="${r?'clall':'clgo2'}">${r?(r===1?'Riscatta il premio':`Riscatta tutto<small>${r} premi</small>`):'Cerca carte nuove<small>apri le buste</small>'}</button></div></div>`;
  ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
  ov.querySelector('.arr').appendChild(infoB('Livello Collezione',['Ogni <b>carta nuova</b> vale 1 livello. Anche <b>fondere</b> carte e oggetti fa salire: più alta è la rarità che ottieni, più livelli guadagni.',`Ogni ${CL_STEP} livelli riempi una casella dell'album e ricevi un premio. L'ottava casella è il <b>Gran premio</b>: un oggetto, diamanti e una busta Jolly.`,'Completando alcune pagine ottieni un <b>titolo</b> da mostrare nel profilo.']));
  $('clx').onclick=close;if($('clall'))$('clall').onclick=()=>claim(Math.floor(clLevel()/CL_STEP));if($('clgo2'))$('clgo2').onclick=()=>{close();show('summon')};bind();
  const nw=ov.querySelector('.lcs.new');if(nw)nw.scrollIntoView({block:'nearest'});
  /* si voltano le pagine anche con il dito */
  const bk=$('lcBk');let sx=null,sy=0;bk.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});bk.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)turn(dx<0?1:-1)});bk.addEventListener('pointercancel',()=>sx=null)};
 draw(anim);
 if(anim){const orb=document.createElement('div');orb.className='clorb lc';orb.textContent='+'+anim;ov.appendChild(orb);setTimeout(()=>{let v=clLevel()-anim;const t=setInterval(()=>{v++;if($('cllv'))$('cllv').textContent=v;if(v>=clLevel()||!$('cllv'))clearInterval(t)},Math.max(40,500/anim))},900)}})};
/* riscatta fino al premio m: consegna tutto, festa breve (1,3 s, un tocco la salta), poi le carte e gli oggetti trovati */
clClaimUpTo=async function(m,ov){const c=clS(),done=[],cards=[],tot=new Map();ov=ov||$('pkov');
 const src=ov.querySelector(`.lcs[data-m="${c.got+1}"] .lcim`),r0=src&&src.getBoundingClientRect();
 for(let k=c.got+1;k<=m;k++){c.got=k;done.push(k);const rw=clReward(k);for(const x of rw.parts||[rw]){const g=await giveRw(x);if(g)cards.push(g);else{const o=tot.get(x.k);if(o)o.v+=x.v;else tot.set(x.k,{...x})}}}
 save();setGold();const N={gold:v=>v.toLocaleString('it-IT')+' oro',dia:v=>v.toLocaleString('it-IT')+' Diamanti',hg:v=>v+' Clessidre d\'oro',whg:v=>v+' Clessidre d\'argento',bus:v=>v+(v===1?' busta Jolly':' buste Jolly')},L=[...tot.values()].map(x=>({...x,t:N[x.k]?N[x.k](x.v):x.t})),T=clTitles();
 if(L.length||T.length)await clParty(ov,L,T,r0);
 if(cards.length)await cardReveal(cards,{title:cards.length>1?'Premi della collezione':cards[0].card.t==='item'?'Equipaggiamento':'Carta misteriosa',chest:1});
 return done};
function clParty(ov,L,T,r0){return new Promise(res=>{const d=document.createElement('div');d.className='lcpt';
 d.innerHTML=`<div class="lcpr"><span class="lcray"></span><div class="lcpl">${L.map((x,i)=>`<div style="--i:${i}">${rwIc(x)}<b>${esc(x.t)}</b></div>`).join('')}</div>${T.length?`<p>Nuovo titolo<b>${esc(T[T.length-1])}</b></p>`:''}</div>`;ov.appendChild(d);
 if(typeof burstFx==='function'){if(r0)burstFx(d,r0,'#ffe27a',16,.5);setTimeout(()=>d.isConnected&&burstFx(d,d.querySelector('.lcpl').getBoundingClientRect(),'#c98bff',26,.5),160)}
 let k=0;const end=()=>{if(k)return;k=1;d.classList.add('out');setTimeout(()=>{d.remove();res()},200)};setTimeout(()=>d.onclick=end,250);setTimeout(end,T.length?2400:1300+Math.min(4,L.length-1)*150)})}
NEWS.unshift('Livello Collezione rinnovato: un grande album da riempire, con un Gran premio a ogni pagina e titoli per il profilo');
