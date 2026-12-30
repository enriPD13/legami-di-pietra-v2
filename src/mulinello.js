/* ================= LA SCALATA DEL MULINELLO (Casinò) =================
   Minigioco del Casinò (icona dadi → tendina «La Scalata del Mulinello»). Progetto: design/mulinello.md.
   - Tu: 2 escursioniste (le prime due della squadra) contro 2 cordate di nemici dei capitoli, guidate dal computer.
   - Sentiero a spirale di 59 caselle dal Campo base (0) alla Vetta (60); 6 grotte, si entra col numero esatto, una per grotta.
   - A ogni pescata (costa 1 pescata) peschi una carta dal mazzo di 56 e la giochi; poi pescano gli avversari.
   - Carte: 1/3/4/7/10, Scambia o 11, Dividi 8, Indietro 5, Grifone (dal Campo base voli accanto a un escursionista), Mulinello.
   - Mulinello: scende dalla tana per 8-40 caselle; chi incontra cade a terra (salta un movimento) o precipita al Campo base;
     le grotte proteggono (ma a volte sbalza fuori); chi ha pescato la carta è al sicuro.
   - Vince chi porta per primo in Vetta entrambi i suoi. Una partita dura al massimo 3 giorni.
   Pescate: 1 ogni 2 ore (fino a 40), +1 da ogni forziere delle missioni, 5 con i diamanti (massimo 2 acquisti al giorno).
   Premi: fiches (le stesse di Non t'arrabbiare, S.nt.fi), diamanti; ogni vittoria un premio a caso tra il Set del Vortisauro
   (Guerriero: Martello del Vortice 90200 + 7 pezzi 90201-90207) e le carte di Mulinello (alla prima vittoria si unisce alla squadra).
   Immagini: ml_*, cas_*, hero_mulinelloCard, spr_rc_mulinello(_v1), sup_mulinello, v1_mulinelloCard, pt_mulinello, item_90200, tg_ml_vetta. */

const ML_MAX=40,ML_TOP=99,ML_MS=2*36e5,ML_DAYS=3,ML_BUY=[5,50],ML_BUYN=2,ML_END=60;
const mlArt=f=>ARTF.has(f);
/* ---- percorso: polilinea sullo sfondo ml_monte.jpg (720×1080), 59 caselle equidistanti ---- */
const ML_PTS=(()=>{const P=[[310,925],[400,860],[470,820],[540,780],[585,748],[520,742],[420,738],[330,728],[250,700],[180,665],[130,630],[190,605],[290,588],[390,575],[470,555],[540,525],[595,485],[540,455],[470,430],[400,405],[320,385],[240,372],[195,352],[270,358],[360,355],[430,330],[490,300],[440,280],[370,262],[320,240],[345,222]];
 const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1],o=[[262,975]];
 for(let k=0;k<59;k++){const d=T*k/58;let i=1;while(L[i]<d&&i<L.length-1)i++;const f=(d-L[i-1])/(L[i]-L[i-1]);o.push([P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f])}
 o.push([392,192]);return o.map(([x,y])=>[x/7.2,y/10.8])})();/* indice 0 = Campo base, 1..59 sentiero, 60 = Vetta; in % */
const ML_DEN=[395/7.2,150/10.8];
/* grotte: casella del sentiero e posizione dell'imboccatura (le prime quattro sono dipinte sullo sfondo) */
const ML_CAVES=[[5,[600/7.2,720/10.8]],[12,[482/7.2,668/10.8]],[25,[245/7.2,548/10.8]],[37,[518/7.2,428/10.8]],[48,[272/7.2,340/10.8]],[55,[430/7.2,238/10.8]]];
const ML_CAVEAT=Object.fromEntries(ML_CAVES.map(([a],k)=>[a,k]));
const ML_PL=[{n:'Tu',c:'#f2c230'},{n:'',c:'#3a7bff',foe:['c62_0','c62_1']},{n:'',c:'#3fbf5c',foe:['c75_0','c75_1']}];
ML_PL.forEach((P,pl)=>{if(pl)P.n=(typeof EN==='object'&&EN[P.foe[0]]&&EN[P.foe[0]].n)||(pl===1?'Cordata blu':'Cordata verde')});
/* ---- mazzo (56 carte) ---- */
const ML_DECK=[['n1',8],['n3',8],['n4',8],['n7',6],['n10',4],['sw',5],['sp',5],['bk',5],['gr',3],['ml',4]];
const ML_CT={n1:'Avanza di 1',n3:'Avanza di 3',n4:'Avanza di 4',n7:'Avanza di 7',n10:'Avanza di 10',sw:'Scambia o avanza di 11',sp:'Dividi 8',bk:'Indietro 5',gr:'Grifone',ml:'Mulinello!'};
const ML_CD={sw:'Scambia una tua escursionista sul sentiero con un avversario, oppure avanza di 11 (anche dal Campo base).',sp:'Dividi 8 caselle tra le tue due escursioniste.',
 bk:'Fai arretrare di 5 caselle un escursionista sul sentiero: tuo o avversario.',gr:'Dal Campo base voli accanto a un escursionista sul sentiero.',ml:'Il Mulinello scende dalla tana e butta giù chi incontra. Tu sei al sicuro.'};
const mlShuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mlNewDeck=()=>mlShuffle(ML_DECK.flatMap(([k,n])=>Array(n).fill(k)));
const mlNum=c=>c&&c[0]==='n'?+c.slice(1):0;
/* ---- caselle premio e speciali ---- */
const ML_PRZ=[['fic',3],['dia',2],['en',1],['hg',1],['card',1],['pes',2]],ML_SPC=[['av',2],['in',2]];
function mlLayout(){const free=[];for(let a=3;a<=57;a++)if(ML_CAVEAT[a]==null)free.push(a);const pick=()=>free.splice(Math.random()*free.length|0,1)[0],prize={},spec={};
 ML_PRZ.forEach(([k,n])=>{for(let j=0;j<n;j++)prize[pick()]=k});ML_SPC.forEach(([k,n])=>{for(let j=0;j<n;j++)spec[pick()]=k});return{prize,spec}}
const ML_FIC={sq:15,win:150,win3:220,top:25,lose:10};
function mlPrizeRw(k){if(k==='fic')return{k:'fic',v:ML_FIC.sq};if(k==='dia')return{k:'dia',v:15};if(k==='en')return{k:'en',v:15};if(k==='hg')return{k:'hg',v:1};if(k==='card')return{k:'card',v:[5,5]};return{k:'pes',v:1}}
const ML_ICO={fic:'🪙',dia:'💎',en:'⚡',hg:'⌛',card:'🃏',pes:'🂠',av:'⏩',in:'⏪',grotta:'🕳',vetta:'🚩',mulinello:'🌪',grifone:'🦅',carte:'🂠'};
const mlI=k=>{const f={pes:'carte'}[k]||k;if(mlArt('ml_ico_'+f+'.webp'))return`<img class="nti" src="img/ml_ico_${f}.webp" alt="">`;if(['fic','dia','en','hg','card','av','in'].includes(k)&&typeof ntI==='function')return ntI(k);return ML_ICO[k]||''};

/* ---- stato ---- */
function mlS(){if(!S.ml)S.ml={l:5,t:Date.now(),dd:dToday(),bn:0,wins:0,g:null,seen:0};const M=S.ml,n=Date.now();
 if(M.dd!==dToday()){M.dd=dToday();M.bn=0}
 const k=Math.floor((n-M.t)/ML_MS);if(k>0){M.l+=Math.max(0,Math.min(k,ML_MAX-M.l));M.t+=k*ML_MS}if(M.l>=ML_MAX)M.t=n;return M}
function mlEarn(v){const M=mlS(),add=Math.max(0,Math.min(v,ML_TOP-M.l));M.l+=add;save();if(typeof ntBadge==='function')ntBadge();return add}
const mlNext=()=>{const M=mlS();if(M.l>=ML_MAX)return'ricarica piena';const m=Math.ceil((ML_MS-(Date.now()-M.t))/6e4);return'+1 tra '+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min')};
const mlBuyCost=()=>ML_BUY[1]*(1+(mlS().bn||0));
function mlTeam(){const t=(S.team||[]).filter(id=>HERO[id]);const L=t.length>=2?t:['brace','nerea','silvana','aurea'];return[L[0],L[1]]}
function mlNew(){const L=mlLayout();return{st:Date.now(),tm:mlTeam(),h:[0,1,2].map(()=>[0,1].map(()=>({p:0,cv:-1,dn:0}))),prize:L.prize,spec:L.spec,deck:mlNewDeck(),card:null,rise:[]}}
const mlLeft=g=>g.st+ML_DAYS*864e5-Date.now();
const mlLeftTxt=g=>{const h=Math.max(0,Math.ceil(mlLeft(g)/36e5));return h>=24?Math.floor(h/24)+' g '+h%24+' h':h+' h'};
const mlTopN=(g,pl)=>g.h[pl].filter(x=>x.p>=ML_END).length;

/* ---- regole (pure: usate anche dalla simulazione) ---- */
function mlDrawCard(g){if(!g.deck.length)g.deck=mlNewDeck();return g.deck.pop()}
const mlOnTrail=x=>x.p>0&&x.p<ML_END;
const mlCaveBusy=(g,k)=>g.h.some(P=>P.some(x=>x.cv===k));
/* sposta l'escursionista di v caselle (in avanti o indietro); restituisce la casella d'arrivo */
function mlMove(g,pl,i,v){const x=g.h[pl][i];let to=Math.max(0,Math.min(ML_END,x.p+v));x.cv=-1;
 if(v>0&&to<ML_END){const k=ML_CAVEAT[to];if(k!=null&&!mlCaveBusy(g,k))x.cv=k}/* grotta: solo col numero esatto e se è libera */
 x.p=to;if(to===0)x.dn=0;return to}
const mlCanMove=(g,pl,i)=>{const x=g.h[pl][i];return x.p<ML_END&&!x.dn&&!(pl===0?g.rise:g.riseB||[]).includes(i)};
/* il Mulinello scende per 8-40 caselle; chi ha pescato la carta è al sicuro */
function mlTornado(g,drawer){const len=8+(Math.random()*33|0),stop=Math.max(1,ML_END-len),hits=[];
 g.h.forEach((P,pl)=>{if(pl===drawer)return;P.forEach((x,i)=>{if(!mlOnTrail(x)||x.p<stop)return;
  if(x.cv>=0){if(Math.random()<.3){x.cv=-1;x.dn=1;hits.push({pl,i,k:'out'})}return}
  const r=Math.random();if(r<.25){x.p=0;x.dn=0;hits.push({pl,i,k:'off'})}else if(r<.85){x.dn=1;hits.push({pl,i,k:'down'})}})});
 return{stop,hits}}
/* valore di una casella per chi la occupa (premio per l'IA e per l'aiuto automatico) */
const mlWorth=(g,pl,x)=>x.p+(x.p>=ML_END?25:0)+(x.cv>=0?4:0);
/* mossa del computer per la carta c (anche per la simulazione del giocatore) */
const ML_BOTDUMB=.5;/* gli avversari a volte scelgono a caso: così chi gioca bene vince più spesso */
function mlBot(g,pl,c,smart){const P=g.h[pl],mv=[0,1].filter(i=>mlCanMove(g,pl,i)),out=[],dumb=!smart&&pl>0&&Math.random()<ML_BOTDUMB;
 const tryMove=(i,v)=>{const x=P[i],save={...x};mlMove(g,pl,i,v);const s=mlWorth(g,pl,x)-mlWorth(g,pl,save);Object.assign(x,save);return s};
 const best=v=>{if(dumb&&mv.length)return mv[Math.random()*mv.length|0];let b=null,bs=-1e9;mv.forEach(i=>{let s=tryMove(i,v);if(P[i].p===0)s+=2;if(s>bs){bs=s;b=i}});return b};
 const n=mlNum(c);
 if(n){const i=best(n);if(i!=null){mlMove(g,pl,i,n);out.push({pl,i,v:n})}}
 else if(c==='sw'){let sw=null,gain=dumb?99:11;P.forEach((x,i)=>{if(!mlOnTrail(x)||!mlCanMove(g,pl,i))return;g.h.forEach((Q,q)=>{if(q===pl)return;Q.forEach((y,j)=>{if(mlOnTrail(y)&&y.p-x.p>gain){gain=y.p-x.p;sw=[i,q,j]}})})});
  if(sw){const[i,q,j]=sw,a=P[i],b=g.h[q][j];[a.p,b.p]=[b.p,a.p];[a.cv,b.cv]=[b.cv,a.cv];out.push({pl,i,sw:[q,j]})}
  else{const i=best(11);if(i!=null){mlMove(g,pl,i,11);out.push({pl,i,v:11})}}}
 else if(c==='sp'){if(mv.length<2||dumb){const i=best(8);if(i!=null){mlMove(g,pl,i,8);out.push({pl,i,v:8})}}
  else{let bk=8,bs=-1e9;for(let k=0;k<=8;k++){const s0=JSON.stringify(P);mlMove(g,pl,0,k);mlMove(g,pl,1,8-k);const s=mlWorth(g,pl,P[0])+mlWorth(g,pl,P[1]);g.h[pl]=JSON.parse(s0);if(s>bs){bs=s;bk=k}}
   const P2=g.h[pl];if(bk)mlMove(g,pl,0,bk),out.push({pl,i:0,v:bk});if(8-bk)mlMove(g,pl,1,8-bk),out.push({pl,i:1,v:8-bk})}}
 else if(c==='bk'){let t=null,tp=4;g.h.forEach((Q,q)=>{if(q===pl)return;Q.forEach((y,j)=>{if(mlOnTrail(y)&&y.p+(q===0?3:0)>tp){tp=y.p+(q===0?3:0);t=[q,j]}})});
  if(dumb){const L=[];g.h.forEach((Q,q)=>{if(q!==pl)Q.forEach((y,j)=>{if(mlOnTrail(y))L.push([q,j])})});t=L.length?L[Math.random()*L.length|0]:null}
  if(t){mlMove(g,t[0],t[1],-5);out.push({pl:t[0],i:t[1],v:-5,by:pl})}}
 else if(c==='gr'){const i=[0,1].find(i=>P[i].p===0&&mlCanMove(g,pl,i));if(i!=null){let tp=0;g.h.forEach(Q=>Q.forEach(y=>{if(mlOnTrail(y)&&y.p>tp)tp=y.p}));if(tp){P[i].p=tp;P[i].cv=-1;out.push({pl,i,fly:tp})}}}
 else if(c==='ml')out.push({tor:mlTornado(g,pl),pl});
 return out}
/* turno di un giocatore: chi era a terra si rialza (e salta questo movimento) */
function mlRise(g,pl){const r=[];g.h[pl].forEach((x,i)=>{if(x.dn){x.dn=0;r.push(i)}});if(pl===0)g.rise=r;else g.riseB=r;return r}
/* ---- simulazione per il bilanciamento ---- */
function mlSim(maxDraws=80){const g=mlNew();for(let t=1;t<=maxDraws;t++){for(let pl=0;pl<3;pl++){mlRise(g,pl);mlBot(g,pl,mlDrawCard(g),pl===0);if(mlTopN(g,pl)===2)return{w:pl,t}}}return{w:-1,t:maxDraws,top:mlTopN(g,0)}}

/* ---- Mulinello, la recluta ---- */
SPK.mulinello=mlArt('pt_mulinello.jpg')?{n:'Mulinello',img:'pt_mulinello',side:'r'}:{n:'Mulinello',ph:'M',col:'#c0402a',side:'r'};
const ML_HERO={id:'mulinello',name:'Mulinello',el:'earth',cls:1,key:KEYS[1],r:4,chibi:'mulinelloChibi',card:'mulinelloCard',ch:'NT',need:0,ev:'dadi',evt:'Vinci alla Scalata del Mulinello',join:'-',
 sk:{id:'exec',n:'Colpo di coda',d:RC_SK.exec[0],cd:RC_SK.exec[1]},ps:{id:'stun',d:'Passiva «Capogiro»: '+RC_PS.stun.replace('Passiva: ','')},
 bio:'Un piccolo dinosauro paffuto che dalla vita in giù è un vortice di polvere e sassi. Vive nella tana in cima al monte e si diverte un mondo a buttare giù chi sale. Non è cattivo: è solo molto, molto rotondo. Si è unito alla squadra il giorno in cui qualcuno è arrivato in vetta prima di lui.',
 q:['Vrrrooom!','Giro, giro, giro… dov\'ero?','Chi sale, scende. Di solito per colpa mia.']};
HEROES.push(ML_HERO);HERO.mulinello=ML_HERO;
ML_HERO.rc=1;RC_ART.mulinello={chibi:+mlArt('spr_rc_mulinello.webp'),card:+mlArt('hero_mulinelloCard.jpg'),sup:+mlArt('sup_mulinello.jpg'),v1:+(mlArt('v1_mulinelloCard.jpg')&&mlArt('spr_rc_mulinello_v1.webp'))};
A.mulinelloChibi=mlArt('spr_rc_mulinello.webp')?'img/spr_rc_mulinello.webp':rcPh('Mulinello',1,240,300);A.mulinelloCard=mlArt('hero_mulinelloCard.jpg')?'img/hero_mulinelloCard.jpg':rcPh('Mulinello',1,480,720,1);
if(typeof HIMG==='object'){HIMG.mulinello=new Image();HIMG.mulinello.dataset.src=A.mulinelloChibi}
if(!S.heroes.mulinello)S.heroes.mulinello={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
addCard({id:'h:mulinello',t:'hero',r:7,n:'Mulinello',hero:'mulinello',img:A.mulinelloCard,pack:[],cat:'hero'});
if(RC_ART.mulinello.v1)addCard({id:'v:mulinello',t:'hero',r:9,n:'Mulinello · Variante 1',hero:'mulinello',img:v1Card(ML_HERO),pack:[],cat:'v1',fx:'v1'});
/* nel Bestiario: il Mulinello arrabbiato del monte */
addCard({id:'m:mulinello',t:'boss',r:3,n:'Mulinello il Vortisauro',img:mlArt('ml_bestiario.jpg')?'img/ml_bestiario.jpg':A.mulinelloCard,pack:[],ch:'NT',cat:'best'});
/* Mossa Suprema «Mulinello furioso»: si carica subendo 4 attacchi; colpisce tutti (ATK ×5) e i nemici aspettano 1 turno in più */
SUP.mulinello={n:'Mulinello furioso',k:'hit',need:4,c:['#d8402a','#e8d6a8'],p:'fire',d:'Riempi subendo 4 attacchi. Un tornado colpisce tutti (ATK ×5) e i nemici aspettano 1 turno in più.'};
{const sd=supDo;supDo=async function(u){if(u.id!=='mulinello')return sd(u);if(typeof qEv==='function')qEv('sup');
 const a=u.atk*supAtkM()*5;u.lunge=1;shake=18;flash=1;
 alive().forEach(q=>{fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a,u.el),u.el,1);q.turns+=1;float(q.x,q.y-q.h-20,'+1','#e8d6a8',1)});
 TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,SUP.mulinello.c[0],10,4));await sleep(450)}}

/* ---- Set del Vortisauro (Guerriero, Leggendario): Martello del Vortice + 7 pezzi, premi e negozio del Casinò ---- */
const ML_ITEM=(()=>{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),id=90200,it={id,g:5,cls:1,ev:'dadi',rare:0,k:'mace',atk:Math.round(P.a*EVSM),hp:0,
 price:Math.round(pwGold(c)*24/100)*100,n:'Martello del Vortice'};ITEM[id]=it;
 ABIL[id]={n:'Occhio del ciclone',t:'a',fx:'slow',cd:5,d:'tutti i nemici aspettano 1 turno in più prima di attaccare'};
 addCard({id:'i:'+id,t:'item',r:6,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'});return it})();
const ML_SETK='ml-1',ML_SET_ITEMS=[ML_ITEM];
{const c=ML_ITEM.c0||(typeof XM_C0==='number'?XM_C0:8),P=pwSet(c),m=EVSM,n='del Vortisauro';
 SETS[ML_SETK]={key:ML_SETK,c,cls:1,t:3,n,wn:ML_ITEM.n,wk:'mace',ev:1,sab:{n:'Occhio del ciclone',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};
 ML_ITEM.set=ML_SETK;
 GSET_SLOTS.slice(4).forEach((sl,i)=>{const id=90201+i,it={id,g:5,cls:1,ev:'dadi',rare:0,set:ML_SETK,k:sl,atk:sl==='gloves'?Math.round(P.a*m*.15):0,hp:Math.round(P.h*m*GHPF[sl]/10)*10,
  price:Math.round(pwGold(c)*12/100)*100,n:SET_PIECES[1][i]+' '+n};ITEM[id]=it;ML_SET_ITEMS.push(it);
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})}

/* ---- premi ---- */
const ML_COST={w:1200,p:500,copy:300,v1:900};
function mlJoin(){const st=S.heroes.mulinello,ca=ensureC().cards;if(owned(ML_HERO)){ca['h:mulinello']=(ca['h:mulinello']||0)+1;return'Mulinello: +1 copia'}
 st.own=1;joinLv(ML_HERO);ca['h:mulinello']=(ca['h:mulinello']||0)+1;return'🃏 Mulinello il Vortisauro si unisce alla squadra!'}
function mlPrizePool(){const L=[],sr=()=>1+(Math.random()*3|0),ca=ensureC().cards;
 ML_SET_ITEMS.forEach(it=>L.push({it:1,go:()=>{const s=sr(),gr=grant(CARD['i:'+it.id]),x=S.inv[S.inv.length-1];if(x&&x.id===it.id)x.s=s;return{t:it.n+' '+RK[s].k,card:CARD['i:'+it.id],isNew:gr.isNew}}}));
 L.push({go:()=>{const s=sr(),a=rkCounts(ML_HERO,'h');rkSet(ML_HERO,'h',s,a[s]+1);return{t:'Mulinello '+RK[s].k,card:CARD['h:mulinello'],isNew:false}}});
 if(CARD['a:mulinello']&&!(ca['a:mulinello']>0))L.push({go:()=>{const g=cosGrant('a:mulinello');return{t:'Mulinello · Veneziana',card:CARD['a:mulinello'],isNew:g.isNew}}});
 if(CARD['v:mulinello']&&!(ca['v:mulinello']>0))L.push({go:()=>{const g=cosGrant('v:mulinello');return{t:'Mulinello · Variante 1',card:CARD['v:mulinello'],isNew:g.isNew}}});
 return L}
function mlFinal(win){const M=mlS(),g=M.g,cards=[],lines=[],rws=[];
 /* dic 2026: solo la prima vittoria dà un pezzo del set (e Mulinello si unisce); poi carte di Mulinello e più fiches */
 if(win){M.wins++;const P=mlPrizePool(),it=P.filter(o=>o.it),ca=P.filter(o=>!o.it),add=r=>{lines.push(r.t);cards.push({card:r.card,isNew:r.isNew})};
  if(M.wins===1){if(!owned(ML_HERO))add({t:mlJoin().replace(/^🃏 /,''),card:CARD['h:mulinello'],isNew:true});add(it[Math.random()*it.length|0].go())}
  else if(ca.length)add(ca[Math.random()*ca.length|0].go());
  const k=M.wins<=2?1:1.8;rws.push({k:'fic',v:M.wins<=1?ML_FIC.win:ML_FIC.win3+150},{k:'dia',v:Math.round(200*k)})}
 else{const t=mlTopN(g,0);if(t)rws.push({k:'fic',v:ML_FIC.top*t},{k:'dia',v:20*t});else rws.push({k:'fic',v:ML_FIC.lose})}
 M.g=null;save();return{lines,cards,rws}}
async function mlRw(rw){if(rw.k==='pes'){mlEarn(rw.v);return null}if(rw.k==='fic'){ntFicAdd(rw.v);return null}return giveRw(rw)}
const mlRwShow=rw=>rw.k==='pes'?{...rw,t:rw.v>1?rw.v+' pescate':'1 pescata',ic:'dado'}:qRw(rw);

/* ---- Mulinello commenta ---- */
const ML_SAY={tor:['Vrrrooom! Scusate, dovevo passare.','Giro giro tondo, casca il mondo!','Chi sale, scende. Regola del monte.','Ops. Ho starnutito un tornado.'],
 hitme:['Ti ho presa? Non l\'ho fatto apposta. Forse.','Giù, giù, fino al Campo base! Ciao ciao!','Il monte è mio. Le discese anche.'],
 top:['Ehi! Quella è la mia vetta!','Lassù fa freddo. Copriti, eh.','Arrivata? Bah. Fortuna da principiante.'],
 prize:['Hai trovato il mio sassolino preferito. Ridammelo.','Quel premio era sotto il mio cuscino!','Prendi, prendi. Tanto poi ti soffio via.']};
function mlSay(k){const w=document.querySelector('.mlw');if(!w)return;let b=w.querySelector('.ntsay');if(!b){b=document.createElement('div');b.className='ntsay mlsay';w.appendChild(b)}
 const L=ML_SAY[k],t=L[Math.random()*L.length|0],im=mlArt('pt_mulinello.jpg')?'img/pt_mulinello.jpg':A.mulinelloChibi;
 b.innerHTML=`<i style="background-image:url(${im})"></i><p><b>Mulinello</b>${esc(t)}</p>`;const bd=w.querySelector('.mlb');if(bd)b.style.top=(bd.offsetTop+8)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');clearTimeout(mlSay.h);mlSay.h=setTimeout(()=>b.classList.remove('on'),2600)}

/* ---- schermata ---- */
let mlBusy=false,mlMsg='',mlMode=null,mlLog=[];/* mlLog: cosa è successo nell'ultimo giro (tu + avversari) *//* mlMode: {k:'num',v} | {k:'sw'} | {k:'sw11'} | {k:'swA'} | {k:'swB',i} | {k:'sp'} | {k:'bk'} | {k:'gr'} */
const mlPos=p=>{const[x,y]=ML_PTS[p];return`left:${x}%;top:${y}%`};
const mlTokImg=(g,pl,i)=>pl===0?heroChibi(HERO[g.tm[i]]):(mlArt('spr_'+ML_PL[pl].foe[i]+'.webp')?'img/spr_'+ML_PL[pl].foe[i]+'.webp':null);
function mlTokPos(g,pl,i){const x=g.h[pl][i];if(x.cv>=0){const[cx,cy]=ML_CAVES[x.cv][1];return`left:${cx}%;top:${cy}%`}
 const same=[];g.h.forEach((P,q)=>P.forEach((y,j)=>{if(y.p===x.p&&y.cv<0)same.push(q*2+j)}));const k=same.indexOf(pl*2+i),n=same.length,[px,py]=ML_PTS[x.p];
 const sp=x.p===0||x.p===ML_END?7:3.2,dx=n>1?(k-(n-1)/2)*sp:0;return`left:${px+dx}%;top:${py}%`}
function mlBoardHTML(g){let h='';
 for(let a=1;a<ML_END;a++){const pz=g.prize[a],sp=g.spec[a];h+=`<i class="mls${a%10===0?' ten':''}" style="${mlPos(a)}">${a%10===0&&!pz&&!sp?`<em>${a}</em>`:''}</i>`;if(pz||sp)h+=`<i class="mlpz" style="${mlPos(a)}">${mlI(pz||sp)}</i>`}
 ML_CAVES.forEach(([a,[x,y]],k)=>{h+=`<i class="mlcv" style="left:${x}%;top:${y}%">${mlI('grotta')}</i>`});
 h+=`<i class="mlbase" style="${mlPos(0)}"><span>Campo base</span></i><i class="mltop" style="${mlPos(ML_END)}">${mlI('vetta')}</i>`;
 h+=`<i class="mlden" style="left:${ML_DEN[0]}%;top:${ML_DEN[1]}%">${mlArt('ml_trottola.webp')?'<img src="img/ml_trottola.webp" alt="">':mlI('mulinello')}</i>`;
 g.h.forEach((P,pl)=>P.forEach((x,i)=>{const im=mlTokImg(g,pl,i);
  h+=`<button type="button" class="mlp${pl===0?' me':''}${x.dn?' dn':''}${x.cv>=0?' cv':''}" data-pl="${pl}" data-i="${i}" style="${mlTokPos(g,pl,i)};--pc:${ML_PL[pl].c}" aria-label="${esc(pl===0?HERO[g.tm[i]].name:ML_PL[pl].n)}">${im?`<span style="background-image:url(${im})"></span>`:'<span class="nb">♟</span>'}</button>`}));return h}
const mlCardHTML=(c,small)=>{if(!c)return'';const n=mlNum(c),ic={sw:'⇄',sp:'÷',bk:'−5',gr:mlI('grifone'),ml:mlI('mulinello')}[c];
 return`<div class="mlcard ${c==='ml'?'tor':c==='bk'?'bk':''}${small?' sm':''}"><b>${n?'+'+n:c==='sw'?'11':c==='sp'?'8':''}</b><i>${n?'':ic}</i><small>${esc(ML_CT[c])}</small></div>`};
function mlHTML(){const M=mlS(),g=M.g,bn=M.bn||0,buyOk=bn<ML_BUYN,c=g.card;
 const chip=(P,pl)=>{const t=mlTopN(g,pl),im=mlTokImg(g,pl,0);return`<div class="ntch${pl===0?' me':''}" style="--pc:${P.c}"><i class="ntav"${im?` style="background-image:url(${im})"`:''}></i><span><b>${esc(pl===0?'Tu':P.n)}</b><em>${[0,1].map(k=>`<u class="${k<t?'on':''}"></u>`).join('')}</em></span></div>`};
 let bar;
 if(c){const md=mlMode||{},btn=(id,t,s,cl='gold')=>`<button type="button" class="ntbig ${cl}" id="${id}"><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`;
  let opt='';
  if(c==='sw'&&(!md.k||md.k==='sw'))opt=`<div class="ntopt2">${btn('mlA11','Avanza di 11','tocca poi un\'escursionista')}${btn('mlSw','Scambia','con un avversario','info')}</div>`;
  else if(c==='sp'&&md.k==='sp'){const P=g.h[0],nm=i=>esc(HERO[g.tm[i]].name);opt=`<div class="mlsplit">${[...Array(9).keys()].map(k=>`<button type="button" class="ntg" data-sp="${k}"><small>${nm(0)} ${k} · ${nm(1)} ${8-k}</small><b>${k}·${8-k}</b></button>`).join('')}</div>`}
  bar=`<div class="mltray">${mlCardHTML(c)}<div class="mlside">${opt&&!mlMsg?'':`<p class="ntmsg">${esc(mlMsg||ML_CD[c]||'Tocca l\'escursionista da muovere')}</p>`}${opt}<button type="button" class="ntg ghost" id="mlSkip"><small>Scarta</small><b>Passa</b></button></div></div>`}
 else bar=`<button type="button" class="ntbig gold ntroll" id="mlDraw"${M.l<1?' disabled':''}><i>${mlI('pes')}</i><span><b>Pesca una carta</b><small>${M.l<1?'nessuna pescata: '+esc(mlNext()):'usa 1 pescata'}</small></span></button>${mlBusy||!mlLog.length?`<p class="ntmsg">${esc(mlMsg||'')}</p>`:`<ul class="mllog">${mlLog.map(([pl,t])=>`<li style="--pc:${ML_PL[pl].c}">${esc(t)}</li>`).join('')}</ul>`}`;
 return`<div class="ntw mlw"><div class="nth">
  <div class="ntlanci" title="${esc(mlNext())}"><i>${mlI('pes')}</i><b>${M.l}</b><small>${esc(mlNext())}</small></div>
  ${mlArt('ml_titolo.webp')?'<h2 class="ntttl logo"><img src="img/ml_titolo.webp" alt="La Scalata del Mulinello"></h2>':'<h2 class="ntttl"><span>La Scalata del Mulinello</span></h2>'}
  <button type="button" class="ntclose" id="mlX" aria-label="Chiudi">✕</button></div>
 <div class="ntchips ml3">${ML_PL.map(chip).join('')}</div>
 <div class="mlvw"><div class="mlvp" id="mlVp"><div class="mlb${mlArt('ml_monte.jpg')?' art':''}${M.z!==0?' z':''}" id="mlB">${mlBoardHTML(g)}</div></div>
  <button type="button" class="mlzoom" id="mlZoom" aria-label="${M.z!==0?'Vedi tutto il monte':'Ingrandisci'}">${M.z!==0?'⤡':'🔍'}</button></div>
 <div class="ntbar mlbar" id="mlBar">${bar}</div>
 <div class="ntfoot">
  <button type="button" class="ntbig gem" id="mlBuy"${buyOk?'':' disabled'}><i>${ntI('dia')}</i><span><b>${buyOk?`+${ML_BUY[0]} pescate`:'Esaurite'}</b><small>${buyOk?`${mlBuyCost()} 💎`:'domani'}</small></span></button>
  <div class="nttime"><i>${ntI('time')}</i><b>${mlLeftTxt(g)}</b><small>alla fine</small></div>
  <button type="button" class="ntbig info" id="mlRules"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div></div>`}
/* tabellone ingrandito (predefinito) dentro una finestra scorrevole: si segue chi si muove */
let mlScroll=null;
function mlFocus(x,y,smooth){const vp=$('mlVp'),b=$('mlB');if(!vp||!b||!b.classList.contains('z'))return;const px=x/100*b.offsetWidth,py=y/100*b.offsetHeight;
 vp.scrollTo({left:px-vp.clientWidth/2,top:py-vp.clientHeight/2,behavior:smooth&&!window.__NTFAST?'smooth':'auto'})}
function mlSeen(x,y){const vp=$('mlVp'),b=$('mlB');if(!vp||!b)return true;const px=x/100*b.offsetWidth,py=y/100*b.offsetHeight,m=40;
 return px>vp.scrollLeft+m&&px<vp.scrollLeft+vp.clientWidth-m&&py>vp.scrollTop+m&&py<vp.scrollTop+vp.clientHeight-m}
const mlKeep=(x,y,smooth)=>{if(!mlSeen(x,y))mlFocus(x,y,smooth)};
function mlLead(){const g=mlS().g,x=g.h[0].reduce((a,b)=>b.p<ML_END&&(a.p>=ML_END||b.p>a.p)?b:a);return x.cv>=0?ML_CAVES[x.cv][1]:ML_PTS[x.p]}
function mlDraw(){const ov=$('pkov'),say=ov.querySelector('.ntsay'),vp0=$('mlVp');if(vp0)mlScroll=[vp0.scrollLeft,vp0.scrollTop];domMorph(ov,mlHTML());/* ritocchi, non ridisegno: vedi carica.js */
if(say){const w=ov.querySelector('.mlw');if(w)w.appendChild(say)}ov.classList.add('on');
 {const vp=$('mlVp');if(vp){if(mlScroll)vp.scrollTo(mlScroll[0],mlScroll[1]);else{const[x,y]=mlLead();mlFocus(x,y)}}}
 mlBind();mlGlow();
 {const T=mlTargets();if(T.length&&!T.some(([q,j])=>{const b=document.querySelector(`.mlp[data-pl="${q}"][data-i="${j}"]`);return b&&mlSeen(parseFloat(b.style.left),parseFloat(b.style.top))})){const b=document.querySelector(`.mlp[data-pl="${T[0][0]}"][data-i="${T[0][1]}"]`);if(b)mlFocus(parseFloat(b.style.left),parseFloat(b.style.top),1)}}}
/* escursionisti toccabili nella modalità corrente */
function mlTargets(){const g=mlS().g,md=mlMode,c=g&&g.card;if(!c||!md)return[];const T=[];
 if(md.k==='num'||md.k==='sw11')[0,1].forEach(i=>{if(mlCanMove(g,0,i))T.push([0,i])});
 else if(md.k==='swA')[0,1].forEach(i=>{if(mlOnTrail(g.h[0][i])&&mlCanMove(g,0,i))T.push([0,i])});
 else if(md.k==='swB')g.h.forEach((P,q)=>{if(q)P.forEach((y,j)=>{if(mlOnTrail(y))T.push([q,j])})});
 else if(md.k==='bk')g.h.forEach((P,q)=>P.forEach((y,j)=>{if(mlOnTrail(y))T.push([q,j])}));
 else if(md.k==='gr')g.h.forEach((P,q)=>P.forEach((y,j)=>{if(mlOnTrail(y))T.push([q,j])}));return T}
function mlGlow(){const T=mlTargets();document.querySelectorAll('.mlp').forEach(b=>b.classList.toggle('can',T.some(([q,j])=>q===+b.dataset.pl&&j===+b.dataset.i)))}
function mlBind(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 $('mlX').onclick=()=>{if(mlBusy)return;casOpen()};
 if($('mlDraw'))$('mlDraw').onclick=mlPick;if($('mlSkip'))$('mlSkip').onclick=()=>{if(!mlBusy){mlMsg='Carta scartata.';mlAfter([])}};
 if($('mlA11'))$('mlA11').onclick=()=>{mlMode={k:'sw11'};mlMsg='Tocca l\'escursionista che avanza di 11';mlDraw()};
 if($('mlSw'))$('mlSw').onclick=()=>{const g=mlS().g;if(![0,1].some(i=>mlOnTrail(g.h[0][i])&&mlCanMove(g,0,i))){toast('Nessuna tua escursionista sul sentiero da scambiare');return}mlMode={k:'swA'};mlMsg='Tocca la tua escursionista da scambiare';mlDraw()};
 ov.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>mlSplit(+b.dataset.sp));
 ov.querySelectorAll('.mlp').forEach(b=>b.onclick=()=>mlTap(+b.dataset.pl,+b.dataset.i));
 $('mlBuy').onclick=mlBuy;$('mlRules').onclick=mlRules;
 $('mlZoom').onclick=()=>{const M=mlS();M.z=M.z===0?1:0;save();mlScroll=null;mlDraw()}}
const mlWait=ms=>new Promise(r=>setTimeout(r,window.__NTFAST?0:ms));
/* anima un escursionista casella per casella (from/to: caselle del sentiero) */
async function mlAnim(pl,i,from,to){const g=mlS().g,b=document.querySelector(`.mlp[data-pl="${pl}"][data-i="${i}"]`);if(!b)return;b.classList.add('mv');
 const steps=Math.abs(to-from)>14||from===to?[to]:[...Array(Math.abs(to-from))].map((_,k)=>from+(to>from?k+1:-k-1));
 for(const p of steps){b.setAttribute('style',`${mlPos(p)};--pc:${ML_PL[pl].c}`);mlKeep(...ML_PTS[p]);await mlWait(steps.length>8?60:110)}
 b.setAttribute('style',`${mlTokPos(g,pl,i)};--pc:${ML_PL[pl].c}`);b.classList.remove('mv')}
async function mlPick(){const M=mlS(),g=M.g;if(mlBusy||g.card)return;if(M.l<1){toast('Non hai pescate: aspetta la ricarica o fai le missioni');return}
 M.l--;mlBusy=true;mlLog=[];const r=mlRise(g,0),c=mlDrawCard(g);g.card=c;mlMode=null;
 mlMsg=r.length?r.map(i=>HERO[g.tm[i]].name).join(' e ')+(r.length>1?' si rialzano':' si rialza')+' (salta questo movimento). ':'';
 if(typeof qEv==='function')qEv('ml_draw');save();
 if(c==='ml'){mlDraw();await mlWait(500);await mlTor(0);mlBusy=false;return mlAfter([])}
 const n=mlNum(c);
 if(n||c==='sp'){if(![0,1].some(i=>mlCanMove(g,0,i))){mlMsg+='Nessuna escursionista può muoversi.';mlDraw();await mlWait(900);mlBusy=false;return mlAfter([])}
  if(c==='sp'){const mv=[0,1].filter(i=>mlCanMove(g,0,i));if(mv.length===1){mlBusy=false;return mlDo(mv[0],8)}mlMode={k:'sp'};mlMsg+='Scegli come dividere le 8 caselle'}
  else{mlMode={k:'num',v:n};mlMsg+='Tocca l\'escursionista che avanza di '+n}}
 else if(c==='sw'){mlMode={k:'sw'};mlMsg+=''}
 else if(c==='bk'){if(!mlTargetsFor('bk').length){mlMsg+='Nessuno sul sentiero da far arretrare.';mlDraw();await mlWait(900);mlBusy=false;return mlAfter([])}mlMode={k:'bk'};mlMsg+='Tocca chi deve arretrare di 5 (anche un\'avversaria… o una tua)'}
 else if(c==='gr'){const i=[0,1].find(i=>g.h[0][i].p===0&&mlCanMove(g,0,i));if(i==null||!mlTargetsFor('gr').length){mlMsg+='Il Grifone non ha nessuno da portare: nessuna escursionista al Campo base.';mlDraw();await mlWait(1100);mlBusy=false;return mlAfter([])}
  mlMode={k:'gr',i};mlMsg+='Tocca l\'escursionista accanto a cui volare'}
 mlBusy=false;mlDraw()}
const mlTargetsFor=k=>{const m=mlMode;mlMode={k};const T=mlTargets();mlMode=m;return T};
async function mlTap(pl,i){const g=mlS().g,md=mlMode;if(mlBusy||!g||!g.card||!md)return;if(!mlTargets().some(([q,j])=>q===pl&&j===i)){toast('Non puoi scegliere questo escursionista');return}
 if(md.k==='num')return mlDo(i,md.v);
 if(md.k==='sw11')return mlDo(i,11);
 if(md.k==='swA'){mlMode={k:'swB',i};mlMsg='Ora tocca l\'avversario con cui scambiarti';mlDraw();return}
 if(md.k==='swB'){mlBusy=true;const a=g.h[0][md.i],b=g.h[pl][i];[a.p,b.p]=[b.p,a.p];[a.cv,b.cv]=[b.cv,a.cv];mlMsg='Scambio di posto con '+ML_PL[pl].n+'!';save();mlDraw();await mlWait(500);mlBusy=false;return mlAfter([md.i])}
 if(md.k==='bk'){mlBusy=true;const from=g.h[pl][i].p;mlMove(g,pl,i,-5);await mlAnim(pl,i,from,g.h[pl][i].p);mlMsg=(pl===0?HERO[g.tm[i]].name:ML_PL[pl].n)+' arretra di 5.';save();mlBusy=false;return mlAfter(pl===0?[i]:[])}
 if(md.k==='gr'){mlBusy=true;const x=g.h[0][md.i];x.p=g.h[pl][i].p;x.cv=-1;mlMsg='Il Grifone porta '+HERO[g.tm[md.i]].name+' alla casella '+x.p+'!';save();mlDraw();await mlWait(500);mlBusy=false;return mlAfter([md.i])}}
async function mlDo(i,v){const g=mlS().g;mlBusy=true;const x=g.h[0][i],from=x.p;mlMove(g,0,i,v);await mlAnim(0,i,from,x.p);
 if(typeof qEv==='function'){qEv('ml_climb',x.p-from);if(x.cv>=0)qEv('ml_cave')}
 mlMsg=HERO[g.tm[i]].name+(x.p>=ML_END?' è in vetta!':x.cv>=0?' entra in una grotta.':' avanza di '+(x.p-from)+'.');save();mlBusy=false;return mlAfter([i])}
async function mlSplit(k){const g=mlS().g;if(mlBusy)return;mlBusy=true;const moved=[];for(const[i,v]of[[0,k],[1,8-k]]){if(!v||!mlCanMove(g,0,i))continue;const x=g.h[0][i],from=x.p;mlMove(g,0,i,v);await mlAnim(0,i,from,x.p);if(typeof qEv==='function'){qEv('ml_climb',x.p-from);if(x.cv>=0)qEv('ml_cave')}moved.push(i)}
 mlMsg='Divise 8 caselle.';save();mlBusy=false;return mlAfter(moved)}
/* il Mulinello scende dalla tana: animazione lungo il sentiero, poi gli effetti */
async function mlTor(drawer){const g=mlS().g,R=mlTornado(g,drawer);if(typeof qEv==='function'&&drawer===0)qEv('ml_tor');
 const b=$('mlB');if(b){const t=document.createElement('i');t.className='mltor';t.innerHTML=mlArt('ml_trottola.webp')?'<img src="img/ml_trottola.webp" alt="">':mlI('mulinello');b.appendChild(t);
  const den=b.querySelector('.mlden');if(den)den.classList.add('gone');
  mlFocus(...ML_PTS[ML_END-1]);for(let p=ML_END-1;p>=R.stop;p--){t.setAttribute('style',mlPos(p));mlKeep(...ML_PTS[p]);await mlWait(45)}t.classList.add('off');await mlWait(350)}
 const me=R.hits.filter(h=>h.pl===0),nm=h=>h.pl===0?HERO[g.tm[h.i]].name:ML_PL[h.pl].n;
 mlMsg=(drawer?ML_PL[drawer].n+' libera il Mulinello! ':'Il Mulinello scende dal monte! ')+(R.hits.length?R.hits.map(h=>nm(h)+(h.k==='off'?' precipita al Campo base':h.k==='out'?' viene sbalzata fuori dalla grotta':' cade a terra')).join(', ')+'.':'Non colpisce nessuno.');
 save();mlDraw();mlSay(me.length?'hitme':'tor');await mlWait(me.length?1400:900)}
/* dopo la mossa del giocatore: caselle premio e speciali, controllo vittoria, turno degli avversari */
async function mlAfter(moved){const M=mlS(),g=M.g;g.card=null;mlMode=null;save();
 for(const i of moved)await mlLand(i);mlLog=[[0,mlMsg||'Carta giocata.']];
 if(mlTopN(g,0)===2){mlDraw();await mlWait(400);return mlEnd(true)}
 mlBusy=true;mlDraw();
 for(let pl=1;pl<3;pl++){await mlWait(450);mlRise(g,pl);const c=mlDrawCard(g);mlMsg=ML_PL[pl].n+' pesca: '+ML_CT[c];mlDraw();await mlWait(550);
  const before=g.h.map(P=>P.map(x=>x.p));
  if(c==='ml'){mlBusy=false;await mlTor(pl);mlBusy=true;mlLog.push([pl,mlMsg])}
  else{const out=mlBot(g,pl,c);for(const o of out){if(o.v!=null)await mlAnim(o.pl,o.i,before[o.pl][o.i],g.h[o.pl][o.i].p)}
   const nm=(q,j)=>q===0?HERO[g.tm[j]].name:ML_PL[q].n,o=out[0];let t;
   if(!o)t='non può usare la carta';else if(o.by!=null)t='fa arretrare '+nm(o.pl,o.i)+' di 5';else if(o.sw)t='si scambia di posto con '+nm(o.sw[0],o.sw[1]);else if(o.fly)t='vola sul Grifone fino alla casella '+o.fly;
   else t=out.map(x=>'avanza di '+x.v).join(' e ')+(g.h[o.pl][o.i].p>=ML_END?' e arriva in Vetta':g.h[o.pl][o.i].cv>=0?' ed entra in una grotta':'');
   mlMsg=ML_PL[pl].n+(mlNum(c)||!o?' ':' gioca «'+ML_CT[c]+'» e ')+t+'.';mlLog.push([pl,mlMsg]);save();mlDraw()}
  if(mlTopN(g,pl)===2){mlBusy=false;return mlEnd(false,pl)}}
 mlBusy=false;if(mlLeft(g)<=0)return mlEnd(false,-1);
 mlMsg='';save();mlScroll=null;mlDraw()}
async function mlLand(i){const g=mlS().g,x=g.h[0][i];if(x.p>=ML_END){if(typeof qEv==='function')qEv('ml_vetta');mlSay('top');return}if(!mlOnTrail(x)||x.cv>=0)return;
 if(g.prize[x.p]){const k=g.prize[x.p];delete g.prize[x.p];if(Math.random()<.6)mlSay('prize');const rw=mlPrizeRw(k),c=await mlRw(rw);save();setGold();mlDraw();await rwPop([mlRwShow(rw)],'Casella premio');if(c&&c.card&&typeof cardReveal==='function')await cardReveal([c],{title:'Casella premio'});mlDraw();return}
 const sp=g.spec[x.p];if(!sp)return;const from=x.p;mlMove(g,0,i,sp==='av'?3:-3);mlMsg=(sp==='av'?'Scorciatoia: avanti di 3!':'Frana: indietro di 3!');mlDraw();await mlAnim(0,i,from,x.p);save();if(sp==='av')return mlLand(i)}
async function mlEnd(win,pl){const M=mlS();
 if(win)await playDialog([['mulinello','Tutte e due in vetta?! Sulla MIA vetta?!'],['mulinello',M.wins===0?'Va bene, va bene… siete più testarde di una frana. Vengo con voi: là fuori ci saranno un sacco di cose da buttare giù!':'Ancora voi! Il monte vi saluta. Io un po\' meno. Prendete il premio, va\'.']]);
 else await playDialog([['mulinello',pl>0?ML_PL[pl].n+' è arrivata in vetta prima di voi. Vrrr… che peccato!':'Il sole tramonta sul monte: la scalata è finita.'],['mulinello','Qualcosa per chi è arrivata in cima, però ve lo do. Sono rotondo, mica cattivo.']]);
 const R=mlFinal(win);for(const rw of R.rws)await giveRw(rw);setGold();save();
 await rwPop(R.rws.map(qRw),win?'Vittoria alla Scalata del Mulinello!':'Scalata finita');
 if(R.cards.length&&typeof cardReveal==='function')await cardReveal(R.cards,{title:R.lines.join(' · ')||'Premio'});
 mlMsg='';openMl()}
function mlBuy(){const M=mlS();if((M.bn||0)>=ML_BUYN){toast('Oggi hai già comprato '+ML_BUYN+' volte: si riparte a mezzanotte');return}
 if(M.l+ML_BUY[0]>ML_TOP){toast('Hai già tante pescate: usane qualcuna');return}
 const c=mlBuyCost();if((S.dia||0)<c){toast('Diamanti insufficienti');return}addDia(-c);M.bn=(M.bn||0)+1;toast('+'+mlEarn(ML_BUY[0])+' pescate');save();setGold();mlDraw()}
const mlRulesHTML=()=>`<ul class="ntrl mlrl">
 <li>Porta in <b>Vetta</b> le tue due escursioniste (le prime due della squadra) prima delle due cordate rivali. Si parte dal Campo base; il sentiero ha 59 caselle.</li>
 <li>A ogni pescata (costa 1 pescata) giochi una carta, poi pescano gli avversari. Devi muoverti di tutto il valore, ma per la Vetta non serve il numero esatto.</li>
 <li><b>Carte:</b> +1, +3, +4, +7, +10; <b>Scambia o 11</b> (ti scambi con un avversario sul sentiero, oppure avanzi di 11); <b>Dividi 8</b> tra le tue due; <b>Indietro 5</b> (su chiunque sia sul sentiero); <b>Grifone</b> ${mlI('grifone')} (dal Campo base voli accanto a un escursionista); <b>Mulinello</b> ${mlI('mulinello')}.</li>
 <li><b>Mulinello:</b> scende dalla tana per 8-40 caselle. Chi incontra cade a terra (salta il movimento successivo) o, una volta su quattro, precipita al Campo base. Chi ha pescato la carta è al sicuro.</li>
 <li><b>Grotte</b> ${mlI('grotta')}: ci entri solo col numero esatto e se sono libere. Dentro il Mulinello quasi sempre non ti prende.</li>
 <li>Caselle premio: ${ML_PRZ.map(([k])=>mlI(k)).join(' ')} (${mlI('fic')} = ${ML_FIC.sq} fiches, ${mlI('pes')} = 1 pescata). Caselle speciali: ${mlI('av')} scorciatoia, avanti di 3; ${mlI('in')} frana, indietro di 3.</li>
 <li>La partita dura al massimo ${ML_DAYS} giorni.</li>
 <li><b>Pescate:</b> 1 ogni 2 ore (la ricarica si ferma a ${ML_MAX}), 1 da ogni forziere delle Missioni, e ${ML_BUY[0]} con i diamanti al massimo ${ML_BUYN} volte al giorno (${ML_BUY[1]} 💎, poi ${ML_BUY[1]*2} 💎).</li>
 <li><b>Premi:</b> alla prima vittoria <b>Mulinello</b> si unisce alla squadra (Guerriero, terra) e ricevi un pezzo del Set del Vortisauro, più ${ML_FIC.win} fiches e diamanti. Dalla seconda vittoria: una carta di Mulinello (copie, Variante 1${CARD['a:mulinello']?' e Veneziana':''}) e ${ML_FIC.win3+150} fiches; gli altri pezzi del set si comprano nel Negozio del Casinò. Se perdi: ${ML_FIC.top} fiches e 20 💎 per ogni tua escursionista in Vetta (almeno ${ML_FIC.lose} fiches).</li>
 <li>Le fiches sono quelle del Casinò: le spendi nel Negozio del Casinò.</li></ul>`;
function mlRules(){const ov=$('pkov');ov.innerHTML=`<div class="pkbox gsf ntrw"><h2 class="ntttl sm"><span>Regole e premi</span></h2>${mlRulesHTML()}
 <button type="button" class="ntbig gold wide" id="mlBack"><i>${mlI('pes')}</i><span><b>Torna al monte</b></span></button></div>`;ov.classList.add('on');$('mlBack').onclick=openMl}
async function openMl(){const M=mlS(),ov=$('pkov');mlScroll=null;
 if(!M.seen){M.seen=1;save();ov.classList.remove('on');const[a,b]=mlTeam();
  await playDialog([['mulinello','Vrrrooom! Chi osa salire sul MIO monte?'],[a,'Un… dinosauro? Con un tornado al posto delle gambe?'],['mulinello','Sono Mulinello il Vortisauro! E da quassù butto giù chiunque provi ad arrivare in vetta.'],
   [b,'E se in vetta ci arriviamo lo stesso?'],['mulinello','Allora… allora vengo con voi! Ma tanto non succede. Vrrr!'],[a,'Facciamo a gara con quelle due cordate, allora. Chi arriva prima vince.']])}
 if(M.g&&mlLeft(M.g)<=0){await mlEnd(false,-1);return}
 if(!M.g){M.g=mlNew();mlMsg='Nuova scalata! Hai '+ML_DAYS+' giorni per portare in Vetta '+HERO[M.g.tm[0]].name+' e '+HERO[M.g.tm[1]].name+'.';save()}
 mlDraw()}

/* ---- pescate dai forzieri delle missioni e premi 'pes' ---- */
QCHEST.forEach(C=>{const rw=C.rw;C.rw=()=>rw().concat([{k:'pes',v:1}])});
{const q=qRw;qRw=function(r){if(r.k==='pes')return{...r,t:r.v===1?'1 Pescata (Mulinello)':r.v+' Pescate (Mulinello)',ic:'dado'};return q(r)}}
{const gr=giveRw;giveRw=async function(rw){if(rw.k==='pes'){mlEarn(rw.v);return null}return gr(rw)}}

/* ---- Negozio del Casinò: set del Vortisauro e carte di Mulinello ---- */
{const sl=ntShopList;ntShopList=function(){const L=sl(),ca=ensureC().cards,img=u=>`<span class="ntsart" style="background-image:url(${u})"></span>`;
 ML_SET_ITEMS.forEach(it=>L.push({id:'i'+it.id,n:it.n,art:itemArt(it),c:it.id===ML_ITEM.id?ML_COST.w:ML_COST.p,ml:1,sub:(it.atk?'ATK +'+it.atk:'HP +'+it.hp)+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),go:()=>grant(CARD['i:'+it.id])}));
 L.push({id:'mlcopy',n:owned(ML_HERO)?'Mulinello · copia':'Mulinello',img:A.mulinelloCard,art:img(A.mulinelloCard),c:ML_COST.copy,ml:1,card:'h:mulinello',sub:owned(ML_HERO)?'+1 copia per salire di rango':'si unisce alla squadra',go:()=>mlJoin()});
 if(CARD['v:mulinello'])L.push({id:'mlv1',n:'Mulinello · Variante 1',img:CARD['v:mulinello'].img,art:img(CARD['v:mulinello'].img),c:ML_COST.v1,ml:1,card:'v:mulinello',done:(ca['v:mulinello']||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('v:mulinello')});
 return L}}

/* ---- busta «Espansione · Il Casinò»: Rubina, Mulinello, il Mulinello del Bestiario e le armi dei due set ---- */
{const P={id:'casino',n:'Espansione · Il Casinò',d:'Rubina, Mulinello il Vortisauro, i Dadi della Dama e il Martello del Vortice',c1:'#7a1426',c2:'#ffd36a',exp:1,cas:1,bg:mlArt('cas_sfondo.jpg')?'img/cas_sfondo.jpg':'img/nt_casino.jpg',img:mlArt('cas_sfondo.jpg')?'cas_sfondo.jpg':'nt_casino.jpg'};
 P.tri=[A.mulinelloCard,A.rubinaCard,mlArt('ml_bestiario.jpg')?'img/ml_bestiario.jpg':A.mulinelloCard];P.arts=[P.tri[2],P.tri[0],P.tri[1]];
 const ji=PACKS.findIndex(x=>x.id==='jolly');PACKS.splice(ji<0?PACKS.length:ji,0,P);
 ['h:rubina','h:mulinello','m:mulinello','i:90100','i:90200'].forEach(id=>{const c=CARD[id];if(c&&!c.pack.includes('casino'))c.pack.push('casino')})}
{const po=packOpenOk;packOpenOk=function(P){if(P&&P.cas)return!!((S.nt&&S.nt.wins)||(S.ml&&S.ml.wins));return po(P)}}

/* ======================= IL CASINÒ: pagina con una tendina per gioco ======================= */
let casOpenTab='';
/* cosa c'è da giocare adesso in ogni gioco: n = numero rosso (la somma è quella sull'icona della home), t = etichetta sul banner.
   Le vittorie con premio della Cripta NON contano: si può sempre giocare, quindi restano un'etichetta dorata senza numero. */
function casTodo(){const N=ntS(),M=mlS(),L=prLeft(),D=prDayOk(),pl=(n,a,b)=>n+' '+(n===1?a:b);
 return{nt:N.l>0?{n:N.l,t:pl(N.l,'lancio','lanci')}:N.g&&N.g.dice?{n:1,t:'Mossa in sospeso'}:null,ml:M.l>0?{n:M.l,t:pl(M.l,'pescata','pescate')}:M.g&&M.g.card?{n:1,t:'Carta da giocare'}:null,
  pr:D?{n:1,t:'Cripta del giorno'}:L?{n:0,t:pl(L,'premio','premi')+' oggi'}:null}}
function casHTML(){const T=casTodo(),N=ntS(),M=mlS(),ng=N.g,mg=M.g,fi=N.fi||0;
 const tab=(id,ban,title,stat,body)=>`<details class="castab" data-t="${id}"${casOpenTab===id?' open':''}><summary>${T[id]?`<em class="casp${T[id].n?'':' or'}">${T[id].n?'<i></i>':''}${T[id].t}</em>`:''}${mlArt(ban)?`<img src="img/${ban}" alt="">`:''}<span><b>${title}</b><small>${stat}</small></span></summary><div class="casbody">${body}</div></details>`;
 const ntStat=(ng?'Partita in corso · '+ntLeftTxt(ng)+' alla fine':'Nessuna partita in corso')+' · '+N.l+' lanci',mlStat=(mg?'Scalata in corso · '+mlLeftTxt(mg)+' alla fine':'Nessuna scalata in corso')+' · '+M.l+' pescate';
 return`<div class="casw"><div class="nth"><div class="ntlanci"><i>${ntI('fic')}</i><b>${fi}</b><small>fiches</small></div><h2 class="ntttl"><span>Casinò</span></h2><button type="button" class="ntclose" id="casX" aria-label="Chiudi">✕</button></div>
 <div class="caslist">
 ${tab('nt','cas_banner_nt.jpg','Non t\'arrabbiare',ntStat,`<p>Al tavolo di Rubina, la Dama dei Dadi: le 4 eroine iniziali contro tre squadre. Due dadi per lancio, mangia le pedine avversarie e portale tutte a casa.</p>
  <div class="casbtns"><button type="button" class="ntbig gold" id="casNt"><i>${ntI('roll')}</i><span><b>${ng?'Continua':'Gioca'}</b><small>${N.l} lanci</small></span></button><button type="button" class="ntbig info" id="casNtR"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div>`)}
 ${tab('ml','cas_banner_ml.jpg','La Scalata del Mulinello',mlStat,`<p>Corsa in vetta con le carte: due tue eroine contro due cordate rivali, e il Mulinello che scende dal monte a buttare giù chi incontra. Alla prima vittoria Mulinello si unisce alla squadra.</p>
  <div class="casbtns"><button type="button" class="ntbig gold" id="casMl"><i>${mlI('pes')}</i><span><b>${mg?'Continua':'Gioca'}</b><small>${M.l} pescate</small></span></button><button type="button" class="ntbig info" id="casMlR"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div>`)}
 ${tab('pr','cas_banner_cr.jpg','La Cripta dei Golem',(prLeft()?prLeft()+(prLeft()===1?' vittoria':' vittorie')+' con premio oggi':'Premi di oggi già presi')+(prDayOk()?' · Cripta del giorno da giocare':''),`<p>Sotto il Casinò c'è una cripta piena di rune, e sotto le lastre dormono i golem. I numeri dicono quanti ne riposano lì accanto: trovali tutti senza svegliarli. Se vinci la cripta Difficile, Ossidiana si unisce alla squadra.</p>
  <div class="casbtns"><button type="button" class="ntbig gold" id="casPr"><i class="prcf"></i><span><b>${prS().g||prS().gd?'Continua':'Gioca'}</b><small>sempre libero</small></span></button><button type="button" class="ntbig info" id="casPrR"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div>`)}
 ${tab('shop','','Negozio del Casinò',fi+' fiches',`<p>Con le fiches vinte nei tre giochi compri i set della Dama dei Dadi, del Vortisauro e della Runa Desta, le carte di Rubina, Mulinello e Ossidiana e le Veneziane.</p>
  <div class="casbtns one"><button type="button" class="ntbig gold" id="casShop"><i>${ntI('fic')}</i><span><b>Apri il negozio</b><small>${fi} fiches</small></span></button></div>`)}
 </div></div>`}
function casOpen(){const ov=$('pkov');ov.innerHTML=casHTML();ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.querySelectorAll('.castab').forEach(d=>d.addEventListener('toggle',()=>{if(d.open){casOpenTab=d.dataset.t;ov.querySelectorAll('.castab').forEach(o=>{if(o!==d)o.open=false})}else if(casOpenTab===d.dataset.t)casOpenTab=''}));
 $('casX').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';ntBadge()};
 $('casNt').onclick=()=>openDadi();$('casNtR').onclick=()=>{ntRules();const b=$('ntBack');if(b)b.onclick=casOpen};
 $('casMl').onclick=()=>openMl();$('casMlR').onclick=()=>{mlRules();const b=$('mlBack');if(b){b.onclick=casOpen;b.querySelector('b').textContent='Torna al Casinò'}};
 $('casPr').onclick=()=>openPr();$('casPrR').onclick=()=>prRules(casOpen);
 $('casShop').onclick=()=>{ntShopBack=casOpen;ntShop()}}
/* numero rosso sull'icona della home: lanci, pescate e Cripta del giorno */
ntBadge=function(){if(typeof prS!=='function')return;const b=document.querySelector('[data-side=dadi]');if(!b||!S)return;const n=Object.values(casTodo()).reduce((a,x)=>a+(x?x.n:0),0);b.classList.toggle('dot',n>=1);const c=b.querySelector('em');if(c)c.textContent=n>0?n:'';const s=b.querySelector('span');if(s)s.textContent='Casinò'};
try{ntBadge()}catch(e){}
{const nn=newsNow;newsNow=function(){const l=nn();try{const M=mlS();if(M.l>=1)l.push('🌪 La Scalata del Mulinello: hai '+M.l+' pescate da giocare')}catch(e){}return l}}

/* ---- riequilibrio dic 2026: gli oggetti di evento, Casinò e Nave arrivano al massimo a SR (EVRK); i ranghi in più diventano fiches ---- */
{if(!S.evr1){let fi=0;S.inv.forEach(x=>{const it=ITEM[x.id];if(it&&it.ev&&(x.s||0)>EVRK){fi+=400*(x.s-EVRK);x.s=EVRK}});S.evr1=1;if(fi){ntFicAdd(fi);S.evr1m=fi}save()}
 S.inv.forEach(x=>{const it=ITEM[x.id];if(it&&it.ev&&(x.s||0)>EVRK)x.s=EVRK});
 if(S.evr1m)setTimeout(async()=>{if(!S.evr1m)return;const fi=S.evr1m;delete S.evr1m;save();
  await rwPop([qRw({k:'fic',v:fi})],'Riequilibrio: gli oggetti degli eventi, del Casinò e della Nave ora arrivano al massimo a Super rara e seguono il capitolo che hai raggiunto. Per i ranghi in più ricevi fiches da spendere nel Negozio del Casinò.')},2500)}
