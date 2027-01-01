/* ================= SPECIALI: illustrazioni da collezionare, Frammenti di ricordo, Galleria =================
   Carte (album «Speciali», cat 'spec', gruppo grp):
     old  Lumen, Collezionista, Gnocco, Splendore (dalle buste)
     sb:<boss>  Boss furiosi      ill_<boss>_v.jpg  → la prima vittoria in cui il boss entra in seconda fase (poi 25% a ogni ripetizione)
     ss:<eroe>  Suprema alternativa sup_<eroe>_v.jpg → la prima volta che l'eroina usa la Suprema (poi 10%)
     sp:<cap>   Paesaggi notturni  bg_<cap>_v.jpg   → finendo un livello notturno del capitolo, livelli 4-7 (poi 25%)
   (reclute senza Mossa Suprema: la carta arriva al primo uso dell'abilità attiva; nome della mossa in SPX_SUPN)
   Ogni copia doppia diventa 3 Frammenti di ricordo (S.spx.fr): Bottega › Ricordi vende le Speciali mancanti già raggiungibili
   e le cornici del badge giocatore. Galleria: la carta a tutto schermo con didascalia; «Usa come sfondo» cambia la home.
   Bonus di collezione (scheda Abilità della squadra): ogni 10 Boss furiosi +1% danni ai boss; ogni 10 Paesaggi +1% oro dai
   livelli; Suprema alternativa di un'eroina: la sua Suprema si carica il 5% più in fretta. */
const SPX_DUP=3,SPX_COST=60,SPX_FR=[['oro',"Cornice d'oro",60,'#ffd36b'],['brace','Cornice di brace',90,'#ff5a2a'],['gelo','Cornice di gelo',90,'#7fd4ff'],['bosco','Cornice del bosco',90,'#3bd46a'],['arc','Cornice arcobaleno',225,''],['y27','Cornice 2027',0,'#ffd36b',1],
 /* cornici dell'Arena: 5° campo = si vincono, non si comprano (compaiono solo se possedute) */
 ['alloro','Cornice d\'alloro',0,'#7be07a',1],['fulmine','Cornice del fulmine',0,'#ffe14a',1],['titano','Cornice del titano',0,'#ff4a3a',1]];
const SPX_SUPN={"agnese": "Sabba di Benevento", "albane": "Pioggia di sassi di Roche", "alessandro": "Falange di Gaugamela", "antarah": "Il canto del cavaliere nero", "arendt": "Banalità infranta", "artu": "Excalibur risorta", "augusto": "Pax Augusta", "aurore": "Colpo della dama di Valmont", "bradamante": "Carica dell'ippogrifo", "caterina": "Fiamma di Siena", "cavour": "L'Italia è fatta", "cerulario": "Scisma dei cieli", "clelia": "Il ponte crolla", "cole": "Mezzogiorno di fuoco", "colombo": "Rotta delle tre caravelle", "crisanto": "Tessera d'oceano", "cristinabelgiojoso": "Barricate di Milano", "curie": "Luce del radio", "dartagnan": "Tutti per uno", "dhuoda": "Lezione della madre", "dihya": "Fuoco dell'Aurès", "elenaflavia": "La Vera Croce", "elizabethfry": "Le porte di Newgate", "elizabethlavenza": "Tempesta sul Lemano", "eracle": "Tredicesima fatica", "fioccogiada": "Bufera di giada", "galileo": "Il cannocchiale di Giove", "gandhi": "La forza della verità", "giustiniani": "Difesa del Bosforo", "gorbaciov": "Caduta del muro", "guanyu": "Il dio della guerra", "gulliver": "Il gigante si sveglia", "harriet": "La ferrovia sotterranea", "ichabod": "Il cavaliere senza testa", "ida": "Notte in trincea", "ilse": "Fuga sui tetti", "ipazia": "Geometria delle stelle", "jackcalloway": "Il tempio perduto", "jeanvaljean": "I candelabri del vescovo", "katharina": "La porta di Wittenberg", "kennedy": "Siamo andati sulla Luna", "khwarizmi": "L'equazione perfetta", "kollontaj": "Ottobre rosso", "lagertha": "Lo scudo di Kattegat", "leif": "Terra oltre il mare", "leonardo": "La macchina volante", "linchong": "Rivolta di Liangshan", "liqingzhao": "Ci dei fiori caduti", "luigixiv": "Il Re Sole", "maitreyi": "L'immortalità di Yajnavalkya", "malika": "Inchiostro del deserto", "malinche": "Il ponte delle lingue", "mara": "La sultana di pace", "margot": "Doppio gioco", "matilde": "Il perdono di Canossa", "munchhausen": "Sulla palla di cannone", "nancywake": "Il volo del Topo bianco", "nayeli": "Sole di mezzogiorno", "nemo": "Ventimila leghe", "nia": "Sciame dorato", "odoacre": "Ultimo imperatore", "okuni": "Il palcoscenico del fiume", "olympe": "Dichiarazione delle donne", "pericle": "L'età d'oro di Atene", "ramiro": "La grande truffa", "rashid": "Lama del silenzio", "rexvalentine": "Missione atomica", "richelieu": "L'eminenza rossa", "rosalia": "Il valzer del ventaglio", "saladino": "La riconquista di Gerusalemme", "sherazade": "Mille e una notte", "simplicius": "La ruota della fortuna", "sofonisba": "Il calice di Cirta", "sohayato": "Kamikaze", "sorghaghtani": "La madre dei khan", "talestri": "Regina delle Amazzoni", "tancredi": "Raffica della balestra", "teodolinda": "La corona di ferro", "teodora": "La porpora è il miglior sudario", "teofano": "Il codice purpureo", "titocallido": "Pollice verso", "vedovaqing": "La flotta di cinabro", "vera": "Il treno della neve", "voltaire": "Il migliore dei mondi possibili", "washington": "Il Delaware ghiacciato", "wilson": "La Società delle Nazioni", "wukong": "Il bastone del mare", "zero": "Sistema violato", "zhangqian": "Oltre le montagne celesti"};/* nomi della seconda Suprema per chi non ha una Mossa Suprema */
const accOpen={best:new Set(),item:new Set(),spec:new Set()};
const SPX_G=[['old','Carte speciali'],['sb','Boss furiosi'],['ss','Suprema alternativa'],['sp','Paesaggi']];
function spxS(){if(!S.spx){S.spx={fr:0,cf:'',own:{},bg:''};
  const c=ensureC().cards;CARDS.filter(x=>x.cat==='spec').forEach(x=>{const n=c[x.id]||0;if(n>1){S.spx.fr+=(n-1)*SPX_DUP;c[x.id]=1}})}return S.spx}
const spxChN=b=>{const m=/^c(\d+)/.exec(b);if(!m)return 'Evento di Natale';const C=CHAPTERS[+m[1]];return C?C.n:'Capitolo '+(+m[1])};
const spxCh=b=>{const m=/^c(\d+)/.exec(b);return m?+m[1]:0};
CARDS.filter(x=>x.cat==='spec').forEach(x=>x.grp='old');
ARTF.forEach(f=>{let m;
 if((m=/^ill_((?:c\d+|xm)_[bm])_v\.jpg$/.exec(f))){const b=m[1],e=EN[b]||Object.values(EN).find(q=>q.boss&&q.img===b);addCard({id:'sb:'+b,t:'npc',r:6,n:e?e.n:'Boss',img:'img/'+f,pack:[],cat:'spec',grp:'sb',cap:spxChN(b),ch:spxCh(b)})}
 else if((m=/^bg_((?:c\d+)|xm)_v\.jpg$/.exec(f))){const b=m[1];addCard({id:'sp:'+b,t:'npc',r:6,n:spxChN(b).replace(/^.*· /,''),img:'img/'+f,pack:[],cat:'spec',grp:'sp',cap:spxChN(b),ch:spxCh(b)})}
 else if((m=/^sup_(\w+)_v\.jpg$/.exec(f))&&HERO[m[1]]){const h=HERO[m[1]];addCard({id:'ss:'+h.id,t:'npc',r:6,n:SUP[h.id]?SUP[h.id].n:(SPX_SUPN[h.id]||h.sk&&h.sk.n||h.name),img:'img/'+f,pack:[],cat:'spec',grp:'ss',cap:'Suprema alternativa di '+h.name,hero:h.id})}});
/* doppioni → frammenti */
{const g=grant;grant=function(card){const own=card&&card.cat==='spec'&&(ensureC().cards[card.id]||0)>0,r=g.apply(this,arguments);
  if(own){ensureC().cards[card.id]=1;spxS().fr+=SPX_DUP;return{...r,note:`doppione: +${SPX_DUP} Frammenti di ricordo`}}return r}}
function spxGet(id,p){const c=CARD[id];if(!c)return;const had=hasCard(c);if(had&&Math.random()>p)return;grant(c);save();
 toast(had?`${c.n}: doppione, +${SPX_DUP} Frammenti di ricordo`:`✨ Nuova Speciale: ${c.n}`)}
/* sblocchi in battaglia */
let spxBoss=new Set();
{const ss=startStage;startStage=function(){spxBoss=new Set();return ss.apply(this,arguments)}}
{const hf=hitFoe;hitFoe=function(f,dmg,el,big){if(f&&f.boss)dmg=Math.round(dmg*(1+spxBon().boss));const r=hf.call(this,f,dmg,el,big);if(f&&f.boss&&f.ph2)spxBoss.add(String(f.img).replace(/_v$/,''));return r}}
{const fs=finishShow;finishShow=function(win,retired,rc){const st=stage,r=fs.apply(this,arguments);try{if(win&&st&&!retired){
  const g=Math.round((st.gold||0)*spxBon().gold);if(g>0){S.gold+=g;setGold()}
  st.waves.flat().forEach(f=>{const d=EN[f.k];if(d&&d.boss&&!ARTF.has('spr_'+d.img+'_v.webp'))spxBoss.add(d.img)});/* boss senza seconda fase: basta batterlo */
  spxBoss.forEach(b=>spxGet('sb:'+b,.25));if(st.bgv)spxGet('sp:'+st.bgv.replace(/_v$/,''),.25);spxBoss=new Set()}}catch(e){}return r}}
{const sd=supDo;supDo=async function(u){try{if(u&&!u.opp&&CARD['ss:'+u.id])spxGet('ss:'+u.id,.1)}catch(e){}return sd.apply(this,arguments)}}
{const us=useSkill;useSkill=async function(h){try{if(h&&!h.opp&&(!SUP[h.id]||SUP[h.id].g)&&CARD['ss:'+h.id])spxGet('ss:'+h.id,.1)}catch(e){}return us.apply(this,arguments)}}
{const sa=supAdd;supAdd=function(u,v){return sa(u,u&&hasCard(CARD['ss:'+u.id]||{})?v*1.05:v)}}
/* bonus di collezione */
function spxBon(){const n=g=>CARDS.filter(x=>x.grp===g&&hasCard(x)).length,nb=n('sb'),np=n('sp');return{nb,np,boss:Math.floor(nb/10)/100,gold:Math.floor(np/10)/100,ss:CARDS.filter(x=>x.grp==='ss'&&hasCard(x)).map(x=>HERO[x.hero])}}
function spxBonHTML(){const B=spxBon(),tb=CARDS.filter(x=>x.grp==='sb').length,tp=CARDS.filter(x=>x.grp==='sp').length;
 return`<div class="abbon"><h3 class="sub">Bonus della collezione <small>dalle carte Speciali dell'album</small></h3>
 <div class="tsk"><span class="spxi">👹</span><span><b>Boss furiosi · +${Math.round(B.boss*100)}% danni ai boss</b><small>${B.nb}/${tb} carte · +1% ogni 10</small></span></div>
 <div class="tsk"><span class="spxi">🌙</span><span><b>Paesaggi · +${Math.round(B.gold*100)}% oro dai livelli</b><small>${B.np}/${tp} carte · +1% ogni 10</small></span></div>
 <div class="tsk"><span class="spxi">✦</span><span><b>Suprema alternativa · carica +5% più veloce</b><small>${B.ss.length?B.ss.map(h=>esc(h.name)).join(', '):'nessuna eroina ancora'}</small></span></div></div>`}
{const ah=abilHTML;abilHTML=function(){return ah.apply(this,arguments)+spxBonHTML()}}
/* album: sezione Speciali divisa in gruppi, con i frammenti in cima */
{const ra=renderAlbumCards;renderAlbumCards=function(cat){if(cat!=='spec')return ra.apply(this,arguments);const X=spxS();
 const miss='<div class="cfig miss"><div class="cc sm miss"><span class="ci-img">?</span></div></div>';
 return`<div class="spxtop"><span>${UIC.ric} <b>${X.fr}</b> Frammenti di ricordo</span><button type="button" class="btn2" id="spxShop">Bottega › Ricordi</button></div>
 <p class="note">Le Speciali si sbloccano giocando: seconda fase dei boss, Mosse Supreme (o abilità delle reclute), livelli notturni (4-7). I doppioni diventano Frammenti di ricordo.</p>`+
 SPX_G.map(([g,n])=>{const l=CARDS.filter(x=>x.grp===g);if(!l.length)return'';
  const own=l.filter(hasCard).length,op=accOpen.spec.has(g),done=own===l.length;
  return`<div class="vacc${op?' open':''}"><button type="button" class="vhead" data-acc="spec:${g}" aria-expanded="${op}"><span class="vtit">${esc(n)}</span>
   <span class="vcnt"><b>${own}</b>/${l.length}</span><span class="vchev" aria-hidden="true">⌄</span>${done?'<span class="vdone">Completata!</span>':''}</button>
   ${op?`<div class="albgrid cgrid vbody">${l.map(x=>hasCard(x)?`<button type="button" class="cfig" data-c="${x.id}">${cardFace(x,{small:1})}</button>`:miss).join('')}</div>`:''}</div>`}).join('')}}
{const ba=bindAlb;bindAlb=function(){ba.apply(this,arguments);const b=$('spxShop');if(b)b.onclick=()=>{shopTab='ric';show('shop')}}}
/* scheda della carta Speciale: stessa finestra delle altre carte dell'album (carta grande, nome, possedute, dove si trova; tocca per ingrandire) */
const SPX_SRC={old:x=>(x.pack||[]).map(p=>(PACKS.find(q=>q.id===p)||{}).n).filter(Boolean).join(', ')||'buste',sb:x=>'seconda fase del boss · '+(x.cap||''),ss:x=>'Mossa Suprema o abilità di '+(HERO[x.hero]?HERO[x.hero].name:''),sp:x=>'livelli notturni (4-7) · '+(x.cap||'')};
{const oc=openCard;openCard=function(id){const x=CARD[id];if(!x||x.cat!=='spec')return oc.apply(this,arguments);const c=ensureC(),g=SPX_G.find(q=>q[0]===x.grp);
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><div class="cbig" id="czoom">${cardFace(x)}</div><h2 style="margin:10px 0 0">${esc(x.n)}</h2><p class="note">Speciale · ${esc(g?g[1]:'')} · possedute: ${c.cards[id]||0}</p><p class="note">Si trova in: ${esc(SPX_SRC[x.grp]?SPX_SRC[x.grp](x):'')}</p>${hasCard(x)?`<div class="row2"><button type="button" class="${spxS().bg===x.img?'btn2':'btn'}" id="spxBg">${spxS().bg===x.img?'Rimuovi dallo sfondo':'Usa come sfondo della home'}</button></div>`:''}`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 if($('spxBg'))$('spxBg').onclick=()=>{const X=spxS();X.bg=X.bg===x.img?'':x.img;save();spxHome();toast(X.bg?'Sfondo della home cambiato':'Sfondo originale ripristinato');openCard(id)};
 $('czoom').onclick=()=>{if(!x.img)return;const f=$('fs');f.innerHTML=`<img src="${x.img}" alt="${esc(x.n)}">`;f.classList.add('on')}}}
function spxHome(){const r=document.documentElement.style;if(S.spx&&S.spx.bg)r.setProperty('--homebg',`url("${S.spx.bg}")`);else r.removeProperty('--homebg')}/* sfondo di lobby, schermata iniziale e pagina */
try{spxS();spxHome()}catch(e){}
/* cornice del badge giocatore */
function spxFrame(){const b=document.getElementById('plbadge');if(!b)return;SPX_FR.forEach(([k])=>b.classList.remove('fr-'+k));if(S.spx&&S.spx.cf)b.classList.add('fr-'+S.spx.cf)}
{const pd=plDraw;plDraw=function(){const r=pd.apply(this,arguments);spxFrame();return r}}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{spxS();spxHome();spxFrame()}catch(e){}return r}}
/* Bottega › Ricordi */
function spxReach(x){if(x.grp==='ss')return owned(HERO[x.hero]);if(x.grp==='sb')return x.ch?doneCh(x.ch):!!(S.ev&&S.ev.natale);if(x.grp==='sp')return x.ch?(x.ch<=4||doneCh(x.ch-1)):!!(S.ev&&S.ev.natale);return false}
function spxShopHTML(){const X=spxS(),L=CARDS.filter(x=>x.cat==='spec'&&x.grp!=='old'&&!hasCard(x)&&spxReach(x));
 const fr=([k,n,p,c])=>{const own=X.own[k],on=X.cf===k;return`<div class="shi spxf" style="--nc:${c||'#fff'}"><span class="shbg spxfr fr-${k}"></span><div class="shbot"><b>${esc(n)}</b><small>${own?(on?'Indossata':'Tua'):'cornice del badge giocatore'}</small><button type="button" class="btn2" data-spf="${k}"${!own&&X.fr<p?' disabled':''}>${own?(on?'Togli':'Indossa'):UIC.ric+' '+p}</button></div></div>`};
 return`<p class="note shn">I Frammenti di ricordo arrivano dalle buste aperte (5 ciascuna) e dai doppioni di Speciali e Bestiario. Qui compri le Speciali che ti mancano (solo dei capitoli già raggiunti) e le cornici del tuo badge giocatore.</p>
 <div class="spxban">${UIC.ric}<span><b>${X.fr}</b><small>Frammenti di ricordo</small></span></div>
 <h3 class="shh spxh">Cornici</h3>${SPX_FR.filter(q=>!q[4]||X.own[q[0]]).map(fr).join('')}
 <h3 class="shh spxh">Speciali mancanti</h3>${L.length?L.map(x=>`<div class="shi" style="--nc:#e8b85a;--sbg:url(${x.img})"><span class="shbg"></span><div class="shbot"><b>${esc(x.n)}</b><small>${esc(x.cap||'')}</small><button type="button" class="btn2" data-sps="${x.id}"${X.fr<SPX_COST?' disabled':''}>${UIC.ric} ${SPX_COST}</button></div></div>`).join(''):'<p class="note shn">Nessuna Speciale da comprare per ora: avanza nella storia per sbloccarne altre.</p>'}`}
{const rs=renderShop;renderShop=function(){if(shopTab!=='ric')return rs.apply(this,arguments);const X=spxS();$('shop').innerHTML=spxShopHTML();
 $('shop').querySelectorAll('[data-sps]').forEach(b=>b.onclick=()=>{const x=CARD[b.dataset.sps];if(!x||hasCard(x)||X.fr<SPX_COST)return;X.fr-=SPX_COST;grant(x);save();toast(x.n+' nell\'album');renderShop()});
 $('shop').querySelectorAll('[data-spf]').forEach(b=>b.onclick=()=>{const F=SPX_FR.find(q=>q[0]===b.dataset.spf);if(!X.own[F[0]]){if(X.fr<F[2])return;X.fr-=F[2];X.own[F[0]]=1;X.cf=F[0]}else X.cf=X.cf===F[0]?'':F[0];save();spxFrame();renderShop()})}}
{const tb=document.querySelector('.shtabs');if(tb&&!tb.querySelector('[data-t=ric]')){const b=document.createElement('button');b.type='button';b.dataset.t='ric';b.setAttribute('aria-pressed','false');b.innerHTML='<i>'+UIC.ric+'</i>Ricordi';
 const d=tb.querySelector('[data-t=dia]');tb.insertBefore(b,d);b.onclick=()=>{shopTab='ric';appEl().scrollTop=0;tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderShop()}}}
{const sh=show;show=function(v){const r=sh.apply(this,arguments);if(v==='shop'){const tb=document.querySelector('.shtabs');if(tb)tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===shopTab))}return r}}
/* ---- Album › Varianti: una sola scheda con le categorie di variante a fisarmonica (Variante 1, Veneziana, Natalizia) ---- */
/* icona di ogni categoria di variante: immagine vic_<k>.webp se c'è, altrimenti l'emoji. Ogni nuova variante avrà la sua icona disegnata. */
const varIc=(k,ic)=>ARTF.has('vic_'+k+'.webp')?`<img class="vic" src="img/vic_${k}.webp" alt="">`:`<i>${ic}</i>`;
const VAR_CATS=[['v1','Variante 1','✦'],['cos','Variante Veneziana','🎭'],['xmas','Natalizia','🎄']];let varOpen=new Set();
{const i=ACAT.findIndex(a=>a[0]==='v1');const vc=new Set(VAR_CATS.map(v=>v[0]));for(let k=ACAT.length-1;k>=0;k--)if(vc.has(ACAT[k][0]))ACAT.splice(k,1);ACAT.splice(i<0?2:i,0,['var','Varianti']);if(vc.has(albCat))albCat='var'}
renderAlbumTabs=function(){return`<div class="tabs atabs">${ACAT.map(([k,n])=>{const all=k==='var'?CARDS.filter(x=>VAR_CATS.some(v=>v[0]===x.cat)):CARDS.filter(x=>x.cat===k),own=all.filter(hasCard).length;return`<button type="button" data-a="${k}" aria-pressed="${albCat===k}">${n} <small>${k==='hero'?'':own+'/'+all.length}</small></button>`}).join('')}</div>`};
{const ra=renderAlbumCards;renderAlbumCards=function(cat){if(cat!=='var')return ra.apply(this,arguments);
 const miss='<div class="cfig miss"><div class="cc sm miss"><span class="ci-img">?</span></div></div>';
 return VAR_CATS.map(([k,n,ic])=>{const l=CARDS.filter(x=>x.cat===k);if(!l.length)return'';const own=l.filter(hasCard).length,op=varOpen.has(k),done=own===l.length;
  return`<div class="vacc${op?' open':''}"><button type="button" class="vhead" data-vg="${k}" aria-expanded="${op}"><span class="vtit">${varIc(k,ic)}${esc(n)}</span>
   <span class="vcnt"><b>${own}</b>/${l.length}</span><span class="vchev" aria-hidden="true">⌄</span>${done?'<span class="vdone">Completata!</span>':''}</button>
   ${op?`<div class="albgrid cgrid vbody">${l.map(x=>hasCard(x)?`<button type="button" class="cfig" data-c="${x.id}">${cardFace(x,{small:1,count:1})}</button>`:miss).join('')}</div>`:''}</div>`}).join('')}}
{const ba=bindAlb;bindAlb=function(){ba.apply(this,arguments);$('team').querySelectorAll('[data-vg]').forEach(b=>b.onclick=()=>{const k=b.dataset.vg;varOpen.has(k)?varOpen.delete(k):varOpen.add(k);renderTeam()})}}
/* ---- Album › Bestiario ed Equipaggiamento: un riquadro a fisarmonica per mondo/capitolo (stesso stile delle Varianti) ---- */

function albGroups(cat){const list=CARDS.filter(x=>x.cat===cat);
 if(cat==='best')return Object.keys(CHAPTERS).map(Number).map(ch=>['c'+ch,CHAPTERS[ch].n,list.filter(x=>x.ch===ch)]);
 const used=new Set(),G=[...Object.keys(GWORLD).map(Number).map(w=>['w'+w,`Mondo ${w} · ${(w<=3?CHAPTERS[w]:BCH['B'+w]||CHAPTERS[w]).n}`,list.filter(x=>ITEM[x.item].w===w)]),
  ...Object.keys(CHAPTERS).map(Number).filter(c=>c>=4&&(c===4||doneCh(c-1))).map(c=>['c'+c,CHAPTERS[c].n,list.filter(x=>ITEM[x.item].c===c)])];
 G.forEach(g=>g[2].forEach(x=>used.add(x.id)));
 const ev=list.filter(x=>!used.has(x.id)&&ITEM[x.item].ev),cas=ev.filter(x=>ITEM[x.item].ev==='dadi'),nat=ev.filter(x=>ITEM[x.item].ev!=='dadi');
 if(nat.length)G.push(['evn','Evento · Natale',nat]);if(cas.length)G.push(['evc','Evento · Casinò',cas]);return G}
{const ra=renderAlbumCards;renderAlbumCards=function(cat){if(cat!=='best'&&cat!=='item')return ra.apply(this,arguments);
 const bcap=(x,no)=>x.tg?`<span class="bcap${x.cat==='ill'?' il':''}"><b>${no?'???':esc(x.nb)}</b><small>${x.tg}</small></span>`:'',miss=x=>`<div class="cfig miss"><div class="cc sm miss"><span class="ci-img">?</span><span class="cr">${RAR[x.r].s}</span></div>${bcap(x,1)}</div>`;
 return albGroups(cat).filter(g=>g[2].length).map(([k,n,l])=>{const own=l.filter(hasCard).length,op=accOpen[cat].has(k),done=own===l.length;
  return`<div class="vacc${op?' open':''}"><button type="button" class="vhead" data-acc="${cat}:${k}" aria-expanded="${op}"><span class="vtit sm">${esc(n)}</span>
   <span class="vcnt"><b>${own}</b>/${l.length}</span><span class="vchev" aria-hidden="true">⌄</span>${done?'<span class="vdone">Completata!</span>':''}</button>
   ${op?(cat==='item'?`<div class="vbody">${itemAlbum(l)}</div>`:`<div class="albgrid cgrid vbody">${l.map(x=>hasCard(x)?`<button type="button" class="cfig" data-c="${x.id}">${cardFace(x,{small:1,count:1})}${bcap(x)}</button>`:miss(x)).join('')}</div>`):''}</div>`}).join('')}}
{const ba=bindAlb;bindAlb=function(){ba.apply(this,arguments);$('team').querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const [c,k]=b.dataset.acc.split(':'),s=accOpen[c];s.has(k)?s.delete(k):s.add(k);renderTeam()})}}
/* bestiario: i nemici dei vecchi capitoli 4-11 della v1 (Roma, Egitto, Grecia, Sengoku…) ora vivono nei mondi bonus B4-B11:
   la carta va nel gruppo del mondo dove il nemico compare davvero, non nell'epoca con lo stesso numero */
CARDS.filter(x=>x.cat==='best'&&typeof x.ch==='number'&&x.ch>=4&&!/spr_c\d+_/.test(x.img)).forEach(x=>{const k=x.id.slice(2),s=STAGES.find(s=>s.waves.flat().some(f=>f.k===k));if(s&&s.ch!==x.ch)x.ch=s.ch});
{const ag=albGroups;albGroups=function(cat){const G=ag.apply(this,arguments);if(cat!=='best')return G;const list=CARDS.filter(x=>x.cat==='best'),used=new Set();G.forEach(g=>g[2].forEach(x=>used.add(x.id)));
 const rest={};list.filter(x=>!used.has(x.id)).forEach(x=>{(rest[x.ch]=rest[x.ch]||[]).push(x)});
 return G.concat(Object.entries(rest).map(([c,l])=>['x'+c,(typeof BCH!=='undefined'&&BCH[c]?'Mondo bonus · '+BCH[c].n:c==='NT'?'Casinò · Cripta dei Golem':'Altro · '+c),l]))}}

/* ---- Frammenti di ricordo = valuta unica di scambio: i vecchi Punti Busta ◈ diventano Frammenti 1:1;
   i doppioni del Bestiario si vendono dall'Album (si tiene sempre 1 copia) ---- */
const BEST_SELL={1:2,2:4,3:10},bestVal=x=>x.cat==='ill'?({2:3,3:6,4:15}[x.r]||3):BEST_SELL[x.r]||2,bestCat=x=>x.cat==='best'||x.cat==='ill';
function bestDup(){const c=ensureC().cards;let n=0,v=0;CARDS.forEach(x=>{if(!bestCat(x))return;const k=(c[x.id]||0)-1;if(k>0){n+=k;v+=k*bestVal(x)}});return{n,v}}
function bestSell(){const c=ensureC().cards,D=bestDup();if(!D.n)return;CARDS.forEach(x=>{if(bestCat(x)&&(c[x.id]||0)>1)c[x.id]=1});spxS().fr+=D.v;save();toast(`Venduti ${D.n} doppioni: +${D.v} Frammenti di ricordo`);renderTeam()}
{const c=ensureC();if(c.pts>0){spxS().fr+=c.pts;c.pts=0;save()}}
{const ra=renderAlbumCards;renderAlbumCards=function(cat){const h=ra.apply(this,arguments);if(cat!=='best')return h;const D=bestDup(),X=spxS();
 return`<div class="spxtop"><span>${UIC.ric} <b>${X.fr}</b> Frammenti</span><button type="button" class="btn2" id="bestSell"${D.n?'':' disabled'}>Vendi doppioni${D.n?` (${D.n}) · +${D.v}`:''}</button></div>
 <p class="note">I doppioni dei nemici diventano Frammenti di ricordo (in battaglia: nemico 2, alfa 4, boss 10; illustrazione: 3, 6, 15). Con i Frammenti scambi le carte nel negozio delle buste e compri le Speciali in Bottega › Ricordi.</p>`+h}}
{const ba=bindAlb;bindAlb=function(){ba.apply(this,arguments);const b=$('bestSell');if(b)b.onclick=()=>{const D=bestDup();if(!D.n)return;
 $('modalBox').innerHTML=`<h2>Vendi doppioni</h2><p>Vendi <b>${D.n}</b> copie doppie del Bestiario per <b>${D.v}</b> Frammenti di ricordo? Di ogni carta resta una copia.</p><div class="row2"><button type="button" class="btn2" id="bsNo">Annulla</button><button type="button" class="btn" id="bsOk">Vendi</button></div>`;
 $('modal').classList.add('on');$('bsNo').onclick=closeModal;$('bsOk').onclick=()=>{closeModal();bestSell()}}}}
/* Budai, il Monaco Ridente (guida dell'Età Assiale, cap. 14): carta speciale come Lumen, Collezionista, Gnocco e Splendore,
   e ritaglio per i dialoghi. Si attiva da solo quando ci sono pt_budai.jpg (carta 400×600) e dlg_budai.png. */
if(ARTF.has('pt_budai.jpg')){SPK.budai={n:'Budai, il Monaco Ridente',img:'dlg_budai',cut:1,side:'l'};
 if(!CARD['p:budai']){addCard({id:'p:budai',t:'npc',r:6,n:'Budai, il Monaco Ridente',img:'img/pt_budai.jpg',pack:['c14'],cat:'spec'});CARD['p:budai'].grp='old'}}
