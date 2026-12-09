# Area 3 — Meccaniche

Come funziona il gioco: battaglia, classi, progressione, equipaggiamento, economia, eventi, salvataggi.

## File di questa area
- `src/game.js`: dati di base.
  - `HEROES`, `EL`/`CLS`, oggetti (`GWORLD`, `ITEMS`), nemici (`EN`), livelli (`STAGES`).
  - Salvataggio: `load`, `save`, migrazioni. Calcolo delle statistiche (`stats`).
  - Menu e schermate.
- `src/battle.js`: motore della battaglia.
  - Griglia di gemme, catene, abilità, ondate, nemici, `finish`.
  - Loop a passo fisso: `loop` e `FSTEP`.
- `src/gear.js`: equipaggiamento, poteri delle armi rare (`WABIL`), set (`SETB`, `SETAB`), completi per classe.
- `src/evo.js`: evoluzioni e valore degli oggetti.
- `src/energy.js`: energia.
- `src/daily.js`: missioni giornaliere.
- `src/hell.js`: Porta degli Inferi.
- `src/supreme.js`: Suprema.
- `src/dragon.js`: desideri del drago.
- `src/diamonds.js`, `src/variant.js`, `src/cards.js`: valute, carte e album.
- `src/balance.js`, `src/curves.json`, `tools/sim/`: bilanciamento e simulazioni.
- Test: `tools/test/` (lanciare `tools/test/run.sh`).

## Stato attuale (bibbia)
- **Battaglia:**
  - griglia di 32 gemme esagonali a 4 colori, catene di almeno 3 gemme dello stesso colore;
  - blocchi abilità (spada, bomba, frecce, pozione), gemma arcobaleno;
  - ostacoli dal capitolo 4: gemme bloccate, a tempo, barriere;
  - la squadra ha una vita comune;
  - i nemici attaccano a turni (contatore);
  - ogni nemico può avere una debolezza a un colore (`weak`): il danno di quel colore vale ×1,5. Ogni mondo ha una debolezza principale (`wk`) e una seconda presa da `NX_EL`.
  - `ensureMove` garantisce sempre una mossa.
- **Classi e colori:** Guerriero rosso (fuoco), Mago blu (acqua), Arciere verde (terra), Ladro giallo (luce). Il colore deriva sempre dalla classe (`CLS_EL`).
- **Eroi:** 4 iniziali, 9 reclute (una per mondo, servono stelle), 1 ospite (Grifo).
  - **Rarità delle carte (dic 2026)**: eroi, reclute, Varianti e oggetti partono da Comune. Due carte uguali della stessa rarità si fondono nella successiva: C (grigio) → NC (verde) → R (blu) → SR (arancio) → UR (viola) → M (rosso) → L (oro) → LMAX (arcobaleno); stelle da 1 a 8. Ogni rarità: statistiche ×1 / 1,15 / 1,32 / 1,52 / 1,75 / 2,05 / 2,45 / 3,2, tetto livello 30 / 35 / 40 / 45 / 50 / 55 / 60 / 70, costo della fusione 500 / 1.500 / 4.000 / 12.000 / 35.000 / 100.000 / 300.000 oro. Mossa Suprema da SR. La Variante è una linea a parte (si fonde solo con Varianti), resta il suo +35%. Oggetti: stessa scala (x.s 0-7), statistiche ×1 … ×5,2.
  - Carta personaggio: bordo neon, sigla in alto a sinistra, esagono della classe in basso a sinistra (pugnale, spada, goccia, arco), 8 pallini degli oggetti col colore della classe dell'oggetto, gemma dell'elemento accanto al nome, stelle della rarità.
  - Messe da parte: vecchia evoluzione in 6 gradi (con effetti carta), Immersiva e Corona (non escono più dalle buste; le copie possedute sono state convertite in Comuni). Suprema invariata.
- **Equipaggiamento:**
  - 22 oggetti per mondo, 242 in totale.
  - Ogni mondo ha un completo base e uno raro, ognuno assegnato a una classe che ruota: `setCls`.
  - Ogni completo ha 4 armi (una per classe) e 7 pezzi d'armatura.
  - Un pezzo di un'altra classe vale la metà e non attiva poteri né bonus del set.
  - Bonus del set: 3 pezzi difesa +3%, 5 pezzi critico +6%, 8 pezzi potere del set.
- **Progressione:** 104 capitoli da 7 livelli (prologo 1-3, epoche e filler 4-104), 3 stelle per livello, energia per giocare (3-5 a livello, rimborso in caso di sconfitta; massimo 60, 1 ogni 5 minuti).
- **Bilanciamento (dic 2026):** un solo modello `PW` (game.js) descrive la squadra prevista a ogni punto della storia (storia completa in circa 3 mesi, sessioni di oltre un'ora); da lì nemici (`epBal`), set dei capitoli (`pwSet`), oro (`pwGold`), copie per le fusioni (`cpTot`/`cpNeed`) e mondi bonus (`BONUS_AT`). Livelli normali facili, boss come muro. Verifiche: `tools/sim/bal_capitoli.py` (battaglie con i bot) e `tools/sim/campagna_economia.py` (progressione e oro senza battaglie).
- **Economia:** oro, diamanti, chiavi e clessidre. Tutto si ottiene solo giocando: non ci sono acquisti con soldi veri. Buste delle carte, desideri del drago, missioni giornaliere.
- **Porta degli Inferi:**
  - torre settimanale di 10 piani (2/3/4 ondate);
  - la vita si conserva con +20% tra un piano e l'altro;
  - se perdi o ti fermi, si ricomincia dal piano 1; 6 di energia per corsa;
  - oro a ogni piano, premi del record ai piani 3/5/7/9, Variante 1 al piano 10.
- **Salvataggio:** `localStorage`, chiave `valle-lucciole-v1`, versione `v:1`, migrazioni a flag (`it2`, `it3`, `st7`).

## Regole dell'area
- Ogni modifica ai dati salvati richiede una migrazione testata su un salvataggio vecchio.
- Il bilanciamento si verifica con `tools/sim/` e con i test prima di pubblicare.
- Una sconfitta non deve punire due volte: per questo c'è il rimborso dell'energia (`linee-guida.md`, ambito 4).
- Per probabilità, ricompense ed eventi si seguono le regole dell'ambito 4 di `linee-guida.md`. Diventano obbligatorie se un giorno si aggiungono acquisti veri.

## Backlog (dalla checklist delle linee guida)
- [x] **Bilanciamento del filone v2:** fatto il 2026-12-09 (modello PW, vedi Registro). Da rivedere giocando: oro in eccesso a metà e fine storia se non si compra in Bottega.
- [ ] **Bilancia Libertà↔Custodia:** nei dilemmi non di svolta si muove solo verso la Libertà; va resa simmetrica (opzioni di custodia a −1), altrimenti La Teca e la Nuova Collezionista diventano quasi irraggiungibili.
- [ ] **Critico: salvataggio corrotto.** Se il JSON salvato non si legge, `load()` riparte da zero e al primo `save()` cancella i progressi. Serve una copia di riserva (es. chiave `…-bak`) e il recupero da quella.
- [ ] **Errori di salvataggio silenziosi:** `save()` ignora gli errori (es. memoria piena). Va avvisato il giocatore.
- [ ] **Cancellazione dopo 7 giorni su Safari:** Safari cancella i dati dei siti non aperti da 7 giorni, mentre le app aggiunte alla schermata Home sono più protette. Servono:
  - un invito ad aggiungere il gioco alla Home;
  - `navigator.storage.persist()`;
  - un'esportazione/importazione del salvataggio (codice da copiare).
- [ ] Gestore globale degli errori (`window.onerror`): mostra un messaggio invece di bloccare il gioco.
- [ ] **Inferi:** valutare un piccolo premio di consolazione per chi arriva lontano senza finire, e controllare che il piano 10 sia superabile in una settimana da un giocatore gratuito bravo (*"premio raggiungibile"*, ambito 4).
- [ ] Misurare, per ogni livello, quanti tentativi servono (simulazioni) e rendere la difficoltà a dente di sega: un livello facile dopo ogni boss.
- [ ] Probabilità delle buste e dei desideri: mostrarle nel gioco (trasparenza) e valutare una protezione contro le serie sfortunate (pity).
- [ ] **Storia ramificata (dalla bibbia):** variabili di affinità, segnalini e bilancia Libertà↔Custodia nel salvataggio, con migrazione. Le scelte sono definitive, non si ricarica un capitolo.
- [x] **Nuovo ciclo:** fatto il 2026-12-08 (vedi Registro). Da valutare giocando: il +15% di forza dei nemici a ciclo e il +25% di oro ed esperienza.
- [ ] **Menu Trama** sbloccato solo giocando; un personaggio morto non si può usare in Storia ma resta usabile nelle altre modalità.
- [ ] **Budai, il Monaco Ridente:** guida spirituale del filone storico, con un ruolo di gioco marcato come il drago Splendore (es. «illuminazioni» o benedizioni periodiche). Da progettare insieme all'area Storia.
- [ ] Revisione completa del codice rispetto all'ambito 1 di `linee-guida.md`.

- [ ] **Equipaggiamento negli altri canali:** Drago dei desideri, Porta degli Inferi, offerte in diamanti e buste danno ancora solo oggetti dei mondi 1-11; da collegare ai set dei capitoli (i set dei capitoli non sono nelle buste).
- [ ] **Bilanciamento dei set** (verso la fine): statistiche (oggi da mondo 3 a mondo 11 lungo i capitoli 4-104), moltiplicatori di rarità (1 / 1,3 / 1,6 / 1,95), probabilità di bottino, abilità dei Leggendari.
- [ ] **Mondi bonus:** difficoltà e premi (oggi quelli della v1, capitoli 4-11) da ricalibrare insieme al resto.

- [ ] **Suprema delle reclute della storia:** le 97 reclute nuove non hanno ancora una Mossa Suprema (`SUP` in supreme.js, ognuna va programmata); oggi la Suprema non compare.
- [ ] **Bilanciamento delle reclute** (verso la fine): rarità per fascia di capitolo, scelta di abilità e passive, livello d'ingresso (oggi = media della squadra). Variante 1 esclusa finché non c'è la grafica.

## Registro
- 2026-12-08 (v2): finale. `finaleKey()` in epoche.js, scena finale aggiunta al post dell'ultimo livello di Vespero, riquadro dell'epilogo dopo il risultato. Backlog: il Nuovo ciclo (ricominciare la storia con `nuovo_ciclo` = sì e difficoltà sul livello del giocatore).
- 2026-12-08 (v2): nuove condizioni `{aureaIn:1}` e `{aff:[a,b],min:n}` in `stoIf`.
- 2026-12-08 (v2): le opzioni dei dilemmi possono impostare più segnalini (`set`). Il capitolo ha `endSet` condizionato e `dies` con condizione (`{id,c}`). Le battute del post condizionate sulla scelta vanno messe nell'`after` della scelta, perché il post viene recitato prima del dilemma.
- 2026-12-08 (v2): con `lumen_perdonato` = no spariscono le battute di Lumen senza condizione dopo l'epoca 36.
- 2026-12-08 (v2): morti. Campo `dies` nel capitolo: a fine capitolo imposta `morto_<id>` = numero del capitolo. Dai capitoli successivi le battute del morto spariscono, `recruited()` diventa falso e la carta esce dalla squadra della storia.
- 2026-12-08 (v2): `choice0lv` sceglie il livello del secondo dilemma di un capitolo (l'epoca 30 usa il livello 3).
- 2026-12-08 (v2): le condizioni delle battute accettano `{all:[...]}` e `{any:[...]}` (parser: «e», «o», «≠»). `choice0` di un capitolo va sul primo livello e ha una `cond`; le battute `after` di un dilemma si recitano subito dopo la scelta. Con `aurea_rientrata` Aurea torna in squadra.
- 2026-12-08 (v2): se Aurea viene cacciata (`aurea_cacciata`), nella storia non parla e non combatte più (la squadra scende a 3) finché `aurea_rientrata` non la riporta, epoca 20. Le battute casuali in battaglia ora reggono anche squadre da meno di 4.
- 2026-12-08 (v2): `src/epoche.js` monta il filone principale (epoche 7 livelli, filler 5) al posto dei mondi della v1, che sono tolti dalla storia (riservati alla sezione Bonus). Le funzioni che davano per scontati 7 livelli usano ora `lastOf(c)`. Le reclute delle epoche entrano come compagni di viaggio (`S.sto.rec`) e sbloccano le battute «se presente»; diventeranno carte giocabili quando ci saranno le illustrazioni.
- 2026-12-08: corretto «Azzera progressi». Il salvataggio nuovo non aveva l'elenco dei dialoghi visti, quindi il primo livello non partiva. Ora l'azzeramento ricarica la pagina.
- 2026-12-08: sistema della storia ramificata (`src/scelte.js`): stato `S.sto` (segnalini, affinità, bilancia, dilemmi fatti), battute con condizione, schermata dei dilemmi con penalità automatica di affinità, menu Trama nella barra laterale, Ricordi nella scheda delle eroine, ostacoli del tutorial nei livelli 2-1, 2-2, 2-3, 3-4, 3-6, 3-7.
- 2026-12-08: mappa: non compare più il «Capitolo G/H» dopo Ospiti o Inferi; dopo un livello la mappa torna sul capitolo appena giocato invece che sull'ultimo aperto (test `tools/test/mappa.py`).
- 2026-12-08: test automatici spostati in `tools/test/`.
- 2026-12-03: completi per classe; Porta degli Inferi; colori legati alla classe.
- 2026-12-08 (v2): **Nuovo ciclo** (fondo di epoche.js). Pulsante nel riquadro del finale e nel menu Trama, con conferma. `startCycle()` azzera stelle, dialoghi visti e `S.sto` dei capitoli della storia (ch ≤ 104), tiene le reclute (`S.sto.rec`), segna i capitoli letti in `S.pastCh` (Trama, Ricordi, Porta degli Inferi restano aperti), incrementa `S.ciclo` e mette `nuovo_ciclo=true`. Galleria dei finali in `S.finaliVisti`. Difficoltà: `S.cpow[ch]` registra la forza della squadra (attacco e vita totali) alla prima vittoria di ogni capitolo nel ciclo I; nei cicli successivi `loadWave` moltiplica vita dei nemici per attacco squadra / riferimento e attacco dei nemici per vita squadra / riferimento (mai sotto 1, mai sopra la difficoltà del capitolo più alto finito), poi per 1+0,15·(ciclo−1). Senza riferimento entro 5 capitoli (salvataggi vecchi) vale solo l'aumento del ciclo. Oro ed esperienza della storia ×(1+0,25·(ciclo−1)); etichetta «· Ciclo II» sui capitoli.
- 2026-12-08 (v2): **set di armature per classe.** Ogni set è di una sola classe (colore fisso: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo) e ha una sola arma, quella della classe. Mondi 1-11: tolte le 3 armi di troppo da ogni set (176 oggetti invece di 242); `migSetCls()` (flag `S.it4`) converte le armi tolte nell'arma della stessa classe più vicina, anche nella collezione. Il bonus di set conta per chiave di set (`it.set`), non più per mondo. **Nuovo `src/sets.js`** (inserito in game.js al posto di `/*@SETS*/`): 4 set per capitolo 4-104 (404 set, 3232 oggetti, id 20000+c·40+classe·10+slot), rarità Comune/Raro/Epico/Leggendario ruotate tra le classi (`setTierOf`). Bottino dei capitoli dai loro set (normali 70/22/7/1, boss 0/55/33/12); negozio con il set Comune degli ultimi 3 capitoli; album con i capitoli raggiunti. Lista per la grafica: `design/set-armature.md` (`tools/gear/lista_set.py`).
- 2026-12-08 (v2): **mondi bonus nel menu Battaglia.** I mondi della v1 (ex capitoli 4-11) tornano come `B4`…`B11` (id `B4-1`…, `world:'bonus'`, oggetti del loro mondo con `dw`), con dialoghi e reclute (Cesare, Cleopatra, Elena, Tomoe, Kaori, Rancore, Vipra, IX-9, servono 10★). Tana del Tasso di Grifo: 7 livelli (`G-1`…`G-6` + `ev-grifo`). Menu Battaglia = elenco dei 9 mondi, si aprono dopo il capitolo 3; la mappa (`renderMap`) usa `BCH` per i mondi bonus (`openBonusMap`). Corretto anche il boss della Porta degli Inferi per i capitoli con meno di 7 livelli (`lastOf`).
- 2026-12-08 (v2): **reclute della storia giocabili.** Nuovo `src/reclute.js` (inserito in game.js al posto di `/*@RECLUTE*/`): 97 personaggi nuovi, uno per capitolo (Elena di Troia e Giulio Cesare esistevano già e ora si reclutano anche nella storia con `join2`). Classi bilanciate 25/25/25/24 contando anche Elena e Cesare, colore = classe; rarità per fascia (cap. 4-33 Argento, 34-69 Oro, 70-103 Platino); abilità e passive tra quelle già programmate, con nome proprio. Entrano in squadra vincendo il boss del loro capitolo (need 0), senza dialogo di reclutamento (c'è già nella storia). Esclusi dalle buste, dalle Varianti 1 e dal calcolo di difficoltà di `balance.js`. Carta e chibi segnaposto (medaglione nel colore della classe). `EP_SPK` spostato da epoche.js a reclute.js.
- 2026-12-08 (v2): classi delle reclute delle epoche allineate alla tabella di `design/epoche.md` (13 G, 13 M, 11 A, 13 L); i filler pareggiano il totale a 25/25/25/24. Elena di Troia e Giulio Cesare della storia sono personaggi nuovi (`elena2`, `cesare2`), separati da quelli dei mondi bonus come chiede la bibbia: 99 reclute giocabili.
- 2026-12-09 (v2, da sessione Grafica): **Suprema e Variante 1 delle reclute** collegate per chi ha la grafica (`RC_ART` con `sup:1`/`v1:1`: Uomo di Cro-Magnon, Iska, Donna di Çatalhöyük, Selvaggia). Suprema: Caccia del Branco (3 catene da 6+, sei dardi ATK ×2,4), Nube di Brace (3 abilità, tutti ATK ×3 e +1 turno di attesa), Festa del Raccolto (4 colpi subiti, cura 20% + 5% per 3 turni), Pugno della Foresta (sotto il 40% di vita, ATK ×9 e +30% danni per 2 turni). Variante 1: carta nell'Album, chibi `spr_rc_<id>_v1.webp`. Da bilanciare a fine lavoro.
- 2026-12-09 (v2, da sessione Grafica): Suprema di Enheduanna «Inno alla Luna» (15 gemme blu, tutti ATK ×4 e cura 10%), Variante 1 attiva. Da bilanciare.
- 2026-12-09 (v2, da sessione Grafica): Suprema di Gilgamesh «Colpo di Uruk» (4 colpi subiti, tutti ATK ×5, +30% danni 2 turni) e di Axotas «Salto del Toro» (3 catene da 6+, ATK ×7 al bersaglio, +1 turno di attesa ai nemici). Da bilanciare.

- 2026-12-09 (v2): **nuovo sistema di rarità e fusione** (C → LMAX) per eroi, reclute, Varianti e oggetti; nuova carta personaggio neon; tetto di livello per rarità (curve estese a 70); migrazione dei salvataggi (`S.rk2`: evoluzione E2…E7 → NC…L, copie Immersiva/Corona → Comuni). Da fare: sistema di acquisizione delle carte e bilanciamento dei costi.
- 2026-12-09 (v2): **ricarica energia con diamanti senza limite**: +30 ⚡ a 10 💎, il prezzo raddoppia a ogni acquisto (10, 20, 40, 80…), torna a 10 ogni giorno; bloccata quando l'energia è già a 99.
- 2026-12-09 (v2): fusione più chiara e più economica: eroi 100 / 300 / 1.000 / 3.000 / 10.000 / 30.000 / 100.000 oro; oggetti 50 … 50.000 × grado. Se manca l'oro il tasto lo dice («mancano N oro»); la coppia pronta lampeggia. Dopo buste e battaglie compare l'offerta «Fondi 2 carte…». Le reclute escono anche dalle buste (una volta reclutate). Corretto un bug che a ogni ricarica ridava una copia Comune a chi aveva già fuso tutte le Comuni.
- 2026-12-09 (v2): **missioni giornaliere** (`src/missioni.js`, inserito nel blocco di gioco prima di `show('home')` da build.py): 10 missioni al giorno pescate da 21 tipi (sempre «Entra nel gioco»), ognuna con un piccolo premio (energia, oro, diamanti, clessidre); 5 forzieri a 2/3/5/6/8 missioni completate (legno, bronzo, argento, oro, leggendario) con oro, energia, diamanti, oggetti, carte personaggio e clessidre; 1 cambio missione gratis al giorno; si rinnovano a mezzanotte. Sostituiscono le vecchie «3 su 5» di buste e premi di accesso. Tasto «Missioni» del menu (puntino rosso se c'è qualcosa da ritirare); le stelle dei capitoli restano raggiungibili da lì. Premi da bilanciare.
- 2026-12-09 (v2): **Porta degli Inferi ribilanciata**: 16 ondate invece di 30 (1 ondata nei piani 1-4, 2 nei piani 5-10); vita e attacco dei nemici calcolati sulla squadra schierata (attacco medio e vita totale con equipaggiamento), attacco ×2,3 al piano 1 fino a ×4,55 al piano 10, cura tra i piani +10% (era +20%). Simulazione con bot attento e squadra senza equipaggiamento: arriva al piano 8-9 sia al capitolo 5 sia all'8. Premio del piano 9: carta di un'eroina + 100 💎 (la Corona è messa da parte).
- 2026-12-09 (v2): **livello giocatore** (`src/giocatore.js`): tetto di allenamento delle eroine = minimo tra rarità della carta e livello giocatore (l'esperienza in eccesso resta in serbo fino a 3 livelli). PE da: nemico 2, élite 6, boss 20, livello vinto 10, piano Inferi 5+2×piano, busta 5, accesso 10, missione 3, forzieri 10-50, fusioni 5-320 (oggetti metà). PE per livello 12+4L+0,15L², massimo 200. Premi a ogni livello (oro ed energia; ogni 3 diamanti, ogni 4 clessidre, ogni 5 carte personaggio e equipaggiamento, ogni 10 premio grande). Migrazione: si parte dal livello della propria eroina più alta. Badge nel menu principale con barra PE e scheda dei prossimi premi.
- 2026-12-09 (v2): corretto: dopo aver giocato un mondo bonus, «Missione» e «Mappa» riaprivano il mondo bonus invece della storia (pickCurrent ora considera solo i capitoli della storia).
- 2026-12-09 (v2): missioni giornaliere triplicate: 30 al giorno (mazzo di 59: 19 tipi in 3 gradi con obiettivo ×1/×2/×3 più 2 singole), forzieri a 6/9/15/18/24 missioni, tutti i premi ×3 (missioni e forzieri: fino a 6 carte personaggio, 150 💎 e 3 oggetti nel forziere leggendario). Le missioni dello stesso tipo avanzano insieme. Nuovo tasto «Ritira tutti i premi».
- 2026-12-09 (v2): **traguardi** (`src/traguardi.js`): 18 traguardi (vittorie, nemici, boss, 3 stelle, abilità, punti deboli, catene da 6, Mosse Supreme, buste, fusioni, oro ed energia spesi, missioni, Inferi, livello giocatore, album, squadra, somma rarità) con 8 gradi ciascuno nei colori delle rarità (C…LMAX); badge esagonale colorato dal grado raggiunto, barra con numero di avanzamento, premio da ritirare a ogni grado (da 10 💎 + oro fino a 300 💎, 4 carte, oggetto leggendario e clessidre). Tasto 🏆 accanto al livello giocatore (puntino rosso se c'è da ritirare). Contatori a vita in `S.tg`; per chi ha già giocato si partono vittorie, 3 stelle e boss dai salvataggi.
- 2026-12-09 (v2): **tutti i capitoli a 7 livelli**: ai 50 filler (5 livelli) si aggiungono 2 livelli prima del boss («l'agguato lungo la strada», «l'ultima difesa», 3 ondate, difficoltà crescente come gli altri); il boss resta il livello più duro. Ogni livello di epoche e filler ora ha il suo obiettivo (`stObj`), quindi 3 obiettivi veri per livello (vittoria, mosse, obiettivo): prima la terza stella era automatica. Il drago appare con tutte le 21 stelle del capitolo. Migrazione `S.fl7`: nei salvataggi il boss dei filler passa da c-5 a c-7 (stelle, dialoghi visti, maestria).
- 2026-12-09: Mossa Suprema sbloccata dalla rarità SR (supOk usa hrk(h)>=3) invece che da Evoluzione 4 / rarità Oro-Platino.
- 2026-12-09: menu principale, «Pietre N / 3» diventa «Frammenti N / 104»: un frammento della Pietra Madre per ogni capitolo completato (tutti i capitoli della storia, epoche e filler compresi).
- 2026-12-09: **Ribilanciamento, tappa 1 (modello di potenza)**. Nuovo modello `PW` in game.js: per ogni punto della storia indica livello degli eroi (14 al cap. 4 → 68 al cap. 104), rarità media dei titolari (SR al cap. 15, UR 30, M 50, L 75, LMAX 100), rango medio degli oggetti e quota degli oggetti sulla forza (dal 15% al 50% entro il cap. 15). Rarità allargata: statistiche ×1 / 1,15 / 1,32 / 1,52 / 1,75 / 2,05 / 2,45 / 3,2. I set dei capitoli prendono le statistiche dal modello (`pwSet`). I nemici dei capitoli 4-104 si costruiscono dalla squadra di riferimento (`epBal` in balance.js, parametri `EPB`): crescita complessiva ×26 in attacco e ×15 in vita invece di ×6000. Tarato con i bot (`tools/sim/bal_capitoli.py CAPITOLI N LIVELLI SCARTO`): livelli normali vinti quasi sempre anche dal bot distratto; boss vinti dal bot bravo con la squadra in linea con il 15-75% di vita, spesso persi due capitoli indietro. Esperienza della prima vittoria = 75% della crescita prevista. Cicli: `cycleK` usa il modello al posto di 1,09/1,07.
- 2026-12-09: **Ribilanciamento, tappa 2 (copie e rarità)**. Copie per le fusioni legate al modello: `cpTot(x)` = copie che la squadra dovrebbe avere (4 × 2^rarità prevista), `cpNeed(x)` = copie che servono per capitolo. Prime vittorie dei livelli (capitoli 4-104): 60% del fabbisogno, distribuito in modo regolare; ripetizioni: probabilità 2% × fabbisogno (max 60%); prologo: 50% alla prima vittoria, 10% alle ripetizioni. Le copie vanno al titolare più indietro (`cpGive`, conta il valore di tutte le sue copie). Forzieri d'argento e leggendario: 10% e 20% del fabbisogno di un capitolo (`k:'copy'`). Inferi: copie ai record della settimana ai piani 4, 7 e 10. Oggetti: bottino nell'85% delle vittorie (prima 60%) nei capitoli 4-104; rango medio previsto degli oggetti ridotto a 0,5 / 1 / 1,5 / 2 (cap. 20 / 50 / 80 / 104) e statistiche dei set ricalcolate di conseguenza.
- 2026-12-09: **Ribilanciamento, tappa 3 (economia ed energia)**. Oro dei livelli dei capitoli 4-104 da `pwGold(c)` = 1.500 × 7^((c-4)/100): 1.500 al cap. 4, 10.500 al 104 (+8% a livello, boss ×2). Prezzi della Bottega per i set dei capitoli: multipli dell'oro di un livello (×1 / 2,5 / 5 / 10 per rarità, arma ×2). Fusione dei personaggi: 200 / 500 / 1.500 / 4.000 / 12.000 / 35.000 / 100.000 (circa 300.000 per portare un eroe a LMAX, un terzo delle entrate previste). Addestramento oltre il livello 14 in proporzione all'oro del capitolo (prima arrivava a 1,1 milioni a livello). `goldRef` (missioni, premi) segue il capitolo raggiunto. Inferi: oro del piano = oro di un livello × (0,3 + 0,1 × piano). Energia: massimo 60, 1 ogni 5 minuti (288 al giorno), ricarica con diamanti +60, tetto premi 150.
- 2026-12-09: **Ribilanciamento, tappa 4**. Mondi bonus e Tana del Tasso costruiti dal modello come punti della storia (`BONUS_AT`: Tana ≈ cap. 6, Roma 8, Egitto 16, Grecia 24, Giappone 34, Hoshizora 46, Eroi 60, Neon 76, Aurora 95), con oro ed esperienza coerenti. Livello giocatore: curva 12 + 4L + 0,1L², esperienza dalle battaglie × (1 + capitolo/80). Copie del prologo: 25% alla prima vittoria, 5% alle ripetizioni; nei forzieri, se il fabbisogno è sotto 0,75 copie, al posto della copia arriva una carta personaggio. Fusioni ×3 (500 … 300.000) e addestramento a 2,5 × oro del livello. Simulazione della campagna (`campagna_economia.py`, 18 vittorie al giorno, 10 ripetizioni a capitolo): storia finita in 97 giorni; titolari NC al cap. 4, R all'8, SR al 15, UR al 30, M al 50, L al 75, LMAX al 100 (in linea col modello); livelli 64 contro 68 previsti a fine storia (si recupera con l'addestramento); livello giocatore 55 al cap. 15, 121 al 75, 144 alla fine; oro: 15 milioni guadagnati, 3,6 spesi in fusioni, il resto per Bottega, oggetti e addestramento.
