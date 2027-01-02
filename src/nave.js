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
const navStiva=()=>1+.1*navS().lv.stiva,navStivaV=()=>{const v=navS().v;return navStiva()*(1+NAVE_RFV.st*(v&&v.rf&&v.rf.st||0))};/* in viaggio contano anche i rinforzi */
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
 b.innerHTML=`<img class="orbic" src="img/orb_ship.png" alt=""><span>Nave</span>`;b.onclick=()=>navOpen()?navPorto():navLocked();orbs.appendChild(b)}}
function navBadge(){const b=$('orbShip');if(!b||!S)return;const op=navOpen();b.classList.toggle('lk',!op);b.setAttribute('aria-label',op?'La Nave dell\'Avventura':'La Nave dell\'Avventura: si apre dopo l\'epoca 8');
 const N=op?navS():null;b.classList.toggle('dot',!!N&&N.sp.some(x=>x.end<=Date.now()))}
function navLocked(){$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${navIco('bloccato')} La Nave dell'Avventura</h2>
 <p>Un vecchio diario di bordo aspetta di essere letto. La Nave salpa quando hai completato l'<b>epoca ${NAVE_EPO[0]}</b> della storia (capitolo ${NAVE_REQ[0]}).</p>`;$('modal').classList.add('on');$('cls').onclick=closeModal}
/* ---------- il Porto ---------- */
function navHead(title,back){const N=navS();return`<div class="arh"><button type="button" class="arbk" id="nvBack" aria-label="Indietro">‹</button><h2>${esc(title)}</h2><div class="esm">${navIco('conchiglia')}<b>${N.sh.toLocaleString('it-IT')}</b></div></div>
 <div class="nvres"><span title="Provviste">${navIco('provviste')}<b>${N.pv}/${NAVE_PV_MAX}</b><small>${navPvNext()}</small></span><span title="Materiali">${navIco('materiali')}<b>${N.mat}</b><small>materiali</small></span><span title="Frammenti di mappa">${navIco('mappa')}<b>${N.mp}</b><small>frammenti</small></span></div><!--corpo-->`}
/* cornice dell'Arena: testata e risorse ferme, il resto scorre; <!--piede--> separa il pulsante principale in fondo. Le note lunghe si aprono con un tocco */
function navPage(html,back){const ov=$('pkov'),[h,r='']=html.split('<!--corpo-->'),[b,f='']=r.split('<!--piede-->');ov.innerHTML=`<div class="arw uibg nvpg" style="--ac:#5fd8d0;--ac2:#d8fffb;--pbg:url(img/nave_porto.jpg)">${h}<div class="arb">${b}</div>${f?`<div class="arf">${f}</div>`:''}</div>`;
 {const N=[...ov.querySelectorAll('.note.nvi')],H=ov.querySelector('.arh');if(N.length&&H){const g=H.lastElementChild,r=document.createElement('div');r.className='arr';g.replaceWith(r);r.append(infoB(H.querySelector('h2').textContent,N.map(n=>n.innerHTML)),g);N.forEach(n=>n.remove())}}/* spiegazioni dietro al «?» */
 ov.querySelectorAll('.arb>.note.shn').forEach(n=>{if(n.textContent.length>105){n.classList.add('ntcl');n.innerHTML='<span>'+n.innerHTML+'</span>';n.setAttribute('role','button');n.tabIndex=0;n.onclick=()=>n.classList.toggle('op')}});ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 $('nvBack').onclick=back||(()=>{ov.classList.remove('on');ov.innerHTML='';navBadge()})}
function navPorto(){navS();if(typeof navShipCards==='function')navShipCards();const st=navStage(),N=navS(),ready=N.sp.filter(x=>x.end<=Date.now()).length,tg=typeof navTgOpen==='function'&&navTgOpen(),tgd=tg&&navTgDone();
 const tile=(id,ic,n,sub,o={})=>`<button type="button" class="nvt${o.dot?' dot':''}${o.lk?' lk':''}" id="${id}">${navIco(ic)}<b>${n}</b><small>${sub}</small></button>`,bst=Object.keys(CARD).filter(k=>k.startsWith('k:')&&!(ensureC().cards[k]>0)).length;
 navPage(`${navHead('La Nave')}
 <div class="nvhero"><img src="img/nave_stadio${st}.webp" alt=""><div><small>aspetto ${st} di 4</small><b>La Vetraia d'Ossa</b></div><button type="button" class="esq" id="nvGuide" aria-label="Guida della Nave"></button></div>
 <div class="nvtl">${tile('nvExp','spedizione','Spedizioni',ready?(ready===1?'una è tornata!':ready+' sono tornate!'):N.sp.length?N.sp.length+' su '+NAVE_SPN+' in mare':'moli liberi',{dot:ready})}${tile('nvYard','cantiere','Cantiere','livello '+navLvTot()+' su 20')}${tile('nvShop','mercante','Bottega',bst?bst+(bst===1?' Corsara da trovare':' Corsare da trovare'):'Corsare complete')}
 ${tile('nvTgB','taglia','Bacheca',tg&&!tgd?'ricercato!':navOrLeft()?(navOrLeft()===1?'1 ordine':navOrLeft()+' ordini'):'tutto fatto',{dot:tg&&!tgd||navOrReady()})}${tile('nvMapB','mappa','Mappa',N.mp?(N.mp===1?'1 frammento':N.mp+' frammenti'):'cerca frammenti')}${tile('nvDiaB','evento','Diario',N.cap+' capitoli su 7')}</div><!--piede-->
 <button type="button" class="btn argo" id="nvSail">${N.v?'Riprendi il viaggio':'Salpa'}<small>${N.v?esc(NAVE_CAP[N.v.c])+' · tappa '+(N.v.t+1)+' di '+NAVE_N:'1 Provviste · scegli la rotta'}</small></button>`);
 $('pkov').querySelector('.nvpg').classList.add('nvhm');$('nvSail').onclick=()=>N.v?navVoy():navDiario();$('nvDiaB').onclick=navDiario;$('nvYard').onclick=navYard;$('nvExp').onclick=navExp;$('nvShop').onclick=navShop;
 $('nvGuide').onclick=navGuide;$('nvTgB').onclick=navBach;$('nvMapB').onclick=navMap}
function navDiario(){const N=navS();
 navPage(`${navHead('Il diario di bordo')}<p class="note shn">«Ho trovato questo quaderno tra le assi marce di un molo che non esiste più…» — Lumen</p><div class="nvcaps">${NAVE_CAP.map((n,i)=>{const open=chDone(NAVE_REQ[i]),prev=N.cap>=i,done=N.cap>i;
  return`<div class="nvcap${done?' done':''}${open&&prev?'':' lk'}"${open&&prev?` data-c="${i}" role="button"`:''}><span class="nvn">${i<6?i+1:'★'}</span><span><b>${esc(n)}</b><small>${done?'Completato · rigioca la rotta':!open?`Dopo l'epoca ${NAVE_EPO[i]} della storia`:!prev?'Prima completa il capitolo precedente':'Salpa · 1 Provviste'}</small></span>${open&&prev?navIco('rotte'):navIco('bloccato')}</div>`}).join('')}</div>`,navPorto);$('pkov').querySelector('.nvpg').classList.add('nvdia');
 $('pkov').querySelectorAll('.nvcap[data-c]').forEach(b=>b.onclick=()=>navSail(+b.dataset.c))}
/* Cantiere */
function navYard(){const N=navS();
 navPage(`${navHead('Il Cantiere')}<p class="note shn nvi">Ogni 5 livelli totali la Vetraia d'Ossa cambia aspetto.</p><div class="nvparts">${NAVE_PARTS.map(([k,n,d])=>{const l=N.lv[k],c=NAVE_COST[l],ok=c&&N.mat>=c[0]&&N.sh>=c[1];
  return`<div class="nvpart">${navIco(NAVE_PICO[k])}<div><b>${n} <small>liv. ${l}/5</small></b><p>${d}</p><div class="nvpips">${[0,1,2,3,4].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>
   ${c?`<button type="button" class="btn2 nvup" data-up="${k}"${ok?'':' disabled'}><span class="${N.mat<c[0]?'mn':''}">${navIco('materiali')}${c[0]}</span><span class="${N.sh<c[1]?'mn':''}">${navIco('conchiglia')}${c[1]}</span></button>`:'<span class="nvmax">Massimo</span>'}</div>`}).join('')}</div>`,navPorto);
 document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const k=b.dataset.up,l=N.lv[k],c=NAVE_COST[l];if(!c||N.mat<c[0]||N.sh<c[1])return;const st0=navStage();
  N.mat-=c[0];N.sh-=c[1];N.lv[k]++;save();if(navStage()>st0)navShipCards();toast(NAVE_PARTS.find(p=>p[0]===k)[1]+' al livello '+N.lv[k]+(navStage()>st0?' · la nave cambia aspetto!':''));navYard()})}
/* Spedizioni: una squadra di 1-4 personaggi fuori formazione (31/12/2026: esperienza e affinità, affinita.js). La forza (livello + equipaggiamento, rispetto al punto della storia)
   decide la probabilità di tornare con il bottino pieno e quanto è ricco; chi è in mare non può entrare in squadra fino al rientro. */
const NAVE_SPQ=[1.45,2.4,3.35],NAVE_SPH=4;/* forza richiesta per 2/4/8 ore; eroine per scialuppa */
const navSpHs=x=>x.hs||(x.h?[x.h]:[]);
const navAway=()=>new Set(navS().sp.flatMap(navSpHs));
function navHeroR(h){const P=pwTeam(Math.max(18,typeof hellRef==='function'?hellRef():18)),s=stats(h);return Math.sqrt(Math.max(.01,(s.atk/P.atk)*(s.hp/(P.hp/4))))}
const navEqN=h=>((S.heroes[h.id]||{}).eq||[]).filter(Boolean).length;
function navSpOdds(ids,d){const R=ids.reduce((a,id)=>a+navHeroR(HERO[id]),0),q=R/NAVE_SPQ[d];af=afMean(ids),c4=ids.length===4&&new Set(ids.map(id=>HERO[id].cls)).size===4;return{R,q,af,c4,p:Math.max(.25,Math.min(.97,.25+.55*q+.02*af+(c4?.05:0))),lm:(.7+.3*Math.min(2,q))*(1+.02*af)}}
function navExp(){const N=navS(),now=Date.now(),away=navAway();
 const free=HEROES.filter(h=>owned(h)&&!S.team.includes(h.id)&&!away.has(h.id)),nb=afList().length;
 navPage(`${navHead('Le Spedizioni')}<p class="note shn nvi">Fino a ${NAVE_SPH} reclute fuori squadra per scialuppa. In mare guadagnano <b>esperienza</b> e <b>affinità</b>, e portano materiali e Conchiglie. Finché sono via non possono combattere.</p>
 <div class="nvexp">${[...Array(NAVE_SPN).keys()].map(i=>{const x=N.sp[i];if(!x)return`<div class="nvslot empty"><span>Molo libero</span><div class="nvdur">${NAVE_SPD.map(([h],j)=>`<button type="button" class="btn2" data-go="${j}"${free.length?'':' disabled'}>${h} ore</button>`).join('')}</div></div>`;
  const hs=navSpHs(x),left=x.end-now;return`<div class="nvslot nvsea${left<=0?' ready':''} n${hs.length}"><div class="nvcr">${hs.map(id=>`<span><img src="${heroChibi(HERO[id])}" alt=""><b${/\S{12,}/.test(HERO[id].name)?' class="lng"':''}>${esc(HERO[id].name)}</b></span>`).join('')}</div><div class="nvsf"><small>${left>0?'Torna tra <b>'+navH(left)+'</b>':'<b>Sono in porto!</b>'}</small>${x.p?`<small>Successo <b>${Math.round(x.p*100)}%</b></small>`:''}${left<=0?`<button type="button" class="btn" data-get="${i}">Raccogli</button>`:''}</div></div>`}).join('')}</div>
 ${free.length?'':'<p class="note">Tutti i personaggi disponibili sono in squadra o già in mare.</p>'}
 <div class="nvmenu"><button type="button" class="nvbtn big" id="nvAf"><i class="afh one" style="--v:100%"></i><span><b>Affinità</b><small>${nb?nb+(nb===1?' coppia':' coppie')+' a bordo':'nessun legame ancora: falle salpare insieme'}</small></span></button></div>`,navPorto);
 $('nvAf').onclick=afPage;
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navPick(+b.dataset.go,[]));
 document.querySelectorAll('[data-get]').forEach(b=>b.onclick=()=>{const x=N.sp[+b.dataset.get];if(!x||x.end>Date.now())return;const D=NAVE_SPD[x.d],ok=x.ok!=null?x.ok:1,m=navStiva()*(x.lm||1)*(ok?1:.3),
  mat=Math.max(1,Math.round(navRnd(D[1])*m)),sh=Math.round(navRnd(D[2])*m),mp=ok&&Math.random()<D[3]*(x.lm||1)?1:0,hs=navSpHs(x);N.mat+=mat;N.sh+=sh;N.mp+=mp;N.sp.splice(+b.dataset.get,1);
  const X=navSpXp(hs,x.d,ok,x.q,x.af),P=afGain(hs,x.d,ok);save();if(typeof qEv==='function')qEv('nv_sp');
  navSpEnd(ok,[navIco('materiali')+' +'+mat,navIco('conchiglia')+' +'+sh,...(mp?[navIco('mappa')+' +1']:[])],X,P)});
 clearTimeout(navExp.t);navExp.t=setTimeout(()=>{if(document.querySelector('.nvexp'))navExp()},30000)}
/* rientro: bottino, esperienza di ognuna (barra che si riempie) e cuori delle coppie */
function navSpEnd(ok,loot,X,P){const sc=P.filter(p=>p.sc);
 navPage(`${navHead(ok?'Bottino pieno!':'Ritorno difficile')}<div class="nvback${ok?' ok':''}"><p>${ok?'La scialuppa rientra carica fino all\'orlo.':'Il mare è stato più forte: stiva quasi vuota, ma qualcosa si impara sempre.'}</p><div class="nvloot">${loot.map((l,i)=>`<span style="--i:${i}">${l}</span>`).join('')}</div>
 ${X.map((x,i)=>`<div class="nvxp${x.up?' up':''}" style="--i:${i};--c:${EL[HERO[x.id].el].c}"><img src="${heroChibi(HERO[x.id])}" alt=""><span><b>${esc(HERO[x.id].name)}</b><i class="bar"><i style="--a:${x.up?0:x.f0}%;--b:${x.f1}%"></i></i><small>${x.max?x.max:'+'+x.pc+'% di un livello'}</small></span><em>${x.up?`<u>Liv. ${x.l0}</u>Liv. ${x.l1}!`:'Liv. '+x.l1}</em></div>`).join('')}
 ${P.length?`<h3 class="nvh3">Affinità</h3><div class="afgr">${P.map(p=>afRow(p.a,p.b,p.n>p.o?'cresce!':'')).join('')}</div>`:''}
 ${sc.map((p,i)=>`<button type="button" class="nvbtn big afsc" data-sc="${i}"><i class="afh one" style="--v:100%"></i><span><b>${esc(HERO[p.a].name)} e ${esc(HERO[p.b].name)}</b><small>Nuova scena a ${p.sc} cuori · +${AF_FR[p.sc]} Frammenti di ricordo</small></span></button>`).join('')}</div>
 <div class="nvmenu"><button type="button" class="nvbtn big" id="nvNext"><span><b>Prosegui</b></span></button></div>`,navExp);
 $('nvNext').onclick=navExp;document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const p=sc[+b.dataset.sc];afScene(p.a,p.b,p.sc)})}
/* esperienza: quota del livello di ciascuna (ore e risultato); un quarto se è già alla media della squadra; +20% con molta forza, +25% con 5 cuori */
const NAVE_XP=[[.2,.06],[.45,.15],[1,.3]];
const navXpF=(h,d,ok,q,af)=>NAVE_XP[d][ok?0:1]*(S.heroes[h.id].lv<teamAvgLv()?1:.25)*(1+.2*Math.max(0,Math.min(1,(q||1)-1)))*(1+.05*(af||0));
const navMax=h=>S.heroes[h.id].lv<lvCap(h)?'':S.heroes[h.id].lv>=RCAP[hrk(h)]?'Al massimo: fondi la carta':'Fermo al tuo livello giocatore';
const navNeed=h=>CURVES[hkey(h)].exp[S.heroes[h.id].lv-1]||1;
function navSpXp(hs,d,ok,q,af){return hs.filter(id=>S.heroes[id]).map(id=>{const h=HERO[id],st=S.heroes[id],l0=st.lv,f0=Math.min(100,st.exp/navNeed(h)*100),k=navXpF(h,d,ok,q,af),full=S.heroes[id].lv>=RCAP[hrk(h)];
  if(!full)gainExp(h,Math.round(navNeed(h)*k));const m=navMax(h);return{id,l0,l1:st.lv,up:st.lv>l0,f0:Math.round(f0),f1:m?100:Math.round(Math.min(100,st.exp/navNeed(h)*100)),pc:Math.round(k*100),max:st.lv>l0?'':m}})}
/* scelta della squadra: ordine e filtro restano salvati (N.ord = [criterio, verso], N.fil = classe) */
const NAVE_ORD=[['lv','Livello'],['fz','Forza'],['og','Oggetti'],['cl','Classe'],['rk','Rarità'],['af','Affinità']];
function navSort(L,sel){const N=navS(),[k,v]=N.ord||['lv',-1],af=h=>sel.length?afMean([...sel.filter(i=>i!==h.id),h.id]):Math.max(0,...afList().filter(p=>p.a===h.id||p.b===h.id).map(p=>p.v));
 const f={lv:h=>S.heroes[h.id].lv,fz:navHeroR,og:navEqN,cl:h=>h.cls,rk:hrk,af}[k];return L.map(h=>[f(h),navHeroR(h),h]).sort((a,b)=>(a[0]-b[0])*v||b[1]-a[1]).map(x=>x[2])}
function navPick(d,sel,keep){const N=navS(),away=navAway(),All=HEROES.filter(h=>owned(h)&&!S.team.includes(h.id)&&!away.has(h.id)),fil=N.fil||0,L=navSort(All.filter(h=>!fil||h.cls===fil),sel),[ok,ov]=N.ord||['lv',-1];
 const o=sel.length?navSpOdds(sel,d):null,D=NAVE_SPD[d],rg=(a,m)=>Math.round(a[0]*m)+'-'+Math.round(a[1]*m),m=o?navStiva()*o.lm:1,sc=keep&&document.querySelector('.nvpg'),top=sc?sc.scrollTop:0;
 navPage(`${navHead('Spedizione di '+D[0]+' ore')}
 <div class="nvsum"><div class="nvsq">${[...Array(NAVE_SPH).keys()].map(i=>sel[i]?`<button type="button" data-rm="${sel[i]}" aria-label="Togli ${esc(HERO[sel[i]].name)}"><img src="${heroChibi(HERO[sel[i]])}" alt=""><small>${esc(HERO[sel[i]].name)}</small></button>`:'<span class="nvsq0">+</span>').join('')}</div>
  <div class="nvpw"><span>Forza</span><div class="bar"><i style="width:${o?Math.min(100,o.q/1.6*100):0}%"></i><em style="left:${100/1.6}%"></em></div><b>${o?Math.round(o.q*100)+'%':'—'}</b></div>
  <div class="nvpw afl"><span>Affinità</span>${afH(o?o.af:0)}<small>${!o||sel.length<2?'servono almeno 2 reclute':o.af?`bottino +${Math.round(o.af*2)}% · exp +${Math.round(o.af*5)}%`:'nasce navigando insieme'}</small></div>
    <div class="nvodds"><span>Successo <b>${o?Math.round(o.p*100)+'%':'—'}</b>${o&&o.c4?' <u class="nvc4">4 classi</u>':''}</span><span>${navIco('materiali')}${o?rg(D[1],m):'?'}</span><span>${navIco('conchiglia')}${o?rg(D[2],m):'?'}</span><span>${navIco('mappa')}${o?Math.round(Math.min(1,D[3]*o.lm)*100)+'%':'?'}</span></div>
  <button type="button" class="btn wide" id="nvGoSp"${sel.length?'':' disabled'}>Salpa per ${D[0]} ore</button></div>
 <div class="nvord" role="group" aria-label="Ordina per">${NAVE_ORD.map(([k,n])=>`<button type="button" data-ord="${k}" aria-pressed="${k===ok}">${n}<i>${k===ok?(ov<0?'▼':'▲'):''}</i></button>`).join('')}</div>
 <div class="nvfil" role="group" aria-label="Mostra">${[0,1,4,2,3].map(c=>`<button type="button" data-fil="${c}" aria-pressed="${c===fil}"${c?` style="--c:${CLSC[c]}"`:''}>${c?`<i></i>${CLS[c]}`:'Tutti'}</button>`).join('')}</div>
 <div class="nvpick">${L.map(h=>{const on=sel.includes(h.id),st=S.heroes[h.id],mx=navMax(h),n=navEqN(h),q=o?o.q:1,k=Math.round(navXpF(h,d,1,q,on||!sel.length?(o?o.af:0):afMean([...sel,h.id].slice(-NAVE_SPH)))*100),a=sel.length&&!on?afMean([h.id,...sel],h.id):0;
  return`<button type="button" class="${on?'on':''}" data-h="${h.id}" aria-pressed="${on}" style="--c:${CLSC[h.cls]}">${rkLabel(hrk(h))}<img src="${heroChibi(h)}" alt=""><b>${esc(h.name)}</b><span class="nvlv">Liv. ${st.lv}<small>/${lvCap(h)}</small></span><span class="nveq"><i class="nvsw" aria-label="Oggetti"></i>${n}/8</span><span class="nvgx${mx?' mx':''}">${mx?(mx[0]==='A'?'livello max':'livello tuo max'):'+'+k+'% exp'}</span>${a?afH(a):''}</button>`}).join('')||'<p class="note">Nessuno di questa classe è libero.</p>'}</div>`,navExp);
 const go=(s,k)=>navPick(d,s,1);{const p=document.querySelector('.nvpg');if(p&&top)p.scrollTop=top}
 document.querySelectorAll('[data-ord]').forEach(b=>b.onclick=()=>{const k=b.dataset.ord;N.ord=k===ok?[k,-ov]:[k,k==='cl'?1:-1];save();go(sel)});
 document.querySelectorAll('[data-fil]').forEach(b=>b.onclick=()=>{N.fil=+b.dataset.fil;save();go(sel)});
 document.querySelectorAll('.nvpick [data-h]').forEach(b=>b.onclick=()=>{const id=b.dataset.h,i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else if(sel.length<NAVE_SPH)sel.push(id);else{toast('Al massimo '+NAVE_SPH+' reclute per scialuppa');return}go(sel)});
 document.querySelectorAll('.nvsq [data-rm]').forEach(b=>b.onclick=()=>{sel.splice(sel.indexOf(b.dataset.rm),1);go(sel)});
 $('nvGoSp').onclick=()=>{if(!sel.length||N.sp.length>=NAVE_SPN)return;const q=navSpOdds(sel,d);N.sp.push({hs:sel.slice(),d,end:Date.now()+D[0]*36e5,p:q.p,lm:q.lm,q:q.q,af:q.af,ok:Math.random()<q.p?1:0});save();
  if(typeof qEv==='function')qEv('nv_spgo',sel.length);toast(sel.length>1?'La squadra ha preso il largo':HERO[sel[0]].name+' ha preso il largo');navExp()}}
/* chi è in mare non può entrare in squadra */
{const rh=rosterHTML;rosterHTML=function(){let h=rh();try{navAway().forEach(id=>{h=h.replace(`data-h="${id}" style=`,`data-h="${id}" data-away="1" style=`).replace(new RegExp(`(data-h="${id}" data-away="1"[^>]*>)`),'$1<i class="gro-away">⛵ in mare</i>')})}catch(e){}return h}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-act=hero][data-away]');if(!b||typeof sqSlot==='undefined'||sqSlot===null)return;ev.stopPropagation();ev.preventDefault();
 const x=navS().sp.find(y=>navSpHs(y).includes(b.dataset.h));toast(HERO[b.dataset.h].name+' è in spedizione: torna tra '+navH(x?x.end-Date.now():0))},true);
function navShop(){const N=navS(),c=ensureC().cards,miss=NAVE_CORS.filter(id=>CARD['k:'+id]&&!(c['k:'+id]>0)),
 vsp=[1,2,3,4,5,6,7].filter(i=>CARD['ve:'+i]&&!(c['ve:'+i]>0));
 evShop({title:'Bottega del Porto',ac:'#5fd8d0',ac2:'#d8fffb',cur:navIco('conchiglia'),n:N.sh,bg:'img/nave_porto.jpg',note:'Le Conchiglie di vetro si trovano in viaggio e con le spedizioni.',back:navPorto,
  sections:[{h:'Busta Corsara',sub:miss.length?`${miss.length} costumi Corsara da trovare`:'Hai tutte le Corsare: ogni busta dà una copia',items:[{id:'busta',n:'Busta Corsara',sub:'Una carta variante Corsara a caso',price:NAVE_BUSTA,img:ARTF.has('nave_busta_corsara.jpg')?'img/nave_busta_corsara.jpg':null,ic:'🏴‍☠️',col:'#c88aff'}]},
   {h:'Provviste',sub:`al massimo ${NAVE_PVB_MAX} al giorno`,items:[{id:'pv',n:'Provviste extra',sub:`Oggi: ${N.pvb}/${NAVE_PVB_MAX}`,price:NAVE_PVB_COST,ic:'🍞',dis:N.pvb>=NAVE_PVB_MAX||N.pv>=9}]},
   {h:'La Vetraia d\'Ossa',tab:'Vetraia',sub:'carte degli aspetti della nave già raggiunti',items:[1,2,3,4].filter(i=>CARD['vs:'+i]&&!(c['vs:'+i]>0)&&navStage()>=i).map(i=>({id:'vs:'+i,n:CARD['vs:'+i].n,sub:'Carta speciale',price:NAVE_VSP,img:CARD['vs:'+i].img}))},
   {h:'Ricordi di Vespero',tab:'Vespero',sub:'si vendono dopo aver finito il loro capitolo',items:vsp.filter(i=>N.cap>=i).map(i=>({id:'ve:'+i,n:CARD['ve:'+i].n,sub:'Carta speciale',price:NAVE_VSP,img:CARD['ve:'+i].img}))}],
  buy:id=>{let price=id==='busta'?NAVE_BUSTA:id==='pv'?NAVE_PVB_COST:NAVE_VSP;if(N.sh<price)return;
   if(id==='busta'){N.sh-=price;const pool=miss.length?miss:NAVE_CORS.filter(x=>CARD['k:'+x]);const pk=pool[Math.random()*pool.length|0],cd=CARD['k:'+pk],r=grant(cd);save();navCard(cd,r&&r.isNew);return}
   if(id==='pv'){if(N.pvb>=NAVE_PVB_MAX)return;N.sh-=price;N.pvb++;N.pv++;save();toast('+1 Provviste');navShop();return}
   if(/^(ve|vs):/.test(id)){N.sh-=price;grant(CARD[id]);save();toast('Nuova carta speciale nell\'album');navShop()}}})}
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
 [0,1,2,'b'].forEach(k=>{const key='nv'+c+'_'+k,f='spr_'+key+'.webp';
  EN[key]={n:k==='b'?bn:C.mob[k]||'Equipaggio nemico',img:key,col:k==='b'?'#ff8a5a':'#ffd27a',...(k===2?{elite:1}:{}),...(k==='b'?{boss:1}:{}),...(ARTF.has('ill_'+key+'.jpg')?{ill:key}:{})};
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
function navLoot(o){const v=navS().v,st=navStivaV();if(o.sh)v.loot.sh+=Math.round(o.sh*st);if(o.mat)v.loot.mat+=o.mat;if(o.mp)v.loot.mp+=o.mp;if(o.oro)v.loot.oro+=Math.round(o.oro*st/50)*50}
const navLootTxt=L=>[L.sh&&navIco('conchiglia')+'<b>'+L.sh+'</b>',L.mat&&navIco('materiali')+'<b>'+L.mat+'</b>',L.mp&&navIco('mappa')+'<b>'+L.mp+'</b>',L.oro&&'<b>'+L.oro.toLocaleString('it-IT')+'</b> oro'].filter(Boolean).join(' ')||'<small>stiva vuota</small>';
function navHull(d){const v=navS().v;v.hull=Math.max(0,Math.min(v.hmax,v.hull+d));return d}
function navOpts(){const N=navS(),v=N.v;if(v.t>=NAVE_N-1)return['boss'];const n=N.lv.vele>=3?3:2,out=[];let pool=NAVE_TW.slice();
 if(v.hull<v.hmax*.45&&!out.includes('can'))out.push('can');
 while(out.length<n&&pool.length){const tot=pool.reduce((a,x)=>a+x[1],0);let r=Math.random()*tot,i=0;for(;i<pool.length;i++){r-=pool[i][1];if(r<0)break}
  const k=pool[Math.min(i,pool.length-1)][0];pool=pool.filter(x=>x[0]!==k);if(!out.includes(k))out.push(k)}
 if(!out.includes('bat')&&v.t%3===2)out[0]='bat';return out}
function navSail(c,rf){const N=navS();if(N.v){navVoy();return}if(!navCapOpen(c))return;if(N.pv<1){toast('Niente Provviste: tornano da sole ('+navPvNext()+')');return}
 if(!rf){navPrep(c);return}/* prima i rinforzi: nave_ordini.js */if(N.pv>=NAVE_PV_MAX)N.pt=Date.now();N.mat=Math.max(0,N.mat-navRfCost(rf));N.pv--;const hm=Math.round(navHmax()*(1+NAVE_RFV.sc*(rf.sc||0)));N.v={c,t:0,rf,hull:hm,hmax:hm,loot:{sh:0,mat:0,mp:0,oro:0},ally:0,se:[],sb:[],o:null};N.v.o=navOpts();save();
 const C=navTx(c),go=()=>navVoy();
 if(C&&!S.seen['nvn'+c]){const ov=$('pkov');ov.classList.remove('on');playDialog([['lumen',C.nar],...C.rea]).then(()=>{S.seen['nvn'+c]=1;save();go()})}else go()}
/* la schermata del viaggio */
function navVoy(){const N=navS(),v=N.v;if(!v){navPorto();return}const C=navTx(v.c);if(!v.o)v.o=navOpts();
 const pips=[...Array(NAVE_N)].map((_,i)=>`<i class="${i<v.t?'on':i===v.t?'cur':''}${i===NAVE_N-1?' bs':''}"></i>`).join(''),hp=Math.round(100*v.hull/v.hmax);
 navPage(`${navHead(NAVE_CAP[v.c])}<p class="note shn">${C?esc(C.zona):''}</p>
 <div class="nvvoy" style="--nvbg:url(img/nave_bg${v.c+1}.jpg)"><div class="nvtrk">${pips}</div><small>Tappa ${v.t+1} di ${NAVE_N}</small>
  <div class="nvhull"><span>${navIco('scafo')} Scafo</span><div class="bar"><i style="width:${hp}%;background:${hp>50?'#4fd1a5':hp>25?'#ffb21a':'#ff4a5a'}"></i></div><b>${v.hull}/${v.hmax}</b></div>
  <div class="nvloot">Bottino: ${navLootTxt(v.loot)}${v.ally?' · <b>Alleato a bordo</b>':''}</div>${navRfTxt(v.rf)?`<div class="nvrfl">${navRfTxt(v.rf)}</div>`:''}</div>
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
  return navOut('Tesoro','tesoro','Il relitto è ancora pieno di casse: l\'equipaggio le issa a bordo prima che la marea se le riprenda.',[navIco('conchiglia')+' +'+Math.round(sh*navStivaV())+' Conchiglie',navIco('materiali')+' +'+mat+' materiali',...(mp?[navIco('mappa')+' +1 frammento di mappa']:[])])}
 if(k==='can'){const d=navHull(Math.round(v.hmax*.35));navLoot({mat:1});save();return navOut('Cantiere','cantiere','Un approdo tranquillo: si calafata, si rinforzano le assi, si riparano le vele.',[navIco('scafo')+' Scafo +'+d,navIco('materiali')+' +1 materiale'])}
 if(k==='tem'){const vl=N.lv.vele;navPage(`${navHead('Tempesta')}<div class="nvout">${navIco('tempesta')}<p>Il cielo diventa di piombo e il mare si alza. Le Vele (livello ${vl}) reggeranno?</p></div><div class="nvmenu one">
   <button type="button" class="nvbtn" id="nvT1"><span><b>Ammainare le vele</b><small>Si perde poco scafo, nessun guadagno</small></span></button>
   <button type="button" class="nvbtn" id="nvT2"><span><b>Sfidare il vento</b><small>Più danni, ma si raggiunge un relitto</small></span></button></div>`,navVoy);
  $('nvT1').onclick=()=>{const d=navHull(-Math.round(v.hmax*Math.max(.04,.12-.02*vl)));save();navOut('Tempesta','tempesta','Il vento passa sopra la Vetraia d\'Ossa come una mano pesante. Quando torna la calma, si contano le assi.',[navIco('scafo')+' Scafo '+d])};
  $('nvT2').onclick=()=>{const d=navHull(-Math.round(v.hmax*Math.max(.1,.26-.03*vl))),sh=navRnd([14,22]);navLoot({sh,mat:1});save();navOut('Tempesta','tempesta','Con le vele tese fino a strapparsi, la nave taglia la tempesta e trova un relitto spinto dalle onde.',[navIco('scafo')+' Scafo '+d,navIco('conchiglia')+' +'+Math.round(sh*navStivaV())+' Conchiglie',navIco('materiali')+' +1 materiale'])};return}
 if(k==='mer'){const P=[['rip','Riparare lo scafo','+30% di scafo',15],['mat','Comprare materiali','+3 materiali nel bottino',20],['pv','Comprare Provviste','+1 Provviste',45]];
  const draw=()=>{navPage(`${navHead('Mercante')}<div class="nvout">${navIco('mercante')}<p>«Merce onesta per marinai disonesti», dice il mercante. Si paga in Conchiglie.</p></div><div class="nvmenu one">${P.map(p=>`<button type="button" class="nvbtn" data-m="${p[0]}"${N.sh<p[3]||(p[0]==='rip'&&v.hull>=v.hmax)||(p[0]==='pv'&&N.pv>=9)?' disabled':''}><span><b>${p[1]}</b><small>${p[2]}</small></span><em>${navIco('conchiglia')}${p[3]}</em></button>`).join('')}
   <button type="button" class="nvbtn big" id="nvNext"><span><b>Prosegui</b></span></button></div>`,navVoy);
   $('pkov').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const p=P.find(x=>x[0]===b.dataset.m);if(N.sh<p[3])return;N.sh-=p[3];
    if(p[0]==='rip')navHull(Math.round(v.hmax*.3));else if(p[0]==='mat')v.loot.mat+=3;else N.pv++;save();toast(p[1]+': fatto');draw()});$('nvNext').onclick=navNext};draw();return}
 navNext()}
/* battaglia in mare */
function navFight(boss){const v=navS().v,i=navBuild(v.c,v.t,boss);$('pkov').classList.remove('on');$('pkov').innerHTML='';const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}
{const ss=startStage;startStage=function(i){const r=ss(i),st=STAGES[i];if(st&&st.nv&&Array.isArray(TEAM)){const N=navS(),v=N.v;if(v)v.bl=0;const b=1+.06*N.lv.cann+(v&&v.ally?.15:0)+(v&&!st.nvt&&v.rf?NAVE_RFV.ca*(v.rf.ca||0):0);TEAM.forEach(u=>u.atk=Math.round(u.atk*b));
  if(v){v.ally=0;const t=$('ttl');if(t)t.textContent=NAVE_CAP[v.c]+' · ⚓ '+v.hull+'/'+v.hmax}}return r}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.nv))return fi(win,retired);busy=true;const N=navS(),v=N.v,box=$('overIn');
 if(!v){show('home');return}
 if(!win){v.bl=0;box.innerHTML=`<h2>${retired?'Ritirata':'Sconfitta'} in mare</h2><p class="note">${v.hull<=0?'Lo scafo ha ceduto sotto i colpi dei cannoni':'L\'equipaggio nemico ha la meglio'}: la Vetraia d'Ossa torna in porto con metà del bottino.</p><div class="row2"><button class="btn" type="button" id="nvOut">Al porto</button></div>`;
  $('over').classList.add('on');$('nvOut').onclick=()=>{show('home');navEnd(false,'Sconfitta in mare.')};return}
 const boss=!!stage.boss,cp=navCP(v.c),lost=v.bl||0;v.bl=0;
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

/* ================= Lotto 3-4: battute del boss, set del Mare, Taglia, mappa del tesoro ================= */
/* battute del boss quando entra in campo (seconda ondata) */
{const lw=loadWave;loadWave=function(){const r=lw.apply(this,arguments);try{if(stage&&stage.nv&&stage.boss&&wave>0&&wave===stage.waves.length-1){const C=navTx(stage.nc);
 if(C&&C.bph&&C.bph.length)setTimeout(()=>playDialog(C.bph.map(x=>['nv_b'+(stage.nc+1),x])),450)}}catch(e){}return r}}
/* ---- Set del Mare: 4 classi × 8 pezzi, Leggendario, statistiche al punto della storia; dai forzieri e dalla Bottega ---- */
const NV_SET={1:['del Mare in Tempesta','Sciabola d\'arrembaggio','blade'],2:['del Navigatore di Vetro','Bastone dell\'astrolabio','staff'],3:['della Vedetta','Arco d\'osso di balena','bow'],4:['del Contrabbandiere','Pugnali d\'abbordaggio','dagger']};
const NV_WAB={1:{n:'Arrembaggio',t:'a',fx:'nova',cd:3,v:2.4,d:"infligge al bersaglio il 240% dell'ATK del portatore"},2:{n:'Marea che cura',t:'a',fx:'heal',cd:4,v:.15,d:'cura il 15% della vita della squadra'},
 3:{n:'Bordata',t:'a',fx:'volley',cd:4,v:1.4,d:"colpisce tutti i nemici con il 140% dell'ATK del portatore"},4:{n:'Colpo di contrabbando',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};
const NV_SAB={1:{n:'Scafo di quercia',t:'p',fx:'guard',v:.15,d:'la squadra subisce il 15% di danni in meno'},2:{n:'Brezza salmastra',t:'p',fx:'regen',v:.03,d:'la squadra recupera il 3% della vita a fine turno'},
 3:{n:'Fuoco di sbarramento',t:'a',fx:'volley',cd:4,v:1.8,d:"colpisce tutti i nemici con il 180% dell'ATK del portatore"},4:{n:'Fortuna del pirata',t:'p',fx:'deadly',v:2.5,d:'i colpi critici del portatore fanno ×2,5 invece di ×1,5'}};
const NV_PIECE=[140,80];/* Conchiglie: arma, altri pezzi */
const NV_C0=(()=>{let r=18;try{r=hellRef()||18}catch(e){}return Math.min(104,Math.max(18,r))})();
const NV_ITEMS=[];
Object.entries(NV_SET).forEach(([cs,[n,wn,wk]])=>{const cls=+cs,key='nv-'+cls,P=pwSet(NV_C0),m=EVSM;SETS[key]={key,c:NV_C0,cls,t:3,n,wn,wk,ev:1,sab:NV_SAB[cls]};
 GSET_SLOTS.slice(3).forEach((sl,i)=>{const wp=i===0,k=wp?wk:sl,id=91000+cls*10+i,it={id,g:5,cls,ev:'nave',rare:0,set:key,k,
  atk:wp?Math.round(P.a*m):sl==='gloves'?Math.round(P.a*m*.15):0,hp:wp?0:Math.round(P.h*m*GHPF[sl]/10)*10,price:Math.round(pwGold(NV_C0)*(wp?2:1)*12/100)*100,
  n:(wp?wn:SET_PIECES[cls][i-1])+' '+n};
  ITEM[id]=it;NV_ITEMS.push(it);if(wp)ABIL[id]=NV_WAB[cls];
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})});
const nvMissing=()=>NV_ITEMS.filter(it=>!S.inv.some(x=>x.id===it.id));
function nvPiece(){const l=nvMissing(),p=l.length?l:NV_ITEMS,it=p[Math.random()*p.length|0];grant(CARD['i:'+it.id]);return it}
/* Busta Corsara regalata (Taglia, mappa) */
function navBusta(){const c=ensureC().cards,miss=NAVE_CORS.filter(id=>CARD['k:'+id]&&!(c['k:'+id]>0)),pool=miss.length?miss:NAVE_CORS.filter(x=>CARD['k:'+x]);if(!pool.length)return null;
 const cd=CARD['k:'+pool[Math.random()*pool.length|0]];grant(cd);return cd}
/* il forziere del tesoro e il boss possono lasciare un pezzo del set */
{const g=navGo;navGo=function(k){if(k==='tes'&&Math.random()<.25){const it=nvPiece();save();toast('Nel forziere: '+it.n)}return g(k)}}
{const e2=navEnd;navEnd=function(win,why){const N=navS(),v=N.v;let it=null;if(win&&v)it=nvPiece();const r=e2(win,why);if(it){const o=$('pkov').querySelector('.nvout .rew');if(o)o.insertAdjacentHTML('beforeend',`<li>Forziere del boss<b>${esc(it.n)}</b></li>`)}save();return r}}
/* ---- Taglia della settimana (dopo il capitolo 3): un boss già battuto, potenziato; prima vittoria della settimana = Busta Corsara + set + Conchiglie ---- */
const NAVE_TG_HP=1.45,NAVE_TG_AT=1.2;
const navTgOpen=()=>navS().cap>=3;
function navTgCh(){const n=Math.min(7,navS().cap);return n?((hellWeek()%n)+n)%n:0}
const navTgDone=()=>navS().tg===hellWeek();
function navTaglia(){const N=navS(),c=navTgCh(),C=navTx(c),done=navTgDone(),bn=SPK['nv_b'+(c+1)]?SPK['nv_b'+(c+1)].n:'';
 navPage(`${navHead('Taglia della settimana')}<div class="nvout nvtg">${ARTF.has('ill_nv'+(c+1)+'_b.jpg')?`<img class="nvtgc" src="img/ill_nv${c+1}_b.jpg" alt="">`:navIco('taglia')}
  <h3>RICERCATO: ${esc(bn)}</h3><p>Dalla rotta «${esc(NAVE_CAP[c])}», più forte del solito (vita +${Math.round((NAVE_TG_HP-1)*100)}%, attacco +${Math.round((NAVE_TG_AT-1)*100)}%). La taglia cambia ogni lunedì.</p>
  <ul class="rew">${done?'<li>Premio della settimana<b>riscosso ✓</b></li>':'<li>1ª vittoria<b>Busta Corsara</b></li><li>1ª vittoria<b>Pezzo del set del Mare</b></li><li>1ª vittoria<b>60 Conchiglie</b></li>'}<li>Vittorie successive<b>20 Conchiglie</b></li><li>Costo<b>1 Provviste</b></li></ul></div>
 <div class="nvmenu"><button type="button" class="nvbtn big" id="nvTg"${N.pv<1?' disabled':''}>${navIco('boss')}<span><b>Dai la caccia</b><small>${N.pv<1?'Niente Provviste ('+navPvNext()+')':'Provviste: '+N.pv}</small></span></button></div>`,navPorto);
 $('nvTg').onclick=()=>{if(N.pv<1)return;if(N.pv>=NAVE_PV_MAX)N.pt=Date.now();N.pv--;save();const i=navBuild(c,8,true),st=STAGES[i];st.nvt=1;st.id='nvt-'+c;st.n='Taglia: '+bn;STORY[st.id]=STORY['nv-'+c+'-b']||{};
  st.waves.flat().forEach(f=>{f.hp=Math.round(f.hp*NAVE_TG_HP/50)*50;f.atk=Math.round(f.atk*NAVE_TG_AT/10)*10});$('pkov').classList.remove('on');$('pkov').innerHTML='';
  const o=window.__NOENERGY;window.__NOENERGY=1;try{startStage(i)}finally{window.__NOENERGY=o}}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.nvt))return fi(win,retired);busy=true;const N=navS(),box=$('overIn');
 if(!win){box.innerHTML=`<h2>La preda è sfuggita</h2><p class="note">La taglia resta aperta fino a lunedì. Migliora la nave o la squadra e riprova.</p><div class="row2"><button class="btn" type="button" id="nvOut">Al porto</button></div>`;
  $('over').classList.add('on');$('nvOut').onclick=()=>{show('home');navPorto()};return}
 const first=!navTgDone(),L=[];let cd=null,it=null;
 if(first){N.tg=hellWeek();N.sh+=60;cd=navBusta();it=nvPiece();L.push('+60 Conchiglie');if(cd)L.push(cd.n);if(it)L.push(it.n)}else{N.sh+=20;L.push('+20 Conchiglie')}save();
 box.innerHTML=`<h2>Taglia riscossa!</h2><ul class="rew">${L.map(t=>`<li>Premio<b>${esc(t)}</b></li>`).join('')}</ul>${cd?`<div class="hcards">${cardFace(cd)}</div>`:''}<div class="row2"><button class="btn" type="button" id="nvOut">Al porto</button></div>`;
 $('over').classList.add('on');$('nvOut').onclick=()=>{show('home');navPorto()}}}
/* ---- Mappa del tesoro: 19 esagoni coperti dalla nebbia, ognuno costa 1 frammento di mappa; il Cuore del tesoro è il premio grande ---- */
const NAVE_MAP=[['cuore',1],['set',2],['cors',1],['sh',4],['mat',4],['oro',3],['fr',2],['pv',2]];
const NAVE_HEX=(()=>{const o=[];for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++)if(Math.abs(q+r)<=2)o.push([q,r]);return o})();
function navTm(){const N=navS();if(!N.tm||!N.tm.c){const c=NAVE_MAP.flatMap(([k,n])=>Array(n).fill(k));shuffle(c);N.tm={c,o:c.map(()=>0),n:(N.tm&&N.tm.n)||0}}return N.tm}
const NAVE_MAPIC={cuore:['tesoro','Il Cuore del tesoro'],set:['tesoro','Pezzo del set del Mare'],cors:['taglia','Busta Corsara'],sh:['conchiglia','Conchiglie'],mat:['materiali','Materiali'],oro:['tesoro','Oro'],fr:['mappa','Frammenti di ricordo'],pv:['provviste','Provviste']};
function navMapOpen(i){const N=navS(),T=navTm();if(T.o[i]||N.mp<1)return;N.mp--;T.o[i]=1;const k=T.c[i];let t='';
 if(k==='cuore'){N.sh+=150;const cd=navBusta();t='Il Cuore del tesoro: +150 Conchiglie'+(cd?' e '+cd.n:'')}
 else if(k==='set'){const it=nvPiece();t=it.n}else if(k==='cors'){const cd=navBusta();t=cd?cd.n:'+40 Conchiglie';if(!cd)N.sh+=40}
 else if(k==='sh'){const v=navRnd([25,40]);N.sh+=v;t='+'+v+' Conchiglie'}else if(k==='mat'){const v=navRnd([3,5]);N.mat+=v;t='+'+v+' materiali'}
 else if(k==='oro'){const v=Math.round(pwGold(NV_C0)*.8/50)*50;S.gold+=v;if(typeof setGold==='function')setGold();t='+'+v.toLocaleString('it-IT')+' oro'}
 else if(k==='fr'){if(typeof spxS==='function')spxS().fr+=5;t='+5 Frammenti di ricordo'}else{N.pv=Math.min(9,N.pv+1);t='+1 Provviste'}
 save();toast(t);navMap()}
function navMap(){const N=navS(),T=navTm(),all=T.o.every(Boolean);
 navPage(`${navHead('La mappa del tesoro')}<p class="note shn nvi">Ogni esagono costa 1 frammento di mappa. Li trovi nei viaggi e nelle spedizioni.</p>
 <div class="nvmap" style="--mbg:url(img/nave_mappa.jpg)">${NAVE_HEX.map(([q,r],i)=>{const k=T.c[i],o=T.o[i];return`<button type="button" class="nvhex${o?' op':''}${o&&k==='cuore'?' cu':''}" data-h="${i}" style="left:calc(50% + ${(q+r/2)*62}px);top:calc(50% + ${r*54}px)"${o?' disabled':''} aria-label="${o?NAVE_MAPIC[k][1]:'Esagono nella nebbia'}">${o?navIco(NAVE_MAPIC[k][0]):''}</button>`}).join('')}</div>
 <div class="nvmenu">${all?'<button type="button" class="nvbtn big" id="nvNew"><span><b>Nuova mappa</b><small>Hai scoperto tutto: Lumen ne disegna un\'altra</small></span></button>':`<p class="note shn" style="grid-column:1/-1">${N.mp<1?'Niente frammenti di mappa: salpa o manda le eroine in spedizione.':'Tocca un esagono nella nebbia.'} Mappe completate: ${T.n}.</p>`}</div>`,navPorto);
 $('pkov').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>navMapOpen(+b.dataset.h));if(all)$('nvNew').onclick=()=>{T.n++;T.c=null;navTm();save();navMap()}}
/* Porto: Taglia e Mappa; Bottega: set del Mare */
{const ev=evShop;evShop=function(o){if(o&&o.title==='Bottega del Porto'&&!o.nvset){o.nvset=1;const N=navS();
 o.sections.splice(1,0,{h:'Set del Mare',sub:'Leggendario, cresce con la storia · anche nei forzieri',items:NV_ITEMS.map(it=>({id:'i:'+it.id,n:it.n,sub:CLS[it.cls]+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),img:ITEM_ART.has(it.id)?`img/item_${it.id}.jpg`:'',ic:icon(it.k),col:RK[0].c,tag:rkLabel(0),cls:it.cls,price:it.k===NV_SET[it.cls][2]?NV_PIECE[0]:NV_PIECE[1]}))});
 const b=o.buy;o.buy=id=>{if(/^i:/.test(id)){const it=ITEM[+id.slice(2)],c=it.k===NV_SET[it.cls][2]?NV_PIECE[0]:NV_PIECE[1];if(N.sh<c)return;N.sh-=c;grant(CARD['i:'+it.id]);save();toast(it.n+' nello zaino');navShop();return}return b(id)}}return ev(o)}}

/* ---- barra dello Scafo in battaglia: ogni colpo nemico scalfisce anche lo scafo (boss 5%, élite 3,5%, equipaggio 2,5%); a zero la nave è persa ---- */
{const nh=nfxHit;nfxHit=async function(f){const r=await nh.apply(this,arguments);try{const v=stage&&stage.nv&&!stage.nvt&&navS().v;if(v&&f&&!f.dead){const e=EN[f.k]||{},d=Math.max(1,Math.round(v.hmax*(e.boss?.05:e.elite?.035:.025)));
 navHull(-d);v.bl=(v.bl||0)+d;float(330,250,'⚓ −'+d,'#ffcf7a',0);if(v.hull<=0){team.hp=0;float(240,220,'Lo scafo cede!','#ff7a7a',1)}}}catch(e){}return r}}
{const br=bar;bar=function(x,y,w,h,val,col,lbl){br(x,y,w,h,val,col,lbl);try{const v=y===380&&stage&&stage.nv&&!stage.nvt&&navS().v;if(v){const yy=40-DYT;br(16,yy,200,12,v.hull/v.hmax,v.hull/v.hmax>.5?'#4fd1a5':v.hull/v.hmax>.25?'#ffb21a':'#ff4a5a','');
 ctx.save();ctx.font='900 13px Nunito';ctx.textAlign='left';ctx.lineWidth=3;ctx.strokeStyle='#000c';const tx='⚓ Scafo '+v.hull+'/'+v.hmax;ctx.strokeText(tx,222,yy+11);ctx.fillStyle='#ffe9b8';ctx.fillText(tx,222,yy+11);ctx.restore()}}catch(e){}}}

/* ---- missioni speciali della Nave e premi della Nave nei premi del gioco ---- */
{const qe=(k,n)=>{if(typeof qEv==='function')qEv(k,n)};
 {const f=navNext;navNext=function(){const v=navS().v;if(v&&v.hull>0)qe('nv_tappa');return f.apply(this,arguments)}}
 {const f=navEnd;navEnd=function(win,why){if(win)qe('nv_rotta');return f.apply(this,arguments)}}
 {const f=navMapOpen;navMapOpen=function(i){const T=navTm(),was=T.o[i];const r=f(i);if(!was&&T.o[i])qe('nv_map');return r}}
 {const f=navGo;navGo=function(k){if(k==='ev')qe('nv_ev');return f(k)}}
 {const fi=finish;finish=function(win,retired){if(win&&stage&&stage.nv)qe('nv_bat');return fi(win,retired)}}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-up]');if(t&&!t.disabled){const m=navS().mat;setTimeout(()=>{if(navS().mat<m)qe('nv_yard')},0)}},true);
 {const ev0=evShop;evShop=function(o){const nv=o&&o.title==='Bottega del Porto';if(nv&&!o.qx){o.qx=1;const b=o.buy;o.buy=id=>{const s0=navS().sh;const r=b(id);if(navS().sh<s0)qe('nv_shop');return r}}const r=ev0(o);if(nv){const pg=$('pkov').querySelector('.ntcas');if(pg)pg.classList.add('nvpg')}return r}}}
{const q=qRw;qRw=function(r){if(r&&r.k==='nvsh')return{...r,t:r.v+' Conchiglie di vetro',ic:'nvsh'};if(r&&r.k==='nvmat')return{...r,t:r.v+' Materiali per la nave',ic:'nvmat'};if(r&&r.k==='nvpv')return{...r,t:r.v+(r.v>1?' Provviste':' Provviste'),ic:'nvpv'};return q(r)}}
{const gr=giveRw;giveRw=async function(rw){const N=navS();if(rw&&rw.k==='nvsh'){N.sh+=rw.v;save();return null}if(rw&&rw.k==='nvmat'){N.mat+=rw.v;save();return null}if(rw&&rw.k==='nvpv'){N.pv=Math.min(9,N.pv+rw.v);save();return null}return gr(rw)}}
{const ri=rwIc;rwIc=rw=>{const m={nvsh:'conchiglia',nvmat:'materiali',nvpv:'provviste'}[rw.ic];return m?`<span class="dic dien">${navIco(m)}</span>`:ri(rw)}}
/* forzieri delle missioni: Conchiglie e Provviste quando la Nave è aperta */
QCHEST.forEach((C,i)=>{const rw=C.rw;C.rw=()=>rw().concat(navOpen()?[{k:'nvsh',v:[20,30,45,60,100][i]},...(i===2||i===4?[{k:'nvpv',v:1}]:[])]:[])});

/* ================= Carte della Nave: Bestiario, equipaggio, espansione nelle Buste =================
   Ogni carta nuova deve stare in almeno una busta (vedi tools/test/carte.py). L'espansione «La Nave dell'Avventura»
   si apre insieme alla Nave e contiene: 21 equipaggi + 7 boss (Bestiario), set del Mare, Corsare (solo delle eroine
   già reclutate), Ricordi di Vespero e le carte dell'equipaggio della Vetraia d'Ossa. */
const NAVE_CREW=[['teo','Capitano Teo'],['tiro','Tiro'],['mirella','Mirella Vane'],['corvo','Corvo Basso'],['odoardo','Odoardo Fiori'],['soraia','Soraia Kael']];
if(typeof SPX_G!=='undefined'&&!SPX_G.some(g=>g[0]==='nv'))SPX_G.push(['nv','Equipaggio della Vetraia']);
/* carte speciali della nave: «La Vetraia d'Ossa» nei 4 aspetti (nave_carta_stadio1-4.jpg). Si ottengono quando la nave raggiunge
   quell'aspetto al Cantiere (il primo all'apertura del Porto), si comprano in Bottega se mancano ed escono nell'espansione della Nave */
const NAVE_SHIPC=['La Vetraia d\'Ossa · Varo','La Vetraia d\'Ossa · Brigantino','La Vetraia d\'Ossa · Costole di vetro','La Vetraia d\'Ossa · Leggenda'];
NAVE_SHIPC.forEach((n,i)=>{if(ARTF.has('nave_carta_stadio'+(i+1)+'.jpg'))addCard({id:'vs:'+(i+1),t:'npc',r:6+(i===3),n,img:'img/nave_carta_stadio'+(i+1)+'.jpg',pack:[],cat:'spec',grp:'nv',cap:'La Nave dell\'Avventura · aspetto '+(i+1)+' di 4'})});
function navShipCards(){const st=navStage(),c=ensureC().cards,got=[];for(let i=1;i<=st;i++){const cd=CARD['vs:'+i];if(cd&&!(c[cd.id]>0)){grant(cd);got.push(cd)}}if(got.length){save();setTimeout(()=>toast('Nuova carta speciale: '+got.map(x=>x.n).join(', ')),400)}return got}
NAVE_CREW.forEach(([k,n])=>{if(ARTF.has('nave_'+k+'_carta.jpg'))addCard({id:'nv:'+k,t:'npc',r:6,n,img:'img/nave_'+k+'_carta.jpg',pack:[],cat:'spec',grp:'nv',cap:'La Nave dell\'Avventura · equipaggio'})});
for(let c=1;c<=7;c++)[0,1,2,'b'].forEach(k=>{const key='nv'+c+'_'+k,e=EN[key];if(!e||CARD['m:'+key])return;
 addCard({id:'m:'+key,t:k==='b'?'boss':'mob',r:k==='b'?3:k===2?2:1,n:e.n,img:'img/spr_'+key+'.webp',pack:[],ch:'NV'+c,cat:'best'})});
{const hu=188,P={id:'nave',n:'Espansione · La Nave dell\'Avventura',d:'Equipaggi e boss dei mari di Vespero, set del Mare, Corsare, Ricordi di Vespero',c1:`hsl(${hu},62%,30%)`,c2:'hsl(40,92%,62%)',exp:1,nave:1,bg:'img/nave_porto.jpg',img:'nave_porto.jpg'};
 const ill=k=>ARTF.has('ill_'+k+'.jpg')?'img/ill_'+k+'.jpg':'img/spr_'+k+'.webp';
 P.tri=[ARTF.has('nave_corsara_brace_carta.jpg')?'img/nave_corsara_brace_carta.jpg':ill('nv1_0'),ill('nv1_b'),ill('nv3_1')];P.arts=[P.tri[1],P.tri[0],P.tri[2]];
 const ji=PACKS.findIndex(x=>x.id==='jolly');PACKS.splice(ji<0?PACKS.length:ji,0,P);
 CARDS.forEach(x=>{if(/^(m:nv\d_|k:|ve:|nv:|vs:)/.test(x.id)||(x.t==='item'&&ITEM[x.item]&&ITEM[x.item].ev==='nave'))if(!x.pack.includes('nave'))x.pack.push('nave')})}
{const po=packOpenOk;packOpenOk=function(P){if(P&&P.nave)return navOpen();return po(P)}}
/* Album: gruppi della Nave nel Bestiario e nell'Equipaggiamento */
{const ag=albGroups;albGroups=function(cat){let G=ag.apply(this,arguments);
 if(cat==='best'){G=G.filter(g=>!/^xNV\d$/.test(g[0]));for(let c=1;c<=7;c++){const l=CARDS.filter(x=>x.cat==='best'&&x.ch==='NV'+c);if(l.length)G.push(['nv'+c,'La Nave · '+NAVE_CAP[c-1],l])}}
 if(cat==='item'){const nv=CARDS.filter(x=>x.cat==='item'&&ITEM[x.item]&&ITEM[x.item].ev==='nave');G=G.map(g=>[g[0],g[1],g[2].filter(x=>!nv.includes(x))]);if(nv.length)G.push(['evnv','La Nave dell\'Avventura · Set del Mare',nv])}
 return G}}
/* le carte del Bestiario della Nave si trovano anche vincendo in mare (come nella storia): 20% a battaglia, il boss sempre la prima volta */
{const fi=finish;finish=function(win,retired){try{if(win&&stage&&stage.nv){const ks=[...new Set(stage.waves.flat().map(f=>f.k))].filter(k=>CARD['m:'+k]),c=ensureC().cards,bk=ks.find(k=>EN[k].boss);
  const k=bk&&!c['m:'+bk]?bk:Math.random()<.2?ks[Math.random()*ks.length|0]:null;if(k){const r=grant(CARD['m:'+k]);if(r&&r.isNew)setTimeout(()=>toast('Nuova carta nel Bestiario: '+EN[k].n),900)}}}catch(e){}return fi(win,retired)}}

/* ---- Guida della Nave: tutto il funzionamento, per argomento (i numeri vengono dalle costanti del gioco) ---- */
function navGuideTxt(){const pv=NAVE_PV_MS/36e5,ic=navIco;return[
 ['porto','Cos\'è la Nave dell\'Avventura',`<p>Un gioco nel gioco: Lumen legge un vecchio diario di bordo e voi rivivete il viaggio della <b>Vetraia d'Ossa</b> e del suo giovane Capitano Teo, nei mari di Vespero, alla ricerca del cuore della Pietra.</p>
  <p>La Nave si apre dopo l'<b>epoca ${NAVE_EPO[0]}</b> della storia. I capitoli del diario si aprono man mano: ${NAVE_EPO.slice(0,6).map((e,i)=>`cap. ${i+1} dopo l'epoca ${e}`).join(', ')}; il <b>Viaggio leggendario</b> dopo l'epoca ${NAVE_EPO[6]}. Ogni capitolo va anche finito in ordine.</p>`],
 ['conchiglia','Le risorse di bordo',`<ul><li>${ic('conchiglia')} <b>Conchiglie di vetro</b>: la moneta della Nave. Si trovano in viaggio, nelle spedizioni, nella mappa, nella Taglia e nei forzieri delle missioni; si spendono in Cantiere, Bottega e dal mercante.</li>
  <li>${ic('provviste')} <b>Provviste</b>: 1 per salpare (viaggio o Taglia). Se ne ricarica 1 ogni ${pv} ore fino a ${NAVE_PV_MAX}; in Bottega se ne comprano fino a ${NAVE_PVB_MAX} al giorno, e alcune scelte, mercanti e missioni ne danno altre.</li>
  <li>${ic('materiali')} <b>Materiali</b>: servono al Cantiere per migliorare la nave.</li>
  <li>${ic('mappa')} <b>Frammenti di mappa</b>: scoprono gli esagoni della Mappa del tesoro.</li></ul>`],
 ['rotte','Il viaggio',`<p>Dal <b>Diario</b> (o da <b>Salpa</b>) scegli un capitolo aperto: costa 1 Provviste. Il viaggio ha <b>${NAVE_N} tappe</b>: nelle prime ${NAVE_N-1} scegli fra <b>2 rotte</b> (3 con le Vele al livello 3), l'ultima è sempre il <b>boss della rotta</b>.</p>
  <p>Al primo viaggio di ogni capitolo Lumen racconta, e ogni 2 tappe c'è un dialogo di bordo. Puoi chiudere quando vuoi: il viaggio resta a metà e riprende da «Riprendi il viaggio».</p>
  <p>Il bottino si accumula nella stiva e si consegna alla fine. Se vinci il boss lo tieni tutto; se perdi una battaglia, se lo scafo cede o se torni in porto prima, ne tieni <b>metà</b>.</p>`],
 ['evento','Le rotte',`<ul><li>${ic('battaglia')} <b>Battaglia</b>: uno scontro sul tabellone contro un equipaggio nemico. Vinci bottino (Conchiglie, materiali, oro) e a volte una carta del Bestiario.</li>
  <li>${ic('evento')} <b>Evento</b>: una pagina del diario con 3 scelte. Ognuna ha conseguenze: Provviste, oro, materiali, frammenti di mappa, danni o riparazioni allo scafo, un marinaio ferito, un alleato o una battaglia.</li>
  <li>${ic('mercante')} <b>Mercante</b>: in Conchiglie ripari lo scafo (+30%), compri materiali o Provviste.</li>
  <li>${ic('tesoro')} <b>Tesoro</b>: un relitto con Conchiglie, materiali, a volte un frammento di mappa o un pezzo del set del Mare.</li>
  <li>${ic('tempesta')} <b>Tempesta</b>: ammainare le vele (pochi danni) o sfidare il vento (più danni, ma bottino). Le Vele riducono i danni.</li>
  <li>${ic('cantiere')} <b>Cantiere</b>: ripara lo scafo del 35%. Quando lo scafo è sotto il 45% ne compare sempre uno fra le rotte.</li>
  <li>${ic('boss')} <b>Boss della rotta</b>: alla fine di ogni viaggio. La prima vittoria apre il capitolo successivo e regala la carta <b>Ricordo di Vespero</b> del capitolo.</li></ul>`],
 ['scafo','Lo scafo e le battaglie in mare',`<p>Lo <b>Scafo</b> è la seconda barra di vita: dura per tutto il viaggio e si vede in alto durante le battaglie. Ogni colpo nemico lo scalfisce (equipaggio 2,5%, élite 3,5%, boss 5%), e lo colpiscono anche tempeste e scelte sbagliate. <b>A zero la nave è persa</b> e la battaglia finisce.</p>
  <p>Le battaglie sono normali battaglie sul tabellone, con la tua squadra (le eroine in spedizione non ci sono). I nemici sono al livello del capitolo che apre la rotta, o più forti se sei molto avanti nella storia. Bonus: <b>Cannoni</b> +6% di danno per livello, <b>alleato</b> di un evento +15% per una battaglia.</p>`],
 ['cantiere','Il Cantiere',`<p>Quattro parti, ognuna fino al livello 5, pagate in materiali e Conchiglie (dal livello 1 al 5: ${NAVE_COST.map(c=>c[0]+' + '+c[1]).join(' · ')}).</p>
  <ul>${NAVE_PARTS.map(([k,n,d])=>`<li>${ic(NAVE_PICO[k])} <b>${n}</b>: ${d}</li>`).join('')}</ul><p>Ogni 5 livelli in totale la Vetraia d'Ossa cambia aspetto (4 aspetti).</p>`],
 ['spedizione','Le Spedizioni',`<p>${NAVE_SPN} moli: su ognuno parte una scialuppa con <b>da 1 a ${NAVE_SPH} reclute o eroine</b> che non sono in squadra, per ${NAVE_SPD.map(d=>d[0]).join(', ')} ore.</p>
  <p>La <b>forza</b> della squadra dipende da livello ed equipaggiamento delle eroine, rispetto al punto della storia. Più è alta, più è probabile tornare con il <b>bottino pieno</b> (dal 25% al 97%) e più il bottino è ricco (fino al 30% in più). Quattro classi diverse a bordo: successo +5%. Se va male tornano con poco. Mentre scegli vedi forza, probabilità e bottino previsto.</p>
  <p>Le eroine in mare sono segnate «in mare» e <b>non si possono schierare</b> altrove fino al rientro. Bottino: materiali, Conchiglie e a volte un frammento di mappa; la Stiva lo aumenta.</p><p><b>Esperienza</b>: ognuna prende una quota del suo livello, il 20%, 45% o 100% per ${NAVE_SPD.map(d=>d[0]).join(', ')} ore (circa un terzo se va male; un quarto se è già alla media della squadra). Si sale fino al limite della carta e del tuo livello giocatore.</p><p><b>Affinità</b>: ogni coppia a bordo si lega, da 0 a 5 cuori. Dà più successo, bottino ed esperienza in mare, +1% ATK a cuore nei livelli e due scene, a 3 e a 5 cuori. Chi viene dalla stessa epoca parte da un cuore e cresce il doppio.</p>`],
 ['mercante','La Bottega del Porto',`<ul><li><b>Busta Corsara</b> (${NAVE_BUSTA} Conchiglie): una carta variante Corsara a caso, prima quelle che non hai. Il costume si indossa dalla scheda del personaggio.</li>
  <li><b>Set del Mare</b>: 4 set Leggendari (uno per classe) che crescono con la storia; ${NV_PIECE[0]} Conchiglie l'arma, ${NV_PIECE[1]} gli altri pezzi. Si trovano anche nei forzieri.</li>
  <li><b>Provviste extra</b> (${NAVE_PVB_COST} Conchiglie, ${NAVE_PVB_MAX} al giorno).</li>
  <li><b>Ricordi di Vespero</b> (${NAVE_VSP} Conchiglie): le carte dei capitoli già finiti, se non le hai.</li></ul>`],
 ['taglia','La Taglia della settimana',`<p>Si apre dopo il <b>capitolo 3</b>. Ogni settimana (da lunedì) c'è un boss ricercato, preso a turno tra i capitoli che hai già finito, più forte del solito (vita +${Math.round((NAVE_TG_HP-1)*100)}%, attacco +${Math.round((NAVE_TG_AT-1)*100)}%). Costa 1 Provviste a tentativo.</p>
  <p>La prima vittoria della settimana dà una <b>Busta Corsara</b>, un <b>pezzo del set del Mare</b> e 60 Conchiglie; le successive 20 Conchiglie.</p>`],
 ['mappa','La Mappa del tesoro',`<p>19 esagoni coperti dalla nebbia: ognuno costa <b>1 frammento di mappa</b>. Sotto ci sono il <b>Cuore del tesoro</b> (150 Conchiglie e una Busta Corsara), pezzi del set del Mare, una Busta Corsara, Conchiglie, materiali, oro, Frammenti di ricordo e Provviste. Scoperta tutta, Lumen ne disegna una nuova.</p>`],
 ['tesoro','Carte, premi e missioni',`<ul><li><b>Album</b>: Bestiario della Nave (equipaggi e boss di ogni capitolo), Speciali › Ricordi di Vespero ed Equipaggio della Vetraia (con le 4 carte della nave, una per aspetto: si ottengono migliorando la nave al Cantiere), Varianti › Corsara, Equipaggiamento › Set del Mare.</li>
  <li><b>Buste</b>: l'<b>Espansione · La Nave dell'Avventura</b> contiene tutte queste carte (le Corsare solo delle eroine già reclutate).</li>
  <li><b>Missioni del giorno</b>: 4 missioni speciali della Nave in fondo alla lista, con premi propri.</li>
  <li><b>Forzieri delle missioni</b>: danno anche Conchiglie (e Provviste nel 3° e nel 5°).</li>
  <li><b>Traguardi</b>: Lupo di mare (tappe), Capitano (rotte completate), Armatore (spedizioni).</li></ul>`]]}
function navGuide(){navPage(`${navHead('Guida della Nave')}<div class="nvgd">${navGuideTxt().map(([ic,t,h],i)=>`<details${i?'':' open'}><summary>${navIco(ic)}<b>${t}</b></summary><div>${h}</div></details>`).join('')}</div>`,navPorto)}
setInterval(navBadge,30000);setTimeout(navBadge,500);
