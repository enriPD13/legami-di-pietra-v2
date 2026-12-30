/* ================= IL PRATO DEI GOBLIN (Casinò) =================
   Campo minato su un prato a esagoni. Progetto e numeri: design/prato.md.
   - Sotto l'erba dormono i goblin; il numero di una casella aperta dice quanti goblin toccano i suoi 6 lati.
   - Ogni prato si risolve ragionando: prSolve lo controlla prima di mostrarlo (niente colpi di fortuna obbligati). Il primo tocco è sicuro.
   - Le vite sono 4 eroine, una per classe: ognuna rimedia a un goblin svegliato e poi si riposa. Ognuna ha un'abilità, una volta a partita:
     Guerriero = apre una casella senza rischi; Mago = rivela 7 caselle; Arciere = apre una casella sicura; Ladro = segna un goblin sicuro.
   - Tre prati (Facile → Medio → Difficile, si sbloccano vincendo) e il Prato del giorno, uguale per tutti, un tentativo al giorno.
   - Premi: fiches e diamanti per le prime 3 vittorie del giorno; ogni vittoria con premio aggiunge un petalo alla Corona di fiori, al 5° si apre un dono.
     Alla prima vittoria su Difficile Primula si unisce alla squadra con un pezzo del Set del Prato in Fiore (Arciere: 90300 + 90301-90307).
   Stato: S.pr = {dd, n: vittorie con premio oggi, wins:[3], best:[3], cr: petali, g: partita, gd: Prato del giorno, dl: giorno giocato, seen}.
   Immagini (facoltative; finché mancano, disegni SVG qui sotto, tools/grafica/importa_prato.py): pr_*, cas_banner_pr, hero_primulaCard, spr_rc_primula(_v1), sup_primula, v1_primulaCard, pt_primula, item_9030x, tg_pr_win. */
const PR_D=[{n:'Facile',W:7,H:8,M:9,fi:15,cl:5,di:3,c:'#6fd04a',s:'Per fare amicizia con i goblin'},{n:'Medio',W:8,H:10,M:15,fi:30,cl:10,di:6,c:'#ffc23a',s:'I goblin russano più forte'},
 {n:'Difficile',W:8,H:12,M:20,fi:60,cl:20,di:10,c:'#ff5a7a',s:'Qui dormono in branco'}],PR_DAY={n:'Prato del giorno',W:8,H:10,M:16,fi:40,cl:15,di:20,c:'#c08aff',s:'Lo stesso per tutti, un solo tentativo'};
const PR_MAX=3,PR_CR=5;
const prArt=f=>ARTF.has(f);
/* ---- regole (pure: usate anche dai test) ---- */
const prNbC={};function prNb(W,H){const k=W+'x'+H;if(prNbC[k])return prNbC[k];const L=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=y%2;L.push([[-1,0],[1,0],[o-1,-1],[o,-1],[o-1,1],[o,1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H).map(([a,b])=>b*W+a))}return prNbC[k]=L}
/* apre c e, se non ha goblin vicini, tutto il prato libero intorno; restituisce [[casella, distanza]] */
function prFlood(N,num,op,c,skip){const out=[],q=[[c,0]],seen=new Set([c]);while(q.length){const[k,d]=q.shift();if(op.has(k)||(skip&&skip.has(k)))continue;op.add(k);out.push([k,d]);if(num[k]===0)N[k].forEach(j=>{if(!seen.has(j)&&!op.has(j)){seen.add(j);q.push([j,d+1])}})}return out}
/* si risolve solo ragionando? Vincoli «tra queste caselle ci sono n goblin», confrontati a coppie, più il totale verso la fine */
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
/* semina i goblin lasciando libera la zona del primo tocco */
function prPlant(D,start,rnd=Math.random){const N=prNb(D.W,D.H),no=new Set([start,...N[start]]),free=[...Array(D.W*D.H).keys()].filter(c=>!no.has(c));let M=D.M,last=null;
 for(let t=0;t<600;t++){if(t&&t%200===0)M--;const P=free.slice(),m=[];for(let i=0;i<M;i++)m.push(P.splice(Math.floor(rnd()*P.length),1)[0]);last=m;if(prSolve(D.W,D.H,m,start))return m.sort((a,b)=>a-b)}return last.sort((a,b)=>a-b)}
/* ---- stato ---- */
function prS(){if(!S.pr)S.pr={dd:dToday(),n:0,wins:[0,0,0],best:[0,0,0],cr:0,g:null,gd:null,dl:0,dw:0,seen:0};const P=S.pr;if(P.dd!==dToday()){P.dd=dToday();P.n=0}if(P.gd&&P.gd.day!==dToday())P.gd=null;return P}
const prLeft=()=>Math.max(0,PR_MAX-prS().n),prDayOk=()=>prS().dl!==dToday(),prOpen=d=>d===0||prS().wins[d-1]>0||prS().wins[d]>0;
let prK='g';/* partita aperta: g = prato normale, gd = Prato del giorno */
const prG=()=>prS()[prK],prDf=g=>g.day?PR_DAY:PR_D[g.d];
/* le quattro guardiane: per ogni classe la prima della squadra, altrimenti la più forte, altrimenti l'eroina iniziale */
const PR_CL=[1,2,3,4];
function prTeam(){return PR_CL.map(c=>{const t=(S.team||[]).map(id=>HERO[id]).find(h=>h&&h.cls===c),o=HEROES.filter(h=>h.cls===c&&owned(h)).sort((a,b)=>(S.heroes[b.id].lv||0)-(S.heroes[a.id].lv||0))[0];return(t||o||HEROES.find(h=>h.cls===c)).id})}
function prNew(d,day){const D=day?PR_DAY:PR_D[d],g={d,m:null,o:[],f:[],h:[],hr:prTeam().map(id=>({id,ab:1,ok:1})),t:0};
 if(day){g.day=dToday();const r=seeded(g.day*7307+41),s=Math.floor(r()*D.W*D.H);g.m=prPlant(D,s,r);g.st=s}return g}
function prNum(g){const D=prDf(g),mi=new Set(g.m||[]);return prNb(D.W,D.H).map(L=>L.filter(q=>mi.has(q)).length)}
/* ---- Primula, la recluta ---- */
SPK.primula=prArt('pt_primula.jpg')?{n:'Primula',img:'pt_primula',side:'r'}:{n:'Primula',ph:'P',col:'#3fbf5c',side:'r'};
const PR_HERO={id:'primula',name:'Primula',el:'earth',cls:3,key:KEYS[3],r:4,chibi:'primulaChibi',card:'primulaCard',ch:'NT',need:0,ev:'dadi',evt:'Vinci il prato Difficile al Prato dei Goblin',join:'-',
 sk:{id:'arrows',n:'Semina di frecce',d:RC_SK.arrows[0],cd:RC_SK.arrows[1]},ps:{id:'regen',d:'Passiva «Linfa»: '+RC_PS.regen.replace('Passiva: ','')},
 bio:'Guardiana dei prati e fioraia di professione. Le sue frecce fioriscono dove si piantano, il che rende difficile restare arrabbiati con lei. Ha accolto i goblin nel suo prato perché russano a tempo e tengono lontane le talpe. L\'unica regola è non svegliarli. Nessuno la rispetta mai.',
 q:['Piano. Stanno dormendo.','Ogni freccia è un seme. Alcuni fanno male.','Se calpesti le margherite, me ne accorgo.']};
HEROES.push(PR_HERO);HERO.primula=PR_HERO;PR_HERO.rc=1;
RC_ART.primula={chibi:+prArt('spr_rc_primula.webp'),card:+prArt('hero_primulaCard.jpg'),sup:+prArt('sup_primula.jpg'),v1:+(prArt('v1_primulaCard.jpg')&&prArt('spr_rc_primula_v1.webp'))};
A.primulaChibi=prArt('spr_rc_primula.webp')?'img/spr_rc_primula.webp':rcPh('Primula',3,240,300);A.primulaCard=prArt('hero_primulaCard.jpg')?'img/hero_primulaCard.jpg':rcPh('Primula',3,480,720,1);
if(typeof HIMG==='object'){HIMG.primula=new Image();HIMG.primula.dataset.src=A.primulaChibi}
if(!S.heroes.primula)S.heroes.primula={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
addCard({id:'h:primula',t:'hero',r:7,n:'Primula',hero:'primula',img:A.primulaCard,pack:[],cat:'hero'});
if(RC_ART.primula.v1)addCard({id:'v:primula',t:'hero',r:9,n:'Primula · Variante 1',hero:'primula',img:v1Card(PR_HERO),pack:[],cat:'v1',fx:'v1'});
addCard({id:'m:pisolino',t:'boss',r:3,n:'Pisolino, il Goblin che dorme',img:prArt('pr_bestiario.jpg')?'img/pr_bestiario.jpg':'img/ill_goblin2.jpg',pack:[],ch:'NT',cat:'best'});
SUP.primula={n:'Primavera Improvvisa',k:'el',el:'earth',need:15,c:['#ff8ac8','#8dff7a'],p:'petal',d:'Riempi con 15 gemme verdi. Una tempesta di petali colpisce tutti (ATK ×4) e cura il 12%.'};
{const sd=supDo;supDo=async function(u){if(u.id!=='primula')return sd(u);if(typeof qEv==='function')qEv('sup');const a=u.atk*supAtkM()*4;u.lunge=1;shake=14;flash=1;
 alive().forEach(q=>{fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a,u.el),u.el,1);burst(q.x,q.y-q.h*.5,'#ff8ac8',14,4)});
 const v=Math.round(team.max*.12);team.hp=Math.min(team.max,team.hp+v);float(150,360,'+'+v,'#8dffb0',1);TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,'#8dff7a',10,4));await sleep(450)}}
/* ---- Set del Prato in Fiore (Arciere, Leggendario) ---- */
const PR_ITEM=(()=>{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),id=90300,it={id,g:5,cls:3,ev:'dadi',rare:0,k:'bow',atk:Math.round(P.a*EVSM),hp:0,price:Math.round(pwGold(c)*24/100)*100,n:'Arco dei Mille Fiori'};ITEM[id]=it;
 ABIL[id]={n:'Pioggia di petali',t:'a',fx:'volley',cd:4,v:1.8,d:"colpisce tutti i nemici con il 180% dell'ATK del portatore"};
 addCard({id:'i:'+id,t:'item',r:6,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'});return it})();
const PR_SETK='pr-3',PR_SET_ITEMS=[PR_ITEM];
{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),m=EVSM,n='del Prato in Fiore';
 SETS[PR_SETK]={key:PR_SETK,c,cls:3,t:3,n,wn:PR_ITEM.n,wk:'bow',ev:1,sab:{n:'Radici profonde',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};PR_ITEM.set=PR_SETK;
 GSET_SLOTS.slice(4).forEach((sl,i)=>{const id=90301+i,it={id,g:5,cls:3,ev:'dadi',rare:0,set:PR_SETK,k:sl,atk:sl==='gloves'?Math.round(P.a*m*.15):0,hp:Math.round(P.h*m*GHPF[sl]/10)*10,price:Math.round(pwGold(c)*12/100)*100,n:SET_PIECES[3][i]+' '+n};ITEM[id]=it;PR_SET_ITEMS.push(it);
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})}
/* busta del Casinò e negozio */
{const P=PACKS.find(x=>x.id==='casino');if(P)P.d='Rubina, Mulinello, Primula e le armi dei loro tre set';['h:primula','m:pisolino','i:90300'].forEach(id=>{const c=CARD[id];if(c&&!c.pack.includes('casino'))c.pack.push('casino')});
 const po=packOpenOk;packOpenOk=function(P){return P&&P.cas&&S.pr&&S.pr.wins.some(x=>x)?true:po(P)}}
const PR_COST={w:1200,p:500,copy:300,v1:900};
function prJoin(){const st=S.heroes.primula,ca=ensureC().cards;ca['h:primula']=(ca['h:primula']||0)+1;if(owned(PR_HERO))return'Primula: +1 copia';st.own=1;joinLv(PR_HERO);return'Primula si unisce alla squadra!'}
{const sl=ntShopList;ntShopList=function(){const L=sl(),ca=ensureC().cards,img=u=>`<span class="ntsart" style="background-image:url(${u})"></span>`;
 PR_SET_ITEMS.forEach(it=>L.push({id:'i'+it.id,n:it.n,art:itemArt(it),c:it.id===PR_ITEM.id?PR_COST.w:PR_COST.p,pr:1,sub:(it.atk?'ATK +'+it.atk:'HP +'+it.hp)+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),go:()=>grant(CARD['i:'+it.id])}));
 L.push({id:'prcopy',n:owned(PR_HERO)?'Primula · copia':'Primula',img:A.primulaCard,art:img(A.primulaCard),c:PR_COST.copy,pr:1,card:'h:primula',sub:owned(PR_HERO)?'+1 copia per salire di rango':'si unisce alla squadra',go:()=>prJoin()});
 if(CARD['v:primula'])L.push({id:'prv1',n:'Primula · Variante 1',img:CARD['v:primula'].img,art:img(CARD['v:primula'].img),c:PR_COST.v1,pr:1,card:'v:primula',done:(ca['v:primula']||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('v:primula')});return L}}
/* ---- premi ---- */
const prPiece=()=>{const it=PR_SET_ITEMS[Math.random()*PR_SET_ITEMS.length|0],s=1+(Math.random()*3|0),gr=grant(CARD['i:'+it.id]),x=S.inv[S.inv.length-1];if(x&&x.id===it.id)x.s=s;return{t:it.n+' '+RK[s].k,card:CARD['i:'+it.id],isNew:gr.isNew}};
function prGift(){const L=[prPiece];if(owned(PR_HERO)){L.push(()=>{const s=1+(Math.random()*3|0),a=rkCounts(PR_HERO,'h');rkSet(PR_HERO,'h',s,a[s]+1);return{t:'Primula '+RK[s].k,card:CARD['h:primula'],isNew:false}});
  if(CARD['v:primula']&&!(ensureC().cards['v:primula']>0))L.push(()=>{const g=cosGrant('v:primula');return{t:'Primula · Variante 1',card:CARD['v:primula'],isNew:g.isNew}})}return L[Math.random()*L.length|0]()}
/* chiude la partita vinta: stelle, premi, petalo della corona; restituisce cosa mostrare */
function prWin(g){const P=prS(),D=prDf(g),err=g.h.filter(x=>!x[1]).length,R={err,st:err===0?3:err===1?2:1,rws:[],cards:[],day:!!g.day,t:Math.round(g.t),pay:false,cr0:P.cr,D};
 if(g.day){P.dw++;R.pay=true}else{const b=P.best[g.d];R.rec=!b||R.t<b;if(R.rec)P.best[g.d]=R.t;P.wins[g.d]++;if(P.n<PR_MAX){P.n++;R.pay=true}if(g.d===1&&P.wins[1]===1)R.open=2;if(g.d===0&&P.wins[0]===1)R.open=1}
 if(R.pay){R.rws.push({k:'fic',v:D.fi+(err?0:D.cl)},{k:'dia',v:D.di});if(g.day)R.rws.push({k:'hg',v:1});P.cr++;if(P.cr>=PR_CR){P.cr=0;R.gift=1;R.cards.push(prGift())}}
 if(!g.day&&g.d===2&&P.wins[2]===1){R.join=1;const nw=!owned(PR_HERO);R.cards.unshift({t:prJoin(),card:CARD['h:primula'],isNew:nw},prPiece())}
 P[prK]=null;save();return R}
/* ---- disegni: fiori, ciuffi d'erba, bandierina (SVG nelle variabili CSS, una volta sola) ---- */
{const U=(b,v='0 0 60 60')=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${v}'>${b}</svg>`)}")`,R=document.documentElement.style;
 const pet=(n,c,c2,rx,ry,d)=>[...Array(n)].map((_,i)=>`<ellipse cx='30' cy='${30-d}' rx='${rx}' ry='${ry}' fill='${i%2?c:c2}' stroke='#0002' transform='rotate(${i*360/n} 30 30)'/>`).join('');
 const F=[pet(9,'#fff','#f0f4ff',5,11,13)+"<circle cx='30' cy='30' r='7.5' fill='#ffc81a' stroke='#c8860a' stroke-width='1.5'/>",pet(5,'#ff6a9a','#ff8ab4',10,12,11)+"<circle cx='30' cy='30' r='6' fill='#ffe88a'/>",
  pet(6,'#a06aff','#b98aff',8,12,11)+"<circle cx='30' cy='30' r='6' fill='#ffd21a'/>",pet(12,'#ffb81a','#ffd23a',4.5,12,14)+"<circle cx='30' cy='30' r='9' fill='#6a3a12'/>",
  pet(4,'#ff3a2a','#ff5a3a',13,12,10)+"<circle cx='30' cy='30' r='6' fill='#2a1210'/>",pet(5,'#5ab8ff','#7accff',8,11,11)+"<circle cx='30' cy='30' r='5' fill='#fff3b8'/>"];
 F.forEach((b,i)=>R.setProperty('--pf'+i,prArt('pr_fiore'+(i+1)+'.webp')?`url(img/pr_fiore${i+1}.webp)`:U(b)));
 const bl=(x,h,b,c)=>`<path d='M${x-3} 60Q${x-1} ${60-h*.5} ${x+b} ${60-h}Q${x+3} ${60-h*.45} ${x+4} 60z' fill='${c}'/>`;
 [[[10,20,-5],[18,30,2],[27,22,6],[38,32,-4],[47,24,5]],[[8,24,4],[20,18,-6],[30,34,3],[42,22,-3],[52,28,6]],[[14,28,-3],[24,20,5],[34,26,-6],[44,34,4]]].forEach((L,i)=>R.setProperty('--pe'+i,U(L.map(([x,h,b],j)=>bl(x,h,b,j%2?'#b6f06a':'#3f9a2a')).join(''))));
 R.setProperty('--pfl',prArt('pr_ico_bandiera.webp')?'url(img/pr_ico_bandiera.webp)':U("<path d='M19 8h5v46h-5z' fill='#8a5a2a' stroke='#3a220c' stroke-width='2'/><circle cx='21.500' cy='8' r='4' fill='#ffd23a' stroke='#7a4a06' stroke-width='1.500'/><path d='M24 12c9-5 14 5 27 0-3 7-3 11 0 18-13 5-18-5-27 0z' fill='#e8263a' stroke='#6a0a14' stroke-width='2' stroke-linejoin='round'/><path d='M27 16c7-3 11 3 18 1' stroke='#ff9aa4' stroke-width='2.500' fill='none' stroke-linecap='round'/>"));
 /* goblin: testa addormentata con berretto da notte e testa sveglia */
 const gh=(eyes,mouth,cap)=>`<g stroke='#17380f' stroke-width='3.500' stroke-linejoin='round'><path d='M24 52C10 50 2 38 1 24c12 2 22 8 28 18z' fill='#6cc23e'/><path d='M76 52c14-2 22-14 23-28-12 2-22 8-28 18z' fill='#6cc23e'/><path d='M20 46C14 43 9 37 7 31c7 2 12 6 16 11z' fill='#ff9ab0' stroke='none'/><path d='M80 46c6-3 11-9 13-15-7 2-12 6-16 11z' fill='#ff9ab0' stroke='none'/><path d='M50 26c20 0 31 13 31 31S68 91 50 91 19 75 19 57s11-31 31-31z' fill='#86d84e'/></g><path d='M27 50c4-12 14-18 26-18' stroke='#c8f79a' stroke-width='5' stroke-linecap='round' fill='none' opacity='.8'/>${eyes}<path d='M43 58c0-6 14-6 14 0 3 9-1 13-7 13s-10-4-7-13z' fill='#5fae34' stroke='#17380f' stroke-width='3'/>${mouth}${cap}`;
 const gs=gh("<path d='M26 54q7 7 14 0M60 54q7 7 14 0' stroke='#17380f' stroke-width='4' stroke-linecap='round' fill='none'/>","<path d='M42 79q8 5 16 0' stroke='#17380f' stroke-width='3.500' stroke-linecap='round' fill='none'/>","<path d='M22 38C26 14 48 4 72 10c14 4 22 14 20 26-6-6-12-8-18-8 4 4 5 7 5 11C60 28 40 28 22 38z' fill='#7a5af0' stroke='#24125a' stroke-width='3.500' stroke-linejoin='round'/><path d='M20 40c18-13 42-13 60 0' stroke='#fff' stroke-width='8' stroke-linecap='round' fill='none'/><circle cx='91' cy='38' r='7.500' fill='#ffe27a' stroke='#7a4a06' stroke-width='3'/>");
 const ga=gh("<g stroke='#17380f' stroke-width='3'><circle cx='33' cy='51' r='11' fill='#ffe83a'/><circle cx='67' cy='51' r='11' fill='#ffe83a'/></g><circle cx='35' cy='52' r='4.500' fill='#14200c'/><circle cx='65' cy='52' r='4.500' fill='#14200c'/><path d='M20 38l18 5M80 38l-18 5' stroke='#17380f' stroke-width='5' stroke-linecap='round'/>","<path d='M31 74c10 5 28 5 38 0-2 11-9 15-19 15s-17-4-19-15z' fill='#7a1420' stroke='#17380f' stroke-width='3' stroke-linejoin='round'/><path d='M37 77l4 7 4-6zM63 77l-4 7-4-6z' fill='#fff'/>","");
 R.setProperty('--pgs',prArt('pr_goblin_dorme.webp')?'url(img/pr_goblin_dorme.webp)':U(gs,'0 0 100 96'));R.setProperty('--pgo',prArt('pr_goblin.webp')?'url(img/pr_goblin.webp)':U(ga,'0 0 100 96'));
 ['#ffc23a','#ff8ac0','#7accff','#ffffff'].forEach((c,i)=>R.setProperty('--pb'+i,U(`<g fill='${c}' stroke='#2a1a30' stroke-width='2' stroke-linejoin='round'><path d='M29 26C22 6 4 4 4 18c0 10 10 14 24 12zM31 26C38 6 56 4 56 18c0 10-10 14-24 12z'/><path d='M28 30C14 32 10 48 20 50c7 1 9-10 9-18zM32 30c14 2 18 18 8 20-7 1-9-10-9-18z'/></g><path d='M30 20v26' stroke='#2a1a30' stroke-width='4' stroke-linecap='round'/>`)))}
const PR_AB={1:{n:'Carica',d:'Tocca una casella: la apre senza rischi',tg:1},2:{n:'Visione',d:'Tocca il centro: rivela 7 caselle',tg:1},3:{n:'Freccia',d:'Apre una casella sicura'},4:{n:'Fiuto',d:'Segna un goblin sicuro'}};
const PR_ABI={1:'<path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z"/>',2:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.500" fill="#0006"/>',3:'<path d="M21 3l-7 1 2.300 2.300L5 17.600 3 17l-1 1 3.500 1L6.500 22l1-1-.5-2L18 8l2 2z"/>',4:'<path d="M3 13c0-6 4-9 9-9s9 3 9 9c-3 0-5 1-6.500 3L12 19l-2.500-3C8 14 6 13 3 13z"/><circle cx="9" cy="10.500" r="1.500" fill="#0008"/><circle cx="15" cy="10.500" r="1.500" fill="#0008"/>'};
const prIc=c=>`<svg class="pric" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${PR_ABI[c]}</svg>`;
/* ---- Primula commenta ---- */
const PR_SAY={wake:['L\'hai svegliato! Era al terzo sogno.','Chiedi scusa al goblin. Con una carota.','Ssst! Piano con quei piedi.'],big:['Guarda che fioritura!','Ecco, questo è giardinaggio.','Le api ringraziano.'],
 near:['Ci siamo quasi. Non correre.','Manca poco. I goblin non sospettano nulla.'],abil:['Così si fa.','Brava. Fallo di nuovo. Ah no, non puoi.'],last:['È rimasta solo una di voi. Respira.']};
function prSay(k){const w=document.querySelector('.prw');if(!w)return;let b=w.querySelector('.ntsay');if(!b){b=document.createElement('div');b.className='ntsay prsay';w.appendChild(b)}const L=PR_SAY[k];
 b.innerHTML=`<i style="background-image:url(${prArt('pt_primula.jpg')?'img/pt_primula.jpg':A.primulaChibi})"></i><p><b>Primula</b>${esc(L[Math.random()*L.length|0])}</p>`;const bd=w.querySelector('.prb');if(bd)b.style.top=Math.max(52,bd.offsetTop-80)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');clearTimeout(prSay.h);prSay.h=setTimeout(()=>b.classList.remove('on'),2600)}
/* ---- petali e scintille: una tela sopra il prato, ferma quando non serve ---- */
const prPt=[];let prRun=0;
function prPetals(x,y,n,o={}){const q=matchMedia('(prefers-reduced-motion:reduce)').matches;if(q)return;const C=o.c||['#ff9ac8','#ffd0e4','#fff','#ffe27a','#b98aff'];for(let i=0;i<n&&prPt.length<260;i++){const a=Math.random()*6.28,v=(o.v||3)*(.4+Math.random());prPt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||1.5),r:Math.random()*6,w:(Math.random()-.5)*.3,s:(o.s||5)*(.6+Math.random()*.8),l:1,d:(o.d||.012)*(.7+Math.random()*.6),c:C[Math.random()*C.length|0],k:o.k||0})}prTick()}
function prTick(){if(prRun)return;prRun=1;const f=()=>{const cv=$('prCv');if(!cv||!prPt.length){prRun=0;if(cv)cv.getContext('2d').clearRect(0,0,cv.width,cv.height);if(!cv)prPt.length=0;return}
 const x=cv.getContext('2d'),k=cv.width/cv.clientWidth;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,cv.clientWidth,cv.clientHeight);
 for(let i=prPt.length-1;i>=0;i--){const p=prPt[i];p.x+=p.vx+Math.sin(p.r)*.5;p.y+=p.vy;p.vy+=p.k?.02:.07;p.vx*=.985;if(p.vy>2)p.vy=2;p.r+=p.w;p.l-=p.d;if(p.l<=0||p.y>cv.clientHeight+20){prPt.splice(i,1);continue}
  x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.min(1,p.l*1.6);x.fillStyle=p.c;x.beginPath();if(p.k){x.arc(0,0,p.s*.5,0,7)}else x.ellipse(0,0,p.s,p.s*.5*Math.abs(Math.cos(p.r*1.3))+1,0,0,7);x.fill();x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---- schermata di scelta ---- */
const prT=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
const prCrown=(n,add)=>`<span class="prcr" aria-label="Corona di fiori: ${n} petali su ${PR_CR}">${[...Array(PR_CR)].map((_,i)=>`<i class="${i<n?'on':''}${add&&i===n-1?' new':''}" style="background-image:var(--pf${i})"></i>`).join('')}</span>`;
const prBg=()=>prArt('pr_sfondo.jpg')?'img/pr_sfondo.jpg':'img/bg_c04.jpg';
const prTtl=()=>prArt('pr_titolo.webp')?'<h2 class="ntttl logo"><img src="img/pr_titolo.webp" alt="Il Prato dei Goblin"></h2>':'<h2 class="ntttl prtt"><span>Il Prato dei Goblin</span></h2>';
const prAmb=()=>`<div class="pramb" aria-hidden="true"><s></s>${[0,1,2,3].map(i=>`<i style="--q:${i}"><u style="background-image:var(--pb${i})"></u></i>`).join('')}</div>`;
function prHome(){const P=prS(),ov=$('pkov'),dg=prDayOk(),L=prLeft();ov.onclick=ov.onpointerdown=ov.onpointerup=null;prStop();
 const mini=D=>`<span class="prmini" style="--n:${D.W}">${[...Array(25)].map((_,i)=>`<i style="--k:${i};${[2,5,9,12,16,18].includes((i+D.M)%25)?`--b:var(--pf${(i+D.M)%6})`:''}"></i>`).join('')}</span>`;
 const card=(D,i)=>{const ok=prOpen(i),run=P.g&&P.g.d===i;return`<button type="button" class="prcd${ok?'':' lk'}" data-d="${i}" style="--c:${D.c};--i:${i}">${mini(D)}<span class="prct"><b>${D.n}</b><small>${ok?esc(D.s):`Vinci prima su ${PR_D[i-1].n}`}</small><span class="prcp"><u>${D.W*D.H} caselle</u><u>${D.M} goblin</u>${P.best[i]?`<u class="r">record ${prT(P.best[i])}</u>`:''}</span></span><span class="prcv">${ok?`<b>${ntI('fic')}${D.fi}</b><b>${ntI('dia')}${D.di}</b>`:arnImg('lucchetto')||'🔒'}${run?'<em>Continua</em>':''}</span></button>`};
 ov.innerHTML=`<div class="ntw prw home" style="--bg:url(${prBg()})">${prAmb()}<div class="nth"><div class="ntlanci"><i>${ntI('fic')}</i><b>${ntS().fi||0}</b><small>fiches</small></div>${prTtl()}<button type="button" class="ntclose" id="prX" aria-label="Chiudi">✕</button></div>
 <div class="prhm"><div class="prhero"><i class="prhg"></i><p>Trova tutti i goblin addormentati senza svegliarli. I numeri dicono quanti ne dormono accanto.</p></div>
 <div class="prcrw"><div><b>Corona di fiori</b><small>${PR_CR-P.cr===1?'Manca un petalo':'Mancano '+(PR_CR-P.cr)+' petali'} al dono: carte di Primula o pezzi del suo set</small></div>${prCrown(P.cr)}</div>
 <button type="button" class="prcd day${dg?'':' dn'}" id="prDay" style="--c:${PR_DAY.c};--i:0"><span class="prsun"></span><span class="prct"><b>${PR_DAY.n}</b><small>${dg?(P.gd?'Partita in corso':PR_DAY.s):'Fatto. Il prossimo tra '+qLeft()}</small></span><span class="prcv"><b>${ntI('fic')}${PR_DAY.fi}</b><b>${ntI('dia')}${PR_DAY.di}</b>${P.gd?'<em>Continua</em>':''}</span></button>
 <div class="prlf"><b>${L?`Vittorie con premio oggi: ${L===1?'ancora 1':'ancora '+L}`:'Premi di oggi già presi'}</b><small>${L?'poi si gioca per il record':'Puoi continuare a giocare per il record'}</small></div>
 ${PR_D.map(card).join('')}</div>
 <div class="ntfoot prft"><button type="button" class="ntbig info" id="prRl"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button><button type="button" class="ntbig gold" id="prSh"><i>${ntI('fic')}</i><span><b>Negozio</b><small>Set del Prato in Fiore</small></span></button></div></div>`;
 ov.classList.add('on');$('prX').onclick=casOpen;$('prRl').onclick=()=>prRules(prHome);$('prSh').onclick=()=>{ntShopBack=prHome;ntShop()};
 $('prDay').onclick=()=>{if(!prDayOk()){toast('Prato del giorno già giocato: torna domani');return}prK='gd';if(!P.gd){P.gd=prNew(1,1);save()}prPlay(1)};
 ov.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;if(!prOpen(d)){toast('Vinci prima su '+PR_D[d-1].n);return}prK='g';
  const go=()=>{P.g=prNew(d);save();prPlay(1)};if(P.g&&P.g.d===d)return prPlay(1);if(P.g&&P.g.m){prAsk('Hai un prato '+PR_D[P.g.d].n+' in corso. Vuoi lasciarlo e cominciarne uno nuovo?','Comincia',go);return}go()})}
function prAsk(t,y,go){$('modalBox').innerHTML=`<h2>Il Prato dei Goblin</h2><p>${esc(t)}</p><div class="row2"><button type="button" class="btn2" id="prNo">Annulla</button><button type="button" class="btn" id="prSi">${y}</button></div>`;$('modal').classList.add('on');$('prNo').onclick=closeModal;$('prSi').onclick=()=>{closeModal();go()}}
/* ---- partita ---- */
let prMode='dig',prAim=0,prBusy=false,prTm=0;
const prStop=()=>{clearInterval(prTm);prTm=0};
const prWait=ms=>new Promise(r=>setTimeout(r,window.__NTFAST?0:ms));
const prHash=c=>(c*2654435761>>>0)%997;
function prPlay(intro){const g=prG(),ov=$('pkov');if(!g)return prHome();const D=prDf(g);prMode='dig';prAim=0;prBusy=false;prStop();ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 const cells=[...Array(D.W*D.H)].map((_,c)=>{const x=c%D.W,y=(c-x)/D.W,h=prHash(c+D.M);return`<button type="button" class="prc" data-c="${c}" style="--x:${x+(y%2?.5:0)};--y:${y};--k:${x+y};--h:${h%9};--fl:var(--pf${h%6});--gr:var(--pe${h%3})"><i class="e"></i><i class="w"></i><b></b><i class="g v${h%4}"></i></button>`}).join('');
 ov.innerHTML=`<div class="ntw prw play" style="--bg:url(${prBg()});--dc:${D.c}">${prAmb()}<div class="nth"><button type="button" class="ntclose" id="prBk" aria-label="Indietro">‹</button>
  <div class="prhd"><b>${D.n}</b><span class="prpg"><i id="prPg"></i></span></div><div class="prcn"><i></i><b id="prGn">0</b></div><div class="prcn tm"><b id="prTi">0:00</b></div></div>
 <div class="prvw" id="prVw"><div class="prb${intro?' in':''}" id="prB" style="--W:${D.W};--H:${D.H}">${cells}</div></div>
 <p class="ntmsg prms" id="prMs" aria-live="polite"></p>
 <div class="prhr">${g.hr.map((h,i)=>{const H=HERO[h.id];return`<button type="button" class="prh" data-h="${i}" style="--c:${CLSC[H.cls]}"><span class="prhi" style="background-image:url('${heroChibi(H)}')"></span><i class="prht"></i><span class="pra">${prIc(H.cls)}${PR_AB[H.cls].n}</span></button>`}).join('')}</div>
 <div class="prtl"><button type="button" class="ntbig" id="prDg" data-m="dig"><i class="prsh"></i><span><b>Scopri</b><small>apri l'erba</small></span></button><button type="button" class="ntbig" id="prFl" data-m="flag"><i class="prfg"></i><span><b>Bandierina</b><small>o tieni premuto</small></span></button><button type="button" class="ntbig info" id="prRl" aria-label="Regole"><i>${ntI('rules')}</i></button></div>
 <canvas id="prCv" aria-hidden="true"></canvas></div>`;ov.classList.add('on');
 $('prBk').onclick=()=>{if(!prBusy)prHome()};$('prRl').onclick=()=>{if(!prBusy)prRules(()=>prPlay())};ov.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{prMode=b.dataset.m;prAim=0;prUpd()});ov.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>prAbil(+b.dataset.h));
 prUpd();prFit();prTouch();if(intro)setTimeout(()=>{const b=$('prB');if(b)b.classList.remove('in')},900);
 if(g.day&&!g.o.length&&g.st!=null)setTimeout(()=>{if(prG()===g&&$('prB'))prDig(g.st)},window.__NTFAST?0:900);
 let last=Date.now();prTm=setInterval(()=>{const e=$('prTi'),n=Date.now(),dt=(n-last)/1000;last=n;if(!e){prStop();return}if(!g.m||!g.o.length||document.hidden||prBusy||prG()!==g||!$('pkov').classList.contains('on'))return;g.t+=Math.min(dt,2);e.textContent=prT(g.t);if(++prPlay.sv%15===0)save()},500)}
prPlay.sv=0;
/* misura delle caselle: riempie lo spazio che c'è, in larghezza o in altezza */
function prFit(){const v=$('prVw'),b=$('prB'),cv=$('prCv'),g=prG();if(!v||!b||!g)return;const D=prDf(g),w=Math.min((v.clientWidth-4)/(D.W+.5),(v.clientHeight-14)/((D.H-1)*.866+1.155),58);b.style.setProperty('--w',w.toFixed(2)+'px');const r=Math.min(2,devicePixelRatio||1),W=cv.parentElement;cv.width=W.clientWidth*r;cv.height=W.clientHeight*r}
addEventListener('resize',()=>{if($('prVw'))prFit()});
/* tocco = scopri (o bandierina), pressione lunga = bandierina */
function prTouch(){const b=$('prB');let c=null,x=0,y=0,h=0,done=false;const cell=e=>{const t=e.target.closest('.prc');return t?+t.dataset.c:null};
 b.oncontextmenu=e=>e.preventDefault();b.onpointerdown=e=>{c=cell(e);x=e.clientX;y=e.clientY;done=false;clearTimeout(h);if(c!=null&&!prAim)h=setTimeout(()=>{done=true;prFlag(c)},340)};
 b.onpointermove=e=>{if(c!=null&&Math.hypot(e.clientX-x,e.clientY-y)>14){clearTimeout(h);c=null}};b.onpointercancel=()=>{clearTimeout(h);c=null};b.onpointerup=()=>clearTimeout(h);
 b.onclick=e=>{const k=cell(e);if(k==null||done||(e.detail&&c==null)){done=false;return}prTap(k)}}
const prAt=c=>{const e=document.querySelector(`.prc[data-c="${c}"]`),w=document.querySelector('.prw');if(!e||!w)return[0,0];const r=e.getBoundingClientRect(),q=w.getBoundingClientRect();return[r.left-q.left+r.width/2,r.top-q.top+r.height/2]};
function prUpd(msg){const g=prG(),b=$('prB');if(!g||!b)return;const D=prDf(g),num=prNum(g),O=new Set(g.o),F=new Set(g.f),H=new Map(g.h),tot=D.W*D.H-(g.m?g.m.length:D.M),p=g.o.length/tot;
 [...b.children].forEach((e,c)=>{const o=O.has(c),h=H.has(c),f=F.has(c),n=num[c];e.className='prc'+(o?' o'+(n?' n n'+n:' z'):'')+(h?' h':'')+(f?' f':'');const t=o&&n?String(n):'';if(e.children[2].textContent!==t)e.children[2].textContent=t;
  e.setAttribute('aria-label',`Riga ${(c-c%D.W)/D.W+1}, casella ${c%D.W+1}: ${h?'goblin trovato':o?(n?n+' goblin vicini':'fiore'):f?'bandierina':'erba'}`)});
 $('prGn').textContent=p>=1?0:Math.max(0,(g.m?g.m.length:D.M)-g.f.length-g.h.length);$('prPg').style.transform=`scaleX(${p})`;$('prTi').textContent=prT(g.t);document.querySelector('.prw').style.setProperty('--p',p.toFixed(3));
 b.classList.toggle('aim',!!prAim);document.querySelectorAll('[data-m]').forEach(e=>{const on=!prAim&&e.dataset.m===prMode;e.classList.toggle('gold',on);e.classList.toggle('ghost',!on);e.setAttribute('aria-pressed',on)});
 document.querySelectorAll('.prh').forEach((e,i)=>{const h=g.hr[i],c=HERO[h.id].cls;e.className='prh'+(h.ok?'':' ko')+(h.ab&&h.ok?'':' us')+(prAim===i+1?' on':'');e.setAttribute('aria-label',`${HERO[h.id].name}: ${h.ok?'in guardia':'si riposa'}. ${PR_AB[c].n}: ${h.ab&&h.ok?PR_AB[c].d:'già usata'}`)});
 $('prMs').textContent=msg||(prAim?PR_AB[HERO[g.hr[prAim-1].id].cls].d:!g.o.length?'Tocca una casella: la prima è sempre sicura':prMode==='flag'?'Tocca dove pensi che dorma un goblin':g.hr.every(h=>!h.ok)?'Nessuna guardiana in piedi: un altro errore e si perde':'Un tocco apre, tenendo premuto segni un goblin')}
function prTap(c){const g=prG();if(!g||prBusy)return;if(prAim)return prAimed(c);const o=g.o.includes(c);
 if(o)return prChord(c);if(prMode==='flag')return prFlag(c);if(g.f.includes(c)){toast('C\'è una bandierina: toglila prima di aprire');return}if(g.h.some(x=>x[0]===c))return;prDig(c)}
function prFlag(c){const g=prG();if(!g||prBusy||g.o.includes(c)||g.h.some(x=>x[0]===c))return;const i=g.f.indexOf(c);if(i>=0)g.f.splice(i,1);else{g.f.push(c);prPetals(...prAt(c),5,{v:2,s:3.5});if(g.m&&g.m.includes(c)&&!(g.fs=g.fs||[]).includes(c)){g.fs.push(c);prEv('pr_flag')}}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}save();prUpd()}
const prEv=(k,n=1)=>{if(typeof qEv==='function'&&n>0)qEv(k,n)};
/* numero già soddisfatto dalle bandierine: apre il resto intorno */
function prChord(c){const g=prG(),D=prDf(g),n=prNum(g)[c];if(!n)return;const N=prNb(D.W,D.H)[c],f=N.filter(q=>g.f.includes(q)||g.h.some(x=>x[0]===q)).length,L=N.filter(q=>!g.o.includes(q)&&!g.f.includes(q)&&!g.h.some(x=>x[0]===q));if(!L.length)return;
 if(f!==n){N.forEach(q=>{const e=document.querySelector(`.prc[data-c="${q}"]`);if(e&&!e.classList.contains('o')){e.classList.remove('hl');void e.offsetWidth;e.classList.add('hl')}});prUpd(`Qui attorno ${n===1?'dorme 1 goblin':'dormono '+n+' goblin'}`);return}
 const m=L.find(q=>g.m.includes(q));prDig(m!=null?m:L[0],m!=null?null:L.slice(1))}
/* apre una casella (e quelle in più): onda di fiori oppure goblin sveglio */
async function prDig(c,more,safe){const g=prG();if(!g)return;const D=prDf(g);if(!g.m){g.m=prPlant(D,c);g.f=[]}
 if(g.m.includes(c)){if(safe){g.h.push([c,1]);g.f=g.f.filter(q=>q!==c);save();prPop(c);prUpd('Goblin trovato, senza svegliarlo');return prEnd()}return prWake(c)}
 const op=new Set(g.o),num=prNum(g),N=prNb(D.W,D.H),hs=new Set(g.h.map(x=>x[0]));let L=[];[c,...(more||[])].forEach(q=>{L=L.concat(prFlood(N,num,op,q,hs))});if(!L.length)return prUpd();
 g.o=[...op];g.f=g.f.filter(q=>!op.has(q));save();prEv('pr_open',L.length);const b=$('prB');if(b)L.forEach(([q,d])=>{const e=b.children[q];e.style.setProperty('--d',(d*55)+'ms');e.classList.add('op')});prUpd();
 if(L.length>6){L.filter((_,i)=>i%2===0).slice(0,26).forEach(([q,d])=>setTimeout(()=>{if(prG()===g||!prG())prPetals(...prAt(q),4,{v:2.4,s:4.5})},d*55));if(L.length>18&&g.o.length>L.length)prSay('big')}else prPetals(...prAt(c),6,{v:2,s:4});
 return prEnd()}
/* il goblin salta fuori dall'erba */
function prPop(c,big){const e=document.querySelector(`.prc[data-c="${c}"]`);if(!e)return;e.classList.add('h','pop');prPetals(...prAt(c),big?22:10,{v:big?5:3,c:['#8ad04a','#4a9a2a','#c8f07a','#ffe27a'],s:5})}
/* striscia di scena con l'eroina */
async function prScene(h,t){const w=document.querySelector('.prw');if(!w)return;const H=HERO[h],s=document.createElement('div');s.className='prsc';s.style.setProperty('--c',CLSC[H.cls]);s.innerHTML=`<span style="background-image:url('${A[H.card]}')"></span><b>${esc(t)}<small>${esc(H.name)}</small></b>`;w.appendChild(s);await prWait(760);s.remove()}
/* l'eroina corre dalla sua carta alla casella */
async function prRun2(i,c,k){const g=prG(),w=document.querySelector('.prw'),a=document.querySelector(`.prh[data-h="${i}"]`);if(!w||!a)return;const q=w.getBoundingClientRect(),r=a.getBoundingClientRect(),[x,y]=prAt(c),H=HERO[g.hr[i].id],e=document.createElement('i');e.className='prrn '+(k||'');e.style.cssText=`left:${r.left-q.left+r.width/2}px;top:${r.top-q.top+r.height/2}px;--c:${CLSC[H.cls]}`;if(k!=='ar')e.style.backgroundImage=`url('${heroChibi(H)}')`;
 const dx=x-(r.left-q.left+r.width/2),dy=y-(r.top-q.top+r.height/2);if(k==='ar')e.style.setProperty('--r',Math.atan2(dy,dx)+'rad');w.appendChild(e);void e.offsetWidth;e.style.setProperty('--dx',dx+'px');e.style.setProperty('--dy',dy+'px');e.classList.add('go');await prWait(k==='ar'?330:430);const z=document.createElement('i');z.className='prhit';z.style.cssText=`left:${x}px;top:${y}px;--c:${CLSC[H.cls]}`;w.appendChild(z);setTimeout(()=>{e.remove();z.remove()},420)}
async function prWake(c){const g=prG();prBusy=true;g.f=g.f.filter(q=>q!==c);const w=document.querySelector('.prw');prPop(c,1);w.classList.add('shk');try{navigator.vibrate&&navigator.vibrate([40,40,80])}catch(e){}setTimeout(()=>w.classList.remove('shk'),450);
 /* accorre chi ha già usato l'abilità, poi le altre in ordine */
 let i=g.hr.findIndex(h=>h.ok&&!h.ab);if(i<0)i=g.hr.findIndex(h=>h.ok);
 if(i<0){g.h.push([c,0]);save();prUpd('Il goblin ha dato la sveglia a tutti!');await prWait(700);return prLose()}
 prUpd(HERO[g.hr[i].id].name+' accorre!');await prWait(420);await prRun2(i,c);{const e=document.querySelector(`.prc[data-c="${c}"]`);if(e)e.classList.remove('pop')}g.hr[i].ok=0;g.h.push([c,0]);save();prBusy=false;prUpd(`${HERO[g.hr[i].id].name} riaddormenta il goblin e si riposa`);prSay(g.hr.filter(h=>h.ok).length===1?'last':'wake');return prEnd()}
/* ---- abilità ---- */
function prAbil(i){const g=prG(),h=g.hr[i],c=HERO[h.id].cls;if(prBusy)return;if(prAim===i+1){prAim=0;prUpd();return}if(!h.ok){toast(HERO[h.id].name+' si sta riposando');return}if(!h.ab){toast(PR_AB[c].n+': già usata in questo prato');return}
 if(!g.o.length){toast('Prima apri una casella');return}if(PR_AB[c].tg){prAim=i+1;prUpd();return}prAuto(i,c)}
const prEdge=(g,L)=>{const N=prNb(prDf(g).W,prDf(g).H),E=L.filter(c=>N[c].some(q=>g.o.includes(q))),P=E.length?E:L;return P[Math.random()*P.length|0]};
async function prAuto(i,cls){const g=prG(),h=g.hr[i],D=prDf(g),all=[...Array(D.W*D.H).keys()].filter(c=>!g.o.includes(c)&&!g.h.some(x=>x[0]===c)),L=all.filter(c=>cls===3?!g.m.includes(c):g.m.includes(c)&&!g.f.includes(c));if(!L.length){toast('Non serve più: i goblin sono tutti segnati');return}
 const c=prEdge(g,L);prBusy=true;h.ab=0;prEv('pr_ab');save();prUpd();await prScene(h.id,PR_AB[cls].n+'!');
 if(cls===3){g.f=g.f.filter(q=>q!==c);await prRun2(i,c,'ar');prBusy=false;await prDig(c)}else{await prRun2(i,c);g.f.push(c);save();prBusy=false;prUpd('Fiuto infallibile: qui dorme un goblin');prPetals(...prAt(c),14,{c:['#ffd23a','#fff'],k:1})}prSay('abil')}
async function prAimed(c){const g=prG(),i=prAim-1,h=g.hr[i],cls=HERO[h.id].cls,D=prDf(g),shut=q=>!g.o.includes(q)&&!g.h.some(x=>x[0]===q);const Z=cls===2?[c,...prNb(D.W,D.H)[c]].filter(shut):[c].filter(shut);if(!Z.length){toast('Scegli una zona ancora coperta');return}
 prAim=0;prBusy=true;h.ab=0;prEv('pr_ab');save();prUpd();await prScene(h.id,PR_AB[cls].n+'!');
 if(cls===1){await prRun2(i,c);g.f=g.f.filter(q=>q!==c);prBusy=false;await prDig(c,null,1)}
 else{const w=document.querySelector('.prw'),[x,y]=prAt(c),e=document.createElement('i');e.className='prwv';e.style.cssText=`left:${x}px;top:${y}px`;w.appendChild(e);setTimeout(()=>e.remove(),900);prPetals(x,y,30,{c:['#8ad8ff','#fff','#3a7bff'],k:1,v:4});await prWait(380);
  Z.forEach(q=>{if(g.m.includes(q)){if(!g.f.includes(q))g.f.push(q)}else g.f=g.f.filter(z=>z!==q)});save();prBusy=false;const S_=Z.filter(q=>!g.m.includes(q));if(S_.length)await prDig(S_[0],S_.slice(1));else prUpd('Qui dormono solo goblin: segnati tutti')}prSay('abil')}
/* ---- fine ---- */
async function prEnd(){const g=prG();if(!g||!g.m)return;const D=prDf(g),left=D.W*D.H-g.m.length-g.o.length;if(left>0){if(left<=6&&!g.nr){g.nr=1;prSay('near')}return}
 prBusy=true;prStop();const w=document.querySelector('.prw'),b=$('prB');prUpd('Il prato è fiorito!');w.classList.add('win');const R=prWin(g);prEv('pr_win');if(!R.err)prEv('pr_clean');
 /* i goblin si alzano uno a uno con la corona di fiori, poi piovono petali */
 const G=g.m.slice().sort((a,z)=>a-z);for(const c of G){const e=b&&b.children[c];if(e){e.classList.remove('f');e.classList.add('h','pop','fe');prPetals(...prAt(c),7,{v:3})}await prWait(90)}
 for(let i=0;i<8;i++)setTimeout(()=>{const W=w.clientWidth;prPetals(Math.random()*W,-10,16,{v:2,up:-1,d:.006,s:6})},window.__NTFAST?0:i*170);await prWait(900);return prResult(R)}
async function prLose(){const g=prG(),w=document.querySelector('.prw'),b=$('prB'),P=prS();prStop();w.classList.add('lose');for(const c of g.m){const e=b.children[c];e.classList.remove('f');e.classList.add('h','pop');await prWait(55)}if(g.day)P.dl=dToday();const d=g.d,day=!!g.day;P[prK]=null;save();ntBadge();await prWait(700);prBusy=false;
 const o=document.createElement('div');o.className='prrs lose';o.innerHTML=`<div class="prrb"><h3>Sveglia generale!</h3><i class="prgb"></i><p>I goblin sono tutti in piedi e fanno festa tra le margherite. ${day?'Il Prato del giorno torna domani.':'Non hai perso premi: riprova quando vuoi.'}</p><div class="casbtns"><button type="button" class="ntbig ghost" id="prMn"><span><b>Prati</b></span></button><button type="button" class="ntbig gold" id="prAg"><span><b>${day?'Un altro prato':'Riprova'}</b></span></button></div></div>`;w.appendChild(o);$('prMn').onclick=prHome;$('prAg').onclick=()=>{if(day)return prHome();P.g=prNew(d);save();prPlay(1)}}
async function prResult(R){const P=prS(),w=document.querySelector('.prw');if(R.day)P.dl=dToday();for(const r of R.rws)await giveRw(r);save();setGold();ntBadge();prBusy=false;if(!w)return;
 const o=document.createElement('div'),n1=R.gift?PR_CR:P.cr;o.className='prrs';o.innerHTML=`<div class="prrb"><span class="pdray" aria-hidden="true"></span><h3>Prato fiorito!</h3><div class="prst">${[1,2,3].map(i=>`<i class="${i<=R.st?'on':''}" style="--i:${i}"></i>`).join('')}</div>
  <p>${R.err?`${R.err===1?'Un goblin svegliato':R.err+' goblin svegliati'}`:'Nemmeno un goblin svegliato'} · ${prT(R.t)}${R.rec?' <em>nuovo record</em>':''}</p>
  ${R.pay?`<div class="prrw">${R.rws.map((r,i)=>`<span style="--i:${i}">${ntI(r.k)}<b>+${r.v}</b></span>`).join('')}</div><div class="prcrw"><div><b>Corona di fiori</b><small>${R.gift?'Completa: ecco il dono!':PR_CR-P.cr===1?'Manca un petalo al dono':'Mancano '+(PR_CR-P.cr)+' petali al dono'}</small></div>${prCrown(n1,1)}</div>`:'<p>I premi di oggi li hai già presi: questa è per la gloria.</p>'}
  ${R.open?`<p class="prnw">Sbloccato il prato ${PR_D[R.open].n}</p>`:''}<div class="casbtns"><button type="button" class="ntbig ghost" id="prMn"><span><b>Prati</b></span></button><button type="button" class="ntbig gold" id="prAg"><span><b>${R.cards.length?'Apri il dono':'Un altro prato'}</b></span></button></div></div>`;w.appendChild(o);
 const gift=async()=>{if(!R.cards.length)return;const C=R.cards;R.cards=[];if(R.join){$('pkov').classList.remove('on');await playDialog([['primula','Tutti di nuovo a dormire, e nemmeno una margherita calpestata? Nel prato grande?'],[S.team[0]||'brace','Abbiamo camminato in punta di piedi.'],['primula','Allora il prato può fare a meno di me per un po\'. Io vengo con voi: qualcuno deve pur piantare fiori dove passate.']])}$('pkov').classList.add('on');await cardReveal(C,{title:C.map(c=>c.t).join(' · '),chest:1})};
 $('prMn').onclick=async()=>{await gift();prHome()};$('prAg').onclick=async()=>{const c=R.cards.length;await gift();if(c||R.day)return prHome();P.g=prNew(PR_D.indexOf(R.D));save();prPlay(1)}}
/* ---- regole ---- */
const prRulesHTML=()=>`<ul class="ntrl prrl">
 <li>Sotto l'erba dormono i goblin. Apri tutte le caselle <b>senza goblin</b> e il prato fiorisce.</li>
 <li><b>I numeri</b> dicono quanti goblin dormono nelle 6 caselle attorno. Un fiore vuol dire nessuno: il prato si apre da solo.</li>
 <li><b>Ogni prato si risolve ragionando</b>, senza tirare a indovinare. La prima casella è sempre sicura.</li>
 <li><b>Bandierina:</b> tieni premuta una casella, o usa il pulsante, per segnare un goblin. Se tocchi un numero che ha già tutte le sue bandierine, si apre il resto attorno.</li>
 <li><b>Le quattro guardiane</b>, una per classe, sono le tue vite: se svegli un goblin, una di loro lo riaddormenta e poi si riposa. Quando riposano tutte, il prossimo errore chiude la partita.</li>
 <li><b>Abilità</b>, una volta a prato: ${PR_CL.map(c=>`<span class="prrc" style="--c:${CLSC[c]}">${prIc(c)}<b>${CLS[c]}, ${PR_AB[c].n}</b></span> ${['apre una casella senza rischi','rivela una zona di 7 caselle','apre una casella sicura','segna un goblin sicuro'][c-1]}`).join('; ')}. Chi si riposa perde l'abilità non usata.</li>
 <li><b>Prati:</b> ${PR_D.map(d=>`${d.n} (${d.W*d.H} caselle, ${d.M} goblin): ${d.fi} fiches e ${d.di} 💎`).join('; ')}. Senza svegliare nessuno: ${PR_D.map(d=>'+'+d.cl).join(', ')} fiches.</li>
 <li>I premi valgono per le prime <b>${PR_MAX} vittorie del giorno</b>. Poi si gioca per il record. Chi perde non consuma nulla.</li>
 <li><b>Prato del giorno:</b> uguale per tutti, un solo tentativo: ${PR_DAY.fi} fiches (+${PR_DAY.cl} senza errori), ${PR_DAY.di} 💎 e una clessidra d'oro.</li>
 <li><b>Corona di fiori:</b> ogni vittoria con premio aggiunge un petalo. Al quinto si apre un dono: un pezzo del Set del Prato in Fiore o, se Primula è con te, una sua carta. Pezzi e carte escono Non comuni, Rari o Super rari con la stessa probabilità.</li>
 <li><b>Primula</b> si unisce alla squadra alla prima vittoria su Difficile, con un pezzo del suo set. Il resto si compra nel Negozio del Casinò.</li></ul>`;
function prRules(back){prStop();const ov=$('pkov');ov.innerHTML=`<div class="pkbox gsf ntrw"><h2 class="ntttl sm"><span>Regole e premi</span></h2>${prRulesHTML()}<button type="button" class="ntbig gold wide" id="prRb"><span><b>Indietro</b></span></button></div>`;ov.classList.add('on');$('prRb').onclick=back||casOpen}
async function openPr(){const P=prS(),ov=$('pkov');if(!P.seen){P.seen=1;save();ov.classList.remove('on');const a=(S.team||[]).find(id=>HERO[id])||'brace';
  await playDialog([['primula','Ferme! Un altro passo e me li svegliate tutti.'],[a,'Svegliare chi?'],['primula','I goblin. Dormono sotto l\'erba, russano a tempo e tengono lontane le talpe. Sono bravissimi, finché dormono.'],
   [a,'E come facciamo a passare?'],['primula','Contando. Ogni fiore vi dice quanti ne ha vicino. Chi sa contare fino a sei attraversa il prato. Chi non sa contare corre.']])}prHome()}
/* ---- pallino, novità ---- */
{const nb=ntBadge;ntBadge=function(){nb();const b=document.querySelector('[data-side=dadi]');if(!b||!S)return;const n=ntS().l+mlS().l+prLeft()+(prDayOk()?1:0);b.classList.toggle('dot',n>=1);const c=b.querySelector('em');if(c)c.textContent=n>0?n:''}}
try{ntBadge()}catch(e){}
{const nn=newsNow;newsNow=function(){const l=nn();try{if(prDayOk())l.push('🌼 Il Prato dei Goblin: il Prato del giorno ti aspetta al Casinò')}catch(e){}return l}}
NEWS.unshift('Nuovo gioco al Casinò: Il Prato dei Goblin, con Primula e il Set del Prato in Fiore');
