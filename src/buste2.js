/* ================= BUSTE 2 (dic 2026) =================
   - 10 carte per busta (due estrazioni da 5: comuni prima, rare in fondo); probabilità delle carte rare +50% nelle carte 4-5.
   - Un'espansione per ogni mondo: Valle, Vulcano, Isole del Cielo e i mondi bonus B4-B11 sostituiscono le 3 buste base
     (Epoche e Filler hanno già la loro). Le carte delle vecchie buste base passano all'espansione del loro mondo.
   - Busta Jolly: carte di tutte le espansioni (mai eroine non ancora reclutate), 8 Clessidre d'oro.
   - Sbusto ×10: 120 Clessidre d'oro (Jolly 80); garantisce almeno un'eroina o una carta speciale.
   - Borsa premi (scheda nei Premi): buste vinte da forzieri, capitoli, scrigni, traguardi e Non t'arrabbiare,
     da aprire una alla volta o tutte insieme. Premio {k:'bus',v:n,p:id|'jolly'|'cur'} ('cur' = ultima espansione sbloccata).
   - Prima vittoria del boss di un capitolo: una busta di quel capitolo nella Borsa. */
const BUS_X10=120,BUS_JOLLY=8,BUS_JOLLY10=80;
/* +50% alle carte rare (◆◆◆ e oltre) nelle carte 4 e 5, togliendo alla ◆◆ */
[SLOT4,SLOT5].forEach(T=>{let add=0;Object.keys(T).forEach(r=>{if(+r>=3){add+=T[r]*.5;T[r]=+(T[r]*1.5).toFixed(3)}});T[2]=+(T[2]-add).toFixed(3)});
/* ---- espansioni dei mondi ---- */
const BUS_W=[];
{const hsl=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
 const W=[['w1',1,'Valle delle Lucciole',140],['w2',2,'Vulcano di Brace',12],['w3',3,'Isole del Cielo',200],
  ...['B4','B5','B6','B7','B8','B9','B10','B11'].filter(k=>typeof BCH!=='undefined'&&BCH[k]).map((k,i)=>[k,k,BCH[k].n,[38,48,210,0,320,265,290,185][i]])];
 const HSTART={brace:'w2',silvana:'w1',aurea:'w3',nerea:'w3',bramante:'w1'},SP={valle:'w1',antichi:'B4',futuri:'B8'};
 const old=new Set(['valle','antichi','futuri']);
 W.forEach(([id,ch,n,hu])=>BUS_W.push({id,wch:ch,n:'Espansione · '+n,d:n,c1:hsl(hu,62,34),c2:hsl((hu+38)%360,92,62),exp:1,world:1,img:'bg_map.jpg'}));
 const wOf=ch=>ch===1||ch===2||ch===3?'w'+ch:typeof ch==='string'&&/^B\d+$/.test(ch)?ch:null;
 CARDS.forEach(x=>{if(!x.pack||!x.pack.some(p=>old.has(p)))return;let to=null;
  if(x.cat==='best')to=wOf(x.ch);
  else if(x.t==='item'){const it=ITEM[x.item];to=it&&it.w?(it.w<=3?'w'+it.w:'B'+it.w):null}
  else if(x.t==='hero'){const h=HERO[x.hero];to=HSTART[x.hero]||(h&&h.ch?wOf(h.ch):null)}
  else if(x.cat==='spec')to=SP[x.pack[0]];
  x.pack=x.pack.filter(p=>!old.has(p));if(to&&BUS_W.some(w=>w.id===to)&&!x.pack.includes(to))x.pack.push(to)});
 BUS_W.forEach(P=>{const l=CARDS.filter(c=>c.pack.includes(P.id)&&c.img),pick=f=>l.filter(f).sort((a,b)=>b.r-a.r).map(c=>c.img),
   ill=c=>{const m=/spr_(\w+)\.webp/.exec(c.img||'');return m&&ARTF.has('ill_'+m[1]+'.jpg')?'img/ill_'+m[1]+'.jpg':c.img};
  const hero=pick(c=>c.t==='hero')[0],boss=l.filter(c=>c.t==='boss').map(ill)[0],mobs=l.filter(c=>c.cat==='best'&&c.t!=='boss').map(ill);
  const t=[hero||mobs[0],boss||mobs[1]||mobs[0],mobs[1]||mobs[0]].filter(Boolean);if(t.length===3){P.tri=t;P.trs=!hero&&!/ill_/.test(t[0]);P.arts=[t[1],t[0],t[2]]}});
 const i0=PACKS.findIndex(p=>p.id==='valle');for(let k=PACKS.length-1;k>=0;k--)if(old.has(PACKS[k].id))PACKS.splice(k,1);PACKS.splice(Math.max(0,i0),0,...BUS_W);
 PACKS.push({id:'jolly',n:'Busta Jolly',d:'Carte di tutte le espansioni (solo eroine già reclutate)',c1:'#5a1a6a',c2:'#ffcf3a',jolly:1,img:'bg_map.jpg',arts:[BUS_JOLLY_ART]})}
var BUS_JOLLY_ART;/* copertina Jolly: immagine pk_jolly.jpg se c'è, altrimenti un jolly disegnato */
function busJollyArt(){return ARTF.has('pk_jolly.jpg')?'img/pk_jolly.jpg':'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><defs><radialGradient id="g" cx=".5" cy=".4"><stop offset="0" stop-color="#ffcf3a" stop-opacity=".55"/><stop offset="1" stop-color="#2a0c3a" stop-opacity="0"/></radialGradient></defs><rect width="120" height="160" fill="url(#g)"/><path d="M60 92 C40 70 22 56 14 30 C34 40 44 52 60 64 C76 52 86 40 106 30 C98 56 80 70 60 92Z" fill="#c8202e" stroke="#1a0a10" stroke-width="3"/><path d="M60 64 C54 46 52 30 60 14 C68 30 66 46 60 64Z" fill="#1d1d2a" stroke="#1a0a10" stroke-width="3"/><circle cx="14" cy="30" r="6" fill="#ffcf3a" stroke="#1a0a10" stroke-width="2.5"/><circle cx="106" cy="30" r="6" fill="#ffcf3a" stroke="#1a0a10" stroke-width="2.5"/><circle cx="60" cy="14" r="6" fill="#ffcf3a" stroke="#1a0a10" stroke-width="2.5"/><ellipse cx="60" cy="112" rx="24" ry="22" fill="#fff3dc" stroke="#1a0a10" stroke-width="3"/><path d="M48 106q4-5 8 0M64 106q4-5 8 0M50 120q10 9 20 0" fill="none" stroke="#1a0a10" stroke-width="3" stroke-linecap="round"/><path d="M36 136 L60 128 L84 136 L72 150 L60 142 L48 150Z" fill="#ffcf3a" stroke="#1a0a10" stroke-width="3"/></svg>`).replace(/\(/g,'%28').replace(/\)/g,'%29')}
BUS_JOLLY_ART=busJollyArt();{const J=PACKS.find(p=>p.id==='jolly');J.arts=[BUS_JOLLY_ART];J.tri=null}
{const po=packOpenOk;packOpenOk=function(P){if(P.jolly)return true;if(P.world)return P.wch===1?true:typeof P.wch==='number'?chDone(P.wch-1):bonusOk(P.wch);return po(P)}}
{const pa=packArts;packArts=function(P){return P.jolly?[BUS_JOLLY_ART]:pa(P)}}
/* Jolly: pesca tra le carte di tutte le espansioni */
{const pc=pickCard;pickCard=function(pack,r,rng=Math.random){if(pack!=='jolly')return pc(pack,r,rng);let pool=CARDS.filter(c=>c.r===r&&c.pack.length&&cardOk(c));if(!pool.length)pool=CARDS.filter(c=>c.r===Math.min(6,r)&&c.pack.length&&cardOk(c));if(!pool.length)return pc(PACKS[0].id,r,rng);return pool[Math.floor(rng()*pool.length)]}}
/* busta da 10 carte: comuni prima, le carte migliori in fondo */
function rollPack10(pack){const a=rollPack(pack),b=rollPack(pack);return{rare:a.rare||b.rare,v1:a.v1||b.v1,cards:[...a.cards.slice(0,3),...b.cards.slice(0,3),a.cards[3],b.cards[3],a.cards[4],b.cards[4]]}}
/* «Nuova» solo se la carta non era davvero già in collezione (eroine reclutate, oggetti nello zaino) */
{const g=grant;grant=function(card){const was=hasCard(card),r=g.apply(this,arguments);return{...r,isNew:!was}}}
/* ---- pagamento dell'apertura singola: timer (default), clessidre (Jolly) o Borsa premi ---- */
let pkPay=null;
function busPayOk(){const c=ensureC();return pkPay?pkPay.ok():c.pst>=H12}
function busPayTake(){const c=ensureC();if(pkPay)pkPay.take();else c.pst-=H12}
/* ---- Borsa premi ---- */
const bagS=()=>{if(!S.bag)S.bag={};return S.bag};
const bagN=()=>Object.values(bagS()).reduce((a,b)=>a+b,0);
function busCur(){const L=PACKS.filter(p=>!p.jolly&&packOpenOk(p));let best=L[0];L.forEach(p=>{const v=p.c||(typeof p.wch==='number'?p.wch:3.5);const bv=best.c||(typeof best.wch==='number'?best.wch:3.5);if(v>bv)best=p});return best?best.id:'jolly'}
function bagAdd(id,n=1){if(id==='cur')id=busCur();if(!PACKS.some(p=>p.id===id))id='jolly';const B=bagS();B[id]=(B[id]||0)+n;save();if(typeof dBadge==='function')dBadge();return id}
const busName=id=>{const P=PACKS.find(p=>p.id===id);return P?P.n.replace(/^Espansione · /,''):'Busta'};
/* premio «busta» nei formati di giveRw / qRw / rwIc */
{const gr=giveRw;giveRw=async function(rw){if(rw&&rw.k==='bus'){bagAdd(rw.p||'jolly',rw.v||1);return null}return gr(rw)}}
{const q=qRw;qRw=function(r){if(r&&r.k==='bus'){const n=r.v||1;return{...r,t:`${n} ${n>1?'buste':'busta'} ${r.p==='jolly'||!r.p?'Jolly':r.p==='cur'?'del capitolo':busName(r.p)}`,ic:'bus'}}return q(r)}}
{const ri=rwIc;rwIc=function(rw){return rw&&rw.ic==='bus'?`<span class="dic dibus"><img src="${rw.p==='jolly'||!rw.p?BUS_JOLLY_ART:'img/rw_card.jpg'}" alt=""></span>`:ri(rw)}}
/* ---- fonti di buste ---- */
QCHEST[0].rw=(f=>()=>[...f(),{k:'bus',v:1,p:'cur'}])(QCHEST[0].rw);
QCHEST[2].rw=(f=>()=>[...f(),{k:'bus',v:1,p:'jolly'}])(QCHEST[2].rw);
QCHEST[4].rw=(f=>()=>[...f(),{k:'bus',v:2,p:'jolly'},{k:'bus',v:1,p:'cur'}])(QCHEST[4].rw);
{const wr=weekRw;weekRw=function(w){return[...wr(w),{k:'bus',v:2+Math.min(w,3),p:'jolly',t:`${2+Math.min(w,3)} buste Jolly`,ic:'bus'}]}}
{const tr=tgRw;tgRw=function(g){return[...tr(g),...(g>=3?[{k:'bus',v:1,p:'jolly'}]:[])]}}
/* fine capitolo: la prima vittoria sul boss dà una busta del capitolo */
{const fs=finishShow;finishShow=function(win,retired,rc){const st=stage,r=fs.apply(this,arguments);try{if(win&&!retired&&st&&st.boss){S.bus1=S.bus1||{};const ch=st.ch;
  if(!S.bus1[ch]){S.bus1[ch]=1;const P=PACKS.find(p=>p.c===ch||p.wch===ch);if(P){bagAdd(P.id);toast(`🎁 ${busName(P.id)}: busta nella Borsa premi`)}}}}catch(e){}return r}}
/* Non t'arrabbiare: anche buste Jolly tra i premi di vittoria */
if(typeof ntPrizePool==='function'){const np=ntPrizePool;ntPrizePool=function(){const L=np();L.push({go:()=>{bagAdd('jolly',3);return{t:'3 buste Jolly (Borsa premi)',card:CARDS.find(x=>x.id==='p:lumen'),isNew:false}}});return L}}
/* ---- apertura multipla (×10 e «apri tutte»): buste in fila che si aprono a cascata, poi la griglia di tutte le carte ---- */
async function multiOpen(ids,title){const ov=$('pkov'),c=ensureC(),packs=ids.map(id=>PACKS.find(p=>p.id===id)).filter(Boolean);if(!packs.length)return;
 const res=packs.map(P=>rollPack10(P.id));
 if(packs.length>=10&&!res.some(r=>r.cards.some(x=>x.r>=5))){const k=Math.random()*res.length|0,P=packs[k];res[k].cards[9]=pickCard(P.id,5)||res[k].cards[9]}
 const got=res.map((r,k)=>r.cards.map(card=>({card,pk:k,...grant(card)})));spxS().fr+=5*packs.length;c.opened+=packs.length;c.dm.opened=(c.dm.opened||0)+packs.length;mission('open1');if(c.dm.opened>=2)mission('open2');
 if(packs.length>1&&typeof qEv==='function')qEv('open',packs.length-1);save();
 const n=packs.length,arts=packs.map(P=>packArts(P)[0]);
 ov.innerHTML=`<div class="mow"><h2 class="mot">${esc(title)}</h2><div class="mofan">${packs.map((P,k)=>bpk(P,arts[k],{cls:'mopk',attr:` style="--k:${k};--n:${n};--c1:${P.c1};--c2:${P.c2}"`})).join('')}</div>
  <p class="hint moh">Tocca o scorri per aprire ${n>1?'tutte le '+n+' buste':'la busta'}</p><div class="mocnt">×${n}</div></div>`;
 ov.classList.add('on');ov.onclick=null;ov.onpointerdown=ov.onpointerup=null;
 await new Promise(r=>{let go=false;const fire=()=>{if(go)return;go=true;r()};ov.querySelector('.mow').onclick=fire;let sx=null;ov.onpointerdown=e=>sx=e.clientX;ov.onpointerup=e=>{if(sx!=null&&Math.abs(e.clientX-sx)>30)fire();sx=null}});
 ov.onpointerdown=ov.onpointerup=null;const els=[...ov.querySelectorAll('.mopk')];ov.querySelector('.moh').textContent='';
 for(let k=0;k<els.length;k++){setTimeout(()=>{const el=els[k];el.classList.add('cut');burstFx(ov,el.getBoundingClientRect(),res[k].rare||got[k].some(g=>g.card.r>=5)?'#ffe27a':'#ffffff',12,.15);setTimeout(()=>el.classList.add('fly'),260)},k*Math.max(90,600/n))}
 const pre=Promise.all([...new Set(got.flat().map(g=>g.card.img).filter(Boolean))].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u})));/* immagini scaricate durante l'animazione, così i risultati non restano vuoti */
 await Promise.all([new Promise(r=>setTimeout(r,els.length*Math.max(90,600/n)+700)),Promise.race([pre,new Promise(r=>setTimeout(r,6000))])]);
 moResults(got,title)}
function moResults(got,title){const ov=$('pkov'),all=got.flat(),nw=all.filter(g=>g.isNew).length,best=all.filter(g=>g.card.r>=4||g.isNew).sort((a,b)=>b.card.r-a.card.r||b.isNew-a.isNew).slice(0,12);
 const P=k=>got.length>1?`<h3 class="mobh">Busta ${k+1}</h3>`:'';
 ov.innerHTML=`<div class="moscroll"><div class="sum mores"><h2>Risultati apertura</h2><p class="mosub">${got.length} ${got.length>1?'buste':'busta'} · ${all.length} carte${nw?` · <b>${nw} nuove</b>`:''}</p>
  ${best.length?`<div class="mobest">${best.map((g,k)=>`<div class="deal r${g.card.r}" style="--k:${k}">${cardFace(g.card,{isNew:g.isNew})}</div>`).join('')}</div>`:''}
  ${got.map((L,k)=>`${P(k)}<div class="mogrid">${L.map((g,j)=>`<div class="deal${g.card.r>=4?' hi':''}" style="--k:${Math.min(j,9)}">${cardFace(g.card,{isNew:g.isNew,small:1})}</div>`).join('')}</div>`).join('')}
  <p class="note">+${5*got.length} Frammenti di ricordo · totale ${spxS().fr}${nw?` · +${nw} Livello Collezione`:''}</p></div></div><div class="mofoot"><button type="button" class="btn" id="mook">Ottimo!</button></div>`;
 ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 $('mook').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';if($('v-summon').classList.contains('on'))renderBuste();if(nw&&typeof clReady==='function'&&clReady())openCL()}}
/* apri una busta singola con un pagamento diverso dal timer */
function busOpen(id,pay){const i=PACKS.findIndex(p=>p.id===id);if(i<0)return;pkPay=pay;openPack(i)}
/* ---- pagina Buste: Jolly, ×10, Borsa ---- */
{const rb=renderBuste;renderBuste=function(){rb.apply(this,arguments);const c=ensureC(),P=PACKS[packSel],box=$('buste');if(!P)return;const op=$('openPk');
 const n=bagN(),row=op&&op.parentElement;
 if(P.jolly&&op){op.disabled=c.hg<BUS_JOLLY;op.innerHTML=`Apri Busta Jolly · ${UIC.hgG} ${BUS_JOLLY}`;op.onclick=()=>{if(c.hg<BUS_JOLLY)return;busOpen('jolly',{ok:()=>ensureC().hg>=BUS_JOLLY,take:()=>{ensureC().hg-=BUS_JOLLY}})};const u=$('useHg');if(u)u.remove();
  const st=box.querySelector('.stam');if(st)st.innerHTML=`<div class="stxt">La Busta Jolly non usa il timer: si apre con ${BUS_JOLLY} Clessidre d'oro (ne hai ${c.hg}).</div>`}
 const cost=P.jolly?BUS_JOLLY10:BUS_X10;
 row&&row.insertAdjacentHTML('afterend',`<div class="row2 x10row"><button type="button" class="btn x10b" id="x10"${c.hg<cost?' disabled':''}><span>Sbusto ×10</span><small>${UIC.hgG} ${cost}</small></button>${n?`<button type="button" class="btn2 bagb" id="bagGo">Borsa premi <b>${n}</b></button>`:''}</div>`);
 $('x10').onclick=()=>{const c2=ensureC();if(c2.hg<cost)return;c2.hg-=cost;save();multiOpen(Array(10).fill(P.id),'Sbusto ×10 · '+busName(P.id))};
 if($('bagGo'))$('bagGo').onclick=()=>openDaily('bag');
 const jb=box.querySelector('.pk[data-i="'+PACKS.findIndex(p=>p.jolly)+'"]'),rw=box.querySelector('.pkrow');if(jb){const a=jb.querySelector('.pkart');if(a)a.style.background=`#3a1250 url("${BUS_JOLLY_ART}") center/${ARTF.has("pk_jolly.jpg")?"cover":"contain"} no-repeat`;if(rw&&rw.firstChild!==jb){const sl=rw.scrollLeft;rw.insertBefore(jb,rw.firstChild);rw.scrollLeft=sl}}
 const pkd=box.querySelector('.pkd');if(pkd)pkd.textContent=P.d+' · 10 carte per busta, anche equipaggiamenti ed eroine.'}}
/* fx.js: l'apertura singola paga con pkPay e usa la busta da 10 */
/* ---- Premi: schede «Borsa premi» e «Premi di accesso» ---- */
let dTabSel=null;
function bagHTML(){const B=bagS(),L=Object.entries(B).filter(([,n])=>n>0).map(([id,n])=>[PACKS.find(p=>p.id===id),n]).filter(([P])=>P),tot=bagN();
 return`<div class="bagw">${tot?`<p class="dnote">Le buste vinte con missioni, capitoli, scrigni e traguardi finiscono qui: aprile quando vuoi, senza timer.</p>
  <button type="button" class="btn wide bagall" id="bagAll">Apri tutte le buste (${tot})</button>
  <div class="bagl">${L.map(([P,n])=>`<div class="bagr"><div class="bagpk">${bpk(P,packArts(P)[0],{cls:'mini'})}<em>×${n}</em></div><div class="bagi"><b>${esc(P.n.replace(/^Espansione · /,''))}</b><small>${n} ${n>1?'buste':'busta'}</small>
   <div class="bagbt"><button type="button" class="btn2" data-b1="${P.id}">Apri 1</button>${n>1?`<button type="button" class="btn" data-ba="${P.id}">Apri ${n}</button>`:''}</div></div></div>`).join('')}</div>`
  :`<div class="bagempty"><span>🎁</span><b>La Borsa premi è vuota</b><small>Le buste arrivano dai forzieri delle missioni, dai boss dei capitoli (la prima volta), dagli scrigni settimanali, dai traguardi e da Non t'arrabbiare.</small></div>`}</div>`}
{const dh=dailyHTML;dailyHTML=function(){const n=bagN();return dh().replace('<b>Premi di accesso</b>','<b>Premi</b>').replace('</div>\n <div class="dlbody">',`</div><div class="dtabs"><button type="button" data-dt="bag" class="${dTabSel==='bag'?'on':''}">Borsa premi${n?` <i>${n}</i>`:''}</button><button type="button" data-dt="login" class="${dTabSel!=='bag'?'on':''}">Premi di accesso${dState().done?'':' <i>!</i>'}</button></div>\n <div class="dlbody">`)}}
{const od=openDaily;openDaily=function(tab){dTabSel=tab||(dState().done&&bagN()?'bag':'login');const p=od.apply(this,arguments);busBag();return p}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dt]');if(!b)return;dTabSel=b.dataset.dt;const ov=$('pkov'),w=ov.querySelector('.dlw');if(!w)return;
 const keep=ov.querySelector('#dlx').onclick;ov.innerHTML=dailyHTML();$('dlx').onclick=keep;
 if(dTabSel!=='bag'){const g=$('dgo');if(g)g.onclick=()=>{keep&&keep();openDaily('login')};if($('dmgo'))$('dmgo').onclick=()=>{keep&&keep();openQuests()};if($('clgo'))$('clgo').onclick=()=>openCL().then(()=>openDaily('login'))}busBag()});
function busBag(){const ov=$('pkov'),w=ov.querySelector('.dlw');if(!w||dTabSel!=='bag')return;
 w.querySelector('.dlbody').innerHTML=bagHTML();const f=w.querySelector('.dfoot');if(f)f.style.display='none';
 const B=bagS(),take=id=>({ok:()=>(bagS()[id]||0)>0,take:()=>{bagS()[id]--;if(!bagS()[id])delete bagS()[id];save()}});
 w.querySelectorAll('[data-b1]').forEach(b=>b.onclick=()=>busOpen(b.dataset.b1,take(b.dataset.b1)));
 const many=async ids=>{ids.forEach(id=>{B[id]--;if(!B[id])delete B[id]});save();if(typeof dBadge==='function')dBadge();await multiOpen(ids,ids.length>1?`Apri ${ids.length} buste`:'Busta')};
 w.querySelectorAll('[data-ba]').forEach(b=>b.onclick=()=>many(Array(B[b.dataset.ba]).fill(b.dataset.ba)));
 if($('bagAll'))$('bagAll').onclick=()=>many(Object.entries(B).flatMap(([id,n])=>Array(n).fill(id)))}
{const db=dBadge;dBadge=function(){db();const b=document.querySelector('[data-side=login]');if(b&&bagN())b.classList.add('dot')}}
{const sr=showRates;showRates=function(){sr();const n=$('modalBox').querySelector('.note');if(n)n.innerHTML=`Ogni busta ha <b>10 carte</b>: 6 comuni ◆, poi due volte le tabelle «Carta 4» e «Carta 5» qui sotto (rarità già aumentate del 50%). Busta rara (0,05% per metà busta): tutte ★ o superiori. Variante 1 occasionale. <b>Sbusto ×10</b> (${BUS_X10} Clessidre d'oro, Jolly ${BUS_JOLLY10}): almeno un'eroina garantita. <b>Busta Jolly</b> (${BUS_JOLLY} Clessidre d'oro): carte di tutte le espansioni, mai eroine non ancora reclutate.`}}
