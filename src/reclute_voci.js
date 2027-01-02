/* ================= LE RECLUTE DELLA STORIA DICONO LA LORO (02/01/2027) =================
   id | se non se la sente (boss battuto, ma poche stelle nel capitolo) | quando si unisce.
   Regola di Enrico: il numero di stelle non si legge da nessuna parte, si scopre giocando: è la recluta a suggerire di vincere altre sfide.
   La seconda battuta può arrivare anche dopo un livello qualsiasi del capitolo: non nominare il boss appena battuto. Bramante ha le sue in RSTORY (story.js). */
const RC_VOCI={};
`cromagn|Il branco segue chi conosce ogni traccia. Voi avete saltato delle sfide: tornate sui vostri passi, io aspetto al fuoco.|Ora conoscete questa terra come la conosco io. Il branco si allarga: vengo con voi.
iska|Ve la cavate, ma io non caccio con chi lascia prede a metà. Qui ci sono ancora sfide da vincere bene.|E va bene, mi avete convinta. Però il fuoco lo porto io, e non si tocca.
catalhoyuk|Una casa si costruisce mattone su mattone, e qualcuno ancora manca. Affrontate altre sfide, poi ne riparliamo.|Porto con me il pane e un pugno di terra. Dove ci fermeremo, quella sarà casa.
selvaggia|La foresta vi guarda ancora di traverso. Superate le sfide che avete lasciato indietro e si fiderà. E io con lei.|Gli alberi hanno smesso di sussurrare contro di voi. È un buon segno: andiamo.
enheduanna|Il vostro inno ha versi zoppi. Tornate sulle sfide riuscite a metà, e allora lo firmerò con voi.|Questo sì che è un canto compiuto. Lo porterò avanti camminando al vostro fianco.
gilgamesh|Io ho cercato l'immortalità: non mi unisco a chi si accontenta. Vincete altre sfide, e fatelo da re.|Finalmente un'impresa alla mia altezza. Fatemi posto: sono alto due terzi di un dio.
axotas|Avete preso il toro per la coda, non per le corna. Riprovate qualche sfida, con più grazia.|Questo salto lo faccio con voi. Cercate solo di non restare indietro.
nausicaa|Vi accolgo volentieri, ma partire è un'altra cosa. Mostratemi in altre sfide che sapete tenere la rotta.|Ho guardato il mare da riva troppo a lungo. C'è posto sulla vostra barca?
hiram|Un buon mercante controlla il carico prima di salpare, e il vostro è ancora leggero. Vincete qualche altra sfida.|I conti tornano, e io mi fido dei conti che tornano. Affare fatto.
tanit|La marea non è ancora abbastanza alta. Affrontate le sfide rimaste, e salirà.|La luna è piena e l'acqua è pronta. Vengo con voi.
maitreyi|Avete vinto, ma avete capito? Tornate sulle sfide difficili: la risposta sta lì, non nella fretta.|Ora le vostre domande sono diventate interessanti. Camminiamo insieme.
wukong|Ah! Con settantadue trasformazioni, non riesco a sembrare impressionato. Vincete altre sfide, e fatemi divertire!|Questo sì che è stato uno spettacolo! Fate largo: il Re delle Scimmie viaggia davanti.
pericle|In assemblea voterei per aspettare. Altre sfide vinte, e cambierò il mio voto.|La votazione è chiusa, e per una volta è unanime: vengo con voi.
eracle|A me ne hanno chieste dodici, e nessuna a metà. Tornate alle vostre sfide, io tengo in caldo la clava.|Avete sudato quanto me. Nessuno mi aveva mai tenuto il passo: andiamo.
alessandro|Avete conquistato la cima, ma lasciato scoperti i fianchi. Vincete le sfide rimaste, e marceremo.|Oltre quell'orizzonte ce n'è un altro. Stavolta non voglio vederlo da solo.
talestri|Un'Amazzone non segue chi manca il centro. Tornate alle sfide e correggete la mira.|Centro pieno. Sellate i cavalli: io vado in testa.
clelia|Su un ponte non si resta in tre se uno solo traballa. Rinforzatevi con altre sfide: io intanto tengo la posizione.|Ora so che nessuno di voi farebbe un passo indietro. Andiamo: il prossimo ponte lo teniamo insieme.
sofonisba|Ho già affidato la mia libertà a chi prometteva troppo. Vincete altre sfide, e crederò ai fatti.|Nessuna promessa, soltanto fatti. È la prima volta che scelgo io: scelgo voi.
vedovaqing|Il cinabro si vende quando il prezzo è giusto, e il vostro è ancora basso. Alzatelo con qualche altra sfida.|Ottimo investimento, il vostro. Porto i miei risparmi e il mio registro.
fioccogiada|Il vostro passo lascia ancora impronte sulla neve. Esercitatevi con altre sfide, poi voleremo.|Nessuna impronta. Adesso possiamo andare, leggeri come fiocchi.
augusto|Ho trovato mattoni e vorrei vedere marmo. Affrettatevi con calma: vi restano delle sfide.|Questo è marmo. Roma può fare a meno di me per qualche epoca.
titocallido|Il pubblico non ha ancora alzato il pollice. Rientrate nell'arena: ci sono altre sfide da vincere.|Sentite che boato? Questo è per voi. Prendo la spada e arrivo.
guanyu|La mia alabarda segue l'onore, e l'onore non lascia sfide in sospeso. Tornate quando le avrete vinte.|Non giuro alla leggera. Oggi giuro: la vostra strada è la mia.
zhangqian|Ho impiegato tredici anni per una strada: so riconoscere un viaggio incompleto. Vi mancano delle sfide.|La mappa è completa fin qui. Il resto lo disegniamo insieme.
elenaflavia|Vi vedo stanche, e qualcosa è rimasto indietro. Riprendete le sfide una alla volta: io vi aspetto.|Avete avuto cura di ogni passo. Ora lasciate che io abbia cura di voi.
ipazia|La dimostrazione è elegante, ma incompleta. Risolvete le altre sfide e ne trarrò la conclusione.|Come volevasi dimostrare. Prendo l'astrolabio e vengo con voi.
odoacre|Un impero l'ho visto cadere per molto meno. Rinforzate le mura: vincete altre sfide.|Ho chiuso un'epoca. Sono curioso di vederne iniziare un'altra, con voi.
artu|La mia Tavola è rotonda, ma i posti vanno meritati. Cercate altre sfide, cavalieri.|La Tavola si allarga. Stavolta sono io che chiedo di sedermi alla vostra.
teodora|Sono stata attrice, e una prova generale la riconosco. Tornate alle sfide, e datemi la prima.|Questa sì che era una prima! Scendo dal trono e salgo sul vostro palco.
crisanto|I miei automi si inceppano se manca un solo ingranaggio. A voi ne mancano alcuni: vincete altre sfide.|Ascoltate: nessun cigolio. Siete un meccanismo perfetto, e io voglio farne parte.
dihya|Il mio popolo mi segue perché non lascio battaglie aperte. Voi ne avete ancora: chiudete quelle sfide.|Ho visto come combattete quando nessuno vi obbliga. Il mio cavallo è già pronto.
antarah|Il vostro poema ha ancora strofe vuote. Riempitele con altre sfide, e lo canterò in sella accanto a voi.|Ora il poema ha il ritmo giusto. Manca soltanto la mia lancia.
dhuoda|Se foste figli miei vi scriverei: non abbiate fretta, tornate sulle sfide lasciate a metà.|Ho chiuso il mio libro di consigli. Gli ultimi ve li darò di persona, lungo la strada.
bradamante|Non presto la mia lancia a chi si ferma alla prima vittoria. Ci sono altre sfide: andate a prendervele.|Questo è coraggio, non fortuna. Abbasso la visiera e vengo con voi.
leif|Terra in vista, ma non è ancora quella giusta. Vincete altre sfide, e isserò la vela.|Il vento è girato a favore. Salite: al timone sto io.
lagertha|Il mio scudo copre chi sa reggere il muro. Provate ancora, con altre sfide, e vedremo.|Spalla contro spalla, scudo contro scudo. Da oggi il muro siamo noi.
khwarizmi|Ho fatto il calcolo due volte e il risultato è sempre: non ancora. Aggiungete qualche sfida vinta.|L'equazione è in equilibrio. L'incognita eravate voi: ora la conosco.
liqingzhao|Il vostro verso è bello, ma si spezza a metà. Vincete altre sfide, e cadrà al posto giusto.|Ho versato due coppe di vino: una alla partenza, una alla compagnia.
sherazade|Una storia così non può finire adesso. Affrontate altre sfide, e domani notte vi dirò come continua.|E fu così che la narratrice entrò nel racconto. Andiamo: il seguito lo scriviamo insieme.
linchong|Mi sono fidato troppo presto, una volta. Mostratemi altre sfide vinte con onore.|Non chiedo altro. Chi combatte così non tradisce: la mia lancia è vostra.
cerulario|Non metto il mio sigillo su un'opera incompleta. Tornate alle sfide che avete trascurato.|Questo lo sigillo volentieri. E non prevedo ripensamenti.
teofano|Nel manoscritto mancano delle pagine. Le scriverete vincendo altre sfide.|La pagina è completa e l'inchiostro è asciutto. Metto il segnalibro e parto.
saladino|La cortesia vi dice di riposare. La verità vi dice che restano sfide da vincere. Vi aspetterò con il tè.|Ho avuto avversari valorosi e amici più rari. Permettetemi di contarvi tra questi.
rashid|(quasi un sussurro) Vi ho osservati per tutto il tempo. Non basta. Altre sfide.|(quasi un sussurro) Sono già dietro di voi. Da un po'.
matilde|Da me si aspetta al freddo per molto meno. Voi almeno aspettate vincendo: vi restano delle sfide.|Le porte del castello sono aperte. Stavolta non per far entrare qualcuno, ma per uscire io.
teodolinda|I giullari applaudono subito, le regine contano. E io conto sfide ancora da vincere.|Adesso applaudo anch'io. Lascio la corona al giullare e vengo con voi.
sorghaghtani|Un impero si tiene con la pazienza. Usatela per le sfide che avete lasciato: io so aspettare.|Ho cresciuto dei khan: so riconoscere chi andrà lontano. Monto a cavallo.
sohayato|La lama è buona. Il filo, non ancora. Altre sfide.|Il filo è perfetto. Andiamo.
caterina|Scriverei anche a voi una delle mie lettere, e sarebbe severa: avete lasciato sfide incompiute. Coraggio!|Niente lettere, questa volta: quel che ho da dirvi ve lo dirò camminando.
albane|Prima regola: mai voltare le spalle a un lavoro a metà. Seconda: qui ci sono ancora sfide.|Lavoro pulito. Passo avanti io, voi coprite le candele.
leonardo|È uno schizzo promettente, e io di opere incompiute me ne intendo! Fate meglio di me: finite le altre sfide.|Meraviglioso, l'avete finito! Dovrei imparare. Prendo i taccuini: tutti e trenta.
tancredi|Un orologio che salta tre ore è un pessimo orologio. Date un altro giro di molla: vincete altre sfide.|Tic, tac, perfetti. Mi unisco a voi, e prometto di arrivare quasi puntuale.
mara|In diplomazia non si dice «no». Si dice: quando avrete vinto altre sfide, ne saremo lieti.|In diplomazia non si dice nemmeno «sì» così in fretta. Ma per voi faccio un'eccezione.
giustiniani|Una breccia basta a perdere una città, e voi ne avete più d'una. Chiudetele con altre sfide.|Nessuna breccia. Con una guarnigione così avrei dormito anch'io, ogni tanto.
colombo|Ho già sbagliato i conti una volta: stavolta controllo. Vi mancano delle sfide.|I conti tornano, e questa volta li ho rifatti. Salpiamo.
ramiro|Vi venderei volentieri un'amicizia eterna, ma oggi sono onesto: vincete altre sfide, poi trattiamo.|Nessun trucco, guardate: mani vuote. Vengo gratis, e non ditelo in giro.
malinche|Traduco per voi ciò che questo mondo sta dicendo: «non avete finito». Vi restano delle sfide.|Parlo la lingua di tanti, ma ho scelto raramente per me. «Vengo»: questa parola è mia.
nayeli|La giungla riconosce chi torna sui propri passi. Tornate alle sfide: io vi guardo dai rami.|Il giaguaro vi ha lasciati passare. Se si fida lui, mi fido anch'io.
katharina|Bella vittoria. Ma la stalla è ancora da pulire e il pane da infornare: finite le altre sfide, su!|Ecco, questo si chiama lavoro fatto bene. Chiudo la dispensa e arrivo.
agnese|Mi hanno giudicata in fretta, e non farò lo stesso con voi. Vincete altre sfide, e saprò chi siete.|Ora vi conosco. Prendo le erbe e il mantello: nessuno dovrà più scappare da solo.
galileo|Una sola osservazione non fa una prova. Ripetete l'esperimento: vincete altre sfide.|L'esperimento si ripete e il risultato regge. Ho visto abbastanza: porto il cannocchiale.
munchhausen|Io, in una mattina, vinsi trecento sfide a cavallo di una palla di cannone. Voi provate almeno con quelle rimaste!|Splendido! Lo racconterò dicendo che c'ero. Anzi: ci sarò davvero, per una volta.
okuni|Il pubblico è ancora seduto. Tornate in scena, con altre sfide, e fatelo alzare in piedi.|Sentite? Sono tutti in piedi. Prendo il ventaglio: si va in tournée.
richelieu|Annoto i vostri meriti, e anche le vostre mancanze. Cancellatele con qualche altra sfida.|La pagina delle mancanze è vuota. Irritante. Verrò a controllare di persona.
simplicius|Io sono un sempliciotto, però so contare: qui ci sono ancora sfide. O le contate diversamente, voi?|Non ho capito bene dove andate, ma ci andate bene. Vengo!
luigixiv|Il Sole non si sposta per così poco. Vincete altre sfide, e forse sorgerò dalla vostra parte.|Avete brillato. Poco meno di me, s'intende. Concedo di accompagnarvi.
dartagnan|Per i miei baffi! Mi presentai con tre duelli in un giorno, e voi vi fermate qui? Avanti, altre sfide!|Questa è gente da moschetto e da cena! Spada in pugno, vengo con voi.
voltaire|Permettetemi un dubbio: è davvero il vostro meglio? Dimostratemi il contrario con altre sfide.|Ho cercato un'obiezione e non l'ho trovata. Capita di rado: devo studiarvi da vicino.
gulliver|Sono stato gigante e sono stato minuscolo: voi, per ora, siete a metà. Crescete con qualche altra sfida.|Per la prima volta sono della misura giusta accanto a qualcuno. Ho già la valigia in mano.
elizabethfry|Non giudico chi cade: chiedo solo che si rialzi. Ci sono altre sfide: su, una alla volta.|Vi ho viste rialzarvi ogni volta. Prendo le coperte e vengo ad aiutare.
elizabethlavenza|Chi amo ha l'abitudine di lasciare a metà le cose più importanti. Voi no, vi prego: finite le altre sfide.|Avete portato tutto fino in fondo. È così raro. Posso venire con voi?
washington|La fretta ha perso più battaglie del freddo. Riorganizzatevi e vincete altre sfide: io tengo il campo.|Avete disciplina e avete resistito. È un onore attraversare questo fiume insieme.
ichabod|V-vi seguirei, davvero, ma di notte vorrei compagnia più... collaudata. Vincete altre sfide, vi prego!|Va bene, vengo! Però io sto nel mezzo. E qualcuno controlli che tutti abbiano la testa.
olympe|Articolo primo: nessuno si ferma a metà. Articolo secondo: vi restano delle sfide.|Aggiungo un articolo: ho il diritto di scegliere la mia strada. E scelgo la vostra.
aurore|Soldati, è una vittoria, non ancora una campagna. Tornate alle sfide rimaste!|Campagna conclusa con onore. Permesso di unirmi a voi? Me lo concedo da sola.
cristinabelgiojoso|In salotto vi applaudirebbero. Sul campo servono altre sfide vinte.|Ho lasciato salotti più comodi per cause peggiori. Datemi cinque minuti per la valigia.
jeanvaljean|Ho portato pesi più grandi senza lasciarli a metà strada. Tornate alle sfide: ce la farete.|Qualcuno una volta si fidò di me. Ora tocca a me fidarmi di voi.
cavour|La tela è ordita, ma mancano dei fili. Qualche altra sfida e il disegno sarà completo.|Il disegno è completo. Firmiamo, e poi, se permettete, pranziamo.
rosalia|Qui tutti fanno un solo ballo e poi si siedono stanchi. Voi no: ci sono ancora sfide!|Basta con queste sale piene di polvere. Con voi, almeno, si balla davvero.
harriet|Io non ho mai lasciato indietro nessuno. Voi avete lasciato indietro delle sfide: tornate a prenderle.|Nessuno è rimasto indietro. Seguite la stella del nord: io cammino davanti.
cole|Mh. Sparate bene. Mirate peggio. Tornate con qualche altra sfida vinta, e il whisky lo offro io.|Mh. Direi che ci siamo. Il cavallo l'avevo già sellato, tanto per dire.
curie|Il campione è interessante, ma i dati sono pochi. Mi servono altre sfide vinte per confermare.|I dati ora sono solidi. Chiudo il laboratorio e prendo il quaderno: questo lo apro solo io.
nemo|Il Nautilus non riemerge per chi si ferma in superficie. Scendete più a fondo: vincete altre sfide.|Avevo giurato di non tornare tra gli uomini. Diciamo che faccio una lunga immersione con voi.
wilson|I miei quattordici punti li ho scritti fino all'ultimo. Alla vostra lista mancano delle sfide.|La lista è completa. Un'intesa come questa la sottoscrivo volentieri.
ida|Prima si finisce il turno, poi si parte. E qui ci sono ancora sfide da curare.|Turno finito. La borsa è pronta: bende, motore e caffè. Andiamo.
kollontaj|Mezza conquista non cambia la vita a nessuno. Compagne, ci sono altre sfide!|Ecco una conquista intera. Vengo con voi: c'è molto da cambiare, in ogni epoca.
vera|Polso buono, resistenza insufficiente. Prescrivo altre sfide, da vincere a stomaco pieno.|Guarigione completa. Vi accompagno: qualcuno deve pur tenervi in piedi.
arendt|Vincere senza pensarci non basta. Tornate alle sfide, e chiedetevi che cosa state facendo.|Avete agito e avete pensato. È più raro di quanto sembri: cammino volentieri con voi.
jackcalloway|Regola numero uno dell'archeologo: mai lasciare la tomba senza aver controllato le altre sale. Cioè, le altre sfide!|Sale controllate, trappole evitate, cappello in testa. Ci sono anch'io, e guido io!
nancywake|Carine, ma io lavoro solo con chi finisce il lavoro. Altre sfide, poi vi offro da bere.|Questo sì che è un lavoro finito. Rossetto, mappa, bicicletta: sono pronta.
margot|Il vostro fascicolo è incompleto, e io non firmo fascicoli incompleti. Vincete altre sfide.|Fascicolo chiuso e timbrato «affidabili». Il mio nome in codice, da oggi, è: con voi.
kennedy|Abbiamo scelto una meta lontana, e non la si raggiunge saltando i passaggi difficili. Vi restano delle sfide.|Avete scelto la strada difficile, e l'avete percorsa tutta. Contate anche me.
rexvalentine|Agitati, sì, ma non abbastanza convincenti. Rifatevi con altre sfide, e vi passerò il mio numero segreto.|Ottimo stile e nessuna piega sulla giacca. Agente Valentine a rapporto.
gandhi|La pazienza è anche questa: tornare indietro e fare meglio. Ci sono altre sfide, e io cammino piano.|Avete vinto senza odio, e senza fretta. Camminiamo insieme: il passo lo fa il più lento.
nia|Il mango racconta che avete lasciato cose in sospeso. Lui non sbaglia mai: vincete altre sfide.|Il mango è fiorito stanotte, fuori stagione. Dice che devo venire con voi.
gorbaciov|Apriamo il dialogo: voi vincete altre sfide, io tengo aperta la porta.|La porta era aperta, e voi siete passate. Adesso la attraverso anch'io.
ilse|Troppe ombre in questa storia, e voi ne avete seguite solo alcune. Seguite le altre sfide.|Caso chiuso. Prendo l'impermeabile: fuori piove sempre, ma in compagnia si sente meno.
malika|Compito buono, ma avete saltato degli esercizi. Le altre sfide sono lì che vi aspettano!|Compito perfetto, e ve lo firmo con la penna d'oro. Ora imparo io qualcosa da voi.
zero|Sincronizzazione parziale. Vi mancano delle sfide: riprovate, senza scorciatoie.|Sincronizzazione completa. Nessun codice mi obbliga a seguirvi. Per questo vengo.`.split('\n').forEach(l=>{const[id,w,j]=l.split('|');RC_VOCI[id]={wait:[[id,w]],join:[[id,j]]}});
/* battute della recluta: quelle di story.js per Bramante e i mondi bonus, queste per le epoche e i filler */
const recSay=(h,k)=>{const V=h.rc?RC_VOCI[h.rid||h.id]:RSTORY[h.id];return V&&V[k]||null};
/* chi non si è unito non parla nei capitoli successivi (le sue battute libere si saltano); chi è già in squadra, o lo era prima della regola, sì */
{const RC=Object.fromEntries(RECLUTE.map(i=>[HERO[i].rid||i,HERO[i]])),pd=playDialog;
 playDialog=lines=>pd((lines||[]).filter(l=>{const h=RC[l[0]];return!(h&&!l[2]&&stage&&typeof stage.ch==='number'&&!stage.world&&stage.ch>h.ch&&!recruited(l[0]))}))}
