/* ================= NON T'ARRABBIARE: il Tavolo della Dama dei Dadi =================
   Minigioco della lobby (pulsante «Dadi»). Regole di «Non t'arrabbiare» con due dadi:
   - tu (le 4 eroine iniziali come pedine) contro 3 avversari guidati da Rubina, la Dama dei Dadi;
   - a ogni lancio tiri due dadi e scegli: una pedina della somma, oppure due mosse, una per dado;
   - per far uscire una pedina dalla base serve un 6 (su un dado; l'altro dado si usa per muovere); doppio 6 = lancio gratis;
   - gli avversari tirano un dado solo (regola classica, 6 = ritira) e muovono dopo ogni tuo lancio;
   - se un avversario sta per mangiarti una pedina puoi spendere un lancio come scudo, altrimenti torna alla base;
   - caselle premio (valute, oggetti, carte, lancio bonus) e caselle speciali (avanti, indietro, scambio di posto);
   - vince chi porta tutte e 4 le pedine nel proprio corridoio d'arrivo. Una partita dura al massimo 3 giorni.
   Lanci (nessun limite giornaliero): 1 ogni 2 ore (la ricarica si ferma a 40), +1 da ogni forziere delle missioni, 5 per 50 💎
   (poi 100 💎, massimo 2 acquisti al giorno). In 3 giorni: ~36 lanci solo con la ricarica (vittoria ~30%), ~51 con le missioni (~70%),
   ~81 comprando anche i lanci (~95%); i lanci bonus e il doppio 6 aiutano ancora un po'.
   Premi finali: a ogni vittoria un premio a caso (ntPrizePool) tra gli 8 oggetti del set SR-UR-Mitici e le carte di Rubina,
   + fiches e diamanti (dalla 3ª vittoria di più).
   Fiches (S.nt.fi, niente oro nel gioco dei dadi): caselle premio, vittorie, pedine a casa. Si spendono nel Negozio del Casinò
   (ntShop): set della Dama dei Dadi (Ladro, i Dadi della Dama + 7 pezzi 90101-90107) e carte di Rubina (copie, Variante 1 e 2). Sconfitta o tempo scaduto: premio di
   consolazione in base alle pedine arrivate. Immagini: prefisso nt_ (vedi design/prompt-dadi.txt). */

const NT_MAX=40,NT_TOP=99,NT_MS=2*36e5,NT_DAYS=3,NT_BUY=[5,50],NT_BUYN=2;/* 5 lanci a 50 💎, poi 100 💎; al massimo 2 acquisti al giorno */
const ntBuyCost=()=>NT_BUY[1]*(1+(ntS().bn||0));
const ntArt=f=>ARTF.has(f);
/* ---- percorso: 40 caselle su una croce 11×11; i giocatori partono dalle caselle 0, 10, 20, 30 ---- */
const NT_PATH=[[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],
 [10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10],[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5]];
const NT_LANE=[[[1,5],[2,5],[3,5],[4,5]],[[5,1],[5,2],[5,3],[5,4]],[[9,5],[8,5],[7,5],[6,5]],[[5,9],[5,8],[5,7],[5,6]]];
const NT_YARD=[[[0,0],[1,0],[0,1],[1,1]],[[9,0],[10,0],[9,1],[10,1]],[[9,9],[10,9],[9,10],[10,10]],[[0,9],[1,9],[0,10],[1,10]]];
const NT_PL=[{n:'Tu',c:'#f2c230'},{n:'Corte di Rubina',c:'#d8203a'},{n:'Moschettieri',c:'#3a7bff'},{n:'Danza Macabra',c:'#3fbf5c'}];
/* squadre avversarie: ogni pedina è un nemico vero (chibi dei capitoli); la prima pedina della Corte è Rubina */
const NT_FOE=[null,['rubina','c49_0','c49_1','c49_2'],['c68_0','c68_1','c68_2','c68_3'],['c53_0','c53_1','c53_2','c53_3']];
const ntFoeImg=(pl,i)=>{const k=NT_FOE[pl][i];if(k==='rubina')return ntArt('spr_rc_rubina.webp')?A.rubinaChibi:(ntArt('spr_c49_3.webp')?'img/spr_c49_3.webp':A.rubinaChibi);return ntArt('spr_'+k+'.webp')?'img/spr_'+k+'.webp':null};
const NT_TEAM=['brace','nerea','silvana','aurea'];
const ntAbs=(pl,p)=>(pl*10+p)%40;
const ntXY=(pl,p,i)=>p<0?NT_YARD[pl][i]:p>=40?NT_LANE[pl][p-40]:NT_PATH[ntAbs(pl,p)];

/* ---- caselle premio e speciali (diverse a ogni partita) ---- */
const NT_PRZ=[['fic',3],['dia',2],['en',1],['hg',1],['item',1],['card',1],['roll',2]];
const NT_SPC=[['av',2],['in',2],['sc',1]];
const NT_SPT={av:'Avanti di 4',in:'Indietro di 3',sc:'Scambio di posto con l\'avversario più vicino davanti'};
const NT_ICO={fic:'🪙',gold:'🪙',dia:'💎',en:'⚡',hg:'⌛',item:'🗡',card:'🃏',roll:'🎲',av:'⏩',in:'⏪',sc:'🔀'};
/* icone disegnate (docs/img/nt_ico_<nome>.webp, da art-raw/nt_ico_<nome>): se ci sono sostituiscono le emoji */
const NT_IF={fic:'fiche',gold:'oro',dia:'diamanti',en:'energia',hg:'clessidra',item:'oggetto',card:'carta',roll:'lanci',av:'avanti',in:'indietro',sc:'scambio',time:'tempo',rules:'regole',shield:'scudo',home:'casa'};
const NT_IE={time:'⏳',rules:'📜',shield:'🛡',home:'🏠'};
const ntI=k=>{const f='nt_ico_'+(NT_IF[k]||k)+'.webp';return ARTF.has(f)?`<img class="nti" src="img/${f}" alt="">`:(NT_ICO[k]||NT_IE[k]||'')};
function ntLayout(){const free=[...Array(40).keys()].filter(i=>i%10!==0&&i%10!==9),pick=()=>free.splice(Math.random()*free.length|0,1)[0],prize={},spec={};
 NT_PRZ.forEach(([k,n])=>{for(let j=0;j<n;j++)prize[pick()]=k});NT_SPC.forEach(([k,n])=>{for(let j=0;j<n;j++)spec[pick()]=k});return{prize,spec}}
function ntPrizeRw(k){if(k==='fic'||k==='gold')return{k:'fic',v:NT_FIC.sq};if(k==='dia')return{k:'dia',v:15};if(k==='en')return{k:'en',v:15};
 if(k==='hg')return{k:'hg',v:1};if(k==='item')return{k:'item',v:3};if(k==='card')return{k:'card',v:[5,5]};return{k:'roll',v:1}}

/* ---- stato ---- */
function ntS(){if(!S.nt)S.nt={l:5,t:Date.now(),dd:dToday(),dg:0,wins:0,got:{},g:null,seen:0};const N=S.nt,n=Date.now();
 if(N.dd!==dToday()){N.dd=dToday();N.dg=0;N.bn=0}
 const k=Math.floor((n-N.t)/NT_MS);if(k>0){const add=Math.max(0,Math.min(k,NT_MAX-N.l));N.l+=add;N.t+=k*NT_MS}
 if(N.l>=NT_MAX)N.t=n;return N}
/* lanci guadagnati (contano nel limite giornaliero); restituisce quanti ne sono entrati davvero */
/* lanci da forzieri e acquisti: nessun limite giornaliero (la ricarica a tempo si ferma a NT_MAX, il totale a NT_TOP) */
function ntEarn(v){const N=ntS(),add=Math.max(0,Math.min(v,NT_TOP-N.l));N.l+=add;save();ntBadge();return add}
const ntNext=()=>{const N=ntS();if(N.l>=NT_MAX)return'ricarica piena';const m=Math.ceil((NT_MS-(Date.now()-N.t))/6e4);return'+1 tra '+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min')};
function ntNew(){const L=ntLayout();return{st:Date.now(),p:[[-1,-1,-1,-1],[-1,-1,-1,-1],[-1,-1,-1,-1],[-1,-1,-1,-1]],prize:L.prize,spec:L.spec,dice:null,free:0,log:[]}}
const ntLeft=g=>g.st+NT_DAYS*864e5-Date.now();
const ntLeftTxt=g=>{const h=Math.max(0,Math.ceil(ntLeft(g)/36e5));return h>=24?Math.floor(h/24)+' g '+h%24+' h':h+' h'};
const ntHome=(g,pl)=>g.p[pl].filter(p=>p>=40).length;

/* ---- regole ---- */
/* pedina del giocatore pl che si trova sulla casella assoluta a (solo percorso) */
const ntAt=(g,a)=>{for(let pl=0;pl<4;pl++)for(let i=0;i<4;i++){const p=g.p[pl][i];if(p>=0&&p<40&&ntAbs(pl,p)===a)return[pl,i]}return null};
/* dove finisce la pedina i del giocatore pl con v passi (null = mossa non valida); exit = v è il valore di un dado singolo */
function ntDest(g,pl,i,v,single){const p=g.p[pl][i];
 if(p<0){if(!(single&&v===6))return null;const o=ntAt(g,ntAbs(pl,0));return o&&o[0]===pl?null:0}
 if(p>=40&&p+v>43)return null;const np=p+v;if(np>43)return null;
 if(np>=40){if(g.p[pl].some((q,j)=>j!==i&&q===np))return null;return np}
 const o=ntAt(g,ntAbs(pl,np));if(o&&o[0]===pl)return null;return np}
/* mosse possibili del giocatore per i dadi non ancora usati: [{i,v,use:'a'|'b'|'s'}] */
function ntMoves(g){const d=g.dice;if(!d)return[];const out=[],opt=[];if(!d.ua)opt.push(['a',d.a,1]);if(!d.ub)opt.push(['b',d.b,1]);if(!d.ua&&!d.ub)opt.push(['s',d.a+d.b,0]);
 opt.forEach(([use,v,single])=>{for(let i=0;i<4;i++){const to=ntDest(g,0,i,v,single);if(to!=null)out.push({i,v,use,to})}});return out}
/* sposta e mangia; restituisce la pedina mangiata [pl,i] o null */
function ntPlace(g,pl,i,to){let eaten=null;if(to>=0&&to<40){const o=ntAt(g,ntAbs(pl,to));if(o&&o[0]!==pl){g.p[o[0]][o[1]]=-1;eaten=o}}g.p[pl][i]=to;return eaten}
/* mossa dell'avversario pl con un dado: sceglie la migliore (mangiare > uscire > arrivare > far avanzare la più avanti) */
function ntBotPick(g,pl,v){let best=null,bs=-1;for(let i=0;i<4;i++){const to=ntDest(g,pl,i,v,1);if(to==null)continue;const p=g.p[pl][i];let s=1+p/10;
  if(to<40){const o=ntAt(g,ntAbs(pl,to));if(o&&o[0]!==pl)s+=o[0]===0?30:20}
  if(p<0)s+=15;if(to>=40&&p<40)s+=12;
  if(s>bs){bs=s;best={i,to}}}return best}

/* ---- simulazione per il bilanciamento (usata dai test) ---- */
function ntSim(maxTurns=60){const g=ntNew();for(let t=1;t<=maxTurns;t++){const a=1+(Math.random()*6|0),b=1+(Math.random()*6|0);g.dice={a,b,ua:0,ub:0};
  for(let k=0;k<2;k++){const m=ntMoves(g);if(!m.length)break;m.sort((x,y)=>ntScoreMv(g,y)-ntScoreMv(g,x));const x=m[0];ntPlace(g,0,x.i,x.to);if(x.use==='s')g.dice.ua=g.dice.ub=1;else g.dice['u'+x.use]=1}
  if(ntHome(g,0)===4)return{w:0,t};
  for(let pl=1;pl<4;pl++){let r=0,v;do{v=1+(Math.random()*6|0);const m=ntBotPick(g,pl,v);if(m)ntPlace(g,pl,m.i,m.to);r++}while(v===6&&r<3);if(ntHome(g,pl)===4)return{w:pl,t}}}
 return{w:-1,t:maxTurns,h:ntHome(g,0)}}
function ntScoreMv(g,m){const p=g.p[0][m.i];let s=m.v+(m.use==='s'?0:.5);if(m.to<40){const o=ntAt(g,ntAbs(0,m.to));if(o&&o[0]!==0)s+=25}if(p<0)s+=14;if(m.to>=40&&p<40)s+=10;return s}

/* ---- personaggi ---- */
SPK.rubina=ntArt('pt_rubina.jpg')?{n:'Rubina',img:'pt_rubina',side:'r'}:{n:'Rubina',ph:'R',col:'#d8203a',side:'r'};
const NT_HERO={id:'rubina',name:'Rubina',el:'light',cls:4,key:KEYS[4],r:4,chibi:'rubinaChibi',card:'rubinaCard',ch:'NT',need:0,ev:'dadi',evt:'Vinci a Non t\'arrabbiare',join:'-',
 sk:{id:'barrage',n:'Pioggia di carte',d:RC_SK.barrage[0],cd:RC_SK.barrage[1]},ps:{id:'firstcrit',d:'Passiva «Colpo truccato»: '+RC_PS.firstcrit.replace('Passiva: ','')},
 bio:'Giullare di corte, la chiamano la Dama dei Dadi. Gioca con la sua bellezza per distrarre l\'avversario e intanto bara ai dadi. Si è unita alla squadra il giorno in cui qualcuno l\'ha battuta al suo tavolo.',
 q:['Doppio sei. Che fortuna, vero?','Non guardare i dadi, guarda me.','Chi si arrabbia ha già perso.']};
HEROES.push(NT_HERO);HERO.rubina=NT_HERO;
/* Rubina come le altre reclute: rc + RC_ART per Variante 1 (v1_rubinaCard.jpg, spr_rc_rubina_v1.webp), Suprema (sup_rubina.jpg), costume (alt_*) */
NT_HERO.rc=1;RC_ART.rubina={chibi:+ntArt('spr_rc_rubina.webp'),card:+ntArt('hero_rubinaCard.jpg'),sup:+ntArt('sup_rubina.jpg'),v1:+(ntArt('v1_rubinaCard.jpg')&&ntArt('spr_rc_rubina_v1.webp'))};
if(RC_ART.rubina.v1)addCard({id:'v:rubina',t:'hero',r:9,n:'Rubina · Variante 1',hero:'rubina',img:v1Card(NT_HERO),pack:[],cat:'v1',fx:'v1'});
/* Mossa Suprema «Doppio Sei»: tira due dadi, colpisce tutti con ATK × metà della somma; con un doppio, critici garantiti per 2 turni */
SUP.rubina={n:'Doppio Sei',k:'skill',need:3,c:['#d8203a','#ffd21a'],p:'gold',d:'Riempi usando 3 abilità. Tira due dadi: colpisce tutti con ATK pari a metà della somma (da ×1 a ×6); con un doppio, critici garantiti per 2 turni.'};
{const sd=supDo;supDo=async function(u){if(u.id!=='rubina')return sd(u);if(typeof qEv==='function')qEv('sup');
 const a=u.atk*supAtkM(),all=alive(),d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0),m=(d1+d2)/2;u.lunge=1;shake=16;flash=1;
 float(150,330,'🎲 '+d1+' + '+d2,'#ffe27a',1);await sleep(350);
 all.forEach(q=>{fx.push({t:'slash',x:q.x,y:q.y-q.h*.5,l:1});hitFoe(q,dmgVs(q,a*m,u.el),u.el,1)});
 if(d1===d2){SUPS.crit=2;float(150,370,'Doppio! Critici garantiti','#ffe27a',1)}
 TEAM.forEach(o=>burst(o.pos[0],o.pos[1]-50,SUP.rubina.c[1],10,4));await sleep(450)}}
A.rubinaChibi=ntArt('spr_rc_rubina.webp')?'img/spr_rc_rubina.webp':rcPh('Rubina',4,240,300);A.rubinaCard=ntArt('hero_rubinaCard.jpg')?'img/hero_rubinaCard.jpg':rcPh('Rubina',4,480,720,1);
if(typeof HIMG==='object'){HIMG.rubina=new Image();HIMG.rubina.dataset.src=A.rubinaChibi}
if(!S.heroes.rubina)S.heroes.rubina={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
addCard({id:'h:rubina',t:'hero',r:7,n:'Rubina',hero:'rubina',img:A.rubinaCard,pack:[],cat:'hero'});

/* ---- i Dadi della Dama: pugnale leggendario da Ladro ---- */
const NT_ITEM=(()=>{const c=typeof XM_C0==='number'?XM_C0:8,P=pwSet(c),id=90100,it={id,g:5,cls:4,ev:'dadi',rare:0,k:'dagger',atk:Math.round(P.a*EVSM),hp:0,
 price:Math.round(pwGold(c)*24/100)*100,n:'Dadi della Dama'};ITEM[id]=it;
 ABIL[id]={n:'Doppio sei',t:'p',fx:'deadly',v:2.5,d:'i colpi critici del portatore fanno ×2,5 invece di ×1,5'};
 addCard({id:'i:'+id,t:'item',r:6,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'});return it})();

/* ---- Set della Dama dei Dadi (Ladro, Leggendario): i Dadi della Dama + 7 pezzi 90101-90107, si comprano con le fiches ---- */
const NT_SETK='nt-4',NT_SET_ITEMS=[NT_ITEM];
{const c=NT_ITEM.c0||(typeof XM_C0==='number'?XM_C0:8),P=pwSet(c),m=EVSM,n='della Dama dei Dadi';
 SETS[NT_SETK]={key:NT_SETK,c,cls:4,t:3,n,wn:NT_ITEM.n,wk:'dagger',ev:1,sab:{n:'Il banco vince sempre',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};
 NT_ITEM.set=NT_SETK;
 GSET_SLOTS.slice(4).forEach((sl,i)=>{const id=90101+i,it={id,g:5,cls:4,ev:'dadi',rare:0,set:NT_SETK,k:sl,atk:sl==='gloves'?Math.round(P.a*m*.15):0,hp:Math.round(P.h*m*GHPF[sl]/10)*10,
  price:Math.round(pwGold(c)*12/100)*100,n:SET_PIECES[4][i]+' '+n};ITEM[id]=it;NT_SET_ITEMS.push(it);
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})}

/* ---- Fiches e Negozio del Casinò ---- */
const NT_FIC={sq:20,win:150,win3:220,home:25,lose:10};/* fiches: casella premio, 1ª-2ª vittoria, dalla 3ª, per pedina a casa, minimo */
const NT_COST={w:1200,p:500,copy:300,v1:900,v2:900,ven:700};
const NT_VEN=new Set(['mulinello','ossidiana','rubina','brace','nerea','silvana','aurea']),NT_VEN4=['brace','nerea','silvana','aurea'];/* Veneziane: solo dal Casinò */
function ntFicAdd(n){const N=ntS();N.fi=(N.fi||0)+n;save()}
function ntShopList(){const L=[];
 NT_SET_ITEMS.forEach(it=>L.push({id:'i'+it.id,n:it.n,art:itemArt(it),c:it.id===NT_ITEM.id?NT_COST.w:NT_COST.p,sub:(it.atk?'ATK +'+it.atk:'HP +'+it.hp)+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),go:()=>grant(CARD['i:'+it.id])}));
 const ca=ensureC().cards,img=u=>`<span class="ntsart" style="background-image:url(${u})"></span>`;
 L.push({id:'copy',n:owned(NT_HERO)?'Rubina · copia':'Rubina',img:A.rubinaCard,art:img(A.rubinaCard),c:NT_COST.copy,sub:owned(NT_HERO)?'+1 copia per salire di rango':'si unisce alla squadra',go:()=>ntJoin()});
 if(CARD['v:rubina'])L.push({id:'v1',n:'Rubina · Variante 1',img:CARD['v:rubina'].img,art:img(CARD['v:rubina'].img),c:NT_COST.v1,done:(ca['v:rubina']||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('v:rubina')});
 if(CARD['a:rubina'])L.push({id:'v2',n:'Rubina · Veneziana',img:CARD['a:rubina'].img,art:img(CARD['a:rubina'].img),c:NT_COST.v2,done:(ca['a:rubina']||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('a:rubina')});
 [...NT_VEN4,'mulinello','ossidiana'].forEach(id=>{if(CARD['a:'+id])L.push({id:'ven:'+id,n:HERO[id].name+' · Veneziana',img:CARD['a:'+id].img,art:img(CARD['a:'+id].img),c:NT_COST.ven,done:(ca['a:'+id]||0)>0,sub:'costume + 1 copia',go:()=>cosGrant('a:'+id)})});
 return L}
let ntShopBack=null;/* da dove si è aperto il negozio (Casinò o tavolo) */
/* reparti del negozio: uno per padrone di casa, più «Varianti Casinò»: una collezione di varianti nuova = una riga in NT_VAR. I nomi dei pezzi perdono «della Dama dei Dadi», già scritto in copertina */
const NT_VAR=[{h:'Variante Veneziana',sub:'costumi e maschere',f:id=>id==='v2'||id.startsWith('ven:')},{h:'Variante 1',sub:'le padrone di casa',f:id=>['v1','mlv1','prv1'].includes(id)}];
function ntShopTabs(L,it){const ven=o=>NT_VAR.some(g=>g.f(o.id)),R=[
  {k:'rub',id:'rubina',n:'Rubina',h:'Set della Dama dei Dadi',p:'Il banco vince sempre',f:o=>!o.ml&&!o.pr,ac:'#ffc93a',ac2:'#fff0b8'},
  {k:'mul',id:'mulinello',n:'Mulinello',h:'Set del Vortisauro',p:'Occhio del ciclone',f:o=>o.ml,ac:'#ff6a4a',ac2:'#ffd9c8'},
  {k:'oss',id:'ossidiana',n:'Ossidiana',h:'Set della Runa Desta',p:'Peso della pietra',f:o=>o.pr,ac:'#4fd67a',ac2:'#d2ffe0'}].map(r=>{const P=L.filter(o=>r.f(o)&&o.id[0]==='i'),C=L.filter(o=>r.f(o)&&o.id[0]!=='i'&&!ven(o)),h=HERO[r.id];
   return{k:r.k,n:r.n,ac:r.ac,ac2:r.ac2,h:r.h,sub:`<b>${r.p}</b>: con 8 pezzi, +45% danni ai nemici sotto il 30% di vita`,note:`${CLS[h.cls]} · ${P.filter(o=>itemCopies(+o.id.slice(1))>0).length} pezzi su ${P.length}`,ic:heroChibi(h),art:heroArt(h),
    sections:[{items:P.map(o=>{const x=it(o);x.n=x.n.replace(/ (della Dama dei Dadi|della Dama|del Vortisauro|della Runa Desta)$/,'');x.cls=null;return x})},...(C.length?[{h:'Le sue carte',items:C.map(it)}]:[])]}});
 const V=L.filter(ven),v=V.find(o=>o.img);return[...R,{k:'var',n:'Varianti Casinò',ac:'#ff6ad0',ac2:'#ffe0f6',h:'Varianti Casinò',sub:'Le carte alternative che si ottengono solo con le fiches',note:`${V.filter(o=>o.done).length} su ${V.length}`,ic:'',art:v?v.img:'',
  sections:NT_VAR.map(g=>({h:g.h,sub:g.sub,items:V.filter(o=>g.f(o.id)).map(it)})).filter(g=>g.items.length)}]}
function ntShop(){const N=ntS(),L=ntShopList(),V=o=>o.id==='v1'||o.id==='v2'||o.id==='mlv1'||o.id==='prv1'||o.id.startsWith('ven:'),
 it=o=>{const x=o.id[0]==='i'?ITEM[+o.id.slice(1)]:null;return{id:o.id,n:o.n,sub:o.sub,img:x?(ITEM_ART.has(x.id)?`img/item_${x.id}.jpg`:''):o.img,ic:x?icon(x.k):'',col:V(o)?'#ff3d6e':RK[0].c,tag:V(o)?'<span></span>':rkLabel(0),cls:o.id.startsWith('ven:')?HERO[o.id.slice(4)].cls:o.pr?3:o.ml?1:4,price:o.c,done:o.done}};
 evShop({title:'Negozio del Casinò',cur:ntI('fic'),n:N.fi||0,bg:ntArt('nt_casino.jpg')?'img/nt_casino.jpg':'',back:()=>{const b=ntShopBack;ntShopBack=null;b?b():ntDraw()},
  note:'Spendi le fiches vinte nei giochi del Casinò. Gli oggetti si possono comprare più volte e fondere; le Varianti una sola volta.',
  tabs:ntShopTabs(L,it),
  buy:async id=>{const o=ntShopList().find(q=>q.id===id);if(!o||o.done||(N.fi||0)<o.c)return;
   N.fi-=o.c;const r=o.go();save();setGold();toast(o.n+(o.id[0]==='i'?' nello zaino':' ottenuta'));
   if(o.id[0]!=='i'&&typeof cardReveal==='function')await cardReveal([{card:CARD[o.card?o.card:o.id==='copy'?'h:rubina':o.id==='v1'?'v:rubina':o.id.startsWith('ven:')?'a:'+o.id.slice(4):'a:rubina'],isNew:!!(r&&r.isNew)}],{title:o.n});ntShop()}})}

/* ---- premi della partita ---- */
async function ntRw(rw){if(rw.k==='roll'){ntS().l+=rw.v;save();return null}if(rw.k==='fic'){ntFicAdd(rw.v);return null}return giveRw(rw)}
const ntRwT=rw=>rw.k==='roll'?(rw.v>1?rw.v+' lanci bonus':'1 lancio bonus'):rw.k==='fic'?rw.v+' Fiches':qRw(rw).t;
function ntRwShow(rw){return rw.k==='roll'?{...rw,t:ntRwT(rw),ic:'dado'}:qRw(rw)}/* qRw conosce anche le fiches (sotto) */
function ntJoin(){const st=S.heroes.rubina;if(owned(NT_HERO)){ensureC().cards['h:rubina']=(ensureC().cards['h:rubina']||0)+1;return'Rubina: +1 copia'}
 st.own=1;joinLv(NT_HERO);
 ensureC().cards['h:rubina']=(ensureC().cards['h:rubina']||0)+1;return'🃏 Rubina, la Dama dei Dadi, si unisce alla squadra!'}
/* premio finale; restituisce righe e carte da mostrare */
function ntFinal(win){const N=ntS(),g=N.g,lines=[],cards=[],rws=[];
 /* dic 2026: solo la prima vittoria dà un pezzo del set (e Rubina, se manca); poi carte e costumi di Rubina e più fiches: i pezzi si comprano nel negozio */
 if(win){N.wins++;const w=N.wins,P=ntPrizePool(),it=P.filter(o=>o.it),ca=P.filter(o=>!o.it);
  if(w===1){if(!owned(NT_HERO)){const j=ca.find(o=>o.hero);if(j){const r=j.go();lines.push(r.t);cards.push({card:r.card,isNew:r.isNew})}}const r=it[Math.random()*it.length|0].go();lines.push(r.t);cards.push({card:r.card,isNew:r.isNew})}
  else if(ca.length){const r=ca[Math.random()*ca.length|0].go();lines.push(r.t);cards.push({card:r.card,isNew:r.isNew})}
  const k=w<=2?1:1.8;rws.push({k:'fic',v:w<=1?NT_FIC.win:NT_FIC.win3+150},{k:'dia',v:Math.round(200*k)})}
 else{const h=ntHome(g,0);if(h)rws.push({k:'fic',v:NT_FIC.home*h},{k:'dia',v:20*h});else rws.push({k:'fic',v:NT_FIC.lose})}
 N.g=null;save();return{lines,cards,rws}}

/* premio di ogni vittoria: uno a caso tra gli 8 oggetti del set (SR, UR o Mitico) e le carte di Rubina
   (se manca si unisce alla squadra, poi copia SR-UR-Mitica; Variante 1 e 2 finché non le hai) */
function ntPrizePool(){const L=[],sr=()=>1+(Math.random()*3|0),ca=ensureC().cards;
 NT_SET_ITEMS.forEach(it=>L.push({it:1,go:()=>{const s=sr(),gr=grant(CARD['i:'+it.id]),x=S.inv[S.inv.length-1];if(x&&x.id===it.id)x.s=s;return{t:it.n+' '+RK[s].k,card:CARD['i:'+it.id],isNew:gr.isNew}}}));
 L.push({hero:1,go:()=>{if(!owned(NT_HERO))return{t:ntJoin().replace(/^🃏 /,''),card:CARD['h:rubina'],isNew:true};const s=sr(),a=rkCounts(NT_HERO,'h');rkSet(NT_HERO,'h',s,a[s]+1);return{t:'Rubina '+RK[s].k,card:CARD['h:rubina'],isNew:false}}});
 if(CARD['v:rubina']&&!(ca['v:rubina']>0))L.push({go:()=>{const g=cosGrant('v:rubina');return{t:'Rubina · Variante 1',card:CARD['v:rubina'],isNew:g.isNew}}});
 if(CARD['a:rubina']&&!(ca['a:rubina']>0))L.push({go:()=>{const g=cosGrant('a:rubina');return{t:'Rubina · Veneziana',card:CARD['a:rubina'],isNew:g.isNew}}});
 NT_VEN4.forEach(id=>{if(CARD['a:'+id]&&!(ca['a:'+id]>0))L.push({go:()=>{const g=cosGrant('a:'+id);return{t:HERO[id].name+' · Veneziana',card:CARD['a:'+id],isNew:g.isNew}}})});
 return L}

/* ---- Rubina commenta: fumetto sopra il tabellone (doppi, pedine mangiate, caselle premio) ---- */
const NT_SAY={dbl:['Doppio sei? Fortuna sfacciata… o mi hai rubato i dadi truccati?','Ritira pure. Tanto il banco vince sempre.','Due sei, come le mie carte migliori.','Che mani fortunate. Quasi quasi le voglio al mio tavolo.'],
 ate:['Ehi! Quella era una delle mie preferite.','Mangiare le pedine altrui? Che maleducazione. Mi piace.','Questa me la segno, tesoro.','Non mi arrabbio. Non mi arrabbio. Non mi…'],
 eat:['Chi si arrabbia ha già perso.','Oh, scusa. Non l\'ho fatto apposta. Forse.','Torna a casa, piccola pedina.','Gnam. Le eroine sanno di cannella.'],
 prize:['Un premio? Goditelo finché dura.','Hai trovato uno dei miei regalini. Non abituarti.','Il tavolo è generoso oggi. Io un po\' meno.','Prendi pure: è tutto messo sul conto.']};
function ntSay(k){const w=document.querySelector('.ntw');if(!w)return;let b=w.querySelector('.ntsay');if(!b){b=document.createElement('div');b.className='ntsay';w.appendChild(b)}
 const L=NT_SAY[k],t=L[Math.random()*L.length|0],im=ntArt('pt_rubina.jpg')?'img/pt_rubina.jpg':A.rubinaChibi;
 b.innerHTML=`<i style="background-image:url(${im})"></i><p><b>Rubina</b>${esc(t)}</p>`;const bd=w.querySelector('.ntb');if(bd)b.style.top=(bd.offsetTop+bd.offsetHeight+6)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');clearTimeout(ntSay.h);ntSay.h=setTimeout(()=>b.classList.remove('on'),2600)}

/* ---- schermata ---- */
let ntBusy=false;
const ntCellPos=([x,y])=>`left:${1+(x+.5)/11*98}%;top:${1+(y+.5)/11*98}%`;/* margine interno: le pedine ai bordi non vengono tagliate */
function ntBoardHTML(g){let h='';
 NT_PATH.forEach(([x,y],a)=>{const st=a%10===0?a/10:-1,pz=g.prize[a],sp=g.spec[a];
  h+=`<i class="ntc${st>=0?' st':''}" style="${ntCellPos([x,y])}${st>=0?';--pc:'+NT_PL[st].c:''}">${pz?`<b class="pz">${ntI(pz)}</b>`:sp?`<b class="sp">${ntI(sp)}</b>`:''}</i>`});
 NT_LANE.forEach((L,pl)=>L.forEach(c=>{h+=`<i class="ntc ln" style="${ntCellPos(c)};--pc:${NT_PL[pl].c}"></i>`}));
 NT_YARD.forEach((L,pl)=>L.forEach(c=>{h+=`<i class="ntc yd" style="${ntCellPos(c)};--pc:${NT_PL[pl].c}"></i>`}));
 h+='<i class="ntmid"></i>';
 g.p.forEach((P,pl)=>P.forEach((p,i)=>{const im=pl===0?heroChibi(HERO[NT_TEAM[i]]):ntFoeImg(pl,i);
  h+=`<button type="button" class="ntp${pl===0?' me':''}" data-pl="${pl}" data-i="${i}" style="${ntCellPos(ntXY(pl,p,i))};--pc:${NT_PL[pl].c}" aria-label="${esc(NT_PL[pl].n)} pedina ${i+1}">${im?`<span style="background-image:url(${im})"></span>`:`<span class="nb">${pl===2?'♠':'♣'}</span>`}</button>`}));return h}
const ntDie=(v,used,sel,k)=>`<button type="button" class="ntd${used?' used':''}${sel?' sel':''}" data-die="${k}" aria-label="Dado: ${v}">${[...Array(v)].map(()=>'<i></i>').join('')}</button>`;
const NT_SHORT=['Tu','Rubina','Moschettieri','Danza Macabra'];
const ntAvatar=pl=>pl===0?heroChibi(HERO[NT_TEAM[0]]):ntFoeImg(pl,0);
function ntHTML(){const N=ntS(),g=N.g,d=g.dice,bn=N.bn||0,buyOk=bn<NT_BUYN;
 const chip=(P,pl)=>{const h=ntHome(g,pl),im=ntAvatar(pl);return`<div class="ntch${pl===0?' me':''}" style="--pc:${P.c}"><i class="ntav"${im?` style="background-image:url(${im})"`:''}></i><span><b>${esc(NT_SHORT[pl])}</b><em>${[0,1,2,3].map(k=>`<u class="${k<h?'on':''}"></u>`).join('')}</em></span></div>`};
 return`<div class="ntw"><div class="nth">
  <div class="ntlanci" title="${esc(ntNext())}"><i>${ntI('roll')}</i><b>${N.l}</b><small>${esc(ntNext())}</small></div>
  ${ARTF.has('nt_titolo.webp')?'<h2 class="ntttl logo"><img src="img/nt_titolo.webp" alt="Non t\'arrabbiare"></h2>':'<h2 class="ntttl"><span>Non t\'arrabbiare</span></h2>'}
  <button type="button" class="ntclose" id="ntX" aria-label="Chiudi">✕</button></div>
 <div class="ntchips">${NT_PL.map(chip).join('')}</div>
 <div class="ntb${ntArt('nt_board.jpg')?' art':''}" id="ntB">${ntBoardHTML(g)}</div>
 <div class="ntbar" id="ntBar">${d?`<div class="nttray"><div class="ntds">${ntDie(d.a,d.ua,ntSel==='a','a')}${ntDie(d.b,d.ub,ntSel==='b','b')}</div>
   <div class="ntopt"><button type="button" class="ntg ntsum${ntSel==='s'?' sel':''}" data-die="s"${d.ua||d.ub?' disabled':''}><small>Somma</small><b>${d.a+d.b}</b></button><button type="button" class="ntg ghost ntskip" id="ntSkip"><small>Salta</small><b>Passa</b></button></div></div>
  <p class="ntmsg" id="ntMsg">${esc(ntMsg||'Scegli un dado o la somma, poi tocca una pedina che brilla')}</p>`
  :`<button type="button" class="ntbig gold ntroll" id="ntRoll"${N.l<1&&!g.free?' disabled':''}><i>${ntI('roll')}</i><span><b>${g.free?'Lancio gratis!':'Lancia i dadi'}</b><small>${g.free?'doppio 6: ritira':N.l<1?'nessun lancio: '+esc(ntNext()):'usa 1 lancio'}</small></span></button><p class="ntmsg" id="ntMsg">${esc(ntMsg||'')}</p>`}</div>
 <div class="ntfoot">
  <button type="button" class="ntbig gem" id="ntBuy"${buyOk?'':' disabled'}><i>${ntI('dia')}</i><span><b>${buyOk?`+${NT_BUY[0]} lanci`:'Esauriti'}</b><small>${buyOk?`${ntBuyCost()} 💎`:'domani'}</small></span></button>
  <div class="nttime"><i>${ntI('time')}</i><b>${ntLeftTxt(g)}</b><small>alla fine</small></div>
  <button type="button" class="ntbig info" id="ntRules"><i>${ntI('rules')}</i><span><b>Regole</b><small>e premi</small></span></button></div></div>`}
let ntSel=null,ntMsg='';
function ntDraw(){const ov=$('pkov'),say=ov.querySelector('.ntsay');domMorph(ov,ntHTML());/* ritocchi, non ridisegno: vedi carica.js */if(say){const w=ov.querySelector('.ntw');if(w)w.appendChild(say)}ov.classList.add('on');ntBind();ntGlow()}
function ntGlow(){const g=ntS().g;if(!g||!g.dice)return;const ms=ntMoves(g).filter(m=>!ntSel||m.use===ntSel);
 document.querySelectorAll('.ntp.me').forEach(b=>b.classList.toggle('can',ms.some(m=>m.i===+b.dataset.i)))}
function ntBind(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 $('ntX').onclick=()=>{if(ntBusy)return;if(typeof casOpen==='function'){casOpen();return}ov.classList.remove('on');ov.innerHTML='';ntBadge()};
 if($('ntShop'))$('ntShop').onclick=()=>{if(!ntBusy)ntShop()};if($('ntRoll'))$('ntRoll').onclick=ntRoll;if($('ntSkip'))$('ntSkip').onclick=()=>{if(!ntBusy)ntEndTurn()};
 ov.querySelectorAll('[data-die]').forEach(b=>b.onclick=()=>{if(ntBusy||b.disabled)return;const k=b.dataset.die,d=ntS().g.dice;if((k==='a'&&d.ua)||(k==='b'&&d.ub))return;ntSel=ntSel===k?null:k;ntMsg='';ntDraw()});
 ov.querySelectorAll('.ntp.me').forEach(b=>b.onclick=()=>ntTap(+b.dataset.i));
 $('ntBuy').onclick=ntBuy;$('ntRules').onclick=ntRules}
const ntWait=ms=>new Promise(r=>setTimeout(r,window.__NTFAST?0:ms));
/* anima una pedina casella per casella */
async function ntAnim(pl,i,from,to){const b=document.querySelector(`.ntp[data-pl="${pl}"][data-i="${i}"]`);if(!b)return;b.classList.add('mv');
 const steps=from<0||to<from||to<0?[to]:[...Array(to-from)].map((_,k)=>from+k+1);
 for(const p of steps){b.setAttribute('style',`${ntCellPos(ntXY(pl,p,i))};--pc:${NT_PL[pl].c}`);await ntWait(steps.length>8?70:120)}b.classList.remove('mv')}
async function ntRoll(){const N=ntS(),g=N.g;if(ntBusy||g.dice)return;if(g.free)g.free--;else{if(N.l<1){toast('Non hai lanci: aspetta la ricarica o fai le missioni');return}N.l--}
 ntBusy=true;const a=1+(Math.random()*6|0),b=1+(Math.random()*6|0);g.dice={a,b,ua:0,ub:0};ntSel=null;ntMsg=a===6&&b===6?'Doppio sei! Dopo questo turno ritiri gratis.':'';if(a===6&&b===6){g.free++;setTimeout(()=>ntSay('dbl'),500)}
 save();ntDraw();document.querySelectorAll('.ntd').forEach(x=>x.classList.add('roll'));await ntWait(450);ntBusy=false;
 if(!ntMoves(g).length){ntMsg='Nessuna mossa possibile con '+a+' e '+b+'.';ntDraw();await ntWait(900);ntEndTurn()}else ntGlow()}
async function ntTap(i){const g=ntS().g;if(ntBusy||!g||!g.dice)return;let ms=ntMoves(g).filter(m=>m.i===i&&(!ntSel||m.use===ntSel));
 if(!ms.length){toast(ntSel?'Con questo dado la pedina non può muoversi':'Questa pedina non può muoversi');return}
 if(!ntSel&&ms.length>1){const order={s:0,a:1,b:2};ms=ms.filter(m=>m.use!=='s');if(!ms.length)ms=ntMoves(g).filter(m=>m.i===i);ms.sort((x,y)=>order[x.use]-order[y.use]);
  if(new Set(ms.map(m=>m.use)).size>1&&ms.some(m=>m.v!==ms[0].v)){ntMsg='Prima scegli il dado (o la somma).';ntDraw();return}}
 const m=ms[0];ntBusy=true;const from=g.p[0][i];const eaten=ntPlace(g,0,i,m.to);if(m.use==='s')g.dice.ua=g.dice.ub=1;else g.dice['u'+m.use]=1;ntSel=null;
 await ntAnim(0,i,from,m.to);if(eaten){ntSay('ate');ntMsg='Hai mangiato una pedina di '+NT_PL[eaten[0]].n+'!';ntDraw();await ntWait(500)}
 await ntLand(i);ntBusy=false;
 if(ntHome(g,0)===4){await ntEnd(true);return}
 if((g.dice.ua&&g.dice.ub)||!ntMoves(g).length){ntDraw();await ntWait(300);ntEndTurn()}else{ntDraw()}}
/* effetto della casella su cui è arrivata la pedina i del giocatore */
async function ntLand(i){const g=ntS().g,p=g.p[0][i];if(p<0||p>=40)return;const a=ntAbs(0,p);
 if(g.prize[a]){const k=g.prize[a];delete g.prize[a];if(Math.random()<.7)ntSay('prize');const rw=ntPrizeRw(k),c=await ntRw(rw);save();setGold();ntDraw();await rwPop([ntRwShow(rw)],'Casella premio');if(c&&c.card&&typeof cardReveal==='function')await cardReveal([c],{title:'Casella premio'});ntDraw();return}
 const sp=g.spec[a];if(!sp)return;
 if(sp==='av'||sp==='in'){const to=Math.max(0,Math.min(39,p+(sp==='av'?4:-3)));const o=ntAt(g,ntAbs(0,to));if(to===p||(o&&o[0]===0)){return}
  ntMsg=NT_SPT[sp]+'!';ntDraw();await ntWait(350);const e=ntPlace(g,0,i,to);await ntAnim(0,i,sp==='av'?p:-2,to);if(e)ntMsg+=' E hai mangiato una pedina di '+NT_PL[e[0]].n+'!';save();ntDraw();await ntLand(i)}
 else if(sp==='sc'){let best=null;for(let k=1;k<=12&&!best;k++){const o=ntAt(g,(a+k)%40);if(o&&o[0]!==0)best=o}
  if(!best){ntMsg='Scambio di posto: nessun avversario davanti.';ntDraw();return}
  const bp=g.p[best[0]][best[1]],ba=ntAbs(best[0],bp),myTo=(ba-0+40)%40;/* progressione del giocatore sulla casella dell'avversario */
  if(myTo<p){ntMsg='Scambio di posto: nessun avversario davanti.';ntDraw();return}
  g.p[0][i]=myTo;g.p[best[0]][best[1]]=((a-best[0]*10)%40+40)%40;ntMsg='Scambio di posto con '+NT_PL[best[0]].n+'!';save();ntDraw();await ntWait(500)}}
/* turno degli avversari: un dado ciascuno, il 6 fa ritirare (massimo 3 tiri) */
async function ntEndTurn(){const N=ntS(),g=N.g;if(!g)return;ntBusy=true;g.dice=null;ntSel=null;save();
 for(let pl=1;pl<4;pl++){let r=0,v;do{v=1+(Math.random()*6|0);ntMsg=NT_PL[pl].n+' tira: '+v;ntDraw();await ntWait(420);const m=ntBotPick(g,pl,v);
   if(m){const from=g.p[pl][m.i];let hit=m.to<40?ntAt(g,ntAbs(pl,m.to)):null;
    if(hit&&hit[0]===0&&ntS().l>=1){ntBusy=false;const ok=await ntShield(pl,hit[1]);ntBusy=true;if(ok){ntS().l--;ntMsg='Scudo! La tua pedina è salva e '+NT_PL[pl].n+' resta ferma.';save();ntDraw();await ntWait(700);r++;continue}}
    const e=ntPlace(g,pl,m.i,m.to);await ntAnim(pl,m.i,from,m.to);
    if(e){ntMsg=NT_PL[pl].n+' ha mangiato '+(e[0]===0?'la tua pedina '+HERO[NT_TEAM[e[1]]].name:'una pedina di '+NT_PL[e[0]].n)+'!';ntDraw();await ntWait(700);
     if(e[0]===0)ntSay('eat')}}
   save();if(ntHome(g,pl)===4){ntBusy=false;await ntEnd(false,pl);return}r++}while(v===6&&r<3)}
 ntBusy=false;ntMsg=g.free?'Hai un lancio gratis!':'Tocca a te.';save();if(ntLeft(g)<=0){await ntEnd(false,-1);return}ntDraw()}
function ntShield(pl,i){return new Promise(res=>{const bar=$('ntBar');bar.innerHTML=`<div class="ntalert"><i class="ntav" style="background-image:url(${heroChibi(HERO[NT_TEAM[i]])})"></i><p><b>${esc(NT_PL[pl].n)}</b> sta per mangiare ${esc(HERO[NT_TEAM[i]].name)}!</p></div>
 <div class="ntopt2"><button type="button" class="ntbig ghost" id="ntNo"><i>${ntI('home')}</i><span><b>Lascia</b><small>torna alla base</small></span></button><button type="button" class="ntbig gold" id="ntYes"><i>${ntI('shield')}</i><span><b>Scudo</b><small>usa 1 lancio</small></span></button></div>`;
 $('ntYes').onclick=()=>res(true);$('ntNo').onclick=()=>res(false)})}
async function ntEnd(win,pl){const N=ntS(),g=N.g,first=!N.got.hero&&!N.got.item;
 if(win)await playDialog([['rubina','Tutte e quattro a casa… Mi hai battuta al mio tavolo. Non succedeva da un secolo.'],['rubina',N.wins===0?'Un patto è un patto: prenditi il premio. E la prossima volta non guardarmi negli occhi mentre tiro.':'Ancora tu? Va bene, va bene. Il banco paga.']]);
 else await playDialog([['rubina',pl>0?(pl===1?'Tutte a casa le mie. Il banco vince sempre, tesoro.':NT_PL[pl].n+' ha finito prima di te. Che peccato.'):'Il tempo è scaduto. Il tavolo si chiude.'],['rubina','Ma sono generosa: qualcosa per le pedine che sono arrivate. Ci rivediamo alla prossima partita.']]);
 const R=ntFinal(win);for(const rw of R.rws)await giveRw(rw);setGold();save();
 await rwPop(R.rws.map(qRw),win?'Vittoria a Non t\'arrabbiare!':'Partita finita');
 if(R.cards.length&&typeof cardReveal==='function')await cardReveal(R.cards,{title:R.lines.join(' · ')||'Premio leggendario'});
 ntMsg='';openDadi()}
function ntBuy(){const N=ntS();if((N.bn||0)>=NT_BUYN){toast('Oggi hai già comprato '+NT_BUYN+' volte: si riparte a mezzanotte');return}
 if(N.l+NT_BUY[0]>NT_TOP){toast('Hai già tanti lanci: usane qualcuno');return}
 const c=ntBuyCost();if((S.dia||0)<c){toast('Diamanti insufficienti');return}addDia(-c);N.bn=(N.bn||0)+1;const n=ntEarn(NT_BUY[0]);toast('+'+n+' lanci');save();setGold();ntDraw()}
function ntRules(){const ov=$('pkov');ov.innerHTML=`<div class="pkbox gsf ntrw"><h2 class="ntttl sm"><span>Regole e premi</span></h2><ul class="ntrl">
 <li>Tu muovi le 4 eroine iniziali. Avversari: la Corte di Rubina (Rubina, il giullare, il cavaliere squattrinato e l'orso ballerino), i Moschettieri e la Danza Macabra.</li>
 <li>A ogni lancio tiri due dadi: muovi una pedina della <b>somma</b> oppure fai <b>due mosse</b>, una per dado. Doppio 6: ritiri gratis.</li>
 <li>Per uscire dalla base serve un <b>6</b> su un dado; l'altro dado puoi usarlo subito.</li>
 <li>Se arrivi su una pedina avversaria la mangi e torna alla sua base. Non puoi fermarti su una tua pedina.</li>
 <li>Dopo ogni tuo lancio gli avversari tirano un dado ciascuno (il 6 fa ritirare). Se stanno per mangiarti una pedina puoi spendere <b>1 lancio come scudo</b>.</li>
 <li>Caselle premio: ${NT_PRZ.map(([k])=>ntI(k)).join(' ')} (una volta per partita; ${ntI('fic')} = ${NT_FIC.sq} fiches). Caselle speciali: ${ntI('av')} avanti di 4, ${ntI('in')} indietro di 3, ${ntI('sc')} scambio di posto con l'avversario più vicino davanti.</li>
 <li>Vinci portando tutte e 4 le pedine nel tuo corridoio d'arrivo (serve il numero esatto). La partita dura al massimo ${NT_DAYS} giorni.</li>
 <li><b>Lanci:</b> 1 ogni 2 ore (la ricarica si ferma a ${NT_MAX}), 1 da ogni forziere delle Missioni, e ${NT_BUY[0]} lanci con i diamanti al massimo ${NT_BUYN} volte al giorno (${NT_BUY[1]} 💎, poi ${NT_BUY[1]*2} 💎). Nessun limite giornaliero.</li>
 <li><b>Premi:</b> alla prima vittoria Rubina si unisce alla squadra e ricevi un pezzo del set della Dama dei Dadi, più ${NT_FIC.win} fiches e diamanti. Dalla seconda vittoria: una carta a caso tra le copie di Rubina, la Variante 1 e le Veneziane (di Rubina, Brace, Nerea, Silvana e Aurea) e ${NT_FIC.win3+150} fiches; gli altri pezzi del set si comprano nel Negozio del Casinò. Se perdi o scade il tempo ricevi ${NT_FIC.home} fiches e 20 💎 per ogni pedina arrivata (almeno ${NT_FIC.lose} fiches).</li>
 <li><b>Negozio del Casinò</b> (dal menu del Casinò): con le fiches compri i pezzi del set della Dama dei Dadi e le carte di Rubina.</li></ul>
 <button type="button" class="ntbig gold wide" id="ntBack"><i>${ntI('roll')}</i><span><b>Torna al tavolo</b></span></button></div>`;
 ov.classList.add('on');$('ntBack').onclick=openDadi}
async function openDadi(){const N=ntS(),ov=$('pkov');
 if(!N.seen){N.seen=1;save();ov.classList.remove('on');await playDialog([['rubina','Benvenute al mio tavolo, eroine. Io sono Rubina: qui mi chiamano la Dama dei Dadi.'],['aurea','Una giullare che gioca a dadi. Cosa potrebbe mai andare storto?'],
  ['rubina','Le regole sono semplici: le vostre quattro pedine contro le mie. Chi porta tutte a casa per prima vince.'],['brace','E se vinciamo noi?'],['rubina','Allora vi darò qualcosa di molto prezioso. Forse perfino me stessa.'],['nerea','Bara, vero?'],['rubina','Io? Mai. (sorride) Quasi mai.']])}
 if(N.g&&ntLeft(N.g)<=0){await ntEnd(false,-1);return}
 if(!N.g){N.g=ntNew();ntMsg='Nuova partita! Hai '+NT_DAYS+' giorni per portare a casa le tue 4 pedine.';save()}
 ntDraw()}

/* ---- lanci dalle missioni: +2 da ogni forziere ---- */
QCHEST.forEach(C=>{const rw=C.rw;C.rw=()=>rw().concat([{k:'dado',v:1}])});
{const q=qRw;qRw=function(r){if(r.k==='dado')return{...r,t:r.v===1?'1 Lancio di dadi':r.v+' Lanci di dadi',ic:'dado'};if(r.k==='roll')return{...r,t:ntRwT(r),ic:'dado'};if(r.k==='fic')return{...r,t:r.v+' Fiches',ic:'fic'};return q(r)}}
{const gr=giveRw;giveRw=async function(rw){if(rw.k==='dado'){ntEarn(rw.v);return null}if(rw.k==='fic'){ntFicAdd(rw.v);return null}return gr(rw)}}

/* ---- pulsante in lobby ---- */
function ntBadge(){const b=document.querySelector('[data-side=dadi]');if(!b||!S)return;const N=ntS();b.classList.toggle('dot',N.l>=1);const c=b.querySelector('em');if(c)c.textContent=N.l>0?N.l:''}/* senza lanci niente pallino rosso */
{const side=document.querySelector('.side');if(side&&!side.querySelector('[data-side=dadi]')){const b=document.createElement('button');b.type='button';b.dataset.side='dadi';
 b.innerHTML='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#f3dfb0" stroke="#7a4a10" stroke-width="1.5"/><circle cx="8" cy="8" r="1.8" fill="#c0392b"/><circle cx="16" cy="8" r="1.8" fill="#c0392b"/><circle cx="12" cy="12" r="1.8" fill="#c0392b"/><circle cx="8" cy="16" r="1.8" fill="#c0392b"/><circle cx="16" cy="16" r="1.8" fill="#c0392b"/></svg><span>Dadi</span><em></em>';
 b.onclick=()=>typeof casOpen==='function'?casOpen():openDadi();side.appendChild(b)}}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{ntBadge()}catch(e){}return r}}
{const nn=newsNow;newsNow=function(){const l=nn();try{const N=ntS();if(N.l>=1)l.push('🎲 Non t\'arrabbiare: hai '+N.l+' lanci da giocare al tavolo di Rubina')}catch(e){}return l}}
/* ---- missioni speciali di Non t'arrabbiare (missioni.js, gruppo 'nt') ---- */
{const qe=(k,n)=>{if(typeof qEv==='function')qEv(k,n)};
 {const r0=ntRoll;ntRoll=async function(){const g=ntS().g,had=!!(g&&g.dice);const r=await r0.apply(this,arguments);const g2=ntS().g;if(!had&&g2&&(g2.dice||g2!==g))qe('nt_roll');return r}}
 {const p0=ntPlace;ntPlace=function(g,pl,i,to){const live=S&&S.nt&&g===S.nt.g&&pl===0,b=live?g.p[0][i]:null,e=p0(g,pl,i,to);
  if(live){if(e)qe('nt_eat');if(b<0&&to>=0)qe('nt_out');if(b<40&&to>=40)qe('nt_home')}return e}}
 {const l0=ntLand;ntLand=async function(i){const g=ntS().g,p=g&&g.p[0][i],pr=g&&p>=0&&p<40&&g.prize[ntAbs(0,p)];const r=await l0.apply(this,arguments);if(pr)qe('nt_sq');return r}}
 {const s0=ntShield;ntShield=function(pl,i){return s0(pl,i).then(y=>{if(y)qe('nt_shield');return y})}}}
