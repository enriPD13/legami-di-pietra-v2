/* ================= EVOLUZIONE DELLE CARTE E SOSTITUZIONI =================
   Personaggi: due carte della stessa rarità si fondono nella successiva, da Comune (C) a LMAX (vedi rkCounts/doFuse in game.js).
   Oggetti: due esemplari con le stesse stelle si fondono in uno con una stella in più (fino a 3 stelle). */
/* «Evolvi!» = c'è almeno una fusione possibile (2 copie della stessa rarità + oro), linea base o Variante.
*/
function canEvolve(h){if(!owned(h))return false;return['h','v'].some(l=>{for(let r=0;r<RKMAX;r++)if(canFuse(h,l,r))return true;return false})}
/* oggetti: stelle per esemplare, copie = esemplari uguali nell'inventario */
const ISCOPY=[2,2,2,2,2,2,2],ISGOLD=[50,150,500,1500,5000,15000,50000];
const itemCopies=id=>S.inv.filter(x=>x.id===id).length;
function itemBase(id){return S.inv.filter(x=>x.id===id).sort((a,b)=>(b.s||0)-(a.s||0)||(equippedBy(b.u)?1:0)-(equippedBy(a.u)?1:0))[0]}
/* fusione: bastano 2 esemplari con le stesse stelle; si fonde la coppia di livello più alto disponibile.
   Se uno dei due è equipaggiato, il risultato prende il suo posto (resta addosso allo stesso eroe). */
/* rango massimo di un oggetto: SR per gli oggetti di evento, Casinò e Nave */
const itemMaxRk=id=>ITEM[id]&&ITEM[id].ev?EVRK:RKMAX;
/* «Fondi tutte»: usa solo le copie libere (mai quelle indossate da qualcuno) e parte dalla rarità più bassa, così ogni copia conta */
let itFree=0;
function itemAllPlan(id){const mx=itemMaxRk(id),c=Array(RKMAX+2).fill(0);let n=0,g=0,lo=-1,hi=0,gold=S.gold;S.inv.forEach(x=>{if(x.id===id&&!equippedBy(x.u))c[x.s||0]++});
 for(let r=0;r<mx;r++){const p=ISGOLD[Math.min(RKMAX-1,r)]*ITEM[id].g;while(c[r]>=2&&gold>=p){c[r]-=2;c[r+1]++;gold-=p;g+=p;n++;if(lo<0)lo=r;hi=Math.max(hi,r+1)}}return{n,g,lo,hi}}
function itemFuseAll(id){const P=itemAllPlan(id);if(!P.n)return null;let cl=0;saveHold=1;itFree=1;try{for(let i=0;i<P.n;i++){const r=doEvolveItem(id);if(!r)break;cl+=CLP_I[Math.min(CLP_I.length-1,r.s)]}}finally{itFree=0;saveHold=0}save();setGold();return{...P,cl}}
function itemPair(id){if(itFree){const m=itemMaxRk(id);for(let r=0;r<m;r++){const g=S.inv.filter(x=>x.id===id&&(x.s||0)===r&&!equippedBy(x.u));if(g.length>=2)return{s:r,keep:g[0],drop:g[1],n:g.length}}return null}
 const mx=itemMaxRk(id),l=S.inv.filter(x=>x.id===id&&(x.s||0)<mx);for(let st=mx-1;st>=0;st--){const g=l.filter(x=>(x.s||0)===st).sort((a,b)=>(equippedBy(b.u)?1:0)-(equippedBy(a.u)?1:0));if(g.length>=2)return{s:st,keep:g[0],drop:g[1],n:g.length}}return null}
function itemEvoCost(id){const b=itemBase(id),p=itemPair(id),st=p?p.s:(b&&b.s)||0;return{b,s:st,p,n:2,g:ISGOLD[Math.min(RKMAX-1,st)]*ITEM[id].g}}
function canEvolveItem(id){const k=itemEvoCost(id);return!!k.p&&S.gold>=k.g}
function doEvolveItem(id){if(!canEvolveItem(id))return false;const k=itemEvoCost(id),o=k.p.drop;
 HEROES.forEach(h=>{const q=S.heroes[h.id].eq;q.forEach((x,i)=>{if(x===o.u)q[i]=null})});S.inv.splice(S.inv.indexOf(o),1);
 k.p.keep.s=k.s+1;S.gold-=k.g;save();setGold();return k.p.keep}
/* sostituzioni: versione migliore di un personaggio in campo, oggetto migliore di uno equipaggiato */
function itemVal(it,h){const m=clsM(it,h),g=itemSec(it),ab=ABIL[it.id]&&m===1?400*it.g:0;return(it.atk*3+it.hp/10)*m+(g.crit+g.def*2+g.cure+g.dodge*2)*6*it.g+g.rapid*80+ab}
function itemOffers(id){const out=[];const best=S.inv.filter(x=>x.id===id&&!equippedBy(x.u)).sort((a,b)=>(b.s||0)-(a.s||0))[0];if(!best)return out;const it=invItem(best.u),k=slotOf(it);if(k<0)return out;
 [...new Set(S.team)].forEach(hid=>{const h=HERO[hid],st=S.heroes[hid];if(it.cls&&it.cls!==h.cls)return;const cu=st.eq[k]&&invItem(st.eq[k]);
  if(!cu||itemVal(it,h)>itemVal(cu,h))out.push({h:hid,k,v:itemVal(it,h),t:`Equipaggia su ${h.name}${cu?' al posto di '+cu.n:' ('+GSLOT[k].n.toLowerCase()+')'}`,f:()=>{equipOn(h,best.u);save();toast(it.n+' su '+h.name)}})});return out}
function verOffer(card){if(card.t!=='hero')return null;const h=HERO[card.hero],line=card.id[0]==='v'?'v':'h';if(!h||!owned(h))return null;
 const r=rkCounts(h,line).findIndex((n,k)=>k<RKMAX&&n>=FUSN(k));if(r<0)return null;
 return{t:`Fondi ${FUSN(r)} carte ${RK[r].k} di ${h.name}${line==='v'?' (Variante)':''} → ${RK[r+1].k}${S.gold<FUSG[r+1]?' · servono '+FUSG[r+1]+' oro':''}`,f:()=>{if(doFuse(h,line,r))toast(h.name+': ora '+RK[rkOf(h,line)].n);else toast('Oro insufficiente')}}}
function offersFor(cards){const seen=new Set(),out=[],best={};cards.forEach(card=>{if(seen.has(card.id))return;seen.add(card.id);const o=verOffer(card);if(o)out.push(o);if(card.t==='item'&&itemPair(card.item)){const it=ITEM[card.item],k=itemEvoCost(card.item);out.push({t:`Fondi 2 ${it.n} ${RK[k.s].k} → ${RK[k.s+1].k}${S.gold<k.g?' · servono '+k.g+' oro':''}`,f:()=>{const r=doEvolveItem(card.item);toast(r?it.n+': ora '+RK[r.s].n:'Oro insufficiente')}})}if(card.t==='item')itemOffers(card.item).forEach(x=>{const key=x.h+'.'+x.k;if(!best[key]||x.v>best[key].v)best[key]=x})});return out.concat(Object.values(best).sort((a,b)=>b.v-a.v).slice(0,4))}
function offersHTML(list,pre){return list.length?`<div class="offers"><b>Puoi migliorare la squadra</b>${list.map((o,i)=>`<button type="button" class="btn2 wide" data-offer="${pre}${i}">${esc(o.t)}</button>`).join('')}</div>`:''}
function bindOffers(root,list,pre,after){root.querySelectorAll('[data-offer^="'+pre+'"]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const o=list[+b.dataset.offer.slice(pre.length)];o.f();b.disabled=true;b.textContent='✓ '+o.t;if(after)after()})}
/* vecchi salvataggi: le copie accumulate diventano carte nell'album; ogni personaggio posseduto ha almeno la sua carta */
HEROES.forEach(h=>{const st=S.heroes[h.id],c=ensureC();if(st.dup){c.cards['h:'+h.id]=(c.cards['h:'+h.id]||0)+st.dup;st.dup=0}if(owned(h)&&!c.cards['h:'+h.id]&&!(st.rk||[]).some(n=>n>0))c.cards['h:'+h.id]=1});save();
/* Immersiva (x:) e Corona (c:) non esistono più: fino al 31/12/2026 uscivano ancora dal Desiderio di Splendore senza servire a niente.
   A ogni avvio (anche dopo un salvataggio ripreso dal cloud) quelle rimaste diventano copie Comuni: 3 e 6 */
(()=>{const c=ensureC().cards;let n=0;Object.keys(c).forEach(k=>{const m=/^([xc]):(.+)$/.exec(k);if(!m)return;const v=(c[k]||0)*(m[1]==='x'?3:6);delete c[k];if(v&&HERO[m[2]]){c['h:'+m[2]]=(c['h:'+m[2]]||0)+v;n+=v}});
 if(n){save();setTimeout(()=>toast('Vecchie carte Corona e Immersiva cambiate in '+n+' copie Comuni: ora si possono fondere'),2500)}})();
/* passaggio alle rarità (una volta): l'evoluzione raggiunta diventa la rarità (E2 → NC … E7 → L),
*/
if(!S.rk2){HEROES.forEach(h=>{const st=S.heroes[h.id],c=ensureC();st.rk=st.rk||[0,0,0,0,0,0,0,0];st.rkv=st.rkv||[0,0,0,0,0,0,0,0];
  const e=Math.min(6,st.ev||0);if(e>0&&owned(h)){st.rk[e]=1;c.cards['h:'+h.id]=Math.max(0,(c.cards['h:'+h.id]||0)-1)}st.ev=0;
  if(st.ver==='x'||st.ver==='c')st.ver='h'});S.inv.forEach(x=>{if((x.s||0)>RKMAX)x.s=RKMAX});S.rk2=1;save()}
/* reclute entrate oltre il tetto della loro rarità (prima prendevano il livello medio della squadra): si riportano al tetto (Comune = 30) */
if(!S.lvcap1){HEROES.forEach(h=>{const st=S.heroes[h.id];if(owned(h)&&st.lv>RCAP[hrk(h)]){st.lv=RCAP[hrk(h)];st.exp=0}});S.lvcap1=1;save()}
/* ---- animazione di evoluzione ---- */
/* ---- dettaglio carta personaggio, con il tasto Evolvi ---- */
function heroCardFace(h,v){return cardHTML(h,v==='v'?'v':'h')}
/* scala delle rarità di una linea: copie per rarità e tasti per fondere */
function fuseHTML(h,line){const a=rkCounts(h,line),top=rkOf(h,line);
 return`<div class="fuse"><div class="fuh"><b>Rarità ${RK[top].n}</b><span class="note">Tetto livello ${RCAP[top]} · statistiche ×${RKM[top]}</span></div>
 <div class="fus">${RK.map((x,r)=>`<div class="fur${a[r]?' on':''}" style="--nc:${x.c}"><span class="rkb">${x.k}</span><b>×${a[r]}</b>${r<RKMAX?`<button type="button" class="btn2 fub${a[r]>=FUSN(r)?' ready':''}" data-fuse="${line}${r}"${canFuse(h,line,r)?'':' disabled'}>${FUSN(r)} → ${RK[r+1].k}<small>${a[r]>=FUSN(r)&&S.gold<FUSG[r+1]?'mancano '+(FUSG[r+1]-S.gold).toLocaleString('it-IT')+' oro':FUSG[r+1].toLocaleString('it-IT')+' oro'}</small></button>`:''}</div>`).join('')}</div>
 <button type="button" class="btn wide" data-fuseall="${line}"${a.some((n,r)=>canFuse(h,line,r))?'':' disabled'}>Fondi tutto quello che si può</button>
 <p class="note">Due carte di ${esc(h.name)} con la stessa rarità diventano una carta della rarità successiva (tre per l'ultima fusione). In campo va sempre la più rara.</p></div>`}
async function fuseGo(h,line,r,after){const done=[];
 if(r==='all'){let go=1;while(go){go=0;for(let k=0;k<RKMAX;k++)if(canFuse(h,line,k)){doFuse(h,line,k);done.push(k);go=1;break}}}else if(doFuse(h,line,+r))done.push(+r);
 if(!done.length)return;const a=Math.min(...done),t=Math.max(...done)+1;closeModal();uiRefresh();
 /* si mostrano le carte che si fondono (rarità di partenza) e la carta che ne esce (rarità successiva) */
 await evoAnim(cardHTML(h,line,t),RK[t].n,`${done.length>1?done.length+' fusioni':'2 copie fuse'} · tetto livello ${RCAP[t]}`,{name:h.name,from:cardHTML(h,line,a),pair:1,col:RK[t].c,n:2,grade:Math.min(6,t),cl:CLP_H[Math.min(6,t)]});after()}
function bindFuse(root,h,after){root.querySelectorAll('[data-fuse]').forEach(b=>b.onclick=()=>fuseGo(h,b.dataset.fuse[0],b.dataset.fuse.slice(1),after));root.querySelectorAll('[data-fuseall]').forEach(b=>b.onclick=()=>fuseGo(h,b.dataset.fuseall,'all',after))}
/* scheda del personaggio (si apre toccandolo in Squadra › Personaggi o nell'album):
   carta, mossa suprema, livello (due pulsanti affiancati), costumi posseduti, fusione, ricordi, biografia.
   v = costume da mostrare in anteprima ('h' carta base, 'v' Variante 1, 'a' costume, 'x'/'n' Natalizia) */
function openHeroCard(id,v){const h=HERO[id],st=S.heroes[id];if(typeof cosSync==='function')cosSync();
 v=v==='n'?'x':v;const cur=typeof cosOf==='function'?cosOf(h)||'h':'h';if(!v||(v!=='h'&&!(typeof cosHas==='function'&&cosHas(h,v))))v=cur;
 const own=typeof COS_ORD!=='undefined'?COS_ORD.filter(k=>cosHas(h,k)):[];
 const art=v==='h'?null:cosArt(h,v);let card=cardHTML(h,'h');if(art)card=card.split(A[h.card]).join(art);
 const cap=lvCap(h),c1=st.lv<cap?lvGold(h):0,mx=st.lv<cap?lvMaxBuy(h):{n:0},disc=st.lv<=lvTopOwned()-10;
 const lvl=`<div class="hclv"><div class="hclvt">Liv. <b>${st.lv}</b><small>${st.lv>=cap?(cap<RCAP[hrk(h)]?'tetto del livello giocatore ('+cap+')':'massimo per la rarità ('+cap+'): fondi per salire'):'tetto '+cap}</small></div>
  ${st.lv<cap?`<div class="hclvb"><button type="button" class="btn2" id="hcTrain"${S.gold<c1?' disabled':''}>+1 livello · ${c1.toLocaleString('it-IT')} oro${disc?' <small>(metà prezzo)</small>':''}</button>${mx.n>1?`<button type="button" class="btn2" id="hcTrainMax">Fino al livello ${st.lv+mx.n} · ${mx.g.toLocaleString('it-IT')} oro</button>`:''}</div>`:''}</div>`;
 const cosb=own.length?`<div class="vers">${['h',...own].map(k=>{const on=k===cur,pv=k===v,pc=k==='h'?0:Math.round(COS[k].b*cosFasc(h)*100);return`<button type="button" class="vbtn${pv?' on':''}" data-v="${k}">${k==='h'?'Carta base':(typeof varIc==='function'?varIc({v:'v1',a:'cos',x:'xmas',k:'corsara',g:'gala'}[k],COS[k].ic):COS[k].ic)+' '+COS[k].n}<small>${k==='h'?RK[rkOf(h,'h')].k:'+'+pc+'%'}<b>${indOf(h,k).n}</b></small>${on?'<span class="vin">in campo</span>':''}</button>`}).join('')}</div>
  ${v!==cur?`<button type="button" class="btn wide" id="setcos">${v==='h'?'Togli il costume':'Indossa: '+COS[v].n}</button>`:''}`:'';
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><div class="cbig" id="czoom">${card}</div>
 <h2 style="margin:10px 0 0">${esc(h.name)}</h2><p class="note">${EL[h.el].n} · ${CLS[h.cls]}</p>${cosb}${potLine(h).replace(indHTML(h),indHTML(h,v))}${typeof varInfo==='function'?varInfo(h,v):supInfo(h)}
 ${lvl}${fuseHTML(h,'h')}${typeof ricordiHTML==='function'?ricordiHTML(h):''}${h.bio?`<p class="note hcbio">${esc(h.bio)}</p>`:''}`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 const after=()=>{openHeroCard(id,v);uiRefresh()};
 $('modalBox').querySelectorAll('.vbtn').forEach(b=>b.onclick=()=>openHeroCard(id,b.dataset.v));
 if($('setcos'))$('setcos').onclick=()=>{st.cos=v==='h'?'':v;save();toast(h.name+': '+(v==='h'?'carta base':COS[v].n)+' in campo');after()};
 const tr=mxx=>{const up=lvBuy(h,mxx);if(!up)return;save();setGold();toast(h.name+' sale al livello '+st.lv+'!');after()};
 if($('hcTrain'))$('hcTrain').onclick=()=>tr(false);if($('hcTrainMax'))$('hcTrainMax').onclick=()=>tr(true);
 $('czoom').onclick=()=>{const f=$('fs');f.innerHTML=`<img src="${art||baseArt(h)}" alt="${esc(h.name)}">`;f.classList.add('on')};
 bindFuse($('modalBox'),h,after)}
/* ---- oggetti in stile «inventario» dei giochi d'azione mobile: riquadri quadrati colorati per rarità ----
   una sola rarità, la stessa delle carte eroe (C → LMAX): colore di sfondo, bordo e stelline vengono dalla fusione.
   Il grado interno dell'oggetto (1-5) decide solo i valori di base e il prezzo: si mostra come «qualità» a parole, senza colori */
const GQ=[null,{n:'Semplice'},{n:'Buono'},{n:'Pregiato'},{n:'Prezioso'},{n:'Eccezionale'}];
function itemTile(id,o={}){const it=ITEM[id],b=o.u?S.inv.find(x=>x.u===o.u):itemBase(id),s=o.s!=null?o.s:b?b.s||0:!o.u&&S.iv&&S.iv[id]?S.iv[id]-1:0,art=ITEM_ART.has(id)&&!o.miss;
 return`<span class="itl nk nr${o.miss?0:s} g${it.g}${o.miss?' miss':''}${o.big?' big':''}" style="--nc:${RK[o.miss?0:s].c}"><span class="itl-in">${art?`<img src="${itemImg(id,s)}" alt="">`:icon(it.k)}</span>${!o.miss?rkLabel(s)+clsHex(it.cls||0)+`<span class="rst">${rkStars(s)}</span>`:''}${o.count&&!o.miss&&itemCopies(id)>0?`<span class="ccount">×${itemCopies(id)}</span>`:''}${o.miss?'<span class="itl-q">?</span>':''}${o.who?`<span class="itl-who">${esc(o.who)}</span>`:''}</span>`}
function itemAlbum(l){return`<div class="igrid">${l.map(x=>{const id=x.item,it=ITEM[id],own=hasCard(x);return own?`<button type="button" class="icell" data-c="${x.id}">${itemTile(id,{count:1})}<small>${esc(it.n)}</small></button>`:`<div class="icell">${itemTile(id,{miss:1})}<small>???</small></div>`}).join('')}</div>`}
/* ---- dettaglio oggetto ---- */
/* dopo una fusione o un cambio di equipaggiamento: ridisegna la pagina aperta sotto la scheda (album, squadra, zaino), senza perdere il punto di scorrimento */
function uiRefresh(){const on=v=>$('v-'+v)&&$('v-'+v).classList.contains('on'),a=appEl(),y=a.scrollTop;try{if(on('team'))renderTeam();else if(on('squad'))renderSquad();else if(on('shop'))renderShop();else if(on('summon'))renderBuste()}catch(e){console.error(e)}a.scrollTop=y}
function openItemCard(cid){const x=CARD[cid],id=x.item,it=ITEM[id],n=itemCopies(id),k=itemEvoCost(id),offers=itemOffers(id),q=GQ[it.g];
 const best=k.b?invItem(k.b.u):null,by=k.b&&equippedBy(k.b.u),cur=best||it;
 const bs=k.b?k.b.s||0:0,chips=RK.map((x,i)=>`<span class="${k.b&&bs>=i?'on':''}" style="--nc:${x.c}">${x.k}<small>×${ISTAR[i]}</small></span>`).join('');
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button>
 <div class="idet" style="--q:${RK[k.b?k.b.s||0:0].c}"><div class="idh"><b>${esc(it.n)}</b><span>${RK[k.b?k.b.s||0:0].n} · ${CLS[it.cls]}</span></div>
 <div class="idb"><div id="czoom">${itemTile(id,{big:1})}</div><div class="ids">
  <div class="ist"><span>${it.atk?'Attacco':'Salute'}</span><b>+${it.atk?cur.atk:cur.hp}</b></div>
  <div class="ist"><span>Possedute</span><b>${n}</b></div>
  ${by?`<div class="ist"><span>Su</span><b>${esc(by.name)}</b></div>`:''}
  <div class="iabl">${chips}</div></div></div>
 ${n?`<div class="icop"><small>Copie libere</small><div>${RK.map((x,r)=>[x,S.inv.filter(y=>y.id===id&&(y.s||0)===r&&!equippedBy(y.u)).length]).filter(z=>z[1]).map(z=>`<span style="--nc:${z[0].c}"><b>${z[0].k}</b>×${z[1]}</span>`).join('')||'<em>nessuna</em>'}</div>${(L=>L.length?`<small>Indossate <em>escluse da «Fondi tutte»</em></small><div>${L.map(([y,h])=>`<span class="eq" style="--nc:${RK[y.s||0].c}"><img src="${heroChibi(h)}" alt=""><b>${RK[y.s||0].k}</b>${esc(h.name)}</span>`).join('')}</div>`:'')(S.inv.filter(y=>y.id===id).map(y=>[y,equippedBy(y.u)]).filter(z=>z[1]).sort((a,b)=>(b[0].s||0)-(a[0].s||0)))}</div>`:''}
 ${k.p?`<div class="evbar"><i style="width:100%"></i><span>Coppia pronta: 2 × ${RK[k.s].k} → ${RK[k.s+1].k}</span></div>
 <button type="button" class="btn wide evbtn" id="evgo"${canEvolveItem(id)?'':' disabled'}>Fondi 2 copie ${RK[k.s].k} →  ${RK[k.s+1].k} · ${k.g.toLocaleString('it-IT')} oro</button>${S.gold<k.g?`<p class="dwarn">Mancano ${(k.g-S.gold).toLocaleString('it-IT')} oro per fondere.</p>`:''}${equippedBy(k.p.keep.u)?`<p class="note">Il risultato resta equipaggiato su ${esc(equippedBy(k.p.keep.u).name)}.</p>`:''}`
 :k.b&&(k.b.s||0)<itemMaxRk(id)?`<div class="evbar"><i style="width:50%"></i><span>Serve un'altra copia ${RK[k.b.s||0].k} per fondere</span></div>`:k.b?'<p class="note">Rarità massima raggiunta.</p>':'<p class="note">Non ne hai più copie, ma resta nell\'album. Per riaverlo: Bottega, battaglie o buste.</p>'}
 ${(P=>P.n>1||(P.n===1&&k.p&&equippedBy(k.p.keep.u))?`<button type="button" class="btn wide evall" id="evall">Fondi tutte le libere<small>${P.n} ${P.n===1?'fusione':'fusioni'} · fino a ${RK[P.hi].k} · ${P.g.toLocaleString('it-IT')} oro</small></button>`:'')(itemAllPlan(id))}
 ${offers.slice(0,2).map((o,i)=>`<button type="button" class="btn2 wide sm2" data-offer="i${i}">${esc(o.t)}</button>`).join('')}
 <p class="note inote">Propria classe 100%, altre 50% · Buste: ${x.pack.map(p=>PACKS.find(q=>q.id===p).n.replace('Busta ','')).join(', ')} · ${UIC.ric} ${PTS_COST[x.r]}</p></div>`;
 $('modal').classList.add('on','big','itemd');$('cls').onclick=closeModal;bindOffers($('modalBox'),offers,'i',()=>{uiRefresh();setTimeout(()=>{if($('modal').classList.contains('itemd'))openItemCard(cid)},500)});
 $('czoom').onclick=()=>{if(!ITEM_ART.has(id))return;const f=$('fs');f.innerHTML=`<img src="${itemImg(id,k.b?k.b.s||0:0)}" alt="${esc(it.n)}">`;f.classList.add('on')};
 if($('evall'))$('evall').onclick=async()=>{const r=itemFuseAll(id);if(!r)return;closeModal();uiRefresh();await evoAnim(itemTile(id,{s:r.hi,big:1}),RK[r.hi].n,(r.n===1?'1 fusione':r.n+' fusioni')+' · statistiche ×'+String(ISTAR[r.hi]).replace('.',','),{name:it.n,from:itemTile(id,{s:r.lo,big:1}),pair:1,col:RK[r.hi].c,item:1,grade:Math.min(6,r.hi),cl:r.cl});openItemCard(cid)};
 if($('evgo'))$('evgo').onclick=async()=>{const k0=itemEvoCost(id),fr=itemTile(id,{u:k0.p.keep.u,big:1});const r=doEvolveItem(id);if(!r)return;const ns=r.s,w=equippedBy(r.u);closeModal();uiRefresh();await evoAnim(itemTile(id,{u:r.u,big:1}),RK[ns].n,'Statistiche ×'+String(ISTAR[ns]).replace('.',',')+(w?' · su '+w.name:' · 2 copie fuse'),{name:it.n,from:fr,pair:1,col:RK[ns].c,n:2,item:1,grade:Math.min(6,ns),cl:CLP_I[Math.min(CLP_I.length-1,ns)]});openItemCard(cid)}}
