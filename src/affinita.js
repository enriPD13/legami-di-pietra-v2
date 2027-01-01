/* ================= AFFINITÀ (Enrico, 31/12/2026) =================
   Un valore da 0 a 5 cuori per ogni COPPIA di personaggi che naviga insieme: cresce solo con le Spedizioni della Nave.
   Non è l'affinità di trama delle 4 eroine (S.sto.aff, scelte.js), che decide i finali.
   Punti a viaggio: 1/2/4 per 2/4/8 ore (metà se va male), doppi se sono della stessa epoca; la stessa epoca parte da 1 cuore.
   Effetti: in mare fino a +10% successo e bottino, +25% esperienza (media delle coppie a bordo);
   nei livelli +1% ATK a cuore a ciascuna, con la compagna di squadra a cui è più legata (non nell'Arena: classifiche alla pari);
   a 3 e 5 cuori una scena e dei Frammenti di ricordo.
   Stato: S.nave.af = {'idA|idB': punti}, S.nave.afs = {'idA|idB': scena più alta già premiata}. */
const AF_T=[6,16,32,56,90],AF_PT=[1,2,4],AF_FR={3:3,5:8};
const afK=(a,b)=>a<b?a+'|'+b:b+'|'+a,afSame=(a,b)=>{const k=bondKey(HERO[a]);return k!=null&&k===bondKey(HERO[b])};
const afMap=()=>{const N=navS();return N.af||(N.af={})};
/* le coppie fisse (coppie.js) partono da 2 cuori, poi da 3 */
const afMin=(a,b)=>[afSame(a,b)?AF_T[0]:0,AF_T[1],AF_T[2]][cpLv(a,b)];
const afPts=(a,b)=>Math.max(afMap()[afK(a,b)]||0,afMap()[afK(a,b)]==null||cpLv(a,b)?afMin(a,b):0);
/* cuori con la parte decimale (2,4 = a metà strada tra 2 e 3) */
function afV(p){let i=0;while(i<5&&p>=AF_T[i])i++;if(i>=5)return 5;const a=i?AF_T[i-1]:0;return i+(p-a)/(AF_T[i]-a)}
const afHe=(a,b)=>Math.floor(afV(afPts(a,b)));
/* media delle coppie di un gruppo; con «of» solo le coppie di quel personaggio */
function afMean(ids,of){let s=0,n=0;ids.forEach((a,i)=>ids.slice(i+1).forEach(b=>{if(of&&a!==of&&b!==of)return;s+=afHe(a,b);n++}));return n?s/n:0}
const afList=()=>Object.entries({...Object.fromEntries(COPPIE.filter(c=>cpLv(c.a,c.b)).map(c=>[afK(c.a,c.b),0])),...afMap()}).map(([k,p])=>{const[a,b]=k.split('|');p=afPts(a,b);return{a,b,p,v:afV(p)}}).filter(x=>HERO[x.a]&&HERO[x.b]&&x.p>0);
function afGain(hs,d,ok){const M=afMap(),N=navS(),out=[];N.afs=N.afs||{};hs.forEach((a,i)=>hs.slice(i+1).forEach(b=>{const k=afK(a,b),p0=afPts(a,b),o=Math.floor(afV(p0));
  M[k]=Math.min(AF_T[4],p0+Math.max(1,Math.round(AF_PT[d]*(ok?1:.5)))*(afSame(a,b)||cpLv(a,b)?2:1));const n=Math.floor(afV(M[k]));let sc=0;
  [3,5].forEach(s=>{if(n>=s&&(N.afs[k]||0)<s){N.afs[k]=s;sc=s;spxS().fr+=AF_FR[s]}});out.push({a,b,o,n,sc})}));return out}
/* cuori disegnati: --v è la parte piena */
const afH=v=>`<i class="afh" style="--v:${Math.round(v*20)}%" role="img" aria-label="${v.toFixed(1).replace('.',',')} cuori su 5"></i>`;
const afRow=(a,b,x)=>{const v=afV(afPts(a,b));return`<div class="afr"><span class="nvsqi"><img src="${heroChibi(HERO[a])}" alt=""><img src="${heroChibi(HERO[b])}" alt=""></span><span><b>${esc(HERO[a].name)}<br>${esc(HERO[b].name)}</b>${afH(v)}${x?`<em>${x}</em>`:''}${cpLv(a,b)?`<em class="cpe">${cpLv(a,b)>1?'Coppia fissa':'Innamorati'}</em>`:''}</span></div>`};
/* ---- in battaglia ---- */
const afBest=(id,ids)=>ids.filter(x=>x!==id).map(x=>[x,HERO[x]&&HERO[id]?afHe(id,x):0]).sort((a,b)=>b[1]-a[1])[0]||[null,0];
/* la stessa epoca ha già il suo +10%: il cuore di partenza non conta finché non hanno navigato davvero insieme */
const afWar=ids=>ids.map(id=>[id,...afBest(id,ids.filter(x=>x===id||afMap()[afK(id,x)]||cpLv(id,x)))]).filter(x=>x[2]>0);
function afApply(){if(stage.arena||!(S.nave&&S.nave.af)&&!cpIn(TEAM.map(u=>u.id)))return;afWar(TEAM.map(u=>u.id)).forEach(([id,,n])=>{const u=TEAM.find(q=>q.id===id);u.atk=Math.round(u.atk*(1+.01*n))})}
{const ts=teamSummary;teamSummary=function(mode){const r=ts(mode);if(!(S.nave&&S.nave.af)&&!cpIn(S.team))return r;const W=afWar(S.team);
 if(mode==='abil'){W.forEach(([id,b,n])=>r.bon.push({who:[HERO[id]],t:'Affinità con '+HERO[b].name,d:'+'+n+'% ATK',me:1,ic:'💞'}));return r}
 return r+(W.length?`<p class="note ok">💞 Affinità: ${W.map(([id,,n])=>esc(HERO[id].name)+' +'+n+'% ATK').join(' · ')}</p>`:'')}}
/* ---- scene: a = chi parla per prima, b = l'altra; frasi senza genere, vanno bene per tutti ---- */
const AF_SC={3:[
 ['a:Remi storti, vento contrario e tu che canti. Dovrei protestare.','b:Dovresti. Però tieni il tempo benissimo.','a:Non dirlo a nessuno.'],
 ['b:Hai diviso l\'ultima galletta in due parti uguali.','a:Quasi uguali.','b:L\'ho visto. La tua era più piccola.'],
 ['a:Stanotte la guardia toccava a me. Perché non mi hai dato la sveglia?','b:Dormivi così bene che il mare ha abbassato la voce. Ho fatto lo stesso.'],
 ['b:Nella mia epoca, di gente come te si diceva: meglio averla accanto che di fronte.','a:Nella mia si diceva uguale. Ma a voce più bassa.'],
 ['a:Quanto dista casa tua?','b:Qualche secolo. E la tua?','a:Qualche secolo, ma dall\'altra parte.','b:Allora a metà strada ci siamo già.'],
 ['b:Devo confessarti una cosa: il nodo che ha ceduto l\'avevo fatto io.','a:Lo so. Per questo ne avevo fatto un altro sotto.'],
 ['a:Se la nave affonda, che cosa salvi per prima?','b:La zuppa.','a:Parlavo sul serio.','b:Anch\'io. Tu sai nuotare, la zuppa no.'],
 ['b:Lumen annota tutto nel diario. Anche come russiamo.','a:Io non russo.','b:Pagina quarantadue. C\'è pure un disegno.'],
 ['a:Prima parlavi con le onde.','b:Rispondono poco, ma ascoltano bene. Come te, all\'inizio.','a:E adesso?','b:Adesso rispondi anche troppo.'],
 ['b:Tre tempeste insieme, e ancora non so che cosa ti fa paura.','a:La quarta.','b:Allora la quarta la facciamo in due.']],
5:[
 ['a:Stavo pensando a quanto ti devo.','b:Niente. Abbiamo remato in due.','a:Appunto. Con un remo solo si gira in tondo.'],
 ['b:Quando le Pietre torneranno al loro posto, anche noi torneremo al nostro.','a:Allora spero che le Pietre se la prendano comoda.'],
 ['a:Tieni questo sasso. Viene dalla mia epoca, non vale niente.','b:Hai attraversato i secoli con un sasso in tasca?','a:Aspettavo qualcuno che non ridesse.','b:… Non sto ridendo.'],
 ['b:Nell\'ultima onda hai lasciato il timone per afferrarmi la mano.','a:Il timone se la cava.','b:I timoni non se la cavano mai.','a:Le mani nemmeno. Ho scelto.'],
 ['a:Se nei libri di storia non trovi il mio nome, lo scrivi tu?','b:A matita.','a:A matita?','b:Così resta spazio per il seguito.'],
 ['b:Una volta combattevo per vincere.','a:E ora?','b:Ora combatto per tornare qui con te a lamentarmi della zuppa.'],
 ['a:Lumen dice che certi legami lasciano un segno perfino sulla nave.','b:E noi?','a:Guarda la prua. Stanotte sono comparse due tacche vicine.','b:Quella storta è la tua.'],
 ['b:Non ti ho mai chiesto perché hai accettato di partire.','a:Per curiosità.','b:E perché sei ancora qui?','a:La curiosità mi è passata. Il resto no.'],
 ['a:Promettimi una cosa: se mi perdo tra le epoche, non venirmi a cercare.','b:No.','a:Non ci hai nemmeno pensato.','b:Ci ho pensato molte spedizioni fa.'],
 ['b:Il mare oggi è uno specchio.','a:E che cosa ci vedi?','b:Due facce stanche che non farebbero cambio con nessuno.']]};
const AF_SCE={3:[
 ['a:Nessun altro a bordo ride a questa battuta.','b:Nessun altro a bordo viene da dove veniamo noi.'],
 ['b:Ti ricordi che odore aveva l\'aria, dalle nostre parti?','a:Fumo, pane e guai.','b:Soprattutto guai.']],
5:[
 ['a:I libri ci mettono nello stesso capitolo.','b:A volte anche su fronti opposti.','a:I libri non hanno mai visto questa barca.'],
 ['b:Potremmo tornare indietro e cambiare ogni cosa.','a:E rischiare di non incontrarci qui?','b:… Passami il remo.']]};
const afHash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function afLines(a,b,n){const k=afK(a,b),cp=cpLv(a,b)&&cpOf(a,b),L=cp?[cp.sc[n]]:(afSame(a,b)?AF_SCE:AF_SC)[n],[x,y]=k.split('|');return L[afHash(k+n)%L.length].map(l=>[l[0]==='a'?x:y,l.slice(2)])}
function afSpk(id,side){const h=HERO[id],s=SPK[h.rid]||SPK[id];return Object.assign({},s||{ph:h.name[0],col:CLSC[h.cls]},{n:h.name,side})}
async function afScene(a,b,n){const L=afLines(a,b,n),x=L[0][0];SPK._afa=afSpk(x,'l');SPK._afb=afSpk(x===a?b:a,'r');await playDialog(L.map(([id,t])=>[id===x?'_afa':'_afb',t]))}
/* ---- pagina Affinità: tutte le coppie, con le scene da rivedere ---- */
function afPage(){const L=afList().sort((p,q)=>q.v-p.v),D=navS().afs||{};
 navPage(`${navHead('Affinità')}<p class="note shn nvi">Chi naviga insieme si lega. Più cuori in media a bordo: fino a <b>+10%</b> successo e bottino, <b>+25%</b> esperienza. Nei livelli ognuna prende <b>+1% ATK a cuore</b> con la compagna di squadra a cui è più legata. Stessa epoca: si parte da un cuore e si cresce il doppio. Le coppie fisse della storia partono da tre.</p>
 <div class="afgr pg">${L.map(p=>{const s=D[afK(p.a,p.b)]||0;return`<div class="afcd">${afRow(p.a,p.b)}<div class="afbt">${[3,5].map(n=>s>=n?`<button type="button" class="btn2" data-s="${p.a}|${p.b}|${n}">Scena ${n===3?1:2}</button>`:`<span>scena a ${n} cuori</span>`).join('')}</div></div>`}).join('')||'<p class="note">Ancora nessuna coppia. Manda almeno due reclute nella stessa spedizione.</p>'}</div>`,navExp);
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const[x,y,n]=b.dataset.s.split('|');afScene(x,y,+n)})}
NEWS.unshift('La Nave: nelle Spedizioni ora partono fino a 4 reclute, che guadagnano esperienza e Affinità. E si possono ordinare per livello, oggetti, classe…');
