/* ================= PORTA DEGLI INFERI: le guide (dic 2026) =================
   Virgilio guida e spiega, Dante commenta (curioso, impressionabile, ironico), Caronte traghetta all'ingresso, il Gufo Lumen è geloso.
   I 10 piani sono l'Antinferno e i nove cerchi; il piano 10 è Cocito, dove aspetta il boss della settimana.
   Quando parlano (sempre saltabile, poche battute):
   - primo ingresso in assoluto: presentazione e regole (una volta);
   - ogni lunedì: una battuta sulla torre della settimana;
   - prima volta che si sceglie Difficile;
   - passando a un piano nuovo: due battute sul cerchio, una volta a settimana per piano;
   - sconfitta, ritirata, abbandono e torre completata: una frase nella schermata di fine.
   Citazioni (pubblico dominio, Inferno di Dante): porta (III 9), Caronte (III 95), Difficile (XXVI 119), abbandono (III 51), fine (XXXIV 139).
   Ritratti scontornati per i dialoghi: pt_dante/virgilio/caronte.png; immagini intere: carte Speciali inf_<k>_carta.jpg
   (gruppo «Guide degli Inferi», anche nella busta della Valle come le altre Speciali); inf_banner.jpg fa da sfondo alla torre.
   Carte garantite: Caronte al primo ingresso, Virgilio al primo piano 5, Dante alla prima torre completata,
   «La discesa» alla prima torre completata in Difficile (tools/grafica/importa_guide.py prepara le immagini). */
{const pt=k=>ARTF.has('pt_'+k+'.png')?{img:'pt_'+k,cut:1}:{};
 SPK.dante={n:'Dante',side:'l',...pt('dante')};SPK.virgilio={n:'Virgilio',side:'r',...pt('virgilio')};SPK.caronte={n:'Caronte',side:'r',...pt('caronte')}}
const HELL_CER=['Antinferno','Limbo','Lussuriosi','Golosi','Avari e prodighi','Palude dello Stige','Città di Dite','Violenti','Malebolge','Cocito'];
const infS=()=>{if(!S.inf)S.inf={};return S.inf};
const infOff=()=>!!window.__NODRAGON;
const infPick=a=>a[Math.random()*a.length|0];
const infBoss=()=>{const st=STAGES.find(s=>s.hell&&s.hf===HELL_N);const k=st&&[...new Set(st.waves.flat().map(q=>q.k))].find(k=>EN[k]&&EN[k].boss);return k?EN[k].n:'il boss'};
const INF_INTRO=[
 ['caronte','Ehi, voi! Anime vive, con le spade e tutto. Qui si scende e non si risale: sei di energia a testa, e niente resto.'],
 ['virgilio','Lascialo brontolare, Caronte. «Vuolsi così colà dove si puote ciò che si vuole, e più non dimandare.»'],
 ['caronte','… Sempre la stessa frase. Salite, salite.'],
 ['dante','Maestro, io me lo ricordavo più grande. E più buio. No, è buio abbastanza.'],
 ['virgilio','Benvenuti alla Porta degli Inferi. Io sono Virgilio, lui è Dante: ci siamo già passati, e vi faremo da guida.'],
 ['virgilio','Dieci piani: l\'Antinferno e i nove cerchi. Si scende tutto d\'un fiato. Le ferite restano tra un piano e l\'altro, con un po\' di cura.'],
 ['dante','E se si perde, si ricomincia da capo. Me l\'ha spiegato lui la prima volta, e non mi è piaciuto nemmeno allora.'],
 ['virgilio','Ogni lunedì i dannati cambiano. I premi con la stella si prendono una volta a settimana per difficoltà, e in fondo a Cocito c\'è la ricompensa più rara.'],
 ['lumen','Scusate, scusate! Le guide di questa squadra sono io. Gufo, piume, saggezza: è scritto nel contratto.'],
 ['virgilio','Allora ci divideremo il lavoro, amico pennuto. Tu sopra la terra, io sotto.'],
 ['lumen','… Va bene. Ma riportatemeli interi.']];
const INF_WEEK=[
 b=>[['dante','Maestro, chi c\'è giù a Cocito questa settimana?'],['virgilio',`${b}. Non guardarlo negli occhi, e non fargli complimenti.`]],
 b=>[['virgilio',`Nuova settimana, nuove anime. In fondo ci aspetta ${b}.`],['dante','Ogni volta dice «anime» come se fossero ospiti. Sono mostri, maestro.']],
 b=>[['dante','Ho portato il taccuino: stavolta prendo appunti su tutto.'],['virgilio',`Allora scrivi questo nome in grande: ${b}. È lui che aspetta sul fondo.`]],
 b=>[['caronte','Siete di nuovo voi. Il traghetto non fa sconti fedeltà.'],['virgilio',`Lo sappiamo, Caronte. Questa settimana scendiamo fino a ${b}.`]]];
const INF_HARD=[['dante','Difficile? Maestro, ditegli qualcosa.'],['virgilio','Lo diceva un certo Ulisse ai suoi compagni: «Fatti non foste a viver come bruti, ma per seguir virtute e canoscenza.»'],['dante','… E poi com\'è finita, a quei compagni?'],['virgilio','Andiamo avanti, Dante.']];
const INF_CER=[
 [[['virgilio','L\'Antinferno: qui stanno quelli che in vita non scelsero mai da che parte stare.'],['dante','Corrono tutti dietro a una bandiera. Sembra una fiera di paese, ma triste.']],
  [['dante','Che confusione di voci! Maestro, sono tutti arrabbiati?'],['virgilio','Sono solo indecisi. Che, a lungo andare, è peggio.']]],
 [[['virgilio','Il Limbo. Qui ci sono io, di solito: poeti, filosofi, gente che parla tanto.'],['dante','Allora non mi stupisco che sia così rumoroso.']],
  [['dante','È quasi tranquillo, qui. C\'è perfino un castello.'],['virgilio','Non affezionarti. Da qui in giù le cose peggiorano.']]],
 [[['dante','Che vento! Mi porta via il cappuccio!'],['virgilio','È la bufera dei lussuriosi: non si ferma mai. Tieniti forte e combatti di lato.']],
  [['virgilio','Qui tutto gira nel vento, senza un attimo di pace.'],['dante','Un po\' come la mia testa prima degli esami.']]],
 [[['dante','Piove… e la pioggia puzza. Maestro, perché puzza?'],['virgilio','Cerchio dei golosi. Non chiedermi cosa c\'è nel fango e tieni la bocca chiusa.']],
  [['virgilio','Attenti a Cerbero: tre teste, tre appetiti.'],['dante','Io avevo portato un panino. Me lo tengo, vero?']]],
 [[['virgilio','Avari e prodighi: spingono massi pesanti avanti e indietro, per sempre.'],['dante','Quelli che risparmiavano tutto e quelli che spendevano tutto, insieme? Che litigate.']],
  [['dante','Maestro, potrei portare un paio di quei massi nella Bottega?'],['virgilio','Dante.']]],
 [[['dante','Una palude! E c\'è gente che si prende a morsi nel fango.'],['virgilio','Gli iracondi dello Stige. Mantenete la calma: qui la rabbia è contagiosa.']],
  [['virgilio','Attraversiamo lo Stige. Non sporgetevi dalla barca.'],['dante','Non avevo intenzione di sporgermi. Adesso sì, un po\'.']]],
 [[['dante','Mura di ferro rovente… e tombe aperte. Maestro, chi c\'è là dentro?'],['virgilio','La Città di Dite. Gli eretici, nelle loro tombe infuocate. Da qui in poi niente più scherzi.']],
  [['virgilio','Le porte di Dite non si aprono con le buone. Le apriremo con le cattive.'],['dante','Finalmente un linguaggio che i miei amici capiscono.']]],
 [[['virgilio','Il cerchio dei violenti: un fiume di sangue bollente, un bosco che parla, un deserto che brucia.'],['dante','Tre paesaggi al prezzo di uno. Che fortuna.']],
  [['dante','Quell\'albero si è lamentato quando l\'ho toccato!'],['virgilio','Allora non toccare gli alberi. Regola utile anche lassù.']]],
 [[['virgilio','Malebolge: dieci fossati, uno per ogni tipo d\'inganno. Restate uniti.'],['dante','Dieci fossati in un piano solo? Chi l\'ha progettato, un notaio?']],
  [['dante','Quei diavoli con gli uncini mi guardano storto.'],['virgilio','Guardano storto tutti. Non dar loro confidenza, e soprattutto non seguirli.']]],
 [[['dante','Fa freddo… freddissimo. Non doveva essere tutto fuoco, l\'Inferno?'],['virgilio','Cocito è ghiaccio. Il fondo, dove stanno i traditori. E il più forte di tutti vi aspetta qui.']],
  [['virgilio','Ultimo passo. Dopo questo, c\'è solo la strada verso le stelle.'],['dante','Allora sbrighiamoci: mi si stanno gelando i piedi.']]]];
const INF_LOSE=[['virgilio','Non è vergogna cadere, qui. È vergogna non rialzarsi.'],['dante','La prima volta sono svenuto anch\'io. Due volte, anzi.'],['virgilio','Riprendete fiato. La porta resta aperta.'],['dante','Torniamo su a fare scorta di coraggio, e riproviamo.']];
const INF_QUIT=[['virgilio','«Non ragioniam di lor, ma guarda e passa.» Torneremo un\'altra volta.']];
const INF_END=[['dante','«E quindi uscimmo a riveder le stelle.» Maestro, l\'ho scritta io, questa.'],['virgilio','Lo so, Dante. Ce lo ripeti ogni volta.']];
/* riga di una guida nella schermata di fine (non blocca) */
const infLine=([k,t])=>`<div class="infsay ${SPK[k].side}">${portrait(k)}<p><b>${esc(SPK[k].n)}</b>${esc(t).replace(/«([^»]+)»/g,'<q class="cit">$1</q>')}</p></div>`;
const infTalk=lines=>infOff()?Promise.resolve():playDialog(lines);
/* nomi dei cerchi sulle schede dei piani e iscrizione sulla porta */
{const hc=hellCard;hellCard=function(f,H,d){const h=hc(f,H,d);return f===HELL_N?h.replace('</b><small>',`</b><small>${HELL_CER[f-1]} · `):h.replace('<b>Piano '+f,'<b>'+HELL_CER[f-1])/* il numero del piano è già nel tondo a sinistra */}}
{const oh=openHell;openHell=async function(){if(!hellOpen())return oh();const I=infS(),w=hellWeek();
 if(!infOff()&&(!I.intro||I.w!==w)){if(!STAGES.some(s=>s.hell&&s.hd!=null))hellBuild();const b=infBoss();
  if(!I.intro){I.intro=1;I.w=w;save();await infTalk(INF_INTRO)}else{I.w=w;save();await infTalk(infPick(INF_WEEK)(b))}}
 oh();const h2=document.querySelector('.hellp h2');if(h2&&!document.querySelector('.hdoor'))h2.insertAdjacentHTML('afterend','<p class="hdoor">«Lasciate ogne speranza, voi ch\'intrate»</p>');
 document.querySelectorAll('.hellp [data-hd]').forEach(b=>{const o=b.onclick;b.onclick=async()=>{const I=infS();if(+b.dataset.hd===2&&!I.hard&&!infOff()){I.hard=1;save();await infTalk(INF_HARD)}o()}})}}
{const b=document.querySelector('.o-hell');if(b)b.onclick=openHell}
/* prima di un piano nuovo: due battute sul cerchio, una volta a settimana per piano */
{const hg=hellGo;hellGo=async function(f){const I=infS(),w=hellWeek();if(!I.cw||I.cw.w!==w)I.cw={w,f:{}};
 if(!infOff()&&!I.cw.f[f]){I.cw.f[f]=1;I.n=(I.n||0)+1;save();await infTalk(INF_CER[f-1][I.n%INF_CER[f-1].length])}return hg(f)}}
/* fine della corsa: una frase delle guide */
{const fi=finish;finish=function(win,retired){const hell=stage&&stage.hell,f=stage&&stage.hf,r=fi(win,retired);if(!hell)return r;const box=$('overIn');if(!box)return r;
 const L=win?null:retired?INF_QUIT[0]:infPick(INF_LOSE);
 if(L)box.querySelector('h2').insertAdjacentHTML('afterend',infLine(L));
 if(win&&f===HELL_N){box.querySelector('h2').insertAdjacentHTML('afterend',INF_END.map(infLine).join(''))}
 const q=$('hQuit');if(q){const o=q.onclick;q.onclick=()=>{if(infOff())return o();infTalk(INF_QUIT).then(o)}}
 return r}}
/* carte Speciali delle guide */
const INF_CARDS=[['caronte','Caronte'],['virgilio','Virgilio'],['dante','Dante'],['discesa','La discesa']];
INF_CARDS.forEach(([k,n])=>{if(ARTF.has('inf_'+k+'_carta.jpg'))addCard({id:'inf:'+k,t:'npc',r:6+(k==='discesa'),n,img:'img/inf_'+k+'_carta.jpg',pack:['valle'],cat:'spec',grp:'inf',cap:'Porta degli Inferi · le guide'})});
if(typeof SPX_G!=='undefined'&&!SPX_G.some(g=>g[0]==='inf'))SPX_G.push(['inf','Guide degli Inferi']);
const infCard=k=>{const I=infS();if(!I.cards)I.cards={};if(I.cards[k]||!CARD['inf:'+k]||typeof spxGet!=='function')return;I.cards[k]=1;spxGet('inf:'+k,1)};
{const oh=openHell;openHell=async function(){const r=await oh();if(hellOpen()&&infS().intro)infCard('caronte');const b=document.querySelector('.hellp');if(b&&ARTF.has('inf_banner.jpg'))b.classList.add('infbg');return r}}
{const fi=finish;finish=function(win,retired){const hell=stage&&stage.hell,f=stage&&stage.hf,d=HR&&HR.d,r=fi(win,retired);
 if(hell&&win){if(f>=5)infCard('virgilio');if(f===HELL_N){infCard('dante');if(d===2)infCard('discesa')}}return r}}
/* sfondi di battaglia dei piani: bg_inf_<piano>.jpg (da inf_bg<piano>.png), se ci sono */
{const hb=hellBuild;hellBuild=function(){const r=hb.apply(this,arguments);STAGES.forEach(s=>{if(!s.hell)return;const k='inf_'+s.hf;if(!ARTF.has('bg_'+k+'.jpg'))return;s.bgv=k;
 if(typeof WBG!=='undefined'&&!WBG[k]){WBG[k]=new Image();WBG[k].dataset.src='img/bg_'+k+'.jpg'}});return r}}
