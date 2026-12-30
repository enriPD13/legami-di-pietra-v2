/* ================= SPLENDORE, IL DRAGO DEI DESIDERI =================
   Drago d'oro antico, saggio e incredibilmente vanitoso. Quando un capitolo ha tre stelle in tutte e sette le tappe
   (le "sette stelle del dragone") appare come una divinità e concede un desiderio: una carta fra tre coperte,
   con premi rari e rarissimi bilanciati sul capitolo. Ogni tanto fa capolino anche nei dialoghi della storia (chibi).
   Nessuno sa da che parte stia: aiuta le eroine, parla con l'Eco del Collezionista, si prende il merito di tutto.
   La storia ci scherza sopra: ogni volta che gli si chiede quale sia il suo ruolo, cambia argomento parlando di sé. */
SPK.splendore={n:'Splendore',img:'dlg_splendore',cut:1,side:'r'};
addCard({id:'p:splendore',t:'npc',r:6,n:'Splendore',img:'img/pt_splendore_carta.jpg',pack:['valle'],cat:'spec'});
const DRAGON_TALK={
 1:[['splendore','Fermi. Inchinatevi. No, più in basso. Ecco: così si saluta il drago più splendido mai esistito.'],['aurea','E tu saresti…?'],['splendore','Splendore. Concedo un desiderio a chi sconfigge un boss. Perché? Perché sono generoso. E perché mi annoio.'],['silvana','Lavori per il Collezionista?'],['splendore','Lavoro per me stesso, tesoro. Scegli una carta, prima che cambi idea.']],
 2:[['splendore','Di nuovo voi. Il drago del vulcano era un mio lontano cugino. Molto meno bello di me, come avrete notato.'],['brace','L\'abbiamo appena sconfitto.'],['splendore','Lo so. Ho preso appunti. E ho applaudito. Dentro di me, con discrezione.']],
 3:[['nerea','Da che parte stai, alla fine?'],['splendore','Dalla parte migliore: la mia. Domanda successiva.'],['lumen','Non c\'è una domanda successiva.'],['splendore','Perfetto. Allora parliamo della mia criniera.']],
 4:[['splendore','Roma. Mi avevano dedicato una statua, sapete? Poi l\'hanno fusa per farci monete. Ingrati.'],['aurea','Monete d\'oro?'],['splendore','Ovviamente. Anche da fuso, valevo una fortuna.']],
 5:[['splendore','La Sfinge fa indovinelli. Io faccio complimenti. A me stesso, soprattutto.'],['lumen','L\'Eco del Collezionista dice di averti incontrato.'],['splendore','Tutti dicono di avermi incontrato. È il prezzo della fama.']],
 6:[['silvana','Ti abbiamo visto parlare con l\'Eco, nel labirinto.'],['splendore','Parlo con chiunque mi ammiri. Lui mi ammirava molto. Voi un po\' meno. Ci lavoreremo.'],['nerea','Questo non è un sì e nemmeno un no.'],['splendore','Esatto. Si chiama classe.']],
 7:[['splendore','Il Signore senza volto? Che spreco. Se avessi il mio volto, non lo nasconderei mai.'],['brace','Ci dai una mano contro il Collezionista o no?'],['splendore','Vi do una carta. Per un drago della mia statura è già un gesto di amore smisurato.']],
 8:[['aurea','Perché ci aiuti, davvero?'],['splendore','Chi ha detto che vi aiuto? Forse sto solo scegliendo chi vincerà, per poter dire che era merito mio.'],['aurea','È la cosa più onesta che tu abbia mai detto.'],['splendore','Non ci fare l\'abitudine.']],
 9:[['splendore','Il Curatore voleva mettermi in una teca. Gli ho spiegato che nessuna teca è abbastanza grande per la mia magnificenza.'],['nerea','E lui?'],['splendore','Ha preso le misure. Scegliete in fretta, devo cambiare nascondiglio.']],
 10:[['splendore','MATRIARCA mi ha offerto un aggiornamento. Ho rifiutato: sono già la versione definitiva.'],['lumen','Ti ha offerto anche un posto nel suo consiglio?'],['splendore','Mi offrono sempre un posto. Io preferisco il centro della scena.']],
 11:[['lumen','Ultima Pietra. Ora ci dirai chi sei davvero?'],['splendore','Sono Splendore. Il resto è un dettaglio che lascio agli storici. Che, per inciso, mi adorano.'],['aurea','Quindi non lo sai nemmeno tu.'],['splendore','… Scegli una carta, ladra. È l\'ultimo desiderio della stagione.']]};
/* camei nella storia: a metà capitolo Splendore si intromette (dopo la tappa 3 nei capitoli dispari, prima della 4 nei pari) */
Object.entries(DRAGON_TALK).forEach(([c,l])=>{const id=c+(c%2?'-3':'-4'),st=STORY[id]=STORY[id]||{};if(c%2)st.post=[...(st.post||[]),...l];else st.pre=[...l,...(st.pre||[])]});
/* apparizione divina: sette tappe, tre stelle ciascuna = le sette stelle del dragone */
const DRAGON_INTRO='Sette tappe, tre stelle ciascuna. Avete raccolto le sette stelle del dragone: per antica legge, avete diritto a un desiderio.';
/* la prima volta si spiega la regola, poi l'apertura cambia a ogni capitolo */
const DRAGON_INTROS=['Sette stelle, tutte vostre. Le ho contate due volte: la seconda solo per farmi ammirare più a lungo.',
 'Le sette stelle del dragone, di nuovo riunite. Brillano quasi quanto me. Ho detto quasi.',
 'Sette tappe perfette. Mi avete costretto ad apparire. Che fatica essere così richiesto.',
 'Ho visto sette stelle allinearsi e ho pensato: finalmente qualcuno prepara il palco come si deve.',
 'Sette su sette. La perfezione mi commuove sempre: mi ricorda qualcuno.',
 'L\'antica legge è chiara: sette stelle, un desiderio. L\'antica legge l\'ho scritta io, in bella calligrafia.',
 'Avete chiamato? No? Le sette stelle dicono di sì, e io non deludo mai il mio pubblico.',
 'Sette stelle complete. Ero nel mezzo di un bagno di luce, ma per voi faccio un\'eccezione.',
 'Nessun errore in sette tappe. Comincio a sospettare che stiate imparando da me.',
 'Eccole, le mie sette stelle. Sì, mie: ve le avevo prestate. Le avete lucidate benissimo.',
 'Il cielo si apre, la luce scende, voi restate senza fiato. Sette stelle, e il copione è sempre splendido.'];
const wishIntro=ch=>!Object.keys(S.wish||{}).length?DRAGON_INTRO:DRAGON_INTROS[(+ch||0)%DRAGON_INTROS.length];
const DRAGON_WISH={
 1:['Sì, la luce divina la emano io. No, non ci sono riflettori. Sono semplicemente fatto così.','Guardatemi bene. È gratis, per ora.'],
 2:['Il vulcano ha smesso di eruttare per guardarmi arrivare. Succede spesso. Anche alle stelle cadenti.'],
 3:['Ho fermato le nuvole per fare l\'ingresso. Le nuvole si fermano sempre, quando passo. Per rispetto. O per invidia.'],
 4:['Nel Colosseo mi avrebbero acclamato per ore. Voi mi state fissando a bocca aperta da quattro secondi. Accetto lo stesso.'],
 5:['Le piramidi sono belle, ma nessuno le ha mai costruite a forma di me. Grave errore architettonico.'],
 6:['Un labirinto di specchi. Finalmente un posto dove posso ammirarmi da trecentosessanta angolazioni.'],
 7:['I ciliegi fioriscono quando arrivo. Lo so perché gliel\'ho chiesto io.','Esprimete il desiderio. Se il desiderio è vedermi ancora, è già esaudito.'],
 8:['Le lanterne si accendono al mio passaggio. Alcuni lo chiamano miracolo. Io lo chiamo martedì.'],
 9:['Mi hanno messo in una sala del museo. Poi hanno dovuto chiuderla: la gente piangeva di bellezza.'],
 10:['MATRIARCA mi ha scansionato. Ha restituito un errore: \'valore fuori scala\'. Me ne vanto ancora.'],
 11:['Il silenzio dello spazio è perfetto: così sentite meglio quanto sono magnifico.','Ultimo desiderio della stagione. Sceglietelo come se lo scegliessi io: con gusto.']};
/* capitoli senza frasi proprie: due frasi generiche a rotazione. I testi per capitolo arrivano da design/prompt-splendore-gemini.txt */
const DRAGON_ANY=['Sì, la luce divina la emano io. No, non ci sono riflettori. Sono semplicemente fatto così.','Guardatemi bene. È gratis, per ora.','Ho fermato le nuvole per fare l\'ingresso. Per rispetto, o forse per invidia.','Il silenzio attorno a me non è paura. È ammirazione che non trova le parole.','Esprimete il desiderio. Se il desiderio è vedermi ancora, è già esaudito.','Scegliete come sceglierei io: con gusto.','Alcuni lo chiamano miracolo. Io lo chiamo martedì.','Qualcuno prenda appunti: di giornate così belle, cioè con me, ce ne sono poche.','Non applaudite tutti insieme. Va bene, applaudite.','La modestia è una virtù. Me l\'hanno detto. Non ho chiesto altro.'];
const wishSay=ch=>DRAGON_WISH[ch]&&(ch<4||DRAGON_NEW)?DRAGON_WISH[ch]:[DRAGON_ANY[(ch*3)%10],DRAGON_ANY[(ch*3+1+ch%7)%10]].filter((t,i,L)=>L.indexOf(t)===i);
let DRAGON_NEW=0;/* 1 quando DRAGON_WISH contiene i testi nuovi: quelli da 4 a 11 parlavano dei mondi della v1 */
const chFull=ch=>STAGES.filter(s=>s.ch===ch&&!s.world).every(s=>(S.stars[s.id]||0)>=3);
const dragonStars=ch=>{const a=STAGES.filter(s=>s.ch===ch&&!s.world);return[a.reduce((t,s)=>t+Math.min(3,S.stars[s.id]||0),0),a.length*3]};
function dragonDivine(ch){return new Promise(res=>{const ov=$('pkov'),lines=[wishIntro(ch),...wishSay(ch)];let i=0;
 ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="divine"><div class="drays"></div><div class="dimg" style="background-image:url(img/dragon_divine.jpg)"></div>
  <div class="dstars">${Array.from({length:7},(_,k)=>`<i style="--a:${k*360/7}deg">★</i>`).join('')}</div>
  <div class="dbox"><b>Splendore · il Drago dei Desideri</b><p id="dtx"></p><span class="nx" id="dnx"></span></div></div>`;
 ov.classList.add('on');const dv=ov.querySelector('.divine'),step=()=>{if(i>=lines.length){dv.onclick=null;res();return}$('dtx').textContent=lines[i++];$('dnx').textContent=i<lines.length?'Tocca per continuare ▸':'Tocca per esprimere il desiderio ✦'};
 setTimeout(()=>{step();dv.onclick=step},900)})}
/* premi del desiderio: rari e rarissimi, scalati sul capitolo */
function wishPool(ch){ch=ch||1;const own=HEROES.filter(owned),c=ensureC(),pick=a=>a[Math.random()*a.length|0],out=[];
 const gLo=ch<=2?3:ch<=5?4:5,gHi=ch<=2?4:5,dv=m=>Math.round((50+ch*22)*m/10)*10,gd=Math.round((1500+ch*1200)/100)*100;
 const tries=[[2+ch*.6,()=>{const v=typeof v1Pick==='function'&&v1Pick();return v&&{card:v,tag:'Rarissima',r:9}}],
  [6+ch,()=>({card:CARD['c:'+pick(own).id],tag:'Rarissima',r:8})],
  [16,()=>({card:CARD['x:'+pick(own).id],tag:'Rara',r:7})],
  [14,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.w===Math.min(11,ch)&&i.rare)).id],tag:'Rarissima',r:8})],
  [20,()=>({card:CARD['i:'+pick(ITEMS.filter(i=>i.w===Math.min(11,ch+1)&&!i.rare)).id],tag:'Rara',r:6})],
  [16,()=>{const m=pick([1,1.5,2.4]),v=dv(m);return{k:'dia',v,t:v+' Diamanti',ic:'dia',tag:m>2?'Rarissima':'Rara',r:m>2?8:6}}],
  [12,()=>{const v=5+ch;return{k:'whg',v,t:v+' Clessidre d\'argento',ic:'whg',tag:'Rara',r:6}}],
  [10,()=>({k:'gold',v:gd,t:gd.toLocaleString('it-IT')+' Oro',ic:'gold',tag:'Rara',r:6})]];
 const tot=tries.reduce((a,t)=>a+t[0],0);let guard=0;
 while(out.length<3&&guard++<60){let x=Math.random()*tot,f=null;for(const t of tries){x-=t[0];if(x<0){f=t[1];break}}const r=f&&f();if(!r)continue;const key=r.card?r.card.id:r.k;if(out.some(o=>(o.card?o.card.id:o.k)===key))continue;out.push(r)}
 return out}
function wishFace(o){return o.card?cardFace(o.card):`<div class="cc r${o.r} wcur"><span class="ci-img" style="background-image:url(img/rw_${o.ic}.jpg)"></span><b class="cn">${esc(o.t)}</b><span class="cr">${o.tag==='Rarissima'?'★★':'★'}</span></div>`}
function wishGive(o){if(o.card){const g=grant(o.card);if(typeof clPts==='function'&&g.isNew){}}else if(o.k==='dia')addDia(o.v);else if(o.k==='whg')ensureC().whg+=o.v;else if(o.k==='gold')S.gold+=o.v;save();setGold()}
function dragonWish(ch){return new Promise(res=>{const ov=$('pkov'),pool=wishPool(ch);ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 ov.innerHTML=`<div class="wish"><div class="wdrag" style="background-image:url(img/pt_splendore.jpg)"></div><h2>Il desiderio di Splendore</h2><p class="wsub">Capitolo ${ch} · sette stelle del dragone</p><p class="note">Tre carte coperte. Ne puoi scegliere una sola: le altre le tiene lui, naturalmente.</p>
  <div class="wrow">${pool.map((o,i)=>`<button type="button" class="wc" data-i="${i}"><span class="wcin"><span class="wback"><i>✦</i></span><span class="wfront">${wishFace(o)}<em class="wtag ${o.tag==='Rarissima'?'r2':''}">${o.tag}</em></span></span></button>`).join('')}</div>
  <button type="button" class="btn" id="wok" hidden>Ottimo!</button></div>`;
 ov.classList.add('on');let done=false;
 ov.querySelectorAll('.wc').forEach(b=>b.onclick=()=>{if(done)return;done=true;const i=+b.dataset.i,o=pool[i];wishGive(o);S.wish=S.wish||{};S.wish[ch]=1;save();
  b.classList.add('flip','sel');if(typeof burstFx==='function')burstFx(ov,b.getBoundingClientRect(),'#ffd36b',30,.4);
  setTimeout(()=>{ov.querySelectorAll('.wc:not(.sel)').forEach(x=>x.classList.add('flip','miss'));$('wok').hidden=false;toast((o.card?o.card.n:o.t)+' ottenuto!')},900)});
 $('wok').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';res()}})}
async function dragonScene(ch){$('over').classList.remove('on');await dragonDivine(ch);await dragonWish(ch);$('over').classList.add('on')}
/* parte dopo una vittoria che completa le 21 stelle del capitolo, quando la schermata di vittoria è pronta */
{const fi=finish;finish=function(win,retired){const ch=stage&&stage.ch,go=win&&stage&&!stage.world&&!(S.wish&&S.wish[ch])&&!window.__NODRAGON;const r=fi(win,retired);
 if(go){const t=setInterval(()=>{if($('over').classList.contains('on')&&!$('pkov').classList.contains('on')&&!$('dlg').classList.contains('on')){clearInterval(t);if(chFull(ch))setTimeout(()=>dragonScene(ch),400)}},300)}return r}}
/* sulla mappa: contatore delle stelle del dragone del capitolo */
{const rm=renderMap;renderMap=function(){const r=rm.apply(this,arguments);const sm=document.querySelector('#maptabs .chl small');if(sm&&typeof selCh!=='undefined'&&!BCH[selCh]){const[a,b]=dragonStars(selCh);sm.innerHTML+=` · <span class="dsc${S.wish&&S.wish[selCh]?' got':''}">🐉 ${a}/${b}</span>`}return r}}
/* ===== Splendore e Budai: il teatrino =====
   Dal capitolo 14 (Età Assiale) Budai, il Monaco Ridente, torna spesso a trovare le eroine.
   Splendore lo considera il suo grande rivale (chi è più luminoso, più amato, più saggio, più panciuto…);
   Budai non gareggia con nessuno, ride e gli offre da mangiare. In fondo Splendore gli vuole bene e,
   capitolo dopo capitolo, lo lascia capire sempre di più. Camei dopo la tappa 2 (capitoli pari) o 5 (dispari). */
const BUDAI_TALK={
 14:[['splendore','Fermi tutti. Chi è quel signore che brilla?'],['budai','(ride panciuto) Brillo? È solo il sole sulla testa pelata, amico drago.'],['splendore','Nessuno brilla in mia presenza. È una regola. L\'ho scritta io.'],['budai','Allora brilliamo in due: la luce non finisce se la dividi. Pesca?'],['splendore','… Prendo la pesca. Ma la rivalità resta.']],
 16:[['budai','(tira fuori un mandarino dal sacco) Chi indovina cosa c\'è nel mio sacco vince il mandarino!'],['nerea','Altri mandarini?'],['budai','Brava! Il sacco è pieno di ciò che regalo, quindi non pesa mai.'],['splendore','Il mio tesoro pesa tonnellate. Quindi vale di più.'],['budai','(ride) E chi lo porta, il tuo tesoro, amico?'],['splendore','… Io. Sulla schiena. Ogni giorno. Cambiamo argomento.']],
 19:[['splendore','Ho contato i bambini che mi hanno salutato oggi: sette.'],['budai','Io non li ho contati: ho dato caramelle a tutti.'],['splendore','Quanti erano?'],['budai','Tutti quelli che avevano fame.'],['splendore','Questo non è un numero. Non vale.'],['silvana','Però avevano tutti in mano una caramella sua.']],
 23:[['budai','(si siede su un sasso) Sapete qual è la montagna più difficile da scalare?'],['brace','L\'Everest.'],['budai','La propria testa! Ma quella del drago è più alta di tutte.'],['splendore','Ovviamente. La mia testa è la vetta del creato.'],['aurea','Non era un complimento.'],['splendore','Io scelgo come prenderla.']],
 26:[['splendore','Ho deciso: da oggi rido anch\'io. Così vediamo chi ride meglio.'],['splendore','Ah. Ah. Ah.'],['budai','(si tiene la pancia dalle risate) Questo sì che è un gran ridere!'],['splendore','Stai ridendo di me o con me?'],['budai','Con te, sempre. Di te solo un pochino.']],
 30:[['lumen','Splendore, perché segui Budai da tre tappe?'],['splendore','Lo sorveglio. Un rivale va tenuto d\'occhio.'],['budai','(sbadiglia) Mi ha anche coperto con l\'ala mentre dormivo.'],['splendore','Pioveva. Sulla mia ala. Per caso. Fine della discussione.']],
 34:[['budai','Ho una pancia così grande perché ci tengo dentro la gioia degli altri.'],['splendore','Io ho una criniera così grande perché ci tengo dentro la mia.'],['nerea','Siete due specie di forziere, allora.'],['budai','(ride) Uno si apre, l\'altro si specchia!']],
 37:[['splendore','Gara: chi fa sbocciare più fiori in un minuto.'],['budai','Va bene. Io pianto un seme e aspetto.'],['splendore','Un seme? Io ho appena illuminato tutta la valle!'],['budai','E tra cent\'anni, amico drago, chi si siederà all\'ombra del tuo bagliore?'],['splendore','… Pianta anche il mio, di seme. Tanto per vedere.']],
 41:[['aurea','Budai, non ti offendi mai quando Splendore ti sfida?'],['budai','Offendermi? Mi regala un sacco di occasioni per ridere!'],['splendore','Io non regalo nulla. Io concedo.'],['budai','(ride) Allora grazie della concessione, Sua Luminosità!'],['splendore','«Sua Luminosità». Suona bene. Rubato, ma suona bene.']],
 45:[['splendore','Oggi ho composto un poema su di me. Ottanta strofe.'],['budai','Io ne ho scritto uno su di te. Una riga.'],['splendore','Leggila.'],['budai','«Grande drago, cuore grande: ma non dirlo in giro.»'],['splendore','… Chi te l\'ha detto?'],['silvana','Ce l\'hai scritto in faccia, Splendore.']],
 48:[['budai','(fa ruotare il ventaglio) Il vento non si vede, ma muove le foglie. Così la gentilezza.'],['brace','E Splendore cosa sarebbe?'],['budai','Un tuono! Fa tanto rumore… ma poi arriva la pioggia che disseta.'],['splendore','Un tuono. Mi piace. Potente. Teatrale.'],['nerea','Ha detto anche che disseta.'],['splendore','Quella parte la ignoro.']],
 52:[['splendore','Ho saputo che un tempio ha costruito una tua statua, monaco.'],['budai','Sì! Le strofinano la pancia per avere fortuna.'],['splendore','A me nessuno strofina niente.'],['budai','Vuoi che te la strofini io, la pancia?'],['splendore','Assolutamente no. … Magari dopo. In privato.']],
 56:[['lumen','Budai è sparito da due capitoli.'],['splendore','Davvero? Non me n\'ero accorto. Non sto contando. Sono quattordici giorni e sei ore.'],['budai','(spunta da dietro un albero) Eccomi! Ero a portare riso a un villaggio.'],['splendore','Bene. Cioè: fai pure. Ero tranquillissimo.'],['aurea','Ti tremava la coda.']],
 59:[['budai','Indovinello! Più ne togli e più diventa grande. Cos\'è?'],['splendore','Il mio ego. No, aspetta: quello cresce sempre.'],['budai','(ride) Una buca! Ma la tua risposta mi piace di più.'],['silvana','È la prima volta che Splendore fa ridere qualcuno apposta.'],['splendore','Non era apposta. Ma prendo l\'applauso.']],
 63:[['splendore','Ho deciso che sei il mio rivale ufficiale, monaco. Ho fatto fare anche un attestato.'],['budai','(lo legge) «Rivale del drago più splendido». Che onore!'],['splendore','Non sorridere così. I rivali devono guardarsi in cagnesco.'],['budai','Io guardo tutti in pesca. Ne vuoi una?'],['splendore','… Due. Rivalità sospesa per merenda.']],
 67:[['brace','Budai, tu hai mai paura?'],['budai','Certo! Ma la porto a fare una passeggiata e si stanca prima di me.'],['splendore','Io non ho mai paura. Sono un drago.'],['budai','Ieri hai urlato per una farfalla.'],['splendore','Era una farfalla molto aggressiva. Lo dicono tutti.']],
 70:[['splendore','Sai qual è il problema, monaco? Tutti ti vogliono bene senza che tu faccia niente.'],['budai','Faccio una cosa: voglio bene io per primo.'],['splendore','È una tecnica?'],['budai','È l\'unica che conosco.'],['splendore','Mmh. La proverò su qualcuno. Su di te, per esempio. Per esperimento.']],
 74:[['budai','(svuota il sacco) Guardate: giocattoli per i bambini di questa città.'],['splendore','Anch\'io ho un regalo. Una scaglia d\'oro. Mia, ovviamente.'],['nerea','La regali davvero?'],['splendore','Al monaco. Così la mette nel sacco e i bambini sanno da chi viene. Splendidamente da me.'],['budai','(ride commosso) Allora il mio sacco stavolta pesa un po\'. E va bene così.']],
 78:[['lumen','Splendore, chi è più saggio: tu o Budai?'],['splendore','Io, naturalmente.'],['budai','Lui, naturalmente!'],['splendore','… Non puoi darmi ragione. Così non vale, non si può vincere.'],['budai','(ride) Allora abbiamo vinto in due!']],
 81:[['splendore','Ho fatto un sogno terribile: c\'era un mondo senza la tua risata, monaco.'],['budai','E com\'era?'],['splendore','Silenzioso. Ordinato. Pieno di gente che mi ammirava in pace.'],['budai','Sembra bello.'],['splendore','Era insopportabile. Non farlo succedere.']],
 85:[['aurea','Vi abbiamo visti, ieri sera. Splendore e Budai a guardare le stelle.'],['splendore','Contavamo le stelle meno belle di me. Erano tutte.'],['budai','E poi si è addormentato sulla mia spalla!'],['splendore','Calunnie. Mi stavo riposando gli occhi. Sulla tua spalla. Per caso.']],
 89:[['budai','(sistema il rosario) Vado avanti io, eroine: il prossimo villaggio ha fame.'],['splendore','Vengo con te. Non per te: per controllare che non diventi più famoso di me.'],['budai','(ride) Allora tienimi d\'occhio da vicino.'],['brace','Ormai sono una coppia comica.'],['splendore','Io sono il protagonista. Lui la spalla. Comoda, peraltro.']],
 92:[['lumen','La fine è vicina. Avete paura?'],['budai','Ogni fine è un inizio vestito da cerimonia!'],['splendore','Se tutto finisce, monaco…'],['budai','Sì?'],['splendore','… Niente. Volevo solo dire che il tuo ventaglio fa un vento accettabile.'],['nerea','Credo fosse un «ti voglio bene».'],['splendore','Era un giudizio tecnico sul ventaglio.']],
 96:[['budai','Splendore, amico mio, posso chiederti un favore?'],['splendore','Per un rivale, forse.'],['budai','Quando non ci sarò, ricordati di ridere almeno una volta al giorno.'],['splendore','Tu ci sarai. Lo ordino io. Sono un drago, i miei ordini valgono.'],['budai','(ride piano) Allora ci sarò. Gli ordini dei draghi non si discutono!']],
 100:[['splendore','Eroine, se vincete, voglio una statua. Accanto a quella del monaco.'],['silvana','Accanto? Non davanti?'],['splendore','Accanto. Così la gente gli strofina la pancia… e già che c\'è guarda me.'],['budai','(ride) E i bambini si arrampicano su tutti e due!'],['splendore','Sui bambini possiamo trattare.']],
 103:[['budai','Qualunque cosa accada, è stato un bel viaggio. Pesche per tutti!'],['splendore','Monaco… lo sai che non sei davvero il mio rivale, vero?'],['budai','Lo so da sempre, amico drago.'],['splendore','Sei il mio unico amico. Ma se lo ripeti a qualcuno, negherò.'],['aurea','L\'abbiamo sentito tutte.'],['splendore','Allucinazione collettiva. Capita.']]};
/* i dialoghi delle epoche vengono montati dopo questo file: si aggiungono a caricamento finito */
setTimeout(()=>Object.entries(BUDAI_TALK).forEach(([c,l])=>{const id=c+(c%2?'-5':'-2');const st=STORY[id]=STORY[id]||{};st.post=[...(st.post||[]),...l]}),0);
