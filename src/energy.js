/* ===== Energia (stile Archero, ma più gentile) =====
   - massimo 150, si ricarica di 1 ogni 5 minuti (pieno in 12 ore e mezza, 288 al giorno); premi e acquisti possono superare il massimo (fino a 300),
     ma la parte oltre 150 si perde se non la usi entro 1 ora dal momento in cui hai sforato (S.en.ox = scadenza)
   - livello nuovo: 5 energia · livello già superato (farming): 3 · capitolo 1: gratis, per imparare senza pensieri
   - sconfitta: si perde solo 1 energia, il resto torna indietro · ritirata prima della prima mossa: rimborso completo
   - ricarica con diamanti senza limite: la prima costa 10 💎 e ogni acquisto raddoppia il prezzo (10, 20, 40, 80…);
     il prezzo torna a 10 ogni giorno a mezzanotte; energia anche nei premi di accesso */
const EN_MAX=150,EN_CAP=300,EN_MS=5*60e3,EN_BUY0=10,EN_PACK=60;
let enSpent=0;
const EN_OX=36e5;
const enS=()=>{if(!S.en)S.en={v:EN_MAX,t:Date.now(),bd:'',bn:0};const e=S.en,n=Date.now();if(e.v>EN_MAX){if(!e.ox)e.ox=n+EN_OX;else if(n>=e.ox){e.v=EN_MAX;e.ox=0;e.t=n}}else e.ox=0;if(e.v>=EN_MAX)e.t=n;else{const k=Math.floor((n-e.t)/EN_MS);if(k>0){e.v=Math.min(EN_MAX,e.v+k);e.t+=k*EN_MS;if(e.v>=EN_MAX)e.t=n}}return e};
const enCost=i=>{const s=STAGES[i];if(!s||s.ch===1)return 0;return S.stars[s.id]?3:5};
function enAdd(n){const e=enS(),was=e.v;e.v=Math.min(EN_CAP,e.v+n);if(was<=EN_MAX&&e.v>EN_MAX)e.ox=Date.now()+EN_OX;save();enDraw()}
/* minuti che restano prima che si perda l'energia oltre il massimo */
const enOxLeft=()=>{const e=enS();return e.v>EN_MAX&&e.ox?Math.max(1,Math.ceil((e.ox-Date.now())/6e4)):0};
function enLeft(){const e=enS();if(e.v>=EN_MAX)return'';const ms=EN_MS-(Date.now()-e.t),full=ms+(EN_MAX-e.v-1)*EN_MS,f=x=>{const m=Math.ceil(x/6e4);return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};return{next:f(ms),full:f(full)}}
/* orologio accanto ai fulmini: tempo alla prossima ricarica (sotto il massimo) o minuti prima che si perda l'energia in più; sparisce a energia piena */
function enClock(){const e=enS(),n=Date.now(),f=ms=>{const s=Math.max(0,Math.ceil(ms/1e3));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 if(e.v>EN_MAX&&e.ox)return{t:f(e.ox-n),c:'ox'};if(e.v<EN_MAX)return{t:f(EN_MS-(n-e.t)),c:''};return null}
function enDraw(){const t=enS().v+'/'+EN_MAX,k=enClock();['env','len'].forEach(id=>{const b=$(id);if(!b)return;b.textContent=t;let c=b.nextElementSibling;if(!c||!c.classList.contains('enclk')){c=document.createElement('small');c.className='enclk';b.after(c)}c.className='enclk'+(k&&k.c?' '+k.c:'');c.hidden=!k;if(!c.firstChild)c.innerHTML='<bdi>⏱</bdi> <bdi></bdi>';c.lastChild.textContent=k?k.t:''})}
function enBuyCost(){const e=enS(),d=new Date().toDateString();if(e.bd!==d){e.bd=d;e.bn=0}return EN_BUY0*Math.pow(2,e.bn)}
function openEnergy(need,then){const e=enS(),l=enLeft(),c=enBuyCost();
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Energia</h2>
 <div class="enbig"><span class="enbolt">⚡</span><b>${e.v}</b><small>/ ${EN_MAX}</small></div>
 ${need?`<p class="dwarn">Servono ${need} energia per giocare.</p>`:''}${enOxLeft()?`<p class="dwarn">Hai ${e.v-EN_MAX} energia oltre il massimo: si perde tra ${enOxLeft()} min se non la usi.</p>`:''}
 <ul class="rew"><li>Livello nuovo<b>5 ⚡</b></li><li>Livello già superato<b>3 ⚡</b></li><li>Capitolo 1<b>gratis</b></li>${typeof ARN_EN!=='undefined'&&arnOk()?`<li>Arena: VS o Fast & Furious<b>${ARN_EN.vs} ⚡</b></li>`:''}<li>Se perdi un livello<b>perdi solo 1 ⚡</b></li>${l?`<li>Prossima ricarica<b>tra ${l.next}</b></li><li>Pieno<b>tra ${l.full}</b></li>`:'<li>Ricarica<b>al massimo</b></li>'}</ul>
 <p class="note">Si ricarica da sola: 1 ogni 5 minuti, pieno in ${Math.floor(EN_MAX*5/60)} ore${EN_MAX*5%60?' e mezza':''}. Altra energia arriva dai premi di accesso. Oltre ${EN_MAX} l'energia in più dura 1 ora: poi torna a ${EN_MAX}. Con i diamanti: la prima ricarica costa ${EN_BUY0} 💎, ogni acquisto raddoppia il prezzo (oggi ne hai fatte ${e.bn} su ${SHOP_LIM.en}); domani si riparte da ${EN_BUY0}.</p>
 ${typeof enGoldHTML==='function'?enGoldHTML():''}
 <div class="row2"><button type="button" class="btn2" id="cls2">Chiudi</button><button type="button" class="btn" id="enbuy"${dia()<c||e.v>=EN_CAP||e.bn>=SHOP_LIM.en?' disabled':''}>${e.bn>=SHOP_LIM.en?'Ricariche finite per oggi':e.v>=EN_CAP?'Energia al massimo ('+EN_CAP+')':`+${EN_PACK} ⚡ · ${c.toLocaleString('it-IT')} 💎`}</button></div>`;
 $('modal').classList.add('on');$('cls').onclick=$('cls2').onclick=closeModal;
 if($('engold'))$('engold').onclick=()=>{if(!enGoldDo())return;setGold();toast('+'+EN_PACK+' energia');if(then&&enS().v>=need){closeModal();then()}else openEnergy(need,then)};
 $('enbuy').onclick=()=>{const c2=enBuyCost();if(c2==null||enS().v>=EN_CAP||enS().bn>=SHOP_LIM.en||!spendDia(c2))return;S.en.bn++;enAdd(EN_PACK);setGold();toast('+'+EN_PACK+' energia');if(then&&enS().v>=need){closeModal();then()}else openEnergy(need,then)}}
/* il costo si paga all'avvio; la sconfitta ne restituisce quasi tutto */
{const ss=startStage;startStage=function(i){if(window.__NOENERGY)return ss(i);const c=enCost(i),e=enS();if(e.v<c){openEnergy(c,()=>startStage(i));return}e.v-=c;if(e.v<EN_MAX&&e.v+c>=EN_MAX)e.t=Date.now();enSpent=c;save();enDraw();return ss(i)}}
{const fi=finish;finish=function(win,retired){if(!win&&enSpent){const r=retired&&moves===0?enSpent:enSpent-1;if(r>0)enAdd(r)}enSpent=0;return fi(win,retired)}}
{const h=document.querySelector('header .cur');if(h&&!$('env')){const b=document.createElement('button');b.type='button';b.className='gold engy';b.id='enb';b.setAttribute('aria-label','Energia');b.innerHTML='<span class="enbolt">⚡</span><span id="env"></span>';h.prepend(b);b.onclick=()=>openEnergy()}}
enDraw();setInterval(enDraw,1000);
