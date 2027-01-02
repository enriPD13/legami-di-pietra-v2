/* ================= ILLUSTRAZIONI DEI NEMICI: CARTE A PARTE (Enrico, 01/01/2027) =================
   Lo sprite (m:<nemico>, categoria «best») e l'illustrazione (il:<immagine>, categoria «ill») sono due carte distinte: si trovano, si comprano e si collezionano separatamente.
   - stesse buste della carta del nemico, un grado di rarità sopra (nemico 2, alfa 3, boss 4); una sola carta per immagine;
   - album: Carte › Bestiario, insieme, epoca per epoca; Bottega › Collezione ne offre 3 a settimana accanto alle 6 carte di prima; scambio con i Frammenti; sulla Nave si possono vincere;
   - chi aveva già la carta di un nemico il 01/01/2027 tiene anche la sua illustrazione (S.ilm). */
CARDS.filter(x=>x.cat==='best').forEach(x=>{const e=x.id.slice(0,2)==='m:'&&EN[x.id.slice(2)];if(!e||!e.ill)return;const id='il:'+e.ill;x.il=id;if(CARD[id]){x.pack.forEach(p=>{if(!CARD[id].pack.includes(p))CARD[id].pack.push(p)});return}
 addCard({id,t:'ill',r:Math.min(4,x.r+1),boss:x.t==='boss'?1:0,n:x.n,img:'img/ill_'+e.ill+'.jpg',pack:x.pack.slice(),ch:x.ch,cat:'ill'})});
function ilMigra(){if(S.ilm)return;S.ilm=1;const c=ensureC().cards;CARDS.forEach(x=>{if(x.cat==='best'&&x.il&&c[x.id]>0&&!c[x.il])c[x.il]=1});save()}
ilMigra();
/* carte tolte dal Bestiario (Mulinello è una recluta, Macigno non si incontra mai): ogni copia diventa 10 Frammenti di ricordo */
{const c=ensureC().cards;let n=0,f=0;['m:mulinello','m:macigno','m:pisolino'].forEach(k=>{if(c[k]!=null){f=1;n+=c[k];delete c[k]}});if(f){spxS().fr+=n*10;save()}}
/* nomi: la differenza la fa la dicitura (Enrico, 01/01/2027): «In battaglia» per lo sprite, «Illustrazione» per la figura. nb = nome del nemico, tg = dicitura */
CARDS.forEach(x=>{if(x.cat!=='best'&&x.cat!=='ill'||x.tg)return;x.nb=x.n;x.tg=x.cat==='ill'||!/spr_/.test(x.img)?'Illustrazione':'In battaglia';x.n=x.nb+' · '+x.tg});
/* album: in ogni epoca prima tutti gli sprite, poi (da una riga nuova) le illustrazioni nello stesso ordine */
{const ag=albGroups;albGroups=function(cat){const G=ag.apply(this,arguments);if(cat!=='best')return G;const used=new Set();return G.map(([k,n,l])=>[k,n,[...l,...l.filter(x=>x.il&&!used.has(x.il)&&used.add(x.il)).map(x=>CARD[x.il])]])}}
/* Bottega › Collezione: 3 illustrazioni a settimana, prima quelle che mancano */
function ilShop(L,w){const rng=seeded(w*5113+17),c=ensureC().cards,chs=shopChs();let P=CARDS.filter(x=>x.cat==='ill'&&x.pack.length&&(typeof x.ch!=='number'||x.ch<=3||chs.includes(x.ch))&&!/^NV/.test(x.ch)&&(typeof x.ch!=='string'||bonusOk(x.ch)));const m=P.filter(x=>!c[x.id]);if(m.length>=3)P=m;
 for(let k=0,n=0;n<3&&k<40&&P.length;k++){const x=P[Math.floor(rng()*P.length)];if(L.some(o=>o.id===x.id))continue;L.push({t:'c',id:x.id,p:Math.round(goldRef()*(x.boss?6:x.r===3?4:3)/50)*50});n++}}
{const sg=shopGen;shopGen=function(){const r=sg();try{ilShop(r.list,r.w);r.il=1}catch(e){console.error(e)}return r}}
{const ss=shopState;shopState=function(){const s=ss();if(!s.il){s.il=1;try{ilShop(s.list,s.w)}catch(e){console.error(e)}save()}return s}}
/* Nave: ogni vittoria può dare l'illustrazione di un nemico incontrato (10%; il boss la prima volta 50%) */
{const fi=finish;finish=function(win,retired){try{if(win&&stage&&stage.nv){const c=ensureC().cards,ks=[...new Set(stage.waves.flat().map(f=>f.k))].filter(k=>CARD['m:'+k]&&CARD['m:'+k].il),bk=ks.find(k=>EN[k].boss),k=bk&&!c[CARD['m:'+bk].il]&&Math.random()<.5?bk:Math.random()<.1?ks[Math.random()*ks.length|0]:null;
 if(k&&grant(CARD[CARD['m:'+k].il]).isNew)setTimeout(()=>toast('Nuova illustrazione: '+EN[k].n),2200)}}catch(e){}return fi(win,retired)}}
NEWS.unshift('Reclute della storia: ora servono il boss battuto e almeno 18 stelle nel capitolo. Quelle già in squadra restano con te');
NEWS.unshift('Bestiario: «In battaglia» e «Illustrazione» dei nemici ora stanno insieme, epoca per epoca');
NEWS.unshift('Bestiario: sprite e illustrazioni dei nemici ora sono carte diverse da collezionare. Quelle che avevi restano tue');
