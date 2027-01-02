/* ================= LA NAVE: DECORAZIONI (predisposte il 02/01/2027, ancora nascoste) =================
   Si comprano con le Conchiglie e si vedono sul veliero nella pagina principale e nel Cantiere. Quattro posti: polena, bandiera, lanterna di poppa, vele.
   COME SI ACCENDE: prompt in design/prompt-decorazioni-nave-gemini.txt → tools/grafica/importa_nave_deco.py → le immagini nave_d_<id>.webp in docs/img:
   una decorazione compare da sola quando la sua immagine esiste. Le vele colorate usano le maschere nave_vele1..4.webp (stesso strumento). La pagina si apre
   dal Cantiere quando c'è almeno un oggetto per polena, bandiera o lanterna (navDecoOn). Salvataggio: N.dc = {own:{id:1}, on:{polena:id,…}}. */
const NAVE_DK=[['polena','Polene'],['bandiera','Bandiere'],['lanterna','Lanterne'],['vele','Vele']];
const NAVE_DC=[{id:'sirena',k:'polena',n:'Sirena dorata',p:600},{id:'drago',k:'polena',n:'Testa di drago',p:900},{id:'gufo',k:'polena',n:'Gufo di Lumen',p:900},{id:'cristallo',k:'polena',n:'Cuore di cristallo',p:1400},
 {id:'band_gufo',k:'bandiera',n:'Stendardo del gufo',p:300},{id:'band_stelle',k:'bandiera',n:'Stendardo delle stelle',p:400},{id:'band_corsara',k:'bandiera',n:'Stendardo corsaro',p:500},{id:'band_regina',k:'bandiera',n:'Stendardo reale',p:800},
 {id:'lant_verde',k:'lanterna',n:'Fuoco verde',p:350},{id:'lant_luna',k:'lanterna',n:'Lanterna di luna',p:500},{id:'lant_medusa',k:'lanterna',n:'Medusa in vetro',p:800},{id:'lant_fenice',k:'lanterna',n:'Piuma di fenice',p:1000},
 {id:'v_rosse',k:'vele',n:'Vele cremisi',p:700,c:'#d8283a'},{id:'v_verdi',k:'vele',n:'Vele smeraldo',p:700,c:'#1fa860'},{id:'v_oro',k:'vele',n:'Vele dorate',p:1200,c:'#f0b020'},{id:'v_notte',k:'vele',n:'Vele di mezzanotte',p:1200,c:'#3a3fb0'}];
/* punti di aggancio sui 4 aspetti della nave, in % dell'immagine: [x, y, larghezza] */
const NAVE_DP={polena:[[86,70,19],[93,71,17],[79,73,18],[81,80,18]],bandiera:[[45,1,21],[31,1,20],[52,1,20],[59,2,19]],lanterna:[[3,55,11],[4,57,11],[2,61,11],[10,69,10]]};
const NAVE_DAR=[385/420,401/420,385/420,419/420];
const navDcHas=d=>d.k==='vele'?[1,2,3,4].every(i=>ARTF.has('nave_vele'+i+'.webp')):ARTF.has('nave_d_'+d.id+'.webp');
const navDcList=()=>NAVE_DC.filter(navDcHas),navDecoOn=()=>navDcList().some(d=>d.k!=='vele');
function navDcS(){const N=navS();if(!N.dc)N.dc={own:{},on:{}};return N.dc}
/* il veliero con le sue decorazioni; senza decorazioni resta l'immagine semplice */
function navShipH(st,on){on=on||navDcS().on;const L=NAVE_DK.map(([k])=>NAVE_DC.find(d=>d.id===on[k])).filter(d=>d&&navDcHas(d));if(!L.length)return'';
 return`<div class="nvshp" style="aspect-ratio:${NAVE_DAR[st-1]}"><img src="img/nave_stadio${st}.webp" alt="">${L.map(d=>{if(d.k==='vele')return`<i class="nvve" style="background:${d.c};-webkit-mask-image:url(img/nave_vele${st}.webp);mask-image:url(img/nave_vele${st}.webp)"></i>`;
  const[x,y,w]=NAVE_DP[d.k][st-1];return`<img class="nvd nvd-${d.k}" src="img/nave_d_${d.id}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%">`}).join('')}</div>`}
function navDress(box,st){if(!box||!navDecoOn())return;const h=navShipH(st),im=box.querySelector(':scope>img');if(h&&im)im.outerHTML=h}
function navDeco(k){const N=navS(),D=navDcS(),st=navStage(),T=NAVE_DK.filter(([t])=>navDcList().some(d=>d.k===t));k=T.some(([t])=>t===k)?k:T[0][0];
 navPage(`${navHead('Vesti la nave')}<div class="nvdock nvdd">${navShipH(st)||`<img src="img/nave_stadio${st}.webp" alt="">`}</div><div class="estb" role="tablist">${T.map(([t,n])=>`<button type="button" role="tab" data-dk="${t}" aria-selected="${t===k}"><span>${n}</span></button>`).join('')}</div>
 <div class="esg">${navDcList().filter(d=>d.k===k).map(d=>{const own=D.own[d.id],on=D.on[k]===d.id,no=!own&&N.sh<d.p;return`<div class="esc${no?' no':''}"><span class="esi"${d.k==='vele'?'':` style="background:#2b1608 url(img/nave_d_${d.id}.webp) center/78% no-repeat"`}>${d.k==='vele'?`<i class="nvve one" style="background:${d.c};-webkit-mask-image:url(img/nave_vele1.webp);mask-image:url(img/nave_vele1.webp)"></i>`:''}</span><b>${esc(d.n)}</b><button type="button" class="esp" data-dc="${d.id}"${no?' disabled':''}>${own?(on?'Togli':'Usa'):navIco('conchiglia')+'<span>'+d.p.toLocaleString('it-IT')+'</span>'}</button></div>`}).join('')}</div>`,navYard);
 $('pkov').querySelectorAll('[data-dk]').forEach(b=>b.onclick=()=>navDeco(b.dataset.dk));
 $('pkov').querySelectorAll('[data-dc]').forEach(b=>b.onclick=()=>{const d=NAVE_DC.find(x=>x.id===b.dataset.dc);if(!D.own[d.id]){if(N.sh<d.p)return;N.sh-=d.p;D.own[d.id]=1;D.on[k]=d.id;toast(d.n+' a bordo')}else D.on[k]=D.on[k]===d.id?'':d.id;save();navDeco(k)})}
