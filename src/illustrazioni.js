/* ================= ILLUSTRAZIONI DEI NEMICI: CARTE A PARTE (Enrico, 01/01/2027) =================
   Lo sprite (m:<nemico>, categoria «best») e l'illustrazione (il:<immagine>, categoria «ill») sono due carte distinte: si trovano, si comprano e si collezionano separatamente.
   - stesse buste della carta del nemico, un grado di rarità sopra (nemico 2, alfa 3, boss 4); una sola carta per immagine;
   - album: Carte › Bestiario, con l'interruttore Sprite / Illustrazioni; Bottega › Collezione ne offre 3 a settimana accanto alle 6 carte di prima; scambio con i Frammenti; sulla Nave si possono vincere;
   - chi aveva già la carta di un nemico il 01/01/2027 tiene anche la sua illustrazione (S.ilm). */
CARDS.filter(x=>x.cat==='best').forEach(x=>{const e=x.id.slice(0,2)==='m:'&&EN[x.id.slice(2)];if(!e||!e.ill)return;const id='il:'+e.ill;x.il=id;if(CARD[id]){x.pack.forEach(p=>{if(!CARD[id].pack.includes(p))CARD[id].pack.push(p)});return}
 addCard({id,t:'ill',r:Math.min(4,x.r+1),boss:x.t==='boss'?1:0,n:x.n,img:'img/ill_'+e.ill+'.jpg',pack:x.pack.slice(),ch:x.ch,cat:'ill'})});
function ilMigra(){if(S.ilm)return;S.ilm=1;const c=ensureC().cards;CARDS.forEach(x=>{if(x.cat==='best'&&x.il&&c[x.id]>0&&!c[x.il])c[x.il]=1});save()}
ilMigra();
/* album: stessi gruppi per capitolo, con sotto gli sprite o le illustrazioni */
let bestSub='best';
{const ag=albGroups;albGroups=function(cat){const G=ag.apply(this,arguments);if(cat!=='best'||bestSub!=='ill')return G;const used=new Set();return G.map(([k,n,l])=>[k,n,l.map(x=>x.il).filter(i=>i&&!used.has(i)&&used.add(i)).map(i=>CARD[i])]).filter(g=>g[2].length)}}
{const ra=renderAlbumCards;renderAlbumCards=function(cat){const h=ra.apply(this,arguments);if(cat!=='best')return h;
 const b=(k,t)=>{const l=CARDS.filter(x=>x.cat===k);return`<button type="button" data-bsub="${k}" aria-pressed="${bestSub===k}"><b>${t}</b><small>${l.filter(hasCard).length} / ${l.length}</small></button>`};
 return`<div class="bsub" role="group" aria-label="Che carte mostrare">${b('best','Sprite')}${b('ill','Illustrazioni')}</div>`+h}}
{const ba=bindAlb;bindAlb=function(){ba.apply(this,arguments);$('team').querySelectorAll('[data-bsub]').forEach(b=>b.onclick=()=>{bestSub=b.dataset.bsub;renderTeam()})}}
/* Bottega › Collezione: 3 illustrazioni a settimana, prima quelle che mancano */
function ilShop(L,w){const rng=seeded(w*5113+17),c=ensureC().cards,chs=shopChs();let P=CARDS.filter(x=>x.cat==='ill'&&x.pack.length&&(typeof x.ch!=='number'||x.ch<=3||chs.includes(x.ch))&&!/^NV/.test(x.ch)&&(typeof x.ch!=='string'||bonusOk(x.ch)));const m=P.filter(x=>!c[x.id]);if(m.length>=3)P=m;
 for(let k=0,n=0;n<3&&k<40&&P.length;k++){const x=P[Math.floor(rng()*P.length)];if(L.some(o=>o.id===x.id))continue;L.push({t:'c',id:x.id,p:Math.round(goldRef()*(x.boss?6:x.r===3?4:3)/50)*50});n++}}
{const sg=shopGen;shopGen=function(){const r=sg();try{ilShop(r.list,r.w);r.il=1}catch(e){console.error(e)}return r}}
{const ss=shopState;shopState=function(){const s=ss();if(!s.il){s.il=1;try{ilShop(s.list,s.w)}catch(e){console.error(e)}save()}return s}}
/* Nave: ogni vittoria può dare l'illustrazione di un nemico incontrato (10%; il boss la prima volta 50%) */
{const fi=finish;finish=function(win,retired){try{if(win&&stage&&stage.nv){const c=ensureC().cards,ks=[...new Set(stage.waves.flat().map(f=>f.k))].filter(k=>CARD['m:'+k]&&CARD['m:'+k].il),bk=ks.find(k=>EN[k].boss),k=bk&&!c[CARD['m:'+bk].il]&&Math.random()<.5?bk:Math.random()<.1?ks[Math.random()*ks.length|0]:null;
 if(k&&grant(CARD[CARD['m:'+k].il]).isNew)setTimeout(()=>toast('Nuova illustrazione: '+EN[k].n),2200)}}catch(e){}return fi(win,retired)}}
NEWS.unshift('Bestiario: sprite e illustrazioni dei nemici ora sono carte diverse da collezionare. Quelle che avevi restano tue');
