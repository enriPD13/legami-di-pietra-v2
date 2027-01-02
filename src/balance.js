/* ================= BILANCIAMENTO =================
   Un unico modello regola tutto il gioco, così anche i mondi futuri si bilanciano da soli.
   1. Livello atteso della squadra dopo il livello i della campagna: L(i) (sale lungo tutti gli 11 capitoli).
   2. Potenza attesa della squadra a quel punto (ATK medio e Vita totale), calcolata con le stesse
      formule del gioco: rango delle eroine disponibili, livello, evoluzioni ed equipaggiamento tipico.
   3. I nemici si costruiscono al contrario: Vita = mosse volute × danno medio per mossa;
      Attacco = quota di Vita che la squadra deve perdere in quel tempo.
   Mosse volute: brevi nei primi capitoli, più lunghe e strategiche avanzando; i boss sono un muro
   (serve evolvere o equipaggiarsi meglio), i livelli normali si possono perdere giocando male. */
const BAL={K:9,ATK_REF:1,HP_REF:1};
/* ---- eroine: curve per rango (Bronzo…Leggendaria) e per livello ---- */
const RANKB={1:[60,700],51:[72,840],101:[86,1000],201:[104,1200],301:[124,1430],401:[148,1700]};
const lvM=lv=>1+.06*(lv-1)+.001*(lv-1)*(lv-1);
const XPN=lv=>Math.round(30*Math.pow(1.12,lv-1));
Object.entries(RANKB).forEach(([k,[a,h]])=>{CURVES[k]={atk:[...Array(80)].map((_,i)=>Math.round(a*lvM(i+1))),hp:[...Array(80)].map((_,i)=>Math.round(h*lvM(i+1)/10)*10),exp:[...Array(80)].map((_,i)=>XPN(i+1))}});
const xpTo=L=>{let x=0;const f=Math.floor(L);for(let l=1;l<f;l++)x+=XPN(l);return x+(L-f)*XPN(f)};
/* addestramento (+25% di un livello): fino al livello 14 come prima, poi in proporzione all'oro dei livelli del capitolo in cui si arriva a quel livello */
/* (vecchio addestramento a quarti di livello, non più usato dalla scheda dell'eroe) */
const trainCost=lv=>{if(lv<14)return Math.round(XPN(lv)*.25*(6+lv)/10)*10;let c=3;while(c<104&&pwI(PW.L,c)<lv)c+=.25;return Math.round(pwGold(c)*2.5/10)*10};
/* ---- campagna: indice, livello atteso, durata ---- */
const MAIN=STAGES.filter(s=>!s.world);MAIN.forEach((s,i)=>s.mi=i);
const NMAIN=MAIN.length;
const lvAt=i=>Math.min(30,1+28.5*Math.pow(Math.max(0,i+1)/NMAIN,.75));
/* mosse per un giocatore attento: capitolo 1 ≈ 5-6, capitolo 11 ≈ 12; il quinto livello è un piccolo picco, il boss ×1,45 */
function tMoves(c,s,boss){const b=5.5+.65*(Math.min(c,11)-1)+(c>11?.25*(c-11):0);return boss?b*1.45:b*[.9,1,1.05,1,1.1,1.18][Math.min(s,5)]}
function nWaves(c,s,boss){if(boss)return c<=7?2:3;if(c<=3)return s>=4?3:2;if(c<=7)return s<2?2:3;return s===0?2:3}
/* potenza di riferimento: eroine reclutabili fino a quel capitolo (le 4 più forti), livello atteso, evoluzioni tipiche ed equipaggiamento */
const EVO_AT=c=>c<=2?0:c<=4?1:c<=7?2:c<=9?3:4;
function refTeam(i){const c=MAIN[i].ch,L=Math.round(lvAt(i-1));
 const pool=HEROES.filter(h=>!h.rc&&(h.start||(h.ch&&h.ch<c))).map(h=>{const k=KEYS[h.r],e=EVM[Math.min(EVO_AT(c),6)];return{atk:CURVES[k].atk[L-1]*e,hp:CURVES[k].hp[L-1]*e}}).sort((a,b)=>b.atk-a.atk).slice(0,4);
 const x=i/(NMAIN-1),wAtk=3+150*Math.pow(x,1.6),gHp=250+5200*Math.pow(x,1.5);
 return{atk:pool.reduce((a,h)=>a+h.atk,0)/4+wAtk,hp:pool.reduce((a,h)=>a+h.hp+gHp,0)}}
/* fattori tarati con le simulazioni (bot attento e bot distratto, 10+10 partite per livello) */
/* correzione per mondo: le meccaniche della board (bombe ardenti, sigilli, muri) pesano in modo diverso; i mondi futuri partono da 1 */
const WTUNE={1:1.4,2:1,3:1.1,4:1,5:.8,6:.7,7:1.4,8:.75,9:.75,10:1.3,11:2},BTUNE={1:1.35,2:1,3:.85,4:.65,5:.6,6:1.1,7:1.5,8:1.3,9:1.3,10:2,11:2.9};
const hpF=(c,boss)=>(c<=3?1.05:c<=9?1.4:1.3)*(boss?1.05:1),atF=(boss,c)=>boss?1.3:c>=7?2.4:2;
function rebalance(){
 STAGES.forEach(st=>{if(st.world)return;const i=st.mi,c=st.ch,s=+st.id.split('-')[1]-1,boss=!!st.boss,ref=refTeam(i);
  /* ondate: si tengono prima e ultima, si tolgono quelle di mezzo o si duplica la prima */
  let w=st.waves.map(x=>x.map(f=>({...f})));const nw=nWaves(c,s,boss);while(w.length>nw)w.splice(1,1);while(w.length<nw)w.splice(1,0,w[0].map(f=>({...f})));
  const T=tMoves(c,s,boss),hpTot=T*BAL.K*ref.atk*BAL.ATK_REF*hpF(c,boss);
  /* quote di Vita per ondata: come progettate, ma nell'ondata del boss almeno il 55% */
  let wh=w.map(x=>x.reduce((a,f)=>a+f.hp,0));const sum=wh.reduce((a,b)=>a+b,0);let sh=wh.map(v=>v/sum);
  if(boss){const bi=w.findIndex(x=>x.some(f=>EN[f.k].boss));if(bi>=0&&sh[bi]<.55){const r=(1-.55)/(1-sh[bi]);sh=sh.map((v,k)=>k===bi?.55:v*r)}}
  w.forEach((x,k)=>{const wsum=x.reduce((a,f)=>a+f.hp,0);x.forEach(f=>{f.hp=Math.max(100,Math.round(hpTot*sh[k]*f.hp/wsum/50)*50)})});
  /* attacco: ogni colpo vale una quota fissa della Vita di riferimento (danno costante e leggibile, niente colpi da KO) */
  const dC=(c===1?.55:c===2?.75:c===3?.9:1+.02*(c-4))*(boss?1.1:s===4?1.1:1)*(i<2?.6:1);
  w.flat().forEach(f=>{const e=EN[f.k];f.cd=Math.max(1,f.cd-1);const hf=e.boss?.16:e.elite?.1:.06;f.atk=Math.max(10,Math.round(hf*dC*atF(boss,c)*(boss?(BTUNE[c]||1):(WTUNE[c]||1))*ref.hp*BAL.HP_REF*f.cd/10)*10);f.def=e.boss?Math.round(ref.atk*.7):e.elite&&c>=2?Math.round(ref.atk*.35):0});
  st.waves=w;st.T=T;st.par=Math.ceil(T*1.3);
  st.exp=Math.max(10,Math.round(xpTo(lvAt(i))-xpTo(lvAt(i-1))));
  st.gold=Math.round(400*Math.pow(1.06,i)*(boss?2.5:1)/50)*50;
  st.obj=stObj(c,s,boss)})}
/* ---- capitoli 4-104: nemici costruiti dal modello di potenza (PW in game.js) ----
   Livelli normali: facili per una squadra in linea con il capitolo (si vincono anche un po' indietro).
   Boss: un muro, tarato sulla squadra di fine capitolo: spesso si torna dopo essersi potenziati (fusioni, oggetti, ripetizioni). */
const EPB={K:19,KB:13,HPN:1.05,HPB:1.7,ATN:.85,ATB:1.15,AF:9,AFB:11,XP1:.75};
/* dic 2026: un po' più di sfida dal capitolo 6 (al 100% dal 26): nemici +15% vita e +12% attacco */
const epHard=c=>Math.max(0,Math.min(1,(c-6)/20));/* tarati con i bot (tools/sim): livelli normali vinti quasi sempre, boss vinti dal bot bravo con la squadra in linea, spesso persi due capitoli indietro */
const epMoves=(c,s,boss)=>{const g=(Math.min(c,104)-4)/100;return boss?12+4*g:(7.5+2.5*g)*[.9,1,1.05,1,1.1,1.12,1.15][Math.min(s,6)]};
/* ---- taratura dei boss, uno per uno (31/12/2026, tools/sim/tara_boss.py) ----
   Ogni boss ha effetti diversi e alcune coppie (Sabotaggio + Prosciugare, Silenzio + Scudo) lo rendevano imbattibile: il fattore corregge attacco (k) e vita (√k).
   Obiettivo per un giocatore attento con la squadra in linea: 78% di vittorie al capitolo 4, che scende fino al 50% al 104;
   12 punti in meno ogni 10 capitoli («grandi muri»). Solo boss della storia: gli altri modi di gioco non cambiano. Dal capitolo 4 al 104: */
const BOSSK=[1.15,1.2,1.15,1.05,0.8,0.77,0.85,0.71,0.62,0.67,0.76,0.81,0.91,1.03,1.01,0.86,0.92,0.85,0.84,0.96,0.92,1,1.06,1.14,1.18,1.23,1.17,0.98,0.88,0.93,0.83,0.98,0.94,0.99,1.07,0.98,1.12,1.12,0.92,0.93,0.88,0.91,0.88,0.97,0.93,0.94,1.27,1.11,1,0.88,0.82,0.81,0.83,0.86,0.84,0.91,0.89,1.03,1.03,0.87,0.84,0.79,0.81,0.8,0.84,0.94,0.97,0.96,1.03,1.03,0.91,0.77,0.77,0.75,0.74,0.75,0.85,0.78,0.8,1.07,1.11,0.91,0.88,0.8,0.72,0.8,0.99,1.02,1.02,1,1.1,1.15,1.03,0.85,0.87,0.8,0.88,0.88,0.91,0.81,0.97];
function epBal(st,N,cc,ss){const c=cc||st.ch,s=ss!=null?ss:+st.id.split('-')[1]-1,boss=!!st.boss,x=boss?c:c-1+s/N,ref=pwTeam(x),T=epMoves(c,s,boss);
 const w=st.waves,hpTot=T*(boss?EPB.KB:EPB.K)*ref.atk*(boss?EPB.HPB:EPB.HPN)*(1+.15*epHard(c));
 let sh=w.map(x=>x.reduce((a,f)=>a+f.hp,0));const sum=sh.reduce((a,b)=>a+b,0);sh=sh.map(v=>v/sum);
 if(boss){const bi=w.findIndex(x=>x.some(f=>EN[f.k].boss));if(bi>=0&&sh[bi]<.6){const r=.4/(1-sh[bi]);sh=sh.map((v,k)=>k===bi?.6:v*r)}}
 w.forEach((y,k)=>{const ws=y.reduce((a,f)=>a+f.hp,0);y.forEach(f=>{f.hp=Math.max(100,Math.round(hpTot*sh[k]*f.hp/ws/50)*50)})});
 const dC=(1+.4*(c-4)/100)*(boss?EPB.ATB:EPB.ATN)*(1+.12*epHard(c));
 w.flat().forEach(f=>{const e=EN[f.k],hf=e.boss?.16:e.elite?.1:.06;f.atk=Math.max(10,Math.round(hf*dC*(boss?EPB.AFB:EPB.AF)*ref.hp*f.cd/10/10)*10);f.def=e.boss?Math.round(ref.atk*.5):e.elite?Math.round(ref.atk*.25):0});
 if(boss&&cc==null){const k=BOSSK[c-4]||1;w.flat().forEach(f=>{f.hp=Math.max(100,Math.round(f.hp*Math.sqrt(k)/50)*50);f.atk=Math.max(10,Math.round(f.atk*k/10)*10)})}
 st.T=T;st.par=Math.ceil(T*1.3);
 /* esperienza: la prima vittoria porta il 75% della crescita prevista per quel livello; il resto arriva dalle ripetizioni e dagli altri modi di giocare */
 const L0=pwI(PW.L,c-1+s/N),L1=pwI(PW.L,c-1+(s+1)/N);st.exp=Math.max(50,Math.round(EPB.XP1*(xpTo(L1)-xpTo(L0))/10)*10)}
/* ---- copie delle carte per le fusioni ----
   Obiettivo: i 4 titolari arrivano a SR (8 copie) verso il capitolo 15 e a LMAX (128 copie) a fine storia.
   cpTot(x) = copie complessive che la squadra dovrebbe avere al punto x della storia; cpNeed(x) = copie che servono per capitolo.
   Il 60% arriva dalle prime vittorie dei livelli (in modo regolare), il resto da ripetizioni, forzieri delle missioni, buste, Inferi. */
const cpTot=x=>4*Math.pow(2,pwI(PW.R,x)),cpNeed=x=>Math.max(.5,cpTot(x+.5)-cpTot(x-.5));
/* le copie vanno al titolare più indietro (conta il valore di tutte le sue copie, rarità comprese) */
const cpVal=h=>rkCounts(h,'h').reduce((a,n,r)=>a+n*Math.pow(2,r),0);
/* le 4 eroine iniziali: dal capitolo 20 ricevono meno copie da buste e premi giornalieri (red=1: metà delle copie a loro va perse; quelle per le reclute in squadra restano) */
const STARTERS=['aurea','nerea','brace','silvana'],starterSlow=()=>pwNow()>=20;
function cpGive(n,red){const got={};for(let k=0;k<n;k++){const ids=[...new Set(S.team)].filter(id=>HERO[id]&&!HERO[id].guest);if(!ids.length)break;const id=ids.sort((a,b)=>cpVal(HERO[a])-cpVal(HERO[b]))[0],cc=ensureC().cards;if(red&&STARTERS.includes(id)&&starterSlow()&&k%2===1)continue;cc['h:'+id]=(cc['h:'+id]||0)+1;got[id]=(got[id]||0)+1}
 return Object.keys(got).map(id=>[HERO[id],got[id]])}
/* punto della storia raggiunto dal giocatore (capitolo frazionario) */
function pwNow(){let c=1;STAGES.forEach(x=>{if(typeof x.ch==='number'&&!x.world&&!x.hell&&S.stars[x.id]&&x.ch>c)c=x.ch});const L=STAGES.filter(x=>x.ch===c&&!x.world),d=L.filter(x=>S.stars[x.id]).length;return c-1+d/(L.length||7)}
/* ---- farmare (31/12/2026) ----
   Chi è meno abile passa i boss rafforzando la squadra: ripetere i livelli della storia (dal capitolo 4) rende molto di più a chi è in linea o indietro
   rispetto a quel capitolo, e sempre meno man mano che la squadra lo supera. Così un muro si passa con un giorno di ripetizioni, ma la sfida non si spegne.
   farmQ = forza della squadra / forza prevista dal modello PW in quel capitolo; farmF = moltiplicatore dei premi. */
const FARM=[[1,4],[1.1,3.3],[1.2,2.2],[1.3,1.4],[1.4,1]],FARM_CP=75;/* FARM_CP: ripetizioni al massimo bonus per raddoppiare le copie della squadra (= una rarità in più a tutti) */
const farmOk=st=>!!st&&typeof st.ch==='number'&&st.ch>=4&&!st.world&&!st.hell&&!st.arena&&!st.nv&&!st.xm;
function farmQ(ch){const L=S.team.filter(id=>HERO[id]).map(id=>stats(HERO[id])),R=pwTeam(ch);return Math.sqrt(L.reduce((a,s)=>a+s.atk,0)/4/R.atk*L.reduce((a,s)=>a+s.hp,0)/R.hp)}
const farmF=st=>farmOk(st)?Math.round(pwI(FARM,farmQ(st.ch))*10)/10:1,farmTx=f=>String(f).replace('.',',');
/* livello migliore da ripetere: l'ultimo già vinto della storia, boss esclusi */
const farmBest=()=>{let b=-1;STAGES.forEach((s,i)=>{if(farmOk(s)&&!s.boss&&S.stars[s.id]&&(b<0||s.ch>=STAGES[b].ch))b=i});return b};
/* pezzo da farmare: copia (un grado sotto, quindi ne bastano 2 per salire) di un oggetto indossato, a cominciare da quelli di rarità più bassa (metà della forza viene dall'equipaggiamento) */
function farmItem(f){if(f<=1||Math.random()>=(f-1)/2.3)return null;const L=S.team.filter(id=>HERO[id]).flatMap(id=>S.heroes[id].eq).map(u=>u&&S.inv.find(x=>x.u===u)).filter(x=>x&&ITEM[x.id]&&(x.s||0)<itemMaxRk(x.id));if(!L.length)return null;
 /* conta anche le copie già nello zaino: si finisce un pezzo prima di passare al successivo */
 const v=x=>S.inv.reduce((a,y)=>a+(y.id===x.id?Math.pow(2,y.s||0):0),0),m=Math.min(...L.map(x=>x.s||0)),P=L.filter(x=>(x.s||0)===m).sort((a,b)=>v(b)-v(a));return{it:ITEM[P[0].id],s:Math.max(0,m-1)}}
function battleCopies(st,first,f){let n=0;
 if(typeof st.ch==='number'&&st.ch>=4&&!st.world&&!st.hell){const N=STAGES.filter(x=>x.ch===st.ch&&!x.world).length||7,s=+st.id.split('-')[1]-1,x0=st.ch-1+s/N,x1=x0+1/N;
  n=first?Math.floor(.6*cpTot(x1))-Math.floor(.6*cpTot(x0)):(()=>{const e=Math.max(Math.min(.6,.02*cpNeed(x1)),((f||1)-1)/2.3*cpTot(x1)/FARM_CP);return Math.floor(e)+(Math.random()<e%1?1:0)})()}
 else n=Math.random()<(first?.25:.05)?1:0;
 return n?cpGive(n):null}
/* ---- stelle: 1 per la vittoria, 1 entro le mosse, 1 per un obiettivo del livello ---- */
const OBJ={hp:{t:v=>`Finisci con almeno il ${v}% di vita`,ok:(b,v)=>b.hp>=v},
 chain:{t:v=>`Fai una catena da ${v} gemme`,ok:(b,v)=>b.chain>=v},
 combo:{t:v=>`Raggiungi una Combo ${v}`,ok:(b,v)=>b.combo>=v},
 skill:{t:v=>`Usa ${v} abilità delle eroine`,ok:(b,v)=>b.skill>=v},
 weak:{t:v=>`Colpisci una debolezza con ${v} gemme del colore giusto`,ok:(b,v)=>(b.wch||0)>=v}};/* dic 2026: obiettivi «in un colpo», fattibili anche in battaglie corte */
function stObj(c,s,boss){if(boss)return['hp',c<=3?50:40];const k=['hp','chain','combo','skill','weak'][(c*3+s)%5];
 return[k,k==='hp'?50:k==='chain'?(c<=3?6:7):k==='combo'?2:k==='skill'?(c<=5?2:3):(c<=3?3:c<=7?4:5)]}
const objText=st=>st.obj?OBJ[st.obj[0]].t(st.obj[1]):'';
/* ---- economia ---- */
/* oro di riferimento = oro del livello a cui è arrivato il giocatore (per premi giornalieri, Collezione, sacchetti) */
/* premi in oro (missioni, forzieri, accesso, collezione, traguardi): il doppio dell'oro di un livello del capitolo raggiunto per ogni unità, così l'oro arriva in abbondanza */
const GOLD_RW=2;const goldRw=m=>goldRef()*m*GOLD_RW;
function goldRef(){const x=pwNow();if(x>=3)return pwGold(Math.floor(x)+1);const i=MAIN.findIndex(s=>!S.stars[s.id]&&s.ch<=3);return(MAIN[i<0?20:i]||MAIN[0]).gold}
/* evoluzioni più raggiungibili: le copie arrivano da ogni prima vittoria, dalle repliche e dalle buste */
EVC.splice(0,6,2,3,5,8,12,16);EVG.splice(0,6,1500,4000,9000,16000,25000,40000);
/* buste: carte personaggio un po' più frequenti */
SLOT4[5]=4;SLOT5[5]=14;SLOT5[2]=56.6;
/* reclute dei mondi bonus: bastano 10 stelle nei primi livelli; quelle della storia ne chiedono REC_ST (battle.js) */
HEROES.forEach(h=>{if(h.need)h.need=Math.min(h.need,10)});
rebalance();

/* ---- livelli degli eroi con l'oro (dic 2026) ----
   Un livello costa 950 × 1,07^livello (2.450 al 14, 7.200 al 30, 24.300 al 48, 64.800 al 60, 95.000 al 68):
   più o meno l'oro di un livello di storia del capitolo in cui quel livello è previsto (modello PW).
   1 → 68 costa circa 1,4 milioni a eroe. Metà prezzo per chi è più di 10 livelli sotto il tuo eroe più forte (recupero delle riserve). */
const LVG_A=950,LVG_B=1.07;
const lvGoldBase=L=>Math.max(100,Math.round(LVG_A*Math.pow(LVG_B,L)/10)*10);
const lvTopOwned=()=>HEROES.filter(owned).reduce((m,x)=>Math.max(m,(S.heroes[x.id]||{}).lv||1),1);
function lvGold(h,L){L=L||S.heroes[h.id].lv;const c=lvGoldBase(L);return L<=lvTopOwned()-10?Math.round(c/2/10)*10:c}
/* quanti livelli si possono comprare adesso e a che prezzo totale (fino al tetto di rarità/livello giocatore e all'oro disponibile) */
function lvMaxBuy(h){const st=S.heroes[h.id],cap=lvCap(h);let L=st.lv,g=0,n=0;while(L<cap){const c=lvGold(h,L);if(g+c>S.gold)break;g+=c;L++;n++}return{n,g}}
function lvBuy(h,max){const st=S.heroes[h.id],cap=lvCap(h);let n=0;do{if(st.lv>=cap)break;const c=lvGold(h,st.lv);if(S.gold<c)break;S.gold-=c;st.lv++;st.exp=0;n++}while(max);return n}
