/* ================= CARICAMENTO A PACCHETTI (dic 2026) =================
   Prima le immagini venivano chieste solo all'avvio della battaglia, una alla volta mentre servivano: lo sfondo arrivava tardi
   (si vedeva quello generico) e i ritratti dei dialoghi comparivano vuoti. Ora ogni livello ha un pacchetto in tre fasce:
     1. subito: sfondo del livello, ritratti del dialogo iniziale, chibi della squadra
     2. poi: nemici di tutte le ondate (e varianti), mentre si legge il dialogo
     3. infine: ritratti del dialogo finale e sfondo del livello successivo
   Il pacchetto parte già dalla mappa (livello selezionato) e dalla scheda del livello; all'avvio, se la fascia 1 non è pronta,
   si aspetta al massimo 1,5 s con una gemma che gira. Ogni dialogo carica in anticipo tutti i suoi ritratti.
   Le immagini restano poi in memoria sul telefono grazie a sw.js (service worker). */
const LD_DONE=new Map(),LD_WAIT=1500;
const ldUrl=u=>{if(!u)return Promise.resolve();if(LD_DONE.has(u))return LD_DONE.get(u);
 const p=new Promise(r=>{const im=new Image();im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(r)};im.onerror=r;im.src=u});LD_DONE.set(u,p);return p};
const ldObj=im=>{if(!im)return Promise.resolve();ldI(im);if(im.complete&&im.naturalWidth)return Promise.resolve();
 return new Promise(r=>{const t=setTimeout(r,8000);im.addEventListener('load',()=>{clearTimeout(t);r()},{once:true});im.addEventListener('error',()=>{clearTimeout(t);r()},{once:true})})};
/* immagine del ritratto di chi parla (stessa logica di portrait()) */
function ldSpk(k){const s=SPK[k];if(!s)return'';if(s.cut)return'img/'+s.img+'.png?v=3';if(s.img)return'img/'+s.img+'.jpg';if(s.hero)return A[s.hero];if(s.ill)return'img/ill_'+s.ill+'.jpg';return''}/* virgolette semplici: la build di test riscrive 'img/ */
const ldLines=L=>[...new Set((L||[]).map(l=>ldSpk(l[0])).filter(Boolean))];
function ldPack(i){const s=STAGES[i];if(!s)return null;const st=STORY[s.id]||{},bgk=s.bgv||(chInfo(s.ch)||{}).bg;
 const t1=()=>Promise.all([ldObj(typeof WBG!=='undefined'&&WBG[bgk]),...ldLines(!S.seen[s.id+'p']&&st.pre).map(ldUrl),...S.team.map(id=>ldObj(typeof HIMG!=='undefined'&&HIMG[id]))]);
 const t2=()=>Promise.all(s.waves.flat().flatMap(f=>{const d=EN[f.k];return d?[ldObj(IMG[d.img]),ldObj(IMG[d.img+'_v'])]:[]}));
 const t3=()=>{const n=STAGES[i+1],nb=n&&(n.bgv||(chInfo(n.ch)||{}).bg);return Promise.all([...ldLines(st.post).map(ldUrl),ldObj(n&&typeof WBG!=='undefined'&&WBG[nb])])};
 return{t1,t2,t3}}
const LD_P=new Map();let ldBusy=false;
/* avvia (una volta sola) il pacchetto del livello i e restituisce la promessa della fascia 1 */
function ldStage(i){if(LD_P.has(i))return LD_P.get(i);const P=ldPack(i);if(!P)return Promise.resolve();
 const p1=P.t1();p1.then(()=>P.t2()).then(()=>P.t3());LD_P.set(i,p1);return p1}
const ldIdle=f=>(window.requestIdleCallback||(c=>setTimeout(c,200)))(f);
/* dalla mappa e dalla scheda del livello */
{const rm=renderMap;renderMap=function(){const r=rm.apply(this,arguments);try{const i=selStage;ldIdle(()=>ldStage(i))}catch(e){}return r}}
{const os=openSheet;openSheet=function(){const r=os.apply(this,arguments);try{ldStage(selStage)}catch(e){}return r}}
/* all'avvio: aspetta la fascia 1 al massimo 1,5 s (nella build di test non si aspetta) */
function ldSpinner(on){let el=document.getElementById('ldgem');if(on&&!el){el=document.createElement('div');el.id='ldgem';el.innerHTML='<i></i><small>Caricamento…</small>';document.body.appendChild(el)}if(!on&&el)el.remove()}
{const ss=startStage;startStage=function(i){if(window.__NODRAGON&&window.__NODRAGON!==0){ldStage(i);return ss.apply(this,arguments)}
 if(ldBusy)return;ldBusy=true;/* doppio tocco durante l'attesa */
 const flags={ne:window.__NOENERGY},p=ldStage(i);let done=false;
 const go=()=>{if(done)return;done=true;ldBusy=false;clearTimeout(sp);ldSpinner(false);const o=window.__NOENERGY;window.__NOENERGY=flags.ne;try{ss(i)}finally{window.__NOENERGY=o}};
 const sp=setTimeout(()=>{if(!done)ldSpinner(true)},150);
 Promise.race([p,new Promise(r=>setTimeout(r,LD_WAIT))]).then(go)}}
/* ogni dialogo: tutti i ritratti richiesti subito, non uno alla volta */
{const pd=playDialog;playDialog=function(lines){try{ldLines(lines).forEach(ldUrl)}catch(e){}return pd.apply(this,arguments)}}
/* dopo una vittoria: pacchetto del livello successivo */
{const fi=finish;finish=function(win){const r=fi.apply(this,arguments);try{if(win&&typeof stageIdx==='number')ldIdle(()=>ldStage(stageIdx+1))}catch(e){}return r}}
/* memoria permanente delle immagini (sw.js); non nella build di test, non nell'anteprima su Claude */
if('serviceWorker' in navigator&&location.protocol==='https:'&&/github\.io$/.test(location.hostname)){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
/* Negozi (30/12/2026): le immagini degli articoli arrivavano una alla volta all'apertura. Ora, a gioco fermo:
   - Bottega: si preparano le schede Eroi e Oggetti fuori schermo e se ne caricano le immagini (non Decori e Ricordi: troppe e grandi);
   - Casinò: all'apertura si caricano le immagini del suo negozio (set, carte, costumi). */
function ldScan(html){const U=new Set();String(html).replace(/url\((['"]?)([^'")]+)\1\)|src="([^"]+)"/g,(m,q,a,b)=>{const u=a||b;if(u&&/img\//.test(u))U.add(u.replace(/&amp;/g,'&'));return m});U.forEach(ldUrl);return U.size}
let ldShopDone=false;
function ldShops(){if(ldShopDone||window.__NODRAGON)return;ldShopDone=true;const el=$('shop');if(!el)return;const keep=shopTab,html0=el.innerHTML;
 try{for(const t of['h','i']){shopTab=t;renderShop();ldScan(el.innerHTML)}}catch(e){}finally{shopTab=keep;el.innerHTML=html0;try{if(document.getElementById('v-shop').classList.contains('on'))renderShop()}catch(e){}}}
{const sh=show;show=function(v){const r=sh.apply(this,arguments);if(v==='lobby')setTimeout(()=>ldIdle(ldShops),2500);return r}}
{const co=casOpen;casOpen=function(){const r=co.apply(this,arguments);ldIdle(()=>{try{ntShopList().forEach(o=>{if(o.img)ldUrl(o.img);if(o.id[0]==='i'&&ITEM_ART.has(+o.id.slice(1)))ldUrl('img/item_'+o.id.slice(1)+'.jpg')})}catch(e){}});return r}}
/* Ridisegno «a ritocchi» (30/12/2026): i giochi del Casinò rifacevano tutta la finestra (innerHTML) a ogni mossa, così il browser
   ricaricava e ridecodificava sfondi e immagini e ricalcolava le misure: immagini che lampeggiavano, sfondi che cambiavano misura
   per un attimo, pedine che saltavano. domMorph confronta il nuovo HTML con quello già in pagina e cambia solo ciò che è diverso:
   gli elementi uguali restano gli stessi (immagini comprese), le pedine si spostano con la loro transizione.
   Gli elementi con un'animazione d'ingresso (carta pescata, dadi) si sostituiscono interi quando cambiano, così l'animazione riparte. */
const DM_FRESH=/(^|\s)(mlcard|ntd|ntdice|rwpop)(\s|$)/;
function domMorph(dst,html){const t=document.createElement('template');t.innerHTML=html;
 try{if(typeof emoSwap==='function')emoSwap(t.content)}catch(e){}dmKids(dst,t.content)}
function dmSame(a,b){if(a.nodeType!==b.nodeType)return false;if(a.nodeType!==1)return true;
 if(a.tagName!==b.tagName||(a.id||'')!==(b.id||''))return false;
 if(DM_FRESH.test(b.className&&b.className.baseVal==null?b.className:'')&&a.outerHTML!==b.outerHTML)return false;return true}
function dmKids(a,b){const ac=[...a.childNodes],bc=[...b.childNodes];
 bc.forEach((n,i)=>{const o=ac[i];if(!o)a.appendChild(n);else if(dmSame(o,n))dmPatch(o,n);else a.replaceChild(n,o)});
 for(let i=bc.length;i<ac.length;i++)if(ac[i].parentNode===a)a.removeChild(ac[i])}
function dmPatch(a,b){if(a.nodeType===3||a.nodeType===8){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}if(a.nodeType!==1)return;
 for(const at of[...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
 for(const at of[...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
 if(a.tagName==='INPUT'&&a.value!==b.value)a.value=b.value;
 if(a.innerHTML!==b.innerHTML)dmKids(a,b)}
