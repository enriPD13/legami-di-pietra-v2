
/* ================= BUSTE E COLLEZIONE =================
   Meccanica di acquisizione ispirata ai giochi di carte digitali a buste:
   - 1 busta gratuita ogni 12 ore, massimo 2 accumulate; le Clessidre tolgono 1 ora ciascuna
   - 5 carte per busta: carte 1-3 sempre ◆, carte 4 e 5 con probabilità crescenti; 0,05% di busta rara (solo ★ e oltre)
   - 5 Punti Busta per ogni busta aperta, da scambiare con una carta precisa
   - Scelta del Destino: si sceglie 1 carta coperta tra le 5 di una busta aperta da un altro collezionista,
     consumando energia (max 5, 1 ogni 12 ore) in base alla carta più rara
   - Missioni giornaliere: vedi missioni.js (10 missioni al giorno, 5 forzieri)
   Grafica, nomi e carte sono tutti di questo gioco. */
const RAR=[null,{s:'◆',n:'Comune'},{s:'◆◆',n:'Non comune'},{s:'◆◆◆',n:'Rara'},{s:'◆◆◆◆',n:'Rarissima'},{s:'★',n:'Illustrazione'},{s:'★★',n:'Illustrazione speciale'},{s:'★★★',n:'Immersiva'},{s:'♛',n:'Corona'}];
const PTS_COST={1:35,2:70,3:150,4:500,5:400,6:1250,7:1500,8:2500};
const WP_COST=r=>r<=2?1:r===3?2:r<=5?3:r===6?4:5;
/* probabilità per slot (in %), carte 4 e 5; la busta rara usa RARE_P per tutte e 5 */
const SLOT4={2:90,3:5,4:1.666,5:2.572,6:.5,7:.222,8:.04},SLOT5={2:60,3:20,4:6.664,5:10.288,6:2,7:.888,8:.16},RARE_P={5:40,6:50,7:5,8:5};
const PACKS=[
 {id:'valle',n:'Busta della Valle',d:'Mostri della Valle, del Vulcano e delle Isole del Cielo',img:'bg_map.jpg',c1:'#2a8a4a',c2:'#ffd36a'},
 {id:'antichi',n:'Busta dei Portali Antichi',d:'Roma, Egitto, Grecia e Giappone feudale',img:'map_roma.jpg',c1:'#a0582a',c2:'#ffe7a8'},
 {id:'futuri',n:'Busta dei Portali Futuri',d:'Hoshizora, Eroi, Neon e Stazione Aurora',img:'map_neon.jpg',c1:'#5a2aa0',c2:'#6ad0ff'}];
const PACK_WORLD={valle:[1,2,3],antichi:['roma','egitto','grecia','sengoku'],futuri:['anime','heroes','neon','orbit']};
/* ---- elenco carte ---- */
const CARDS=[];const CARD={};
function addCard(c){CARDS.push(c);CARD[c.id]=c}
(()=>{const mobsByCh={};STAGES.forEach(s=>s.waves.flat().forEach(f=>{const e=EN[f.k];if(!e)return;(mobsByCh[s.ch]=mobsByCh[s.ch]||new Set()).add(f.k)}));
 const packOfCh=ch=>Object.keys(PACK_WORLD).find(p=>PACK_WORLD[p].includes(ch)||PACK_WORLD[p].some(w=>CHAPTERS[ch]&&CHAPTERS[ch].bg===w));
 const seen=new Set();
 Object.keys(CHAPTERS).map(Number).sort((a,b)=>a-b).forEach(ch=>{const p=packOfCh(ch);[...(mobsByCh[ch]||[])].forEach(k=>{if(seen.has(k))return;seen.add(k);const e=EN[k];
   addCard({id:'m:'+k,t:e.boss?'boss':'mob',r:e.boss?3:1,n:e.n,img:'img/spr_'+e.img+'.webp',pack:[p],ch,cat:'best'})})});
 ITEMS.forEach(it=>addCard({id:'i:'+it.id,t:'item',r:it.g<=2?2:it.g===3?3:4,n:it.n,item:it.id,img:ITEM_ART.has(it.id)?'img/item_'+it.id+'.jpg':null,pack:it.c?[]:['valle','antichi','futuri'],cat:'item'}));
 const HP={brace:'valle',silvana:'valle',aurea:'antichi',nerea:'futuri',bramante:'valle',cesare:'antichi',cleopatra:'antichi',elena:'antichi',tomoe:'antichi',kaori:'futuri',rancore:'futuri',vipra:'futuri',ix9:'futuri'};
 HEROES.forEach(h=>{addCard({id:'h:'+h.id,t:'hero',r:5,n:h.name,hero:h.id,img:A[h.card||h.chibi],pack:h.guest?[]:h.rc?['valle','antichi','futuri']:[HP[h.id]],cat:'hero'});});
 [['lumen','Gufo Lumen','valle'],['collezionista','Il Collezionista','antichi'],['gnocco','Gnocco','futuri']].forEach(([k,n,p])=>addCard({id:'p:'+k,t:'npc',r:6,n,img:'img/pt_'+k+'.jpg',pack:[p],cat:'spec'}))})();
/* le carte di un personaggio escono dalle buste solo dopo averlo reclutato nella storia */
const cardOk=c=>c.cat!=='off'&&(c.t!=='hero'||owned(HERO[c.hero]));
/* ---- stato ---- */
const H12=12*3600e3,H1=3600e3,DAYKEY=t=>new Date(t-6*H1).toISOString().slice(0,10);
function ensureC(){const n=Date.now();if(!S.cs)S.cs={cards:{},pts:0,pst:2*H12,pt:n,wst:5*H12,wt:n,hg:6,whg:12,wpUsed:{},dm:null,opened:0,firstFree:1};
 const c=S.cs;if(n>c.pt){c.pst=Math.min(2*H12,c.pst+(n-c.pt));c.pt=n}if(n>c.wt){c.wst=Math.min(5*H12,c.wst+(n-c.wt));c.wt=n}
 const dk=DAYKEY(n);if(!c.dm||c.dm.day!==dk)c.dm={day:dk,done:{login:1},claimed:0};return c}
function mission(k){const c=ensureC();if(!c.dm.done[k]){c.dm.done[k]=1;save()}}
const MISS=[['login','Accedi al gioco'],['open1','Apri 1 busta'],['open2','Apri 2 buste'],['wonder','Usa 1 Scelta del Destino'],['win','Vinci 1 livello']];
const fmtT=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/H1),m=Math.floor(ms%H1/60e3),s=Math.floor(ms%60e3/1e3);return`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`};
/* ---- estrazione ---- */
function rollR(tab,rng=Math.random){const tot=Object.values(tab).reduce((a,b)=>a+b,0);let x=rng()*tot;for(const[r,p]of Object.entries(tab)){x-=p;if(x<0)return+r}return+Object.keys(tab).pop()}
function pickCard(pack,r,rng=Math.random){const c0=pickCard0(pack,r,rng);/* dal capitolo 20 le copie delle 4 iniziali escono la metà delle volte: la carta viene ripescata tra le altre */
 if(c0&&c0.t==='hero'&&typeof STARTERS!=='undefined'&&STARTERS.includes(c0.hero)&&typeof starterSlow==='function'&&starterSlow()&&rng()<.5){const c1=pickCard0(pack,r,rng,1);if(c1)return c1}return c0}
function pickCard0(pack,r,rng,noSt){const okC=c=>cardOk(c)&&!(noSt&&c.t==='hero'&&STARTERS.includes(c.hero));let pool=CARDS.filter(c=>c.r===r&&c.pack.includes(pack)&&okC(c));if(!pool.length)pool=CARDS.filter(c=>c.r===r&&cardOk(c));if(!pool.length)pool=CARDS.filter(c=>c.r===Math.min(6,r)&&cardOk(c));if(!pool.length)pool=CARDS.filter(c=>c.r===5&&cardOk(c));return pool[Math.floor(rng()*pool.length)]}
function rollPack(pack,rng=Math.random){if(rng()<.0005)return{rare:1,cards:[0,1,2,3,4].map(()=>pickCard(pack,rollR(RARE_P,rng),rng))};
 return{rare:0,cards:[pickCard(pack,1,rng),pickCard(pack,1,rng),pickCard(pack,1,rng),pickCard(pack,rollR(SLOT4,rng),rng),pickCard(pack,rollR(SLOT5,rng),rng)]}}
function grant(card){const c=ensureC(),isNew=!c.cards[card.id];if(isNew&&typeof clPts==='function')clPts(1);c.cards[card.id]=(c.cards[card.id]||0)+1;let note='';
 if(card.t==='item'){S.inv.push({u:S.uid++,id:card.item});note='nell\'inventario'}
 if(card.t==='hero'){const h=HEROES.find(x=>x.id===card.hero);if(h){note=`${h.name}: +1 copia Comune${card.id[0]==='v'?' della Variante':''} da fondere`}}
 return{isNew,note}}
/* ---- disegno carta ---- */
/* Bestiario: sulla carta va l'illustrazione del nemico (img/ill_*.jpg, 921 su 964); dove manca resta lo sprite. Nella carta grande lo sprite sta in un angolo */
const bestIll=x=>{if(x.t!=='mob'&&x.t!=='boss'||x.id.slice(0,2)!=='m:')return'';const e=EN[x.id.slice(2)];return e&&e.ill?`img/ill_${e.ill}.jpg`:''};
function cardFace(card,o={}){const ill=bestIll(card);const own=card.t==='item'?itemCopies(card.item):(ensureC().cards[card.id]||0);const hh=card.t==='hero'&&HERO[card.hero],ev=(hh&&owned(hh)?evCls(hev(hh)):'')+(card.t==='item'&&itemBase(card.item)&&itemBase(card.item).s?' is'+itemBase(card.item).s:'');const img=card.t==='item'&&!card.img?`<span class="ci-ico">${icon(ITEM[card.item].k)}</span>`:ill?`<span class="ci-img" style="background-image:url(${ill})">${o.small?'':`<i class="cspr" style="background-image:url(${card.img})"></i>`}</span>`:`<span class="ci-img${card.t==='mob'||card.t==='boss'?' spr':''}" style="background-image:url(${card.img})"></span>`;
 const isVar=/^[vankg]:/.test(card.id),rkx=o.rk!=null?o.rk:isVar?-1:card.t==='hero'&&hh?(o.count&&owned(hh)?rkOf(hh,card.id[0]==='v'?'v':'h'):0):card.t==='item'?(o.count&&itemBase(card.item)?itemBase(card.item).s||0:0):-1;
 return`<div class="cc r${isVar?7:card.r}${isVar?' fx-holo':card.fx?' fx-'+card.fx:''}${o.small?' sm':''}${rkx>=0?' nk nr'+rkx:ev}"${rkx>=0?` style="--nc:${RK[rkx].c}"`:''}>${img}<b class="cn">${esc(card.n)}</b>${rkx>=0?rkLabel(rkx)+`<span class="rst">${rkStars(rkx)}</span>`+(card.t==='hero'&&hh?clsHex(hh.cls,'cxh sm'):clsHex(ITEM[card.item]&&ITEM[card.item].cls||0,'cxh sm')):(isVar||(card.r>=5&&card.r<=7)?'':`<span class="cr">${RAR[card.r].s}</span>`)}${o.isNew?'<span class="cnew">NUOVA</span>':''}${o.count&&own>0?`<span class="ccount">×${own}</span>`:''}${hh&&owned(hh)&&hev(hh)?`<span class="cev">${EVN[hev(hh)]}</span>`:''}</div>`}
/* ---- schermata buste ---- */
let packSel=0,bTimer=null;
function renderBuste(){const pr=$('buste').querySelector('.pkrow'),psl=pr?pr.scrollLeft:null;if(PACKS[packSel]&&typeof packOpenOk==='function'&&!packOpenOk(PACKS[packSel]))packSel=0;const c=ensureC(),n=Date.now(),avail=Math.floor(c.pst/H12),next=avail>=2?0:H12-(c.pst%H12),wh=Math.floor(c.wst/H12),wnext=wh>=5?0:H12-(c.wst%H12),P=PACKS[packSel];
 const done=MISS.filter(([k])=>c.dm.done[k]).length;
 $('buste').innerHTML=`<div class="bres"><span title="Clessidre d'oro: buste">${UIC.hgG} ${c.hg}</span><span title="Clessidre d'argento: Scelta del Destino">${UIC.hgS} ${c.whg}</span><span title="Frammenti di ricordo">${UIC.ric} ${typeof spxS==='function'?spxS().fr:0}</span></div>
 <div class="pkrow">${PACKS.map((p,i)=>[p,i]).filter(([p])=>typeof packOpenOk!=='function'||packOpenOk(p)).sort((x,y)=>(y[0].c||0)-(x[0].c||0)||x[1]-y[1]).map(([p,i])=>`<button type="button" class="pk${i===packSel?' sel':''}${p.tri?' pkx':''}" data-i="${i}" style="--c1:${p.c1};--c2:${p.c2};--img:url(img/${p.img})">${p.tri?`<span class="pkart${p.trs?' trs':''}">${p.tri.map((u,k)=>`<i class="tri t${k}"><u style="background-image:url(${u})"></u></i>`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L50 56L100 0M50 56L50 100"/></svg></span>`:'<span class="pkart"></span>'}<b>${esc(p.n)}</b></button>`).join('')}</div>
 <p class="note pkd">${esc(P.d)} · si possono trovare anche equipaggiamenti ed eroine.</p>
 <div class="stam"><div class="sbar"><i style="width:${Math.min(100,c.pst/(2*H12)*100)}%"></i><span class="tick"></span></div><div class="stxt"><b>${avail} / 2</b> buste pronte${next?` · prossima tra <b id="bt1">${fmtT(next)}</b>`:''}</div></div>
 <div class="row2"><button type="button" class="btn" id="openPk"${avail<1?' disabled':''}>Apri ${esc(P.n.replace('Busta ','busta '))}</button>${avail<1?`<button type="button" class="btn2" id="useHg"${c.hg<1?' disabled':''}>Usa clessidre</button>`:''}</div>
 <div class="row2"><button type="button" class="btn2" id="ptsX">Scambia carte ${UIC.ric}</button><button type="button" class="btn2" id="rates">Probabilità</button></div>
 <h3 class="sub">Scelta del Destino <span class="hearts">${'♥'.repeat(wh)}${'♡'.repeat(5-wh)}</span></h3>
 ${wh<5?`<div class="row2"><button type="button" class="btn2" id="useWhg"${c.whg<1?' disabled':''}>${UIC.hgS} Usa clessidre d'argento (${c.whg})</button></div>`:''}<p class="note">${wnext?`Prossimo cuore tra <b id="bt2">${fmtT(wnext)}</b> · `:''}Buste aperte da altri collezionisti: le 5 carte vengono coperte e mescolate, tu ne scegli una.</p>
 <div class="wplist">${wpOffers().map(o=>{const used=c.wpUsed[o.id],cost=WP_COST(Math.max(...o.cards.map(x=>x.r)));return`<button type="button" class="wp${used?' used':''}" data-w="${o.id}"${used?' disabled':''}><span class="wph"><b>${esc(o.who)}</b><span>${used?'scelta fatta':'♥'.repeat(cost)}</span></span><span class="wpc">${o.cards.map(x=>cardFace(x,{small:1})).join('')}</span></button>`}).join('')}</div>
 <button type="button" class="btn2 wide" id="dmOpen">Missioni del giorno ›</button>`;
 $('buste').querySelectorAll('.pk').forEach(b=>b.onclick=()=>{packSel=+b.dataset.i;renderBuste()});
 $('openPk').onclick=()=>openPack(packSel);if($('useHg'))$('useHg').onclick=()=>useHourglass('pack');if($('useWhg'))$('useWhg').onclick=()=>useHourglass('wish');
 /* la fila delle buste resta dove l'avevi lasciata; alla prima apertura mostra quella selezionata */
 {const r2=$('buste').querySelector('.pkrow');if(r2){if(psl!=null)r2.scrollLeft=psl;else{const sb=r2.querySelector('.pk.sel');if(sb)r2.scrollLeft=Math.max(0,sb.offsetLeft-(r2.clientWidth-sb.offsetWidth)/2)}}}
 $('ptsX').onclick=ptsExchange;$('rates').onclick=showRates;
 $('buste').querySelectorAll('.wp:not(.used)').forEach(b=>b.onclick=()=>wonderPick(b.dataset.w));
 $('dmOpen').onclick=()=>openQuests();
 clearInterval(bTimer);bTimer=setInterval(()=>{if(!$('v-summon').classList.contains('on')){clearInterval(bTimer);return}const c2=ensureC();if(Math.floor(c2.pst/H12)!==avail||Math.floor(c2.wst/H12)!==wh){renderBuste();return}
  if($('bt1'))$('bt1').textContent=fmtT(H12-(c2.pst%H12));if($('bt2'))$('bt2').textContent=fmtT(H12-(c2.wst%H12))},1000)}
/* clessidre d'oro: −1 ora sull'attesa della busta (fino alla busta successiva);
   clessidre d'argento: −3 ore sulla ricarica dei cuori della Scelta del Destino, fino a riempire tutti e 5 i cuori; con 5 cuori pieni non si usano */
const WHG_H=3;
function useHourglass(kind){const c=ensureC(),isP=kind==='pack',have=isP?c.hg:c.whg,step=isP?H1:WHG_H*H1,need=isP?Math.ceil((H12-(c.pst%H12))/H1):Math.ceil((5*H12-c.wst)/step),use=Math.min(have,Math.max(0,need));
 if(!isP&&c.wst>=5*H12){toast('Hai già 5 cuori pieni');return}
 $('modalBox').innerHTML=`<h2>${isP?UIC.hgG+' Clessidre d\'oro':UIC.hgS+' Clessidre d\'argento'}</h2><p>${isP?`Ogni clessidra toglie 1 ora all'attesa della busta. Mancano circa ${need} ore: puoi usarne fino a ${use}.`:`Ogni clessidra toglie ${WHG_H} ore alla ricarica dei cuori. Per riempire tutti e 5 i cuori ne servono ${need}: puoi usarne fino a ${use}.`}</p><div class="qty"><button type="button" class="btn2" id="qm">−</button><b id="qv">${use}</b><button type="button" class="btn2" id="qp">+</button></div><p class="note" id="qinfo"></p><div class="row2"><button type="button" class="btn2" id="cls">Annulla</button><button type="button" class="btn" id="qok"${use<1?' disabled':''}>Usa</button></div>`;
 $('modal').classList.add('on');let q=use;const upd=()=>{$('qv').textContent=q;if(!isP)$('qinfo').textContent=`Cuori dopo l'uso: ${Math.floor(Math.min(5*H12,c.wst+q*step)/H12)} / 5`};upd();$('qm').onclick=()=>{q=Math.max(1,q-1);upd()};$('qp').onclick=()=>{q=Math.min(use,q+1);upd()};$('cls').onclick=closeModal;
 $('qok').onclick=()=>{if(isP){c.hg-=q;c.pst=Math.min(2*H12,c.pst+q*H1)}else{c.whg-=q;c.wst=Math.min(5*H12,c.wst+q*step)}save();closeModal();renderBuste()}}
/* ---- Scelta del Destino: buste simulate di altri collezionisti, nuove ogni 3 ore, valide 24 ore ---- */
const WHO=['Marta_PD','Lucciola88','Giulio.Spadone','NonnaRuna','Ciro_il_Mago','Elfa_di_Vigonza','Pietrolino','Saetta_92','Bea_Cristallo','Il_Gatto_Arciere','Tobia_Neon','Sofi.Portali'];
function seeded(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function wpOffers(){const slot=Math.floor(Date.now()/(3*H1));const out=[];for(let i=0;i<8&&out.length<6;i++){const sl=slot-i,rng=seeded(sl*97+13),pack=PACKS[Math.floor(rng()*3)].id,res=rollPack(pack,rng);
  if(res.cards.every(x=>x.r<=2)&&rng()<.5){const r=rng();res.cards[4]=pickCard(pack,r<.6?3:r<.9?4:5,rng)}
  out.push({id:'w'+sl,who:WHO[Math.floor(rng()*WHO.length)],cards:res.cards})}return out}
function wonderPick(id){const c=ensureC(),o=wpOffers().find(x=>x.id===id);if(!o||c.wpUsed[id])return;const cost=WP_COST(Math.max(...o.cards.map(x=>x.r)));
 if(c.wst<cost*H12){$('modalBox').innerHTML=`<h2>Cuori insufficienti</h2><p>Questa scelta costa ${'♥'.repeat(cost)}. Ne hai ${Math.floor(c.wst/H12)}.</p><div class="row2"><button type="button" class="btn2" id="cls">Chiudi</button><button type="button" class="btn" id="wh"${c.whg<1?' disabled':''}>Usa clessidre ⌛ (${c.whg})</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal;$('wh').onclick=()=>{closeModal();useHourglass('wonder')};return}
 c.wst-=cost*H12;c.wpUsed[id]=1;Object.keys(c.wpUsed).forEach(k=>{if(+k.slice(1)<Math.floor(Date.now()/(3*H1))-8)delete c.wpUsed[k]});save();
 const order=o.cards.map((x,i)=>i).sort(()=>Math.random()-.5),ov=$('pkov');
 ov.innerHTML=`<div class="wpg"><p class="hint">Le carte di ${esc(o.who)}…</p><div class="wpgrid">${o.cards.map((x,i)=>`<div class="wpcard" data-i="${i}" style="--x:${i%3};--y:${Math.floor(i/3)}"><div class="wpin"><div class="wpf">${cardFace(x)}</div><div class="wpb"></div></div></div>`).join('')}</div></div>`;ov.classList.add('on');
 const els=[...ov.querySelectorAll('.wpcard')];
 setTimeout(()=>{els.forEach(e=>e.classList.add('down'));ov.querySelector('.hint').textContent='Mescolo…'},1400);
 setTimeout(()=>{els.forEach((e,i)=>{e.style.setProperty('--x',1);e.style.setProperty('--y',.5)})},2100);
 setTimeout(()=>{els.forEach((e,i)=>{const p=order[i];e.style.setProperty('--x',p%3);e.style.setProperty('--y',Math.floor(p/3))});ov.querySelector('.hint').textContent='Scegli una carta';
  els.forEach(e=>e.onclick=()=>{if(ov.dataset.done)return;ov.dataset.done=1;const card=o.cards[+e.dataset.i],g=grant(card);mission('wonder');save();e.classList.remove('down');e.classList.add('chosen');
   setTimeout(()=>els.forEach(x=>x.classList.remove('down')),900);
   setTimeout(()=>{ov.querySelector('.hint').innerHTML=`Hai preso <b>${esc(card.n)}</b>${g.isNew?' · NUOVA':''}${g.note?' · '+esc(g.note):''}<br><button type="button" class="btn" id="wpok">OK</button>`;$('wpok').onclick=e2=>{e2.stopPropagation();ov.classList.remove('on');ov.innerHTML='';delete ov.dataset.done;renderBuste()}},1300)})},2900)}
/* ---- scambio punti ---- */
function ptsExchange(){const c=ensureC(),P=PACKS[packSel],list=CARDS.filter(x=>x.pack.includes(P.id)&&x.cat==='best'&&cardOk(x)).sort((a,b)=>b.r-a.r);
 $('modalBox').innerHTML=`<h2>Scambio carte · ${esc(P.n)}</h2><p class="note">Hai ${UIC.ric} ${spxS().fr} Frammenti di ricordo. Ogni busta aperta ne dà 5; altri arrivano dai doppioni di Speciali e Bestiario.</p><div class="xgrid">${list.map(x=>`<button type="button" class="xc" data-id="${x.id}"${spxS().fr<PTS_COST[x.r]?' disabled':''}>${cardFace(x,{small:1,count:1})}<span>${UIC.ric} ${PTS_COST[x.r]}</span></button>`).join('')}</div><button type="button" class="btn" id="cls" style="margin-top:12px;width:100%">Chiudi</button>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('modalBox').querySelectorAll('.xc').forEach(b=>b.onclick=()=>{const x=CARD[b.dataset.id],cost=PTS_COST[x.r],X=spxS();if(X.fr<cost)return;X.fr-=cost;const g=grant(x);save();toast(`${x.n}${g.isNew?' (nuova)':''}`);ptsExchange()})}
function showRates(){const row=(t,r)=>`<tr><td>${RAR[r].s}</td><td>${t[r]!=null?t[r]+'%':'—'}</td></tr>`;
 $('modalBox').innerHTML=`<h2>Probabilità</h2><p class="note">Carte 1–3: sempre ◆. Busta rara (0,05%): tutte e 5 le carte ★ o superiori. Busta leggendaria (0,3%): la quinta carta è una ✦ Variante 1.</p><div class="rtab"><table><caption>Carta 4</caption>${[2,3,4,5,6,7,8].map(r=>row(SLOT4,r)).join('')}</table><table><caption>Carta 5</caption>${[2,3,4,5,6,7,8].map(r=>row(SLOT5,r)).join('')}</table><table><caption>Busta rara</caption>${[5,6,7,8].map(r=>row(RARE_P,r)).join('')}</table></div><p class="note">Scelta del Destino: costo in cuori secondo la carta più rara (◆–◆◆ 1, ◆◆◆ 2, ◆◆◆◆/★ 3, ★★ 4, ★★★/♛ 5).</p><button type="button" class="btn" id="cls" style="width:100%">Chiudi</button>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal}
/* ---- album: categorie extra ---- */
const ACAT=[['hero','Eroine'],['spec','Speciali'],['best','Bestiario'],['item','Oggetti']];let albCat='hero';
/* un oggetto conta come posseduto anche se è arrivato da negozio o battaglia */
const hasCard=x=>(ensureC().cards[x.id]||0)>0||(x.t==='item'&&(itemCopies(x.item)>0||!!(S.iv&&S.iv[x.item])))||(x.t==='hero'&&HERO[x.hero]&&owned(HERO[x.hero])&&(x.id[0]==='h'||(x.id[0]==='v'&&rkCounts(HERO[x.hero],'v').some(n=>n>0))));
function renderAlbumTabs(){const c=ensureC();return`<div class="tabs atabs">${ACAT.map(([k,n])=>{const all=CARDS.filter(x=>x.cat===k),own=all.filter(hasCard).length;return`<button type="button" data-a="${k}" aria-pressed="${albCat===k}">${n} <small>${k==='hero'?'':own+'/'+all.length}</small></button>`}).join('')}</div>`}
function renderAlbumCards(cat){const c=ensureC(),list=CARDS.filter(x=>x.cat===cat);
 const groups=cat==='best'?Object.keys(CHAPTERS).map(Number).map(ch=>[CHAPTERS[ch].n,list.filter(x=>x.ch===ch)]):cat==='item'?[...Object.keys(GWORLD).map(Number).map(w=>[`Mondo ${w} · ${(w<=3?CHAPTERS[w]:BCH['B'+w]||CHAPTERS[w]).n}`,list.filter(x=>ITEM[x.item].w===w)]),...Object.keys(CHAPTERS).map(Number).filter(c=>c>=4&&(c===4||doneCh(c-1))).map(c=>[CHAPTERS[c].n,list.filter(x=>ITEM[x.item].c===c)])]:[[cat==='v1'?'✦ Variante 1 · solo eventi rari':'Carte speciali',list]];
 return groups.filter(g=>g[1].length).map(([n,l],gi)=>`<div class="alb"><h3><i style="background:#e8b85a"></i>${esc(n)}<span>${l.filter(hasCard).length} / ${l.length}</span></h3>${cat==='item'?itemAlbum(l):`<div class="albgrid cgrid">${l.map(x=>hasCard(x)?`<button type="button" class="cfig" data-c="${x.id}">${cardFace(x,{small:1,count:1})}</button>`:`<div class="cfig miss"><div class="cc sm miss"><span class="ci-img">?</span><span class="cr">${RAR[x.r].s}</span></div></div>`).join('')}</div>`}</div>`).join('')}
function openCard(id){const x=CARD[id],c=ensureC();if(x.t==='hero'&&owned(HERO[x.hero]))return openHeroCard(x.hero,id[0]);if(x.t==='item')return openItemCard(id);
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><div class="cbig" id="czoom">${cardFace(x)}</div><h2 style="margin:10px 0 0">${esc(x.n)}</h2><p class="note">${RAR[x.r].s} ${RAR[x.r].n} · possedute: ${c.cards[id]||0}${x.t==='item'?` · ${CLS[ITEM[x.item].cls]} · ${ITEM[x.item].atk?'ATK +'+ITEM[x.item].atk:'HP +'+ITEM[x.item].hp}`:''}</p><p class="note">Si trova in: ${x.pack.map(p=>PACKS.find(q=>q.id===p).n).join(', ')} · scambio ◈ ${PTS_COST[x.r]}</p>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('czoom').onclick=()=>{if(!x.img)return;const f=$('fs');f.innerHTML=`<img src="${bestIll(x)||x.img}" alt="${esc(x.n)}">`;f.classList.add('on')}}

/* ===== NEGOZIO DELLA SETTIMANA =====
   Ogni lunedì la merce cambia: oggetti e carte dei mondi già sbloccati (capitoli raggiunti, mondi base e bonus aperti),
   con più peso ai capitoli più recenti. Ogni offerta si compra più volte secondo la rarità (SHOP_STOCK); rarità con le probabilità SHOP_RW, da UR in su rare.
   - 18 oggetti dei set dei capitoli (o dei mondi), rango C 70% · NC 22% · R 8%; prezzo = prezzo base × 2^rango × (1 + 0,1 × rango);
   - 8 carte personaggio dei tuoi eroi e reclute (metà dei titolari), rarità C 50% · NC 28% · R 14% · SR 6% · UR 2%;
     prezzo = copie equivalenti (2^rarità) × 3 livelli d'oro del capitolo raggiunto + le fusioni risparmiate, +10%;
   - 6 carte da collezione (nemici, boss, personaggi) dei mondi aperti, 1-3 livelli d'oro secondo la rarità.
   I prezzi seguono l'oro del capitolo raggiunto: crescono con la storia restando in proporzione alle entrate. */
/* quante volte si può comprare un'offerta, per rarità (C … LMAX) e probabilità di trovarla: da UR in su è rara */
const SHOP_STOCK=[10,8,6,4,2,1,1,1],SHOP_RW=[40,28,18,9,3.5,1.2,.25,.05];
const shopWeek=()=>Math.floor((Date.now()/864e5+3)/7);
const shopChs=()=>Object.keys(CHAPTERS).map(Number).filter(c=>c>=4&&c<=104&&(c===4?chDone(3):chDone(c-1)));
function shopHeroPrice(r){const G=goldRef();let f=0;for(let k=1;k<=r;k++)f+=Math.pow(2,r-k)*FUSG[k];return Math.round((Math.pow(2,r)*3*G+f)*1.1/50)*50}
function shopGen(){const w=shopWeek(),rng=seeded(w*7919+ (S.uid||1)%97),pick=a=>a[Math.floor(rng()*a.length)],wpick=(a,ws)=>{let t=ws.reduce((x,y)=>x+y,0),x=rng()*t;for(let i=0;i<a.length;i++){x-=ws[i];if(x<0)return a[i]}return a[a.length-1]};
 const chs=shopChs(),out=[],seen=new Set(),add=o=>{const k=o.t+o.id+'/'+(o.s??o.r??'');if(seen.has(k))return false;seen.add(k);out.push(o);return true};/* niente offerte doppie */
 /* oggetti */
 const wItems=ITEMS.filter(i=>i.w&&(i.w<=3?worldOpen(i.w):STAGES.some(x=>x.ch==='B'+i.w&&S.stars[x.id])));
 for(let k=0,n=0;n<18&&k<80;k++){let it;if(chs.length&&rng()<.85){const c=wpick(chs,chs.map((_,i)=>1+i*i/Math.max(1,chs.length)));const t=wpick([0,1,2,3],[50,30,15,5]);const l=ITEMS.filter(i=>i.c===c&&SETS[i.set]&&SETS[i.set].t===t);it=l.length?pick(l):null}
  if(!it&&wItems.length)it=pick(wItems);if(!it)continue;const sr=wpick([0,1,2,3,4,5,6,7],SHOP_RW);if(add({t:'i',id:it.id,s:sr,p:Math.round(it.price*Math.pow(2,sr)*(1+.1*sr)/50)*50}))n++}
 /* carte personaggio */
 const own=HEROES.filter(h=>owned(h)&&!h.guest),team=own.filter(h=>S.team.includes(h.id));
 for(let k=0,n=0;n<8&&k<60&&own.length;k++){const h=n%2===0&&team.length?pick(team):pick(own),r=wpick([0,1,2,3,4,5,6,7],SHOP_RW);if(add({t:'h',id:h.id,r,p:shopHeroPrice(r)}))n++}
 /* carte da collezione */
 const col=CARDS.filter(c=>(c.t==='mob'||c.t==='boss'||c.t==='npc')&&c.cat!=='off'&&(!c.ch||typeof c.ch!=='number'||c.ch<=3||chs.includes(c.ch)));
 for(let k=0,n=0;n<6&&k<60&&col.length;k++){const c=pick(col);if(add({t:'c',id:c.id,p:Math.round(goldRef()*(c.t==='boss'?3:c.t==='npc'?2:1)/50)*50}))n++}
 return{w,v:2,list:out,b:{}}}
function shopState(){if(!S.shop||S.shop.w!==shopWeek()||!S.shop.list||S.shop.v!==2){S.shop=shopGen();save()}return S.shop}
const shopLeft=(sh,i)=>{const o=sh.list[i];return Math.max(0,(o.t==='c'?SHOP_STOCK[0]:SHOP_STOCK[o.t==='i'?o.s||0:o.r||0])-(sh.b[i]||0))};
function shopBuy(i){const sh=shopState(),o=sh.list[i];if(!o||!shopLeft(sh,i)||S.gold<o.p)return;S.gold-=o.p;sh.b[i]=(sh.b[i]||0)+1;let msg='';
 if(o.t==='i'){S.inv.push({u:S.uid++,id:o.id,s:o.s||0});msg=ITEM[o.id].n}
 else if(o.t==='h'){const h=HERO[o.id];if(o.r===0){const cc=ensureC().cards;cc['h:'+h.id]=(cc['h:'+h.id]||0)+1}else{const a=rkCounts(h,'h');rkSet(h,'h',o.r,a[o.r]+1)}msg=h.name+' '+RK[o.r].k}
 else{const c=CARD[o.id];if(c)grant(c);msg=c?c.n:''}
 save();setGold();toast(msg+' acquistato');renderShop()}
function shopHTML(k){const sh=shopState(),days=7-((new Date().getDay()+6)%7);
 const row=(o,i)=>{const left=shopLeft(sh,i),tot=left+(sh.b[i]||0),sold=!left,can=!sold&&S.gold>=o.p;let bg='',fit='',col='#d6dde8',badge='',name='',sub='',ic='';
  if(o.t==='i'){const it=ITEM[o.id];col=RK[o.s||0].c;bg=ITEM_ART.has(o.id)?`img/item_${o.id}.jpg`:'';if(!bg)ic=`<span class="shic">${icon(it.k)}</span>`;badge=rkLabel(o.s||0)+clsHex(it.cls||0,'cxh sm');name=it.n;sub=`${CLS[it.cls]} · ${it.atk?'ATK +'+Math.round(it.atk*ISTAR[o.s||0]):'HP +'+Math.round(it.hp*ISTAR[o.s||0])}`}
  else if(o.t==='h'){const h=HERO[o.id];col=RK[o.r].c;bg=A[h.card]||A[h.chibi]||'';badge=rkLabel(o.r)+clsHex(h.cls,'cxh sm');name=h.name;sub=o.r?`vale ${Math.pow(2,o.r)} copie`:'1 copia'}
  else{const c=CARD[o.id];if(!c)return'';col=c.t==='boss'?'#ff9a1a':c.t==='npc'?'#c04bff':'#9fb4d0';{const e=c.id.startsWith('m:')&&EN[c.id.slice(2)];if(e&&e.ill){bg=`img/ill_${e.ill}.jpg`}else{bg=c.img;fit=' fit'}}/* illustrazione se c'è, altrimenti il chibi intero */name=c.n;{const C=chInfo(c.ch),nv=/^NV\d/.test(c.ch);sub=(c.cat==='spec'?'Speciali':'Bestiario')+(nv?' · Nave':C?' · '+chShort(C,c.ch):'')}/* dove finisce nell'album */sub+=(ensureC().cards[c.id]?'':' · nuova!')}
  return`<div class="shi${sold?' sold':''}${fit}${o.r>=7||o.s>=7?' lmax':''}" style="--nc:${col}${bg?`;--sbg:url(${bg})`:''}"><span class="shbg"></span>${ic}<span class="shtop">${badge}</span>
   <div class="shbot"><b>${esc(name)}</b><small>${sub}</small><span class="shq">${left} di ${tot}</span><button type="button" class="btn2" data-sb="${i}"${can?'':' disabled'}>${sold?'Esaurito':o.p.toLocaleString('it-IT')+' oro'}</button></div></div>`};
 const sec=(t,k)=>{const l=sh.list.map((o,i)=>[o,i]).filter(([o])=>o.t===k);return l.length?`<h3 class="shh">${t}</h3>${l.map(([o,i])=>row(o,i)).join('')}`:''};
 return`<p class="note shn">Merce della settimana · cambia tra ${days} ${days===1?'giorno':'giorni'}. Ogni carta si compra più volte: Comune 10, Non comune 8, Rara 6, Super rara 4, Ultra rara 2, dalla Mitica in su 1.</p>${k?sec({h:'Carte personaggio',i:'Equipaggiamento',c:'Carte da collezione'}[k],k):sec('Carte personaggio','h')+sec('Equipaggiamento','i')+sec('Carte da collezione','c')}`}
