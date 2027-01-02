/* ================= LA CRIPTA DEI GOLEM (Casinò) =================
   Campo minato a esagoni in una cripta di rune (fino al 30/12/2026 era «Il Prato dei Goblin»: i nomi interni restano pr… e S.pr). Numeri: design/cripta.md.
   - Sotto le lastre dormono i golem; il numero di una cella aperta dice quanti golem toccano i suoi 6 lati.
   - Ogni cripta si risolve ragionando: prSolve lo controlla prima di mostrarla (niente colpi di fortuna obbligati). Il primo tocco è sicuro.
   - Le vite sono 4 eroine, una per classe: ognuna rimedia a un golem svegliato e poi si riposa. Ognuna ha un'abilità, una volta a partita:
     Guerriero = apre una cella senza rischi; Mago = rivela 7 celle; Arciere = apre una cella sicura; Ladro = segna un golem sicuro.
   - Tre cripte (Facile → Medio → Difficile, si sbloccano vincendo) e la Cripta del giorno, uguale per tutti, un tentativo al giorno (gratis).
   - Chiavi (al massimo 5): Facile ne costa 1, Medio 2, Difficile 3, all'inizio e anche se si perde. Dal 02/01/2027 se ne ricarica 1 ogni 8 ore (3 al giorno, cioè una Difficile al giorno con la sola ricarica), fino a 5;
     le altre vengono dai premi giornalieri (forzieri 1, 3 e 5 delle missioni, Cripta del giorno, giorni 2, 4 e 6 dei Premi di accesso)
     e 2 chiavi con i diamanti come negli altri minigiochi: 50, poi 100, al massimo 2 acquisti al giorno (2 e non 3, così una Difficile non ripaga da sola l'acquisto).
   - Durata: una cripta cominciata si chiude dopo 24 ore (g.t0 = prima lastra alzata); quella del giorno a mezzanotte.
   - Premi a ogni vittoria: fiches e diamanti; 2 vittorie incastonano una Pietra nel Sigillo (la Cripta del giorno ne vale 2), alla 3ª Pietra si apre un dono.
     Alla prima vittoria su Difficile Ossidiana si unisce alla squadra con un pezzo del Set della Runa Desta (Arciere: 90300 + 90301-90307).
   Stato: S.pr = {dd, l: chiavi, wins:[3], best:[3], cr: vittorie nel Sigillo (0-5), g: partita (k = chiavi spese), gd: Cripta del giorno, dl: giorno giocato, seen}.
   Immagini (facoltative; finché mancano, disegni SVG qui sotto; tools/grafica/importa_cripta.py): cr_…, cas_banner_cr, hero_ossidianaCard,
   spr_rc_ossidiana(_v1), sup_ossidiana, v1_ossidianaCard, pt_ossidiana, item_9030x, tg_pr_win. */
/* chi aveva già vinto Primula ritrova Ossidiana con livello, copie e squadra */
{const H=S.heroes||{},C=S.cs&&S.cs.cards;if(Array.isArray(TEAM0))TEAM0=TEAM0.map(x=>x==='primula'?'ossidiana':x);if(H.primula){H.ossidiana=H.primula;delete H.primula;Object.keys(S).forEach(k=>{if(Array.isArray(S[k]))S[k]=S[k].map(x=>x==='primula'?'ossidiana':x)});
 if(S.arn&&S.arn.team)Object.values(S.arn.team).forEach(T=>{if(Array.isArray(T)){const i=T.indexOf('primula');if(i>=0)T[i]='ossidiana'}})}
 if(C)[['h:primula','h:ossidiana'],['v:primula','v:ossidiana'],['m:pisolino','m:macigno']].forEach(([a,b])=>{if(C[a]!=null){C[b]=(C[b]||0)+C[a];delete C[a]}})}
const PR_D=[{n:'Facile',W:7,H:8,M:9,fi:50,cl:10,di:10,k:1,c:'#3fd8c0',s:'Pochi golem e sonno pesante'},{n:'Medio',W:8,H:10,M:15,fi:75,cl:15,di:30,k:2,c:'#ffb02a',s:'Le rune cominciano a tremare'},
 {n:'Difficile',W:8,H:12,M:20,fi:100,cl:20,di:50,k:3,c:'#ff4a8a',s:'Qui i golem dormono a schiere'}],PR_DAY={n:'Cripta del giorno',W:8,H:10,M:16,fi:40,cl:15,di:20,c:'#a07aff',s:'Gratis, un solo tentativo'};
const PR_CR=3,PR_W=2,PR_SEAL=PR_CR*PR_W,PR_MAX=5,PR_MS=8*36e5,PR_LEN=24*36e5,PR_BUY=[2,50],PR_BUYN=2;
const prArt=f=>ARTF.has(f);
/* ---- regole (pure: usate anche dai test) ---- */
const prNbC={};function prNb(W,H){const k=W+'x'+H;if(prNbC[k])return prNbC[k];const L=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=y%2;L.push([[-1,0],[1,0],[o-1,-1],[o,-1],[o-1,1],[o,1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H).map(([a,b])=>b*W+a))}return prNbC[k]=L}
/* apre c e, se non ha golem vicini, tutta la zona libera intorno; restituisce [[lastra, distanza]] */
function prFlood(N,num,op,c,skip){const out=[],q=[[c,0]],seen=new Set([c]);while(q.length){const[k,d]=q.shift();if(op.has(k)||(skip&&skip.has(k)))continue;op.add(k);out.push([k,d]);if(num[k]===0)N[k].forEach(j=>{if(!seen.has(j)&&!op.has(j)){seen.add(j);q.push([j,d+1])}})}return out}
/* si risolve solo ragionando? Vincoli «tra queste celle ci sono n golem», confrontati a coppie, più il totale verso la fine */
function prSolve(W,H,mines,start){const N=prNb(W,H),n=W*H,mi=new Set(mines),num=N.map(L=>L.filter(q=>mi.has(q)).length),op=new Set(),fl=new Set();prFlood(N,num,op,start);
 while(op.size<n-mi.size){let C=new Map();const add=(s,k)=>{if(!s.length)return false;const key=s.join();if(C.has(key))return false;C.set(key,[new Set(s),k]);return true};
  op.forEach(c=>{const u=N[c].filter(q=>!op.has(q)&&!fl.has(q));if(u.length)add(u.sort((a,b)=>a-b),num[c]-N[c].filter(q=>fl.has(q)).length)});
  const rest=[];for(let c=0;c<n;c++)if(!op.has(c)&&!fl.has(c))rest.push(c);if(rest.length<=14)add(rest,mi.size-fl.size);
  const safe=new Set(),bad=new Set();
  for(let r=0;r<3;r++){C.forEach(([s,k])=>{if(k===0)s.forEach(q=>safe.add(q));else if(k===s.size)s.forEach(q=>bad.add(q))});if(safe.size||bad.size)break;
   let more=false;const L=[...C.values()];for(const[a,i]of L)for(const[b,j]of L){if(a===b)continue;let sh=0;a.forEach(q=>{if(b.has(q))sh++});if(!sh)continue;const o=[...b].filter(q=>!a.has(q));
    if(sh===a.size){if(add(o,j-i))more=true}else if(o.length&&j-i===o.length){if(add(o,o.length))more=true;if(add([...a].filter(q=>!b.has(q)),0))more=true}}
   if(!more)break}
  if(!safe.size&&!bad.size)return false;bad.forEach(q=>fl.add(q));safe.forEach(q=>{if(!op.has(q))prFlood(N,num,op,q)})}
 return true}
/* sistema i golem lasciando libera la zona del primo tocco */
function prPlant(D,start,rnd=Math.random){const N=prNb(D.W,D.H),no=new Set([start,...N[start]]),free=[...Array(D.W*D.H).keys()].filter(c=>!no.has(c));let M=D.M,last=null;
 for(let t=0;t<600;t++){if(t&&t%200===0)M--;const P=free.slice(),m=[];for(let i=0;i<M;i++)m.push(P.splice(Math.floor(rnd()*P.length),1)[0]);last=m;if(prSolve(D.W,D.H,m,start))return m.sort((a,b)=>a-b)}return last.sort((a,b)=>a-b)}
/* ---- stato ---- */
function prS(){if(!S.pr)S.pr={dd:dToday(),wins:[0,0,0],best:[0,0,0],cr:0,v:3,g:null,gd:null,dl:0,dw:0,seen:0};const P=S.pr,n=Date.now();
 if(P.l==null){P.l=3;P.cr=(P.cr||0)*2;delete P.n;P.v=2}/* salvataggi di prima delle chiavi: contavano le Pietre intere */
 if(!P.v){P.v=2;P.cr=Math.floor((P.cr||0)/2)}/* 31/12/2026: Sigillo da 20 a 10 vittorie, stesso punto di avanzamento */
 if(P.v<3){P.v=3;P.cr=Math.min(PR_SEAL-1,Math.ceil((P.cr||0)*.6))}/* 01/01/2027: da 10 a 6 */
 if(P.dd!==dToday()){P.dd=dToday();P.bn=0}if(P.gd&&P.gd.day!==dToday())P.gd=null;
 P.l=Math.min(P.l,PR_MAX);
 if(!P.kt)P.kt=n;const k=Math.floor((n-P.kt)/PR_MS);if(k>0){P.l=Math.min(PR_MAX,P.l+k);P.kt+=k*PR_MS}if(P.l>=PR_MAX||P.kt>n)P.kt=n;
 if(P.g&&P.g.m&&!P.g.t0)P.g.t0=n;return P}
const prHM=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min'},prNext=()=>{const P=prS();return P.l>=PR_MAX?'ricarica piena':'+1 tra '+prHM(PR_MS-(Date.now()-P.kt))};
/* tempo che resta alla partita: 24 ore dalla prima lastra; la Cripta del giorno finisce a mezzanotte */
const prLeft=g=>g.day?0:g.t0?g.t0+PR_LEN-Date.now():PR_LEN,prLeftTxt=g=>g.day?qLeft():prHM(prLeft(g)),prOver=g=>!!g&&!g.day&&prLeft(g)<=0;
const prTimer=g=>`<div class="nttime"><i>${ntI('time')}</i><b id="prLf">${g?prLeftTxt(g):qLeft()}</b><small>${g?'alla fine':'al nuovo giorno'}</small></div>`;
/* i due timer si aggiornano da soli finché la pagina è aperta */
setInterval(()=>{const a=$('prNx'),b=$('prLf');if(!a&&!b)return;if(a)a.textContent=prNext();const P=prS();if(a&&a.dataset.l!==String(P.l)&&document.querySelector('.prw.home')){prHome();return}const g=b&&(document.querySelector('.prw.play')?prG():P.g);if(b)b.textContent=g?prLeftTxt(g):qLeft();if(g&&prOver(g)&&!prBusy&&$('pkov').classList.contains('on'))prTimeUp()},15e3);
function prTimeUp(){const P=prS();prStop();P.g=null;save();ntBadge();toast('Tempo scaduto: la cripta si è richiusa');prHome()}
function prEarn(v){const P=prS(),a=Math.max(0,Math.min(v,PR_MAX-P.l));P.l+=a;save();if(a<v)toast('Hai già '+PR_MAX+' chiavi della Cripta, il massimo: usane qualcuna');if(typeof ntBadge==='function')ntBadge();return a}
const prIng=n=>n+(n===1?' chiave':' chiavi'),prHow='Se ne ricarica una ogni 8 ore. Le altre arrivano da Missioni, Cripta del giorno e Premi di accesso';
/* comincia una cripta spendendo le sue chiavi; se quella aperta non è ancora stata toccata, le chiavi spese tornano indietro e si cambia pagando solo la differenza */
const prBackK=()=>{const g=prS().g;return g&&!g.m?g.k||1:0},prCan=d=>prS().l+prBackK()>=PR_D[d].k;
function prStart(d){const P=prS();if(!prCan(d)){toast('Servono '+prIng(PR_D[d].k)+', ne hai '+P.l);prHome();return false}P.l=P.l+prBackK()-PR_D[d].k;
 prK='g';P.g=prNew(d);P.g.k=PR_D[d].k;save();ntBadge();prPlay(1);return true}
const prDayOk=()=>prS().dl!==dToday(),prOpen=d=>d===0||prS().wins[d-1]>0||prS().wins[d]>0;
let prK='g';/* partita aperta: g = cripta normale, gd = Cripta del giorno */
const prG=()=>prS()[prK],prDf=g=>g.day?PR_DAY:PR_D[g.d];
/* le quattro guardiane: per ogni classe la prima della squadra, altrimenti la più forte, altrimenti l'eroina iniziale */
const PR_CL=[1,2,3,4];
function prTeam(){return PR_CL.map(c=>{const t=(S.team||[]).map(id=>HERO[id]).find(h=>h&&h.cls===c),o=HEROES.filter(h=>h.cls===c&&owned(h)).sort((a,b)=>(S.heroes[b.id].lv||0)-(S.heroes[a.id].lv||0))[0];return(t||o||HEROES.find(h=>h.cls===c)).id})}
function prNew(d,day){const D=day?PR_DAY:PR_D[d],g={d,m:null,o:[],f:[],h:[],hr:prTeam().map(id=>({id,ab:1,ok:1})),t:0};
 if(day){g.day=dToday();const r=seeded(g.day*7307+41),s=Math.floor(r()*D.W*D.H);g.m=prPlant(D,s,r);g.st=s}return g}
function prNum(g){const D=prDf(g),mi=new Set(g.m||[]);return prNb(D.W,D.H).map(L=>L.filter(q=>mi.has(q)).length)}
/* ---- Ossidiana, la recluta ---- */
SPK.ossidiana=prArt('pt_ossidiana.jpg')?{n:'Ossidiana',img:'pt_ossidiana',side:'r'}:{n:'Ossidiana',ph:'O',col:'#1f8a5a',side:'r'};
const PR_HERO={id:'ossidiana',name:'Ossidiana',el:'earth',cls:3,key:KEYS[3],r:4,chibi:'ossidianaChibi',card:'ossidianaCard',ch:'NT',need:0,ev:'dadi',evt:'Vinci la cripta Difficile alla Cripta dei Golem',join:'-',
 sk:{id:'arrows',n:'Frecce di vetro nero',d:RC_SK.arrows[0],cd:RC_SK.arrows[1]},ps:{id:'def',d:'Passiva «Pelle di pietra»: '+RC_PS.def.replace('Passiva: ','')},
 bio:'Custode delle Pietre sotto il Casinò. Ha avuto il posto rispondendo a un annuncio che cercava una persona tranquilla, amante del buio, senza paura dei colossi. Era l\'unica candidata. Chiama ogni golem per nome e parla sempre a bassa voce, perché chi si sveglia di malumore, là sotto, pesa sei tonnellate.',
 q:['Piano. Quello ha il sonno leggero.','Ogni runa è una promessa. Alcune scottano.','Il buio non morde. I golem, dipende.']};
HEROES.push(PR_HERO);HERO.ossidiana=PR_HERO;PR_HERO.rc=1;
RC_ART.ossidiana={chibi:+prArt('spr_rc_ossidiana.webp'),card:+prArt('hero_ossidianaCard.jpg'),sup:+prArt('sup_ossidiana.jpg'),v1:+(prArt('v1_ossidianaCard.jpg')&&prArt('spr_rc_ossidiana_v1.webp'))};
A.ossidianaChibi=prArt('spr_rc_ossidiana.webp')?'img/spr_rc_ossidiana.webp':rcPh('Ossidiana',3,240,300);A.ossidianaCard=prArt('hero_ossidianaCard.jpg')?'img/hero_ossidianaCard.jpg':rcPh('Ossidiana',3,480,720,1);
if(typeof HIMG==='object'){HIMG.ossidiana=new Image();HIMG.ossidiana.dataset.src=A.ossidianaChibi}
if(!S.heroes.ossidiana)S.heroes.ossidiana={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
addCard({id:'h:ossidiana',t:'hero',r:7,n:'Ossidiana',hero:'ossidiana',img:A.ossidianaCard,pack:[],cat:'hero'});
if(RC_ART.ossidiana.v1)addCard({id:'v:ossidiana',t:'hero',r:9,n:'Ossidiana · Variante 1',hero:'ossidiana',img:v1Card(PR_HERO),pack:[],cat:'v1',fx:'v1'});
/* Macigno, il Golem di guardia: carta tolta dal Bestiario per ora (Enrico, 01/01/2027); l'immagine resta in docs/img/cr_bestiario.jpg */
/* Veneziane di Mulinello e Ossidiana (alt_<id>Card.jpg + spr_alt_<id>.webp): compaiono da sole quando ci sono le immagini */
['mulinello','ossidiana'].forEach(id=>{const h=HERO[id];if(h&&altHas(h)&&!CARD['a:'+id])addCard({id:'a:'+id,t:'hero',r:7,n:h.name+' · Veneziana',hero:id,img:'img/alt_'+id+'Card.jpg',pack:[],cat:'cos',fx:'holo'})});
SUP.ossidiana={n:'Il Risveglio dei Colossi',k:'el',el:'earth',need:15,c:['#2fd88a','#8af0ff'],p:'light',d:'Riempi con 15 gemme verdi. I golem colpiscono tutti (ATK ×4) e dimezzano i 2 attacchi successivi.'};
{const sd=supDo;supDo=async function(u){if(u.id!=='ossidiana')return sd(u);if(typeof qEv==='function')qEv('sup');const a=u.atk*supAtkM()*4;u.lunge=1;flash=1;
 for(const q of alive()){shake=16;fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a,u.el),u.el,1);burst(q.x,q.y-q.h*.5,'#8af0ff',14,4);await sleep(110)}
 guard+=2;float(150,340,'Barriera ×2','#8af0ff',1);TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#2fd88a',10,4));await sleep(400)}}
/* ---- Set della Runa Desta (Arciere, Leggendario) ---- */
const PR_ITEM=(()=>{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),id=90300,it={id,g:5,cls:3,ev:'dadi',rare:0,k:'bow',atk:Math.round(P.a*EVSM),hp:0,price:Math.round(pwGold(c)*24/100)*100,n:'Arco della Runa Desta'};ITEM[id]=it;
 ABIL[id]={n:'Pioggia di schegge',t:'a',fx:'volley',cd:4,v:1.8,d:"colpisce tutti i nemici con il 180% dell'ATK del portatore"};
 addCard({id:'i:'+id,t:'item',r:6,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'});return it})();
const PR_SETK='pr-3',PR_SET_ITEMS=[PR_ITEM];
{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),m=EVSM,n='della Runa Desta';
 SETS[PR_SETK]={key:PR_SETK,c,cls:3,t:3,n,wn:PR_ITEM.n,wk:'bow',ev:1,sab:{n:'Peso della pietra',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};PR_ITEM.set=PR_SETK;
 GSET_SLOTS.slice(4).forEach((sl,i)=>{const id=90301+i,it={id,g:5,cls:3,ev:'dadi',rare:0,set:PR_SETK,k:sl,atk:sl==='gloves'?Math.round(P.a*m*.15):0,hp:Math.round(P.h*m*GHPF[sl]/10)*10,price:Math.round(pwGold(c)*12/100)*100,n:SET_PIECES[3][i]+' '+n};ITEM[id]=it;PR_SET_ITEMS.push(it);
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})}
/* busta del Casinò e negozio */
{const P=PACKS.find(x=>x.id==='casino');if(P)P.d='Rubina, Mulinello, Ossidiana e le armi dei loro tre set';['h:ossidiana','i:90300'].forEach(id=>{const c=CARD[id];if(c&&!c.pack.includes('casino'))c.pack.push('casino')});
 const po=packOpenOk;packOpenOk=function(P){return P&&P.cas&&S.pr&&S.pr.wins.some(x=>x)?true:po(P)}}
const PR_COST={w:1200,p:500,copy:300,v1:900};
function prJoin(){const st=S.heroes.ossidiana,ca=ensureC().cards;ca['h:ossidiana']=(ca['h:ossidiana']||0)+1;if(owned(PR_HERO))return'Ossidiana: +1 copia';st.own=1;joinLv(PR_HERO);return'Ossidiana si unisce alla squadra!'}
{const sl=ntShopList;ntShopList=function(){const L=sl(),ca=ensureC().cards,img=u=>`<span class="ntsart" style="background-image:url(${u})"></span>`;
 PR_SET_ITEMS.forEach(it=>L.push({id:'i'+it.id,n:it.n,art:itemArt(it),c:it.id===PR_ITEM.id?PR_COST.w:PR_COST.p,pr:1,sub:(it.atk?'ATK +'+it.atk:'HP +'+it.hp)+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),go:()=>grant(CARD['i:'+it.id])}));
 L.push({id:'prcopy',n:owned(PR_HERO)?'Ossidiana · copia':'Ossidiana',img:A.ossidianaCard,art:img(A.ossidianaCard),c:PR_COST.copy,pr:1,card:'h:ossidiana',sub:owned(PR_HERO)?'+1 copia per salire di rango':'si unisce alla squadra',go:()=>prJoin()});
 if(CARD['v:ossidiana'])L.push({id:'prv1',n:'Ossidiana · Variante 1',img:CARD['v:ossidiana'].img,art:img(CARD['v:ossidiana'].img),c:PR_COST.v1,pr:1,card:'v:ossidiana',done:(ca['v:ossidiana']||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('v:ossidiana')});return L}}
/* ---- premi ---- */
const prPiece=()=>{const it=PR_SET_ITEMS[Math.random()*PR_SET_ITEMS.length|0],s=1+(Math.random()*3|0),gr=grant(CARD['i:'+it.id]),x=S.inv[S.inv.length-1];if(x&&x.id===it.id)x.s=s;return{t:it.n+' '+RK[s].k,card:CARD['i:'+it.id],isNew:gr.isNew}};
function prGift(){const L=[prPiece];if(owned(PR_HERO)){L.push(()=>{const s=1+(Math.random()*3|0),a=rkCounts(PR_HERO,'h');rkSet(PR_HERO,'h',s,a[s]+1);return{t:'Ossidiana '+RK[s].k,card:CARD['h:ossidiana'],isNew:false}});
  if(CARD['v:ossidiana']&&!(ensureC().cards['v:ossidiana']>0))L.push(()=>{const g=cosGrant('v:ossidiana');return{t:'Ossidiana · Variante 1',card:CARD['v:ossidiana'],isNew:g.isNew}})
  if(CARD['a:ossidiana']&&!(ensureC().cards['a:ossidiana']>0))L.push(()=>{const g=cosGrant('a:ossidiana');return{t:'Ossidiana · Veneziana',card:CARD['a:ossidiana'],isNew:g.isNew}})}return L[Math.random()*L.length|0]()}
/* chiude la partita vinta: stelle, premi, Pietra del Sigillo; restituisce cosa mostrare */
function prWin(g){const P=prS(),D=prDf(g),err=g.h.filter(x=>!x[1]).length,R={err,st:err===0?3:err===1?2:1,rws:[],cards:[],day:!!g.day,t:Math.round(g.t),D};
 if(g.day)P.dw++;else{const b=P.best[g.d];R.rec=!b||R.t<b;if(R.rec)P.best[g.d]=R.t;P.wins[g.d]++;if(g.d===1&&P.wins[1]===1)R.open=2;if(g.d===0&&P.wins[0]===1)R.open=1}
 R.rws.push({k:'fic',v:D.fi+(err?0:D.cl)},{k:'dia',v:D.di});if(g.day){R.rws.push({k:'hg',v:1});if(P.l<PR_MAX){P.l++;R.key=1}}P.cr+=g.day?PR_W:1;if(P.cr>=PR_SEAL){P.cr-=PR_SEAL;R.gift=1;R.cards.push(prGift())}
 if(!g.day&&g.d===2&&P.wins[2]===1){R.join=1;const nw=!owned(PR_HERO);R.cards.unshift({t:prJoin(),card:CARD['h:ossidiana'],isNew:nw},prPiece())}
 P[prK]=null;save();return R}
/* ---- disegni della cripta (SVG nelle variabili CSS, una volta sola): lastre a smussi con lo spessore già dentro, rune, Pietre, golem, torcia.
   Niente filtri CSS sulle singole celle: sono quasi cento e su iPhone pesano. ---- */
{const R=document.documentElement.style,U=(b,v,k)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${v||'0 0 100 100'}'${k?" preserveAspectRatio='none'":''}>${b}</svg>`)}")`,pt=L=>L.map(p=>p.map(x=>x.toFixed(1)).join()).join(' ');
 const O=[[50,1],[99,29.5],[99,86.5],[50,115],[1,86.5],[1,29.5]],I=O.map(([x,y])=>[50+(x-50)*.77,57+(y-58)*.77]);
 const slab=(c,mid,cr)=>`<path d='M1 86.500L50 115L99 86.500V94L50 122.500L1 94z' fill='#0b0918'/><path d='M1 86.500L50 115V122.500L1 94z' fill='#17132e'/><polygon points='${pt(O)}' fill='#0d0b1c'/>`+[0,1,2,3,4,5].map(i=>`<polygon points='${pt([O[i],O[(i+1)%6],I[(i+1)%6],I[i]])}' fill='${c[i]}'/>`).join('')+`<polygon points='${pt(I)}' fill='${mid}' stroke='#0d0b1c' stroke-width='1.600'/><path d='${cr}' fill='none' stroke='#0d0b1c' stroke-width='2' opacity='.7' stroke-linejoin='round'/><path d='M50 6L93 31' stroke='#fff' stroke-width='1.600' opacity='.35'/>`;
 [[['#cfc8f6','#9088c8','#453d78','#322b5c','#625a9c','#b4acea'],'#6a62a4','M14 40l11 4 4 9M80 92l-9-8 2-8'],[['#c0cdf4','#8292cc','#3a4680','#2a3464','#5565a4','#a4b2e4'],'#5a6aaa','M84 40l-9 5-1 10 6 5'],[['#dcc2f2','#a486c6','#50386e','#3a2852','#73579a','#c4a6e2'],'#785a9e','M22 88l9-7 9 3M70 26l-3 9'],[['#bcb6e4','#7e78b4','#3b346a','#2a2450','#574f8e','#a29ad2'],'#5d5594','M12 62l10-2 5 5']].forEach((a,i)=>R.setProperty('--ps'+i,prArt('cr_lastra'+(i+1)+'.webp')?`url(img/cr_lastra${i+1}.webp)`:U(slab(...a),'0 0 100 123',1)));
 ['M42 38v40M42 42l18 12-18 12','M50 37v42M36 48l14 12 14-12','M38 40l24 36M62 40L38 76M50 37v10','M40 38v40M60 38v40M40 50l20 14','M50 36l15 21-15 21-15-21z','M50 38v40M50 44l14 9M50 56l14 9'].forEach((d,i)=>R.setProperty('--pr'+i,U(`<g fill='none' stroke-linecap='round' stroke-linejoin='round'><path d='${d}' stroke='#4ae8ff' stroke-width='13' opacity='.2'/><path d='${d}' stroke='#4ae8ff' stroke-width='8' opacity='.35'/><path d='${d}' stroke='#d4fdff' stroke-width='3.800'/></g>`,'0 0 100 116',1)));
 /* le Pietre: stesse sfaccettature delle gemme del gioco, con l'alone già disegnato */
 const gem=(l,c,d)=>{const o=[0,1,2,3,4,5].map(i=>[50+33*Math.cos(Math.PI/3*i),50+33*Math.sin(Math.PI/3*i)]),n=o.map(([x,y])=>[50+(x-50)*.55,50+(y-50)*.55]);return`<defs><radialGradient id='a'><stop offset='.45' stop-color='${c}' stop-opacity='.75'/><stop offset='1' stop-color='${c}' stop-opacity='0'/></radialGradient></defs><circle cx='50' cy='50' r='50' fill='url(#a)'/>`+[c,d,d,c,l,l].map((f,i)=>`<polygon points='${pt([o[i],o[(i+1)%6],n[(i+1)%6],n[i]])}' fill='${f}'/>`).join('')+`<polygon points='${pt(n)}' fill='${l}'/><polygon points='${pt(n)}' fill='#fff' opacity='.4'/><polygon points='${pt(o)}' fill='none' stroke='#fff' stroke-width='2.500' opacity='.9'/><ellipse cx='41' cy='38' rx='9' ry='4' fill='#fff' transform='rotate(-28 41 38)'/>`};
 [['#ff9a8a','#ff3a2a','#a0101a'],['#9ad8ff','#2a8aff','#0a3aa0'],['#a8ffa0','#2fc04a','#0a6a2a'],['#fff0a0','#ffc81a','#b87a00'],['#f0b8ff','#b04aff','#5a1ac0'],['#d8fbff','#4ad8f0','#1a7a9a']].forEach((g,i)=>R.setProperty('--pf'+i,U(gem(...g))));
 /* golem: addormentato, sveglio e furioso (magenta), sveglio e amico (azzurro) */
 const gol=(eye,mo,k)=>`<g stroke='#0a0818' stroke-width='4' stroke-linejoin='round'><path d='M6 60l16-15 6 38-14 7z' fill='#6a6498'/><path d='M94 60L78 45l-6 38 14 7z' fill='#585286'/><path d='M25 20L50 5l25 15 9 34-11 36-23 7-23-7-11-36z' fill='#a49ed2'/><path d='M50 5l25 15 9 34-11 36-23 7z' fill='#8680b8'/><path d='M25 20L50 5l25 15-9 12H34z' fill='#dcd8f8'/><path d='M20 54l14 7 4 29-11-2zM80 54l-14 7-4 29 11-2z' fill='#746ea6'/><path d='M43 50h14l4 15-11 5-11-5z' fill='#b8b2e2'/></g><path d='M50 10l8 9-8 9-8-9z' fill='${k}' stroke='#0a0818' stroke-width='3'/><path d='M50 10l8 9h-8z' fill='#fff' opacity='.6'/><path d='M63 34l7 7-3 7M30 70l5 9' stroke='#0a0818' stroke-width='2.500' fill='none'/>${eye}${mo}`,
  ey=c=>`<path d='M26 39l20 8-3 9-15-4zM74 39l-20 8 3 9 15-4z' fill='${c}' stroke='#0a0818' stroke-width='3' stroke-linejoin='round'/><circle cx='38' cy='48' r='3' fill='#fff'/><circle cx='62' cy='48' r='3' fill='#fff'/>`;
 R.setProperty('--pgs',prArt('cr_golem_dorme.webp')?'url(img/cr_golem_dorme.webp)':U(gol("<path d='M28 47q8 6 16 0M56 47q8 6 16 0' stroke='#0a0818' stroke-width='5' stroke-linecap='round' fill='none'/>","<path d='M41 79h18' stroke='#0a0818' stroke-width='5' stroke-linecap='round'/>",'#5a6a9a'),'0 0 100 100'));
 R.setProperty('--pgo',prArt('cr_golem.webp')?'url(img/cr_golem.webp)':U(gol(ey('#ff3ad8'),"<path d='M33 73h34l-4 15H37z' fill='#ff3ad8' stroke='#0a0818' stroke-width='3'/><path d='M42 73v15M50 73v15M58 73v15' stroke='#0a0818' stroke-width='3'/>",'#ff3ad8'),'0 0 100 100'));
 R.setProperty('--pga',prArt('cr_golem_amico.webp')?'url(img/cr_golem_amico.webp)':U(gol("<g stroke='#0a0818' stroke-width='3'><circle cx='36' cy='47' r='9' fill='#6af4ff'/><circle cx='64' cy='47' r='9' fill='#6af4ff'/></g><circle cx='38' cy='45' r='3.500' fill='#fff'/><circle cx='66' cy='45' r='3.500' fill='#fff'/>","<path d='M36 76q14 12 28 0' stroke='#0a0818' stroke-width='5' stroke-linecap='round' fill='none'/>",'#4af0ff'),'0 0 100 100'));
 R.setProperty('--pfl',prArt('cr_torcia.webp')?'url(img/cr_torcia.webp)':U("<defs><radialGradient id='a'><stop stop-color='#ffb03a' stop-opacity='.85'/><stop offset='1' stop-color='#ff7a1a' stop-opacity='0'/></radialGradient></defs><circle cx='50' cy='34' r='46' fill='url(#a)'/><path d='M50 2C34 20 30 30 34 42c2 7 8 11 16 11s14-4 16-11c4-12-4-16-6-24-4 4-6 8-6 12-6-6-6-16-4-28z' fill='#ff8a1a' stroke='#3a1204' stroke-width='3'/><path d='M50 24c-7 9-9 14-7 20 1 4 4 6 7 6s6-2 7-6c2-6-3-10-7-20z' fill='#ffe66a'/><path d='M34 52h32l-6 12H40z' fill='#ffd23a' stroke='#3a1204' stroke-width='4' stroke-linejoin='round'/><path d='M43 64h14l-4 34h-6z' fill='#8a5228' stroke='#3a1204' stroke-width='4' stroke-linejoin='round'/>"));
 /* chiave di pietra con una gemma */
 R.setProperty('--pin',U("<g stroke='#0a0818' stroke-width='5' stroke-linejoin='round'><path d='M43 52h14v26h13v11H57v7H43z' fill='#a49ed2'/><path d='M50 4l25 14v28L50 60 25 46V18z' fill='#c8c2ee'/><path d='M50 4l25 14v28L50 60z' fill='#8680b8'/><path d='M50 18l13 7v14l-13 7-13-7V25z' fill='#3ae8ff'/></g><path d='M50 20l11 6-11 6-11-6z' fill='#fff' opacity='.75'/>",'0 0 100 100'));
 /* cerchio di rune che gira dietro alla cripta */
 const RN=['M-3-6v12M-3-5l6 4-6 4','M0-6V6M-5-3l5 4 5-4','M-4-6L4 6M4-6L-4 6','M-4-6V6M4-6V6M-4-2l8 4','M0-6l5 6-5 6-5-6z'];
 R.setProperty('--pcc',U(`<g fill='none' stroke='#8af4ff' stroke-width='1.600'><circle cx='150' cy='150' r='146'/><circle cx='150' cy='150' r='120'/><circle cx='150' cy='150' r='58'/><path d='M150 32L252 209H48z'/><path d='M150 268L48 91h204z'/></g><g fill='none' stroke='#d4fdff' stroke-width='2.200' stroke-linecap='round' stroke-linejoin='round'>${[...Array(18)].map((_,i)=>`<path transform='rotate(${i*20} 150 150) translate(150 17) scale(1.25)' d='${RN[i%5]}'/>`).join('')}</g>`,'0 0 300 300'))}
const PR_AB={1:{n:'Carica',d:'Tocca una lastra: la apre senza rischi',tg:1},2:{n:'Visione',d:'Tocca il centro: rivela 7 lastre',tg:1},3:{n:'Freccia',d:'Apre una lastra sicura'},4:{n:'Fiuto',d:'Segna un golem sicuro'}};
const PR_ABI={1:'<path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z"/>',2:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.500" fill="#0006"/>',3:'<path d="M21 3l-7 1 2.300 2.300L5 17.600 3 17l-1 1 3.500 1L6.500 22l1-1-.5-2L18 8l2 2z"/>',4:'<path d="M3 13c0-6 4-9 9-9s9 3 9 9c-3 0-5 1-6.500 3L12 19l-2.500-3C8 14 6 13 3 13z"/><circle cx="9" cy="10.500" r="1.500" fill="#0008"/><circle cx="15" cy="10.500" r="1.500" fill="#0008"/>'};
const prIc=c=>`<svg class="pric" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${PR_ABI[c]}</svg>`;
/* ---- Ossidiana commenta ---- */
const PR_SAY={wake:['Bravi. Quello non dormiva da un secolo.','Chiedi scusa. Con calma. Pesa sei tonnellate.','Ssst! Lo conosco, si sveglia male.'],big:['Guarda quante Pietre. Non toccare niente.','La cripta si illumina. Le stai simpatica.','Bel colpo. E nemmeno un ruggito.'],
 near:['Ci siamo quasi. Non correre.','Manca poco. Respira piano.'],abil:['Così si fa.','Ottimo. Rifallo. Ah no, non si può.'],last:['È rimasta solo una di voi in piedi. Cammina piano.']};
function prSay(k){const w=document.querySelector('.prw');if(!w)return;let b=w.querySelector('.ntsay');if(!b){b=document.createElement('div');b.className='ntsay prsay';w.appendChild(b)}const L=PR_SAY[k];
 b.innerHTML=`<i style="background-image:url(${prArt('pt_ossidiana.jpg')?'img/pt_ossidiana.jpg':A.ossidianaChibi})"></i><p><b>Ossidiana</b>${esc(L[Math.random()*L.length|0])}</p>`;const bd=w.querySelector('.prb');if(bd)b.style.top=Math.max(52,bd.offsetTop-80)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');clearTimeout(prSay.h);prSay.h=setTimeout(()=>b.classList.remove('on'),2600)}
/* ---- schegge di pietra e scintille: una tela sopra la cripta, ferma quando non serve ---- */
const prPt=[];let prRun=0;const PR_CS=['#8a84b4','#5c5688','#b0acd8','#3e3868'],PR_CG=['#ff6a5a','#5ab0ff','#6ae07a','#ffd84a','#d4fdff'];
function prBurst(x,y,n,o={}){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const C=o.c||PR_CS;for(let i=0;i<n&&prPt.length<240;i++){const a=Math.random()*6.28,v=(o.v||3)*(.4+Math.random());prPt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up==null?1.8:o.up),r:Math.random()*6,w:(Math.random()-.5)*.4,s:(o.s||5)*(.5+Math.random()*.9),l:1,d:(o.d||.018)*(.7+Math.random()*.6),c:C[Math.random()*C.length|0],k:o.k||0,g:o.g==null?(o.k?.015:.2):o.g})}prTick()}
function prTick(){if(prRun)return;prRun=1;const f=()=>{const cv=$('prCv');if(!cv||!prPt.length){prRun=0;if(cv)cv.getContext('2d').clearRect(0,0,cv.width,cv.height);else prPt.length=0;return}
 const x=cv.getContext('2d'),k=cv.width/cv.clientWidth;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,cv.clientWidth,cv.clientHeight);
 for(let i=prPt.length-1;i>=0;i--){const p=prPt[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.r+=p.w;p.l-=p.d;if(p.l<=0||p.y>cv.clientHeight+20){prPt.splice(i,1);continue}
  x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.min(1,p.l*1.7);x.fillStyle=p.c;x.beginPath();if(p.k){const s=p.s*(.5+p.l*.7);for(let j=0;j<8;j++){const q=j%2?s*.28:s,a=j*Math.PI/4;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}}else{x.moveTo(-p.s,-p.s*.4);x.lineTo(p.s*.3,-p.s*.8);x.lineTo(p.s,p.s*.3);x.lineTo(-p.s*.2,p.s*.8)}x.fill();x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---- schermata di scelta ---- */
const prT=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
const prCrown=(n,add)=>{const k=Math.floor(n/PR_W);return`<span class="prcr" aria-label="Sigillo delle Pietre: ${k} su ${PR_CR}">${[...Array(PR_CR)].map((_,i)=>`<i class="${i<k?'on':i===k&&n%PR_W?'pz':''}${add&&i===Math.ceil(n/PR_W)-1?' new':''}" style="background-image:var(--pf${i});--z:${n%PR_W/PR_W}"></i>`).join('')}</span>`};
const prSealT=n=>{const m=PR_SEAL-n;return m===1?'Manca 1 vittoria':'Mancano '+m+' vittorie'};
const prBg=()=>prArt('cr_sfondo.jpg')?'img/cr_sfondo.jpg':'img/bg_team.jpg';
const prTtl=()=>prArt('cr_titolo.webp')?'<h2 class="ntttl logo"><img src="img/cr_titolo.webp" alt="La Cripta dei Golem"></h2>':'<h2 class="ntttl prtt"><span>La Cripta dei Golem</span></h2>';
const prAmb=()=>`<div class="pramb" aria-hidden="true"><s></s><u></u>${[...Array(12)].map((_,i)=>`<i style="--q:${i};--x:${(i*37+11)%100}"></i>`).join('')}</div>`;
function prHome(){const P=prS();if(prOver(P.g)){prTimeUp();return}const ov=$('pkov'),dg=prDayOk();ov.onclick=ov.onpointerdown=ov.onpointerup=null;prStop();
 const mini=D=>`<span class="prmini">${[...Array(25)].map((_,i)=>{const o=[2,5,9,12,16,18].includes((i+D.M)%25);return`<i class="${o?'o':''}" style="--k:${i};${o?`--b:var(--pf${(i+D.M)%6})`:`--b:var(--ps${i%4})`}"></i>`}).join('')}</span>`;
 const card=(D,i)=>{const ok=prOpen(i),run=P.g&&P.g.d===i;return`<button type="button" class="prcd${ok?'':' lk'}${ok&&!run&&!prCan(i)?' nk':''}" data-d="${i}" style="--c:${D.c};--i:${i}">${mini(D)}<span class="prct"><b>${D.n}</b><small>${ok?esc(D.s):`Vinci prima su ${PR_D[i-1].n}`}</small><span class="prcp"><u>${D.W*D.H} lastre</u><u>${D.M} golem</u>${P.best[i]?`<u class="r">record ${prT(P.best[i])}</u>`:''}</span></span><span class="prcv">${ok?`<b>${ntI('fic')}${D.fi}</b><b>${ntI('dia')}${D.di}</b>`:arnImg('lucchetto')||'🔒'}${run?'<em>Continua</em>':ok?'<em class="in"><i class="pring"></i>'+D.k+'</em>':''}</span></button>`};
 ov.innerHTML=`<div class="ntw prw home" style="--bg:url(${prBg()})">${prAmb()}<div class="nth"><div class="ntlanci" title="${prIng(P.l)}, al massimo ${PR_MAX}"><i class="pring"></i><b>${P.l}<span>/${PR_MAX}</span></b><small id="prNx" data-l="${P.l}">${prNext()}</small></div>${prTtl()}<button type="button" class="ntclose" id="prX" aria-label="Chiudi">✕</button></div>
 <div class="prhm"><div class="prhero"><i class="prhg"></i><p>Sotto le lastre riposano i golem. Trovali tutti senza svegliarli. I numeri dicono quanti ne dormono accanto.</p></div>
 <div class="prcrw"><div><b>Sigillo delle Pietre</b><small>${prSealT(P.cr)} al dono: carte di Ossidiana o pezzi del suo set</small></div>${prCrown(P.cr)}</div>
 <button type="button" class="prcd day${dg?'':' dn'}" id="prDay" style="--c:${PR_DAY.c};--i:0"><span class="prsun"></span><span class="prct"><b>${PR_DAY.n}${dg?'<u class="casn">1</u>':''}</b><small>${dg?(P.gd?'Partita in corso':PR_DAY.s):'Fatta. La prossima tra '+qLeft()}</small></span><span class="prcv"><b>${ntI('fic')}${PR_DAY.fi}</b><b>${ntI('dia')}${PR_DAY.di}</b>${P.gd?'<em>Continua</em>':''}</span></button>
 <div class="prlf"><b>${P.l?'Hai '+prIng(P.l):'Chiavi finite'}</b><small>${P.l?'Si spendono all\'inizio, anche se perdi. Ogni cripta resta aperta 24 ore':prHow}</small></div>
 ${PR_D.map(card).join('')}</div>
 <div class="ntfoot"><button type="button" class="ntbig gem" id="prBy"${(P.bn||0)<PR_BUYN?'':' disabled'}><i>${ntI('dia')}</i><span><b>${(P.bn||0)<PR_BUYN?'+'+prIng(PR_BUY[0]):'Esaurite'}</b><small>${(P.bn||0)<PR_BUYN?prBuyCost()+' 💎':'domani'}</small></span></button>${prTimer(P.g)}<button type="button" class="ntbig info" id="prRl"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div></div>`;
 ov.classList.add('on');$('prX').onclick=casOpen;$('prBy').onclick=prBuy;$('prRl').onclick=()=>prRules(prHome);
 $('prDay').onclick=()=>{if(!prDayOk()){toast('Cripta del giorno già giocata: torna domani');return}prK='gd';if(!P.gd){P.gd=prNew(1,1);save()}prPlay(1)};
 ov.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;if(!prOpen(d)){toast('Vinci prima su '+PR_D[d-1].n);return}prK='g';
  if(P.g&&P.g.d===d)return prPlay(1);if(P.g&&P.g.m&&prCan(d)){prAsk('Hai una cripta '+PR_D[P.g.d].n+' in corso. Se la lasci perdi le chiavi già spese e ne servono altre '+PR_D[d].k+'. Vuoi cominciarne una nuova?','Comincia',()=>prStart(d));return}prStart(d)})}
const prBuyCost=()=>PR_BUY[1]*(1+(prS().bn||0));
function prBuy(){const P=prS();if((P.bn||0)>=PR_BUYN){toast('Oggi hai già comprato '+PR_BUYN+' volte: si riparte a mezzanotte');return}
 if(P.l+PR_BUY[0]>PR_MAX){toast('Hai già '+prIng(P.l)+' e il massimo è '+PR_MAX+': usane qualcuna');return}
 const c=prBuyCost();if((S.dia||0)<c){toast('Diamanti insufficienti');return}addDia(-c);P.bn=(P.bn||0)+1;toast('+'+prIng(prEarn(PR_BUY[0])));save();setGold();prHome()}
function prAsk(t,y,go){$('modalBox').innerHTML=`<h2>La Cripta dei Golem</h2><p>${esc(t)}</p><div class="row2"><button type="button" class="btn2" id="prNo">Annulla</button><button type="button" class="btn" id="prSi">${y}</button></div>`;$('modal').classList.add('on');$('prNo').onclick=closeModal;$('prSi').onclick=()=>{closeModal();go()}}
/* ---- partita ---- */
let prMode='dig',prAim=0,prBusy=false,prTm=0;
const prStop=()=>{clearInterval(prTm);prTm=0};
const prWait=ms=>new Promise(r=>setTimeout(r,window.__NTFAST?0:ms));
const prHash=c=>(c*2654435761>>>0)%997;
function prPlay(intro){const g=prG(),ov=$('pkov');if(!g||prOver(g))return prHome();const D=prDf(g);prMode='dig';prAim=0;prBusy=false;prStop();ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 const cells=[...Array(D.W*D.H)].map((_,c)=>{const x=c%D.W,y=(c-x)/D.W,h=prHash(c+D.M);return`<button type="button" class="prc" data-c="${c}" style="--x:${x+(y%2?.5:0)};--y:${y};--k:${x+y};--h:${h%9};--fl:var(--pf${h%6});--ru:var(--pr${h%6});--sl:var(--ps${h%4})"><i class="e"></i><i class="w"></i><b></b><i class="g"></i></button>`}).join('');
 ov.innerHTML=`<div class="ntw prw play" style="--bg:url(${prBg()});--dc:${D.c}">${prAmb()}<div class="nth"><button type="button" class="ntclose" id="prBk" aria-label="Indietro">‹</button>
  <div class="prhd"><b>${D.n}</b><span class="prpg"><i id="prPg"></i></span></div><div class="prcn"><i></i><b id="prGn">0</b></div><div class="prcn tm"><b id="prTi">0:00</b></div></div>
 <div class="prvw" id="prVw"><div class="prb${intro?' in':''}" id="prB" style="--W:${D.W};--H:${D.H}">${cells}</div></div>
 <p class="ntmsg prms" id="prMs" aria-live="polite"></p>
 <div class="prhr">${g.hr.map((h,i)=>{const H=HERO[h.id];return`<button type="button" class="prh" data-h="${i}" style="--c:${CLSC[H.cls]}"><span class="prhi" style="background-image:url('${heroChibi(H)}')"></span><i class="prht"></i><span class="pra">${prIc(H.cls)}${PR_AB[H.cls].n}</span></button>`}).join('')}</div>
 <div class="prtl"><button type="button" class="ntbig" id="prDg" data-m="dig"><i class="prsh"></i><span><b>Scopri</b><small>alza la lastra</small></span></button>${prTimer(g)}<button type="button" class="ntbig" id="prFl" data-m="flag"><i class="prfg"></i><span><b>Torcia</b><small>o tieni premuto</small></span></button><button type="button" class="ntbig info" id="prRl" aria-label="Regole"><i>${ntI('rules')}</i></button></div>
 <canvas id="prCv" aria-hidden="true"></canvas></div>`;ov.classList.add('on');
 $('prBk').onclick=()=>{if(!prBusy)prHome()};$('prRl').onclick=()=>{if(!prBusy)prRules(()=>prPlay())};ov.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{prMode=b.dataset.m;prAim=0;prUpd()});ov.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>prAbil(+b.dataset.h));
 prUpd();prFit();prTouch();if(intro)setTimeout(()=>{const b=$('prB');if(b)b.classList.remove('in')},900);
 if(g.day&&!g.o.length&&g.st!=null)setTimeout(()=>{if(prG()===g&&$('prB'))prDig(g.st)},window.__NTFAST?0:900);
 let last=Date.now();prTm=setInterval(()=>{const e=$('prTi'),n=Date.now(),dt=(n-last)/1000;last=n;if(!e){prStop();return}if(!g.m||!g.o.length||document.hidden||prBusy||prG()!==g||!$('pkov').classList.contains('on'))return;g.t+=Math.min(dt,2);e.textContent=prT(g.t);if(++prPlay.sv%15===0)save()},500)}
prPlay.sv=0;
/* misura delle lastre: riempie lo spazio che c'è, in larghezza o in altezza */
function prFit(){const v=$('prVw'),b=$('prB'),cv=$('prCv'),g=prG();if(!v||!b||!g)return;const D=prDf(g),w=Math.min((v.clientWidth-4)/(D.W+.5),(v.clientHeight-14)/((D.H-1)*.866+1.155),58);b.style.setProperty('--w',w.toFixed(2)+'px');const r=Math.min(2,devicePixelRatio||1),W=cv.parentElement;cv.width=W.clientWidth*r;cv.height=W.clientHeight*r}
addEventListener('resize',()=>{if($('prVw'))prFit()});
/* tocco = scopri (o torcia), pressione lunga = torcia */
function prTouch(){const b=$('prB');let c=null,x=0,y=0,h=0,done=false;const cell=e=>{const t=e.target.closest('.prc');return t?+t.dataset.c:null};
 b.oncontextmenu=e=>e.preventDefault();b.onpointerdown=e=>{c=cell(e);x=e.clientX;y=e.clientY;done=false;clearTimeout(h);if(c!=null&&!prAim)h=setTimeout(()=>{done=true;prFlag(c)},340)};
 b.onpointermove=e=>{if(c!=null&&Math.hypot(e.clientX-x,e.clientY-y)>14){clearTimeout(h);c=null}};b.onpointercancel=()=>{clearTimeout(h);c=null};b.onpointerup=()=>clearTimeout(h);
 b.onclick=e=>{const k=cell(e);if(k==null||done||(e.detail&&c==null)){done=false;return}prTap(k)}}
const prAt=c=>{const e=document.querySelector(`.prc[data-c="${c}"]`),w=document.querySelector('.prw');if(!e||!w)return[0,0];const r=e.getBoundingClientRect(),q=w.getBoundingClientRect();return[r.left-q.left+r.width/2,r.top-q.top+r.height/2]};
function prUpd(msg){const g=prG(),b=$('prB');if(!g||!b)return;const D=prDf(g),num=prNum(g),O=new Set(g.o),F=new Set(g.f),H=new Map(g.h),tot=D.W*D.H-(g.m?g.m.length:D.M),p=g.o.length/tot;
 [...b.children].forEach((e,c)=>{const o=O.has(c),h=H.has(c),f=F.has(c),n=num[c];e.className='prc'+(o?' o'+(n?' n n'+n:' z'):'')+(h?' h':'')+(f?' f':'');const t=o&&n?String(n):'';if(e.children[2].textContent!==t)e.children[2].textContent=t;
  e.setAttribute('aria-label',`Riga ${(c-c%D.W)/D.W+1}, lastra ${c%D.W+1}: ${h?'golem trovato':o?(n?n+' golem vicini':'Pietra'):f?'torcia':'chiusa'}`)});
 $('prGn').textContent=p>=1?0:Math.max(0,(g.m?g.m.length:D.M)-g.f.length-g.h.length);$('prPg').style.transform=`scaleX(${p})`;$('prTi').textContent=prT(g.t);document.querySelector('.prw').style.setProperty('--p',p.toFixed(3));
 b.classList.toggle('aim',!!prAim);document.querySelectorAll('[data-m]').forEach(e=>{const on=!prAim&&e.dataset.m===prMode;e.classList.toggle('gold',on);e.classList.toggle('ghost',!on);e.setAttribute('aria-pressed',on)});
 document.querySelectorAll('.prh').forEach((e,i)=>{const h=g.hr[i],c=HERO[h.id].cls;e.className='prh'+(h.ok?'':' ko')+(h.ab&&h.ok?'':' us')+(prAim===i+1?' on':'');e.setAttribute('aria-label',`${HERO[h.id].name}: ${h.ok?'in guardia':'si riposa'}. ${PR_AB[c].n}: ${h.ab&&h.ok?PR_AB[c].d:'già usata'}`)});
 $('prMs').textContent=msg||(prAim?PR_AB[HERO[g.hr[prAim-1].id].cls].d:!g.o.length?'Tocca una lastra: la prima è sempre sicura':prMode==='flag'?'Tocca dove pensi che dorma un golem':g.hr.every(h=>!h.ok)?'Nessuna guardiana in piedi: un altro errore e si perde':'Un tocco apre, tenendo premuto segni un golem')}
function prTap(c){const g=prG();if(!g||prBusy)return;if(prAim)return prAimed(c);const o=g.o.includes(c);
 if(o)return prChord(c);if(prMode==='flag')return prFlag(c);if(g.f.includes(c)){toast('C\'è una torcia: toglila prima di aprire');return}if(g.h.some(x=>x[0]===c))return;prDig(c)}
function prFlag(c){const g=prG();if(!g||prBusy||g.o.includes(c)||g.h.some(x=>x[0]===c))return;const i=g.f.indexOf(c);if(i>=0)g.f.splice(i,1);else{g.f.push(c);prBurst(...prAt(c),9,{v:2.2,s:4,c:['#ffb03a','#ffe66a','#ff7a1a'],k:1,up:2.4});if(g.m&&g.m.includes(c)&&!(g.fs=g.fs||[]).includes(c)){g.fs.push(c);prEv('pr_flag')}}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}save();prUpd()}
const prEv=(k,n=1)=>{if(typeof qEv==='function'&&n>0)qEv(k,n)};
/* numero già soddisfatto dalle torce: apre il resto intorno */
function prChord(c){const g=prG(),D=prDf(g),n=prNum(g)[c];if(!n)return;const N=prNb(D.W,D.H)[c],f=N.filter(q=>g.f.includes(q)||g.h.some(x=>x[0]===q)).length,L=N.filter(q=>!g.o.includes(q)&&!g.f.includes(q)&&!g.h.some(x=>x[0]===q));if(!L.length)return;
 if(f!==n){N.forEach(q=>{const e=document.querySelector(`.prc[data-c="${q}"]`);if(e&&!e.classList.contains('o')){e.classList.remove('hl');void e.offsetWidth;e.classList.add('hl')}});prUpd(`Qui attorno ${n===1?'dorme 1 golem':'dormono '+n+' golem'}`);return}
 const m=L.find(q=>g.m.includes(q));prDig(m!=null?m:L[0],m!=null?null:L.slice(1))}
/* apre una lastra (e quelle in più): onda di luce oppure golem sveglio */
async function prDig(c,more,safe){const g=prG();if(!g)return;const D=prDf(g);if(!g.m){g.t0=Date.now();g.m=prPlant(D,c);g.f=[]}
 if(g.m.includes(c)){if(safe){g.h.push([c,1]);g.f=g.f.filter(q=>q!==c);save();prPop(c);prUpd('Golem trovato, senza svegliarlo');return prEnd()}return prWake(c)}
 const op=new Set(g.o),num=prNum(g),N=prNb(D.W,D.H),hs=new Set(g.h.map(x=>x[0]));let L=[];[c,...(more||[])].forEach(q=>{L=L.concat(prFlood(N,num,op,q,hs))});if(!L.length)return prUpd();
 g.o=[...op];g.f=g.f.filter(q=>!op.has(q));save();prEv('pr_open',L.length);const b=$('prB');if(b)L.forEach(([q,d])=>{const e=b.children[q];e.style.setProperty('--d',(d*55)+'ms');e.classList.add('op')});prUpd();
 if(L.length>6){L.filter((_,i)=>i%2===0).slice(0,26).forEach(([q,d])=>setTimeout(()=>{if(prG()===g||!prG()){prBurst(...prAt(q),3,{v:2.6,s:4.5});prBurst(...prAt(q),2,{v:1.6,s:5,c:PR_CG,k:1,up:1})}},d*55));if(L.length>18&&g.o.length>L.length)prSay('big')}else prBurst(...prAt(c),8,{v:2.6,s:5});
 return prEnd()}
/* il golem salta fuori dalla lastra */
function prPop(c,big){const e=document.querySelector(`.prc[data-c="${c}"]`);if(!e)return;e.classList.add('h','pop');prBurst(...prAt(c),big?22:10,{v:big?6:3.4,s:big?7:5})}
/* striscia di scena con l'eroina */
async function prScene(h,t){const w=document.querySelector('.prw');if(!w)return;const H=HERO[h],s=document.createElement('div');s.className='prsc';s.style.setProperty('--c',CLSC[H.cls]);s.innerHTML=`<span style="background-image:url('${A[H.card]}')"></span><b>${esc(t)}<small>${esc(H.name)}</small></b>`;w.appendChild(s);await prWait(760);s.remove()}
/* l'eroina corre dalla sua carta alla lastra */
async function prRun2(i,c,k){const g=prG(),w=document.querySelector('.prw'),a=document.querySelector(`.prh[data-h="${i}"]`);if(!w||!a)return;const q=w.getBoundingClientRect(),r=a.getBoundingClientRect(),[x,y]=prAt(c),H=HERO[g.hr[i].id],e=document.createElement('i');e.className='prrn '+(k||'');e.style.cssText=`left:${r.left-q.left+r.width/2}px;top:${r.top-q.top+r.height/2}px;--c:${CLSC[H.cls]}`;if(k!=='ar')e.style.backgroundImage=`url('${heroChibi(H)}')`;
 const dx=x-(r.left-q.left+r.width/2),dy=y-(r.top-q.top+r.height/2);if(k==='ar')e.style.setProperty('--r',Math.atan2(dy,dx)+'rad');w.appendChild(e);void e.offsetWidth;e.style.setProperty('--dx',dx+'px');e.style.setProperty('--dy',dy+'px');e.classList.add('go');await prWait(k==='ar'?330:430);const z=document.createElement('i');z.className='prhit';z.style.cssText=`left:${x}px;top:${y}px;--c:${CLSC[H.cls]}`;w.appendChild(z);setTimeout(()=>{e.remove();z.remove()},420)}
async function prWake(c){const g=prG();prBusy=true;g.f=g.f.filter(q=>q!==c);const w=document.querySelector('.prw');prPop(c,1);w.classList.add('shk');try{navigator.vibrate&&navigator.vibrate([40,40,80])}catch(e){}setTimeout(()=>w.classList.remove('shk'),450);
 /* accorre chi ha già usato l'abilità, poi le altre in ordine */
 let i=g.hr.findIndex(h=>h.ok&&!h.ab);if(i<0)i=g.hr.findIndex(h=>h.ok);
 if(i<0){g.h.push([c,0]);save();prUpd('Il golem ha dato la sveglia a tutti!');await prWait(700);return prLose()}
 prUpd(HERO[g.hr[i].id].name+' accorre!');await prWait(420);await prRun2(i,c);{const e=document.querySelector(`.prc[data-c="${c}"]`);if(e)e.classList.remove('pop')}g.hr[i].ok=0;g.h.push([c,0]);save();prBusy=false;prUpd(`${HERO[g.hr[i].id].name} riaddormenta il golem e si riposa`);prSay(g.hr.filter(h=>h.ok).length===1?'last':'wake');return prEnd()}
/* ---- abilità ---- */
function prAbil(i){const g=prG(),h=g.hr[i],c=HERO[h.id].cls;if(prBusy)return;if(prAim===i+1){prAim=0;prUpd();return}if(!h.ok){toast(HERO[h.id].name+' si sta riposando');return}if(!h.ab){toast(PR_AB[c].n+': già usata in questa cripta');return}
 if(!g.o.length){toast('Prima apri una lastra');return}if(PR_AB[c].tg){prAim=i+1;prUpd();return}prAuto(i,c)}
const prEdge=(g,L)=>{const N=prNb(prDf(g).W,prDf(g).H),E=L.filter(c=>N[c].some(q=>g.o.includes(q))),P=E.length?E:L;return P[Math.random()*P.length|0]};
async function prAuto(i,cls){const g=prG(),h=g.hr[i],D=prDf(g),all=[...Array(D.W*D.H).keys()].filter(c=>!g.o.includes(c)&&!g.h.some(x=>x[0]===c)),L=all.filter(c=>cls===3?!g.m.includes(c):g.m.includes(c)&&!g.f.includes(c));if(!L.length){toast('Non serve più: i golem sono tutti segnati');return}
 const c=prEdge(g,L);prBusy=true;h.ab=0;prEv('pr_ab');save();prUpd();await prScene(h.id,PR_AB[cls].n+'!');
 if(cls===3){g.f=g.f.filter(q=>q!==c);await prRun2(i,c,'ar');prBusy=false;await prDig(c)}else{await prRun2(i,c);g.f.push(c);save();prBusy=false;prUpd('Fiuto infallibile: qui dorme un golem');prBurst(...prAt(c),14,{c:['#ffd23a','#fff'],k:1})}prSay('abil')}
async function prAimed(c){const g=prG(),i=prAim-1,h=g.hr[i],cls=HERO[h.id].cls,D=prDf(g),shut=q=>!g.o.includes(q)&&!g.h.some(x=>x[0]===q);const Z=cls===2?[c,...prNb(D.W,D.H)[c]].filter(shut):[c].filter(shut);if(!Z.length){toast('Scegli una zona ancora coperta');return}
 prAim=0;prBusy=true;h.ab=0;prEv('pr_ab');save();prUpd();await prScene(h.id,PR_AB[cls].n+'!');
 if(cls===1){await prRun2(i,c);g.f=g.f.filter(q=>q!==c);prBusy=false;await prDig(c,null,1)}
 else{const w=document.querySelector('.prw'),[x,y]=prAt(c),e=document.createElement('i');e.className='prwv';e.style.cssText=`left:${x}px;top:${y}px`;w.appendChild(e);setTimeout(()=>e.remove(),900);prBurst(x,y,30,{c:['#8ad8ff','#fff','#3a7bff'],k:1,v:4});await prWait(380);
  Z.forEach(q=>{if(g.m.includes(q)){if(!g.f.includes(q))g.f.push(q)}else g.f=g.f.filter(z=>z!==q)});save();prBusy=false;const S_=Z.filter(q=>!g.m.includes(q));if(S_.length)await prDig(S_[0],S_.slice(1));else prUpd('Qui dormono solo golem: segnati tutti')}prSay('abil')}
/* ---- fine ---- */
async function prEnd(){const g=prG();if(!g||!g.m)return;const D=prDf(g),left=D.W*D.H-g.m.length-g.o.length;if(left>0){if(left<=6&&!g.nr){g.nr=1;prSay('near')}return}
 prBusy=true;prStop();const w=document.querySelector('.prw'),b=$('prB');prUpd('La cripta si illumina!');w.classList.add('win');const R=prWin(g);prEv('pr_win');if(!R.err)prEv('pr_clean');
 /* i golem aprono gli occhi, ormai amici, e reggono una Pietra; le rune si accendono e sale la luce */
 const G=g.m.slice().sort((a,z)=>a-z);for(const c of G){const e=b&&b.children[c];if(e){e.classList.remove('f');e.classList.add('h','pop','fe');prBurst(...prAt(c),7,{v:3,s:6,c:PR_CG,k:1})}await prWait(90)}
 for(let i=0;i<8;i++)setTimeout(()=>{const W=w.clientWidth;prBurst(Math.random()*W,w.clientHeight*(.45+Math.random()*.3),14,{v:1.6,up:2.6,d:.009,s:8,c:PR_CG,k:1,g:-.02})},window.__NTFAST?0:i*170);await prWait(900);return prResult(R)}
async function prLose(){const g=prG(),w=document.querySelector('.prw'),b=$('prB'),P=prS();prStop();w.classList.add('lose');for(const c of g.m){const e=b.children[c];e.classList.remove('f');e.classList.add('h','pop');await prWait(55)}if(g.day)P.dl=dToday();const d=g.d,day=!!g.day;P[prK]=null;save();ntBadge();await prWait(700);prBusy=false;
 const o=document.createElement('div');o.className='prrs lose';o.innerHTML=`<div class="prrb"><h3>Colossi in piedi!</h3><i class="prgb"></i><p>I golem sono tutti in piedi e hanno una gran voglia di sgranchirsi le gambe. Meglio uscire. ${day?'La Cripta del giorno torna domani.':P.l?'Hai ancora '+prIng(P.l)+'.':'Chiavi finite. '+prHow+'.'}</p><div class="casbtns"><button type="button" class="ntbig ghost" id="prMn"><span><b>Cripte</b></span></button><button type="button" class="ntbig gold" id="prAg"><span><b>${day||!prCan(d)?'Torna alle cripte':'Riprova'}</b>${day||!prCan(d)?'':`<small>usa ${prIng(PR_D[d].k)}</small>`}</span></button></div></div>`;w.appendChild(o);$('prMn').onclick=prHome;$('prAg').onclick=()=>{if(day||!prS().l)return prHome();prStart(d)}}
async function prResult(R){const P=prS(),w=document.querySelector('.prw');if(R.day)P.dl=dToday();for(const r of R.rws)await giveRw(r);save();setGold();ntBadge();prBusy=false;if(!w)return;
 const o=document.createElement('div'),n1=R.gift?PR_SEAL:P.cr;o.className='prrs';o.innerHTML=`<div class="prrb"><span class="pdray" aria-hidden="true"></span><h3>Cripta illuminata!</h3><div class="prst">${[1,2,3].map(i=>`<i class="${i<=R.st?'on':''}" style="--i:${i}"></i>`).join('')}</div>
  <p>${R.err?`${R.err===1?'Un golem svegliato':R.err+' golem svegliati'}`:'Nemmeno un golem svegliato'} · ${prT(R.t)}${R.rec?' <em>nuovo record</em>':''}</p>
  <div class="prrw">${R.rws.map((r,i)=>`<span style="--i:${i}">${ntI(r.k)}<b>+${r.v}</b></span>`).join('')}${R.key?`<span style="--i:${R.rws.length}"><i class="pring"></i><b>+1</b></span>`:''}</div><div class="prcrw"><div><b>Sigillo delle Pietre</b><small>${R.gift?'Completo: ecco il dono!':prSealT(P.cr)+' al dono'}</small></div>${prCrown(n1,1)}</div>
  ${R.open?`<p class="prnw">Sbloccata la cripta ${PR_D[R.open].n}</p>`:''}<div class="casbtns"><button type="button" class="ntbig ghost" id="prMn"><span><b>Cripte</b></span></button><button type="button" class="ntbig gold" id="prAg"><span><b>${R.cards.length?'Apri il dono':!R.day&&prCan(PR_D.indexOf(R.D))?'Un\'altra cripta':'Torna alle cripte'}</b>${R.cards.length||R.day||!prCan(PR_D.indexOf(R.D))?'':`<small>usa ${prIng(R.D.k)}</small>`}</span></button></div></div>`;w.appendChild(o);
 const gift=async()=>{if(!R.cards.length)return;const C=R.cards;R.cards=[];if(R.join){$('pkov').classList.remove('on');await playDialog([['ossidiana','Dormono ancora tutti. Nella sala grande. Non era mai riuscito a nessuno.'],[S.team[0]||'brace','Abbiamo camminato in punta di piedi.'],['ossidiana','Allora ai golem posso dare un turno di riposo. Vengo con voi: dove andate serve qualcuno che sappia fare silenzio.']])}$('pkov').classList.add('on');await cardReveal(C,{title:C.map(c=>c.t).join(' · '),chest:1})};
 $('prMn').onclick=async()=>{await gift();prHome()};$('prAg').onclick=async()=>{const c=R.cards.length;await gift();if(c||R.day||!prCan(PR_D.indexOf(R.D)))return prHome();prStart(PR_D.indexOf(R.D))}}
/* ---- regole ---- */
const prRulesHTML=()=>`<ul class="ntrl prrl">
 <li>Sotto le lastre dormono i golem. Alza tutte le lastre <b>senza golem</b> e la cripta si illumina.</li>
 <li><b>I numeri</b> dicono quanti golem dormono sotto le 6 lastre attorno. Una Pietra vuol dire nessuno: la zona si apre da sola.</li>
 <li><b>Ogni cripta si risolve ragionando</b>, senza tirare a indovinare. La prima lastra è sempre sicura.</li>
 <li><b>Torcia:</b> tieni premuta una lastra, o usa il pulsante, per segnare un golem. Se tocchi un numero che ha già tutte le sue torce, si apre il resto attorno.</li>
 <li><b>Le quattro guardiane</b>, una per classe, sono le tue vite: se svegli un golem, una di loro lo riaddormenta e poi si riposa. Quando riposano tutte, il prossimo errore chiude la partita.</li>
 <li><b>Abilità</b>, una volta a cripta: ${PR_CL.map(c=>`<span class="prrc" style="--c:${CLSC[c]}">${prIc(c)}<b>${CLS[c]}, ${PR_AB[c].n}</b></span> ${['alza una lastra senza rischi','rivela una zona di 7 lastre','alza una lastra sicura','segna un golem sicuro'][c-1]}`).join('; ')}. Chi si riposa perde l'abilità non usata.</li>
 <li><b>Cripte:</b> ${PR_D.map(d=>`${d.n} (${d.W*d.H} lastre, ${d.M} golem): ${prIng(d.k)}, ${d.fi} fiches e ${d.di} 💎`).join('; ')}. Senza svegliare nessuno: ${PR_D.map(d=>'+'+d.cl).join(', ')} fiches.</li>
 <li><b>Chiavi:</b> si spendono all'inizio, anche se perdi; se esci riprendi da dove eri. Se ne ricarica <b>una ogni 8 ore</b>, fino a ${PR_MAX}: è anche il massimo che puoi tenere. Altre si vincono con il primo, il terzo e il quinto forziere delle Missioni, con la Cripta del giorno e nei giorni 2, 4 e 6 dei Premi di accesso. Con i diamanti ne compri ${PR_BUY[0]}, al massimo ${PR_BUYN} volte al giorno (${PR_BUY[1]} 💎, poi ${PR_BUY[1]*2} 💎).</li>
 <li><b>Durata:</b> dalla prima lastra hai 24 ore per finire la cripta, poi si richiude e le chiavi sono perse. Quella del giorno si chiude a mezzanotte.</li>
 <li><b>Cripta del giorno:</b> uguale per tutti, gratis, un solo tentativo: ${PR_DAY.fi} fiches (+${PR_DAY.cl} senza errori), ${PR_DAY.di} 💎, una clessidra d'oro e una chiave.</li>
 <li><b>Sigillo delle Pietre:</b> ogni ${PR_W} vittorie incastonano una Pietra; la Cripta del giorno ne vale subito una intera. Alla terza si apre un dono: un pezzo del Set della Runa Desta o, se Ossidiana è con te, una sua carta. Pezzi e carte escono Non comuni, Rari o Super rari con la stessa probabilità.</li>
 <li><b>Ossidiana</b> si unisce alla squadra alla prima vittoria su Difficile, con un pezzo del suo set. Il resto si compra nel Negozio del Casinò.</li></ul>`;
function prRules(back){prStop();const ov=$('pkov');ov.innerHTML=`<div class="pkbox gsf ntrw"><h2 class="ntttl sm"><span>Regole e premi</span></h2>${prRulesHTML()}<button type="button" class="ntbig gold wide" id="prRb"><span><b>Indietro</b></span></button></div>`;ov.classList.add('on');$('prRb').onclick=back||casOpen}
async function openPr(){const P=prS(),ov=$('pkov');if(!P.seen){P.seen=1;save();ov.classList.remove('on');const a=(S.team||[]).find(id=>HERO[id])||'brace';
  await playDialog([['ossidiana','Ferme. Un altro passo e me li svegliate tutti.'],[a,'Svegliare chi? Qui ci sono solo pietre.'],['ossidiana','Appunto. Sotto le lastre dormono i golem. Sei tonnellate l\'uno, e un pessimo carattere appena alzati.'],
   [a,'Sotto un Casinò?'],['ossidiana','Il Casinò è arrivato dopo. Con la musica. Non ne vogliono parlare.'],['ossidiana','Ogni runa vi dice quanti ne avete vicino. Chi sa contare fino a sei attraversa la cripta. Chi non sa contare corre.']])}prHome()}
/* ---- chiavi dai forzieri delle missioni e premi 'ing' ---- */
[0,2,4].forEach(i=>{const C=QCHEST[i],rw=C.rw;C.rw=()=>rw().concat([{k:'ing',v:1}])});
{const d=dayRw;dayRw=function(i,w){const r=d(i,w);return[1,3,5].includes(i)?[...r,{k:'ing',v:1,t:'1 chiave Cripta',ic:'ing'}]:r}}/* giorni 2, 4 e 6 dei Premi di accesso */
{const q=qRw;qRw=function(r){return r.k==='ing'?{...r,t:prIng(r.v)+' (Cripta)',ic:'ing'}:q(r)}}
{const gr=giveRw;giveRw=async function(rw){if(rw.k==='ing'){prEarn(rw.v);return null}return gr(rw)}}
{const ri=rwIc;rwIc=rw=>rw.ic==='ing'?'<span class="dic dien"><i class="pring"></i></span>':ri(rw)}
/* ---- novità (il numero rosso del Casinò è in mulinello.js, casTodo) ---- */
try{ntBadge()}catch(e){}
{const nn=newsNow;newsNow=function(){const l=nn();try{const n=prS().l;if(n>=1)l.push('🗿 La Cripta dei Golem: hai '+prIng(n)+' da usare');if(prDayOk())l.push('🗿 La Cripta dei Golem: la Cripta del giorno ti aspetta al Casinò')}catch(e){}return l}}
NEWS.unshift('Cripta dei Golem: una chiave si ricarica ogni 8 ore e ogni cripta resta aperta 24 ore','Cripta dei Golem: si gioca con le chiavi. Premi molto più ricchi: fino a 100 fiches e 50 diamanti','Nuovo gioco al Casinò: La Cripta dei Golem, con Ossidiana e il Set della Runa Desta');
