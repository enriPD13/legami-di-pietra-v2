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
  <button type="button" class="nvbtn big" id="nvSail">${navIco('rotte')}<span><b>${N.v?'Riprendi il viaggio':'Salpa'}</b><small>${N.v?esc(NAVE_CAP[N.v.c])+' · tappa '+(N.v.t+1)+'/'+NAVE_N:'Il diario di bordo · '+N.cap+'/7 capitoli'}</small></span></button>
  <button type="button" class="nvbtn" id="nvYard">${navIco('cantiere')}<span><b>Cantiere</b><small>Migliora la nave</small></span></button>
  <button type="button" class="nvbtn${ready?' dot':''}" id="nvExp">${navIco('spedizione')}<span><b>Spedizioni</b><small>${N.sp.length}/${NAVE_SPN} in mare${ready?' · '+ready+' di ritorno!':''}</small></span></button>
  <button type="button" class="nvbtn" id="nvShop">${navIco('mercante')}<span><b>Bottega del Porto</b><small>Busta Corsara e altro</small></span></button>
 </div>`);
 $('nvSail').onclick=()=>N.v?navVoy():navDiario();$('nvYard').onclick=navYard;$('nvExp').onclick=navExp;$('nvShop').onclick=navShop}
function navDiario(){const N=navS();
 navPage(`${navHead('Il diario di bordo')}<p class="note shn">«Ho trovato questo quaderno tra le assi marce di un molo che non esiste più…» — Lumen</p><div class="nvcaps">${NAVE_CAP.map((n,i)=>{const open=chDone(NAVE_REQ[i]),prev=N.cap>=i,done=N.cap>i;
  return`<div class="nvcap${done?' done':''}${open&&prev?'':' lk'}"${open&&prev?` data-c="${i}" role="button"`:''}><span class="nvn">${i<6?i+1:'★'}</span><span><b>${esc(n)}</b><small>${done?'Completato · rigioca la rotta':!open?`Dopo l'epoca ${NAVE_EPO[i]} della storia`:!prev?'Prima completa il capitolo precedente':'Salpa · 1 Provviste'}</small></span>${open&&prev?navIco('rotte'):navIco('bloccato')}</div>`}).join('')}</div>`,navPorto);
 $('pkov').querySelectorAll('.nvcap[data-c]').forEach(b=>b.onclick=()=>navSail(+b.dataset.c))}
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

/* ================= Lotto 2: il viaggio =================
   Un viaggio costa 1 Provviste e ha 9 tappe: 8 a scelta tra 2 rotte (3 con Vele ≥ 3) e il boss della rotta.
   Rotte: battaglia, evento (dialogo con scelta), mercante, tesoro, tempesta, cantiere. Lo Scafo della nave è una seconda
   barra di vita che si conserva per tutto il viaggio: lo colpiscono i cannoni nemici (più la squadra soffre, più danni),
   le tempeste e alcune scelte; il cantiere lo ripara. Scafo a zero o battaglia persa: si torna in porto con metà bottino.
   Il viaggio si può interrompere e riprendere (stato in S.nave.v). Bonus della nave in battaglia: Cannoni +6% di danno a
   livello, Stiva +10% bottino a livello, alleato temporaneo +15% per una battaglia. Il primo boss battuto di ogni capitolo
   apre il successivo e regala la carta «Ricordo di Vespero» del capitolo; i capitoli finiti restano rigiocabili. */
const NAVE_N=9,NAVE_EL=['water','fire','light','earth','water','earth','light'];
const NAVE_T={bat:['battaglia','Battaglia','Un equipaggio nemico all\'orizzonte'],ev:['evento','Evento','Qualcosa galleggia sulla rotta'],mer:['mercante','Mercante','Una nave mercantile ammaina le vele'],
 tes:['tesoro','Tesoro','Un relitto da esplorare'],tem:['tempesta','Tempesta','Nuvole nere, vento forte'],can:['cantiere','Cantiere','Un approdo per riparare lo scafo'],boss:['boss','Boss della rotta','Lo scontro finale del capitolo']};
const NAVE_TW=[['bat',34],['ev',30],['mer',9],['tes',11],['tem',9],['can',7]];
const navHmax=()=>Math.round(100*(1+.2*navS().lv.scafo));
const navTx=c=>typeof NAVE_TXT!=='undefined'&&NAVE_TXT[c];
const navCP=c=>Math.max(NAVE_REQ[c],(typeof hellRef==='function'?hellRef():0)-6);  /* punto della storia dei nemici: mai sotto il capitolo che apre la rotta */
/* personaggi della Nave nei dialoghi */
[['nv_teo','Capitano Teo','teo'],['nv_tiro','Tiro','tiro'],['nv_mirella','Mirella Vane','mirella'],['nv_corvo','Corvo Basso','corvo'],['nv_odoardo','Odoardo Fiori','odoardo'],['nv_soraia','Soraia Kael','soraia']]
 .forEach(([k,n,f])=>{SPK[k]=ARTF.has('nave_pt_'+f+'.jpg')?{n,img:'nave_pt_'+f,side:'r'}:{n,ph:n[0],col:'#2a7ab8',side:'r'}});
/* nemici: 3 equipaggi + boss per capitolo, con gli sprite della Nave */
for(let c=1;c<=7;c++){const C=navTx(c-1);if(!C)continue;const bn=C.boss.replace(/\s*\(.*\)\s*/,'').trim();
 SPK['nv_b'+c]=ARTF.has('nave_pt_c'+c+'_boss.jpg')?{n:bn,img:'nave_pt_c'+c+'_boss',side:'r'}:{n:bn,ph:bn[0],col:'#c0392b',side:'r'};
 [0,1,2,'b'].forEach(k=>{const key='nv'+c+'_'+k,f=k==='b'?'nave_c'+c+'_boss_sprite.webp':'nave_c'+c+'_mob'+k+'.webp';
  EN[key]={n:k==='b'?bn:C.mob[k]||'Equipaggio nemico',img:key,col:k==='b'?'#ff8a5a':'#ffd27a',...(k===2?{elite:1}:{}),...(k==='b'?{boss:1}:{})};
  if(!IMG[key]){IMG[key]=new Image();IMG[key].dataset.src='img/'+(ARTF.has(f)?f:'spr_xm_0.webp')}})}
function navBuild(c,t,boss){for(let i=STAGES.length-1;i>=0;i--)if(STAGES[i].nv)STAGES.splice(i,1);
 const cP=navCP(c),wk=NAVE_EL[c],wk2=NX_EL[wk],K=k=>'nv'+(c+1)+'_'+k;
 const mob=(k,sc,el)=>e(K(k),Math.round((k>=2?6400:3800)*sc/50)*50,k>=2?1100:950,k>=2?3:2,0,el);
 const waves=boss?[[mob(0,1.2,wk),mob(1,1.2,wk2)],[e(K('b'),44000,2150,3,200,wk),mob(2,1.2,wk2)]]
  :[[mob(0,1,wk),mob(1,1,wk2)],[mob(1,1,wk),mob(2,1,wk2),mob(0,1,wk)],[mob(2,1.08,wk),mob(0,1,wk2)]].slice(0,t<3?2:3);
 WCH.NV={n:'La Nave · '+NAVE_CAP[c],bg:'nv'+(c+1),mob:[],boss:''};
 if(!WBG['nv'+(c+1)]){WBG['nv'+(c+1)]=new Image();WBG['nv'+(c+1)].dataset.src='img/nave_bg'+(c+1)+'.jpg'}
 const st={ch:'NV',id:'nv-'+c+'-'+(boss?'b':t),nv:1,nc:c,world:'nave',wi:t,at:[50,50],n:boss?navTx(c).boss:'Tappa '+(t+1),d:'',par:14,gold:0,exp:0,foe:boss?K('b'):K(t%3),boss:boss?1:0,
  dw:Math.min(11,Math.max(1,Math.round(cP/9))),waves};
 st.obj=stObj(5+t,t%7,boss);epBal(st,NAVE_N,cP,t);STAGES.push(st);
 const C=navTx(c);STORY[st.id]=boss&&C?{pre:C.bpre.map(x=>['nv_b'+(c+1),x])}:{};return STAGES.length-1}
/* bottino della tappa (la Stiva lo aumenta) */
function navLoot(o){const v=navS().v,st=navStiva();if(o.sh)v.loot.sh+=Math.round(o.sh*st);if(o.mat)v.loot.mat+=o.mat;if(o.mp)v.loot.mp+=o.mp;if(o.oro)v.loot.oro+=Math.round(o.oro*st/50)*50}
const navLootTxt=L=>[L.sh&&navIco('conchiglia')+'<b>'+L.sh+'</b>',L.mat&&navIco('materiali')+'<b>'+L.mat+'</b>',L.mp&&navIco('mappa')+'<b>'+L.mp+'</b>',L.oro&&'<b>'+L.oro.toLocaleString('it-IT')+'</b> oro'].filter(Boolean).join(' ')||'<small>stiva vuota</small>';
function navHull(d){const v=navS().v;v.hull=Math.max(0,Math.min(v.hmax,v.hull+d));return d}
function navOpts(){const N=navS(),v=N.v;if(v.t>=NAVE_N-1)return['boss'];const n=N.lv.vele>=3?3:2,out=[];let pool=NAVE_TW.slice();
 if(v.hull<v.hmax*.45&&!out.includes('can'))out.push('can');
 while(out.length<n&&pool.length){const tot=pool.reduce((a,x)=>a+x[1],0);let r=Math.random()*tot,i=0;for(;i<pool.length;i++){r-=pool[i][1];if(r<0)break}
  const k=pool[Math.min(i,pool.length-1)][0];pool=pool.filter(x=>x[0]!==k);if(!out.includes(k))out.push(k)}
 if(!out.includes('bat')&&v.t%3===2)out[0]='bat';return out}
function navSail(c){const N=navS();if(N.v){navVoy();return}if(!navCapOpen(c))return;if(N.pv<1){toast('Niente Provviste: tornano da sole ('+navPvNext()+')');return}
 if(N.pv>=NAVE_PV_MAX)N.pt=Date.now();N.pv--;const hm=navHmax();N.v={c,t:0,hull:hm,hmax:hm,loot:{sh:0,mat:0,mp:0,oro:0},ally:0,se:[],sb:[],o:null};N.v.o=navOpts();save();
 const C=navTx(c),go=()=>navVoy();
 if(C&&!S.seen['nvn'+c]){const ov=$('pkov');ov.classList.remove('on');playDialog([['lumen',C.nar],...C.rea]).then(()=>{S.seen['nvn'+c]=1;save();go()})}else go()}
/* la schermata del viaggio */
function navVoy(){const N=navS(),v=N.v;if(!v){navPorto();return}const C=navTx(v.c);if(!v.o)v.o=navOpts();
 const pips=[...Array(NAVE_N)].map((_,i)=>`<i class="${i<v.t?'on':i===v.t?'cur':''}${i===NAVE_N-1?' bs':''}"></i>`).join(''),hp=Math.round(100*v.hull/v.hmax);
 navPage(`${navHead(NAVE_CAP[v.c])}<p class="note shn">${C?esc(C.zona):''}</p>
 <div class="nvvoy" style="--nvbg:url(img/nave_bg${v.c+1}.jpg)"><div class="nvtrk">${pips}</div><small>Tappa ${v.t+1} di ${NAVE_N}</small>
  <div class="nvhull"><span>${navIco('scafo')} Scafo</span><div class="bar"><i style="width:${hp}%;background:${hp>50?'#4fd1a5':hp>25?'#ffb21a':'#ff4a5a'}"></i></div><b>${v.hull}/${v.hmax}</b></div>
  <div class="nvloot">Bottino: ${navLootTxt(v.loot)}${v.ally?' · <b>Alleato a bordo</b>':''}</div></div>
 <h3 class="nvh">${v.t>=NAVE_N-1?'La fine della rotta':'Scegli la rotta'}</h3>
 <div class="nvmenu">${v.o.map((k,i)=>`<button type="button" class="nvbtn${k==='boss'?' big':''}" data-o="${i}">${navIco(NAVE_T[k][0])}<span><b>${NAVE_T[k][1]}</b><small>${NAVE_T[k][2]}</small></span></button>`).join('')}
  <button type="button" class="nvbtn ghost" id="nvQuit"><span><b>Torna in porto</b><small>Il viaggio finisce: tieni metà del bottino</small></span></button></div>`,navPorto);
 $('pkov').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>navGo(v.o[+b.dataset.o]));
 $('nvQuit').onclick=()=>{if(confirmQuit())navEnd(false,'Hai invertito la rotta.')}}
let navQuitArm=0;const confirmQuit=()=>{if(Date.now()-navQuitArm<3000)return true;navQuitArm=Date.now();toast('Tocca di nuovo per tornare in porto');return false};
/* pagina di esito di una tappa */
function navOut(title,ic,txt,lines,next){navPage(`${navHead(title)}<div class="nvout">${navIco(ic)}<p>${txt}</p>${lines&&lines.length?`<ul class="rew">${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}</div>
 <div class="nvmenu"><button type="button" class="nvbtn big" id="nvNext"><span><b>${next?'Alla battaglia!':'Prosegui'}</b></span></button></div>`,navVoy);$('nvNext').onclick=next||navNext}
function navNext(){const N=navS(),v=N.v;if(!v)return navPorto();if(v.hull<=0)return navEnd(false,'Lo scafo ha ceduto: la Vetraia d\'Ossa rientra in porto trainata dalle scialuppe.');
 v.t++;v.o=navOpts();save();const C=navTx(v.c);
 if(C&&v.t%2===0&&v.t<NAVE_N-1){const L=C.bordo.map((_,i)=>i).filter(i=>!v.sb.includes(i));if(L.length){const i=L[Math.random()*L.length|0];v.sb.push(i);save();$('pkov').classList.remove('on');playDialog(C.bordo[i]).then(navVoy);return}}
 navVoy()}
/* effetti delle scelte degli eventi */
const NAVE_FX={'+pv':()=>{const N=navS();N.pv=Math.min(9,N.pv+1);return navIco('provviste')+' +1 Provviste'},'-pv':()=>{const N=navS();if(N.pv<1){navLoot({sh:-5});return navIco('provviste')+' Razioni tagliate: −5 Conchiglie'}N.pv--;return navIco('provviste')+' −1 Provviste'},
 '+oro':()=>{const o=Math.round(pwGold(navCP(navS().v.c))*.6/50)*50;navLoot({oro:o});return'+ oro nel bottino'},'-sc':()=>navIco('scafo')+' Scafo '+navHull(-Math.round(navS().v.hmax*.15)),
 '+sc':()=>navIco('scafo')+' Scafo +'+navHull(Math.round(navS().v.hmax*.2)),'+mp':()=>{navLoot({mp:1});return navIco('mappa')+' +1 frammento di mappa'},'+mat':()=>{navLoot({mat:3});return navIco('materiali')+' +3 materiali'},
 fer:()=>navIco('ferito')+' Un marinaio ferito: scafo '+navHull(-Math.round(navS().v.hmax*.08)),ally:()=>{navS().v.ally=1;return navIco('alleato')+' Un alleato vi aiuterà nella prossima battaglia (+15% danno)'}};
function navGo(k){const N=navS(),v=N.v,C=navTx(v.c);
 if(k==='bat'||k==='boss')return navFight(k==='boss');
 if(k==='ev'&&C){let L=C.ev.map((_,i)=>i).filter(i=>!v.se.includes(i));if(!L.length){v.se=[];L=C.ev.map((_,i)=>i)}const i=L[Math.random()*L.length|0],E=C.ev[i];v.se.push(i);save();
  navPage(`${navHead('Evento')}<div class="nvout">${navIco('evento')}<h3>${esc(E.t)}</h3><p>${esc(E.s)}</p></div><div class="nvmenu one">${E.c.map((c,j)=>`<button type="button" class="nvbtn" data-c="${j}"><span><b>${esc(c.t)}</b></span></button>`).join('')}</div>`,navVoy);
  $('pkov').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const ch=E.c[+b.dataset.c],lines=ch.e.filter(x=>NAVE_FX[x]).map(x=>NAVE_FX[x]());save();
   navOut(E.t,'evento',esc(ch.o),lines,ch.e.includes('bat')?()=>navFight(false):null)});return}
 if(k==='tes'){const sh=navRnd([10,20]),mat=navRnd([1,3]),mp=Math.random()<.3?1:0;navLoot({sh,mat,mp});save();
  return navOut('Tesoro','tesoro','Il relitto è ancora pieno di casse: l\'equipaggio le issa a bordo prima che la marea se le riprenda.',[navIco('conchiglia')+' +'+Math.round(sh*navStiva())+' Conchiglie',navIco('materiali')+' +'+mat+' materiali',...(mp?[navIco('mappa')+' +1 frammento di mappa']:[])])}
 if(k==='can'){const d=navHull(Math.round(v.hmax*.35));navLoot({mat:1});save();return navOut('Cantiere','cantiere','Un approdo tranquillo: si calafata, si rinforzano le assi, si riparano le vele.',[navIco('scafo')+' Scafo +'+d,navIco('materiali')+' +1 materiale'])}
 if(k==='tem'){const vl=N.lv.vele;navPage(`${navHead('Tempesta')}<div class="nvout">${navIco('tempesta')}<p>Il cielo diventa di piombo e il mare si alza. Le Vele (livello ${vl}) reggeranno?</p></div><div class="nvmenu one">
   <button type="button" class="nvbtn" id="nvT1"><span><b>Ammainare le vele</b><small>Si perde poco scafo, nessun guadagno</small></span></button>
   <button type="button" class="nvbtn" id="nvT2"><span><b>Sfidare il vento</b><small>Più danni, ma si raggiunge un relitto</small></span></button></div>`,navVoy);
  $('nvT1').onclick=()=>{const d=navHull(-Math.round(v.hmax*Math.max(.04,.12-.02*vl)));save();navOut('Tempesta','tempesta','Il vento passa sopra la Vetraia d\'Ossa come una mano pesante. Quando torna la calma, si contano le assi.',[navIco('scafo')+' Scafo '+d])};
  $('nvT2').onclick=()=>{const d=navHull(-Math.round(v.hmax*Math.max(.1,.26-.03*vl))),sh=navRnd([14,22]);navLoot({sh,mat:1});save();navOut('Tempesta','tempesta','Con le vele tese fino a strapparsi, la nave taglia la tempesta e trova un relitto spinto dalle onde.',[navIco('scafo')+' Scafo '+d,navIco('conchiglia')+' +'+Math.round(sh*navStiva())+' Conchiglie',navIco('materiali')+' +1 materiale'])};return}
 if(k==='mer'){const P=[['rip','Riparare lo scafo','+30% di scafo',15],['mat','Comprare materiali','+3 materiali nel bottino',20],['pv','Comprare Provviste','+1 Provviste',45]];
  const draw=()=>{navPage(`${navHead('Mercante')}<div class="nvout">${navIco('mercante')}<p>«Merce onesta per marinai disonesti», dice il mercante. Si paga in Conchiglie.</p></div><div class="nvmenu one">${P.map(p=>`<button type="button" class="nvbtn" data-m="${p[0]}"${N.sh<p[3]||(p[0]==='rip'&&v.hull>=v.hmax)||(p[0]==='pv'&&N.pv>=9)?' disabled':''}><span><b>${p[1]}</b><small>${p[2]}</small></span><em>${navIco('conchiglia')}${p[3]}</em></button>`).join('')}
   <button type="button" class="nvbtn big" id="nvNext"><span><b>Prosegui</b></span></button></div>`,navVoy);
   $('pkov').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const p=P.find(x=>x[0]===b.dataset.m);if(N.sh<p[3])return;N.sh-=p[3];
    if(p[0]==='rip')navHull(Math.round(v.hmax*.3));else if(p[0]==='mat')v.loot.mat+=3;else N.pv++;save();toast(p[1]+': fatto');draw()});$('nvNext').onclick=navNext};draw();return}
 navNext()}
/* battaglia in mare */
function navFight(boss){const v=navS().v,i=navBuild(v.c,v.t,boss);$('pkov').classList.remove('on');$('pkov').innerHTML='';const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}
{const ss=startStage;startStage=function(i){const r=ss(i),st=STAGES[i];if(st&&st.nv&&Array.isArray(TEAM)){const N=navS(),v=N.v,b=1+.06*N.lv.cann+(v&&v.ally?.15:0);TEAM.forEach(u=>u.atk=Math.round(u.atk*b));
  if(v){v.ally=0;const t=$('ttl');if(t)t.textContent=NAVE_CAP[v.c]+' · ⚓ '+v.hull+'/'+v.hmax}}return r}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.nv))return fi(win,retired);busy=true;const N=navS(),v=N.v,box=$('overIn');
 if(!v){show('home');return}
 if(!win){box.innerHTML=`<h2>${retired?'Ritirata':'Sconfitta'} in mare</h2><p class="note">L'equipaggio nemico ha la meglio: la Vetraia d'Ossa torna in porto con metà del bottino.</p><div class="row2"><button class="btn" type="button" id="nvOut">Al porto</button></div>`;
  $('over').classList.add('on');$('nvOut').onclick=()=>{show('home');navEnd(false,'Sconfitta in mare.')};return}
 const boss=!!stage.boss,cp=navCP(v.c),lost=Math.round(v.hmax*((boss?.08:.04)+.2*(1-team.hp/team.max)));navHull(-lost);
 navLoot({sh:navRnd(boss?[30,45]:[8,14]),mat:boss?4:navRnd([1,2]),mp:boss?2:0,oro:pwGold(cp)*(boss?1.2:.4)});save();
 if(boss){const C=navTx(v.c),L=C?[...C.bpost.map(x=>['nv_b'+(v.c+1),x]),...(C.fin?[['lumen',C.fin],['lumen',C.riv],...C.frea]:[])]:[];
  setTimeout(()=>playDialog(L).then(()=>{show('home');navEnd(true)}),500);return}
 box.innerHTML=`<h2>Vittoria in mare</h2><p class="note">I cannoni nemici hanno colpito lo scafo: −${lost}. Scafo ${v.hull}/${v.hmax}.</p><ul class="rew"><li>Bottino finora<b class="nvlt">${navLootTxt(v.loot)}</b></li></ul>
  <div class="row2"><button class="btn" type="button" id="nvGo">Continua il viaggio ▸</button></div>`;$('over').classList.add('on');
 $('nvGo').onclick=()=>{show('home');navNext()}}}
/* fine del viaggio: si consegna il bottino (metà se si torna sconfitti) */
function navEnd(win,why){const N=navS(),v=N.v;if(!v)return navPorto();const L={...v.loot},k=win?1:.5;['sh','mat','mp'].forEach(x=>L[x]=Math.floor(L[x]*k));L.oro=Math.round(L.oro*k/50)*50;
 N.sh+=L.sh;N.mat+=L.mat;N.mp+=L.mp;S.gold+=L.oro;if(typeof setGold==='function')setGold();
 const first=win&&N.cap===v.c,c=v.c;let card=null;if(first){N.cap=c+1;const cd=CARD['ve:'+(c+1)];if(cd&&!(ensureC().cards[cd.id]>0)){grant(cd);card=cd}}
 delete N.v;save();const C=navTx(c);
 navPage(`${navHead(win?'Rotta completata':'Ritorno in porto')}<div class="nvout">${navIco(win?'tesoro':'porto')}
  <p>${win?(first?`Capitolo ${c<6?c+1:'leggendario'} completato: «${esc(NAVE_CAP[c])}».`:'Rotta completata di nuovo.'):esc(why||'')}</p>${win&&first&&C&&C.cons?`<p class="note shn">${esc(C.cons[0].toUpperCase()+C.cons.slice(1).replace(/\.+$/,''))}.</p>`:''}
  <ul class="rew"><li>Bottino${win?'':' (metà)'}<b>${navLootTxt(L)}</b></li>${first&&c<6?`<li>Nuovo capitolo<b>${esc(NAVE_CAP[c+1])}</b></li>`:''}</ul>${card?`<div class="nvcard">${cardFace(card)}</div><p class="note shn">Nuovo Ricordo di Vespero nell'album.</p>`:''}</div>
  <div class="nvmenu"><button type="button" class="nvbtn big" id="nvNext"><span><b>Al porto</b></span></button></div>`,navPorto);$('nvNext').onclick=navPorto}
setInterval(navBadge,30000);setTimeout(navBadge,500);
