/* ===== STORIA =====
   Tutti i testi narrativi del gioco: chi parla (SPK), dialoghi dei capitoli 1-3 (STORY), dei mondi 4-11 (WSTORY, CH_EXTRA),
   citazioni (QUOTES), nomi e descrizioni delle tappe 7 (ST7), gag di Gnocco (GNOCCO), incontri e ingressi delle reclute (RSTORY).
   Questo file viene inserito da tools/build.py dentro game.js al posto del segnaposto STORY: qui solo dati, nessuna logica.
   Altri testi narrativi: dragon.js (DRAGON_TALK, Splendore), guest.js (Grifo), game.js (NEWS, frasi q degli eroi in HEROES). */
/* storia: dialoghi prima e dopo ogni livello (mostrati la prima volta, rivedibili dalla scheda del livello) */
const SPK={brace:{n:'Brace',img:'dlg_brace',cut:1,side:'l'},aurea:{n:'Aurea',img:'dlg_aurea',cut:1,side:'l'},silvana:{n:'Silvana',img:'dlg_silvana',cut:1,side:'l'},nerea:{n:'Nerea',img:'dlg_nerea',cut:1,side:'l'},
 lumen:{n:'Gufo Lumen',img:'pt_lumen',cut:1,side:'r'},coll:{n:'???',img:'pt_collezionista',cut:1,side:'r'},coll2:{n:'Il Collezionista',img:'pt_collezionista',cut:1,side:'r'},gnocco:{n:'Gnocco',img:'pt_gnocco',cut:1,side:'r'},
 treant:{n:'Treant antico',ill:'treant',side:'r'},drago:{n:'Drago elementale',ill:'dragon',side:'r'},treantC:{n:'Treant di cristallo',ill:'treant',hue:150,sat:1.6,side:'r'},
 goblin:{n:'Goblin silvano',ill:'goblin',side:'r'},goblinF:{n:'Goblin delle ceneri',ill:'goblin',hue:-95,sat:1.1,side:'r'},goblinS:{n:'Goblin del cielo',ill:'goblin',hue:110,sat:1.2,side:'r'},
 orc:{n:'Orco guerriero',ill:'orc',side:'r'},orc2:{n:'Orco berserker',ill:'orc2',side:'r'},orcS:{n:'Orco delle tempeste',ill:'orc2',hue:120,sat:1.2,side:'r'}};
const STORY={
'1-1':{pre:[['lumen','Svegliatevi! Stanotte le Pietre Spirituali sono andate in frantumi. Senza di loro il fuoco non scalda, l\'acqua non scorre e i mostri impazziscono.'],
 ['brace','Frantumate? Le pietre non si rompono da sole. Chi devo prendere a spadate?'],
 ['nerea','Ho esaminato le schegge rimaste, Lumen. Hanno tagli netti. Qualcuno le ha spezzate di proposito.'],
 ['aurea','E chi le riporta indietro riceve una ricompensa, giusto? Giusto?'],
 ['silvana','Un frammento è caduto nella mia foresta. Da allora il fango cammina. Partiamo.'],
 ['lumen','Il primo pezzo è nel Cuore della Foresta. Seguite il sentiero luminoso e cercate di non dare fuoco a niente, Brace.'],
 ['brace','A niente di importante. Promesso.']],
 post:[['aurea','Fango sui miei stivali nuovi. Questo lo aggiungo al conto.'],['silvana','Prima era terra sana. Il frammento l\'ha avvelenata.']]},
'1-2':{pre:[['nerea','Le offerte del tempietto sono sparite. Ci sono impronte piccole… e una lista della spesa.'],['aurea','Una lista? Goblin organizzati. Li rispetto già.'],['goblin','Niente offerte per voi! La pietra luccicante dice che adesso è tutto nostro!']],
 post:[['silvana','Parlano di una "pietra luccicante". Il frammento li rende avidi.'],['aurea','Avidi? Io la chiamo ambizione.']]},
'1-3':{pre:[['brace','Un orco sul ponte. Finalmente qualcuno della mia taglia.'],['nerea','È il doppio della tua taglia.'],['brace','Appunto: il doppio del divertimento.']],
 post:[['nerea','Gli abitanti dicono che una notte un uomo incappucciato ha attraversato il ponte, diretto nella foresta.'],['silvana','Nella mia foresta non entra nessuno senza che gli alberi lo sappiano. Glielo chiederò.']]},
'1-4':{pre:[['nerea','Quell\'albero si è mosso.'],['silvana','Gli alberi si muovono sempre, Nerea. Solo molto piano.'],['nerea','Quello si è mosso in fretta.']],
 post:[['silvana','Le radici sono nere. Il Treant antico sta bevendo l\'energia del frammento, e la foresta si ammala con lui.']]},
'1-5':{pre:[['aurea','Ponte di liane, orco enorme dall\'altra parte. Chi va per prima?'],['brace','Io!'],['nerea','Lo sapevamo.']],
 post:[['orc2','L\'uomo… col mantello… ha detto che la foresta… sarebbe stata nostra…'],['brace','Ancora questo incappucciato. Comincia a starmi antipatico.']]},
'1-6':{pre:[['treant','Piccole creature… la pietra è calda nel mio petto. Non la restituirò.'],['silvana','Antico, tu sei il guardiano di questa foresta. Il frammento ti sta consumando.'],['treant','Allora consumerà anche voi!']],
 post:[['treant','La nebbia… se ne va. Ricordo un uomo. Mi ha messo la pietra tra le radici. Diceva di collezionare cose rare.'],
 ['lumen','La prima Pietra è tornata! Ma se quell\'uomo colleziona Pietre, ne cercherà altre. La seconda brilla oltre il ponte, verso il vulcano.'],
 ['aurea','Un collezionista di Pietre Spirituali. Finalmente un rivale alla mia altezza.']]},
'2-1':{pre:[['nerea','L\'aria qui sa di zolfo e… biscotti bruciati?'],['brace','Sono io. Me li ero messi in tasca per il viaggio.']],
 post:[['silvana','Anche questi fanghi bollono di energia rubata. Il secondo frammento è vicino al cratere.']]},
'2-2':{pre:[['aurea','Il Borgo dei Fabbri. Forge accese, fabbri spariti, e qualcuno che fabbrica asce.'],['goblinF','Asce per tutti! Il padrone col mantello paga in oro vero!']],
 post:[['nerea','I fabbri erano chiusi in cantina. L\'uomo col mantello ha comprato tutte le loro armi… con le monete d\'oro del drago.'],['brace','Ha pagato con i soldi di un drago? Questo è coraggio. O follia.']]},
'2-3':{pre:[['silvana','Questa fortezza fu costruita per fermare la lava. Adesso la lava è dentro.'],['aurea','E gli orchi pure. Almeno stanno al caldo.']],
 post:[['brace','Ho trovato un registro degli orchi: "Consegnare il frammento al Drago. Il Collezionista tornerà a riprenderlo."'],['nerea','Allora il drago non è il vero nemico. È solo un custode. Molto grosso.']]},
'2-4':{pre:[['silvana','Tenete le frecce in alto, o le piume prendono fuoco.'],['nerea','Anche i capelli. Brace, i tuoi capelli fumano.'],['brace','Fanno sempre così.']],
 post:[['lumen','Ho volato fin qui per avvisarvi: la Pietra del Fuoco rende più forte chi la tocca. Il drago sarà più potente del solito.'],['aurea','Volare fin qui per una brutta notizia. Grazie, Lumen.']]},
'2-5':{pre:[['nerea','Dalla cresta si vede il cratere. Il drago dorme su una montagna d\'oro.'],['aurea','Nessuno si accorgerà se manca qualche moneta.'],['silvana','Il drago se ne accorgerà.']],
 post:[['orc2','Il drago… si sveglia sempre… di cattivo umore.'],['brace','Anch\'io. Siamo pari.']]},
'2-6':{pre:[['drago','Ladre! Sento l\'odore delle mie monete nelle vostre tasche!'],['aurea','Sono solo tre. Quattro. Sei, al massimo.'],
 ['drago','Questa Pietra mi è stata affidata. Il Collezionista ha promesso di tornare con un tesoro ancora più grande.'],['nerea','Ti ha usato. La Pietra ti brucia da dentro: si vede da quanto fumi.']],
 post:[['drago','La piccola maga ha ragione… la Pietra bruciava. Prendetela. E restituite le mie monete.'],['aurea','…Quasi tutte.'],
 ['lumen','Due Pietre! L\'ultima è salita in cielo, tra le isole che galleggiano. È lassù che il Collezionista tiene la sua collezione.']]},
'3-1':{pre:[['silvana','Le isole galleggiano perché la Pietra della Luce le tiene sospese. Se si spegne, cadono.'],['brace','Allora vinciamo in fretta.']],
 post:[['nerea','Questi fanghi sono luce solidificata. Affascinante. E appiccicoso.']]},
'3-2':{pre:[['aurea','Le voci nel vento stanno contando i nostri passi.'],['goblinS','Ventitré, ventiquattro… Il capo vi aspetta, eroine!']],
 post:[['aurea','Il capo ci aspetta. Bene: odio presentarmi a una festa senza invito.']]},
'3-3':{pre:[['nerea','Il faro guida le isole come fossero navi. Spento, le isole vagano e si scontrano.'],['silvana','Riaccendiamolo. Le isole hanno già abbastanza problemi.']],
 post:[['lumen','Il faro è acceso! Guardate: tutte le isole si voltano verso il Palazzo Sospeso. La terza Pietra è lì.']]},
'3-4':{pre:[['nerea','Chi tira la corda della campana?'],['orcS','Io! Ogni rintocco sposta un\'isola. Al padrone piace cambiare l\'arredamento.']],
 post:[['brace','Ho tagliato la corda. Niente più rintocchi.'],['nerea','Brace… la campana serviva anche a tenere ferme le isole.'],['brace','…Allora vinciamo in fretta. Di nuovo.']]},
'3-5':{pre:[['silvana','La guglia canta, e il canto arriva fino al palazzo. Come un campanello.'],['aurea','Quindi sa che stiamo arrivando. Peccato, avevo preparato un ingresso a sorpresa.']],
 post:[['coll','Brave, bravissime. Mi avete riportato due Pietre: mi avete risparmiato la fatica di raccoglierle.'],['brace','Fatti vedere, incappucciato!'],['coll','Al palazzo. E portate le Pietre, mi raccomando.']]},
'3-6':{pre:[['treantC','Sono nato dai semi del mio antenato, portati quassù dal vento. Il Collezionista mi ha dato luce e un compito: custodire.'],['silvana','Anche tuo nonno era confuso. Poi si è ricordato chi era davvero.'],['treantC','Io non ho nulla da ricordare!']],
 post:[['treantC','Quella luce… era fredda. Grazie, eroine.'],['coll2','Tre Pietre riunite nello stesso posto. Esattamente come speravo.'],
 ['coll2','Le Pietre non sono solo il cuore di questo mondo. Sono chiavi. E ogni chiave apre una porta.'],['nerea','Sta assorbendo la loro energia! Fermatelo!'],
 ['coll2','Troppo tardi. Ci sono altri mondi da collezionare: città di neon, eroi in mantello, stelle lontane, imperi antichi. Venite a cercarmi, se ci riuscite.'],
 ['lumen','Le Pietre sono salve, ma il loro potere ha aperto dei varchi. Quattro portali. E il Collezionista è già passato dall\'altra parte.'],
 ['aurea','Altri mondi, altre collezioni. Mi sta sempre più simpatico.'],['brace','Prepariamo gli zaini.']]}};


const WSTORY={
 neon:[
  {pre:[['lumen','Megalopoli di Neon. Qui le Pietre non si usano per scaldare le case: si vendono in borsa.'],['aurea','Insegne ovunque, nessuno guarda in alto. Il posto perfetto per rubare.'],['nerea','Attente alle gemme hackerate: restano bloccate finché il contatore non scade o una catena non le tocca.'],['brace','Droni, cyborg, insegne parlanti... si prendono a spadate uguale.']],
   post:[['silvana','Quei droni portavano tutti lo stesso logo: un occhio rosa.'],['lumen','È il marchio di MATRIARCA, l\'IA che governa la città. Qualcuno le ha dato una scheggia di Pietra.']]},
  {pre:[['aurea','Ho "preso in prestito" un pass aziendale. Ci porta fino al centodecimo piano.'],['nerea','Prestito. Certo.'],['eco','Bambini di un mondo di fiabe, qui. Fate attenzione ai cavi: mordono.']],
   post:[['brace','L\'Eco del Collezionista! Allora è qui davvero.'],['silvana','No, è solo un\'eco. Una voce lasciata indietro. Lui è più avanti.']]},
  {pre:[['eco','MATRIARCA ha calcolato ogni vostra mossa. Novantanove virgola nove per cento di sconfitta.'],['nerea','E lo zero virgola uno?'],['aurea','Quello siamo noi che barano.']],
   post:[['lumen','Il nucleo di MATRIARCA si è spento. La scheggia è nostra.'],['eco','Una scheggia su mille. Il Collezionista sorride lo stesso: ha già la prossima vetrina.'],['brace','Allora andiamo a rompergli anche quella.']]}],
 heroes:[
  {pre:[['lumen','Metropoli degli Eroi. Qui la gente vola, solleva autobus e indossa il mantello pure al mercato.'],['brace','Finalmente gente del mio livello.'],['nerea','Bombe a tempo sulla board: distruggile prima che il contatore arrivi a zero, o esplodono addosso a noi.']],
   post:[['silvana','Gli eroi della città hanno perso i poteri tutti nella stessa notte.'],['lumen','Il nuovo criminale si fa chiamare il Curatore. Ruba i poteri e li mette sotto vetro.']]},
  {pre:[['aurea','Ho trovato il covo: un museo chiuso per "lavori di restauro".'],['brace','Un museo. Che fantasia.'],['eco','Benvenuti alla mostra permanente. Non toccate le opere: esplodono.']],
   post:[['nerea','Dentro le teche ci sono i poteri degli eroi, come lucciole in un barattolo.'],['silvana','Liberiamoli tutti, appena chiudiamo la faccenda.']]},
  {pre:[['eco','Io sono il Curatore. Ogni potere merita una cornice, e voi quattro farete una bella sala.'],['brace','Ho una spada, non una cornice.']],
   post:[['lumen','Le teche si aprono! I poteri tornano ai loro proprietari.'],['aurea','Uno di loro mi ha lasciato il numero. Dice che vola fino alla Valle in dieci minuti.'],['eco','Il Curatore era solo un nome preso in prestito. Il Collezionista ne ha molti.']]}],
 orbit:[
  {pre:[['lumen','Stazione Orbitale Aurora. Il reattore va a Pietra della Luce, e qualcuno l\'ha staccato.'],['silvana','Non c\'è vento, qui. Le mie frecce voleranno dritte per sempre.'],['nerea','Detriti spaziali sulla board: non si collegano, vanno rotti con catene vicine o abilità.']],
   post:[['brace','I robot di manutenzione ci hanno attaccato senza motivo.'],['lumen','Un motivo c\'è: il Nucleo Ribelle li comanda da quando la Pietra è sparita.']]},
  {pre:[['aurea','Gravità artificiale al trenta per cento. Sto camminando sul soffitto.'],['nerea','Scendi, ci sono meduse del vuoto ovunque.'],['eco','Nel vuoto nessuno vi sente litigare. Peccato.']],
   post:[['silvana','Il reattore si sta raffreddando. Abbiamo poco tempo.']]},
  {pre:[['eco','Il Nucleo ha imparato dal Collezionista: le cose belle vanno tenute al buio.'],['brace','E noi abbiamo imparato ad accendere la luce.']],
   post:[['lumen','La Pietra della Luce torna nel reattore. La stazione si riaccende, piano dopo piano.'],['nerea','Ecco l\'alba vista da qui. Ne valeva la pena.']]}],
 roma:[
  {pre:[['lumen','Il Corridoio del Tempo ci ha portati a Roma, nell\'epoca degli imperatori.'],['brace','Un\'arena! Lo sapevo che prima o poi mi avrebbero applaudito.'],['nerea','Cancelli dell\'arena sulla board: non si collegano, vanno rotti con catene vicine o con le abilità.']],
   post:[['silvana','Il pubblico tifava per i leoni.'],['aurea','Il pubblico tifa sempre per chi vince. Vinciamo noi.']]},
  {pre:[['aurea','Il Collezionista ha corrotto un centurione. Vuole la corona d\'alloro dell\'imperatore.'],['nerea','Una corona di foglie? Ha davvero gusti strani.'],['eco','Le foglie appassiscono. Sotto vetro, invece, durano per sempre.']],
   post:[['lumen','I legionari hanno abbassato gli scudi. Il centurione si è chiuso nei sotterranei del Colosseo.']]},
  {pre:[['eco','Il Centurione d\'Ombra non ha mai perso un duello. Mai.'],['brace','C\'è sempre una prima volta.']],
   post:[['silvana','La corona torna sulla testa giusta.'],['lumen','L\'imperatore vi offre un trionfo per le strade di Roma.'],['aurea','Accettiamo, ma solo se c\'è da mangiare.']]}],
 egitto:[
  {pre:[['lumen','Egitto dei faraoni. Il sole qui picchia più del drago del vulcano.'],['nerea','Sabbie ardenti sulla board: si consumano turno dopo turno ed esplodono se non le distruggi in tempo.'],['brace','Come le mie pazienze.']],
   post:[['silvana','Gli sciacalli scavavano tutti verso la stessa piramide.'],['lumen','È la tomba di un faraone dimenticato. Dentro c\'è lo scarabeo d\'oro.']]},
  {pre:[['aurea','Trappole, corridoi finti, sarcofagi che si aprono da soli. Mi sento a casa.'],['eco','Non svegliate le mummie. Sono molto suscettibili al mattino.']],
   post:[['nerea','I geroglifici parlano di un guardiano che fa domande.'],['brace','Odio le domande.']]},
  {pre:[['eco','La Sfinge degli Enigmi chiede: cosa cammina con quattro gambe al mattino...'],['brace','Lo so! Un tavolo!'],['nerea','Brace, no.']],
   post:[['lumen','La Sfinge si è addormentata. Lo scarabeo d\'oro è salvo.'],['silvana','E la risposta all\'enigma?'],['brace','Era un tavolo. Fidatevi.']]}],
 anime:[
  {pre:[['lumen','Città di Hoshizora. Qui i petali di ciliegio cadono tutto l\'anno, anche sui grattacieli.'],['aurea','Tutti corrono con una fetta di pane in bocca. È normale?'],['nerea','Sigilli ofuda sulla board: bloccano le gemme finché il contatore non scade o una catena non le tocca.']],
   post:[['silvana','I talismani dell\'Accademia degli Spiriti stanno sparendo uno a uno.'],['lumen','C\'è un nuovo studente trasferito. Incappucciato. Nessuno l\'ha mai visto in faccia.']]},
  {pre:[['brace','Festival scolastico! Bancarelle, lanterne, spade di legno!'],['nerea','Siamo qui in missione.'],['brace','Missione: assaggiare tutto.'],['eco','Divertitevi pure. Gli spiriti lanterna adorano gli ospiti distratti.']],
   post:[['aurea','Ho trovato l\'armadietto del nuovo studente. Dentro c\'erano solo teche vuote e un\'etichetta: "Re degli Oni".']]},
  {pre:[['eco','Il Re degli Oni è stato liberato. È la mia ultima lezione di oggi.'],['silvana','Allora prendiamo appunti.'],['brace','E poi lo prendiamo a spadate.']],
   post:[['lumen','Il Re degli Oni torna nel suo sigillo. I talismani sono salvi.'],['nerea','Il nuovo studente si è ritirato. Ha lasciato solo il cappuccio.'],['aurea','Ci rivedremo, Collezionista. Magari all\'esame finale.']]}],
 grecia:[
  {pre:[['lumen','Grecia antica. Marmo bianco, mare blu e un labirinto sotto l\'isola.'],['nerea','Muri del labirinto sulla board: non si collegano, vanno abbattuti con catene vicine o abilità.']],
   post:[['silvana','Le arpie portavano fili dorati negli artigli.'],['lumen','Frammenti del gomitolo d\'oro. Il Collezionista lo vuole intero.']]},
  {pre:[['aurea','Ho legato un filo all\'ingresso. Non ci perderemo.'],['eco','Il filo è mio, ragazza. L\'ho appena tagliato.']],
   post:[['brace','Il ciclope dormiva, finché Brace non ha starnutito.'],['brace','Io non ho starnutito. È stata un\'allergia eroica.']]},
  {pre:[['eco','Al centro del labirinto c\'è il Minotauro. Il Collezionista gli ha promesso un posto in vetrina.']],
   post:[['lumen','Il gomitolo d\'oro è salvo. Ritrovare l\'uscita, stavolta, è facile.'],['nerea','Il Minotauro voleva solo un po\' di compagnia. Torneremo a trovarlo.']]}],
 sengoku:[
  {pre:[['lumen','Giappone feudale. Castelli sulle colline e clan che si contendono ogni risaia.'],['nerea','Sigilli del clan sulla board: le gemme restano bloccate finché il contatore non scade o una catena non le tocca.']],
   post:[['silvana','I soldati portano tutti lo stesso stendardo, senza volto.'],['lumen','È il simbolo del nuovo signore della guerra. Il suo consigliere ha un cappuccio.']]},
  {pre:[['brace','Un ronin mi ha sfidato a duello. Ho accettato.'],['aurea','Brace, ha vinto lui.'],['eco','Al Collezionista piacciono i guerrieri testardi. Li espone in prima fila.']],
   post:[['nerea','I tengu dicono che il signore non ha mai mostrato il viso a nessuno.']]},
  {pre:[['eco','Il Signore senza volto ha già vinto cento battaglie. La centunesima è contro di voi.']],
   post:[['lumen','La maschera è caduta: dietro non c\'era nessuno. Solo un\'eco.'],['aurea','Il Collezionista è un vero esperto di trucchi.'],['silvana','Anche noi lo stiamo diventando.']]}]};
const CH_EXTRA={
 roma:[[['aurea','Le pietre miliari sono state spostate tutte verso il Colosseo. Qualcuno vuole che ci andiamo.']],[['silvana','Nelle terme c\'è troppo vapore per mirare. Brace, tocca a te.'],['brace','Finalmente.']],[['nerea','I cancelli dei sotterranei si chiudono a ogni turno. Rompiamoli prima che ci chiudano dentro.']]],
 egitto:[[['aurea','Quel mercante vende uno scarabeo d\'oro finto a tutti. Il vero è nella Valle dei Re.']],[['lumen','I guardiani di Karnak proteggono il tempio da quattromila anni. Non sanno che stiamo dalla loro parte.']],[['nerea','La sabbia qui dentro scotta. Se le gemme ardenti scoppiano, ci bruciamo tutti.']]],
 grecia:[[['brace','Un filosofo mi ha chiesto cos\'è il coraggio. Gli ho mostrato la spada.'],['silvana','E lui?'],['brace','È scappato. Quindi lo sapeva.']],[['lumen','Il ciclope non è cattivo. È solo stato svegliato male dall\'Eco del Collezionista.']],[['aurea','I muri del labirinto si muovono. Segnate la strada con le catene di gemme.']]],
 sengoku:[[['silvana','Il ronin combatte per chi lo paga. Il Collezionista paga bene.']],[['nerea','Le mura del castello sono sigillate. Ogni sigillo del clan blocca le gemme per qualche turno.']],[['lumen','In cima alla torre il potere dell\'Eco è più forte. State vicine.']]],
 anime:[[['brace','Hanno degli spiedini di polpo. Fermiamoci un attimo.'],['nerea','Brace!']],[['aurea','Le lanterne hanno occhi. Gli occhi hanno lingue. Non mi piace.']],[['silvana','Dal tetto si vede il cancello degli oni. È spalancato.']]],
 heroes:[[['aurea','Uno scassinatore in tuta a righe? Che stile antiquato.']],[['lumen','Il gorilla meccanico ha un potere rubato nel petto. Rompete l\'armatura e lo libererete.']],[['nerea','Ogni teca del museo è una bomba a tempo. Il Curatore odia perdere i pezzi della collezione.']]],
 neon:[[['silvana','Le insegne mi guardano. Letteralmente.']],[['aurea','Il grattacielo ha cento piani e cento torrette. Prendiamo le scale.'],['brace','Prendiamo le torrette.']],[['lumen','Il server centrale cerca di hackerare le gemme. Rompete i blocchi con le catene vicine.']]],
 orbit:[[['nerea','Senza gravità l\'acqua fa quello che vuole. Anche la mia magia.']],[['silvana','Le serre sono bellissime. Anche le meduse. Peccato che mordano.']],[['lumen','I detriti del reattore bloccano la board. Attente a non restare senza mosse.']]]};
/* citazioni celebri (storiche e proverbi, di pubblico dominio) usate con ironia; «...» viene evidenziato nel dialogo */
const QUOTES={
 '4-1':{pre:[['brace','Come disse Cesare: «Veni, vidi, vici.»'],['aurea','Siamo appena arrivati, Brace. Per ora hai fatto solo il «veni».']]},
 '4-4':{pre:[['nerea','Giovenale lo aveva capito: «Panem et circenses.»'],['brace','Il pane lo prendo io. Il circo, a quanto pare, siamo noi.']]},
 '4-6':{pre:[['eco','Il pubblico vi saluta come si usava qui: «Ave, Caesar, morituri te salutant.»'],['brace','Io non sono Cesare. E non ho nessuna intenzione di morire.']],post:[['silvana','«Alea iacta est.»'],['lumen','Il dado è tratto, sì. E rotola verso l\'Egitto.']]},
 '5-1':{pre:[['lumen','Erodoto scriveva che «l\'Egitto è dono del Nilo».'],['aurea','Bel dono. Peccato che sia pieno di sciacalli.']]},
 '6-2':{pre:[['brace','Ho sentito un filosofo. Diceva: «So di non sapere.»'],['nerea','Lui lo diceva per umiltà, Brace. Tu lo dici per onestà.']]},
 '6-3':{pre:[['lumen','Sul frontone c\'è inciso: «Conosci te stesso.»'],['brace','Mi conosco benissimo: sono quello che spacca il serpente.']]},
 '6-4':{pre:[['silvana','Archimede diceva: «Datemi un punto d\'appoggio e solleverò il mondo.»'],['aurea','Archimede non aveva mai visto il bastone di quel ciclope.']]},
 '7-2':{post:[['brace','Un vecchio proverbio dice: «Cadi sette volte, rialzati otto.»'],['aurea','Bene. Sei a sei cadute, te ne restano due.']]},
 '8-2':{post:[['nerea','Qui dicono: «Il chiodo che sporge viene preso a martellate.»'],['silvana','Brace sporge da tre bancarelle. Prepariamo i cerotti.']]},
 '9-1':{pre:[['lumen','La Convenzione francese lo scrisse già nel 1793: «una grande responsabilità è la conseguenza inseparabile di un grande potere».'],['aurea','E di un grande potere rubato, invece, cosa dicevano?']]},
 '10-5':{pre:[['eco','MATRIARCA ripete una sola frase, all\'infinito: «Cogito, ergo sum.»'],['brace','Lei pensa, dunque esiste. Io colpisco, dunque smette.']]},
 '11-1':{pre:[['silvana','La stazione è ferma e il pianeta gira lo stesso. «Eppur si muove.»'],['nerea','Galileo avrebbe adorato questo posto. Tranne i robot assassini.']]}};
const ST7={1:['Radici Sussurranti','Le radici del Treant spuntano dal terreno e afferrano le caviglie. Silvana giura che bisbigliano il suo nome.'],
 2:['Gola di Lava','Un canyon stretto dove la lava scorre come un fiume. In fondo si sente russare qualcosa di enorme.'],
 3:['Ponte di Nuvole','Un ponte fatto di nuvole compatte. Regge, finché nessuno ci pensa troppo.'],
 4:['Porta dei Gladiatori','L\'ultimo corridoio prima dell\'arena. I gladiatori si scaldano e il pubblico rumoreggia sopra le teste.'],
 5:['Galleria dei Geroglifici','Pareti coperte di scritte che raccontano la Sfinge. Alcune si muovono mentre le leggi.'],
 6:['Sala degli Specchi','Nel cuore del labirinto, una stanza di specchi. Ogni riflesso combatte per conto suo.'],
 7:['Giardino di Pietra','Ghiaia rastrellata, ciliegi immobili e dodici guardie del Signore senza volto.'],
 8:['Ponte delle Lanterne','Mille lanterne sull\'acqua guidano al cancello. Gli oni le stanno spegnendo una a una.'],
 9:['Ascensore del Museo','Sale lentissimo, la musica d\'attesa è insopportabile e dentro ci sono tre scagnozzi.'],
 10:['Firewall','L\'ultima barriera di dati prima dell\'attico. Ogni muro ha il suo guardiano.'],
 11:['Camera Stagna','Porte a tenuta che si chiudono alle spalle. L\'aria sa di ozono e di cattive intenzioni.']};
/* Gnocco: l'aiutante goffo del Collezionista. Una gag diversa per capitolo, mai la stessa. */
const GNOCCO={
 '3-5':{pre:[['gnocco','Capo! Le ho portato il barattolo per la Pietra. Quello senza crepe era finito.'],['coll','Gnocco. Torna al palazzo. E non toccare niente.'],['gnocco','Neanche la porta?']]},
 '3-6':{post:[['gnocco','Capo, ho già fatto le valigie! Teche, etichette, il mantello di riserva...'],['coll2','E le Pietre?'],['gnocco','...C\'era una lista?']]},
 '4-3':{pre:[['gnocco','Ho comprato una corona d\'alloro al mercato! Così non serve rubarla all\'imperatore.'],['eco','Quella è un\'insalata, Gnocco.'],['gnocco','Ecco perché costava così poco.']]},
 '5-3':{pre:[['gnocco','Capo, ho aperto tutte le tombe come mi aveva detto!'],['eco','Ti avevo detto di aprirne una. Quella con lo scarabeo.'],['gnocco','Allora le mummie arrabbiate là fuori sono... colpa mia.']]},
 '6-5':{pre:[['gnocco','Ho legato un filo all\'ingresso, così non ci perdiamo nel labirinto!'],['eco','Quel filo è il gomitolo d\'oro che dovevamo rubare.'],['gnocco','Quindi è una missione compiuta a metà?']]},
 '7-4':{pre:[['gnocco','Il signore della guerra mi ha nominato assaggiatore ufficiale. Che onore!'],['eco','Lo fa perché nessuno si fida della cucina del castello.'],['gnocco','Ah. Per questo era così gentile.']]},
 '8-4':{pre:[['gnocco','Ho staccato un talismano dalla porta del santuario. C\'era scritto qualcosa.'],['eco','Cosa?'],['gnocco','Non lo so leggere. Però ho capito la figura: c\'era disegnato un oni. Grande. Proprio come quello dietro di te.']]},
 '9-5':{pre:[['gnocco','Il Curatore mi ha messo in una teca! Ha detto che sono un pezzo unico.'],['eco','Ha detto «pezzo». L\'«unico» l\'hai aggiunto tu.']]},
 '10-3':{pre:[['gnocco','Ho provato a spegnere e riaccendere MATRIARCA.'],['eco','E allora?'],['gnocco','Ora si è accesa anche la città. Tutta. E ce l\'ha con noi.']]},
 '11-6':{post:[['gnocco','Capo, la navetta per il prossimo mondo è pronta! Credo di aver lasciato il pilota automatico su «spazio profondo».'],['eco','Gnocco.'],['gnocco','Lo so, lo so. «Non toccare niente.»']]}};
/* reclute: comparsa nella storia (meet), ingresso in squadra (join, se le stelle bastano) o rinvio (wait) */
const RSTORY={
 bramante:{meet:['1-3',[['bramante','Alt! Questo ponte è sotto la protezione di Sir Bramante della Valle, cavaliere senza macchia e quasi senza ruggine!'],['brace','Proteggi il ponte da un orco?'],['bramante','Lo proteggevo. Poi l\'orco mi ha appeso a quel ramo. Una mano, gentili signore?']]],
  join:[['bramante','Avete liberato il Treant come avrei fatto io, se solo non fossi rimasto incastrato nell\'armatura.'],['nerea','Cioè per tre giorni.'],['bramante','Quattro. Ma un cavaliere non conta i giorni: conta le imprese! Accetterete la mia spada?'],['aurea','È piegata.'],['bramante','È piegata verso la vittoria.']],
  wait:[['bramante','Un cavaliere segue solo i veri campioni. Tornate con più stelle sul vostro stendardo e la mia lancia sarà vostra!']]},
 cesare:{meet:['4-3',[['cesare','Fermi! Chi osa camminare nel Foro senza aver salutato Cesare?'],['brace','Tu chi sei?'],['cesare','Cesare chiede chi è lei. Cesare è stupito. Il Centurione d\'Ombra ha rubato a Cesare la corona e il buonumore. Riportatemi almeno la corona.']]],
  join:[['cesare','La corona torna sulla testa di Cesare. Cesare è soddisfatto. Cesare scriverà di voi... in una nota a piè di pagina.'],['silvana','Generoso.'],['cesare','Cesare viene con voi. Ogni impresa ha bisogno di un generale, e ogni generale di qualcuno che lo racconti.'],['aurea','Quindi siamo noi a raccontarlo?'],['cesare','Voi combattete. Cesare racconta.']],
  wait:[['cesare','Cesare apprezza il vostro valore, ma non abbastanza. Più gloria, più stelle, e Cesare marcerà con voi.']]},
 cleopatra:{meet:['5-3',[['cleopatra','Che rumore. Chi ha svegliato le mummie del mio bisnonno?'],['gnocco','...Io no.'],['cleopatra','Tu, piccolo uomo, mi devi una tomba in ordine. E voi, eroine, mi dovete una Sfinge addormentata.']]],
  join:[['cleopatra','La Sfinge dorme e lo scarabeo è salvo. Mi avete servita bene.'],['aurea','Servita?'],['cleopatra','Ho detto «aiutata». Era quello che intendevo. Verrò con voi: voglio vedere che faccia fa il Collezionista quando una regina gli porta via la vetrina.'],['nerea','Il Nilo dice sempre di sì, a lei?'],['cleopatra','Il Nilo, Roma, l\'Egitto. Tutti dicono di sì.']],
  wait:[['cleopatra','Siete carine, ma una regina sceglie solo il meglio. Tornate con più stelle.']]},
 elena:{meet:['6-3',[['elena','Non guardatemi così. Tutti mi guardano così, ed ecco come finisce: una guerra.'],['brace','Io guardavo il serpente dietro di te.'],['elena','...Oh. Allora mi state simpatiche.']]],
  join:[['elena','Il Minotauro voleva solo compagnia. Gli uomini e le bestie vogliono sempre qualcosa da me.'],['silvana','E tu cosa vuoi?'],['elena','Per la prima volta? Scegliere. Scelgo voi.'],['aurea','E il pugnale?'],['elena','Viene sempre con me. È il mio accompagnatore più fedele.']],
  wait:[['elena','Ho già avuto troppi pretendenti. Mostratemi più stelle, e forse vi sceglierò.']]},
 tomoe:{meet:['7-3',[['tomoe','Ferme.'],['nerea','Chi...'],['tomoe','Ferme. Il tengu sopra di voi aveva l\'arco teso. Ora non più.'],['brace','Bel colpo!'],['tomoe','Era l\'unico possibile.']]],
  join:[['tomoe','Il Signore senza volto era vuoto. Una maschera e un\'eco.'],['silvana','Combatti con noi?'],['tomoe','Seguo chi colpisce dritto. Voi colpite dritto.'],['brace','Lo prendo come un complimento.'],['tomoe','Era un complimento. Non abituatevi.']],
  wait:[['tomoe','Non ancora. Allenate la mira. Più stelle.']]},
 kaori:{meet:['8-3',[['kaori','Ehi! Siete le nuove studentesse trasferite? Anch\'io! Cioè, sono qui da tre anni, ma mi sento nuova ogni giorno!'],['aurea','Quanta energia.'],['kaori','Ho mangiato dodici polpette di riso! Andiamo a sigillare qualche spirito!']]],
  join:[['kaori','Il Re degli Oni è sigillato! Ho urlato il nome di tutte le mie mosse, l\'avete sentito?'],['nerea','Tutta la città l\'ha sentito.'],['kaori','Vengo con voi! Il mio sogno è diventare la più forte di tutti i mondi! E assaggiare il cibo di ognuno!'],['brace','Finalmente qualcuno che mi capisce.']],
  wait:[['kaori','Vi alleno io! Ma prima dimostratemi che non mollate: più stelle, e diventiamo una squadra!']]},
 rancore:{meet:['9-3',[['rancore','Questa città la proteggevo io. Prima che quel Curatore mi rubasse i gadget.'],['aurea','E il potere di guarire?'],['rancore','Quello non si ruba. Ci ha provato. Tre volte.']]],
  join:[['rancore','I poteri sono tornati ai loro proprietari. Il mio rancore, invece, non se n\'è mai andato.'],['silvana','Vieni con noi?'],['rancore','Io lavoro da solo.'],['aurea','Quindi no?'],['rancore','...Ho già fatto lo zaino. Non ditelo a nessuno.']],
  wait:[['rancore','Non mi fido di nessuno. Di voi, un po\' meno di nessuno. Tornate con più stelle.']]},
 vipra:{meet:['10-3',[['vipra','Ciao, bambole. Vi ho viste entrare nel server dalle telecamere. Belle mosse, firewall pessimo.'],['nerea','Chi sei?'],['vipra','Quella che vi ha aperto la porta. Mi dovete un favore. Anzi, due.']]],
  join:[['vipra','MATRIARCA è spenta e io sono disoccupata. Mi annoio in fretta.'],['aurea','Ti offro un lavoro: rubiamo una collezione intera.'],['vipra','Una ladra che ragiona. Mi piaci.'],['nerea','Non flirtare con la squadra.'],['vipra','Non prometto niente, tesoro.']],
  wait:[['vipra','Non lavoro con dilettanti. Fatemi vedere più stelle e vi apro tutte le porte.']]},
 ix9:{meet:['11-3',[['ix9','Unità IX-9. Missione: proteggere il reattore. Stato: missione fallita al 63%.'],['brace','Ti aiutiamo noi.'],['ix9','Analisi: offerta accettata. Nota: Brace ha un tasso di collisioni sopra la media.']]],
  join:[['ix9','Reattore ripristinato. Missione completata. Nuova missione: nessuna.'],['nerea','Vieni con noi. Te ne diamo una.'],['ix9','Elaboro... Missione accettata: «accompagnare la squadra». Sottomissione: «capire le battute di Brace».'],['brace','Le mie battute sono facilissime!'],['ix9','Errore. Riprovo più tardi.']],
  wait:[['ix9','Calcolo compatibilità: insufficiente. Raccogliete più stelle e ricalcolerò.']]}};

/* ===== PROLOGO-TUTORIAL (capitoli 1-3) =====
   Testi scritti con Gemini sulla bibbia della storia (design/gemini/fase2-prologo-gemini.md), rivisti da Claude.
   lv: livelli con titolo, situazione, dialoghi pre/post (terzo campo facoltativo = condizione su un segnalino) e dilemmi.
   trama: scene del menu Trama per capitolo. ric: 3 Ricordi per eroina, uno per capitolo del prologo.
   Li applica src/scelte.js, sostituendo i vecchi testi dei capitoli 1-3. */
const PROLOGO={
"lv": {
"1-1": {
"t": "Tronchi e graffi del mattino",
"sit": "Allenamento mattutino nella Valle delle Lucciole; Brace spacca legna con troppa foga e si sbuccia le nocche, mentre Nerea le medica con ironia.",
"pre": [
[
"brace",
"Guarda come volano i pezzi! Oggi spacco anche la sfortuna."
],
[
"lumen",
"Trascina tre o più gemme uguali: il rosso muove te, il blu Nerea."
],
[
"nerea",
"Ottimo, così il rosso colpisce e il blu cura i tuoi graffi."
],
[
"aurea",
"Se ti rompessi un dito, giuro che lo rivendo come osso sacro."
]
],
"post": [
[
"brace",
"Hai visto? Due colpi e già mi sento invincibile."
],
[
"nerea",
"Ferma lì, che ti metto la fascia prima che tu perda un pezzo."
],
[
"lumen",
"Ben fatto: tre gemme in fila sono l'ABC della sopravvivenza."
]
]
},
"1-2": {
"t": "Sentiero con le lucciole agitate",
"sit": "Sul sentiero verso il bosco alcune lucciole e piccoli spiriti erranti si agitano senza motivo; Aurea sparisce per un attimo tra gli alberi.",
"pre": [
[
"silvana",
"Le lucciole tremano. Qualcosa ha turbato l'equilibrio del bosco."
],
[
"lumen",
"Catene rapide una dopo l'altra alzano il bonus combo."
],
[
"aurea",
"Tradotto: più tiri righe alla svelta, più fai male in fretta."
],
[
"nerea",
"Aurea, dov'eri sparita un secondo fa? Avevi l'aria colpevole."
]
],
"post": [
[
"aurea",
"A controllare che le tasche avessero ancora il fondo. Tutto ok!"
],
[
"brace",
"Che faccia da ladra colta con le mani nella marmellata."
],
[
"silvana",
"Qui c'è un odore strano, non solo di resina e muschio."
]
]
},
"1-3": {
"t": "L'altare dei Custodi senza lapidi",
"sit": "Silvana guida il gruppo vicino al vecchio santuario delle Lucciole, dove sorge la pietra dedicata ai Custodi scomparsi anni prima.",
"pre": [
[
"silvana",
"Qui vegliavano i Custodi. Nessuna tomba, solo un silenzio lungo."
],
[
"lumen",
"Quando l'icona di un'eroina si illumina, toccala per l'abilità attiva."
],
[
"brace",
"Perfetto: tocco il mio muso fiero e sparo una botta da manuale."
],
[
"aurea",
"Attenta a non toccare me, che oggi ho il carattere delicato."
]
],
"post": [
[
"silvana",
"Non ci sono corpi qui. Solo il vuoto lasciato da chi è sparito."
],
[
"nerea",
"Silvana, vuoi sederti un attimo? Hai lo sguardo già lontano."
],
[
"lumen",
"Le abilità attive si ricaricano: usale con misura, non a casaccio."
]
]
},
"1-4": {
"t": "Barattoli rotti e prime ondate",
"sit": "Alcune creature inquiete sbucano tra i cespugli a ondate, mentre Gnocco inciampa spargendo barattoli di vetro e biglietti scritti a mano.",
"pre": [
[
"gnocco",
"Oh no, i vasetti! Scusi Padrone, sono un pezzo venuto male!"
],
[
"brace",
"Ehi, tappo di sughero! Chi diavolo sei e che ci fai qui?"
],
[
"lumen",
"Arrivano ondate con timer d'attacco; la vita della squadra è comune."
],
[
"nerea",
"Tradotto: se tutti prendiamo botte, cala la barra di tutti."
]
],
"post": [
[
"gnocco",
"Non rompete i barattoli, dentro ci sono... cose importanti!"
],
[
"aurea",
"Tranquillo, noi rompiamo solo i musi ai cattivi, non il vetro."
],
[
"silvana",
"Ha parlato di un «Padrone» e di essersi sentito scartato."
]
]
},
"1-5": {
"t": "Il primo bagliore senza volto",
"sit": "Nella radura del santuario compare una figura avvolta in un mantello scuro, senza volto, con una teca trasparente e la Pietra già incrinata.",
"pre": [
[
"coll",
"La Pietra si stava già crepando. Io le do solo un riparo."
],
[
"brace",
"Ridacci la Pietra, ombra senza faccia!"
],
[
"lumen",
"Osserva la debolezza del nemico: il colore giusto fa danno ×1,5."
],
[
"nerea",
"Colpiamo sul punto debole prima che si richiuda in quel cristallo."
]
],
"post": [
[
"coll",
"Chi chiudo in teca non soffre più e non può più andarsene."
],
[
"brace",
"Beh, almeno lì dentro nessuno scappa via all'improvviso..."
],
[
"silvana",
"Brace, non dirlo nemmeno per scherzo. Fa venire i brividi."
]
]
},
"1-6": {
"t": "Inseguimento tra le fronde",
"sit": "Il Collezionista arretra verso il confine della Valle mentre Lumen cerca di sbarrargli la strada, ma resta bloccato da un solo gesto dell'estraneo.",
"pre": [
[
"lumen",
"Fermati, ladro di Pietre! Non passerai oltre questo confine!"
],
[
"coll",
"Ancora qui, vecchio gufo? Pensavo ti fossi già messo in salvo."
],
[
"nerea",
"«Vecchio gufo»? Lumen, vi conoscete?"
],
[
"lumen",
"Sul campo ci sono gemme abilità già pronte: usale con giudizio!"
]
],
"post": [
[
"aurea",
"Belle le bombe e le frecce cadute dal cielo, quasi un regalo."
],
[
"lumen",
"Non ho mai visto quell'uomo prima d'oggi. Mai. È chiarissimo?"
],
[
"brace",
"Certo, gufo. E io sono una pianta grassa con le sopracciglia."
]
]
},
"1-7": {
"t": "Il Treant antico e il bivio della Valle",
"sit": "Un frammento vagante altera il Treant antico a guardia del varco; battuto il boss, il bosco si calma ma si apre il primo bivio di scelta.",
"pre": [
[
"silvana",
"Il Treant antico è piegato dal frammento. Liberiamolo in fretta."
],
[
"brace",
"Facciamogli sputare quel pezzetto di Pietra e torniamo a casa!"
],
[
"lumen",
"Unisci gemme, abilità e colpi sul colore debole per far crollare il boss."
],
[
"nerea",
"Occhi aperti e dita veloci: non lasciamogli un secondo di tregua."
]
],
"post": [
[
"silvana",
"Il Treant respira di nuovo libero. Il bosco lo ringrazia."
],
[
"aurea",
"Ottimo, uno stuzzicadenti gigante salvato. Ora che si fa?"
]
],
"choice": {
"opts": [
{
"lab": "Fermarsi a rassicurare gli anziani",
"f": "villaggio_salutato",
"v": true,
"spk": "silvana",
"say": "Gli anziani hanno paura. Fermiamoci un attimo prima di partire."
},
{
"lab": "Partire subito verso il varco",
"f": "villaggio_salutato",
"v": false,
"spk": "brace",
"say": "Il varco è aperto ora! Se aspettiamo, il ladro fa un altro giro."
}
],
"sit": "Il varco verso il Vulcano di Brace pulsa davanti a loro, ma gli anziani del villaggio sono spaventati per il furto della Pietra e aspettano rassicurazioni."
}
},
"2-1": {
"t": "Pietra lavica e prime etichette",
"sit": "Attraversato il varco, il gruppo arriva alle pendici del Vulcano di Brace; sul terreno compaiono gemme bloccate e tracce lasciate da Gnocco.",
"pre": [
[
"silvana",
"Gli anziani erano tranquilli, ma il varco ha perso un po' di slancio.",
{
"f": "villaggio_salutato",
"v": true
}
],
[
"brace",
"Siamo arrivati subito, anche se gli anziani ci guardavano spaesati.",
{
"f": "villaggio_salutato",
"v": false
}
],
[
"lumen",
"Le gemme bloccate non si muovono: abbina quelle accanto per liberarle."
],
[
"aurea",
"Ottimo, pure le pietre fanno le preziose qui sul vulcano."
]
],
"post": [
[
"brace",
"Ehi, questo posto ha il mio nome! Peccato per il puzzo di zolfo."
],
[
"nerea",
"Ti assomiglia in effetti: caldo, rumoroso e con zero pazienza."
],
[
"silvana",
"Qui c'è un'etichetta strappata con su scritto «Scarto n. 4»."
]
]
},
"2-2": {
"t": "Barriere di roccia e dita agili",
"sit": "Lungo il pendio alcune pietre-barriera chiudono il passo; Aurea apre un blocco antico con una rapidità che non passa inosservata.",
"pre": [
[
"aurea",
"Un colpetto qui, una leva là... et voilà, la porta fa ciao."
],
[
"nerea",
"Da quando sai aprire congegni antichi come un ladro di professione?"
],
[
"lumen",
"Le pietre-barriera cedono a catene vicine e gemme abilità."
],
[
"brace",
"Lasciala fare, Nerea! L'importante è che si apra la strada."
]
],
"post": [
[
"nerea",
"Non hai risposto alla mia domanda, Aurea."
],
[
"aurea",
"Ho detto che ho l'occhio lungo. Vuoi un complimento per iscritto?"
],
[
"silvana",
"Meglio non perdere di vista il sentiero verso il cratere."
]
]
},
"2-3": {
"t": "Braci che bruciano il tempo",
"sit": "Sulle rocce calde compaiono gemme a tempo che bruciano; Lumen devia vistosamente per evitare un vecchio osservatorio di pietra.",
"pre": [
[
"lumen",
"Eliminate le gemme che bruciano prima che scada il loro conto alla rovescia!"
],
[
"brace",
"Ricevuto: spengo le scintille prima che mi rubino la scena."
],
[
"silvana",
"Lumen, perché hai girato alla larga da quell'osservatorio?"
],
[
"lumen",
"Un luogo polveroso e privo d'interesse. Avanti, non indugiamo."
]
],
"post": [
[
"silvana",
"Ho visto il segno che hai cancellato sulla pietra. Somigliava a Vespero."
],
[
"lumen",
"Le tue occhiate sospettose sono peggio delle braci, Silvana."
],
[
"nerea",
"Prima o poi ci dirai cosa nascondi davvero, gufo."
]
]
},
"2-4": {
"t": "Bagliore arcobaleno tra le ceneri",
"sit": "Gnocco spunta da una crepa con un foglio in mano, dice la sua frase e scappa, mentre sulla griglia brilla una gemma arcobaleno.",
"pre": [
[
"gnocco",
"Nessuno è sparito davvero, il Padrone non butta via niente."
],
[
"brace",
"Ehi, torna qui a spiegare! Non scappare come un coniglio!"
],
[
"lumen",
"La gemma arcobaleno potenzia le gemme del colore che scegli."
],
[
"aurea",
"Un arcobaleno in mezzo alla cenere: almeno c'è un po' di stile."
]
],
"post": [
[
"nerea",
"«Nessuno è sparito davvero»... fa gelare il sangue, nonostante il caldo."
],
[
"silvana",
"Se i Custodi fossero davvero lì dentro, non sarebbero morti."
],
[
"brace",
"Non ci pensare, Silvana. Pensiamo solo a riprenderci la Pietra."
]
]
},
"2-5": {
"t": "Cure troppo luminose",
"sit": "Il calore del vulcano sfianca la squadra; Nerea usa una cura fortissima lasciando un riflesso azzurro sulle mani e stringendo un frammento di nascosto.",
"pre": [
[
"nerea",
"Tenete duro, vi rimetto in piedi io. Come sempre."
],
[
"lumen",
"Le abilità passive agiscono da sole: sfrutta i loro bonus sul campo."
],
[
"brace",
"Sei una furia, Nerea! Senza di te saremmo già arrostite."
],
[
"aurea",
"Io preferisco restare cruda, grazie. Magari con un po' di sale."
]
],
"post": [
[
"brace",
"Stai bene, Nerea? Hai le mani che brillano di azzurro."
],
[
"nerea",
"È solo il riflesso della lava. Sto benissimo, davvero."
],
[
"silvana",
"Hai il respiro corto, Nerea. Non esagerare."
]
]
},
"2-6": {
"t": "Il Collezionista sull'orlo del cratere",
"sit": "Il Collezionista osserva dall'alto una teca resistente al calore mentre la barra della Suprema del gruppo raggiunge il culmine.",
"pre": [
[
"coll",
"Vedete come regge il cristallo? Nessun dolore, nessuna fine."
],
[
"brace",
"Tu chiami salvezza mettere la gente in una vetrina?"
],
[
"lumen",
"La barra della Suprema è carica: scatena il colpo finale della squadra!"
],
[
"nerea",
"Facciamogli vedere che non siamo pezzi da esposizione."
]
],
"post": [
[
"coll",
"I mondi si crepano già da soli. Io raccolgo solo ciò che amate."
],
[
"aurea",
"Che romantico. Quasi quasi mi commuovo, se non volessi tirarti un pugno."
],
[
"silvana",
"Le sue parole suonano troppo convinte per essere solo bugie."
]
]
},
"2-7": {
"t": "Il Drago elementale e la ricevuta caduta",
"sit": "Sul bordo del cratere il Drago elementale è agitato dal frammento; sconfitto il boss, torna mansueto e cade una ricevuta legata al furto nella Valle.",
"pre": [
[
"brace",
"Via quel frammento da dosso al Drago! È ora della Suprema!"
],
[
"lumen",
"Combina gemme abilità, arcobaleno e la Suprema contro il Drago elementale."
],
[
"nerea",
"Attente alle ondate: teniamo alta la vita della squadra."
],
[
"aurea",
"Forza dragone, fai il bravo che abbiamo fretta."
]
],
"post": [
[
"silvana",
"Il Drago si è calmato. Il frammento si è staccato da solo."
],
[
"coll",
"Il varco per le Isole del Cielo è aperto. Se volete seguirmi..."
],
[
"aurea",
"Ehi, cos'è questo foglietto bruciacchiato? Meglio metterlo al sicuro."
]
]
},
"3-1": {
"t": "Isole sospese e armatura nuova",
"sit": "La squadra sbuca tra le nuvole delle Isole del Cielo; un'isoletta è già sigillata in una grande teca trasparente e Brace la osserva a lungo.",
"pre": [
[
"brace",
"Guarda quell'isoletta in cristallo... sembra così ferma, così intatta."
],
[
"lumen",
"Prima di partire, sistema equipaggiamento, set di classe e livelli!"
],
[
"nerea",
"Un'armatura decente evita che Brace faccia da spugna per tutti."
],
[
"aurea",
"Io ho già lucidato gli stivali. Se brillano, i nemici si distraggono."
]
],
"post": [
[
"silvana",
"Anche l'aria qui è sospesa. Tutto sembra trattenuto a forza."
],
[
"brace",
"Non fa male nessuno lì dentro, vero? Non piange nessuno."
],
[
"lumen",
"Il set di classe giusto fa la differenza quando l'aria si fa dura."
]
]
},
"3-2": {
"t": "Guardiani tra le correnti e stelle di carta",
"sit": "Guardiani alati pattugliano i ponti di luce; Silvana confida ad Aurea il timore che i Custodi siano vivi e intrappolati.",
"pre": [
[
"silvana",
"Aurea... e se i Custodi non fossero morti, ma chiusi da qualche parte?"
],
[
"aurea",
"Se è così, li tiriamo fuori a calci e li portiamo a bere qualcosa."
],
[
"lumen",
"Evolvi le carte e controlla energia e stelle prima del prossimo balzo!"
],
[
"nerea",
"Ogni stella in più ci dà respiro quando il ritmo sale."
]
],
"post": [
[
"silvana",
"Grazie per non avermi detto che sto sognando, Aurea."
],
[
"aurea",
"I sogni strani sono la mia specialità. Ti copro sempre le spalle."
],
[
"brace",
"Ehi, non fate i misteriosi! Qui c'è un varco da attraversare."
]
]
},
"3-3": {
"t": "Fulmini, frecce e domande senza risposta",
"sit": "Tra le isole volanti si incrociano nemici misti e gemme speciali; Nerea mette Lumen alle strette sulle Pietre già incrinate.",
"pre": [
[
"nerea",
"Lumen, perché il Collezionista raccoglie solo Pietre già crepate?"
],
[
"lumen",
"... Le Pietre si incrinano quando i legami umani si logorano."
],
[
"aurea",
"Combina gemme abilità e gemma arcobaleno: fa fuochi d'artificio!"
],
[
"brace",
"Sì! Facciamo esplodere i dubbi e i nemici in un colpo solo!"
]
],
"post": [
[
"nerea",
"Hai risposto sul meccanismo, non sul perché tu lo conosca così bene."
],
[
"lumen",
"Ci sono cose che un gufo preferisce non ricordare ad alta voce."
],
[
"silvana",
"Prima o poi dovremo fare i conti con quel silenzio."
]
]
},
"3-4": {
"t": "Corde tese e gemme che scottano",
"sit": "Gnocco si impiglia nella propria trappola di corde tra le nuvole mentre gemme bloccate e a tempo stringono i tempi della squadra.",
"pre": [
[
"gnocco",
"Ma perché volete guastare tutto? Il Padrone ha già perso tutto!"
],
[
"brace",
"Dillo al tuo Padrone che le persone non sono oggetti da collezione!"
],
[
"lumen",
"Libera le gemme bloccate e spegni quelle a tempo prima che brucino!"
],
[
"nerea",
"Mani ferme e testa lucida: non lasciamoci distrarre da Gnocco."
]
],
"post": [
[
"gnocco",
"Voi non sapete cos'è restare soli... non lo sapete davvero."
],
[
"aurea",
"Forse lo sappiamo più di quanto credi, tappetto."
],
[
"silvana",
"C'è una tristezza antica nella sua voce, non solo goffaggine."
]
]
},
"3-5": {
"t": "Sull'orlo del vuoto celeste",
"sit": "Il sentiero di luce verso l'altare vacilla; Brace si espone per trattenere il gruppo e Nerea la afferra usando le stesse parole della madre.",
"pre": [
[
"brace",
"Passate voi per prime! Io tengo duro finché non siete al sicuro!"
],
[
"nerea",
"Non puoi salvarmi se ti butti via! Torna indietro, testarda!"
],
[
"lumen",
"Usa abilità attive, passive e carica la Suprema per reggere l'urto!"
],
[
"silvana",
"Restiamo insieme, senza che nessuno si sacrifichi a vuoto."
]
],
"post": [
[
"brace",
"... Hai detto proprio come faceva lei quando se n'è andata."
],
[
"nerea",
"Scusa. Non volevo colpirti così. Andiamo avanti insieme."
],
[
"aurea",
"Ehi, niente lacrime tra le nuvole, che poi si ghiacciano."
]
]
},
"3-6": {
"t": "L'astrolabio e la parola «allievo»",
"sit": "Il Collezionista sigilla il frammento del Cielo e apre il passaggio verso le 50 epoche, rivolgendosi a Lumen come a un vecchio allievo.",
"pre": [
[
"coll",
"Il viaggio attraverso le epoche comincia. Vediamo chi resiste al tempo."
],
[
"brace",
"Dovunque tu vada, noi ti veniamo dietro a riprenderci le Pietre!"
],
[
"lumen",
"Occhio a debolezze ×1,5, ostacoli e abilità: qui si fa sul serio!"
],
[
"nerea",
"Pronte a tutto. Non ci fermerà neanche il tempo."
]
],
"post": [
[
"coll",
"Anche stavolta scapperai, allievo? Il passato non perdona chi fugge."
],
[
"nerea",
"«Allievo»... l'hai sentito anche tu, Silvana?"
],
[
"silvana",
"Chiarissimo. Il nostro gufo ha una storia molto più lunga del previsto."
]
]
},
"3-7": {
"t": "Il Treant di cristallo e l'apertura delle 50 epoche",
"sit": "A guardia del varco cronologico c'è il Treant di cristallo; sconfitta la creatura, il vortice trascina la squadra verso l'Epoca 1 (Paleolitico).",
"pre": [
[
"silvana",
"Il Treant di cristallo risplende del frammento. Liberiamolo."
],
[
"brace",
"Ultimo sforzo su quest'isola! Facciamo a pezzi il cristallo!"
],
[
"lumen",
"Metti insieme tutto ciò che hai imparato e chiudi lo scontro!"
],
[
"aurea",
"Che il giro del mondo abbia inizio. Tenetevi forte!"
]
],
"post": [
[
"silvana",
"Il cristallo si è infranto in luce pura. Il varco si spalanca!"
],
[
"nerea",
"Ci sta risucchiando! Brace, tienimi per mano!"
],
[
"aurea",
"(stringe qualcosa nello stivale) Scusate, ragazze... prima o poi lo saprete."
]
]
}
},
"trama": {
"1": {
"pov": "nerea",
"t": "Le dita mi bruciano ancora un po' per la colla d'erbe, ma è la boccetta azzurra che tengo stretta sul fondo della sacca a farmi restare sveglia. Quando Brace rompe qualcosa, lo fa con tutta l'anima e zero prudenza; poi arriva da me con la fronte rigata e gli occhi lucidi, convinta che basti un cerotto e una battuta per far sparire il dolore. Io sorrido, le sistemo la benda, le dico che è un disastro ambulante, e intanto conto i secondi prima che mi chieda di nuovo di reggere tutto il peso della giornata. Da quando nostra madre se n'è andata senza voltarsi, ho imparato che se non ci sono io a tenere insieme i pezzi, nessuno lo fa davvero. Aurea ride troppo forte per non nascondere qualcosa, Silvana guarda gli alberi come se aspettasse un fantasma, e Brace ha giurato a sé stessa che non perderà mai più nessuno. Io invece ho paura di non essere abbastanza utile, così ogni volta che una cura mi sembra lenta, lascio che quella goccia azzurra faccia il miracolo un po' più in fretta. Non fa male a nessuno, mi ripeto mentre spengo la lanterna. È solo un piccolo aiuto. Per ora serve solo a tenere in piedi chi amo, anche se il vetro della boccetta mi sembra più freddo del solito."
},
"2": {
"pov": "brace",
"t": "Qui fa un caldo che ti cuoce i pensieri, ma a me piace. Quando ero bambina e la casa sembrava troppo grande e troppo vuota, mi arrampicavo sulle rocce più alte sperando di vedere arrivare qualcuno; poi ho capito che se ti aggrappi forte, le cose restano dove le metti. Guardando quel blocco di cristallo che teneva ferma la lava, non ho sentito solo rabbia contro l'uomo senza volto. Ho sentito una strana, scomoda quiete. Nerea mi dice sempre che spingo troppo, che voglio tenere tutto insieme con la forza delle braccia, ma che altro dovrei fare se tutti intorno rischiano di sparire? Aurea ha quello sguardo sfuggente da quando siamo partite, Silvana ha gli occhi pieni di fantasmi e Nerea si stanca sempre di più senza ammetterlo. Se restiamo unite, se nessuno si stacca dal gruppo, non perderemo più nessuno. Nemmeno se devo urlare finché non mi si secca la gola. Il vulcano brontola sotto gli stivali, e io gli rispondo che non ho paura del fuoco. Ho paura solo del silenzio dopo che tutti se ne sono andati."
},
"3": {
"pov": "silvana",
"t": "Camminare sulle nuvole dovrebbe sembrare leggero, invece qui ogni passo pesa come pietra. Quando ho visto quella piccola isola chiusa dentro il cristallo, ho sentito un nodo stringermi lo stomaco: era la stessa immobilità innaturale che avevo immaginato per i Custodi. Per anni ho creduto che fossero morti tra le radici del bosco, e in un certo senso quel pensiero mi aveva dato una pace amara, perché la morte è una cosa che la foresta capisce. Se invece sono vivi e fermi, allora qualcuno ha deciso per loro che il loro tempo era finito senza chiedere permesso. Aurea mi sta vicino e non fa battute stupide quando mi vede incupita; ha una sua dolcezza ruvida che non mi aspettavo da una ladra di strada. Poi il Collezionista ha chiamato Lumen «allievo», e anche la nostra guida è diventata un enigma. Il varco davanti a noi si apre verso il Paleolitico, all'inizio di tutto. Non so cosa troveremo oltre quel cielo, ma so che non voglio più restare a guardare in silenzio mentre gli altri scelgono cosa deve restare e cosa deve svanire."
}
},
"ric": {
"brace": [
"Da piccola correvo tra i cespugli della Valle finché non inciampavo su una radice più grossa di me. Nerea mi rimproverava con voce severa ma mi puliva sempre le ginocchia per prima, senza dire una parola a nessuno. Io odiavo stare ferma anche solo cinque minuti, e quando lei mi legava la benda stretta fingevo di lamentarmi per farla ridere. In realtà quella stretta mi faceva sentire al sicuro, come se nulla potesse portarmi via da lì. Bastava una corsa nel vento e mi passava tutto, convinta che il mondo fosse fatto apposta per essere preso a spallate.",
"Una sera d'estate, dopo che il cielo si era fatto scuro in un attimo, avevo paura che il temporale portasse via il ponte di legno sul torrente. Nerea si sedette accanto a me sul gradino e mi disse che anche se l'acqua avesse spazzato via il ponte, avremmo costruito un altro passaggio insieme. Non mi fece promesse facili, ma restò lì finché non smise di piovere. Fu la prima volta che capii che il coraggio non è non avere paura, ma non lasciare che la paura ti separi dai tuoi.",
"C'è un momento che non ho mai raccontato a Nerea: la mattina in cui nostra madre non tornò, io rimasi seduta sulla soglia fino a sera aspettando il passo sulla ghiaia. Da quel giorno ho avuto il terrore che bastasse voltarsi un secondo per perdere chi ami, anche quando ti sta proprio davanti. Quando Nerea mi ha urlato di non buttarmi via sulle Isole del Cielo, ho sentito il petto stringersi come allora. Voglio tenere tutti con me perché ho paura del vuoto che resta quando qualcuno se ne va."
],
"nerea": [
"Avevo appena imparato a preparare gli infusi calmanti quando Brace tornò a casa con un nido di ghiandaia in mano e tre graffi profondi sul mento. Mi fece la predica su quanto fosse importante salvare gli animali abbandonati, mentre io cercavo di non farle bruciare la pelle con l'impacco. Alla fine il nido cadde e lei ridacchiò dicendo che l'uccellino aveva deciso di volare da solo. Mi venne da sorridere sotto i baffi: era già testarda così, incapace di accettare che certe cose non si possano trattenere.",
"C'è stato un inverno in cui la legna scarseggiava e io passavo le notti a vegliare Brace perché tossiva e non riusciva a dormire. Mi chiedevo cosa avrei voluto fare da grande se non fossi dovuta diventare subito adulta per reggere la casa. Quando all'alba lei aprì gli occhi e mi strinse la mano dicendo «grazie, sorella grande», quel peso mi sembrò quasi leggero. Quasi, perché dentro continuavo a misurare ogni respiro per essere sicura che bastasse.",
"A volte, nel cuore della notte, mi chiedo chi sarei se non fossi sempre quella che cura, che prevede, che sistema i guai degli altri. Ho passato la vita a fare da scudo a Brace perché lei non sapesse mai cosa significa restare sola, ma nessuno ha mai chiesto a me come sto davvero. Quel bagliore azzurro sulle dita mi spaventa e insieme mi rassicura, perché per una volta non sono io a dover fare tutto da sola. Se solo riuscissi a fermarmi prima che diventi una catena... ma ho troppa paura di deluderle."
],
"aurea": [
"Quando arrivai nella Valle avevo le scarpe sfondate e una fame che mi faceva brontolare anche l'ombra. La casa di Brace non era ricca, ma c'era sempre una ciotola calda e qualcuno che non ti chiedeva da dove venivi. Rubai una mela candita di nascosto solo per vedere se qualcuno mi sgridava, e Brace mi sfidò a chi mangiava più in fretta senza strozzarsi. Persi malamente, ma per la prima volta non dovetti correre via dopo aver allungato la mano.",
"Non ho mai avuto un nome vero finché non ho imparato a inventarmene uno nuovo ogni volta che cambiavo strada. Nella Valle all'inizio rubavo piccoli oggetti per abitudine, convinta che chi ti dà qualcosa prima o poi ti presenti il conto. Quando scoprii che Brace e Nerea non mi chiedevano nulla in cambio, mi sentii quasi disorientata, come se mi avessero tolto una corazza troppo pesante. Il debito che sentivo dentro non era fatto di monete, ma di una gratitudine che non sapevo come ripagare.",
"La notte in cui feci quell'accordo nell'ombra, pensavo solo a chiudere un conto vecchio per non mettere in pericolo chi mi aveva dato un tetto. Non sapevo quale prezzo avrebbe pagato la Valle, e ora quel foglio bruciacchiato nello stivale mi brucia come un carbone. Silvana mi guarda con una fiducia calma che a volte mi fa sentire indegna, eppure è proprio il suo sguardo a farmi desiderare di diventare migliore. Se la verità uscirà fuori, spero di avere abbastanza coraggio da reggere il loro giudizio senza scappare."
],
"silvana": [
"All'ombra dei grandi faggi della Valle il vento ha un suono diverso, quasi un respiro lento tra le foglie. I Custodi mi insegnavano ad ascoltare il bosco prima di tendere l'arco, perché una freccia scoccata per fretta spaventa solo l'aria. Spesso mi appoggiavo al tronco e chiudevo gli occhi, sentendo il ritmo calmo della terra sotto i piedi. Non avevo bisogno di parlare molto allora; bastava sapere che il bosco era lì e che non chiedeva nulla in cambio.",
"Quando i Custodi sparirono uno dopo l'altro, la foresta non fece rumore, ma io sentii ogni foglia cadere come un addio. Mi dissero che erano stati «presi», senza lasciare traccia né spiegazioni, e da quel giorno ho imparato a parlare poco. Se non ti affezioni troppo a ciò che può svanire, forse fa meno male quando il vento cambia. Eppure, quando Aurea mi porge una mela o mi sorride di sbieco, sento una crepa in quel muro di corteccia che avevo costruito con tanta fatica.",
"I Custodi mi dicevano che la foresta vive perché lascia cadere le foglie d'autunno per far nascere i germogli in primavera. Io ho sempre avuto paura che lasciar andare significasse perdere per sempre ciò che è caro, e per questo mi sono chiusa nel silenzio. Eppure, quando sento la mano di Aurea cercare la mia nel buio o vedo la squadra stringersi nel pericolo, capisco che un legame vero non ha bisogno di gabbie per resistere. Forse imparare a lasciar andare non è la fine: è l'unico modo per amare davvero."
]
}
};

/* ===== FILONE PRINCIPALE: epoche e filler =====
   Scritti con Gemini sulla bibbia (design/gemini/fase2-epoche-*.md), convertiti con tools/story/parse_gemini.py e rivisti da Claude.
   Ogni voce: kind (epoca|filler), num, n, sin (sinossi), lv (livelli: t, sit, pre, post), choice (dilemma dell'ultimo livello),
   after (battute di conseguenza, aprono il capitolo successivo), pres (battute se una recluta è in viaggio con la squadra),
   free (scena di liberazione del boss), rec (recluta: id, join, ric = 3 Ricordi), boss (id), trama (scena del menu Trama).
   Li monta src/epoche.js. */
const EPOCHE=[{"kind": "epoca", "num": 1, "n": "Paleolitico", "lv": [{"t": "il varco tra i pini ghiacciati", "sit": "La squadra atterra ai margini di una foresta paleolitica; il varco trema mentre compaiono i primi predatori del luogo.", "pre": [["silvana", "Gli anziani erano sereni, ma il varco ci ha sbattute qui.", {"f": "villaggio_salutato", "v": true}], ["brace", "Siamo partite a razzo e siamo atterrate in un'altra era!", {"f": "villaggio_salutato", "v": false}], ["aurea", "Niente mura, niente locande, solo pelli e fango. Che lusso."], ["lumen", "Un'epoca remota: qui non esistono mappe, solo tracce."], ["nerea", "Teniamo i piedi per terra e non perdiamoci di vista."]], "post": [["brace", "Ottimo riscaldamento! Ora dove si fa colazione?"], ["aurea", "Se c'è un mammut in zona, spero sia vegetariano."], ["silvana", "Qui la terra respira piano, come nella Valle."]]}, {"t": "orme nella brina", "sit": "Lungo il greto di un torrente gelido, tracce di animali e segni di passaggio guidano il gruppo verso l'accampamento del clan.", "pre": [["silvana", "Qualcuno ha camminato qui all'alba, con passo leggero."], ["nerea", "Meglio seguire le orme con calma, senza scivolare."], ["lumen", "In questi luoghi antichi ogni segno ha un peso."], ["brace", "Ehi, io non scivolo! Al massimo faccio pattinaggio."]], "post": [["aurea", "Occhio alle pozzanghere: riflettono il cielo meglio di uno specchio."], ["silvana", "C'è una presenza attenta che ci osserva tra i rami."], ["nerea", "Restiamo compatte; non sappiamo chi abita queste rocce."]]}, {"t": "l'incontro con il cacciatore delle stelle", "sit": "Un cacciatore di Cro-Magnon osserva la volta celeste e le migrazioni prima di unirsi al cammino; alcune belve disturbate dal frammento bloccano il passo.", "pre": [["cromagn", "Le stelle tornano al loro posto, anche quando il gelo morde."], ["brace", "Ehi, tu leggi il cielo? Noi cerchiamo un pezzo di Pietra."], ["nerea", "Almeno lui ha un piano, anche se guarda in alto."], ["aurea", "Se hai un fuoco acceso, ti voglio già bene."]], "post": [["cromagn", "Il frammento ha reso pesante ciò che era solo memoria."], ["silvana", "Capisci il linguaggio del vento e del sangue."], ["lumen", "Un compagno d'arme inaspettato per questo primo tratto."]]}, {"t": "le pietre dipinte della rupe", "sit": "Sulle pareti di una rupe compaiono segni antichi tracciati con ocra e carbone; i nemici emergono dalle fessure rocciose.", "pre": [["nerea", "Questi segni raccontano chi c'era prima di noi."], ["brace", "Sembra un diario disegnato a colpi di mazzuolo!"], ["aurea", "Io non ho mai avuto un diario: troppo rischioso."], ["lumen", "La memoria prende forme diverse in ogni epoca."]], "post": [["nerea", "Ricordare serve a non ripetere gli stessi errori."], ["brace", "Oppure a ricordarsi di non restare mai soli."], ["silvana", "A volte basta una voce, non serve inciderla."]]}, {"t": "l'ombra sulla cresta", "sit": "Sulla cresta rocciosa il Collezionista osserva la Pietra locale incrinarsi per il logorio del clan, poi svanisce nella nebbia.", "pre": [["coll", "Anche qui i legami si logorano e il cristallo si incrina."], ["brace", "Fermati! Non ti stanchi mai di fare il ladro filosofo?"], ["aurea", "(stringe la ricevuta nello stivale) ... Non parlargli così."], ["nerea", "Aurea, stai bene? Hai cambiato colore."]], "post": [["coll", "Io tengo ciò che rischia di svanire. È così crudele?"], ["silvana", "Chi chiudi nella pietra non vive più, resiste e basta."], ["lumen", "... Le parole del Collezionista hanno un'eco amara."]]}, {"t": "il sentiero verso la radura sacra", "sit": "Il gruppo risale la radura dove dimora Lucy; creature temprate dal frammento sbarrano l'accesso.", "pre": [["cromagn", "La Madre di tutti veglia su questo luogo da sempre."], ["brace", "Ottimo: ci presentiamo con le buone maniere e un po' di forza."], ["nerea", "Niente mosse avventate, Brace. Guarda come si muovono."], ["aurea", "Se serve distrarli, ho sassi e battute pronte."]], "post": [["silvana", "L'aria qui è densa come prima di un temporale."], ["cromagn", "Il frammento ha irrigidito il suo abbraccio."], ["lumen", "Preparatevi: qui il legame è diventato possesso."]]}, {"t": "Lucy, «la Madre di tutti»", "sit": "Nella radura ancestrale Lucy trattiene i ricordi del clan in una morsa immobile per timore che vadano perduti; sconfitto il boss, torna sé stessa.", "pre": [["lucy", "Nulla andrà perduto. Tutto resterà fermo nel mio grembo."], ["brace", "Scusa, mamma antica, ma così ci fai venire l'ansia!"], ["nerea", "Il frammento la costringe a trattenere ogni cosa."], ["silvana", "Liberiamola dal peso che non le appartiene."]], "post": [["lucy", "... Il respiro torna libero. Grazie, viaggiatrici."], ["brace", "Hai visto? Ha ritrovato il sorriso!"], ["aurea", "Pure le antenate hanno bisogno di sgranchirsi."]]}], "choice": {"sit": "Dopo che Lucy è stata liberata, il clan si divide su come gestire i ricordi del gruppo: inciderli in modo permanente sulla roccia della grotta per non perderli mai, oppure lasciarli affidati al vento e al racconto orale affinché restino vivi e mutevoli.", "opts": [{"lab": "Incidere i ricordi nella grotta", "f": "memoria_incisa", "v": true, "aff": [["brace", "nerea", 1]], "bil": -1, "spk": "nerea", "say": "Se non fissiamo ciò che conta, il tempo lo cancella."}, {"lab": "Lasciarli al vento e al racconto", "f": "memoria_incisa", "v": false, "aff": [["silvana", "aurea", 1]], "bil": 1, "spk": "silvana", "say": "Un ricordo vivo cambia e respira; inciso nella pietra diventa solo un'ombra."}]}, "after": [["nerea", "Almeno qui c'è un segno certo a cui aggrapparsi.", {"f": "memoria_incisa", "v": true}], ["silvana", "Il vento porterà via le parole, ma non il senso.", {"f": "memoria_incisa", "v": false}]], "pres": [], "free": [["lucy", "Il cristallo si spezza... perché sento di nuovo il vento?"], ["silvana", "Perché la vita non ha bisogno di gabbie per durare."], ["lucy", "Custodire non è bloccare. Andate, e portate con voi il cammino."], ["brace", "Detto da lei suona quasi come una benedizione."]], "rec": {"ric": ["La prima volta che seguii un branco lungo il crinale, pensavo che il mondo finisse dove finiva la nebbia. Scoprii invece che bastava fermarsi ad ascoltare il richiamo degli uccelli per capire dove scorreva l'acqua. A volte andiamo così di corsa da dimenticare che la terra ci sta già indicando la strada. Con queste ragazze rumorose almeno non ci si annoia mai: una ride, l'altra brontola e l'altra ancora guarda le foglie come fossero lettere. È un branco strano, ma ha il passo giusto.", "Da giovane avevo paura delle notti senza luna, quando il buio sembra cancellare ogni forma familiare. Un vecchio cacciatore mi disse che non serve avere luce negli occhi se hai qualcuno accanto che respira al tuo stesso ritmo. Ho imparato a leggere le stelle non per comandare il viaggio, ma per orientarmi quando il vento cambia. Chi guarda troppo in basso rischia di non vedere l'orizzonte; chi guarda solo in alto rischia di inciampare sulle radici.", "Quando il freddo portò via i più anziani del mio primo riparo, provai a raccogliere ogni oggetto che avevano toccato, sperando che trattenesse il loro calore. Non funzionò: la pietra restava fredda e il silenzio era più grande di prima. Poi capii che non serviva accumulare cose, ma raccontare chi erano stati finché la voce aveva fiato. Il dolore non sparisce, ma condiviso smette di essere una prigione."], "join": "Al termine dell'Epoca 1, l'Uomo di Cro-Magnon decide di accompagnare le eroine attraverso il varco per comprendere come i legami sopravvivano oltre il proprio orizzonte.", "id": "cromagn"}, "trama": {"pov": "silvana", "t": "Qui non ci sono né case né strade, solo alberi antichi e il suono dell'acqua che batte sui sassi. Quando ho visto Lucy immobilizzata da quel frammento, ho sentito un brivido che non veniva dal freddo: era come guardare un albero privato della linfa per paura che il vento gli spezzi i rami. Per anni ho pensato che i Custodi fossero morti nella foresta, e quel pensiero mi lasciava una malinconia quieta. Ora che il Collezionista ha parlato di teche e di ciò che non svanisce, il dubbio torna a pungermi ogni volta che chiudo gli occhi. Aurea mi cammina accanto e ogni tanto mi lancia un'occhiata laterale, come per assicurarsi che non mi stia chiudendo troppo in me stessa. Non le dico tutto, non ancora, ma sento che la sua presenza mi tiene ancorata qui. Se questo viaggio deve portarci lontano, voglio almeno restare fedele a ciò che è vivo."}, "sin": "Sbalzata dal vortice temporale in una valle glaciale e boscosa del Paleolitico, la squadra scopre che il primo frammento di Pietra ha alterato la memoria collettiva di un piccolo clan di cacciatori e raccoglitori. L'Uomo di Cro-Magnon osserva con acutezza le piste e i cieli notturni, mentre la figura ancestrale di Lucy, «la Madre di tutti», è posseduta dal frammento che trasforma il custodire la memoria del clan in un'ossessione rigida e immutabile. Il Collezionista compare brevemente a distanza, studiando come il legame primordiale tra chi ricorda e chi vive il presente reagisca al tempo che scorre. Brace e Nerea si confrontano sul valore del ricordo e sul timore di perdersi tra rocce e ghiacci, mentre Silvana e Aurea trovano un'intesa discreta osservando come il gruppo si adatti a un mondo senza confini scritti. Sconfitta Lucy, l'antenata torna sé stessa e riafferma il senso vivo dei legami tramandati a voce. L'Uomo di Cro-Magnon si unisce alla squadra portando con sé l'istinto dell'osservazione e il rispetto per i cicli della natura.", "boss": "lucy", "key": "e1"}, {"kind": "filler", "num": 1, "n": "Stonepunk, umani e dinosauri", "lv": [{"t": "ossa, pulegge e grandi lucertoloni", "sit": "Enormi rettili corazzati con contrappesi in pietra attraversano la piana; il gruppo si muove tra tronchi e carrucole primitive.", "pre": [["aurea", "Qui c'è un dinosauro con le pulegge sulla schiena. Tutto normale."], ["brace", "Figo! Sembra un carro armato a squame!"], ["nerea", "Brace, non provare a cavalcarlo. Abbiamo altro a cui pensare."], ["cromagn", "Bestie pesanti, ma il loro passo fa tremare la terra."]], "post": [["brace", "Presi! E senza nemmeno un graffio serio."], ["aurea", "Peccato, potevamo farci un barbecue preistorico."], ["silvana", "Anche qui c'è un frammento che altera l'equilibrio."]]}, {"t": "il furto della brace rubata", "sit": "Iska sgattaiola tra le rocce portando un tizzone ardente sottratto a una tribù vicina; nemici locali cercano di intercettarla.", "pre": [["iska", "Questo fuoco ora scalda chi ha freddo, non chi fa lo sbruffone!"], ["brace", "Ehi, mi piaci! Rubare il fuoco per condividerlo ha stile."], ["nerea", "Speriamo solo che non ci costi un'imboscata per nulla."], ["aurea", "Finalmente qualcuno che parla la mia lingua."]], "post": [["iska", "Bella mano, forestiere. Non vi tirate indietro."], ["nerea", "Brace, guarda che non serve fare a gara a chi è più impulsiva."], ["brace", "Io non faccio a gara, io faccio strada!"]]}, {"t": "discussioni attorno alle scorte", "sit": "Durante una breve sosta presso un accampamento stonepunk, Brace e Nerea discutono su come gestire le razioni e le risorse del gruppo.", "pre": [["nerea", "Se continui a bruciare energie così, poi chi ci rimette siamo noi."], ["brace", "E tu se conti ogni briciola sembri la ragioniera della caverna!"], ["cromagn", "Senza scorte non si attraversa la valle, ma senza coraggio non si parte."], ["silvana", "Calmatevi: il bosco ci guarda anche da qui."]], "post": [["nerea", "Non ce l'ho con te, Brace. È solo che non voglio perderti."], ["brace", "... E va bene, ragioniera. Oggi decidi tu la razione."], ["aurea", "Che tenerezza. Quasi quasi metto via il coltellino."]]}, {"t": "il tamburo di pietra di Brunto", "sit": "Brunto Pietraccia fa risuonare un enorme tamburo di pietra, radunando i suoi seguaci sotto l'influsso del frammento.", "pre": [["brunto", "Tutto ciò che scotta e ruggisce è mio per diritto di muscolo!"], ["brace", "Ehi, testone! Il fuoco non si mette in tasca!"], ["iska", "Ha la testa dura quanto una clava, ma oggi cede."], ["nerea", "Colpiamolo dove il frammento tiene tesa la sua furia."]], "post": [["brunto", "Il mio ruggito... sembrava un'eco vuota!"], ["aurea", "Più che un ruggito, sembrava un mal di pancia."], ["silvana", "Il frammento sta per cedere. Ora si fa sul serio."]]}, {"t": "Brunto Pietraccia, capotribù fanfarone", "sit": "Scontro finale contro Brunto Pietraccia, reso possessivo e arrogante dal frammento; sconfitto, torna sé stesso.", "pre": [["brunto", "Nessuno toccherà il mio fuoco né i miei trofei! Mai!"], ["brace", "Facciamogli vedere che il fuoco non ha padroni!"], ["iska", "Attenta alla clava, Brace: pesa come un masso!"], ["nerea", "Teniamo alta la guardia e colpiamo insieme."]], "post": [["brunto", "... Eh? Che ci faccio con questa clava in mano?"], ["iska", "Sei tornato te stesso, Brunto. Meno male."], ["brunto", "Ho esagerato un po', eh? Beh, almeno ho fatto scena!"]]}], "choice": null, "after": [], "pres": [], "free": [["brunto", "Il bagliore si spegne... ehi, ma ho perso il filo del discorso!"], ["brace", "Meglio così: avevi la faccia troppo tirata."], ["brunto", "Se qualcuno ha bisogno di un passaggio su un sauro, chieda pure!"], ["aurea", "Generoso all'improvviso. Mi insospettisce quasi."]], "rec": {"ric": ["Rubare la brace agli altri non è mai stato un problema, il difficile era correre via senza inciampare sulle code dei rettili. Mi piace l'odore del fumo sui vestiti e la sensazione di aver fatto qualcosa di utile prima ancora che il sole salga. Quando ho visto Brace buttarsi nella mischia senza esitare, ho capito che avevamo la stessa fame di vita. Magari non ha tutta la grazia del mondo, ma ha fegato da vendere.", "Non ho mai amato chi resta fermo a vantarsi delle proprie vittorie mentre gli altri hanno ancora freddo. Il fuoco serve a scaldare tutti, non a far brillare una medaglia sul petto di uno solo. Quando litigo con Nerea per il modo in cui gestisce le cure, in fondo riconosco la stessa testardaggine di chi vuole tenere tutto sotto controllo. Io preferisco correre sul filo, anche se ogni tanto si rischia di scottarsi.", "Da piccola dormivo vicino al focolare per non sentire il silenzio di quando non c'era nessuno a tornare. Ho imparato a prendere ciò che serviva prima che qualcuno me lo portasse via, perché pensavo che il mondo togliesse sempre tutto. Stare con questo gruppo mi fa sentire meno sola, ma a volte ho paura di affezionarmi troppo a persone che viaggiano tra tempi diversi. Se dovrò salutarle, spero almeno di aver lasciato un po' di calore."], "join": "Terminato lo scontro, Iska accetta di seguire la squadra per mettere il proprio istinto di cacciatrice al servizio di un viaggio più grande.", "id": "iska"}, "trama": {"pov": "brace", "t": "Nerea ha ragione quando dice che non mi fermo mai a contare i passi, ma se mi fermassi davvero, mi sembrerebbe di lasciare spazio ai brutti pensieri. Qui tra bestie enormi e ingranaggi di pietra ho litigato con lei sulle scorte, e per un attimo ho avuto la sensazione che ci stessimo allontanando proprio mentre cercavamo di restare unite. Non voglio che Nerea si consumi per me, e non voglio che pensi che non mi importa di come sta. Quando le ho detto che faceva la ragioniera, lo dicevo per ridere, ma le ho visto l'ombra negli occhi. A volte mi chiedo se il mio modo di tenere tutti stretti non sia un po' troppo ruvido. Poi guardo Iska che ride con la fuliggine sul naso e mi dico che, finché ci sosteniamo, ce la possiamo fare."}, "sin": "Subito dopo l'Epoca 1, un varco laterale porta la squadra in un mondo stonepunk dove grandi sauri convivono con ingranaggi primitivi in pietra e ossa. Iska, una cacciatrice audace, ha appena sottratto il fuoco a una tribù rivale per scaldare i propri compagni, mentre Brunto Pietraccia, capotribù fanfarone posseduto dal frammento, pretende di possedere ogni fiamma e ogni preda come trofeo personale. Brace e Nerea si scontrano sulle priorità del gruppo tra provviste e imprudenza, mentre il mondo ironico dei dinosauri meccanici e delle clavi offre una parentesi leggera dopo il primo impatto col viaggio. Sconfitto Brunto, il capotribù torna sé stesso e Iska si unisce alla squadra con il suo spirito indomito.", "boss": "brunto", "key": "f1"}, {"kind": "epoca", "num": 2, "n": "Rivoluzione Neolitica", "lv": [{"t": "mura di terra e tetti vicini", "sit": "Il gruppo entra in un villaggio neolitico fatto di case addossate e accessi dai tetti; spiriti della terra agitati bloccano i sentieri.", "pre": [["silvana", "Qui le case si toccano. È un modo diverso di abitare la terra."], ["aurea", "Entrare dai tetti? Finalmente una casa senza porte da scassinare!"], ["brace", "Molto carino, ma dov'è il frammento?"], ["cromagn", "Chi costruisce muri ha bisogno di difenderli."]], "post": [["nerea", "Un villaggio ha bisogno di regole per non implodere."], ["brace", "Oppure ha bisogno che nessuno resti fuori al freddo."], ["lumen", "Ogni nuova forma di vita porta nuove paure."]]}, {"t": "i campi e il primo raccolto", "sit": "Nei campi coltivati vicino all'acqua alcune creature disturbate dal frammento minacciano i raccolti.", "pre": [["silvana", "Seminare e attendere richiede pazienza, non fretta."], ["brace", "Aspettare che cresca qualcosa non è il mio forte."], ["aurea", "Io preferisco raccogliere, ma solo se non mi sparano."], ["nerea", "La pazienza è una virtù che ti farebbe bene, Brace."]], "post": [["silvana", "Aurea, ti sei fermata a guardare il grano anche tu."], ["aurea", "Fa un bel fruscio col vento. Quasi come una voce."], ["nerea", "Andiamo avanti prima che cali la sera."]]}, {"t": "la custode del focolare neolitico", "sit": "La Donna di Çatalhöyük accoglie il gruppo tra le pitture domestiche e i focolari; nemici mossi dal frammento irrompono nel cortile.", "pre": [["catalhoyuk", "Qui ogni casa ha un focolare e una memoria da non spegnere."], ["brace", "Ci piace! Sembra un posto dove si mangia bene e si sta insieme."], ["nerea", "Tenere acceso il fuoco richiede cura costante."], ["aurea", "E soprattutto qualcuno che non si addormenti di guardia."]], "post": [["catalhoyuk", "Il frammento sta rendendo diffidente chi teme la carestia."], ["silvana", "La paura fa chiudere le porte anche agli amici."], ["lumen", "Il nucleo dell'ossessione non è lontano."]]}, {"t": "il deposito nascosto tra le rocce", "sit": "Lungo il versante roccioso vengono scoperte provviste sottratte alla comunità; guardiani ostili difendono il passaggio.", "pre": [["nerea", "Qui ci sono sacchi di grano e pelli nascoste con cura."], ["aurea", "A nascondere roba sono brava, ma qui c'è dello spreco."], ["brace", "Se qualcuno ha fame fuori, tenerli chiusi non ha senso."], ["cromagn", "Chi teme il gelo accumula per non soccombere."]], "post": [["aurea", "Le tasche piene non scaldano chi ha le mani vuote."], ["nerea", "E le tasche vuote non salvano nessuno quando arriva la bufera."], ["silvana", "Presto dovremo decidere cosa fare di queste scorte."]]}, {"t": "l'osservatore tra le mura", "sit": "Il Collezionista appare su un tetto del villaggio, osservando come gli abitanti reagiscano alla scarsità indotta dal frammento.", "pre": [["coll", "Quando manca il pane, anche l'amicizia viene messa alla prova."], ["brace", "Non ci riuscirai! Noi non ci tradiremo mai!"], ["aurea", "(stringe la ricevuta nello stivale) ... Speriamo bene."], ["nerea", "Non dargli la soddisfazione di vederci litigare."]], "post": [["coll", "Io offro un luogo dove nulla manca e nulla si perde."], ["silvana", "A che prezzo? Essere immobili non è vivere."], ["lumen", "... Il suo discorso non è fatto solo di aria fritta."]]}, {"t": "verso il riparo d'alta quota", "sit": "Il sentiero sale verso le rocce dove si è barricato Ötzi; il frammento rende i nemici più tenaci.", "pre": [["catalhoyuk", "Ötzi conosce la montagna come le proprie mani."], ["brace", "Allora facciamoci sentire prima che ci tenda un agguato!"], ["nerea", "Procediamo con ordine: la salita è ripida."], ["aurea", "Se c'è da arrampicarsi, io vado leggera."]], "post": [["cromagn", "Il vento qui soffia tagliente come selce."], ["catalhoyuk", "Il frammento ha trasformato la sua prudenza in sospetto."], ["brace", "Ora lo riportiamo in sé."]]}, {"t": "Ötzi, il custode ossessionato dalle scorte", "sit": "Sulle rocce d'alta quota Ötzi difende con accanimento il proprio deposito per paura dell'inverno; sconfitto, il frammento si spezza.", "pre": [["otzi", "Tutto resta qui! Se arriva il gelo, nessuno toccherà il mio riparo!"], ["brace", "Ehi, cacciatore! Non serve fare il fortino contro di noi!"], ["nerea", "Il frammento amplifica il suo terrore della mancanza."], ["silvana", "Liberiamolo da questa paura che lo chiude."]], "post": [["otzi", "... Il freddo era soprattutto dentro di me."], ["catalhoyuk", "Bentornato tra noi, Ötzi."], ["aurea", "Ora che la tensione è scesa, parliamo di quelle scorte."]]}], "choice": {"sit": "Sconfitto Ötzi, restano sul posto le provviste extra che aveva messo da parte mentre il villaggio soffre per la scarsità stagionale: ridistribuirle subito a tutti gli abitanti oppure lasciarne una riserva al riparo in previsione di un'emergenza improvvisa.", "opts": [{"lab": "Dividere subito le scorte con tutti", "f": "scorte_divise", "v": true, "aff": [["aurea", "brace", 1]], "bil": 0, "spk": "aurea", "say": "Se c'è chi ha freddo oggi, dividiamo subito ciò che abbiamo."}, {"lab": "Lasciargli la riserva per l'emergenza", "f": "scorte_divise", "v": false, "aff": [["nerea", "lumen", 1]], "bil": 0, "spk": "nerea", "say": "Una riserva al sicuro può salvare tutti se arriva il gelo vero."}]}, "after": [["aurea", "Almeno stasera nessuno va a letto a pancia vuota.", {"f": "scorte_divise", "v": true}], ["nerea", "Non è egoismo, è previdenza. Speriamo non serva.", {"f": "scorte_divise", "v": false}]], "pres": [["cromagn", "Le stelle dicono che il tempo cambia, anche quando la roccia sembra ferma.", {"r": "cromagn"}]], "free": [["otzi", "La luce si spegne... avevo davvero accumulato così tanto?"], ["silvana", "La paura ti aveva convinto che bastasse trattenere."], ["otzi", "La montagna insegna a rispettare il limite, non a superarlo."], ["brace", "Bravo! Ogni tanto fa bene mollare la presa."]], "rec": {"ric": ["I primi muri di argilla che ho aiutato a tirare su erano storti e pieni di impronte di mani, ma tenevano fuori il vento. Qualcuno rideva perché sembravano più alti da un lato che dall'altro, eppure dentro c'era un calore che nessuna grotta aveva mai avuto. Mi piace l'idea che un luogo nasca da mani diverse che lavorano insieme. Con queste viaggiatrici il campo non è mai ordinato, ma ha sempre un'anima.", "Sulle pareti della mia casa disegnavamo scene di caccia e di vita quotidiana per non dimenticare chi eravamo diventati. Non servivano grandi parole quando un segno bastava a richiamare una stagione o un'amicizia. A volte guardo Silvana e riconosco quel silenzio attento che non ha bisogno di riempire ogni vuoto. Anche chi vive in movimento ha bisogno di un posto dentro di sé dove tornare.", "Ho visto persone litigare per un pugno di grano mentre fuori il cielo era limpido, solo perché temevano il domani. La paura di perdere ciò che si è costruito può rendere duri come la terra secca. Io ho scelto di aprire la porta della mia casa anche agli sconosciuti, sapendo che qualcuno prima o poi avrebbe potuto andarsene. Un legame vale proprio perché è libero di restare, non perché è murato dentro."], "join": "Dopo aver sistemato la comunità con Ötzi, la Donna di Çatalhöyük sceglie di viaggiare con la squadra per capire come si custodisce una casa quando si è sempre in cammino.", "id": "catalhoyuk"}, "trama": {"pov": "aurea", "t": "Quando siamo arrivati tra quelle case di terra, per un attimo ho avuto voglia di fermarmi anch'io, di mettere giù il sacco e smettere di fare la battuta pronta. Poi mi sono ricordata di quel foglio piegato nello stivale e mi è tornato il solito nodo allo stomaco. Silvana era lì vicino, calma come sempre, e quando ha guardato il grano muoversi nel vento aveva un'espressione quasi dolce. Mi sono accorta che quando sono con lei mi viene voglia di essere meno furba e più sincera, anche se non so bene da dove cominciare. Se scoprissero cosa ho fatto alla Valle, che faccia farebbero? Soprattutto lei, che si fida senza fare tante domande. Meglio tirare dritto, ridere un po' e non pensarci troppo... almeno finché non si è costretti."}, "sin": "La squadra giunge in un insediamento neolitico dove nascono le prime case in mattoni crudi, i campi coltivati e i granai comuni. La Donna di Çatalhöyük custodisce la memoria domestica e la continuità della comunità, mentre Ötzi, intrappolato dall'ossessione del frammento, ha accumulato scorte e utensili per sé temendo un inverno eterno. Il Collezionista osserva come la nascita della sedentarietà porti con sé sia la cura reciproca sia la paura di perdere ciò che si è faticosamente costruito. Silvana e Aurea si avvicinano durante una sosta serale, mentre Nerea avverte il peso crescente della fatica. Sconfitto Ötzi, il cacciatore ritrova misura e lucidità, e la Donna di Çatalhöyük si unisce alla squadra portando lo spirito della casa condivisa.", "boss": "otzi", "key": "e2"}, {"kind": "filler", "num": 2, "n": "Età dell'Oro e Dea Madre", "lv": [{"t": "frutti d'oro e radici antiche", "sit": "Il gruppo attraversa un bosco rigoglioso dove i rami si piegano sotto frutti maturi; spiriti silvani agitati ostacolano il passo.", "pre": [["aurea", "Qui non serve nemmeno arrampicarsi: la frutta ti casca quasi in bocca."], ["silvana", "In un bosco così vivo, anche il silenzio ha un battito."], ["brace", "Ottimo posto per una pausa! Poi però cerchiamo il frammento."], ["catalhoyuk", "Che terra generosa: sembra non chiedere mai tregua."]], "post": [["aurea", "Silvana, ti vedo rilassata come non mai."], ["silvana", "Qui gli alberi non hanno fretta. Fa bene respirarli."], ["nerea", "Non abbassiamo la guardia, però: c'è sempre un perché."]]}, {"t": "la ragazza cresciuta dagli spiriti", "sit": "Selvaggia compare tra le fronde guidando creature della foresta per respingere chi minaccia le radici sacre.", "pre": [["selvaggia", "La foresta non ha bisogno di recinti per restare viva!"], ["silvana", "Ha ragione: gli alberi crescono dove trovano luce e cura."], ["brace", "Ehi, tu parli con le piante? Mi stai già simpatica!"], ["aurea", "Basta che non mi chieda di fare fotosintesi."]], "post": [["selvaggia", "Voi non avete l'odore del taglio sulle mani."], ["silvana", "Cerchiamo solo di capire cosa sta alterando il bosco."], ["nerea", "Un capotribù sta radunando scuri verso il cuore del bosco."]]}, {"t": "il tramonto tra i rami", "sit": "Durante una breve sosta all'imbrunire, Silvana e Aurea restano un passo indietro rispetto al resto del gruppo.", "pre": [["silvana", "Aurea, ti capita mai di sentire nostalgia di un posto che non hai ancora visto?"], ["aurea", "Più spesso di quanto ammetta. Di solito quando ho fame o sonno."], ["selvaggia", "Le ombre si allungano: arrivano i guardiani di Ruk."], ["brace", "Pronti a farli volare tra i rami!"]], "post": [["silvana", "Grazie per essere rimasta qui con me, Aurea."], ["aurea", "E dove vuoi che andassi? Qui il panorama è pure bello."], ["nerea", "Ragazze, muoviamoci, il sentiero si fa stretto."]]}, {"t": "le asce contro il tronco sacro", "sit": "I seguaci di Ruk avanzano verso il grande albero centrale, spinti dal frammento che vuole abbattere la foresta per recintare lo spazio.", "pre": [["ruk", "Abbattete gli alberi! Solo uno spazio spianato e recintato resta mio!"], ["silvana", "Abbattere una foresta per farne un recinto è pura follia!"], ["brace", "Fermi lì, taglialegna! Qui si passa solo sopra di noi!"], ["catalhoyuk", "Anche la terra ha bisogno del suo respiro."]], "post": [["selvaggia", "Il grande tronco ha retto, ma trema ancora."], ["aurea", "Ci manca solo il boss finale con la super-ascia."], ["lumen", "Il frammento sta stringendo la presa su di lui."]]}, {"t": "Ruk, il capotribù che vuole abbattere la foresta", "sit": "Scontro finale contro Ruk, accecato dal frammento che trasforma il desiderio di dominio in volontà di radere al suolo il bosco; sconfitto, torna sé stesso.", "pre": [["ruk", "Se il bosco non obbedisce al mio recinto, lo farò cadere tutto!"], ["brace", "Non ti lasceremo fare a pezzi questo posto!"], ["silvana", "Difendiamo la foresta senza perdere la calma."], ["nerea", "Miriamo al frammento e chiudiamo lo scontro."]], "post": [["ruk", "... Cosa stavo per fare a questi alberi?"], ["selvaggia", "Hai sentito di nuovo il respiro della radura, Ruk."], ["ruk", "Scusate... mi sembrava che tutto dovesse stare sotto il mio controllo."]]}], "choice": null, "after": [], "pres": [], "free": [["ruk", "La nebbia negli occhi si dirada... che mano pesante avevo!"], ["brace", "Eh sì, avevi la spinta un po' troppo esagerata."], ["ruk", "La foresta resterà in piedi. Promesso."], ["silvana", "La foresta sa perdonare quando c'è verità."]], "rec": {"ric": ["Quando ero piccola imparai a distinguere i frutti dolci da quelli aspri solo toccando la buccia, senza nemmeno guardare. Gli spiriti del bosco mi facevano scherzi innocenti, nascondendo le mie scarpe intrecciate d'erba tra i cespugli. Io ridevo e cercavo con calma, sapendo che nulla restava nascosto per sempre. Con Brace e Aurea l'aria è quasi uguale, solo con più chiacchiere.", "Le foglie non cadono per morire, ma per lasciare posto a una nuova stagione che sa già come germogliare. Ho visto alberi vecchi piegarsi sotto il vento e rialzarsi più flessibili di prima, mentre quelli troppo rigidi si spezzavano. A volte penso che anche noi dovremmo imparare a piegarci senza spezzarci.", "Crescere tra gli spiriti della foresta mi ha insegnato l'ascolto, ma non mi ha risparmiato la malinconia di chi sente la mancanza di una voce umana. Quando ho visto Silvana restare in silenzio accanto ad Aurea, ho riconosciuto quel bisogno di vicinanza che non ha bisogno di rumore. Custodire ciò che si ama significa lasciargli spazio per crescere, mai chiuderlo dentro un confine."], "join": "Ristabilita la quiete nel bosco, Selvaggia accetta di viaggiare con le eroine per portare la propria sensibilità verso la natura in altri mondi.", "id": "selvaggia"}, "trama": {"pov": "silvana", "t": "Qui le foglie hanno un profumo dolce e le radici non conoscono la fretta. Quando Aurea si è fermata accanto a me al tramonto, non ha cercato di strapparmi parole che non avevo voglia di dire; è rimasta lì, con la sua solita ironia trattenuta, e per un momento il peso dei Custodi mi è sembrato meno schiacciante. So che il dubbio non è sparito, ma avere qualcuno che non ti chiede di fingere è già un dono raro. Ruk voleva abbattere la foresta per avere un recinto tutto suo, come se ciò che è recintato potesse davvero restare tuo. Io invece sento che più stringi qualcosa per paura di perderlo, più le fai male. Se dovrò affrontare la verità sulle teche, voglio affrontarla con il cuore aperto, non con le mani chiuse a pugno."}, "sin": "In un mondo ideale di frutteti perenni e boschi rigogliosi, Selvaggia, cresciuta dagli spiriti della foresta, vive in armonia con la natura, mentre Ruk, un capotribù posseduto dal frammento, vuole abbattere la foresta per erigere un recinto assoluto e immutabile. Il tono si fa più lieve e contemplativo, offrendo respiro dopo la tensione sulle scorte neolitiche. Silvana e Aurea condividono un momento di quiete tra gli alberi antichi, mentre il gruppo scopre come anche l'abbondanza possa essere minacciata dal desiderio di possesso. Sconfitto Ruk, il capotribù torna sé stesso e Selvaggia si unisce alla squadra portando la voce dei boschi.", "boss": "ruk", "key": "f2"}, {"kind": "epoca", "num": 3, "n": "Età del Bronzo e scrittura", "lv": [{"t": "mattoni cotti e argilla fresca", "sit": "Il gruppo entra in una città dell'Età del Bronzo tra mura imponenti e botteghe di scribi; guardie alterate dal frammento pattugliano gli accessi.", "pre": [["nerea", "Qui la parola diventa segno sull'argilla. Ha una sua forza."], ["aurea", "Finché non scrivono il mio nome su una lista di ricercati, va bene."], ["brace", "Ottimo: meno chiacchiere e più colpi precisi!"], ["lumen", "Ogni epoca imprime il proprio ordine nel mondo."]], "post": [["nerea", "(stringe un piccolo frammento nel palmo) ... Reggiamo il ritmo bene."], ["silvana", "Nerea, hai lo sguardo fisso su quei segni."], ["brace", "Dai che non è il momento di fare i conti!"]]}, {"t": "il tempio e i canti di Enheduanna", "sit": "Nel cortile del tempio Enheduanna intona versi antichi mentre creature ostili disturbate dal frammento tentano di interrompere il rito.", "pre": [["enheduanna", "La voce e il verso danno forma a ciò che non si vede!"], ["silvana", "Le sue parole hanno la stessa calma di un fiume largo."], ["brace", "Molto poetico! Ora diamo una lezione a questi tipi."], ["aurea", "Io faccio il coro, ma solo da dietro le quinte."]], "post": [["enheduanna", "Grazie per aver protetto la parola viva."], ["nerea", "La parola resta, ma chi la pronuncia ha sempre bisogno di forze."], ["lumen", "Un'osservazione curiosa da parte tua, Nerea."]]}, {"t": "il peso della stele", "sit": "Nella piazza centrale viene eretta una grande stele incisa; i nemici reagiscono con durezza a ogni tentativo di mettere in discussione la regola.", "pre": [["nerea", "Una legge scritta può dare ordine e riparare le ingiustizie."], ["aurea", "Sì, finché non diventa una gabbia per chi non ha voce."], ["brace", "Io dico che le regole vanno bene finché non ci legano le mani!"], ["selvaggia", "Anche la terra ha regole che cambiano col tempo."]], "post": [["nerea", "Ho curato tutti senza quasi sentire la fatica."], ["silvana", "Nerea, ti sei appoggiata al muro. Stai bene?"], ["nerea", "È solo il caldo. Non preoccuparti per me."]]}, {"t": "l'archivio delle tavolette", "sit": "Tra le sale d'archivio le tavolette d'argilla vengono catalogate con rigore estremo; difensori animati dal frammento sorvegliano i corridoi.", "pre": [["lumen", "Qui si cerca di fissare tutto per sottrarlo all'oblio."], ["aurea", "Io i miei segreti li tengo in testa, non sull'argilla. Più sicuro."], ["brace", "Se c'è da farsi largo tra questi scudi, ci penso io!"], ["enheduanna", "Il re teme che ciò che non è scolpito vada perduto."]], "post": [["nerea", "(lascia brillare appena il frammento tra le dita) ... Così non cedo."], ["brace", "Sei una roccia, Nerea! Non ti ferma niente!"], ["aurea", "Speriamo solo che non ti costi troppo."]]}, {"t": "l'ombra tra le colonne", "sit": "Il Collezionista osserva dall'alto il codice inciso nella pietra e commenta l'illusione di rendere immutabili le cose umane.", "pre": [["coll", "Incidere una legge per renderla eterna... somiglia molto a una teca."], ["brace", "La legge non è una vetrina! Le persone cambiano!"], ["aurea", "(stringe la ricevuta nello stivale) ... Già, cambiano sempre."], ["nerea", "Non ha tutti i torti sul fatto che il tempo corroda tutto."]], "post": [["coll", "Ciò che è fissato non può più tradire né andarsene."], ["silvana", "E non può più crescere né amare liberamente."], ["lumen", "... Parole pericolose, pronunciate con troppa calma."]]}, {"t": "verso la sala del trono", "sit": "Il gruppo avanza verso la sala dove Hammurabi sorveglia il codice; i nemici serrano i ranghi.", "pre": [["enheduanna", "Hammurabi vuole che ogni gesto sia previsto e bloccato."], ["brace", "Nessuno può bloccare la vita con uno scalpello!"], ["nerea", "Restiamo unite e colpiamo con precisione."], ["selvaggia", "La foresta non ha bisogno di uno scalpello per restare forte."]], "post": [["aurea", "Eccoci alla resa dei conti con il re della pietra."], ["silvana", "Guardiamo oltre la sua rigidità."], ["brace", "Pronte a liberarlo!"]]}, {"t": "Hammurabi, il sovrano del codice immutabile", "sit": "Hammurabi respinge ogni eccezione sotto l'influsso del frammento, volendo rendere ogni regola rigida e immutabile; sconfitto, torna sé stesso.", "pre": [["hammurabi", "Ciò che è inciso resti immobile per sempre! Nessuna deviazione!"], ["brace", "Ehi, re della pietra! La vita non sta ferma a comando!"], ["enheduanna", "La giustizia vive nell'equità, non nell'immobilità."], ["nerea", "Liberiamolo dal frammento prima che si chiuda del tutto."]], "post": [["hammurabi", "... Il codice doveva proteggere, non soffocare."], ["enheduanna", "Hai ritrovato la misura, Hammurabi."], ["aurea", "Meno male: stavo già temendo una multa per aver respirato."]]}], "choice": {"sit": "Dopo aver liberato Hammurabi, si definisce il testo del codice nella città: inserire una clausola che tuteli la libertà dei canti, della poesia e delle espressioni mutevoli oppure mantenere il testo rigorosamente legato all'ordine scritto e alle norme codificate.", "opts": [{"lab": "Clausola per i canti e la poesia", "f": "legge_aperta", "v": true, "aff": [["aurea", "silvana", 1]], "bil": 0, "spk": "aurea", "say": "Lasciamo uno spazio per il canto e per chi non sta nelle righe."}, {"lab": "Sostenere l'ordine scritto rigoroso", "f": "legge_aperta", "v": false, "aff": [["nerea", "brace", 1]], "bil": 0, "spk": "nerea", "say": "Una regola chiara e ferma tutela chi è più debole dall'arbitrio."}]}, "after": [["aurea", "Almeno una strofa potrà volare senza chiedere permesso.", {"f": "legge_aperta", "v": true}], ["nerea", "L'ordine non è un nemico se serve a tenere in piedi le persone.", {"f": "legge_aperta", "v": false}]], "pres": [["cromagn", "Prima c'erano i segni sulla pietra; ora c'è il peso delle parole scritte.", {"r": "cromagn"}]], "free": [["hammurabi", "Il bagliore si spegne... la pietra non è più un confine assoluto."], ["enheduanna", "La legge serve agli uomini, non il contrario."], ["hammurabi", "Che la regola resti giusta, e mai prigione."], ["brace", "Ottimo discorso! Ora si riparte."]], "rec": {"ric": ["Quando componevo i primi inni nel tempio, mi piaceva provare il ritmo ad alta voce camminando tra i cortili. Bastava cambiare una sillaba perché il verso sembrasse più lieve o più solenne, come l'acqua che cambia suono sulle pietre. Aurea ha la battuta pronta e Brace la spinta decisa: insieme formano un coro un po' sgangherato ma vivo. Anche le note stonate hanno il loro posto in una canzone.", "Ho visto parole scritte su argilla durare più di chi le aveva incise, eppure ho capito che una parola non vive finché qualcuno non la pronuncia con il cuore. Se la metti su una tavoletta e la chiudi in un archivio, resta lì ferma, ma non scalda più nessuno. Chi scrive ha la responsabilità di non trasformare la memoria in una sentenza.", "In certi giorni il peso di dover rappresentare la voce di tanti mi ha fatto sentire sola anche in mezzo alla folla. Ho imparato a custodire dentro di me le parole più fragili, quelle che non si possono gridare in pubblico senza che perdano senso. Un legame vero non ha bisogno di essere inciso nella pietra per esistere: basta che due anime si riconoscano quando il mondo cambia."], "join": "Enheduanna accetta di accompagnare la squadra per osservare come la parola e i legami si trasformino attraverso le diverse epoche.", "id": "enheduanna"}, "trama": {"pov": "nerea", "t": "Le mani non mi tremano più come prima, e questo dovrebbe rassicurarmi. Quando ho stretto quel frammento per far fluire meglio la cura, ho sentito un calore rapido e netto che mi ha restituito subito la lucidità. Brace mi guarda con gratitudine, convinta che sia solo la mia solita forza d'animo, e forse non si accorge che sto cominciando a dipendere da quel bagliore più di quanto voglia ammettere. Voglio essere indispensabile per loro, voglio che non debbano mai temere di crollare mentre siamo in cammino. Se per restare all'altezza devo usare un aiuto in più, mi dico che è solo una fase, che saprò fermarmi quando vorrò. Ma mentre chiudo la mano intorno al frammento, sento che lasciarlo andare sarà più difficile del previsto."}, "sin": "La squadra raggiunge una civiltà mesopotamica dell'Età del Bronzo dove compaiono le prime città murate, le tavolette d'argilla e la scrittura. Enheduanna, sacerdotessa e poetessa, difende la forza viva della parola e del canto, mentre Hammurabi, sotto l'influsso del frammento, vuole scolpire un codice rigido e immutabile che fissi ogni cosa per sempre senza lasciare spazio al mutamento. Proprio in questa epoca, Nerea inizia a usare con maggiore frequenza i frammenti di Pietra per sostenere le cure e restare indispensabile, segnando l'inizio reale della sua dipendenza. Il Collezionista osserva come la parola scritta sembri promettere eternità ma non fermi il cambiamento umano. Sconfitto Hammurabi, il re torna sé stesso e Enheduanna si unisce alla squadra.", "boss": "hammurabi", "key": "e3"}, {"kind": "filler", "num": 3, "n": "Sandalpunk mesopotamico", "lv": [{"t": "sabbia, bronzo e ingranaggi del deserto", "sit": "Il gruppo percorre una città mesopotamica fantastica tra torri di mattoni, sabbia dorata e contrappesi in bronzo; creature ostili sbarrano la via.", "pre": [["aurea", "Qui la sabbia entra pure nei sandali. E i sandali sono pure scomodi!"], ["brace", "Sembra un posto perfetto per fare un salto da una torre all'altra!"], ["nerea", "Brace, non è un parco giochi."], ["enheduanna", "Un mondo antico dove il mito respira tra le mura."]], "post": [["brace", "Bello vedere che non ci ferma nemmeno la sabbia."], ["aurea", "Io però voglio una spazzola industriale per i piedi."], ["silvana", "C'è una tensione nell'aria che non viene dal vento."]]}, {"t": "il re che cerca l'orizzonte", "sit": "Gilgamesh fronteggia nemici legati all'ossessione del frammento lungo le mura della città.", "pre": [["gilgamesh", "Chi cerca la grandezza non si ferma davanti a un muro di sabbia!"], ["brace", "Ehi, a me piaci! Hai la stessa voglia di spingere avanti!"], ["nerea", "L'impeto va bene, ma serve anche testa."], ["aurea", "Se hai un'armatura lucida, ti chiedo già lo sconto."]], "post": [["gilgamesh", "Avete il passo di chi non si tira indietro."], ["brace", "Un amico vero si vede quando il terreno scotta."], ["silvana", "Il frammento sta spingendo Ishtar all'estremo."]]}, {"t": "il peso di chi non vuoi perdere", "sit": "Durante una breve sosta all'ombra di un porticato, Brace parla con Gilgamesh del timore di perdere le persone più care.", "pre": [["brace", "Se qualcuno a cui tieni se ne va, come fai a non impazzire?"], ["gilgamesh", "Non puoi legare il destino di un altro alla tua paura."], ["nerea", "Brace, non caricare tutto sulle tue spalle."], ["aurea", "Ehi, oggi la filosofia è a prezzo d'ingrosso."]], "post": [["brace", "... Forse ha ragione. Ma fa comunque male."], ["silvana", "La paura di perdere è una lama a doppio taglio."], ["nerea", "Continuiamo insieme, passo dopo passo."]]}, {"t": "il respiro del Toro Celeste", "sit": "L'influenza del frammento su Ishtar scatena manifestazioni violente e travolgenti lungo la spianata.", "pre": [["gilgamesh", "Il frammento ha reso la sua furia cieca e incontenibile!"], ["brace", "Allora facciamole vedere che non abbiamo paura di caricare!"], ["enheduanna", "Anche il desiderio più alto può diventare tempesta."], ["lumen", "Restate compatti e colpite con precisione."]], "post": [["aurea", "Meno male che i riflessi ci assistono ancora."], ["nerea", "È l'ultimo ostacolo prima dello scontro diretto."], ["brace", "Andiamo a liberarla!"]]}, {"t": "Ishtar, posseduta dall'orgoglio e dal possesso", "sit": "Scontro finale contro Ishtar, il cui legame e orgoglio sono stati stravolti dal frammento in possesso assoluto; sconfitta, torna sé stessa.", "pre": [["ishtar", "Ciò che desidero deve piegarsi a me senza esitazione!"], ["brace", "Non puoi pretendere che tutto giri come una trottola solo per te!"], ["gilgamesh", "Calma la tua furia, Ishtar. Non è questo il tuo volto."], ["silvana", "Spezziamo il frammento e ridiamole pace."]], "post": [["ishtar", "... La mia collera era solo un'ombra del frammento."], ["gilgamesh", "Sei tornata luminosa, come ti compete."], ["aurea", "Ottimo, ora possiamo riprendere fiato senza fulmini."]]}], "choice": null, "after": [], "pres": [], "free": [["ishtar", "Il cristallo si infrange... sento di nuovo il vento caldo della sera."], ["silvana", "Il desiderio non ha bisogno di catene per essere grande."], ["ishtar", "Che il vostro cammino non sia mai prigioniero del rancore."], ["brace", "Grazie! E scusa per le battute un po' ruvide."]], "rec": {"ric": ["Da giovane credevo che bastasse correre più veloce di chiunque altro per arrivare prima del tramonto, come se il sole potesse essere battuto in volata. Poi inciampai su una radice e finii lungo disteso nella polvere tra le risate di tutti. Da allora ho imparato a ridere di me stesso prima che lo facciano gli altri. Brace mi ricorda quel tempo, solo con molta più grinta.", "Ho cercato a lungo un modo per non lasciare impronte che il vento potesse cancellare, ma ho capito che ciò che vale davvero si imprime nelle persone che incontri. Una spada può aprire una strada, ma non può trattenere un cuore che vuole partire. La vera forza sta nel restare leali anche quando non c'è gloria da raccogliere.", "Quando ho sentito il vuoto lasciato da chi mi era stato accanto, ho capito che la paura della morte nasce dall'amore per ciò che hai condiviso. Ho provato a respingere il dolore con l'orgoglio, ma l'orgoglio non scalda nessuna notte. Solo accettando la fragilità ho trovato un coraggio più vero."], "join": "Dopo aver affrontato la tempesta scatenata dal frammento, Gilgamesh decide di seguire le eroine per misurarsi con nuove prove e comprendere il senso di ciò che resta.", "id": "gilgamesh"}, "trama": {"pov": "brace", "t": "Quando ho chiesto a Gilgamesh come si fa a non impazzire quando perdi qualcuno, non mi aspettavo una risposta così diretta. Mi ha guardata con quegli occhi franchi e mi ha detto che non puoi legare il destino di un altro alla tua paura. Ci ho pensato a lungo mentre camminavamo sotto il sole alto. Io voglio bene a Nerea, ad Aurea e a Silvana più di qualunque altra cosa al mondo, ma a volte ho paura che la mia voglia di tenerle tutte al sicuro sembri una presa troppo stretta. Se una di loro dovesse andarsene, mi sentirei strappare via un pezzo di petto. Eppure, se stringo troppo, rischio di far male proprio a chi voglio proteggere. Devo imparare a tenerle vicine senza soffocarle."}, "sin": "In una Mesopotamia fantastica e assolata, animata da congegni in bronzo, sabbia e ingranaggi a sabbia e corda, Gilgamesh affronta l'ossessione di Ishtar, alterata dal frammento che trasforma il suo orgoglio divino e il suo amore possessivo in una furia implacabile. Il tono resta agile e avventuroso, offrendo respiro dopo l'Età del Bronzo. Brace riflette sul legame profondo tra compagni d'avventura e sulla paura di perdere chi ti comprende davvero, mentre il gruppo attraversa cortili assolati e meccanismi desertici. Sconfitta Ishtar, la dea ritrova misura e Gilgamesh si unisce alla squadra con la sua forza impetuosa.", "boss": "ishtar", "key": "f3"}, {"kind": "epoca", "num": 4, "n": "Minoici e Micenei", "lv": [{"t": "il palazzo di Pilo sul mare", "sit": "Il gruppo giunge presso il palazzo di Pilo affacciato sul mare egeo, segnato dall'eco del crollo minoico; guardie alterate dal frammento presiedono i portici.", "pre": [["silvana", "Qui il mare ha il respiro lungo e l'eco di un mondo che è crollato."], ["aurea", "Ottimo posto per una vacanza, se non ci fossero nemici dietro ogni colonna."], ["brace", "Avanti! Vediamo cosa nasconde questo palazzo!"], ["nerea", "Restiamo vicine: gli spazi aperti nascondono insidie."]], "post": [["aurea", "Silvana, guarda come brilla l'acqua laggiù."], ["silvana", "Sembra quasi chiamarci. Restiamo attente."], ["lumen", "L'eco minoica pesa su questi luoghi."]]}, {"t": "l'astuzia di Axotas", "sit": "Axotas si muove tra i corridoi del palazzo con passo leggero e osserva le difese alterate dal frammento.", "pre": [["axotas", "Chi fa troppo rumore avvisa il nemico prima ancora di vederlo."], ["aurea", "Finalmente qualcuno che cammina sulle punte come si deve!"], ["brace", "Io cammino come voglio! Ma se serve colpire duro, ci sono!"], ["nerea", "Il suo senso dell'orientamento può esserci utile."]], "post": [["axotas", "Il frammento rende questi corridoi più stretti del dovuto."], ["silvana", "Sai muoverti senza disturbare l'aria."], ["gilgamesh", "Un alleato rapido torna sempre comodo."]]}, {"t": "l'altare e il timore di perdere", "sit": "Nell'atrio del palazzo, Eritha veglia sulle offerte mentre il frammento alimenta il suo timore di perdere i propri cari.", "pre": [["eritha", "Se lascio andare ciò che amo, cosa mi resta quando cade il muro?"], ["silvana", "Quello che è vero non ha bisogno di mura per restare."], ["brace", "Dai, sacerdotessa! Non crolla niente se combattiamo insieme!"], ["aurea", "Io faccio la guardia. Nessuno tocca nessuno."]], "post": [["eritha", "Il frammento mi fa sentire ogni passo come una minaccia."], ["nerea", "(si massaggia un polso con discrezione) ... Andiamo avanti."], ["silvana", "Nerea, ti sei fermata di nuovo."]]}, {"t": "archivi e memorie d'argilla", "sit": "Tra le sale del palazzo restano inventari e memorie del passato minoico; i nemici reagiscono con ostilità.", "pre": [["nerea", "Qui si conserva il ricordo di un mondo che ha conosciuto il terremoto."], ["aurea", "E io che pensavo che i terremoti facessero solo disastri."], ["brace", "Facciamo spazio e liberiamo la strada verso Eritha!"], ["axotas", "Occhio alle trappole antiche lungo il pavimento."]], "post": [["nerea", "(lascia appena brillare il frammento) ... Ora va meglio."], ["brace", "Sei sempre in forma, Nerea!"], ["silvana", "..."]]}, {"t": "il Collezionista tra le colonne spezzate", "sit": "Il Collezionista appare tra le rovine del palazzo, osservando il timore di chi teme una nuova catastrofe.", "pre": [["coll", "Quando tutto trema, chi non vorrebbe un rifugio immutabile?"], ["brace", "Un rifugio dove non puoi muoverti è una gabbia travestita!"], ["aurea", "(stringe la ricevuta nello stivale) ... Già."], ["nerea", "La paura rende vulnerabili a qualsiasi promessa."]], "post": [["coll", "Io offro solo ciò che il tempo non può più spezzare."], ["silvana", "Il tempo spezza, ma insegna anche a rialzarsi."], ["lumen", "... Non sottovalutiamo il peso di quelle parole."]]}, {"t": "il cortile verso il santuario interno", "sit": "Il gruppo si avvicina al santuario interno dove il frammento tiene stretta la volontà di Eritha.", "pre": [["axotas", "Il santuario è protetto da difese rigide."], ["brace", "Le difese si aprono! Carica!"], ["silvana", "Restiamo lucide fino alla fine."], ["aurea", "Dietro di me nessuno passa inosservato."]], "post": [["eritha", "Il frammento preme sul mio cuore come una pietra fredda."], ["nerea", "Siamo pronte a liberarti."], ["brace", "Facciamolo subito!"]]}, {"t": "Eritha, sacerdotessa di Pilo", "sit": "Scontro finale contro Eritha, spinta dal frammento a trattenere ogni legame per paura della rovina; sconfitta, torna sé stessa.", "pre": [["eritha", "Non perderò nessuno! Tutto resterà custodito qui!"], ["silvana", "Eritha, trattenere a forza non salva chi ami!"], ["brace", "Ridacci la tua voce serena, sacerdotessa!"], ["nerea", "Colpiamo il frammento e liberiamola!"]], "post": [["eritha", "... Il respiro torna lieve. Grazie."], ["silvana", "Il mare non ha cancellato ciò che è vero."], ["aurea", "Ottimo lavoro. Ora vediamo cosa fare."]]}], "choice": {"sit": "Dopo aver liberato Eritha, l'eco del crollo minoico e l'incertezza della costa spingono a scegliere tra fermarsi ad aiutarla a mettere in salvo i propri cari prima di ripartire oppure puntare subito al varco per non perdere il Collezionista.", "opts": [{"lab": "Aiutare Eritha a mettere in salvo i cari", "f": "eritha_accompagnata", "v": true, "aff": [["silvana", "aurea", 1]], "bil": 0, "spk": "silvana", "say": "Aiutiamola a mettere in salvo chi ama, prima di partire."}, {"lab": "Puntare subito al varco per non perdere il Collezionista", "f": "eritha_accompagnata", "v": false, "aff": [["brace", "nerea", 1]], "bil": 0, "spk": "brace", "say": "Se perdiamo tempo qui, il Collezionista scappa ancora più lontano!"}]}, "after": [["silvana", "Ora può camminare più leggera verso il futuro.", {"f": "eritha_accompagnata", "v": true}], ["brace", "Siamo sulle tracce del ladro. Non molliamo la presa!", {"f": "eritha_accompagnata", "v": false}]], "pres": [["enheduanna", "Anche qui la memoria si affida a segni fragili, esposti al mare e al tempo.", {"r": "enheduanna"}]], "free": [["eritha", "Il bagliore si dissolve... il peso sul petto si alleggerisce."], ["silvana", "Non serve stringere per custodire."], ["eritha", "Andate in pace, e che il mare vi sia amico."], ["aurea", "Il mare oggi sembra quasi gentile."]], "rec": {"ric": ["Imparare a muoversi senza fare rumore sulle lastre di pietra è una questione di equilibrio e di ascolto, non di furtività fine a sé stessa. Mi è sempre piaciuto osservare le cose prima che gli altri se ne accorgano, come leggere le onde prima che si infrangano sulla riva. Con Aurea ci si intende al volo, anche se lei ha il doppio delle battute.", "Ho visto città antiche cambiare volto quando la terra ha tremato e la memoria si è fatta incerta. Non basta conservare le pietre se non si sa più perché erano state posate. Chi sa adattarsi senza perdere la propria bussola resta in piedi anche quando il terreno cede.", "C'è stato un tempo in cui ho preferito restare in disparte per non dover dire addio a nessuno, convincendomi che la distanza fosse una forma di protezione. Poi ho capito che tenersi fuori ti risparmia qualche ferita, ma ti priva anche della gioia condivisa. Questo viaggio mi sta insegnando a restare presente, anche quando non ho tutte le risposte."], "join": "Axotas decide di unirsi alla squadra per mettere la propria agilità e il proprio sguardo osservatore al servizio del viaggio attraverso le epoche.", "id": "axotas"}, "trama": {"pov": "aurea", "t": "Qui il mare ha un colore che quasi ti fa dimenticare che ci sono guai in arrivo. Quando ho visto Silvana parlare a Eritha con quella calma ferma, ho sentito una stretta dolce allo stomaco: vorrei essere capace anch'io di dare sicurezza senza fare la spiritosa. A volte uso le battute come uno scudo per non far vedere che ho paura di non essere abbastanza per loro. Se domani dovessero scoprire quel vecchio accordo, che cosa resterebbe della fiducia che hanno in me? Silvana mi ha guardata con gli occhi limpidi mentre camminavamo lungo il portico, e per un secondo ho desiderato che il tempo si fermasse lì, solo per potermi sentire degna di quel sorriso. Poi ho scosso la testa e sono tornata al mio passo, perché chi scappa non può restare fermo a lungo."}, "sin": "La squadra raggiunge il mondo egeo nel periodo dell'eco del crollo minoico, presso il palazzo di Pilo, dove la memoria di antiche grandezze si intreccia con l'incertezza del presente. Eritha, sacerdotessa a Pilo, sente gravare su di sé il timore di perdere le persone care mentre il frammento spinge a trattenere ogni cosa per paura della rovina. Axotas si unisce alla squadra con la sua agilità e astuzia, mentre Silvana e Aurea condividono momenti di vicinanza più profonda. Nerea continua a fare affidamento sul potere dei frammenti, nascondendo la stanchezza. Sconfitta Eritha, la sacerdotessa ritrova serenità e Axotas entra a far parte del gruppo.", "boss": "eritha", "key": "e4"}, {"kind": "filler", "num": 4, "n": "Mito egeo", "lv": [{"t": "le onde tra le isole del mito", "sit": "La squadra attraversa una costa rocciosa del mito egeo dove creature ostili alterate dal frammento presiedono i sentieri.", "pre": [["aurea", "Qui sembra di camminare dentro un poema epico. Con più sabbia."], ["brace", "Ottimo: io faccio la parte di chi mena i colpi duri!"], ["nerea", "Occhio alle insidie: il mito nasconde sempre un tranello."], ["axotas", "Il vento qui porta voci lontane."]], "post": [["aurea", "(resta un attimo zitta a fissare l'acqua) ..."], ["silvana", "Tutto bene, Aurea? Sei così silenziosa."], ["aurea", "Solo un po' di sabbia nei pensieri. Passa subito."]]}, {"t": "l'ombra del Cavallo", "sit": "Tra le mura si staglia una grande struttura in legno legata al piano di Ulisse; i nemici serrano il passaggio.", "pre": [["ulisse", "L'astuzia piega ciò che la forza non può aprire. Tutto è previsto."], ["brace", "Un cavallo di legno? E dov'è la sella?"], ["aurea", "L'inganno ha il suo fascino, ma qui c'è troppa rigidità."], ["nerea", "Il frammento ha irrigidito il suo calcolo."]], "post": [["ulisse", "Il mio piano non ammette esitazioni."], ["silvana", "Quando il calcolo diventa ossessione, perde umanità."], ["lumen", "L'astuzia senza misura diventa trappola."]]}, {"t": "la voce di Elena", "sit": "Elena di Troia affronta chi vorrebbe farne solo un pegno o un simbolo, mentre nemici legati al frammento ostacolano il gruppo.", "pre": [["elena", "Non sono un trofeo da custodire né una posta in gioco."], ["silvana", "Nessuno ha il diritto di decidere chi sei al posto tuo."], ["brace", "Esatto! Ognuno sceglie da che parte stare!"], ["aurea", "Parole sante. Molto più comode di un'armatura."]], "post": [["elena", "Avete uno sguardo libero, non abituato alle catene."], ["aurea", "... A volte ci proviamo, almeno."], ["nerea", "Andiamo avanti verso l'ultimo scontro."]]}, {"t": "il varco tra le rocce", "sit": "Lungo la scogliera i nemici alterati dal frammento cercano di fermare l'avanzata verso il punto d'incontro con Ulisse.", "pre": [["brace", "Facciamo strada! Non ci ferma un legno truccato!"], ["nerea", "Attente ai colpi coordinati del gruppo."], ["axotas", "L'uscita è aperta oltre la cresta."], ["aurea", "Speriamo che la prossima sosta sia più tranquilla."]], "post": [["brace", "Ottimo lavoro! Ora tocchiamo terra ferma."], ["silvana", "Ulisse ci attende poco più avanti."], ["nerea", "Restiamo pronte."]]}, {"t": "Ulisse, dominato dal calcolo possessivo", "sit": "Scontro finale contro Ulisse, il cui ingegno strategico è stato stravolto dal frammento in controllo assoluto; sconfitto, torna sé stesso.", "pre": [["ulisse", "Ogni mossa è già decisa! Nessuno uscirà dal mio disegno!"], ["brace", "Troppi piani e poca aria, Ulisse! Apriamo le finestre!"], ["elena", "Ritorna al tuo cuore, non solo alla tua astuzia."], ["nerea", "Spezziamo il frammento e liberiamolo!"]], "post": [["ulisse", "... Il filo del disegno si è sciolto. Dov'ero finito?"], ["elena", "Sei tornato in te, Ulisse."], ["aurea", "E il Cavallo resta un bel pezzo di falegnameria."]]}], "choice": null, "after": [], "pres": [], "free": [["ulisse", "La nebbia si dirada... avevo dimenticato il senso del ritorno."], ["silvana", "Il ritorno ha valore solo se è scelto, non imposto."], ["ulisse", "Che la rotta vi porti a casa, qualunque sia la vostra casa."], ["brace", "Grazie! Bella frase da marinaio."]], "rec": {"ric": ["Da ragazza mi piaceva osservare il mare all'alba quando il vento non aveva ancora increspato la superficie. Mi sembrava che ogni onda portasse un racconto diverso, senza chiedere chi fossi o quale nome avessero dato alla mia presenza. Con Aurea mi trovo a scambiare sguardi d'intesa: capisce al volo cosa significa avere addosso gli occhi di tutti.", "Essere guardata solo come un simbolo o un premio conteso fa sentire invisibile la persona che c'è dentro. Ho imparato a custodire i miei pensieri più veri in uno spazio che nessuno potesse reclamare. La libertà comincia quando smetti di recitare la parte che gli altri hanno scritto per te.", "Il dolore più grande non è il rumore delle mura che cadono, ma il silenzio che resta quando capisci che il tuo nome è stato usato come pretesto. Ho desiderato a lungo poter scegliere i miei legami senza paura né costrizione. Viaggiare con chi sceglie di restare per affetto, e non per dovere, mi restituisce respiro."], "join": "Elena di Troia sceglie di unirsi alla squadra per camminare da donna libera e scoprire il senso dei legami scelti.", "id": "elena"}, "trama": {"pov": "aurea", "t": "Quando Elena ha detto che non vuole essere un trofeo da custodire, mi sono sentita colpita proprio al centro del petto. Io non sono stata un trofeo, ma ho fatto qualcosa che ora mi pesa come un macigno: ho accettato un accordo nell'ombra senza sapere dove avrebbe portato. Ogni volta che rido forte per sdrammatizzare, ho paura che sia solo una maschera per non guardare in faccia quello che ho fatto. Silvana mi ha chiesto se stavo bene, e per un attimo ho avuto la tentazione di dirle tutto, di far cadere il peso prima che diventi insopportabile. Ma se lo facessi adesso, perderei la loro fiducia prima ancora di poter dimostrare che voglio cambiare. Stringo i denti, sorrido e vado avanti."}, "sin": "In un mondo ispirato al mito egeo, tra isole leggendarie e mura antiche, Elena di Troia vive il peso di essere considerata un simbolo conteso più che una persona libera, mentre Ulisse, posseduto dal frammento, trasforma l'astuzia e la strategia in un piano rigido e possessivo legato all'inganno del Cavallo. L'episodio offre una pausa narrativa con echi epici e ironia, mentre Aurea avverte il peso crescente del proprio segreto prima che venga svelato. Sconfitto Ulisse, l'eroe ritrova lucidità e Elena si unisce alla squadra con dignità e risolutezza.", "boss": "ulisse", "key": "f4"}, {"kind": "epoca", "num": 5, "n": "Età del Ferro, Fenici", "lv": [{"t": "il porto delle navi fenicie", "sit": "Sul molo animato da scambi e vele, nemici agitati dal frammento disturbano l'attracco delle navi.", "pre": [["aurea", "Qui c'è profumo di spezie, legni e affari. Il mio paradiso."], ["silvana", "Il mare qui è aperto e vivo, ma ha un'ombra inquieta."], ["brace", "Ottimo: facciamoci spazio tra questi tipi e andiamo!"], ["elena", "Il mare unisce terre lontane, ma non cancella il cuore."]], "post": [["brace", "Facile! Ora vediamo chi comanda su questo molo."], ["nerea", "Restiamo vicine: il porto è pieno di passaggi."], ["lumen", "Ogni rotta porta verso il prossimo nodo del viaggio."]]}, {"t": "l'arte del ferro e del mare con Hiram I", "sit": "Hiram I affianca la squadra tra officine e banchine mentre nemici alterati dal frammento ostacolano l'avanzata.", "pre": [["hiram", "Il ferro si tempra col fuoco e con l'acqua; serve misura."], ["brace", "A me piace già! Sembra un posto dove si lavora sodo."], ["aurea", "E dove si contratta senza noia, spero."], ["nerea", "La sua calma aiuta a tenere ordinato il passo."]], "post": [["hiram", "Il frammento sta rendendo disperato ciò che era amore."], ["silvana", "L'amore che teme la perdita può diventare pesante."], ["brace", "... Già."]]}, {"t": "l'eco di un addio", "sit": "Lungo la terrazza sul mare si percepisce la tensione di chi non accetta una partenza; i nemici serrano il cammino.", "pre": [["brace", "Se qualcuno ti lascia, non ti viene voglia di trattenerlo con la forza?"], ["silvana", "Trattenere con la forza non fa restare il cuore, Brace."], ["nerea", "Ognuno porta la propria ferita a modo suo."], ["aurea", "Meglio non legare nessuno con le corde. Scomodo e poco elegante."]], "post": [["brace", "... Forse. Ma quando ti lasciano senza dirti perché, fa male."], ["nerea", "(abbassa lo sguardo verso il frammento) ... Lo so."], ["hiram", "La riva è vicina."]]}, {"t": "rotte e promesse non mantenute", "sit": "Tra magazzini e mura sul mare, creature influenzate dal frammento ostacolano il gruppo verso la rocca di Didone.", "pre": [["nerea", "Qui ogni promessa pesa come un carico in stiva."], ["aurea", "(stringe la ricevuta nello stivale) ... Già, pesa."], ["brace", "Basta pensieri tristi! Apriamo la strada e andiamo!"], ["elena", "Coraggio, siamo quasi arrivate."]], "post": [["nerea", "(stringe appena il frammento per riprendere fiato) ... Avanti."], ["silvana", "Nerea, non spingerti oltre il tuo limite."], ["hiram", "Eccoci al punto cruciale."]]}, {"t": "il Collezionista sul promontorio", "sit": "Il Collezionista osserva dall'alto il legame spezzato e la tentazione di trattenere per sempre chi si ama.", "pre": [["coll", "Vedete come l'abbandono fa male? Nella teca nessun addio è possibile."], ["brace", "Non è così che si ama! L'amore non è una prigione!"], ["aurea", "(guarda Silvana con esitazione) ..."], ["nerea", "Le sue parole suonano come una trappola ben costruita."]], "post": [["coll", "Chi ama davvero non vuole che l'altro svanisca nel vento."], ["silvana", "Chi ama davvero accetta che l'altro abbia un'anima libera."], ["lumen", "... Il confronto si fa sempre più sottile."]]}, {"t": "verso la rocca sul mare", "sit": "Il gruppo sale verso la rocca dove Didone è trattenuta dall'ossessione del frammento.", "pre": [["hiram", "Didone ha dato tutto per questa città e per chi amava."], ["brace", "Allora tiriamola fuori da quell'incubo!"], ["nerea", "Restiamo compatte fino alla fine."], ["aurea", "Pronte a fare il colpo di grazia al frammento."]], "post": [["silvana", "Didone è lì davanti a noi."], ["brace", "Facciamola respirare di nuovo."], ["nerea", "Attenzione al suo potere."]]}, {"t": "Didone, regina tra amore e possesso", "sit": "Scontro finale contro Didone, il cui amore e timore dell'abbandono sono stati trasformati dal frammento in desiderio di trattenere con la forza; sconfitta, torna sé stessa.", "pre": [["didone", "Non partirai! Nessuno lascerà questo porto finché avrò fiato!"], ["brace", "Didone, legarlo qui non te lo farà restare vicino col cuore!"], ["silvana", "Lascia andare ciò che non può restare per scelta."], ["nerea", "Spezziamo il frammento e liberiamola!"]], "post": [["didone", "... Il mare torna limpido. Cosa stavo trattenendo?"], ["brace", "Hai ritrovato la tua fierezza, Didone."], ["aurea", "E il porto è di nuovo tranquillo."]]}], "choice": {"sit": "Dopo aver liberato Didone, la regina si trova davanti alla partenza di Enea e al dolore dell'abbandono: aiutarla a lasciarlo andare senza catene oppure conservare un pegno simbolico del loro legame per non cancellarne la traccia.", "opts": [{"lab": "Aiutarla a lasciarlo andare senza catene", "f": "didone_liberata", "v": true, "aff": [["nerea", "silvana", 1]], "bil": 1, "spk": "nerea", "say": "Trattenere con la forza distrugge chi resta e chi parte; aiutiamola a lasciarlo andare."}, {"lab": "Conservare un pegno del loro legame", "f": "didone_liberata", "v": false, "aff": [["brace", "nerea", 1]], "bil": 0, "spk": "brace", "say": "Almeno un segno del legame resti con lei, perché non sembri cancellato del tutto."}]}, "after": [["nerea", "Lasciare andare non significa dimenticare.", {"f": "didone_liberata", "v": true}], ["brace", "Almeno resta un ricordo tangibile di ciò che c'è stato.", {"f": "didone_liberata", "v": false}]], "pres": [["elena", "So cosa significa essere trattenuti da un legame che non lascia più respiro.", {"r": "elena"}]], "free": [["didone", "Il frammento si spezza... il vento del mare non mi sembra più un nemico."], ["silvana", "Il mare resta aperto, ma non cancella chi sei."], ["didone", "Che il viaggio sia libero, e il cuore non sia mai prigione."], ["brace", "Ora sì che si ragiona!"]], "rec": {"ric": ["Lavorare il ferro e il legno nei cantieri insegna a non avere fretta quando il pezzo è ancora grezzo. A volte basta un colpo ben assestato e il momento giusto perché tutto combaci. Brace ha la stessa energia di una forgia accesa, anche se le manca ancora un po' di pazienza.", "Le navi salpano verso terre lontane, ma senza una rotta chiara e senza rispetto per il mare si rischia di perdersi. Ho visto legami forti resistere alle tempeste e altri spezzarsi nella bonaccia per mancanza di fiducia. La misura è ciò che tiene insieme l'opera.", "C'è una malinconia particolare in chi vede partire qualcuno che ama, sapendo che l'orizzonte non tornerà mai uguale. Ho imparato che trattenere chi desidera andare via trasforma l'affetto in un peso che fa male a entrambi. Custodire significa onorare il tempo condiviso, non imprigionare l'altro."], "join": "Hiram I decide di viaggiare con il gruppo per osservare come i legami si formino e resistano attraverso le diverse epoche.", "id": "hiram"}, "trama": {"pov": "brace", "t": "Quando Didone gridava contro il mare per non farsi lasciare sola, ho sentito un nodo stringermi in gola che non volevo ammettere. Io capisco la sua rabbia, capisco quel bisogno disperato di dire «non andartene», perché è lo stesso grido che ho avuto dentro quando nostra madre è sparita. Nerea mi ha detto che trattenere con la forza distrugge, e forse ha ragione, ma quando penso che potrei perdere anche solo una di loro, la paura mi fa venire voglia di stringere ancora di più. Non voglio diventare come il Collezionista, non voglio mettere nessuno in una teca. Voglio solo che restino con me perché lo vogliono davvero. E intanto spero di imparare a fidarmi senza avere sempre il fiato corto."}, "sin": "La squadra approda sulle rotte commerciali e marittime dell'Età del Ferro legate ai Fenici, tra porti operosi, scambi e navigazione d'altura. Hiram I collabora con la squadra tra cantieri e rotte sul mare, mentre Didone, dominata dal frammento, trasforma l'amore e il timore dell'abbandono in un'ossessione possessiva che vorrebbe trattenere ciò che sta per partire. Il Collezionista osserva come il legame amoroso possa diventare tentazione di trattenere per sempre chi si ama. Brace vive un momento di forte empatia verso Didone e il terrore dell'abbandono, mentre Nerea continua a fare uso del frammento. Sconfitta Didone, la regina ritrova pace e Hiram I si unisce alla squadra.", "boss": "didone", "key": "e5"}, {"kind": "filler", "num": 5, "n": "Thalassocracy fenicia", "lv": [{"t": "vele sulle acque di corallo", "sit": "Il gruppo naviga tra isolotti di corallo e flotte fenicie; creature marine alterate dal frammento ostacolano la rotta.", "pre": [["aurea", "Qui l'acqua è così azzurra che sembra dipinta a mano."], ["brace", "Ottimo: un po' di brezza e poi si fa sul serio!"], ["nerea", "Occhio alle onde improvvise: il mare non perdona."], ["hiram", "Le correnti qui seguono ritmi antichi."]], "post": [["aurea", "(si sfiora una leggera scottatura sull'avambraccio) ... Ahi."], ["nerea", "(si avvicina e fa scorrere una luce azzurra dal palmo) ... Ferma lì."], ["aurea", "... Grazie, Nerea. È sparita subito."]]}, {"t": "la voce di Tanit sull'onda", "sit": "Tanit accompagna il gruppo lungo la costa mentre nemici legati al frammento cercano di bloccare il passaggio.", "pre": [["tanit", "Il mare porta ricchezza, ma chiede rispetto a chi lo solca."], ["silvana", "Una saggezza chiara come l'acqua limpida."], ["brace", "Allora facciamoci largo con onore!"], ["aurea", "(guarda di sbieco Nerea) ... Meglio non fare domande."]], "post": [["tanit", "Il frammento sta irrigidendo il dominio di Melqart."], ["nerea", "(stringe appena la mano) ... Andiamo avanti."], ["silvana", "Nerea, sei sicura di sentirti bene?"]]}, {"t": "il silenzio tra le vele", "sit": "Durante una breve sosta a bordo, Aurea osserva Nerea con sguardo attento ma non dice nulla sul bagliore azzurro notato poco prima.", "pre": [["aurea", "Ehi, Nerea, hai un'aria da persona che ha fatto un trucco di magia."], ["nerea", "Solo un po' di stanchezza, Aurea. Niente di speciale."], ["brace", "Dai, smettetela di bisbigliare e guardate avanti!"], ["tanit", "Il vento cambia direzione: arrivano i guardiani."]], "post": [["aurea", "(mormora tra sé) ... Non è solo stanchezza, ma per ora tengo la bocca chiusa."], ["silvana", "C'è qualcosa che non quadra, ma il momento è teso."], ["nerea", "Restiamo concentrate."]]}, {"t": "il faro di bronzo", "sit": "Presso un faro costiero i nemici alterati dal frammento tentano di impedire l'accesso alla scogliera finale.", "pre": [["hiram", "Il faro orienta le navi nella notte."], ["brace", "E noi orientiamo i colpi dritto sul bersaglio!"], ["aurea", "Ottimo piano, capo del fuoco."], ["nerea", "Teniamo alta la guardia."]], "post": [["silvana", "La luce del faro torna stabile."], ["brace", "Ora tocca a Melqart!"], ["aurea", "Andiamo a liberarlo."]]}, {"t": "Melqart, dominato dal frammento", "sit": "Scontro finale contro Melqart, il cui dominio e legame sul mare sono stati resi possessivi dal frammento; sconfitto, torna sé stesso.", "pre": [["melqart", "Ogni onda e ogni approdo restano sotto il mio dominio assoluto!"], ["brace", "Il mare non ha un padrone solo, Melqart!"], ["tanit", "Torna alla tua forza giusta, senza possesso."], ["nerea", "Spezziamo il frammento!"]], "post": [["melqart", "... Il frammento si spezza. Il mare torna libero."], ["tanit", "Bentornato, Melqart."], ["aurea", "Ottimo, ora possiamo riprendere fiato."]]}], "choice": null, "after": [], "pres": [], "free": [["melqart", "La luce svanisce... sento di nuovo il respiro libero dell'oceano."], ["silvana", "Il mare non si lascia chiudere in un recinto."], ["melqart", "Che il vostro viaggio non conosca catene."], ["brace", "Grazie! E ora avanti!"]], "rec": {"ric": ["Sul mare ho visto barche piccole e agili cavarsela meglio di grandi scafi pesanti quando il vento si fa capriccioso. L'importante è non perdere mai il senso della rotta e saper ridere anche quando gli spruzzi ti bagnano fino alle ossa. Aurea ha l'aria di chi sa cavarsela in qualsiasi porto.", "L'acqua non resta mai ferma nello stesso punto, eppure continua a essere lo stesso mare. Chi cerca di bloccarla con dighe troppo strette finisce per creare tempeste impreviste. I legami umani hanno bisogno di spazio per respirare, non di catene.", "Ho visto persone aggrapparsi a un ricordo o a un'altra persona come a un salvagente, dimenticando di imparare a nuotare insieme. L'amore vero non ha bisogno di possedere per durare; basta che ci sia fiducia anche quando il mare è mosso."], "join": "Tanit decide di accompagnare le eroine per osservare come i legami umani affrontino le tempeste del tempo.", "id": "tanit"}, "trama": {"pov": "nerea", "t": "Quando ho sentito il calore del frammento scorrere sulle dita per curare il graffio di Aurea, ho avuto per un istante la sensazione che fosse quasi troppo facile. Lei ha guardato quel bagliore azzurro e poi ha alzato gli occhi verso di me con un mezzo sorriso, senza fare domande. Mi sono sentita grata per il suo silenzio, e insieme un po' esposta, come se avesse visto una crepa che io volevo tenere nascosta. Brace si fida di me a occhi chiusi, e proprio questa fiducia mi spinge a non voler mai mostrare cedimenti. Ma so che continuare a usare quel potere diventerà un'abitudine sempre più difficile da lasciare. Per ora mi dico che serve a tenere unite tutte noi."}, "sin": "In un mondo fantastico dominato dalla talassocrazia fenicia, tra flotte mercantili, isole di corallo e rotte d'alto mare, Tanit e Melqart vivono l'eco del frammento che altera il dominio marittimo e il legame tra forza e protezione. Il tono resta leggero e avventuroso, offrendo respiro dopo la tensione emotiva dell'Epoca 5. Nerea ricorre di nascosto a un frammento per curare un'ustione di Aurea, che se ne accorge ma tace per gratitudine, mentre il gruppo affronta nuove prove sul mare. Sconfitto Melqart, il dio marino torna sé stesso e Tanit si unisce alla squadra.", "boss": "melqart", "key": "f5"}];
