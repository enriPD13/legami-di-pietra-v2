/* ================= PAGINA BATTAGLIA: IL GIRO DEI MONDI (02/01/2027) =================
   Scelta di Enrico: l'ascesa in mongolfiera, il contrario degli Inferi. Si parte dalla tana sottoterra e si sale fino alla stazione in orbita:
   ogni mondo bonus è un grande oblò d'ottone alla sua quota (ordine di BONUS_ORDER, dal basso), il cielo cambia da giorno a spazio.
   Gli oblò si ingrandiscono al centro dello schermo, dentro il paesaggio scorre, recluta e boss sporgono dal bordo; i mondi chiusi hanno l'iride serrata.
   All'ingresso la mongolfiera sale fino alla quota corrente (un tocco la salta). Toccando un oblò si apre il biglietto di viaggio; a stelle piene c'è il timbro.
   Regole, dialoghi e carte restano in guest.js, epoche.js e viaggi.js. Immagini gm_* (tools/grafica/importa_giro.py); per un mondo nuovo senza timbro resta quello scritto.
   Le animazioni muovono solo transform e opacity. Stato: S.via.l = ultimo mondo aperto, S.via.o = mondi la cui iride si è già aperta. */
const giroKs=()=>BONUS_ORDER.filter(k=>BCH[k]);
function giroInf(k){const L=STAGES.filter(s=>s.ch===k),got=L.reduce((a,s)=>a+Math.min(3,S.stars[s.id]||0),0),h=k==='G'?HERO.grifo:HEROES.find(x=>x.ch===k),bs=L.find(s=>s.boss),bk=bs&&bs.waves&&[...new Set(bs.waves.flat().map(q=>q.k))].find(q=>EN[q]&&EN[q].boss);
 return{k,W:BCH[k],L,got,max:L.length*3,full:got>=L.length*3,h,own:!!h&&owned(h),bk,ok:bonusOk(k)}}
/* dove sta la mongolfiera: ultimo mondo aperto se non è finito, poi il primo da finire, poi il più alto */
function giroCur(){const A=giroKs().map(giroInf).filter(x=>x.ok),l=A.find(x=>x.k===viaS().l);return l&&!l.full?l.k:(A.find(x=>!x.full)||A[A.length-1]||{}).k}
const giroBg=W=>{const m=W.map||'bg_map',b=m.replace('map_','bg_')+'.jpg';return'img/'+(ARTF.has(b)||/^bg_(roma|egitto|grecia|sengoku|anime|heroes|neon|orbit)\.jpg$/.test(b)?b:m+'.jpg')};/* il panorama di battaglia, se c'è, altrimenti la mappa */
const giroGm=n=>ARTF.has('gm_'+n)?'img/gm_'+n:'';
function giroSay(){const A=giroKs().map(giroInf),O=A.filter(x=>x.ok),c=A.find(x=>x.k===giroCur()),nx=A.find(x=>!x.ok),n=O.filter(x=>x.full).length,L=[];
 if(!O.length)return['fogg',`Siamo ancora a terra. Il primo decollo è previsto dopo il capitolo ${nx?bonusNeed(nx.k):3}.`];
 if(n===A.length)return infPick([['passe','Tutti i timbri! Monsieur, e adesso dove andiamo? Ancora più su?'],['fogg','Itinerario completo, in perfetto orario. Ne sono, oserei dire, quasi commosso.']]);
 if(!c.got)L.push(['fogg',`Prossima fermata: ${c.W.n}. Il biglietto è già pagato.`],['passe',`${c.W.n}! Ho già preparato la valigia. Due, a dire il vero.`]);
 else if(c.full)L.push(['fogg','Qui i biglietti sono tutti timbrati. Per salire ancora serve avanzare nella storia.']);
 else L.push(['passe',`${c.W.n}: lì abbiamo dimenticato qualche stella. Torniamo a prenderla prima che la trovi qualcun altro!`],['fogg',`${c.W.n}: ${c.got} stelle su ${c.max}. Un viaggiatore serio non lascia nulla a metà.`]);
 if(nx)L.push(['fogg',`Per la quota successiva ci serve il vento del capitolo ${bonusNeed(nx.k)}. Nell'attesa, tè.`]);
 L.push(['passe','Non guardate giù. Io ho guardato giù. Non guardate giù.']);if(n)L.push(['fogg',`${n===1?'Un timbro':n+' timbri'} sul passaporto. Il viaggio procede con regolarità.`]);return infOff()?L[0]:infPick(L)}
const giroBal=()=>'<img src="img/gm_mongolfiera.webp" alt="">';
function giroPort(x,i,cur){const{k,W,ok,full,got,max,h,own,bk}=x,nw=ok&&!viaS().o[k];
 return`<button type="button" class="gpo${ok?'':' lk'}${k===cur?' now':''}${full?' full':''}${nw?' nw':''}" data-gw="${k}" style="--i:${i}" aria-label="${esc(W.n)}${ok?`, ${got} stelle su ${max}`:`, chiuso: si apre col capitolo ${bonusNeed(k)}`}">
  <span class="gpg"><i class="gpi" style="background-image:url(${giroBg(W)})"></i><i class="gpl"></i></span><span class="gpr" aria-hidden="true"></span>
  ${h&&ok?`<i class="gph" style="background-image:url(${heroChibi(h)})"></i>`:''}${bk&&ok?`<i class="gpb" style="background-image:url(img/spr_${EN[bk].img}.webp)"></i>`:''}${!ok||nw?`<span class="gpx" aria-hidden="true"><i></i></span>`:''}
  ${full?`<span class="gps${giroGm('timbro_'+k+'.webp')?' im':''}" ${giroGm('timbro_'+k+'.webp')?`style="background-image:url(${giroGm('timbro_'+k+'.webp')})"`:''}>${giroGm('timbro_'+k+'.webp')?'':'VISTO'}</span>`:''}
  <span class="gpn"><b>${esc(W.n)}</b><small>${ok?`<span class="noemo">★</span> ${got}/${max}${own?' · recluta ✓':''}`:`dopo il capitolo ${bonusNeed(k)}`}</small></span></button>`}
/* cielo, terra e nuvole */
const giroSky=H=>`<div class="gsk" aria-hidden="true"><i class="gs1"></i><i class="gs2"></i></div>
 <div class="gcl" aria-hidden="true">${[[.9,-7,150,1],[.79,62,170,2],[.7,-9,150,4],[.61,60,190,1],[.52,-10,170,3],[.44,62,150,4],[.36,-12,180,1]].map(([y,x,w,n],i)=>`<i data-y="${y}" class="c${n}" style="left:${x}%;top:${Math.round(y*H)}px;width:${w}px;--d:${26+i*5}s;--l:${-i*7}s;background-image:url(img/gm_nuvola${n}.webp)"></i>`).join('')}</div>`;
let giroT=0,giroUp=0;
function giroPage(go){const ov=$('pkov'),V=viaS(),ks=giroKs(),A=ks.map(giroInf),cur=giroCur(),[gk,gt]=giroSay(),n=ks.length,c=A.find(x=>x.k===cur);if(!V.o){V.o={};A.forEach(x=>{if(x.ok)V.o[x.k]=1});save()}
 ov.onclick=ov.onpointerdown=ov.onpointerup=null;arPg='giro';delete ov.dataset.ar;cancelAnimationFrame(giroT);
 ov.innerHTML=`<div class="arw uibg girw gm" style="--ac:#e0a540;--ac2:#ffe6b0;--pbg:none"><div class="arh"><button type="button" class="arbk" id="gclose" aria-label="Chiudi">‹</button><h2>Il giro dei mondi</h2><button type="button" class="esq" id="giQ" aria-label="Regole dei mondi bonus"></button><div class="infd"><small>aperti</small><b>${A.filter(x=>x.ok).length} su ${n}</b></div></div>
 <div class="arb" id="giA"><div class="giw" id="giW">${''}</div></div>
 <div class="infg gig" id="giG">${portrait(gk)}<p><b>${esc(SPK[gk].n)}</b><span>${esc(gt)}</span></p></div>
 <div class="arf"><button type="button" class="gbt" id="giGo"${c?'':' disabled'}><small>${c?(c.full?'Torna a':c.got?'Riprendi':'Prossima fermata'):'Si parte dopo il capitolo '+bonusNeed(ks[0])}</small><b>${c?esc(c.W.n):'Ancora a terra'}</b></button></div></div>`;
 ov.classList.add('on');const ar=$('giA'),w=$('giW'),Wd=ar.clientWidth,sm=ar.clientHeight<520,st=Math.round(Wd*(sm?.56:.57)),top=Math.round(Wd*.3)+96,lo=Math.round(Wd*.29)+118,H=top+st*(n-1)+lo;
 w.style.height=H+'px';const P=A.map((x,i)=>{const now=x.k===cur;return{x:Wd*(i%2?.695:.305),y:H-lo-i*st,s:Math.round(Wd*(now?.58:x.ok?.52:.43))}});
 let d='';for(let i=1;i<n;i++){const a=P[i-1],b=P[i],my=(a.y+b.y)/2;d+=`<path class="${A[i].ok?'on':''}" d="M${a.x} ${a.y}C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}"/>`}
 w.innerHTML=giroSky(H)+`<svg class="grt" viewBox="0 0 ${Wd} ${H}" aria-hidden="true">${d}</svg>`+A.map((x,i)=>giroPort(x,i,cur)).join('')+`<div class="gbl" id="giB" aria-hidden="true"><span>${giroBal()}</span></div>`;
 const el=[...w.querySelectorAll('.gpo')];el.forEach((e,i)=>{const p=P[i];e.style.left=(p.x-p.s/2)+'px';e.style.top=(p.y-p.s/2)+'px';e.style.setProperty('--s',p.s+'px')});
 const ci=Math.max(0,ks.indexOf(cur)),bal=$('giB'),bw=Math.round(Wd*.27);bal.style.width=bw+'px';const by=i=>({x:Wd*(i%2?.17:.83)-bw/2,y:P[i].y-bw*.86}),B1=c?by(ci):{x:Wd*.76-bw/2,y:H-lo-bw*1.2},B0={x:Wd*.72-bw/2,y:H-lo-bw*.55};
 const put=(x,y)=>{bal.style.transform=`translate(${x}px,${y}px)`};
 /* profondità: chi è al centro dello schermo è più grande, il paesaggio dentro l'oblò e le nuvole scorrono a velocità diverse */
 const cl=[...w.querySelectorAll('.gcl i')],gs=w.querySelector('.gsk'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let rq=0;
 const dep=()=>{rq=0;if(!ar.isConnected)return;const y=ar.scrollTop,h=ar.clientHeight,m=y+h*.55;el.forEach((e,i)=>{const q=(P[i].y-m)/h;if(Math.abs(q)>1)return;const a=Math.min(1,Math.abs(q)*1.7);e.style.setProperty('--z',(1.05-.17*a*a).toFixed(3));e.style.setProperty('--p',(q*-26).toFixed(1)+'px')});cl.forEach((e,i)=>{e.style.translate=`0 ${((y+h/2-e.dataset.y*H)*(.12+.05*(i%3))).toFixed(1)}px`})};
 ar.onscroll=()=>{if(!rq&&!calm)rq=requestAnimationFrame(dep);if(!giroUp)$('giG').classList.toggle('via',Math.abs(ar.scrollTop-tg)>70)};
 const tg=Math.max(0,Math.min(H-ar.clientHeight,P[ci].y-ar.clientHeight*.56)),fin=()=>{giroUp=0;cancelAnimationFrame(giroT);ar.scrollTop=tg;put(B1.x,B1.y);dep();w.classList.add('arr');
  const N=A.filter(x=>x.ok&&!V.o[x.k]);if(N.length){N.forEach(x=>V.o[x.k]=1);save();setTimeout(()=>el.forEach(e=>{if(e.classList.contains('nw'))e.classList.add('open')}),350)}};
 if(go&&!calm&&!window.__NTFAST&&!infOff()&&c){giroUp=1;const y0=H-ar.clientHeight,ms=giroPage.n?1100:2300;giroPage.n=1;ar.scrollTop=y0;put(B0.x,B0.y);dep();let t0=0;const f=t=>{if(!giroUp||!ar.isConnected){giroUp=0;return}t0=t0||t;const p=Math.min(1,(t-t0)/ms),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;ar.scrollTop=y0+(tg-y0)*e;put(B0.x+(B1.x-B0.x)*e+Math.sin(p*9)*9*(1-p),B0.y+(B1.y-B0.y)*e);if(p<1)giroT=requestAnimationFrame(f);else fin()};giroT=requestAnimationFrame(f)}else fin();
 const sk=e=>{if(giroUp){e.preventDefault();e.stopPropagation();fin()}};ar.addEventListener('click',sk,true);ar.addEventListener('touchstart',()=>{if(giroUp)fin()},{passive:true});ar.addEventListener('wheel',()=>{if(giroUp)fin()},{passive:true});
 $('gclose').onclick=()=>{giroUp=0;arPg=null;ov.classList.remove('on');ov.innerHTML=''};$('giQ').onclick=giroHelp;$('giGo').onclick=()=>giroGo(cur);
 el.forEach(e=>e.onclick=()=>{const k=e.dataset.gw;if(!bonusOk(k)){e.classList.remove('no');void e.offsetWidth;e.classList.add('no');const g=$('giG');g.classList.remove('via');g.querySelector('p span').textContent=`${SPK[gk]===SPK.passe?'Chiuso! Ho bussato, ma niente.':'Quota non ancora raggiungibile.'} Si apre completando il capitolo ${bonusNeed(k)}.`;return}giroTicket(k)})}
function giroGo(k){if(!k)return;viaS().l=k;save();giroUp=0;arPg=null;const ov=$('pkov');ov.classList.remove('on');ov.innerHTML='';openBonusMap(k)}
function giroBox(h,cls){const w=document.querySelector('.girw');if(!w)return;const e=document.createElement('div');e.className='gbx '+(cls||'');e.innerHTML=h;e.onclick=v=>{if(v.target===e||v.target.closest('[data-x]'))e.remove()};w.appendChild(e);return e}
/* il biglietto: luogo, livelli e stelle, nemici con debolezza, recluta, premi */
function giroTicket(k){const x=giroInf(k),{W,L,got,max,full,h,own}=x,i=giroKs().indexOf(k)+1,E=[...new Map(L.flatMap(s=>s.waves.flat()).filter(q=>EN[q.k]).map(q=>[q.k,q])).values()].sort((a,b)=>(EN[a.k].boss?1:0)-(EN[b.k].boss?1:0)),g=L.map(s=>s.gold),sd=giroGm('timbro_'+k+'.webp');
 const e=giroBox(`<div class="tkt" role="dialog" aria-label="Biglietto: ${esc(W.n)}"><div class="tkh" style="background-image:linear-gradient(#2a140600 45%,#2a1406d9),url(${giroBg(W)})">${h?`<i class="a" style="background-image:url(${heroChibi(h)})"></i>`:''}${x.bk?`<i class="b" style="background-image:url(img/spr_${EN[x.bk].img}.webp)"></i>`:''}<span><small>Tappa ${i} di ${giroKs().length}</small><h3>${esc(W.n)}</h3></span></div>${full?`<span class="tks${sd?' im':''}"${sd?` style="background-image:url(${sd})"`:''}>${sd?'':'VISTO'}</span>`:''}
  <div class="tkb"><p>${esc(W.d||'')}</p><h4>Livelli<small><span class="noemo">★</span> ${got} su ${max}</small></h4><div class="tkl">${L.map((s,j)=>{const t=Math.min(3,S.stars[s.id]||0);return`<span class="${t?'ok':''}"><b>${s.boss?'B':j+1}</b><small class="noemo">${'★'.repeat(t)+'☆'.repeat(3-t)}</small></span>`}).join('')}</div>
  <h4>Chi vi aspetta</h4><div class="tke">${E.map(q=>`<span class="${EN[q.k].boss?'bs':''}"><i style="background-image:url(img/spr_${EN[q.k].img}.webp)"></i><small>${esc(EN[q.k].n)}</small>${q.weak?`<u style="--c:${EL[q.weak].c}" role="img" aria-label="debole a ${EL[q.weak].n}"></u>`:''}</span>`).join('')}</div>
  <div class="tkp">${h?`<span><b>${own?'In squadra':'Recluta'}</b>${esc(h.name)}<small>${own?'qui trovi le sue copie':k==='G'||!h.need?'si unisce battendo il boss':'si unisce raccogliendo stelle qui'}</small></span>`:''}<span><b>Oro</b>${dfmt(Math.min(...g))} – ${dfmt(Math.max(...g))}<small>a livello, più oggetti e carte</small></span></div></div>
  <div class="tkf"><button type="button" class="gbt sec" data-x><b>Chiudi</b></button><button type="button" class="gbt" data-go><b>${full?'Torna qui':'Si parte'}</b></button></div></div>`);if(e)e.querySelector('[data-go]').onclick=()=>giroGo(k)}
function giroHelp(){giroBox(`<div class="tkt hlp"><div class="tkb"><h3>Il giro dei mondi</h3><ul><li>Ogni oblò è un mondo fuori dalla storia: sette livelli, un boss in fondo e qualcuno da portare in squadra.</li><li>Si sale avanzando nella storia: più in alto, più difficile. Sull'iride chiusa c'è il capitolo che la apre.</li><li>Tocca un oblò per leggere il biglietto: nemici, debolezze e premi. Il pallino colorato è la gemma che fa più danni.</li><li>Con tutte le stelle di un mondo arriva il timbro.</li><li>I livelli si possono rigiocare quando vuoi.</li></ul></div><div class="tkf"><button type="button" class="gbt" data-x><b>Chiudi</b></button></div></div>`)}
openGuests=async function(){const V=viaS();if(!V.intro&&!infOff()){V.intro=1;save();await viaTalk(VIA_INTRO)}giroPage(1)};
{const b=$('orbBattle');if(b)b.onclick=openGuests}
NEWS.unshift('Battaglia ha un volto nuovo: si sale in mongolfiera con Phileas Fogg, oblò dopo oblò, dalla tana di Grifo fino alla stazione in orbita');
