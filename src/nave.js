/* ================= LA NAVE DELL'AVVENTURA — il Porto (lotto 1) =================
   Progetto completo in design/nave.md. Qui: pulsante nella pagina principale (bloccato fino all'epoca 8, cap. 18),
   il porto con la Vetraia d'Ossa (4 stadi), il Cantiere (Scafo, Vele, Cannoni, Stiva: 5 livelli ciascuno),
   le Spedizioni a tempo (eroine fuori squadra, 2/4/8 ore), le Provviste (1 ogni 8 ore, massimo 3),
   le Conchiglie di vetro e la Bottega del Porto (Busta Corsara, Provviste extra, Ricordi di Vespero).
   La variante «Corsara» (carte 'k:<id>') è un costume come Variante 1, Veneziana e Natalizia (costumi.js).
   Il viaggio a tappe, le battaglie con lo scafo e i capitoli arrivano nei lotti successivi.
   Stato: S.nave = {sh conchiglie, pv provviste, pt ultimo ricarico, mat materiali, mp frammenti di mappa,
                    lv {scafo,vele,cann,stiva}, sp [spedizioni], cap capitoli finiti, dd giorno, pvb provviste comprate oggi} */
const NAVE_REQ=[18,28,38,48,58,68,102];            /* capitolo della storia che apre il capitolo i della Nave (epoche 8,13,18,23,28,33,50) */
const NAVE_EPO=[8,13,18,23,28,33,50];
const NAVE_CAP=['La Rotta delle Lanterne Spente','Le Forgie della Marea','Il Mare di Resina','Il Cimitero delle Vele Vuote','Lo Stretto delle Casate','La Scogliera dei Giuramenti Infranti','Il Viaggio Leggendario'];
const NAVE_PV_MS=8*36e5,NAVE_PV_MAX=3,NAVE_PVB_MAX=2,NAVE_PVB_COST=60,NAVE_BUSTA=180,NAVE_VSP=120;
const NAVE_PARTS=[['scafo','Scafo','Più vita della nave nelle battaglie in mare (+20% a livello).'],['vele','Vele','Più rotte tra cui scegliere e Provviste trovate in viaggio (+5% a livello).'],
 ['cann','Cannoni','Più danno della squadra in mare (+6% a livello).'],['stiva','Stiva','Più bottino da viaggi e spedizioni (+10% a livello).']];
const NAVE_COST=[[4,50],[8,120],[14,220],[22,360],[32,550]];  /* [materiali, conchiglie] per salire al livello 1..5 */
const NAVE_SPD=[[2,[2,3],[15,25],0],[4,[4,6],[35,50],.25],[8,[8,12],[80,110],.6]];  /* ore, materiali, conchiglie, probabilità di un frammento di mappa */
const NAVE_SPN=3;
const navIco=k=>ARTF.has('nave_ico_'+k+'.webp')?`<img class="nvi" src="img/nave_ico_${k}.webp" alt="">`:({conchiglia:'🐚',provviste:'🍞',mappa:'🗺',materiali:'🪵',scafo:'⛵',vele:'⛵',cannoni:'💣',stiva:'📦',spedizione:'🔭',bloccato:'🔒',nave:'⛵',porto:'🏠'}[k]||'');
const NAVE_PICO={scafo:'scafo',vele:'vele',cann:'cannoni',stiva:'stiva'};
function navS(){if(!S.nave)S.nave={sh:0,pv:NAVE_PV_MAX,pt:Date.now(),mat:0,mp:0,lv:{scafo:0,vele:0,cann:0,stiva:0},sp:[],cap:0,dd:dToday(),pvb:0};
 const N=S.nave,n=Date.now();
 if(N.pv>=NAVE_PV_MAX)N.pt=n;else{const k=Math.floor((n-N.pt)/NAVE_PV_MS);if(k>0){N.pv=Math.min(NAVE_PV_MAX,N.pv+k);N.pt=N.pv>=NAVE_PV_MAX?n:N.pt+k*NAVE_PV_MS}}
 if(N.dd!==dToday()){N.dd=dToday();N.pvb=0}return N}
const navOpen=()=>typeof chDone==='function'&&chDone(NAVE_REQ[0]);
const navCapOpen=i=>chDone(NAVE_REQ[i])&&navS().cap>=i;
const navLvTot=()=>{const L=navS().lv;return L.scafo+L.vele+L.cann+L.stiva};
const navStage=()=>{const t=navLvTot();return 1+(t>=5)+(t>=10)+(t>=15)};
const navStiva=()=>1+.1*navS().lv.stiva;
const navH=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m>=60?Math.floor(m/60)+' h '+(m%60?m%60+' min':''):m+' min'};
const navPvNext=()=>{const N=navS();return N.pv>=NAVE_PV_MAX?'piene':'+1 tra '+navH(NAVE_PV_MS-(Date.now()-N.pt))};
const navRnd=([a,b])=>a+Math.floor(Math.random()*(b-a+1));
/* ---------- variante Corsara (costume 'k') ---------- */
const NAVE_CORS=['brace','nerea','aurea','silvana','vedovaqing','nemo','colombo','leif','lagertha','nausicaa','hiram','tanit','giustiniani','sherazade'];
const corsArt=id=>ARTF.has('nave_corsara_'+id+'_carta.jpg')?'img/nave_corsara_'+id+'_carta.jpg':null;
const corsChibi=id=>ARTF.has('nave_corsara_'+id+'_chibi.webp')?'img/nave_corsara_'+id+'_chibi.webp':null;
if(typeof COS!=='undefined'){COS.k={n:'Corsara',ic:'🏴‍☠️',b:.07,card:id=>'k:'+id};COS_ORD.push('k');
 NAVE_CORS.forEach(id=>{const h=HERO[id];if(h&&corsArt(id))addCard({id:'k:'+id,t:'hero',r:7,n:h.name+' · Corsara',hero:id,img:corsArt(id),pack:[],cat:'corsara',fx:'holo'})});
 {const ch=cosHas;cosHas=function(h,k){if(k==='k')return !!corsArt(h.id)&&(ensureC().cards['k:'+h.id]||0)>0;return ch.apply(this,arguments)}}
 {const ca=cosArt;cosArt=(h,k)=>k==='k'?corsArt(h.id):ca(h,k)}
 const corsOn=h=>!!h&&S.heroes[h.id]&&S.heroes[h.id].cos==='k'&&cosHas(h,'k');
 {const ha=heroArt;heroArt=function(h){return corsOn(h)?corsArt(h.id):ha(h)}}
 {const hc=heroChibi;heroChibi=function(h){return corsOn(h)&&corsChibi(h.id)?corsChibi(h.id):hc(h)}}
 {const ss=startStage;startStage=function(i){const r=ss.apply(this,arguments);if(Array.isArray(TEAM))TEAM.forEach(u=>{if(corsOn(u.h)&&corsChibi(u.h.id)){const im=new Image();im.src=corsChibi(u.h.id);u.img=im}});return r}}
 if(typeof VAR_CATS!=='undefined')VAR_CATS.push(['corsara','Corsara','🏴‍☠️'])}
/* ---------- Ricordi di Vespero (carte speciali, gruppo 've') ---------- */
if(typeof SPX_G!=='undefined'){SPX_G.push(['ve','Ricordi di Vespero']);
 for(let i=1;i<=7;i++)if(ARTF.has('nave_vespero'+i+'.jpg'))addCard({id:'ve:'+i,t:'npc',r:6,n:'Ricordo di Vespero · '+NAVE_CAP[i-1],img:'img/nave_vespero'+i+'.jpg',pack:[],cat:'spec',grp:'ve',cap:'La Nave dell\'Avventura · capitolo '+i})}
/* ---------- pulsante nella pagina principale ---------- */
{const orbs=document.querySelector('.orbs');if(orbs&&!orbs.querySelector('.o-ship')){const b=document.createElement('button');b.type='button';b.className='orb o-ship';b.id='orbShip';
 b.innerHTML=`<img class="orbic" src="img/nave_ico_nave.webp" alt=""><span>Nave</span>`;b.onclick=()=>navOpen()?navPorto():navLocked();orbs.appendChild(b)}}
function navBadge(){const b=$('orbShip');if(!b||!S)return;const op=navOpen();b.classList.toggle('lk',!op);b.setAttribute('aria-label',op?'La Nave dell\'Avventura':'La Nave dell\'Avventura: si apre dopo l\'epoca 8');
 const N=op?navS():null;b.classList.toggle('dot',!!N&&N.sp.some(x=>x.end<=Date.now()))}
function navLocked(){$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${navIco('bloccato')} La Nave dell'Avventura</h2>
 <p>Un vecchio diario di bordo aspetta di essere letto. La Nave salpa quando hai completato l'<b>epoca ${NAVE_EPO[0]}</b> della storia (capitolo ${NAVE_REQ[0]}).</p>`;$('modal').classList.add('on');$('cls').onclick=closeModal}
/* ---------- il Porto ---------- */
function navHead(title,back){const N=navS();return`<div class="ntch2"><button type="button" class="ntclose" id="nvBack" aria-label="Indietro">‹</button><h2 class="ntttl sm"><span>${esc(title)}</span></h2><div class="ntfi">${navIco('conchiglia')}<b>${N.sh}</b></div></div>
 <div class="nvres"><span title="Provviste">${navIco('provviste')}<b>${N.pv}/${NAVE_PV_MAX}</b><small>${navPvNext()}</small></span><span title="Materiali">${navIco('materiali')}<b>${N.mat}</b></span><span title="Frammenti di mappa">${navIco('mappa')}<b>${N.mp}</b></span></div>`}
function navPage(html,back){const ov=$('pkov');ov.innerHTML=`<div class="ntcas casart nvpg" style="--evbg:url(img/nave_porto.jpg)">${html}</div>`;ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 $('nvBack').onclick=back||(()=>{ov.classList.remove('on');ov.innerHTML='';navBadge()})}
function navPorto(){navS();const st=navStage(),N=navS(),ready=N.sp.filter(x=>x.end<=Date.now()).length;
 navPage(`${navHead('Il Porto')}
 <div class="nvship"><img src="img/nave_stadio${st}.webp" alt="La Vetraia d'Ossa"><b>La Vetraia d'Ossa</b><small>Livello della nave ${navLvTot()}/20 · aspetto ${st}/4</small></div>
 <div class="nvmenu">
  <button type="button" class="nvbtn big" id="nvSail">${navIco('rotte')}<span><b>Salpa</b><small>Il diario di bordo · ${N.cap}/7 capitoli</small></span></button>
  <button type="button" class="nvbtn" id="nvYard">${navIco('cantiere')}<span><b>Cantiere</b><small>Migliora la nave</small></span></button>
  <button type="button" class="nvbtn${ready?' dot':''}" id="nvExp">${navIco('spedizione')}<span><b>Spedizioni</b><small>${N.sp.length}/${NAVE_SPN} in mare${ready?' · '+ready+' di ritorno!':''}</small></span></button>
  <button type="button" class="nvbtn" id="nvShop">${navIco('mercante')}<span><b>Bottega del Porto</b><small>Busta Corsara e altro</small></span></button>
 </div>`);
 $('nvSail').onclick=navDiario;$('nvYard').onclick=navYard;$('nvExp').onclick=navExp;$('nvShop').onclick=navShop}
function navDiario(){const N=navS();
 navPage(`${navHead('Il diario di bordo')}<p class="note shn">«Ho trovato questo quaderno tra le assi marce di un molo che non esiste più…» — Lumen</p><div class="nvcaps">${NAVE_CAP.map((n,i)=>{const open=chDone(NAVE_REQ[i]),prev=N.cap>=i,done=N.cap>i;
  return`<div class="nvcap${done?' done':''}${open&&prev?'':' lk'}"><span class="nvn">${i<6?i+1:'★'}</span><span><b>${esc(n)}</b><small>${done?'Completato':!open?`Dopo l'epoca ${NAVE_EPO[i]} della storia`:!prev?'Prima completa il capitolo precedente':'Il viaggio salpa nel prossimo aggiornamento'}</small></span>${open&&prev?'':navIco('bloccato')}</div>`}).join('')}</div>`,navPorto)}
/* Cantiere */
function navYard(){const N=navS();
 navPage(`${navHead('Il Cantiere')}<p class="note shn">Ogni 5 livelli totali la Vetraia d'Ossa cambia aspetto.</p><div class="nvparts">${NAVE_PARTS.map(([k,n,d])=>{const l=N.lv[k],c=NAVE_COST[l],ok=c&&N.mat>=c[0]&&N.sh>=c[1];
  return`<div class="nvpart">${navIco(NAVE_PICO[k])}<div><b>${n} <small>liv. ${l}/5</small></b><p>${d}</p><div class="nvpips">${[0,1,2,3,4].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>
   ${c?`<button type="button" class="btn2 nvup" data-up="${k}"${ok?'':' disabled'}>${navIco('materiali')}${c[0]} ${navIco('conchiglia')}${c[1]}</button>`:'<span class="nvmax">Massimo</span>'}</div>`}).join('')}</div>`,navPorto);
 document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const k=b.dataset.up,l=N.lv[k],c=NAVE_COST[l];if(!c||N.mat<c[0]||N.sh<c[1])return;const st0=navStage();
  N.mat-=c[0];N.sh-=c[1];N.lv[k]++;save();toast(NAVE_PARTS.find(p=>p[0]===k)[1]+' al livello '+N.lv[k]+(navStage()>st0?' · la nave cambia aspetto!':''));navYard()})}
/* Spedizioni */
function navExp(){const N=navS(),now=Date.now(),busy=new Set(N.sp.map(x=>x.h));
 const free=HEROES.filter(h=>owned(h)&&!S.team.includes(h.id)&&!busy.has(h.id));
 navPage(`${navHead('Le Spedizioni')}<p class="note shn">Le eroine che non sono in squadra possono partire con una scialuppa e tornare con materiali, Conchiglie e, a volte, un frammento di mappa.</p>
 <div class="nvexp">${[...Array(NAVE_SPN).keys()].map(i=>{const x=N.sp[i];if(!x)return`<div class="nvslot empty"><span>Molo libero</span><div class="nvdur">${NAVE_SPD.map(([h],j)=>`<button type="button" class="btn2" data-go="${j}"${free.length?'':' disabled'}>${h} ore</button>`).join('')}</div></div>`;
  const h=HERO[x.h],left=x.end-now;return`<div class="nvslot${left<=0?' ready':''}"><img src="${heroChibi(h)}" alt=""><span><b>${esc(h.name)}</b><small>${left>0?'Torna tra '+navH(left):'È tornata!'}</small></span>${left<=0?`<button type="button" class="btn" data-get="${i}">Raccogli</button>`:''}</div>`}).join('')}</div>
 ${free.length?'':'<p class="note">Tutte le eroine disponibili sono in squadra o già in mare.</p>'}`,navPorto);
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navPick(+b.dataset.go));
 document.querySelectorAll('[data-get]').forEach(b=>b.onclick=()=>{const x=N.sp[+b.dataset.get];if(!x||x.end>Date.now())return;const D=NAVE_SPD[x.d],m=navStiva(),
  mat=Math.round(navRnd(D[1])*m),sh=Math.round(navRnd(D[2])*m),mp=Math.random()<D[3]?1:0;N.mat+=mat;N.sh+=sh;N.mp+=mp;N.sp.splice(+b.dataset.get,1);save();
  toast(`${HERO[x.h].name} è tornata: +${mat} materiali, +${sh} Conchiglie${mp?', +1 frammento di mappa':''}`);navExp()});
 clearTimeout(navExp.t);navExp.t=setTimeout(()=>{if(document.querySelector('.nvexp'))navExp()},30000)}
function navPick(d){const N=navS(),busy=new Set(N.sp.map(x=>x.h)),L=HEROES.filter(h=>owned(h)&&!S.team.includes(h.id)&&!busy.has(h.id));
 navPage(`${navHead('Chi parte per '+NAVE_SPD[d][0]+' ore?')}<div class="nvpick">${L.map(h=>`<button type="button" data-h="${h.id}"><img src="${heroChibi(h)}" alt=""><span>${esc(h.name)}</span></button>`).join('')}</div>`,navExp);
 document.querySelectorAll('.nvpick [data-h]').forEach(b=>b.onclick=()=>{if(N.sp.length>=NAVE_SPN)return;N.sp.push({h:b.dataset.h,d,end:Date.now()+NAVE_SPD[d][0]*36e5});save();toast(HERO[b.dataset.h].name+' è salpata');navExp()})}
/* Bottega del Porto (formato evShop) */
function navShop(){const N=navS(),c=ensureC().cards,miss=NAVE_CORS.filter(id=>CARD['k:'+id]&&!(c['k:'+id]>0)),
 vsp=[1,2,3,4,5,6,7].filter(i=>CARD['ve:'+i]&&!(c['ve:'+i]>0));
 evShop({title:'Bottega del Porto',cur:navIco('conchiglia'),n:N.sh,bg:'img/nave_porto.jpg',note:'Le Conchiglie di vetro si trovano in viaggio e con le spedizioni.',back:navPorto,
  sections:[{h:'Busta Corsara',sub:miss.length?`${miss.length} costumi Corsara da trovare`:'Hai tutte le Corsare: ogni busta dà una copia',items:[{id:'busta',n:'Busta Corsara',sub:'Una carta variante Corsara a caso',price:NAVE_BUSTA,img:ARTF.has('nave_busta_corsara.jpg')?'img/nave_busta_corsara.jpg':null,ic:'🏴‍☠️',col:'#c88aff'}]},
   {h:'Provviste',sub:`al massimo ${NAVE_PVB_MAX} al giorno`,items:[{id:'pv',n:'Provviste extra',sub:`Oggi: ${N.pvb}/${NAVE_PVB_MAX}`,price:NAVE_PVB_COST,ic:'🍞',dis:N.pvb>=NAVE_PVB_MAX||N.pv>=9}]},
   {h:'Ricordi di Vespero',sub:'si vendono dopo aver finito il loro capitolo',items:vsp.filter(i=>N.cap>=i).map(i=>({id:'ve:'+i,n:CARD['ve:'+i].n,sub:'Carta speciale',price:NAVE_VSP,img:CARD['ve:'+i].img}))}],
  buy:id=>{let price=id==='busta'?NAVE_BUSTA:id==='pv'?NAVE_PVB_COST:NAVE_VSP;if(N.sh<price)return;
   if(id==='busta'){N.sh-=price;const pool=miss.length?miss:NAVE_CORS.filter(x=>CARD['k:'+x]);const pk=pool[Math.random()*pool.length|0],cd=CARD['k:'+pk],r=grant(cd);save();navCard(cd,r&&r.isNew);return}
   if(id==='pv'){if(N.pvb>=NAVE_PVB_MAX)return;N.sh-=price;N.pvb++;N.pv++;save();toast('+1 Provviste');navShop();return}
   if(/^ve:/.test(id)){N.sh-=price;grant(CARD[id]);save();toast('Nuovo Ricordo di Vespero nell\'album');navShop()}}})}
function navCard(cd,isNew){navPage(`${navHead(isNew?'Nuova Corsara!':'Busta Corsara')}<div class="nvcard">${cardFace(cd)}</div>
 <p class="note shn">${isNew?'Il costume è nell\'album, in Varianti › Corsara. Indossalo dalla scheda del personaggio.':'Ce l\'avevi già: vale una copia per la fusione.'}</p><div class="nvmenu"><button type="button" class="nvbtn big" id="nvAgain"><span><b>Torna alla Bottega</b></span></button></div>`,navShop);$('nvAgain').onclick=navShop}
setInterval(navBadge,30000);setTimeout(navBadge,500);
