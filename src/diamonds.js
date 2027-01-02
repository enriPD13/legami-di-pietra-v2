/* ================= DIAMANTI: la valuta rara =================
   Come nei giochi d'azione e di carte per smartphone ci sono due valute:
   - ORO, facile da ottenere a ogni vittoria: compra gli oggetti normali, allena, evolve, fonde.
   - DIAMANTI, pochi e guadagnati solo con traguardi: comprano cose rare e scorciatoie.
   Niente acquisti con soldi veri: i diamanti si guadagnano soltanto giocando. */
const DIA_GAIN={first:5,three:10,boss:30,chapter:50,recruit:20,daily:15};
const DIA_COST={revive:30,obsidian:150,pack:40,goldbag:50,offer:{4:120,5:220},copies:80,hourglass:50,whg:60};
/* risorse fisse della Bottega (non settimanali), con un limite al giorno che riparte a mezzanotte:
   energia (prezzo che raddoppia, come dalla finestra Energia), clessidre busta e Scelta, oro con i diamanti, diamanti con l'oro.
   Cambio volutamente sbilanciato: 1 💎 compra ~0,1 livelli d'oro, ma ne costa ~0,4 → i diamanti restano la valuta rara */
const SHOP_LIM={en:4,hg:3,whg:3,bag:3,dbuy:2},DBUY_N=20,dbuyGold=()=>Math.max(4000,Math.round(goldRef()*8/100)*100);
const OBS_PITY=10,SILVER_GOLD=2000;
/* forziere mitico: si paga con oro E diamanti, uno al giorno. Contiene un oggetto prezioso o eccezionale che arriva già
   di rarità R, SR o UR (risparmia 2-4 fusioni) e una carta eroe SR o UR di un titolare */
const MYTH_DIA=250,MYTH_LIM=1,mythGold=()=>Math.max(30000,Math.round(goldRef()*20/1000)*1000);
const dia=()=>{if(S.dia==null)S.dia=100;return S.dia};
function addDia(n){dia();S.dia+=n;setGold()}
function spendDia(n){if(dia()<n)return false;S.dia-=n;save();setGold();return true}
const dayKey=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function dshop(){const k=dayKey();if(!S.ds||S.ds.day!==k)S.ds={day:k,silver:0,bags:0,bought:{},pity:(S.ds&&S.ds.pity)||0};return S.ds}
/* capitolo più alto con almeno una vittoria: solo capitoli numerati (i livelli bonus e degli Inferi hanno id non numerici, che davano NaN e bloccavano il forziere d'argento) */
const maxCh=()=>Math.max(1,...STAGES.filter(s=>typeof s.ch==='number'&&S.stars[s.id]).map(s=>s.ch));
/* premi in diamanti alla vittoria: prima vittoria, prime 3 stelle, boss, capitolo completato a 3 stelle */
function diaRewards(prev,st){let n=0;const why=[];
 if(!prev){n+=DIA_GAIN.first;why.push('prima vittoria')}
 if(prev<3&&st===3){n+=DIA_GAIN.three;why.push('3 stelle')}
 if(!prev&&stage.boss){n+=DIA_GAIN.boss;why.push('boss')}
 const ch=stage.ch;S.chd=S.chd||{};if(!S.chd[ch]&&[1,2,3,4,5,6,7].every(i=>(S.stars[ch+'-'+i]||0)>=3)){S.chd[ch]=1;n+=DIA_GAIN.chapter;why.push('capitolo a 3 stelle')}
 if(n)addDia(n);return{n,why}}
/* rianimazione in battaglia: una sola volta per livello */
let revived=false;
function defeat(){if(revived||dia()<DIA_COST.revive){finish(0);return}
 const box=$('overIn');box.innerHTML=`<h2>Squadra a terra</h2><p class="note">Puoi rimetterla in piedi con metà della vita, una sola volta per livello.</p>
 <div class="row2"><button class="btn2" type="button" id="giveup">Arrenditi</button><button class="btn" type="button" id="revive">Rianima · ${DIA_COST.revive} 💎</button></div><p class="note">Hai ${dia()} 💎</p>`;
 $('over').classList.add('on');
 $('giveup').onclick=()=>{$('over').classList.remove('on');finish(0)};
 $('revive').onclick=()=>{if(!spendDia(DIA_COST.revive))return;revived=true;$('over').classList.remove('on');team.hp=Math.round(team.max*.5);TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#8dffb0',16,4));float(150,340,'Rianimati!','#8dffb0',1);busy=false}}
/* forzieri */
function rollGrade(w){let r=Math.random()*w.reduce((a,x)=>a+x[1],0);for(const[g,p]of w){if((r-=p)<0)return g}return w[0][0]}
function giveItem(g,s){const top=maxCh(),all=ITEMS.filter(i=>i.g===g),near=all.filter(i=>i.w<=Math.max(2,top+1)),pool=near.length?near:all;const it=pool[Math.random()*pool.length|0];S.inv.push(s?{u:S.uid++,id:it.id,s}:{u:S.uid++,id:it.id});save();return it}
async function openChest(kind){const d=dshop();let g;
 if(kind==='myth'){const mg=mythGold();if((d.myth||0)>=MYTH_LIM){toast('Un forziere mitico al giorno: torna domani');return}if(S.gold<mg){toast('Servono '+mg.toLocaleString('it-IT')+' oro');return}if(dia()<MYTH_DIA){toast('Servono '+MYTH_DIA+' 💎');return}
  S.gold-=mg;spendDia(MYTH_DIA);d.myth=(d.myth||0)+1;const gg=rollGrade([[4,60],[5,40]]),rk=rollGrade([[2,50],[3,35],[4,15]]),it=giveItem(gg,rk);
  const own=HEROES.filter(owned),tm=own.filter(x=>S.team.includes(x.id)),h=(tm.length?tm:own)[Math.random()*(tm.length||own.length)|0],rr=Math.random()<.2?4:3,a=rkCounts(h,'h');rkSet(h,'h',rr,a[rr]+1);
  setGold();save();await evoAnim(itemTile(it.id,{big:1,s:rk}),it.n,RK[rk].n+' · '+GQ[gg].n.toLowerCase()+' · nel tuo zaino',{col:RK[rk].c});
  await evoAnim(cardHTML(h,'h',rr),h.name,'Carta '+RK[rr].n+' · da fondere nella collezione',{col:RK[rr].c});renderShop();return}
 if(kind==='silver'){if(d.silver){if(S.gold<SILVER_GOLD){toast('Servono '+SILVER_GOLD.toLocaleString('it-IT')+' oro: ne hai '+S.gold.toLocaleString('it-IT'));return}S.gold-=SILVER_GOLD}d.silver++;const top=Math.min(3,1+Math.floor(maxCh()/3));g=rollGrade([[Math.max(1,top-1),70],[top,30]])}
 else{if(!spendDia(DIA_COST.obsidian)){toast('Servono '+DIA_COST.obsidian+' 💎');return}d.pity++;g=d.pity>=OBS_PITY?rollGrade([[4,85],[5,15]]):rollGrade([[3,70],[4,25],[5,5]]);if(g>=4)d.pity=0}
 const it=giveItem(g);setGold();save();await evoAnim(itemTile(it.id,{big:1}),it.n,GQ[g].n+' · nel tuo inventario');renderShop()}
/* offerte del giorno: 3 posti che cambiano a mezzanotte, ognuno si compra una volta */
function rngDay(seed){let s=seed%2147483647;return()=>(s=s*16807%2147483647)/2147483647}
function dayOffers(){const r=rngDay(dayKey()),own=HEROES.filter(owned),top=Math.max(2,maxCh()+1),opn=l=>{const n=l.filter(i=>i.w<=top);return n.length?n:l},g5=opn(ITEMS.filter(i=>i.g===5&&i.rare)),g4=opn(ITEMS.filter(i=>i.g===4&&i.rare));
 const big=r()<.35&&maxCh()>=6?g5[r()*g5.length|0]:g4[r()*g4.length|0],h=own[r()*own.length|0],rest=g4.filter(i=>i.id!==big.id),g4b=rest[r()*rest.length|0];
 return[{id:'o1',t:'item',item:big.id,cost:DIA_COST.offer[big.g]},{id:'o2',t:'copies',hero:h.id,n:3,cost:DIA_COST.copies},{id:'o3',t:'item',item:g4b.id,cost:DIA_COST.offer[4]},(()=>{/* quarta offerta: una carta personaggio Rara (75%) o Super rara (25%) di un titolare */const tm=own.filter(x=>S.team.includes(x.id)),hc=(tm.length?tm:own)[r()*(tm.length||own.length)|0],rr=r()<.25?3:2;return{id:'o4',t:'card',hero:hc.id,r:rr,cost:Math.round(DIA_COST.copies*Math.pow(2,rr)/3*.9/5)*5}})()]}
function buyOffer(o){const d=dshop();if(d.bought[o.id]||!spendDia(o.cost))return;d.bought[o.id]=1;
 if(o.t==='item'){S.inv.push({u:S.uid++,id:o.item});toast(ITEM[o.item].n+' nell\'inventario')}
 else if(o.t==='card'){const h=HERO[o.hero],a=rkCounts(h,'h');rkSet(h,'h',o.r,a[o.r]+1);toast(h.name+': carta '+RK[o.r].n)}
 else{const c=ensureC();c.cards['h:'+o.hero]=(c.cards['h:'+o.hero]||0)+o.n;toast(HERO[o.hero].name+' +'+o.n+' copie')}
 save();renderShop()}
const goldBag=()=>Math.max(1500,Math.round(goldRef()*5/100)*100);
/* sezione Diamanti con la stessa veste dei listini di Eroi e Oggetti: carta come sfondo, bordo neon colorato */
function dCard(o){return`<div class="shi${o.sq?' sq':''}${o.sold?' sold':''}${o.cls?' '+o.cls:''}" style="--nc:${o.col};--sbg:url(${o.bg})"><span class="shbg"></span><span class="shtop">${o.tag?`<span class="rkb" style="--nc:${o.col}">${o.tag}</span>`:'<span></span>'}${o.top||''}</span>
 <div class="shbot"><b>${o.n}</b><small>${o.d}</small>${o.btn?`<button type="button" class="btn2" ${o.btn}${o.dis?' disabled':''}>${o.p}</button>`:`<span class="shq">${o.p}</span>`}</div></div>`}
function renderDiaShop(){const d=dshop(),c=ensureC(),pk=Math.floor(c.pst/H12),offs=dayOffers();
 const chests=[dCard({sq:1,n:'Forziere d\'argento',d:'Un oggetto semplice o buono',bg:'img/rw_item.jpg',col:'#d6dde8',tag:'Forziere',btn:'data-dact="silver"',p:d.silver?SILVER_GOLD.toLocaleString('it-IT')+' oro':'Gratis oggi'}),
  dCard({sq:1,n:'Forziere d\'ossidiana',d:`Oggetto pregiato o migliore · prezioso garantito entro ${OBS_PITY-d.pity}`,bg:'img/rw_item.jpg',col:'#c04bff',cls:'obsf',tag:'Forziere',btn:'data-dact="obs"',dis:dia()<DIA_COST.obsidian,p:DIA_COST.obsidian+' 💎'}),
  dCard({sq:1,n:'Forziere mitico',d:`Oggetto R, SR o UR + carta eroe SR o UR · ${(d.myth||0)>=MYTH_LIM?'già aperto oggi':'1 al giorno'}`,bg:'img/rw_item.jpg',col:'#ff2a4a',cls:'mytf',tag:'Mitico',btn:'data-dact="myth"',dis:(d.myth||0)>=MYTH_LIM||dia()<MYTH_DIA||S.gold<mythGold(),p:(d.myth||0)>=MYTH_LIM?'Domani':`<span class="pz2"><span>${mythGold().toLocaleString('it-IT')} oro</span><span>${MYTH_DIA} 💎</span></span>`})];
 const day=offs.map(o=>{const done=d.bought[o.id];if(o.t==='item'){const it=ITEM[o.item],col='#ffd98a';
   return dCard({n:esc(it.n),d:CLS[it.cls]+' · '+(it.atk?'ATK +'+it.atk:'HP +'+it.hp),bg:ITEM_ART.has(o.item)?`img/item_${o.item}.jpg`:'img/rw_item.jpg',col,tag:'Oggetto',top:clsHex(it.cls||0,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'})}
  const h=HERO[o.hero];if(o.t==='card')return dCard({n:esc(h.name),d:`vale ${Math.pow(2,o.r)} copie`,bg:A[h.card]||A[h.chibi],col:RK[o.r].c,tag:RK[o.r].k,top:clsHex(h.cls,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'});
  return dCard({n:esc(h.name)+' ×'+o.n,d:'Copie per le fusioni',bg:A[h.card]||A[h.chibi],col:'#ffd21a',tag:'Eroe',top:clsHex(h.cls,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'})});
 const ENBG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="g"><stop offset="0" stop-color="#3a6a3a"/><stop offset="1" stop-color="#0c1a10"/></radialGradient></defs><rect width="100" height="100" fill="url(#g)"/><path d="M56 12 30 56h18l-6 32 28-46H52z" fill="#8dff7a" stroke="#eaffd8" stroke-width="2.5" stroke-linejoin="round"/></svg>').replace(/[()']/g,c=>'%'+c.charCodeAt(0).toString(16)),
  eb=enS(),eLeft=SHOP_LIM.en-(typeof enBuyCost==='function'?(enBuyCost(),eb.bn):0),eCost=enBuyCost(),left=(k,n)=>`ancora ${Math.max(0,n)} oggi`;
 const cuts=[dCard({sq:1,n:`${EN_PACK} fulmini`,d:`Energia subito · ${left(0,eLeft)}`,bg:ENBG,col:'#8dff7a',btn:'data-dact="en"',dis:eLeft<=0||eb.v>=EN_CAP||dia()<eCost,p:eLeft<=0?'Finiti per oggi':eb.v>=EN_CAP?'Energia piena':eCost+' 💎'}),
  dCard({sq:1,n:'5 clessidre d\'oro',d:`Buste: −1 ora ciascuna · ${left(0,SHOP_LIM.hg-(d.hg||0))}`,bg:'img/rw_hg.jpg',col:'#ffc531',btn:'data-dact="hg"',dis:(d.hg||0)>=SHOP_LIM.hg||dia()<DIA_COST.hourglass,p:(d.hg||0)>=SHOP_LIM.hg?'Finite per oggi':DIA_COST.hourglass+' 💎'}),
  dCard({sq:1,n:'5 clessidre d\'argento',d:`Cuori: −3 ore ciascuna · ${left(0,SHOP_LIM.whg-(d.whg||0))}`,bg:'img/rw_whg.jpg',col:'#dfe7f2',btn:'data-dact="whg"',dis:(d.whg||0)>=SHOP_LIM.whg||dia()<DIA_COST.whg,p:(d.whg||0)>=SHOP_LIM.whg?'Finite per oggi':DIA_COST.whg+' 💎'}),
  dCard({sq:1,n:'Sacco d\'oro',d:`+${goldBag().toLocaleString('it-IT')} oro · ${left(0,SHOP_LIM.bag-d.bags)}`,bg:'img/rw_gold.jpg',col:'#ffd21a',btn:'data-dact="bag"',dis:d.bags>=SHOP_LIM.bag||dia()<DIA_COST.goldbag,p:d.bags>=SHOP_LIM.bag?'Finiti per oggi':DIA_COST.goldbag+' 💎'}),
  dCard({sq:1,n:`${DBUY_N} diamanti`,d:`Con l'oro · ${left(0,SHOP_LIM.dbuy-(d.dbuy||0))}`,bg:'img/rw_dia.jpg',col:'#7de3ff',btn:'data-dact="dbuy"',dis:(d.dbuy||0)>=SHOP_LIM.dbuy||S.gold<dbuyGold(),p:(d.dbuy||0)>=SHOP_LIM.dbuy?'Finiti per oggi':dbuyGold().toLocaleString('it-IT')+' oro'}),
  dCard({sq:1,n:'Busta pronta subito',d:pk>=2?'Hai già 2 buste pronte':'Salta l\'attesa di una busta',bg:'img/rw_card.jpg',col:'#2fa8ff',btn:'data-dact="pack"',dis:pk>=2||dia()<DIA_COST.pack,p:DIA_COST.pack+' 💎'}),
  dCard({sq:1,n:'Rianimazione',d:'Quando la squadra cade: metà vita, una volta per livello',bg:'img/rw_dia.jpg',col:'#ff3a6a',p:DIA_COST.revive+' 💎 in battaglia'})];
 return`<div class="dhead"><span class="dbig"><i class="dia"></i>${dia().toLocaleString('it-IT')}</span><p class="note">I diamanti si guadagnano con le prime vittorie (+${DIA_GAIN.first}), le prime 3 stelle (+${DIA_GAIN.three}), i boss (+${DIA_GAIN.boss}), i capitoli completati a 3 stelle (+${DIA_GAIN.chapter}), le reclute (+${DIA_GAIN.recruit}) e le missioni giornaliere (+${DIA_GAIN.daily}).</p></div>
 <h3 class="dsec">Forzieri</h3><div class="sqrow">${chests.join('')}</div><h3 class="dsec">Offerte del giorno <small>cambiano a mezzanotte</small></h3>${day.join('')}<h3 class="dsec">Risorse <small>sempre disponibili · limiti giornalieri</small></h3><div class="sqrow">${cuts.join('')}</div>`}
function bindDiaShop(){const root=$('shop');
 root.querySelectorAll('[data-dact]').forEach(b=>b.onclick=()=>{const a=b.dataset.dact,d=dshop(),c=ensureC();
  if(a==='silver'||a==='obs'||a==='myth'){if(b.dataset.busy)return;b.dataset.busy=1;openChest(a).catch(x=>{toast('Errore nel forziere: '+x.message);console.error(x)}).finally(()=>{delete b.dataset.busy;renderShop()})}
  else if(a==='bag'){if(d.bags>=SHOP_LIM.bag||!spendDia(DIA_COST.goldbag))return;d.bags++;S.gold+=goldBag();save();setGold();toast('+'+goldBag().toLocaleString('it-IT')+' oro');renderShop()}
  else if(a==='pack'){if(Math.floor(c.pst/H12)>=2||!spendDia(DIA_COST.pack))return;c.pst=Math.min(2*H12,c.pst+H12);save();toast('Una busta è pronta');renderShop()}
  else if(a==='hg'){if((d.hg||0)>=SHOP_LIM.hg||!spendDia(DIA_COST.hourglass))return;d.hg=(d.hg||0)+1;c.hg+=5;save();toast('+5 clessidre d\'oro');renderShop()}
  else if(a==='whg'){if((d.whg||0)>=SHOP_LIM.whg||!spendDia(DIA_COST.whg))return;d.whg=(d.whg||0)+1;c.whg+=5;save();toast('+5 clessidre d\'argento');renderShop()}
  else if(a==='dbuy'){const g=dbuyGold();if((d.dbuy||0)>=SHOP_LIM.dbuy||S.gold<g)return;S.gold-=g;d.dbuy=(d.dbuy||0)+1;addDia(DBUY_N);save();setGold();toast('+'+DBUY_N+' 💎');renderShop()}
  else if(a==='en'){const e=enS(),k=enBuyCost();if(e.bn>=SHOP_LIM.en||e.v>=EN_CAP||!spendDia(k))return;e.bn++;enAdd(EN_PACK);setGold();toast('+'+EN_PACK+' ⚡');renderShop()}});
 root.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>{const o=dayOffers().find(x=>x.id===b.dataset.off);if(o)buyOffer(o)})}
