/* ---- effetti grafici: apertura buste in stile GCC Pocket, scoperta del bottino, fusione delle carte ----
   Apertura busta: 1) carosello 3D di buste che ruota, scegli quella che vuoi; 2) la busta scelta viene al centro;
   3) scorri il dito lungo la linea luminosa per tagliarla; 4) le carte escono dalla busta e si girano una alla volta
   (rarità sotto la carta, effetti più ricchi per le rare); 5) «Risultati apertura» con le 5 carte distribuite. */
const PKN=10;
function packArts(P){const l=CARDS.filter(c=>c.pack.includes(P.id)&&c.img&&(c.t==='hero'||c.t==='boss'||c.r>=4)&&cardOk(c)).sort((a,b)=>b.r-a.r);
 const out=[];l.forEach(c=>{if(out.length<3&&!out.includes(c.img))out.push(c.img)});if(!out.length)out.push('img/'+P.img);return out}
function bpk(P,art,o={}){return`<div class="bpk${o.cls?' '+o.cls:''}" style="--c1:${P.c1};--c2:${P.c2}"${o.attr||''}><div class="bpk-top"><span></span></div><div class="bpk-body"><span class="bpk-logo">Legami di Pietra</span><span class="bpk-art" style="background-image:url(${art})"></span><b class="bpk-n">${esc(P.n.replace(/^Busta (della |dei |degli |delle )?/,''))}</b><span class="bpk-sheen"></span></div><div class="bpk-bot"></div></div>`}
let carRAF=0;
function openPack(i){const c=ensureC();if(!busPayOk())return;const P=PACKS[i],arts=packArts(P),ov=$('pkov');
 ov.innerHTML=`<div class="carw"><p class="carh">Scegli una di queste buste</p><div class="car3d"><div class="ring">${Array.from({length:PKN},(_,k)=>bpk(P,arts[k%arts.length],{attr:` data-k="${k}"`})).join('')}</div></div><p class="hint">Trascina per far girare le buste · tocca quella che vuoi</p><button type="button" class="btn2 pkx" id="pkx">Annulla</button></div>`;
 ov.classList.add('on');ov.onclick=null;
 const ring=ov.querySelector('.ring'),items=[...ring.children],step=360/PKN,R=Math.round(150/(2*Math.tan(Math.PI/PKN))+46);
 let ang=0,vel=.35,drag=null,moved=0,target=null,t0=performance.now();
 const draw=()=>{if(!ring.isConnected||!ring.getClientRects().length){cancelAnimationFrame(carRAF);return}
  if(target!==null){const d=target-ang;ang+=d*.12;if(Math.abs(d)<.3){ang=target;choose()}}else if(!drag){ang+=vel;vel+=(.35-vel)*.02}
  ring.style.transform=`translateZ(${-R}px) rotateY(${-ang}deg)`;
  items.forEach((el,k)=>{let a=((k*step-ang)%360+540)%360-180;const f=Math.cos(a*Math.PI/180);el.style.transform=`rotateY(${k*step}deg) translateZ(${R}px)`;el.style.filter=`brightness(${.45+.55*Math.max(0,f)})`;el.style.zIndex=Math.round(f*100)+100});
  carRAF=requestAnimationFrame(draw)};
 cancelAnimationFrame(carRAF);draw();
 const w=ov.querySelector('.car3d');
 w.addEventListener('pointerdown',e=>{if(target!==null)return;drag={x:e.clientX,a:ang,t:performance.now()};moved=0;w.setPointerCapture(e.pointerId)});
 w.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));const na=drag.a-dx*.45;vel=(na-ang)*.6;ang=na});
 w.addEventListener('pointerup',e=>{if(!drag)return;const was=drag;drag=null;if(moved>8)return;
  const el=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.closest&&x.closest('.bpk[data-k]'));const pk=el&&el.closest('.bpk[data-k]');if(!pk)return;
  const k=+pk.dataset.k;let d=((k*step-ang)%360+540)%360-180;target=ang+d;sel=k});
 let sel=0;
 const choose=()=>{if(target===null)return;target=null;cancelAnimationFrame(carRAF);pickPack(i,arts[sel%arts.length])};
 $('pkx').onclick=e=>{e.stopPropagation();cancelAnimationFrame(carRAF);pkPay=null;ov.classList.remove('on');ov.innerHTML=''}}
function pickPack(i,art){const P=PACKS[i],ov=$('pkov');
 ov.innerHTML=`<div class="cutw">${bpk(P,art,{cls:'big in'})}<p class="hint cuth">Scorri lungo la linea luminosa per aprire la busta</p><div class="row2"><button type="button" class="btn2" id="pkback">↩ Cambia busta</button></div></div>`;
 const pk=ov.querySelector('.bpk'),top=pk.querySelector('.bpk-top'),line=top.querySelector('span');
 $('pkback').onclick=()=>openPack(i);
 let st=null,done=false;
 const cut=()=>{if(done)return;done=true;line.style.setProperty('--p',1);
  /* solo ora la busta viene consumata e le carte estratte */
  const c=ensureC();if(!busPayOk()){pkPay=null;ov.classList.remove('on');return}busPayTake();pkPay=null;spxS().fr+=5;c.opened++;const res=rollPack10(P.id);
  if(c.firstFree){c.firstFree=0;res.cards[4]=CARDS.find(x=>x.id==='p:lumen')}
  const got=res.cards.map(card=>({card,...grant(card)}));c.dm.opened=(c.dm.opened||0)+1;mission('open1');if(c.dm.opened>=2)mission('open2');save();
  pk.classList.add('cut');ov.querySelector('.cuth').textContent=res.rare?'✦ Busta rara! ✦':'';ov.querySelector('.row2').remove();
  burstFx(ov,pk.getBoundingClientRect(),res.rare?'#ffe27a':'#ffffff',26,.15);
  setTimeout(()=>{pk.classList.add('drop');const stack=document.createElement('div');stack.className='rise';stack.innerHTML=Array.from({length:5},(_,j)=>`<div class="cback" style="--j:${j}"></div>`).join('');ov.querySelector('.cutw').appendChild(stack)},550);
  setTimeout(()=>cardReveal(got,{pack:1}).then(()=>packResults(got)),1500)};
 pk.addEventListener('pointerdown',e=>{const r=pk.getBoundingClientRect();st={x0:r.left,w:r.width,max:0};pk.setPointerCapture(e.pointerId)});
 pk.addEventListener('pointermove',e=>{if(!st||done)return;const p=Math.max(0,Math.min(1,(e.clientX-st.x0)/st.w));st.max=Math.max(st.max,p);line.style.setProperty('--p',st.max);if(st.max>.8)cut()});
 pk.addEventListener('pointerup',()=>{if(!done&&st&&st.max<.8){line.style.setProperty('--p',0);pk.classList.add('nudge');setTimeout(()=>pk.classList.remove('nudge'),500)}st=null})}
function burstFx(root,r,col,n=20,dur=.1){for(let k=0;k<n;k++){const s=document.createElement('i');s.className='bfx';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height*dur}px;--a:${Math.random()*360}deg;--d:${60+Math.random()*120}px;background:${col}`;root.appendChild(s);setTimeout(()=>s.remove(),900)}}
/* rivelazione carta per carta: dorso → giro 3D → rarità sotto la carta; tocca o scorri per la successiva */
function cardReveal(list,o={}){return new Promise(res=>{const ov=$('pkov');let k=0,busy=false;ov.classList.add('on');ov.onclick=null;
 const show=()=>{if(k>=list.length){ov.onclick=null;if(!o.pack){ov.classList.remove('on');ov.innerHTML=''}res();return}
  const g=list[k],r=g.card.r,left=list.length-k-1,hi=r>=4,top=r>=5;busy=true;
  ov.innerHTML=`<div class="crv${hi?' hi':''}${top?' top':''}">${o.title?`<h2 class="crt">${esc(o.title)}</h2>`:''}${o.pack?`<p class="crt2">Tocca la carta per passare alla successiva</p>`:''}
   <div class="crs">${hi?'<div class="crays"></div>':''}${Array.from({length:Math.min(left,4)},(_,j)=>`<div class="cback ghost" style="--j:${j+1}"></div>`).join('')}
    <div class="crc${o.chest&&k===0?' fall':''}"><div class="crf">${cardFace(g.card,{isNew:g.isNew})}</div><div class="cback crb"></div></div></div>
   ${g.card.t==="hero"||g.card.t==="item"?`<div class="crr">${rkLabel(0)}<b>Comune · da fondere per salire di rarità</b></div>`:`<div class="crr r${r}"><span>${RAR[r].s}</span><b>${esc(RAR[r].n)}</b></div>`}
   <p class="hint">${esc(g.card.n)}${g.note?' · '+esc(g.note):''}${list.length>1?`<br>${k+1} / ${list.length}`:'<br><small>Tocca per continuare</small>'}</p>${list.length>1?'<button type="button" class="linkb crskip" id="crskip">Salta ›</button>':''}</div>`;
  const cc=ov.querySelector('.crc');setTimeout(()=>{cc.classList.add('flip');if(hi)burstFx(ov,cc.getBoundingClientRect(),top?'#ffe27a':'#c89bff',top?34:18,.5)},o.chest&&k===0?700:hi?650:250);
  setTimeout(()=>busy=false,hi?1300:700);
  if($('crskip'))$('crskip').onclick=e=>{e.stopPropagation();k=list.length;show()};k++};
 const next=()=>{if(busy)return;const cc=ov.querySelector('.crc');if(cc){cc.classList.add('away');busy=true;setTimeout(show,260)}else show()};
 let sx=null;ov.onpointerdown=e=>{sx=e.clientX};ov.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)next();sx=null};
 ov.onclick=e=>{if(e.target.closest('button'))return;next()};show()})}
function packResults(got){const ov=$('pkov');ov.onpointerdown=ov.onpointerup=null;const offs=offersFor(got.map(g=>g.card)),evs=[...new Set(got.filter(g=>g.card.t==='hero').map(g=>g.card.hero))].filter(id=>canEvolve(HERO[id]));
 ov.innerHTML=`<div class="moscroll"><div class="sum"><h2>Risultati apertura</h2><div class="sumg">${got.map((g,k)=>`<div class="deal" style="--k:${k}">${cardFace(g.card,{isNew:g.isNew})}</div>`).join('')}</div><p class="note">+5 Punti Busta · totale ${ensureC().pts}${got.filter(g=>g.isNew).length?` · +${got.filter(g=>g.isNew).length} Livello Collezione`:''}</p>${offersHTML(offs,'p')}${evs.length?`<p class="note evnote">Puoi evolvere: ${evs.map(id=>esc(HERO[id].name)).join(', ')} (Carte → tocca la carta → Evolvi)</p>`:''}</div></div><div class="mofoot"><button type="button" class="btn" id="pkok">Ottimo!</button></div>`;
 ov.onclick=null;bindOffers(ov,offs,'p');$('pkok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';if($('v-summon').classList.contains('on'))renderBuste()}}
/* ---- fusione: il cerchio delle gemme (01/01/2027, prima era troppo simile a Marvel Snap) ----
   Le due copie si avvicinano dentro un cerchio runico, sei gemme esagonali girano e si stringono al centro, lampo, carta nuova.
   Sotto, una targa dritta con rarità, nome e dettagli: i testi vanno a capo e non escono mai dallo schermo.
   title = rarità (con o.name = nome della carta) oppure, senza o.name, il nome di ciò che si è ottenuto. */
const GRADEC=['#b9b9c8','#4fd16a','#4a9bff','#b06aff','#ff9a2a','#ff4a5a','#ffffff'],SN_GEM=['#ff4a3a','#ffd21a','#2fa8ff','#39d06a','#b06bff','#ffb03a'];
const SN_RING=`<svg class="snring" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="1.6"/><circle cx="100" cy="100" r="86" stroke-width="5" stroke-dasharray="1.5 6"/><circle cx="100" cy="100" r="78" stroke-width="1"/><path d="M100 22L167.5 139H32.5ZM100 178L32.5 61H167.5Z" stroke-width="1.3"/><path d="M100 22l67.5 39v78L100 178l-67.5-39V61z" stroke-width="1"/></g></svg>`;
function evoAnim(html,title,sub,o={}){return new Promise(res=>{const el=document.createElement('div');el.className='snp';const g=Math.min(6,o.grade||0),col=o.col||GRADEC[g];
 const t=String(title).replace(/!$/,''),name=o.name||t,rk=o.name?t:'',cl=o.cl||0,w=clGain(cl);el.style.setProperty('--gc',col);
 el.innerHTML=`<div class="snbg"></div><div class="snparts">${Array.from({length:12},()=>`<i style="--x:${(Math.random()*100).toFixed(1)}%;--y:${(Math.random()*100).toFixed(1)}%;--t:${(1+Math.random()*1.6).toFixed(2)}s;--dl:${(Math.random()*1.2).toFixed(2)}s"></i>`).join('')}</div>
  <div class="snstage"><span class="snglow"></span>${SN_RING}<div class="sngems">${SN_GEM.map((c,i)=>`<i style="--k:${i};--c:${c}"></i>`).join('')}</div><div class="sncard">${o.from?(o.pair?`<div class="snold snl">${o.from}</div><div class="snold snr">${o.from}</div>`:`<div class="snold">${o.from}</div>`):''}<div class="snnew">${html}</div><div class="snwhite"></div></div></div>
  <div class="snfoot"><div class="snpl"><small>${o.pair?'Fusione riuscita':o.from?'Grado aumentato':'Ottenuto'}</small>${rk?`<b class="snrk">${esc(rk)}</b>`:''}<b class="snnm${name.length>22?' l':''}">${esc(name)}</b><p>${esc(sub)}</p>${cl?`<p class="sncl">+${cl} Livello Collezione</p>`:''}</div>${w?`<div class="snpz"><b>Hai un premio della collezione!</b><div class="row2"><button type="button" class="btn2 snok">Salta</button><button type="button" class="btn snok" data-go="1">Ritira il premio</button></div></div>`:'<button type="button" class="btn snok">Continua</button>'}</div>`;
 document.body.appendChild(el);
 const at=(ms,c)=>setTimeout(()=>el.classList.add(c),ms);
 document.body.classList.add('infus');requestAnimationFrame(()=>el.classList.add('a1'));at(380,'a2');at(1350,'a3');at(1700,'a4');at(2050,'a5');
 let fin=0;const end=go=>{if(fin)return;fin=1;document.body.classList.remove('infus');el.classList.add('out');setTimeout(()=>{el.remove();if(go)openCL().then(res);else res()},250)};
 el.querySelectorAll('.snok').forEach(b=>b.onclick=e=>{e.stopPropagation();end(b.dataset.go)});setTimeout(()=>{el.onclick=()=>end()},w?3200:2200)})}
/* ---- Livello Collezione: ogni evoluzione e ogni carta nuova fanno salire il livello; lungo il percorso ci sono premi ---- */
const CLP_H=[0,1,2,4,6,8,10],CLP_I=[0,1,2,4],CL_STEP=5;
const clS=()=>{if(!S.cl)S.cl={xp:0,got:0};return S.cl};
function clPts(n){clS().xp+=n}
function clReward(m){const r=m%8,t=Math.floor((m-1)/8);
 const g1=Math.round(goldRw(2)/50)*50,g2=Math.round(goldRw(3)/50)*50;
 return r===1?{k:'gold',v:g1,t:`${g1.toLocaleString('it-IT')} oro`,ic:'gold'}:r===2?{k:'hg',v:2,t:'2 Clessidre d\'oro',ic:'hg'}:r===3?{k:'card',v:[3,4],t:'Carta misteriosa',ic:'card'}:r===4?{k:'dia',v:15+5*t,t:`${15+5*t} Diamanti`,ic:'dia'}
 :r===5?{k:'gold',v:g2,t:`${g2.toLocaleString('it-IT')} oro`,ic:'gold'}:r===6?{k:'whg',v:3,t:'3 Clessidre d\'argento',ic:'whg'}:r===7?{k:'card',v:[5,6],t:'Carta misteriosa rara',ic:'card2'}:{k:'item',v:Math.min(5,3+t),t:`Equipaggiamento ${GQ[Math.min(5,3+t)].n.toLowerCase()}`,ic:'item'}}
const clLevel=()=>clS().xp,clReady=()=>Math.max(0,Math.floor(clLevel()/CL_STEP)-clS().got);
/* la pagina (openCL, clClaimUpTo) è in albumlv.js */
let openCL=async()=>{},clClaimUpTo=async()=>[];
/* +n livelli; true solo se con questi livelli si è arrivati a un premio nuovo (Enrico, 01/01/2027: niente salto automatico alla pagina, si chiede solo quando c'è un premio) */
function clGain(n){if(!n)return false;const b=clReady();clPts(n);save();return clReady()>b}
/* dopo le buste: una domanda sola per ogni premio nuovo, si può saltare */
function clAsk(){const c=clS(),r=clReady();if(r<=(c.ask||0)){c.ask=r;return}c.ask=r;save();
 $('modalBox').innerHTML=`<h2>Premio della collezione</h2><p class="inp">${r===1?'Hai un premio da riscattare':'Hai '+r+' premi da riscattare'} nel grande album.</p><div class="row2"><button type="button" class="btn2" id="caNo">Salta</button><button type="button" class="btn" id="caSi">Ritira</button></div>`;
 $('modal').classList.remove('big','itemd');$('modal').classList.add('on');$('caNo').onclick=closeModal;$('caSi').onclick=()=>{closeModal();openCL()}}
/* gemma del Livello Collezione: cornice d'oro, sfaccettature e numero che si adatta alle cifre (fino a 5) */
const clHex=(n,sm)=>`<span class="clhx${sm?' sm':''}" style="--n:${Math.max(3,String(n).length)}"><svg viewBox="0 0 100 90" aria-hidden="true"><defs><linearGradient id="clg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e0a43a"/><stop offset="1" stop-color="#8a5310"/></linearGradient><linearGradient id="clg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4fe8"/><stop offset="1" stop-color="#3a1680"/></linearGradient></defs>
 <path d="M27 2h46l25 43-25 43H27L2 45z" fill="url(#clg1)" stroke="#3a1f06" stroke-width="2" stroke-linejoin="round"/><path d="M30.500 9h39l21 36-21 36h-39l-21-36z" fill="#1c0a42"/><path d="M32 12h36l19 33-19 33H32L13 45z" fill="url(#clg2)"/><path d="M32 12h36l-7 11H39z" fill="#e6d2ff" opacity=".75"/><path d="M32 12l7 11-13 22H13z" fill="#c39bff" opacity=".5"/><path d="M68 12l-7 11 13 22h13z" fill="#fff" opacity=".13"/><path d="M32 78h36l-7-11H39z" fill="#12052e" opacity=".55"/><path d="M39 23h22l13 22-13 22H39L26 45z" fill="#2a0f63" opacity=".62"/></svg><b${sm?'':' id="cllv"'}>${n}</b></span>`;
function clBanner(){const lv=clLevel(),nx=(Math.floor(lv/CL_STEP)+1)*CL_STEP,r=clReady();return`<button type="button" class="clban" id="clban">${clHex(lv,1)}<span><b>Livello Collezione</b><small>${r?`${r} premi da riscattare!`:`Prossimo premio al livello ${nx}: ${esc(clReward(Math.floor(lv/CL_STEP)+1).t)}`}</small></span><i>›</i>${r?'<em class="cldot2"></em>':''}</button>`}
{const _rt=renderTeam;renderTeam=function(){_rt();$('team').insertAdjacentHTML('afterbegin',clBanner());$('clban').onclick=()=>openCL()}}
