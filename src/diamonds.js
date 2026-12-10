/* ================= DIAMANTI: la valuta rara =================
   Come nei giochi d'azione e di carte per smartphone ci sono due valute:
   - ORO, facile da ottenere a ogni vittoria: compra gli oggetti normali, allena, evolve, fonde.
   - DIAMANTI, pochi e guadagnati solo con traguardi: comprano cose rare e scorciatoie.
   Niente acquisti con soldi veri: i diamanti si guadagnano soltanto giocando. */
const DIA_GAIN={first:5,three:10,boss:30,chapter:50,recruit:20,daily:15};
const DIA_COST={revive:30,obsidian:150,pack:40,goldbag:50,offer:{4:120,5:220},copies:80,hourglass:50};
const OBS_PITY=10,SILVER_GOLD=2000;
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
function giveItem(g){const top=maxCh(),all=ITEMS.filter(i=>i.g===g),near=all.filter(i=>i.w<=Math.max(2,top+1)),pool=near.length?near:all;const it=pool[Math.random()*pool.length|0];S.inv.push({u:S.uid++,id:it.id});save();return it}
async function openChest(kind){const d=dshop();let g;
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
 const chests=[dCard({sq:1,n:'Forziere d\'argento',d:'Un oggetto Comune o Non comune',bg:'img/rw_item.jpg',col:'#d6dde8',tag:'Forziere',btn:'data-dact="silver"',p:d.silver?SILVER_GOLD.toLocaleString('it-IT')+' oro':'Gratis oggi'}),
  dCard({sq:1,n:'Forziere d\'ossidiana',d:`Raro o meglio · Epico garantito entro ${OBS_PITY-d.pity}`,bg:'img/rw_item.jpg',col:'#c04bff',cls:'obsf',tag:'Forziere',btn:'data-dact="obs"',dis:dia()<DIA_COST.obsidian,p:DIA_COST.obsidian+' 💎'})];
 const day=offs.map(o=>{const done=d.bought[o.id];if(o.t==='item'){const it=ITEM[o.item],col=RK[Math.max(0,Math.min(7,it.g-1))].c;
   return dCard({n:esc(it.n),d:GQ[it.g].n+' · '+(it.atk?'ATK +'+it.atk:'HP +'+it.hp),bg:ITEM_ART.has(o.item)?`img/item_${o.item}.jpg`:'img/rw_item.jpg',col,tag:GQ[it.g].n,top:clsHex(it.cls||0,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'})}
  const h=HERO[o.hero];if(o.t==='card')return dCard({n:esc(h.name),d:`Carta ${RK[o.r].n} · vale ${Math.pow(2,o.r)} copie Comuni`,bg:A[h.card]||A[h.chibi],col:RK[o.r].c,tag:RK[o.r].k,top:clsHex(h.cls,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'});
  return dCard({n:esc(h.name)+' ×'+o.n,d:'Copie per le fusioni',bg:A[h.card]||A[h.chibi],col:'#ffd21a',tag:'Eroe',top:clsHex(h.cls,'cxh sm'),btn:`data-off="${o.id}"`,sold:done,dis:done||dia()<o.cost,p:done?'Comprato':o.cost+' 💎'})});
 const cuts=[dCard({sq:1,n:'Sacco d\'oro',d:`+${goldBag().toLocaleString('it-IT')} oro · ancora ${3-d.bags} oggi`,bg:'img/rw_gold.jpg',col:'#ffd21a',btn:'data-dact="bag"',dis:d.bags>=3||dia()<DIA_COST.goldbag,p:DIA_COST.goldbag+' 💎'}),
  dCard({sq:1,n:'Busta pronta subito',d:pk>=2?'Hai già 2 buste pronte':'Salta l\'attesa di una busta',bg:'img/rw_card.jpg',col:'#2fa8ff',btn:'data-dact="pack"',dis:pk>=2||dia()<DIA_COST.pack,p:DIA_COST.pack+' 💎'}),
  dCard({sq:1,n:'5 clessidre busta',d:'Ognuna toglie 1 ora di attesa',bg:'img/rw_hg.jpg',col:'#39ff6a',btn:'data-dact="hg"',dis:dia()<DIA_COST.hourglass,p:DIA_COST.hourglass+' 💎'}),
  dCard({sq:1,n:'Rianimazione',d:'Quando la squadra cade: metà vita, una volta per livello',bg:'img/rw_dia.jpg',col:'#ff3a6a',p:DIA_COST.revive+' 💎 in battaglia'})];
 return`<div class="dhead"><span class="dbig"><i class="dia"></i>${dia().toLocaleString('it-IT')}</span><p class="note">I diamanti si guadagnano con le prime vittorie (+${DIA_GAIN.first}), le prime 3 stelle (+${DIA_GAIN.three}), i boss (+${DIA_GAIN.boss}), i capitoli completati a 3 stelle (+${DIA_GAIN.chapter}), le reclute (+${DIA_GAIN.recruit}) e le missioni giornaliere (+${DIA_GAIN.daily}).</p></div>
 <h3 class="dsec">Forzieri</h3><div class="sqrow">${chests.join('')}</div><h3 class="dsec">Offerte del giorno <small>cambiano a mezzanotte</small></h3>${day.join('')}<h3 class="dsec">Scorciatoie</h3><div class="sqrow">${cuts.join('')}</div>`}
function bindDiaShop(){const root=$('shop');
 root.querySelectorAll('[data-dact]').forEach(b=>b.onclick=()=>{const a=b.dataset.dact,d=dshop(),c=ensureC();
  if(a==='silver'||a==='obs'){if(b.dataset.busy)return;b.dataset.busy=1;openChest(a).catch(x=>{toast('Errore nel forziere: '+x.message);console.error(x)}).finally(()=>{delete b.dataset.busy;renderShop()})}
  else if(a==='bag'){if(d.bags>=3||!spendDia(DIA_COST.goldbag))return;d.bags++;S.gold+=goldBag();save();setGold();toast('+'+goldBag().toLocaleString('it-IT')+' oro');renderShop()}
  else if(a==='pack'){if(Math.floor(c.pst/H12)>=2||!spendDia(DIA_COST.pack))return;c.pst=Math.min(2*H12,c.pst+H12);save();toast('Una busta è pronta');renderShop()}
  else if(a==='hg'){if(!spendDia(DIA_COST.hourglass))return;c.hg+=5;save();toast('+5 ⏳');renderShop()}});
 root.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>{const o=dayOffers().find(x=>x.id===b.dataset.off);if(o)buyOffer(o)})}
