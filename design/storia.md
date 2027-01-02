# Area 1 — Storia

Tutto ciò che il giocatore legge: trama, personaggi, mondi, dialoghi, tono.

## File di questa area
- `src/story.js`: tutti i testi principali, solo dati.
  - `SPK`: chi parla, con nome, ritratto e lato dello schermo.
  - `STORY`: dialoghi dei capitoli 1-3, per livello (`'1-1'`…), con `pre` prima della battaglia e `post` dopo la vittoria.
  - `WSTORY` e `CH_EXTRA`: dialoghi dei mondi 4-11 (inizio, metà e boss, più le tappe intermedie).
  - `QUOTES`: citazioni celebri usate con ironia. `GNOCCO`: gag dell'aiutante del Collezionista.
  - `ST7`: nomi e descrizioni delle tappe aggiunte prima di ogni boss.
  - `RSTORY`: reclute. `meet` è la comparsa nella storia, `join` l'ingresso in squadra, `wait` la frase se mancano stelle.
- `src/dragon.js`: dialoghi del drago Splendore (`DRAGON_TALK`).
- `src/guest.js`: storia dell'ospite Grifo.
- `src/game.js`: frasi in battaglia degli eroi (campo `q` in `HEROES`) e notizie del menu (`NEWS`).

Formato di una battuta: `['idParlante','testo']`. Un nuovo parlante va aggiunto a `SPK` e ha bisogno di un ritratto: questo è lavoro per l'area Grafica.

## Stato attuale (bibbia)
**Premessa:** le Pietre Spirituali sono andate in frantumi. Senza di loro gli elementi impazziscono. Dietro il furto c'è **il Collezionista**, che appare anche come «Signore senza volto» ed «Eco del Collezionista». Lo aiuta **Gnocco**, aiutante goffo con una gag in ogni capitolo.

**Squadra iniziale (4 eroine):**
- **Brace**, Guerriero di fuoco: impulsiva, «chi devo prendere a spadate?».
- **Aurea**, Ladro di luce: ironica, ladra.
- **Silvana**, Arciere di terra: legata alla natura.
- **Nerea**, Maga dell'acqua: razionale, punge.

La guida è il **Gufo Lumen**.

**Capitoli:**
1. Valle delle Lucciole (boss Treant antico)
2. Vulcano di Brace (Drago elementale)
3. Isole del Cielo (Treant di cristallo)

Dal capitolo 3 si aprono i portali verso altri mondi:
4. Roma imperiale
5. Egitto dei faraoni
6. Grecia antica
7. Giappone feudale
8. Città di Hoshizora (anime)
9. Metropoli degli Eroi (supereroi)
10. Megalopoli di Neon (cyberpunk)
11. Stazione Orbitale Aurora (futuro), dove si affronta il Signore senza volto

**Reclute (una per mondo):**
- Sir Bramante (cap. 1, Guerriero): cavaliere vanaglorioso.
- Giulio Cesare (4, Guerriero).
- Cleopatra (5, Maga).
- Elena (6, Ladro).
- Tomoe Gozen (7, Arciere).
- Kaori (8, Guerriero).
- Rancore (9, Ladro): antieroe dark.
- Vipra (10, Maga): hacker.
- IX-9 (11, Arciere): robot che parla per percentuali.

**Ospite:** Grifo, uomo-tasso di pietra, Guerriero, nella Tana del Tasso (evento speciale).

**Altri personaggi:** il drago **Splendore**, legato ai desideri.

**Numeri:** 69 livelli con dialoghi, 362 battute, 29 parlanti.

**Tono:** avventura leggera e ironica, battute brevi (massimo 2 righe sul telefono), citazioni famose del contesto usate di rado e con ironia, personaggi storici reali trattati con rispetto.

## Direzione decisa (8 dicembre 2026)
La storia diventa ramificata, con scelte che pesano, morti possibili e più finali. Tutto è nella **[bibbia della storia](bibbia-storia.md)**: temi, personaggi, segreti, variabili delle scelte, finali, mappa dei dilemmi e regole di scrittura.

**Come si scrive, senza sprecare crediti:**
1. **Bibbia e struttura** (qui, con Claude): personaggi, relazioni, dilemmi, finali. Ogni modifica parte dalla bibbia.
2. **Struttura dei bivi in Ink** (strumento gratuito per storie a scelte: variabili, affinità, segnalini). Si scrive un file `.ink` per mondo e poi lo si collega al gioco.
3. **Bozze dei dialoghi dei singoli rami** con un modello più economico (un modello Claude leggero, oppure ChatGPT o Gemini). Al modello si dà la bibbia e la scheda del ramo da scrivere.
4. **Revisione e inserimento** (qui): coerenza con la bibbia, lunghezze, tono, inserimento nel gioco e test.

**Struttura (8 dicembre 2026):**
- [epoche.md](epoche.md): filone principale, 50 epoche storiche.
- [filler.md](filler.md): 50 mondi filler di fantasia.
- I capitoli 1-3 (Valle, Vulcano, Isole) restano come **prologo-tutorial**: insegnano il gioco e introducono la storia.
- Gli altri mondi già presenti nel gioco, compresa la Tana del Tasso di Grifo, sono nella **sezione Bonus** e fuori dalla storia principale.
- Nel gioco attuale i capitoli 1-11 restano giocabili finché la nuova storia non viene costruita.

## Regole dell'area
- Ogni battuta sta in 2 righe a schermo (circa 140 caratteri) e ogni scambio ha al massimo 5-6 battute prima della battaglia.
- Le citazioni devono essere di pubblico dominio (storiche, proverbi, classici), al massimo una per livello.
- I testi non spiegano le regole di gioco: quelle vanno nei tutorial e nelle schede, che sono dell'area Meccaniche.
- Ogni nuovo personaggio deve avere nome, ruolo, classe (con colore coerente) e una frase tipica.

## Backlog
- [ ] Il Bestiario delle carte mostri potrebbe avere una riga di descrizione per ciascun mostro, da scrivere insieme alle nuove illustrazioni dell'area Grafica.
- [ ] Dare una piccola cornice narrativa alla torre degli Inferi (chi la custodisce, perché cambia ogni settimana): oggi c'è solo il testo del pannello.
- [ ] Verificare la coerenza dei nomi e degli elementi dopo il cambio di colori (Bramante, Rancore, IX-9 e Grifo hanno cambiato elemento).
- [ ] Rileggere tutti i dialoghi per lunghezza delle battute e ripetizioni.

- [ ] **Mondi bonus:** spiegare come la squadra raggiunge gli 8 mondi della v1 e la Tana del Tasso (strumento magico o tecnologico da decidere). I loro dialoghi sono quelli della v1 e parlano ancora del Collezionista fuggito oltre i portali: da riadattare.
- [ ] **Tana del Tasso:** i livelli G-1…G-6 non hanno dialoghi (c'è solo la sfida finale a Grifo).

## Registro
- 2026-12-08 (v2): i paragrafi dei ricordi negli epiloghi ora sono diversi per ogni finale (crepe, perdite, cose belle, legami scelti, verità). Corretti due rami: la morte di Gnocco dipende solo da `gnocco_salvato`; il rientro di Aurea avviene nella Cina Song, non «d'oltremare».
- 2026-12-08 (v2): epiloghi lunghi di Gemini inseriti (`EPILOGHI`). Ogni giocatore legge circa 400-480 parole, con frasi che cambiano secondo chi è vivo o presente. Tolto «all'epoca trenta», che rompeva l'immersione.
- 2026-12-08 (v2): FASE 3 inserita. Vespero è il capitolo 104 («Finale · Vespero»), con lo scontro con Teodoro. I 5 finali sono in `FINALI` e scelti da `finaleKey()`: Frantumi se affinità tra le eroine ≤ −4 e almeno 2 ferite; Nuova Collezionista se almeno 2 morti, Aurea fuori e affinità di Brace ≤ 0; Teca se bilancia ≤ −3; Nuovo Patto se bilancia ≥ 3, Lumen e Gnocco salvati e affinità ≥ 2; altrimenti Liberazione. Soglie verificate con `tools/story/sim_finali.py`. L'epilogo compare a fine partita e resta nel menu Trama. Le battute del Nuovo ciclo sono pronte (`nuovo_ciclo`), ma il Nuovo ciclo non è ancora nel gioco.
- 2026-12-08 (v2): epoche 46-50 e filler 46-50 inseriti (capitoli 94-103). Fase 2 completa: 50 epoche e 50 filler. Tolte 62 battute su 323. Corrette 19 condizioni di Talia: Gemini aveva scritto «morto_orfeo = no e custodi_liberati = sì», che non è mai vero. Epoca 47: muore Gnocco se era stato respinto (`morto_gnocco`). Epoca 50: scena Silvana-Aurea solo se Aurea è presente e la loro affinità è almeno 2. La storia si ferma sulla soglia di Vespero: mancano i finali (fase 3).
- 2026-12-08 (v2): epoche 41-45 e filler 41-45 inseriti (capitoli 84-93). Tolte 61 battute su 325. Epoca 43: scelta su Gnocco (`gnocco_salvato`). Epoca 44: se i Custodi sono nella teca c'è la scelta sulla boccetta (`boccetta_usata`, ±2); se erano liberi muore Orfeo (`morto_orfeo`) e libera Nerea. In entrambi i rami `nerea_libera` = sì. Il livello 44-3 l'ho ricostruito a mano, perché Gemini aveva lasciato note fuori formato.
- 2026-12-08 (v2): epoche 36-40 e filler 36-40 inseriti (capitoli 74-83). Tolte 73 battute su 327; riscritte le echi del Collezionista 37, 39 e 40. Lumen smascherato all'epoca 36: la scelta `lumen_perdonato` (±2) è sul livello 3. Crisi di Nerea nelle epoche 37-40. Gnocco torna in scena. Nessuna morte.
- 2026-12-08 (v2): epoche 31-35 e filler 31-35 inseriti (capitoli 64-73). Ripetizioni molto calate: tolte 28 battute su 319. Riscritte le echi del Collezionista nelle epoche 34 e 35. Prima morte: Hotaru nel filler 32 (`morto_hotaru`), che quindi non entra in squadra. Custodi con nome: Orfeo e Talia.
- 2026-12-08 (v2): epoche 26-30 e filler 26-30 inseriti (capitoli 54-63). Tolte 144 battute ripetute: 116 nei livelli, 28 tra liberazioni e varianti. Riscritta l'eco del Collezionista nell'epoca 27. Id rinominati per evitare doppioni: isabellaeste, isabellacastiglia, caterinasforza. La scelta sui Custodi (`custodi_liberati`, ±2) sta sul livello 30-3. Nessuna morte: Gemini l'ha rimandata.
- 2026-12-08 (v2): Enrico conferma che la scelta sui Custodi (epoca 30) vale doppio sulla bilancia (±2) e che da qui possono morire uno o più personaggi inventati.
- 2026-12-08 (v2): epoche 21-25 e filler 21-25 inseriti (capitoli 44-53). Tolte in automatico 102 battute già usate in capitoli precedenti, 86 delle quali copiate dal blocco 16-20; riscritta a mano l'eco del Collezionista nell'epoca 22.
- 2026-12-08 (v2): epoche 16-20 e filler 16-20 (capitoli 34-43) inseriti dalla versione corretta di Gemini, dopo un primo invio respinto (personaggi fuori lista, 1 battuta su 3 ripetuta). L'epoca 20 ha il rientro di Aurea (solo se cacciata) sul primo livello, prima del dilemma della storia. Ordine: E19, E20, F19, F20.
- 2026-12-08 (v2): epoche 11-15 e filler 11-15 inseriti come capitoli 24-33. Il filler 12 viene prima dell'epoca 12. Svolta di Aurea con 3 strade, e battute condizionate nei capitoli successivi.
- 2026-12-08 (v2): epoche 6-10 e filler 6-10 inseriti come capitoli 14-23. Qualità migliore del blocco precedente: Budai entra nell'epoca 6, Gnocco torna con le sue gag, il Collezionista compare una sola volta.
- 2026-12-08 (v2): epoche 1-5 e filler 1-5 scritti con Gemini e inseriti come capitoli 4-13. Conversione automatica con `tools/story/parse_gemini.py`. Correzioni: indicazioni di scena tra asterischi diventate (…), «saio» corretto in «sauro», concordanze.
- 2026-12-08: prologo-tutorial (capitoli 1-3) scritto con Gemini, rivisto e inserito nel gioco: 21 livelli con nuovi titoli e dialoghi, dilemma `villaggio_salutato`, 3 scene del menu Trama, 3 Ricordi per eroina. Correzioni: concordanze, e «ex allievo» al livello 1.6 è diventato «vecchio gufo», per non svelare troppo presto ciò che il 3.6 rivela.
- 2026-12-08: scritta la prima versione della bibbia della storia (storia ramificata, temi adulti, più finali).
- 2026-12-08: testi spostati da `game.js` a `src/story.js`, senza modifiche al contenuto (verificato identico).
- 2026-12-08 (v2): Nuovo ciclo attivo: le battute con `nuovo_ciclo` (prologo) ora si vedono dal ciclo II; il menu Trama mostra la galleria dei finali raggiunti (??? per quelli mancanti).
- 2026-12-08 (v2): i mondi della v1 tornano come mondi bonus nel menu Battaglia, con i loro dialoghi; Tana del Tasso a 7 livelli (nomi e descrizioni in guest.js). Nomi dei 404 set di armature dei capitoli in `src/sets.js`.
- 2026-12-08 (v2): le reclute delle epoche sono giocabili: biografia = testo `join` della recluta, 3 frasi tratte dalle loro battute nel capitolo (`src/reclute.js`, dove ora stanno anche i nomi `EP_SPK`). Da rivedere a mano le frasi e i nomi delle abilità.
- 2026-12-08 (v2): nomi e descrizioni dei 4 nemici comuni di ogni capitolo in `tools/grafica/guida_dati.txt` (servono alla grafica e poi ai nomi dei nemici nel gioco).
- 2026-12-09 (v2, da sessione Meccaniche): alleati nei dialoghi (Lumen, Gnocco, eroi del primo gioco, Grifo, Splendore) parlano dal lato sinistro come le eroine; i cattivi restano a destra.
- 2026-12-09 (v2, da sessione Meccaniche): i filler hanno ora 7 livelli. I livelli 5 e 6 di ogni filler sono generati con titolo e situazione provvisori e **senza dialoghi** (`gen:1` in `E.lv`, epoche.js): da scrivere nell'area Storia (pre/post per 100 livelli). I dialoghi del boss restano sul livello 7.
- 2026-12-09 (v2): annullato lo spostamento degli alleati a sinistra nei dialoghi: i dialoghi tornano come prima.
- 2026-12-10: **niente più personaggi doppi**: nella storia Elena di Troia (Filler 4 «Mito egeo», cap. 11) è sostituita da **Nausicaa**, principessa dei Feaci (Mago, acqua: «Onda dei Feaci»), e Giulio Cesare (Epoca 9 «Repubblica Romana», cap. 20) da **Clelia**, l'ostaggio che fuggì attraversando il Tevere (Guerriero, fuoco: «Il guado del Tevere»). Riscritti sinossi, livello 3 di entrambi i capitoli, battute contro Ulisse e Cornelia, presentazione e 3 ricordi, racconto di Aurea del Filler 4; le 15 battute da compagni nei capitoli successivi passano a Nausicaa (cap. 12, 14, 18, 54, 57) e Clelia (cap. 21, 22, 24, 54, 56, 58, 59, 68). Elena e Cesare restano nei mondi bonus Grecia e Roma. Salvataggi: `rcSwap` trasferisce reclutamento, livello, copie, rarità, oggetti e posto in squadra da elena2/cesare2 ai nuovi. Grafica (chibi, carta, Variante 1, ritratto) da creare con i capitoli 11 e 20.
- 2026-12-10: barra «Novità»: NEWS aggiornate alle ultime funzioni (dalla più recente) + notizie del momento calcolate (`newsNow`: forziere gratis, nemici della Torre, merce nuova, energia in scadenza); l'animazione non si ferma mai (controllo ogni 2 s e al ritorno in primo piano). Regola: ogni novità importante va in cima a NEWS.
- 2026-12-10: regola barra «Novità»: scorre solo nella schermata principale; uscendo si ferma (`newsStop` in show), tornando riparte sempre dall'inizio.
- 17/12: (da meccaniche) storia dell'evento di Natale in `src/eventi.js` (XM_LV): lettera «B. N.», Elfo Pinolo, Re dei Topi, Befana, falso Babbo Natale = Krampus, citazione di Dickens «Bah! Sciocchezze!».
- 17/12: nei dialoghi Brace, Nerea, Silvana, Aurea, Grifo e gli eroi delle buste (Kaori ecc.) parlano con il ritratto dell'illustrazione (`pt_<id>.jpg`) invece dello sprite ritagliato `dlg_`, come le reclute; lo sprite resta solo se manca il ritratto.
- 17/12: (da meccaniche) i capitoli bonus fai da te hanno storia e dialoghi scritti da Enrico in `bonus/<nome>/capitolo.txt` (formato in `bonus/_esempio`).
- 18/12: Rubina, la Dama dei Dadi (giullare originale ispirata ad Arlecchino della commedia dell'arte, Ladro): dialogo di benvenuto al tavolo, battute quando mangia una pedina, dialoghi di vittoria e sconfitta (`src/dadi.js`).
- 18/12: **Clelia → Orazio Coclite** (Epoca 9, cap. 20; id interno resta `clelia` per salvataggi e immagini): le immagini lo ritraevano già come uomo con un occhio sfregiato, che corrisponde a Coclite «il guercio». Riscritti sinossi, livello del guado, battuta contro la guardia e contro Cornelia, 3 ricordi e frase d'ingresso; abilità «Il ponte Sublicio». Le battute da compagno nei capitoli successivi erano già neutre.
- 18/12: niente spoiler: nel menu Trama la sinossi di un capitolo si vede solo a capitolo completato; la notizia sulle nuove reclute non fa più i nomi.
- 22/12: Budai e Splendore, il teatrino (BUDAI_TALK in dragon.js): 26 camei dal cap. 14 al 103 (dopo la tappa 2 nei capitoli pari, 5 nei dispari). Splendore lo vede come rivale, Budai è sereno; arco: dalla rivalità all'amicizia ammessa (e negata) nel cap. 103.
- 23/12: progettata la modalità «La Nave dell'Avventura» (spin-off nel passato del Collezionista): vedi design/nave.md.
- 28/12/2026: Porta degli Inferi con le guide (src/inferi.js): Virgilio, Dante, Caronte e una battuta del Gufo Lumen. Presentazione al primo ingresso, battuta settimanale sul boss, avviso per Difficile, due battute per cerchio (una volta a settimana per piano), frasi nella schermata di fine. Piani rinominati Antinferno → Cocito; iscrizione sulla porta. Citazioni dall'Inferno (III 9, III 95, XXVI 119, III 51, XXXIV 139).
- 28/12/2026: menu Battaglia con le guide (src/viaggi.js): Phileas Fogg e Passepartout (Verne, pubblico dominio). Presentazione al primo ingresso, scheda di ogni mondo bonus alla prima apertura (dove siamo + come si recluta), congedo a mondo completato; carte Speciali «Viaggiatori» (via_<k>_carta.jpg). Inferi: sfondi di battaglia per piano bg_inf_<N>.jpg (prompt in design/prompt-inferi-sfondi-perchance.txt), attivi appena caricati.
- 29/12/2026: guide del menu Eventi (src/tempo.js): Kairos e Kronos. Presentazione al primo ingresso (con l'epigramma di Posidippo su Kairos), annuncio di Kairos all'inizio di ogni edizione di un evento, avviso di Kronos nell'ultima settimana; carte Speciali «Signori del Tempo».
- 30/12/2026 · Arena: guide Milone di Crotone e Cinisca di Sparta, testi in src/arena_dati.js (presentazione, prima volta per modalità, frasi del giorno, fine partita).

- 30/12/2026 · Splendore: le frasi del desiderio esistevano solo per i capitoli 1-11 (e 4-11 parlavano dei mondi della v1). Ora frasi generiche a rotazione; testi per capitolo da generare con design/prompt-splendore-gemini.txt, poi in DRAGON_WISH con DRAGON_NEW=1.
- 30/12/2026 · «La Neve di Madripoor» nascosta (Nascosto: sì), niente cancellato; i progressi di chi l'aveva giocata restano in S.nasc.
- 30/12/2026 · Splendore: anche la frase d'apertura delle sette stelle cambia a ogni capitolo (DRAGON_INTROS, 11 varianti; la prima volta resta quella che spiega la regola).
- 30/12/2026 · Splendore: 202 battute proprie per i capitoli 4-104 (testi Gemini scelti da Enrico, 9 correzioni di italiano) nella scena delle sette stelle.
- 30/12/2026 · Menu Trama: in ogni capitolo «Splendore · Le sette stelle» per rivedere la scena (senza nuovo desiderio); dopo una scena si torna al capitolo da cui si era partiti.
- 30/12/2026 · Nuovo gioco del Casinò: Il Prato dei Goblin (poi rifatto come La Cripta dei Golem), con Primula, il Set del Prato in Fiore, missioni, traguardo «Pollice verde», negozio e busta del Casinò.
- 30/12/2026 · Il Prato dei Goblin diventa **La Cripta dei Golem** (`src/cripta.js`, `design/cripta.md`): lastre di rune, Pietre, golem, torce, cerchio magico; Ossidiana al posto di Primula, Set della Runa Desta, traguardo «Passo di piuma».
- 31/12/2026 · 24 brevi scene di Affinità tra coppie (`AF_SC`, `AF_SCE` in `src/affinita.js`): frasi senza genere, valide per qualunque coppia; 4 sono per chi viene dalla stessa epoca.
- 01/01/2027 · **Coppia fissa: Sir Bramante e Nausicaa** (decisione di Enrico). Lui si incontra nel capitolo 1 (scena ripristinata: il prologo l'aveva cancellata), lei nell'11. Colpo di fulmine (11-3), partono insieme (11-7), lui confessa che nessuno l'ha mai nominato cavaliere (14-6), lei lo nomina e si baciano (18-5). Poi sempre insieme: 20, 31, 37, 42, 54, 57, 65, 71, 87, 100, 104. Testi in `CP_STO` (`src/coppie.js`). **Regola per i dialoghi futuri**: dove c'è uno di solito c'è l'altra; dal 18 si danno del tu e si chiamano «cara», «amore mio»; tono tenero e buffo, lui fanfarone, lei ironica e calma; tormentone: «È la ruggine» quando si commuove. Questo sostituisce la «morte eroica» di Bramante della bibbia.
- 02/01/2027: le 99 reclute di epoche e filler parlano dopo il boss (`src/reclute_voci.js`): se le stelle del capitolo non bastano suggeriscono di vincere altre sfide, altrimenti si uniscono. Il numero di stelle non va scritto da nessuna parte. Chi non si è unito non parla nei capitoli successivi.
- 02/01/2027 · Inferi: battute di Dante e Virgilio per le pause tra un piano e l'altro (`infSayRun`), presentazione aggiornata alle nuove regole, tolta la frase di ritirata.
