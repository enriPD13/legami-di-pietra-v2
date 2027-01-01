/* ================= IL BRINDISI DELLE EPOCHE: regalo di Capodanno 2027 (01/01/2027) =================
   Un pacco gratuito per tutti, una volta sola, dal 1° al 31 gennaio 2027 (ora del telefono). Pulsante nella schermata principale.
   1) notte con i fuochi e il pacco da toccare  2) brindisi della squadra  3) premi uguali per tutti (oro in proporzione alla storia)
   4) un dono a scelta tra 3  5) ricordi del 2027: cornice (SPX_FR «y27»), sfondo (SCH_BG «cap27») e titolo (S.arn.tit).
   Circa il doppio del Regalo di Natale; l'energia resta a 100 perché il tetto è 150: la differenza sono buste Jolly.
   Costumi «Gran Gala» di Sir Bramante e Nausicaa (carta 'g:id', costume 'g'): si ottengono solo qui. Chi aveva aperto il regalo prima che arrivassero
   ritrova il pulsante «Costumi di gala». Se il personaggio non è ancora reclutato, il costume aspetta nell'album.
   Stato: S.reg27={op: aperto, ch: dono scelto, co: costumi consegnati}. Se si chiude il gioco prima di scegliere, il pulsante resta per completare la scelta. */
const C27_FROM=new Date(2027,0,1).getTime(),C27_TO=new Date(2027,1,1).getTime(),C27_TIT='Presente nel 2027';
const c27S=()=>{if(!S.reg27)S.reg27={op:0,ch:''};return S.reg27};
/* ---- variante Gran Gala (costume 'g') ---- */
/* le 4 eroine (01/01/2027, scelta di Enrico: ottenerle deve essere semplice) si comprano in Bottega › Diamanti, a prezzo fisso e senza scadenza */
const GALA_SHOP=['brace','nerea','silvana','aurea'],GALA_COST=1500;
const C27_GALA=['bramante','nausicaa'],galaArt=id=>ARTF.has('gala_'+id+'Card.jpg')?'img/gala_'+id+'Card.jpg':null,galaChibi=id=>ARTF.has('spr_gala_'+id+'.webp')?'img/spr_gala_'+id+'.webp':null;
COS.g={n:'Gran Gala',ic:'🥂',b:.07,card:id=>'g:'+id};COS_ORD.push('g');
[...C27_GALA,...GALA_SHOP].forEach(id=>{if(HERO[id]&&galaArt(id))addCard({id:'g:'+id,t:'hero',r:7,n:HERO[id].name+' · Gran Gala',hero:id,img:galaArt(id),pack:[],cat:'gala',fx:'holo'});
 if(SPK[id])SPK['gala_'+id]={...SPK[id],img:ARTF.has('pt_gala_'+id+'.jpg')?'pt_gala_'+id:SPK[id].img}});
{const ch=cosHas;cosHas=function(h,k){if(k==='g')return!!galaArt(h.id)&&(ensureC().cards['g:'+h.id]||0)>0;return ch.apply(this,arguments)}}
{const ca=cosArt;cosArt=(h,k)=>k==='g'?galaArt(h.id):ca(h,k)}
const galaOn=h=>!!h&&S.heroes[h.id]&&S.heroes[h.id].cos==='g'&&cosHas(h,'g');
{const ha=heroArt;heroArt=function(h){return galaOn(h)?galaArt(h.id):ha(h)}}
{const hc=heroChibi;heroChibi=function(h){return galaOn(h)&&galaChibi(h.id)?galaChibi(h.id):hc(h)}}
{const ss=startStage;startStage=function(){const r=ss.apply(this,arguments);if(Array.isArray(TEAM))TEAM.forEach(u=>{if(galaOn(u.h)&&galaChibi(u.h.id)){const im=new Image();im.src=galaChibi(u.h.id);u.img=im}});return r}}
VAR_CATS.push(['gala','Gran Gala','🥂']);
function c27Cos(){c27S().co=1;return C27_GALA.filter(id=>CARD['g:'+id]).map(id=>{const r=grant(CARD['g:'+id]);return{card:CARD['g:'+id],isNew:r.isNew,note:owned(HERO[id])?'Costume · indossalo dalla sua scheda':'Costume · lo indosserà quando lo recluti'}})}
const c27Now=()=>{const n=Date.now();return window.__CAP27||n>=C27_FROM&&n<C27_TO};
const c27On=()=>c27Now()&&!c27S().op||!!c27S().op&&(!c27S().ch||!c27S().co);/* la scelta in sospeso non scade */
const c27Gold=m=>Math.round(pwGold(Math.max(10,hellRef()))*m/100)*100;
function c27List(){const L=[{k:'dia',v:400},{k:'gold',v:c27Gold(12)},{k:'en',v:100},{k:'hg',v:6},{k:'whg',v:6},{k:'bus',p:'jolly',v:4},{k:'dado',v:10},{k:'fic',v:200},{k:'ing',v:3}];
 if(typeof navOpen==='function'&&navOpen())L.push({k:'nvsh',v:200},{k:'nvpv',v:4});return L}
/* i tre doni: copie per chi vuole far salire le titolari, valuta, oggetti già potenziati */
const c27Cp=()=>Math.max(4,Math.round(cpTot(pwNow())*.15));
/* carta gemella: stessa rarità della titolare, quindi pronta da fondere (premio in proporzione alla squadra, non un salto di rarità per chi è all'inizio) */
function c27Twin(n){const L=[...new Set(S.team)].map(i=>HERO[i]).filter(h=>h&&owned(h)&&hrk(h)<RKMAX).sort(()=>Math.random()-.5).slice(0,n);
 return L.map(h=>{const r=hrk(h);if(r)rkSet(h,'h',r,rkCounts(h,'h')[r]+1);else{const c=ensureC().cards;c['h:'+h.id]=(c['h:'+h.id]||0)+1}return{card:CARD['h:'+h.id],isNew:false,note:'Carta '+RK[r].n+' · gemella, da fondere'}})}
/* Speciali mancanti, solo dei capitoli già raggiunti (niente anticipazioni); se non ce ne sono, una carta personaggio */
async function c27Spec(){const L=CARDS.filter(x=>x.cat==='spec'&&x.grp!=='old'&&!hasCard(x)&&spxReach(x));if(!L.length)return giveRw({k:'card',v:[5,5]});const x=L[Math.random()*L.length|0],r=grant(x);return{card:x,isNew:r.isNew,note:r.note||'Carta Speciale'}}
const C27_G=[
 {k:'eroine',n:'Il dono delle Eroine',ic:'card2',d:()=>`2 carte gemelle di titolari, della stessa rarità e pronte da fondere, più ${c27Cp()} copie`,
  go:async()=>{const o=c27Twin(2),c=await giveRw({k:'copy',v:c27Cp()});if(c)o.push(c);return o}},
 {k:'tesoro',n:'Il dono del Tesoro',ic:'dia',d:()=>`400 diamanti, ${dfmt(c27Gold(12))} oro e 6 clessidre d'oro`,
  go:async()=>{const L=[{k:'dia',v:400},{k:'gold',v:c27Gold(12)},{k:'hg',v:6}];for(const r of L)await giveRw(r);await rwPop(L.map(qRw),'Il dono del Tesoro');return[]}},
 {k:'armi',n:'Il dono dell\'Armeria',ic:'item',d:()=>'3 oggetti preziosi o eccezionali, già potenziati a R, SR o UR',
  go:async()=>[4,4,5].map((g,i)=>{const s=rollGrade([[2,50],[3,35],[4,15]]),it=giveItem(g,s);return{card:CARD['i:'+it.id],isNew:S.inv.filter(x=>x.id===it.id).length===1,note:GSLOT[slotOf(it)].n+' · già '+RK[s].n}})}];
/* fuochi d'artificio su canvas: si fermano da soli quando lo schermo si chiude; con «Riduci movimento» resta l'immagine di sfondo */
function c27Fire(cv){if(!cv||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const g=cv.getContext('2d'),W=cv.width=390,H=cv.height=Math.round(390*cv.clientHeight/Math.max(1,cv.clientWidth)),P=[],C=['#ffd36b','#ff5aa8','#5ac8ff','#7dff9a','#c08aff','#ff8a4a'];let t0=0,nx=0;
 const boom=()=>{const x=40+Math.random()*(W-80),y=H*(.08+Math.random()*.3),c=C[Math.random()*C.length|0],n=34,v=70+Math.random()*60;for(let i=0;i<n;i++){const a=i/n*6.283,q=v*(.75+Math.random()*.3);P.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,l:1.5,c})}};
 cv.boom=boom;const tick=t=>{if(!cv.isConnected)return;const d=Math.min(.05,(t-t0)/1e3||0);t0=t;if(t>nx){if(P.length<220)boom();nx=t+650+Math.random()*600}
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=d;if(p.l<=0){P.splice(i,1);continue}p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=.975;p.vy=p.vy*.975+42*d;g.globalAlpha=Math.min(1,p.l);g.fillStyle=p.c;g.fillRect(p.x-1.3,p.y-1.3,2.6,2.6)}
  g.globalAlpha=1;requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function c27Shell(h){const ov=$('pkov');ov.onclick=null;ov.innerHTML=`<div class="c27"><canvas class="c27f" aria-hidden="true"></canvas><div class="c27in">${h}</div></div>`;ov.classList.add('on');c27Fire(ov.querySelector('canvas'));return ov}
function c27Close(){const ov=$('pkov');ov.classList.remove('on');ov.innerHTML='';c27Btn();if(typeof schUp==='function')try{schUp()}catch(e){}}
/* anfitrioni (scelta di Enrico): Nausicaa, per cui l'ospite è sacro, e Sir Bramante, la prima recluta di tutti */
const C27_DLG=[
 ['gala_bramante','Alt! Chi va là? Ah, siete voi. Entrate, entrate! Sir Bramante della Valle, gran cerimoniere della serata.'],
 ['gala_nausicaa','Benvenuti. Dalle mie parti chi arriva è sempre un ospite: prima si mangia e si beve, poi si chiede il nome.'],
 ['brace','Mi piacciono, le tue parti.'],
 ['gala_bramante','Ho controllato io il banchetto. Tre volte. Per questo mancano alcune tartine.'],
 ['aurea','Alcune?'],
 ['gala_bramante','Un cavaliere non conta le tartine cadute in battaglia.'],
 ['gala_nausicaa','(gli toglie una briciola dai baffi) Io sì. Erano undici, amore mio.',{cp:2}],
 ['gala_nausicaa','Alziamo i calici. A chi cammina con noi da un\'ora e a chi c\'è dal primo giorno: qui c\'è posto per tutti.'],
 ['gala_bramante','Buon 2027! E che i mulini ci siano favorevoli!']];
let c27Busy=0;
async function c27Open(){if(c27Busy)return;c27Busy=1;try{const X=c27S();
 if(!X.op){const ov=c27Shell(`<small class="c27k">Il Brindisi delle Epoche</small><h2>2027</h2><p>Un regalo per tutte le Custodi delle Pietre e per chi le accompagna.</p><button type="button" class="c27g" id="c27G" aria-label="Apri il regalo"><img src="img/ic_dono.webp" alt=""></button><small>Tocca il pacco per aprirlo</small>`);
  await new Promise(r=>$('c27G').onclick=()=>{$('c27G').onclick=null;$('c27G').classList.add('pop');const c=ov.querySelector('canvas');if(c.boom)for(let i=0;i<4;i++)setTimeout(()=>c.boom(),i*120);setTimeout(r,750)});
  /* tutto si consegna subito, prima delle animazioni: chiudere il gioco non fa perdere niente */
  X.op=1;const A=arnS();if(!A.tit.includes(C27_TIT))A.tit.push(C27_TIT);spxS().own.y27=1;schS().own.cap27=1;
  const L=c27List(),cards=c27Cos();for(const r of L)await giveRw(r);for(let i=0;i<4;i++){const c=i<2?await giveRw({k:'card',v:[5,5]}):await c27Spec();if(c)cards.push(c)}save();setGold();
  ov.querySelector('.c27in').innerHTML='';await playDialog(C27_DLG);
  await rwPop(L.map(qRw),'Il Brindisi delle Epoche');
  if(cards.length)await cardReveal(cards,{title:'Carte dell\'anno nuovo',chest:1})}
 if(!X.ch)await c27Pick();
 if(!X.co){c27Shell('<small class="c27k">Il Brindisi delle Epoche</small><h2 class="sm">Gran Gala</h2><p>Gli anfitrioni hanno finalmente l\'abito giusto.</p>');const cs=c27Cos();save();await cardReveal(cs,{title:'Costumi di gala',chest:1})}
 c27Mem()}finally{c27Busy=0}}
/* dono a scelta: si tocca, si vede cosa contiene, si conferma */
async function c27Pick(){let sel='';const ov=c27Shell(`<small class="c27k">Un brindisi, un desiderio</small><h2 class="sm">Scegli il tuo dono</h2><div class="c27c">${C27_G.map(o=>`<button type="button" class="c27o" data-c="${o.k}" aria-pressed="false">${rwIc({k:o.ic,ic:o.ic})}<span><b>${esc(o.n)}</b><small>${esc(o.d())}</small></span></button>`).join('')}</div><button type="button" class="btn wide" id="c27Ok" disabled>Scegline uno</button><small>Si sceglie una volta sola.</small>`);
 const ok=$('c27Ok');ov.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sel=b.dataset.c;ov.querySelectorAll('[data-c]').forEach(q=>{q.classList.toggle('on',q===b);q.setAttribute('aria-pressed',q===b)});ok.disabled=false;ok.textContent='Prendi '+C27_G.find(o=>o.k===sel).n.replace(/^Il/,'il')});
 await new Promise(r=>ok.onclick=()=>{if(sel&&!c27S().ch){ok.disabled=true;r()}});
 const X=c27S(),G=C27_G.find(o=>o.k===sel);X.ch=sel;const cards=await G.go();save();setGold();if(cards.length)await cardReveal(cards,{title:G.n,chest:1})}
/* ricordi: si possono mettere subito tutti insieme */
function c27Mem(){const all=()=>S.spx.cf==='y27'&&schS().bg==='cap27'&&pfS().motto===C27_TIT;
 c27Shell(`<small class="c27k">Per ricordare questo giorno</small><h2 class="sm">I tuoi ricordi del 2027</h2><div class="c27m" style="background-image:url(img/bg_cap27.jpg)">${frFace(pfAv(),'y27',plS().lv)}<b>${esc(C27_TIT)}</b></div>
 <p>Cornice, sfondo e titolo: li vedono gli amici e chi guarda le classifiche. Non torneranno più.</p><button type="button" class="btn wide" id="c27U"${all()?' disabled':''}>${all()?'In uso':'Usali subito'}</button><button type="button" class="btn2 wide" id="c27X">Buon anno!</button>
 <small>Si cambiano quando vuoi: cornice in Bottega › Ricordi, sfondo e titolo dal profilo.</small>`);
 $('c27U').onclick=()=>{spxS().cf='y27';schS().au='';schS().bg='cap27';pfS().motto=C27_TIT;save();try{spxFrame()}catch(e){}try{bnSync()}catch(e){}try{plDraw()}catch(e){}$('c27U').disabled=true;$('c27U').textContent='In uso'};$('c27X').onclick=c27Close}
function c27Btn(){const h=document.querySelector('#v-lobby .lob');if(!h)return;let b=$('c27Btn');if(!c27On()){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.type='button';b.id='c27Btn';b.className='xgbtn c27b';b.onclick=c27Open;h.appendChild(b)}
 b.innerHTML=`<span>🎆</span><b>${!c27S().op?'Regalo 2027':c27S().ch?'Costumi di gala':'Scegli il dono'}</b>`;b.classList.toggle('giu',!!$('xgBtn'))}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{c27Btn()}catch(e){}return r}}
c27Btn();setInterval(c27Btn,30000);
/* ---- Bottega › Diamanti › Gran Gala: si tocca, si vede carta e chibi, si compra; il costume è subito addosso ---- */
function galaBuyHTML(){const c=ensureC().cards;return`<h3 class="dsec">Gran Gala <small>costumi da sera · sempre disponibili</small></h3>${GALA_SHOP.filter(id=>CARD['g:'+id]).map(id=>{const own=c['g:'+id]>0,on=S.heroes[id].cos==='g';
 return dCard({n:esc(HERO[id].name),d:`Costume · statistiche +${Math.round(COS.g.b*cosFasc(HERO[id])*100)}%`,bg:galaArt(id),col:CLSC[HERO[id].cls],tag:'Gran Gala',btn:`data-gala="${id}"`,p:own?(on?'Indossato':'Indossa'):GALA_COST.toLocaleString('it-IT')+' 💎'})}).join('')}`}
function galaOpen(id){const h=HERO[id],ok=dia()>=GALA_COST,m=GALA_COST-dia();$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${esc(h.name)} · Gran Gala</h2><div class="galpv"><img src="${galaArt(id)}" alt="Carta"><img src="${galaChibi(id)||heroChibi(h)}" alt="In battaglia"></div>
 <p class="note">Cambia la carta e l'aspetto in battaglia, e dà +${Math.round(COS.g.b*cosFasc(h)*100)}% alle statistiche quando lo indossa.</p><button type="button" class="btn wide" id="galBuy"${ok?'':' disabled'}>${ok?'Compra':'Mancano '+m.toLocaleString('it-IT')+' 💎'}${ok?' · '+GALA_COST.toLocaleString('it-IT')+' 💎':''}</button><p class="note">Hai ${dia().toLocaleString('it-IT')} 💎</p>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;$('galBuy').onclick=async()=>{if(ensureC().cards['g:'+id]>0||!spendDia(GALA_COST))return;const r=grant(CARD['g:'+id]);S.heroes[id].cos='g';save();closeModal();await cardReveal([{card:CARD['g:'+id],isNew:r.isNew,note:'Costume · lo indossa già'}],{title:'Gran Gala',chest:1});$('pkov').classList.remove('on');renderShop()}}
{const f=renderDiaShop;renderDiaShop=function(){return f().replace('<h3 class="dsec">',()=>galaBuyHTML()+'<h3 class="dsec">')}}
{const f=bindDiaShop;bindDiaShop=function(){f();$('shop').querySelectorAll('[data-gala]').forEach(b=>b.onclick=()=>{const id=b.dataset.gala,st=S.heroes[id];if(!(ensureC().cards['g:'+id]>0))return galaOpen(id);st.cos=st.cos==='g'?'':'g';save();toast(HERO[id].name+': '+(st.cos?'Gran Gala indossato':'costume tolto'));renderShop()})}}
NEWS.unshift('🥂 Gran Gala: i costumi da sera di Brace, Nerea, Silvana e Aurea sono in Bottega › Diamanti');
