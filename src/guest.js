/* ---- Ospiti: sfide speciali nella modalità Battaglia ----
   Ogni ospite è un eroe fuori dalla storia principale. Si sblocca dopo un mondo, si affronta in una sfida dedicata:
   la prima vittoria lo recluta, le successive danno copie per l'evoluzione (e i soliti premi). */
WCH.G=Object.assign({},CHAPTERS[3],{n:'Tana del Tasso'});
SPK.grifo={n:'Grifo',img:'pt_grifo',side:'r'};
const GUESTS=[{h:'grifo',st:'ev-grifo',after:3,n:'Tana del Tasso',
 d:'Un uomo-tasso con artigli di cristallo ha scavato la sua tana sotto le Isole del Cielo e non vuole visite. Battilo, e forse ti rispetterà.'}];
/* Tana del Tasso: mondo bonus di 7 livelli (scavi sotto le Isole del Cielo); il 7 è la sfida a Grifo.
   Nemici: quelli del capitolo 3, più forti del 18%. Mappa e grafica dedicate: da fare (design/grafica.md). */
const GRIFO_LV=[['Ingresso franato','La tana comincia con una frana. Qualcuno l\'ha fatta cadere apposta, per chiudere la porta che non c\'è.'],
 ['Cunicolo delle radici','Radici di cristallo pendono dal soffitto e tintinnano a ogni passo. Qualcosa ascolta.'],
 ['Galleria delle schegge','Le pareti sono piene di schegge di Pietra. Brillano, e i guardiani della tana non vogliono che si tocchino.'],
 ['Dispensa di Grifo','Funghi, radici e una montagna di noci. Grifo non ama gli ospiti, e in cucina li ama ancora meno.'],
 ['Pozzo dell\'eco','Ogni passo rimbalza dieci volte. I nemici sentono arrivare la squadra da molto lontano.'],
 ['Sala degli artigli','Segni di artigli ovunque, anche sul soffitto. È la palestra di Grifo.']];
const GRIFO_AT=[[16,82],[40,74],[66,80],[84,60],[60,46],[30,40],[50,16]];
BCH.G=Object.assign({},CHAPTERS[3],{n:'Tana del Tasso',lab:'Mondo bonus',t:'Ospite',map:ARTF.has('map_ktasso.jpg')?'map_ktasso':'bg_map',d:GUESTS[0].d});
{const m=1.18,sc=f=>({...f,hp:Math.round(f.hp*m),atk:Math.round(f.atk*1.08)});
 GRIFO_LV.forEach(([n,d],k)=>{const b=STAGES.find(s=>s.id==='3-'+(k+1));STAGES.push({ch:'G',dw:3,id:'G-'+(k+1),world:'bonus',wi:k,at:GRIFO_AT[k],n,d,par:b.par+1,gold:Math.round(b.gold*1.2/50)*50,exp:Math.round(b.exp*1.15),foe:b.foe,waves:b.waves.map(w=>w.map(sc))})});
 const b=STAGES.find(s=>s.id==='3-7');
 STAGES.push({ch:'G',dw:3,id:'ev-grifo',world:'bonus',wi:6,boss:1,at:GRIFO_AT[6],n:'Tana del Tasso',d:GUESTS[0].d,par:b.par+2,gold:Math.round(b.gold*1.3/50)*50,exp:Math.round(b.exp*1.2),foe:b.foe,obj:b.obj,
  waves:b.waves.map(w=>w.map(f=>({...f,hp:Math.round(f.hp*m),atk:Math.round(f.atk*1.08)})))})}
STORY['ev-grifo']={pre:[['grifo','Grrr. Chi ha bussato? Nessuno bussa alla mia tana. La tana non ha nemmeno una porta.'],['brace','Cerchiamo schegge delle Pietre. Tu ne hai addosso parecchie, sembra.'],['grifo','Queste? Mi sono cresciute sulle mani. Ora sono artigli. Volete vederli da vicino?'],['nerea','Era una domanda retorica, vero?'],['grifo','No.']]};
RSTORY.grifo={join:[['grifo','Hm. Picchiate meglio di quanto sembrate. E sembrate deboli.'],['aurea','Lo prendiamo come un complimento?'],['grifo','Prendetelo come vi pare. Vengo con voi: là fuori c\'è roba da scavare, e qualcuno deve pur fare il lavoro sporco.'],['silvana','Benvenuto in squadra, Grifo.'],['grifo','Non abbracciatemi.']],
 wait:[['grifo','Ancora qui? Tornate quando saprete tenere il passo.']]};
/* menu Battaglia: mondi bonus (Tana del Tasso di Grifo + gli 8 mondi della v1). Ognuno si apre completato il capitolo prima del suo punto di difficoltà (BONUS_AT in epoche.js). */
const BONUS_ORDER=['G','B4','B5','B6','B7','B8','B9','B10','B11'];
/* stessa veste della Torre degli Inferi: una schedina per mondo con lo sfondo del mondo, bordo al neon (dall'oro al viola, più difficile più in alto),
   la recluta a sinistra rivolta a destra e il boss a destra rivolto a sinistra; schermata ferma, tutte le schede in vista */
function bonusRow(k,i,n){const W=BCH[k];if(!W)return'';const ok=bonusOk(k),L=STAGES.filter(s=>s.ch===k),got=L.reduce((a,s)=>a+(S.stars[s.id]||0),0),done=got>=L.length*3,
  h=k==='G'?HERO.grifo:HEROES.find(x=>x.ch===k),own=h&&owned(h),bs=L.find(s=>s.boss),bk=bs&&bs.waves?[...new Set(bs.waves.flat().map(q=>q.k))].find(q=>EN[q]&&EN[q].boss):null,hu=(405-i*15)%360;
 return`<button type="button" class="hrow brow${ok?'':' lockd'}${done?' ok':''}" data-b="${k}" style="--hc:hsla(${hu},85%,30%,.94);--hc2:hsl(${hu},95%,62%);--bg:url(img/${W.map||'bg_map'}.jpg)"${ok?'':' aria-disabled="true"'}>
  <span class="hf">${ok?i+1:'🔒'}</span><span class="hin"><b>${esc(W.n)}</b><small>${ok?`${L.length} livelli · ★ ${got}/${L.length*3}`:`Si apre col capitolo ${bonusNeed(k)}`}</small><span class="hr">${h?(!ok?'Recluta: ???':own?esc(h.name)+' in squadra ✔︎':'Recluta: '+esc(h.name)):''}</span></span>
  <span class="hch">${h?`<i class="bme" style="background-image:url(${heroChibi(h)})"></i>`:''}${bk?`<i style="background-image:url(img/spr_${EN[bk].img}.webp)"></i>`:''}</span>${done?'<span class="hok">✔︎</span>':''}</button>`}
function openGuests(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 const ks=BONUS_ORDER.filter(k=>BCH[k]),open=ks.filter(bonusOk).length;
 ov.innerHTML=`<div class="pkbox gsf hellp bonp"><h2>Mondi bonus</h2><p class="sub">Luoghi fuori dalla storia, 7 livelli e una recluta ciascuno · si aprono avanzando nella storia, in ordine di difficoltà</p>
  <div class="hlad">${ks.map(k=>bonusRow(k,ks.indexOf(k),ks.length)).join('')}</div>
  <div class="row2"><button class="btn2" type="button" id="gclose">Chiudi</button></div></div>`;
 ov.classList.add('on');$('gclose').onclick=()=>ov.classList.remove('on');uiPage({info:'.sub',close:'gclose',cls:'bnpg',ac:'#ffb648',ac2:'#ffe9bf',bg:'img/bg_map.jpg',right:`<div class="arcd"><small>aperti</small><b>${open} su ${ks.length}</b></div>`});
 ov.querySelectorAll('.brow[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;if(!bonusOk(k)){toast('Si apre completando il capitolo '+bonusNeed(k));return}ov.classList.remove('on');openBonusMap(k)})}
{const b=$('orbBattle');if(b)b.onclick=openGuests}
