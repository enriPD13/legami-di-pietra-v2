# Grafiche dei capitoli 4-104: lista completa

> Generata da `tools/grafica/lista_grafiche.py` leggendo i capitoli già scritti (tappe, dialoghi, reclute, boss) e le immagini già presenti in `docs/img/`. Non modificare a mano: rigenera dopo ogni cambio di storia o di immagini.

## Oggi

I capitoli 4-104 usano grafica provvisoria: mappe e sfondi presi dal prologo e dai mondi della v1 con una tinta di colore (`EP_LOOK` in `epoche.js`), nemici riciclati, e per i personaggi nuovi un medaglione con l'iniziale. Le reclute sono già giocabili con carta e chibi segnaposto (medaglione nel colore della classe, `src/reclute.js`); classe, abilità e passiva di ognuna sono nella loro sezione.

## Totale

| Tipo | Quantità | Note |
|---|---|---|
| Mappe dei capitoli | 101 | da 5 a 7 tappe (i nomi sono nella sezione di ogni capitolo), formato delle mappe esistenti (`map_*.jpg`) |
| Sfondi di battaglia | 101 | formato `bg_*.jpg`, la scena sta in alto e le gemme in basso |
| Nemici comuni | 404 | 4 per capitolo, come quelli esistenti: sprite di battaglia `spr_*.webp` rivolto a sinistra + carta del Bestiario `ill_*.jpg` (808 immagini) |
| Boss | 101 | come i boss esistenti: sprite di battaglia `spr_*_b.webp` + carta del Bestiario; il boss è un personaggio della storia, quindi ha anche ritratto e ritaglio (202 immagini di battaglia e Bestiario) |
| Personaggi nuovi da ritrarre | 202 | ritratto `pt_*.jpg` per tutti |
| Ritagli per i dialoghi | 200 | `dlg_*.png` per chi ha almeno 3 battute, reclute e boss |
| Reclute giocabili | 97 | come gli eroi esistenti: carta `hero_*Card.jpg`, chibi `hero_*Chibi.png`, ritratto, ritaglio, Suprema `sup_*.jpg`, Variante 1 carta e chibi: 7 immagini ciascuna (679 in tutto) |
| Set di armature | 404 | 3232 pezzi, lista in `set-armature.md` |
| Illustrazioni dei finali | 5 | una per finale, nel riquadro dell'epilogo (lo sfondo di Vespero è già contato tra gli sfondi) |

**Come ridurre il lavoro:** le coppie epoca/filler con la stessa ambientazione (es. capitoli 68 e 69, Guerra dei Trent'anni) possono condividere mappa e sfondo cambiando tinta; i nemici comuni possono essere 2 nuovi + 2 ricolorati per capitolo; i comprimari con poche battute possono restare con il medaglione.

## Altre grafiche già in backlog (fuori dai capitoli)

- Tana del Tasso: mappa a 7 livelli e sfondo; schede dei mondi bonus nel menu Battaglia.
- Suprema di Grifo, 6 oggetti mancanti del set di Aurora, carte dei mostri del Bestiario, simboli delle gemme per daltonici.

## Capitolo per capitolo

Ogni personaggio compare una volta sola: reclute e boss nel loro capitolo, gli altri nel primo capitolo in cui parlano. "Battute" = righe di dialogo in quel capitolo, utile per decidere le priorità.

### Cap. 4 · Epoca 1 · Paleolitico

- **Mappa** con 7 tappe: Il varco tra i pini ghiacciati → Orme nella brina → L'incontro con il cacciatore delle stelle → Le pietre dipinte della rupe → L'ombra sulla cresta → Il sentiero verso la radura sacra → Lucy, «la Madre di tutti».
- **Sfondo di battaglia:** Sbalzata dal vortice temporale in una valle glaciale e boscosa del Paleolitico, la squadra scopre che il primo frammento di Pietra ha alterato la memoria collettiva di un piccolo clan di cacciatori e raccoglitori.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Uomo di Cro-Magnon | recluta (Arciere, Argento, abilità «Dardi del branco») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Lucy | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 5 · Filler 1 · Stonepunk, umani e dinosauri

- **Mappa** con 5 tappe: Ossa, pulegge e grandi lucertoloni → Il furto della brace rubata → Discussioni attorno alle scorte → Il tamburo di pietra di Brunto → Brunto Pietraccia, capotribù fanfarone.
- **Sfondo di battaglia:** Subito dopo l'Epoca 1, un varco laterale porta la squadra in un mondo stonepunk dove grandi sauri convivono con ingranaggi primitivi in pietra e ossa.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Brunto Pietraccia | boss | 7 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |
| Iska | recluta (Ladro, Argento, abilità «Polvere di brace») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |

### Cap. 6 · Epoca 2 · Rivoluzione Neolitica

- **Mappa** con 7 tappe: Mura di terra e tetti vicini → I campi e il primo raccolto → La custode del focolare neolitico → Il deposito nascosto tra le rocce → L'osservatore tra le mura → Verso il riparo d'alta quota → Ötzi, il custode ossessionato dalle scorte.
- **Sfondo di battaglia:** La squadra giunge in un insediamento neolitico dove nascono le prime case in mattoni crudi, i campi coltivati e i granai comuni.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Donna di Çatalhöyük | recluta (Mago, Argento, abilità «Pane del villaggio») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ötzi | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 7 · Filler 2 · Età dell'Oro e Dea Madre

- **Mappa** con 5 tappe: Frutti d'oro e radici antiche → La ragazza cresciuta dagli spiriti → Il tramonto tra i rami → Le asce contro il tronco sacro → Ruk, il capotribù che vuole abbattere la foresta.
- **Sfondo di battaglia:** In un mondo ideale di frutteti perenni e boschi rigogliosi, Selvaggia, cresciuta dagli spiriti della foresta, vive in armonia con la natura, mentre Ruk, un capotribù posseduto dal frammento, vuole abbattere la foresta per erigere un recinto assoluto e immutabi
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ruk | boss | 6 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |
| Selvaggia | recluta (Guerriero, Argento, abilità «Furia selvaggia») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |

### Cap. 8 · Epoca 3 · Età del Bronzo e scrittura

- **Mappa** con 7 tappe: Mattoni cotti e argilla fresca → Il tempio e i canti di Enheduanna → Il peso della stele → L'archivio delle tavolette → L'ombra tra le colonne → Verso la sala del trono → Hammurabi, il sovrano del codice immutabile.
- **Sfondo di battaglia:** La squadra raggiunge una civiltà mesopotamica dell'Età del Bronzo dove compaiono le prime città murate, le tavolette d'argilla e la scrittura.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Enheduanna | recluta (Mago, Argento, abilità «Inno alla luna») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hammurabi | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 9 · Filler 3 · Sandalpunk mesopotamico

- **Mappa** con 5 tappe: Sabbia, bronzo e ingranaggi del deserto → Il re che cerca l'orizzonte → Il peso di chi non vuoi perdere → Il respiro del Toro Celeste → Ishtar, posseduta dall'orgoglio e dal possesso.
- **Sfondo di battaglia:** In una Mesopotamia fantastica e assolata, animata da congegni in bronzo, sabbia e ingranaggi a sabbia e corda, Gilgamesh affronta l'ossessione di Ishtar, alterata dal frammento che trasforma il suo orgoglio divino e il suo amore possessivo in una furia implaca
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Gilgamesh | recluta (Guerriero, Argento, abilità «Colpo di Uruk») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ishtar | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 10 · Epoca 4 · Minoici e Micenei

- **Mappa** con 7 tappe: Il palazzo di Pilo sul mare → L'astuzia di Axotas → L'altare e il timore di perdere → Archivi e memorie d'argilla → Il Collezionista tra le colonne spezzate → Il cortile verso il santuario interno → Eritha, sacerdotessa di Pilo.
- **Sfondo di battaglia:** La squadra raggiunge il mondo egeo nel periodo dell'eco del crollo minoico, presso il palazzo di Pilo, dove la memoria di antiche grandezze si intreccia con l'incertezza del presente.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Eritha | boss | 7 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |
| Axotas | recluta (Arciere, Argento, abilità «Salto del toro») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |

### Cap. 11 · Filler 4 · Mito egeo

- **Mappa** con 5 tappe: Le onde tra le isole del mito → L'ombra del Cavallo → La voce di Elena → Il varco tra le rocce → Ulisse, dominato dal calcolo possessivo.
- **Sfondo di battaglia:** In un mondo ispirato al mito egeo, tra isole leggendarie e mura antiche, Elena di Troia vive il peso di essere considerata un simbolo conteso più che una persona libera, mentre Ulisse, posseduto dal frammento, trasforma l'astuzia e la strategia in un piano rig
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ulisse | boss | 6 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 12 · Epoca 5 · Età del Ferro, Fenici

- **Mappa** con 7 tappe: Il porto delle navi fenicie → L'arte del ferro e del mare con Hiram I → L'eco di un addio → Rotte e promesse non mantenute → Il Collezionista sul promontorio → Verso la rocca sul mare → Didone, regina tra amore e possesso.
- **Sfondo di battaglia:** La squadra approda sulle rotte commerciali e marittime dell'Età del Ferro legate ai Fenici, tra porti operosi, scambi e navigazione d'altura.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Hiram I | recluta (Guerriero, Argento, abilità «Mura di Tiro») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Didone | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 13 · Filler 5 · Thalassocracy fenicia

- **Mappa** con 5 tappe: Vele sulle acque di corallo → La voce di Tanit sull'onda → Il silenzio tra le vele → Il faro di bronzo → Melqart, dominato dal frammento.
- **Sfondo di battaglia:** In un mondo fantastico dominato dalla talassocrazia fenicia, tra flotte mercantili, isole di corallo e rotte d'alto mare, Tanit e Melqart vivono l'eco del frammento che altera il dominio marittimo e il legame tra forza e protezione.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Tanit | recluta (Mago, Argento, abilità «Marea di Tanit») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Melqart | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 14 · Epoca 6 · Età Assiale

- **Mappa** con 7 tappe: L'entrata comica del Monaco Ridente → L'eco di Kalinga sul fiume → Il messaggio sul rame per Lumen → Le domande di Maitreyi → I pilastri della pace imposta → L'ultima soglia prima del sovrano → Ashoka, il sovrano della pace imposta.
- **Sfondo di battaglia:** L'Età Assiale apre un orizzonte dove il pensiero umano interroga il senso della vita, della pace e del distacco.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Budai, il Monaco Ridente | comprimario | 9 | ritratto, ritaglio per i dialoghi |
| Maitreyi | recluta (Mago, Argento, abilità «Dialogo dell'anima») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ashoka | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 15 · Filler 6 · Wuxia mitologico

- **Mappa** con 5 tappe: Nuvole e ponti sulle cime → Il furto acrobatico del Re Scimmia → Il giardino delle pesche recintate → Le guardie delle vette d'ambra → Xiwangmu, custode posseduta delle pesche.
- **Sfondo di battaglia:** In un mondo wuxia mitologico fatto di vette nebbiose, ponti sospesi e giardini celesti, Sun Wukong, il Re Scimmia, combina guai con spavalderia e agilità, mentre Xiwangmu, alterata dal frammento, custodisce le pesche dell'immortalità con un'ossessione possessi
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Sun Wukong | recluta (Ladro, Argento, abilità «Settantadue trasformazioni») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Xiwangmu | boss | 5 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 16 · Epoca 7 · Grecia di Pericle

- **Mappa** con 7 tappe: Marmi bianchi e voci sull'acropoli → Il peso dei tributi e degli alleati → Il biglietto nella teca vuota → Le parole di Pericle tra i portici → Il giardino delle idee trattenute → Verso l'altura di Aspasia → Aspasia, tra custodia e possesso.
- **Sfondo di battaglia:** La squadra giunge nell'Atene di Pericle, nel pieno della fioritura culturale e civile, dove la bellezza dei monumenti e l'orgoglio della città si intrecciano con le tensioni tra alleati.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Pericle | recluta (Guerriero, Argento, abilità «Lunghe mura») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Aspasia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 17 · Filler 7 · Olimpo e tragedia

- **Mappa** con 5 tappe: Sentieri scoscesi tra le nuvole → Il peso sulle spalle di Eracle → La stanchezza di chi regge il cielo → Le colonne del santuario → Atena, dominata dal controllo rigido.
- **Sfondo di battaglia:** In un mondo ispirato all'Olimpo e alla tragedia greca, tra vette rocciose e altari scoscesi, Eracle porta il peso delle sue fatiche e della stanchezza, mentre Atena, alterata dal frammento, trasforma la saggezza strategica e la custodia in un dominio rigido e 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Eracle | recluta (Guerriero, Argento, abilità «Dodicesima fatica») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Atena | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 18 · Epoca 8 · Alessandro ed Ellenismo

- **Mappa** con 7 tappe: L'eco delle rotte ellenistiche → L'impulso verso l'orizzonte → Il turbamento del gufo → Le mura dell'Epiro nell'immaginario → Il peso del legame materno → L'ultima guardia della rocca → Olimpiade d'Epiro, la madre possessiva.
- **Sfondo di battaglia:** La squadra giunge nell'età ellenistica, segnata dalle grandi conquiste di Alessandro Magno e dall'intreccio di culture lungo le rotte orientali.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Alessandro Magno | recluta (Guerriero, Argento, abilità «Carica di Gaugamela») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Olimpiade d'Epiro | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 19 · Filler 8 · Romanzo di Alessandro

- **Mappa** con 5 tappe: Ai margini del regno leggendario → La sfida di Talestri → Il peso di non saper delegare → Le difese sull'altopiano → Efestione, dominato dalla fedeltà possessiva.
- **Sfondo di battaglia:** In un mondo ispirato al romanzo di Alessandro, tra terre leggendarie e accampamenti ai confini del mito, Talestri, regina delle Amazzoni, sfida con fierezza e orgoglio, mentre Efestione, alterato dal frammento, trasforma la fedeltà e l'amicizia in un legame po
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Talestri | recluta (Arciere, Argento, abilità «Frecce delle Amazzoni») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Efestione | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 20 · Epoca 9 · Repubblica Romana

- **Mappa** con 7 tappe: Le vie della Repubblica → L'ombra del dubbio di Aurea → Il bivio tra clemenza e cautela → Le mura della memoria familiare → Il richiamo del Collezionista → L'ultima soglia prima della matrona → Cornelia, la matrona del controllo rigido.
- **Sfondo di battaglia:** La squadra raggiunge l'epoca della Repubblica Romana, tra istituzioni repubblicane, tensioni politiche e il peso delle scelte di potere.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Cornelia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 21 · Filler 9 · Peplum repubblicano

- **Mappa** con 5 tappe: Sole sull'arena e polvere dorata → L'etichetta smarrita di Gnocco → La scelta libera di Sofonisba → Le difese sull'altura del campo → Duro di Gergovia, il campione possessivo.
- **Sfondo di battaglia:** In un mondo ispirato al peplum repubblicano, tra arene assolate, colonne antiche e campi di battaglia leggendari, Sofonisba sceglie la propria libertà rispetto alla prigionia, mentre Duro di Gergovia, campione gallico alterato dal frammento, trasforma l'orgogl
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Sofonisba | recluta (Ladro, Argento, abilità «Coppa di Cirta») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Duro di Gergovia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 22 · Epoca 10 · Dinastia Qin

- **Mappa** con 7 tappe: Mura e cantieri della Dinastia Qin → La cautela della Vedova Qing → L'oracolo ironico di Splendore → Gnocco e lo sguardo sull'imperatore → Il corridoio verso l'elisir → L'ultima guardia della sala imperiale → Qin Shi Huang, l'imperatore ossessionato dall'immortalità.
- **Sfondo di battaglia:** La squadra raggiunge l'epoca della Dinastia Qin, segnata da grandi opere, unificazione e dalla ricerca dell'immortalità.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Vedova Qing | recluta (Ladro, Argento, abilità «Vele di cinabro») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Qin Shi Huang | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 23 · Filler 10 · Xianxia imperiale

- **Mappa** con 5 tappe: Cascate di giada e nebbie d'altura → I versi silenziosi di Fiocco di Giada → Il legame trattenuto dal dovere → Il vento tra le gole → Spada del Vento, dominato dal possesso trattenuto.
- **Sfondo di battaglia:** In un mondo xianxia imperiale fatto di cascate di giada, spade sospese e vette celesti, Fiocco di Giada, assassina poetessa, unisce grazia e malinconia, mentre Spada del Vento, spadaccino errante alterato dal frammento, trasforma l'erranza e il legame trattenu
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Fiocco di Giada | recluta (Arciere, Argento, abilità «Tempesta di neve») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Spada del Vento | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 24 · Epoca 11 · Pax Romana

- **Mappa** con 7 tappe: Strade dritte e pietre miliari → Il passo misurato di Ottaviano Augusto → L'eco di una promessa taciuta → Giardini chiusi e sguardi attenti → Il messaggio nella nebbia del portico → L'ultima soglia verso l'atrio → Livia Drusilla, la custode dell'ordine immobile.
- **Sfondo di battaglia:** La squadra attraversa il tempo della Pax Romana, un'epoca di strade lastricate, confini presidiati e apparente quiete garantita dal potere imperiale.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ottaviano Augusto | recluta (Guerriero, Argento, abilità «Colpo dell'Imperatore») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Livia Drusilla | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 25 · Filler 11 · Arena gladiatoria

- **Mappa** con 5 tappe: Corridoi di sabbia e ruggiti lontani → Il passo stanco di Tito Callido → Combattere per non perdere → Le sbarre verso il centro della sabbia → Lucilla, dominata dal controllo possessivo.
- **Sfondo di battaglia:** In un mondo ispirato all'arena gladiatoria, tra spalti assolati, sabbia battuta e corridoi d'attesa, Tito Callido, generale caduto e gladiatore, affronta l'ossessione di Lucilla, alterata dal frammento che trasforma il desiderio di custodire il prestigio e il 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Tito Callido | recluta (Guerriero, Argento, abilità «Furia dell'arena») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Lucilla | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 26 · Filler 12 · Tre Regni e Via della Seta

- **Mappa** con 5 tappe: Carovane tra seta e polvere → Il giuramento incrollabile di Guan Yu → Il peso di un debito non detto → Le difese sul passo dei Tre Regni → Diaochan, dominata dal legame possessivo.
- **Sfondo di battaglia:** Giocato subito prima dell'Epoca 12, questo filler porta la squadra lungo le rotte della Via della Seta e dei Tre Regni, dove la lealtà e la fratellanza d'armi sono messe alla prova da tensioni crescenti.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Guan Yu | recluta (Guerriero, Argento, abilità «Lama della luna verde») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Diaochan | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 27 · Epoca 12 · Dinastia Han

- **Mappa** con 7 tappe: Archivi di seta e vie della Dinastia Han → L'orizzonte di Zhang Qian → La ricevuta cade allo scoperto → La crepa dentro la squadra → L'ombra del Collezionista tra le pergamene → L'ultima soglia verso la sala della storica → Ban Zhao, la storica del testo immobile.
- **Sfondo di battaglia:** La squadra raggiunge l'epoca della Dinastia Han, segnata da grandi archivi, scambi lungo le vie imperiali e dalla cura della memoria storica.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ban Zhao | boss | 5 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |
| Zhang Qian | recluta (Arciere, Argento, abilità «Via della Seta») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |

### Cap. 28 · Epoca 13 · Tarda Antichità

- **Mappa** con 7 tappe: Mura antiche e nuova soglia → Lo sguardo di Elena Flavia Giulia → L'unità che pesa → Le guardie del palazzo imperiale → L'eco di una voce lontana → L'ultima soglia verso il trono → Costantino I, l'imperatore dell'unità rigida.
- **Sfondo di battaglia:** La squadra giunge nella Tarda Antichità, tra grandi trasformazioni imperiali, nuove fedi e il peso di un ordine antico che cambia volto.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Elena Flavia Giulia | recluta (Mago, Argento, abilità «Pellegrinaggio») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Costantino I | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 29 · Filler 13 · Dark Antiquity

- **Mappa** con 5 tappe: Nebbie sui confini di pietra → La luce di Ipazia tra i rotoli → Il peso della fiducia e del perdono → Le difese sull'ultimo vallo → Cassio Varo, l'ultimo comandante possessivo.
- **Sfondo di battaglia:** In un mondo di Dark Antiquity, tra rovine crepuscolari, biblioteche antiche e confini incerti, Ipazia cerca di custodire il sapere e la libertà di pensiero, mentre Cassio Varo, ultimo comandante di Britannia alterato dal frammento, trasforma il dovere dell'ult
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ipazia | recluta (Mago, Argento, abilità «Teorema di Alessandria») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Cassio Varo | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 30 · Epoca 14 · Caduta dell'Occidente

- **Mappa** con 7 tappe: Mura stanche e cielo d'occidente → Il passo pragmatico di Odoacre → Il peso di fare da madre → Le guardie della corte di Ravenna → L'eco di una voce lontana → L'ultima soglia verso la sala → Galla Placidia, la custode dell'eredità immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della caduta dell'Impero Romano d'Occidente, tra trasformazioni profonde, trattative politiche e il peso del tramonto di un grande sistema.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Odoacre | recluta (Guerriero, Argento, abilità «Fine dell'Impero») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Galla Placidia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 31 · Filler 14 · Ciclo arturiano

- **Mappa** con 5 tappe: Boschi antichi e brume di cavalleria → Il senso della tavola comune → L'ombra della madre tra i ricordi → Le difese verso la torre → Morgana, dominata dal controllo possessivo.
- **Sfondo di battaglia:** In un mondo ispirato al ciclo arturiano, tra foreste antiche, castelli e legami segnati da segreti e promesse, Re Artù cerca di tenere unita la tavola e il senso di giustizia condivisa, mentre Morgana, alterata dal frammento, trasforma il dolore per ciò che è 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Re Artù | recluta (Guerriero, Argento, abilità «Spada della roccia») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Morgana | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 32 · Epoca 15 · Bisanzio di Giustiniano

- **Mappa** con 7 tappe: Cupole dorate e vie di Costantinopoli → La voce di Teodora per chi è ai margini → La malinconia del Collezionista → Le guardie del palazzo imperiale → L'eco di una voce lontana → L'ultima soglia verso la sala → Giustiniano I, l'imperatore del codice immobile.
- **Sfondo di battaglia:** La squadra giunge nella Bisanzio di Giustiniano, tra cupole scintillanti, codici giuridici e vivaci tensioni civili.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Teodora | recluta (Ladro, Argento, abilità «Porpora imperiale») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Giustiniano I | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 33 · Filler 15 · Bisanzio fantastica

- **Mappa** con 5 tappe: Tessere d'oro e figure in movimento → L'arte viva di Crisanto → Il respiro tra le tessere → Le difese verso l'Ippodromo → Teodata, dominata dal controllo possessivo.
- **Sfondo di battaglia:** In un mondo di Bisanzio fantastica, tra mosaici viventi che si animano sulle pareti, cupole luminose e l'Ippodromo, Crisanto crea mosaici che custodiscono il movimento e il ricordo senza imprigionarlo, mentre Teodata, imperatrice-attrice dell'Ippodromo alterat
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Crisanto | recluta (Arciere, Argento, abilità «Tessere di mosaico») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Teodata | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 34 · Epoca 16 · Espansione islamica

- **Mappa** con 7 tappe: Creste rosse e vento d'Africa → La voce di Dihya tra le dune → Il peso della conquista personale → Le pietre incise della gola → L'eco nella valle del vento → L'accampamento sulle alture → Hassan ibn al-Nu'man, il conquistatore bramoso.
- **Sfondo di battaglia:** La squadra attraversa le colline arse e i passaggi ventosi del Maghreb durante l'espansione islamica.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Dihya «la Kahina» | recluta (Guerriero, Oro, abilità «Ultima resistenza») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hassan ibn al-Nu'man | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 35 · Filler 16 · Epica delle sabbie

- **Mappa** con 5 tappe: Dune calde e canti d'accampamento → La fierezza di Antarah ibn Shaddad → Il coraggio di esporsi → Le tende fortificate del passo → Layla, prigioniera della promessa immobile.
- **Sfondo di battaglia:** In un mondo ispirato all'epica delle sabbie, tra dune dorate, accampamenti nel deserto e canti d'onore, Antarah ibn Shaddad difende la propria dignità e la parola data con forza e poesia, mentre Layla, alterata dal frammento, trasforma il desiderio di custodir
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Antarah ibn Shaddad | recluta (Arciere, Oro, abilità «Versi e frecce») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Layla | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 36 · Epoca 17 · Impero Carolingio

- **Mappa** con 7 tappe: Corti e pergamene dell'impero → La lucidità di Dhuoda → Il peso della regola condivisa → Le scale verso la sala dei capitolari → L'eco tra i pilastri d'ardesia → L'anticamera del trono → Carlo Magno, il sovrano dell'ordine immobile.
- **Sfondo di battaglia:** La squadra giunge nell'Impero Carolingio, tra corti, scrittura e il tentativo di dare legge e coesione a terre diverse.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Dhuoda | recluta (Mago, Oro, abilità «Manuale per il figlio») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Carlo Magno | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 37 · Filler 17 · Ciclo carolingio

- **Mappa** con 5 tappe: Sentieri d'arme e rami fioriti → La fermezza di Bradamante → Il coraggio senza cecità → Le tracce della furia lungo il passo → Orlando furioso, travolto dalla follia d'amore.
- **Sfondo di battaglia:** In un mondo ispirato al ciclo carolingio, tra valichi, foreste e follie d'amore, Bradamante affronta con fermezza e ingegno le prove del cammino, mentre Orlando, colpito dalla follia d'amore amplificata dal frammento, perde lucidità e travolge tutto in un vort
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Bradamante | recluta (Guerriero, Oro, abilità «Lancia d'oro») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Orlando | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 38 · Epoca 18 · Età Vichinga

- **Mappa** con 7 tappe: Fiordi gelidi e onde del nord → La rotta oltre l'oceano di Leif Erikson → Il sospetto dei Custodi nelle teche → Le passerelle di legno sul fiordo → L'eco tra le rocce battute dalla risacca → L'ultima rampa verso la scogliera → Freydís Eiríksdóttir, la custode del perimetro ghiacciato.
- **Sfondo di battaglia:** La squadra giunge nell'Età Vichinga, tra fiordi freddi, coste battute dal mare e rotte di navigazione.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Leif Erikson | recluta (Arciere, Oro, abilità «Rotta di Vinland») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Freydís Eiríksdóttir | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 39 · Filler 18 · Mitologia norrena

- **Mappa** con 5 tappe: Sentieri di brina tra i fiordi → La fierezza di Lagertha → Il focolare e la rotta aperta → Le difese del poggiolo roccioso → Ragnar Lodbrok, travolto dalla brama di conquista.
- **Sfondo di battaglia:** In un mondo ispirato alla mitologia norrena, tra fiordi ghiacciati, sale di legno e rotte verso terre fertili, Lagertha difende la casa, la parola e il legame con fierezza e misura, mentre Ragnar Lodbrok, alterato dal frammento, trasforma l'impeto verso nuove 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Lagertha | recluta (Ladro, Oro, abilità «Scudo e fumo») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ragnar Lodbrok | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 40 · Epoca 19 · Età d'oro islamica

- **Mappa** con 7 tappe: Cortili di studio e archi d'ombra → Il metodo limpido di Al-Khwarizmi → Mura di studio o finestre aperte → Le gallerie dei manoscritti → L'eco tra le arcate d'arenaria → L'ultima soglia verso il cortile d'onore → Fatima al-Fihri, la custode delle mura del sapere.
- **Sfondo di battaglia:** La squadra giunge nell'Età d'oro islamica, tra cortili d'studio, biblioteche e luoghi dedicati alla trasmissione del sapere.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Al-Khwarizmi | recluta (Mago, Oro, abilità «Algoritmo») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Fatima al-Fihri | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 41 · Epoca 20 · Dinastia Song

- **Mappa** con 7 tappe: Nebbie e ponti della Dinastia Song → La sensibilità di Li Qingzhao → Il momento intimo di Budai vicino a casa → Le officine d'argilla e i caratteri mobili → L'eco tra i canneti del fiume → L'ultima soglia verso il padiglione → Bi Sheng, l'artigiano dei caratteri immobili.
- **Sfondo di battaglia:** La squadra giunge nella Cina della Dinastia Song, tra colline nebbiose, padiglioni d'arte e mercati vibranti di ingegno e poesia.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Li Qingzhao | recluta (Mago, Oro, abilità «Poesia della pioggia») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Bi Sheng | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 42 · Filler 19 · Mille e una notte

- **Mappa** con 5 tappe: Bazar notturni e lanterne sospese → Il filo vivo di Sherazade → Il porto che sa aspettare → Le mura della darsena → Sindbad, il navigatore che non depone l'ancora.
- **Sfondo di battaglia:** In un mondo ispirato alle Mille e una notte, tra cupole trapunte di stelle, bazar notturni e rotte marittime, Sherazade intesse racconti che mantengono aperto il respiro e l'ascolto, mentre Sindbad, alterato dal frammento, trasforma il richiamo del mare e del 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Sherazade | recluta (Ladro, Oro, abilità «Mille e una notte») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Sindbad | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 43 · Filler 20 · I briganti della palude

- **Mappa** con 5 tappe: Canneti e argini nella nebbia → La lealtà ruvida di Lin Chong → Custodire senza chiudere il passo → Le torri d'osservazione sull'acqua → Hu Sanniang, la custode inflessibile del rifugio.
- **Sfondo di battaglia:** In un mondo ispirato ai briganti della palude, tra canneti, argini fangosi e rifugi sull'acqua, Lin Chong difende la giustizia e la fraternità tra chi è stato spinto ai margini, mentre Hu Sanniang, alterata dal frammento, trasforma il bisogno di custodire il r
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Lin Chong | recluta (Arciere, Oro, abilità «Lancia della palude») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hu Sanniang | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 44 · Epoca 21 · Scisma d'Oriente

- **Mappa** con 7 tappe: Cupole d'oro e cortili del Bosforo → La fermezza di Michele Cerulario → L'indizio azzurro nella tasca di Nerea → Le gallerie dei sigilli imperiali → L'eco tra i mosaici della cupola → Il corridoio delle guardie della porpora → Zoe Porfirogenita, la custode della porpora immobile.
- **Sfondo di battaglia:** La squadra giunge in un'epoca di fratture dottrinali e cerimoniali tra Oriente e Occidente, tra marmi antichi, icone dorate e cancellerie solenni.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Michele Cerulario | recluta (Mago, Oro, abilità «Liturgia di Santa Sofia») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Zoe Porfirogenita | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 45 · Filler 21 · Abbazie e manoscritti proibiti

- **Mappa** con 5 tappe: Chiostri d'ombra e leggii antichi → La pazienza di Teofano, badessa dei manoscritti → Il peso del segreto custodito → Le scaffalature sigillate dell'archivio → Guglielmo da Volpiano, il riformatore delle mura immobili.
- **Sfondo di battaglia:** In un mondo ispirato alle abbazie e ai manoscritti proibiti, tra scriptoria silenziosi, chiostri ombrosi e scaffali d'archivio, Teofano, badessa dei manoscritti, custodisce la memoria scritta con pazienza e rigore, mentre Guglielmo da Volpiano, alterato dal fr
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Teofano | recluta (Ladro, Oro, abilità «Inchiostro proibito») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Guglielmo da Volpiano | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 46 · Epoca 22 · Crociate

- **Mappa** con 7 tappe: Colline di pietra e vento d'Oriente → La misura cavalleresca di Saladino → Oltre l'orgoglio e la brama → Le postazioni lungo il torrente asciutto → L'eco tra le rocce del passo → L'ultima soglia verso il padiglione → Eleonora d'Aquitania, la bramosa del dominio personale.
- **Sfondo di battaglia:** La squadra attraversa un'epoca segnata dalle Crociate, tra colline arse, città contese e accampamenti dove si affrontano ragioni profonde e ferite antiche.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Saladino | recluta (Guerriero, Oro, abilità «Spada di Hattin») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Eleonora d'Aquitania | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 47 · Filler 22 · Templari e setta segreta

- **Mappa** con 5 tappe: Cripte di pietra e simboli incisi → La discrezione di Rashid il Silenzioso → Il limite tra segreto e fiducia → I chiavistelli della sala del capitolo → Sibilla di Gerusalemme, la custode della corona trattenuta.
- **Sfondo di battaglia:** In un mondo ispirato ai Templari e a una setta segreta, tra chiostri fortificati, cripte con simboli incisi e corridoi sorvegliati, Rashid il Silenzioso, maestro della setta, osserva i segreti con cautela e discrezione, mentre Sibilla di Gerusalemme, alterata 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Rashid il Silenzioso | recluta (Ladro, Oro, abilità «Il Silenzioso») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Sibilla di Gerusalemme | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 48 · Epoca 23 · Comuni e Repubbliche Marinare

- **Mappa** con 7 tappe: Piazze comunali e darsene operose → La mediazione ferma di Matilde di Canossa → Il bagliore della boccetta azzurra vicino alle insegne → Le mura del comune e il fossato → L'eco tra le torri della piazza → L'ultima soglia verso la sala del consiglio → Federico Barbarossa, l'imperatore del comando immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca dei Comuni e delle Repubbliche Marinare, tra piazze vivaci, mura comunali e rotte commerciali sul mare.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Matilde di Canossa | recluta (Guerriero, Oro, abilità «Rocca di Canossa») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Federico Barbarossa | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 49 · Filler 23 · Comuni e giullari

- **Mappa** con 5 tappe: Piazze di mercato e palchi traballanti → La lungimiranza di Teodolinda → Il peso di fare la parte del grande → Le assi e le corde del teatro di piazza → Ser Smargiasso, il cavaliere della ribalta immobile.
- **Sfondo di battaglia:** In un mondo ispirato ai comuni e ai giullari, tra piazze di mercato, palchi di legno e viuzze animate, Teodolinda, la regina longobarda, guida con saggezza e lungimiranza, mentre Ser Smargiasso, cavaliere errante squattrinato alterato dal frammento, trasforma 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Teodolinda | recluta (Mago, Oro, abilità «Corona ferrea») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ser Smargiasso | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 50 · Epoca 24 · Impero Mongolo

- **Mappa** con 7 tappe: Erba alta e vento della steppa → La lucidità di Sorghaghtani Beki → Il segnale azzurro nella vastità → I varchi tra le tende della guardia → L'eco tra le colline del vento → L'ultima soglia verso il grande padiglione → Gengis Khan, il conquistatore dell'orizzonte immobile.
- **Sfondo di battaglia:** La squadra giunge nelle vaste distese dell'Impero Mongolo, tra steppe sconfinate, accampamenti mobili e grandi rotte d'Asia.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Sorghaghtani Beki | recluta (Arciere, Oro, abilità «Frecce dell'Orda») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Gengis Khan | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 51 · Filler 24 · Steppe e Xanadu

- **Mappa** con 5 tappe: Praterie d'argento e padiglioni lontani → La disciplina silenziosa di Sō Hayato → Il valore della sfida leale → Le corde del campo di prova → Khutulun, la lottatrice della presa immobile.
- **Sfondo di battaglia:** In un mondo ispirato alle steppe e a Xanadu, tra padiglioni d'avorio, praterie sconfinate e prove d'onore, Sō Hayato, samurai solitario, cammina con disciplina e silenzio interiore, mentre Khutulun, alterata dal frammento, trasforma la sfida a lotta e la fiere
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Sō Hayato | recluta (Arciere, Oro, abilità «Vento divino») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Khutulun | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 52 · Epoca 25 · Peste Nera

- **Mappa** con 7 tappe: Strade quiete e finestre socchiuse → La parola viva di Caterina da Siena → Il «collezionista di storie» e il Collezionista delle teche → Le stanze del rifugio appartato → L'eco tra le arcate del cortile → L'ultima soglia verso la sala dei racconti → Giovanni Boccaccio, il collezionista delle storie immobili.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Peste Nera, segnata da timore diffuso, città raccolte e ricerca di conforto e senso di fronte a un male invisibile.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Caterina da Siena | recluta (Mago, Oro, abilità «Lettere di fuoco») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Giovanni Boccaccio | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 53 · Filler 25 · Plague Gothic

- **Mappa** con 5 tappe: Guglie nella nebbia e lanterne d'ambra → L'agilità di Albane de Roche con la fionda → Oltre la scacchiera immobile → Le cancellate del chiostro gotico → Sire Anselmo, il cavaliere della scacchiera immobile.
- **Sfondo di battaglia:** In un mondo di Plague Gothic, tra guglie scure, vicoli avvolti dalla nebbia e lanterne tremolanti, Albane de Roche corre e si difende con agilità e fionda tra i tetti e i vicoli, mentre Sire Anselmo, cavaliere alterato dal frammento, gioca a scacchi con la Mor
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Albane de Roche | recluta (Ladro, Oro, abilità «Mantello di corvo») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Sire Anselmo | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 54 · Epoca 26 · Rinascimento

- **Mappa** con 7 tappe: Logge del rinascimento e cortili luminosi → Lo sguardo curioso di Leonardo da Vinci → Collezionare per mostrare o per sottrarre al tempo → Le stanze dello studiolo → L'eco tra i busti di marmo → La galleria delle meraviglie → Isabella d'Este, la collezionista dello scrigno immobile.
- **Sfondo di battaglia:** La squadra giunge nel Rinascimento italiano, tra cortili armoniosi, botteghe d'arte e studi pieni di disegni e ingegno.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Leonardo da Vinci | recluta (Arciere, Oro, abilità «Macchine da guerra») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Isabella d'Este | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 55 · Filler 26 · Rinascimento clockpunk

- **Mappa** con 5 tappe: Ingranaggi d'ottone e vicoli d'orologeria → La scherma agile di Tancredi Vallombrosa → Il limite tra fierezza e gabbia → Le paratie a molla della torre → Caterina Sforza, la tigre del meccanismo immobile.
- **Sfondo di battaglia:** In un mondo di Rinascimento clockpunk, tra ingranaggi d'ottone, torri d'orologeria e vicoli animati da congegni, Tancredi Vallombrosa, spadaccino fiorentino, affronta gli scontri con agilità e ironia, mentre Caterina Sforza, la «tigre di Forlì» alterata dal fr
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Tancredi Vallombrosa | recluta (Arciere, Oro, abilità «Balestra a ripetizione») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Caterina Sforza | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 56 · Epoca 27 · Caduta di Costantinopoli

- **Mappa** con 7 tappe: Mura antiche e brezza sul Corno d'Oro → La lucidità diplomatica di Mara Branković → Oltre l'orgoglio della conquista → Le torri e il fossato interno → L'eco tra le pietre del bastione → La soglia del comando avanzato → Maometto II, il conquistatore della brama immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della caduta di Costantinopoli, tra mura imponenti, acque strette e il peso di un passaggio storico segnato da tensioni antiche.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Mara Branković | recluta (Mago, Oro, abilità «Diplomazia serba») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Maometto II | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 57 · Filler 27 · Assedio ottomano

- **Mappa** con 5 tappe: Terrapieni e bastioni sul mare → La tenacia di Giovanni Giustiniani Longo → Il peso di trattenere per paura → Le palizzate e la breccia costiera → Anna Notaras, la custode della casa immobile.
- **Sfondo di battaglia:** In un mondo ispirato a un assedio ottomano, tra terrapieni, bastioni e sbarramenti sul mare, Giovanni Giustiniani Longo difende la propria postazione con tenacia e coraggio, mentre Anna Notaras, alterata dal frammento, trasforma il desiderio di custodire la ca
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Giovanni Giustiniani Longo | recluta (Guerriero, Oro, abilità «Ultime mura») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Anna Notaras | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 58 · Epoca 28 · Età delle Scoperte

- **Mappa** con 7 tappe: Banchine sull'oceano e vele al vento → La rotta ostinata di Cristoforo Colombo → Il bagliore azzurro presso la bussola → Le caserme e le torri del porto → L'eco tra le pietre del faro → La terrazza verso il comando reale → Isabella di Castiglia, la custode della rotta immobile.
- **Sfondo di battaglia:** La squadra giunge nell'Età delle Scoperte, tra porti affacciati sull'oceano, carte nautiche e cantieri navali animati da partenze e calcoli.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Cristoforo Colombo | recluta (Arciere, Oro, abilità «Terra in vista») | 4 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Isabella di Castiglia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 59 · Filler 28 · Mito dell'Eldorado

- **Mappa** con 5 tappe: Sentieri d'oro e foglie umide → L'astuzia leggera di Ramiro Lestofante → Il valore di ciò che non si ruba → I cancelli di pietra della città d'oro → Itzel, la signora del recinto dorato.
- **Sfondo di battaglia:** In un mondo ispirato al mito dell'Eldorado, tra foreste lussureggianti, cascate d'oro e sentieri nascosti, Ramiro Lestofante, avventuriero scaltro e un po' sfacciato, cerca fortuna con astuzia e battute pronte, mentre Itzel, signora della città d'oro alterata 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ramiro Lestofante | recluta (Ladro, Oro, abilità «Oro falso») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Itzel | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 60 · Epoca 29 · Conquista delle Americhe

- **Mappa** con 7 tappe: Altipiani e sentieri d'alta quota → La scelta difficile di La Malinche → Il peso di chi deve tradurre e scegliere → Le trincee sul passo roccioso → L'eco tra le pietre del valico → La soglia verso il comando sull'altipiano → Hernán Cortés, il conquistatore del dominio immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della conquista delle Americhe, tra altipiani, sentieri antichi e scontri carichi di conseguenze profonde.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| La Malinche | recluta (Ladro, Oro, abilità «Lingua di due mondi») | 6 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hernán Cortés | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 61 · Filler 29 · Imperi del sole

- **Mappa** con 5 tappe: Terrazze di pietra e luce del sole → La fierezza di Nayeli, principessa guerriera → Il confine tra custodire e trattenere → I sentieri intrecciati della giungla → Kan, il cacciatore del perimetro immobile.
- **Sfondo di battaglia:** In un mondo ispirato agli imperi del sole, tra terrazze in pietra, giungla verde e templi solari, Nayeli, principessa guerriera, affronta gli scontri con fierezza e senso del dovere verso la propria gente, mentre Kan, cacciatore della giungla alterato dal fram
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Nayeli | recluta (Arciere, Oro, abilità «Raggio del sole») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Kan | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 62 · Epoca 30 · Riforma e Controriforma

- **Mappa** con 7 tappe: Piazze di disputa e chiostri d'epoca → La concretezza di Katharina von Bora → La teca dei Custodi e il battito della boccetta azzurra → Le sale della disputa → L'eco tra le arcate del chiostro → La soglia verso la sala principale → Martin Lutero, il custode della tesi immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Riforma e della Controriforma, tra piazze d'idee, chiese e stanze di disputa dove si affrontano questioni profonde di coscienza e ordinamento con tono sobrio e rispettoso per ogni confessione.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Katharina von Bora | recluta (Mago, Oro, abilità «Tesi sulla porta») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Martin Lutero | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 63 · Filler 30 · Caccia alle streghe

- **Mappa** con 5 tappe: Vicoli bui e lanterne tremanti → Il coraggio di Agnese → Il prezzo del patto illimitato → I cancelli e i simboli dello studio → Dottor Faust, il prigioniero del patto immobile.
- **Sfondo di battaglia:** In un mondo ispirato alla caccia alle streghe, tra borghi sospettosi, vicoli bui e lanterne tremolanti, Agnese, accusata ingiustamente di stregoneria, affronta la paura e i pregiudizi con coraggio e chiarezza, mentre il Dottor Faust, alterato dal frammento, tr
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Agnese | recluta (Ladro, Oro, abilità «Erbe di Benevento») | 5 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Dottor Faust | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 64 · Epoca 31 · Rivoluzione Scientifica

- **Mappa** con 7 tappe: Lenti d'ingrandimento e cortili d'osservazione → Il cielo aperto di Galileo Galilei → Metamorfosi e teca: la crepa di Lumen → Le tavole e le teche d'osservazione → L'eco tra gli strumenti d'ottone → L'ultima soglia verso l'osservatorio → Maria Sibylla Merian, la collezionista della forma immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Rivoluzione Scientifica, tra osservatori, lenti di vetro e studi dove si indaga il movimento dei corpi celesti e del mondo vivente.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Galileo Galilei | recluta (Arciere, Oro, abilità «Eppur si muove») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Maria Sibylla Merian | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |
| Orfeo, Custode della Valle | comprimario | 2 | ritratto |
| Talia, Custode della Valle | comprimario | 1 | ritratto |

### Cap. 65 · Filler 31 · Clockpunk astronomico

- **Mappa** con 5 tappe: Sfere d'ottone e terrazze celesti → L'ironia audace del Barone di Münchhausen → Il confine tra immaginazione e prigione → Le scale degli astrolabi → Margaret Cavendish, l'imperatrice del regno immobile.
- **Sfondo di battaglia:** In un mondo di clockpunk astronomico, tra sfere armillari, osservatori mossi da ingranaggi celesti e terrazze sospese sulle stelle, il Barone di Münchhausen affronta le prove con fantasia sfrenata e ironia travolgente, mentre Margaret Cavendish, imperatrice de
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Barone di Münchhausen | recluta (Arciere, Oro, abilità «Palla di cannone») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Margaret Cavendish | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 66 · Epoca 32 · Giappone Edo

- **Mappa** con 7 tappe: Vie del teatro e portali di legno → La danza viva di Izumo no Okuni → L'ombra del patto e il racconto di Lumen → Le staccionate del presidio → L'eco tra i giardini di pietra → L'ultima soglia verso la sala del comando → Tokugawa Ieyasu, il custode dell'ordine immobile.
- **Sfondo di battaglia:** La squadra giunge nel Giappone del periodo Edo, tra strade lastricate, palchi teatrali e castelli ordinati con rigore.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Izumo no Okuni | recluta (Ladro, Oro, abilità «Danza kabuki») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Tokugawa Ieyasu | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 67 · Filler 32 · Edo e yōkai

- **Mappa** con 5 tappe: Boschi di cedri e lanterne nella nebbia → La mira ferma di Hotaru, sacerdotessa arciera → Il peso di proteggere chi cammina con noi → Le torri di legno sul crinale → Miyamoto Musashi, il duellante della lama immobile (Morte di Hotaru).
- **Sfondo di battaglia:** In un mondo ispirato a Edo e agli yōkai, tra boschi notturni, lanterne di carta e santuari immersi nella nebbia, Hotaru, sacerdotessa arciera, difende i sentieri con arco e spirito vigile, mentre Miyamoto Musashi, alterato dal frammento, trasforma la via della
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Hotaru | comprimario | 7 | ritratto, ritaglio per i dialoghi |
| Miyamoto Musashi | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 68 · Epoca 33 · Guerra dei Trent'anni

- **Mappa** con 7 tappe: Strade battute e cancellerie d'epoca → Il calcolo politico del Cardinale Richelieu → Il peso di ciò che resta non detto → I cancelli della cancelleria → L'eco tra i marmi della galleria → L'ultima soglia verso la sala del trono → Cristina di Svezia, la sovrana del trono immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Guerra dei Trent'anni, tra accampamenti, cancellerie e città provate da anni di scontri e trattative.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Cardinale Richelieu | recluta (Mago, Oro, abilità «Ragion di Stato») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Cristina di Svezia | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 69 · Filler 33 · Guerra dei Trent'anni

- **Mappa** con 5 tappe: Carri di rifornimento e fango del campo → L'ingenuità acuta di Simplicius Simplicissimus → Il Golem e la cura che si fa stretta → Le barriere intorno ai magazzini → Mamma Pagnotta e il Golem del recinto immobile.
- **Sfondo di battaglia:** In un mondo ispirato alla Guerra dei Trent'anni, tra accampamenti militari, carri di rifornimento e sentieri fangosi, Simplicius Simplicissimus cammina con ingenuità disarmante e acutezza inattesa, mentre Mamma Pagnotta, vivandiera alterata dal frammento, tras
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Simplicius Simplicissimus | recluta (Ladro, Oro, abilità «Fortuna del picaro») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Mamma Pagnotta | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 70 · Epoca 34 · Luigi XIV

- **Mappa** con 7 tappe: Gallerie dorate e specchi di corte → La maestà misurata di Luigi XIV → Il controllo e la domanda su Lumen → Le balaustre dei giardini reali → L'eco tra i marmi del salone → L'ultima soglia verso gli appartamenti → Madame de Maintenon, la custode della condotta immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca di Luigi XIV, tra corti solenni, gallerie specchiate e cerimonie regolate con estrema precisione.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Luigi XIV | recluta (Guerriero, Platino, abilità «Lo Stato sono io») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Madame de Maintenon | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 71 · Filler 34 · Cappa e spada

- **Mappa** con 5 tappe: Vicoli acciottolati e lanterne d'ombra → Lo slancio leale di D'Artagnan → Il valore della parola leale → Le cancellate del cortile interno → Milady de Winter, la tessitrice del vincolo immobile.
- **Sfondo di battaglia:** In un mondo di cappa e spada, tra vicoli acciottolati, locande animate e duelli all'ombra delle lanterne, D'Artagnan affronta le prove con slancio, prontezza e spirito d'amicizia, mentre Milady de Winter, alterata dal frammento, trasforma la propria astuzia e 
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| D'Artagnan | recluta (Guerriero, Platino, abilità «Uno per tutti») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Milady de Winter | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 72 · Epoca 35 · Illuminismo

- **Mappa** con 7 tappe: Salotti d'idee e tavoli di studio → L'acume critico di Voltaire → Il dubbio su Lumen e ciò che resta celato → Le balaustre della biblioteca → L'eco tra i marmi della galleria → L'ultima soglia verso il gabinetto scientifico → Émilie du Châtelet, la custode del sistema immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca dell'Illuminismo, tra salotti di conversazione, tavoli di studio e piazze dove si discute di ragione, libertà e conoscenza.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Voltaire | recluta (Mago, Platino, abilità «Candido sarcasmo») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Émilie du Châtelet | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 73 · Filler 35 · Viaggi impossibili

- **Mappa** con 5 tappe: Sentieri alti e pietre gigantesche → Lo stupore lucido di Lemuel Gulliver → Grandezza e misura del cuore → Le sbarre della terrazza reale → Regina di Brobdingnag, la sovrana del recinto immobile.
- **Sfondo di battaglia:** In un mondo di viaggi impossibili, tra isole sospese, scogliere gigantesche e sentieri d'avventura, Lemuel Gulliver osserva con stupore e ironia le proporzioni del mondo, mentre la Regina di Brobdingnag, alterata dal frammento, trasforma la propria grandezza e
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Lemuel Gulliver | recluta (Arciere, Platino, abilità «Gigante tra i lillipuziani») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Regina di Brobdingnag | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 74 · Epoca 36 · Prima Rivoluzione Industriale

- **Mappa** con 7 tappe: Ciminiere e cortili di vapore → La cura operosa di Elizabeth Fry → La confessione di Lumen — l'apprendista di Teodoro a Vespero → Le valvole della sala macchine → L'eco tra le ruote del mulino → L'ultima soglia verso il cuore del vapore → James Watt, il motore immobile del vapore.
- **Sfondo di battaglia:** La squadra giunge nella Prima Rivoluzione Industriale, tra officine fumanti, ciminiere e ruote idrauliche che pulsano al ritmo del vapore.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Elizabeth Fry | recluta (Mago, Platino, abilità «Riforma delle carceri») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| James Watt | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 75 · Filler 36 · Gotico romantico

- **Mappa** con 5 tappe: Corridoi di pietra e nebbia notturna → La lucidità coraggiosa di Elizabeth Lavenza → Il limite tra creare e trattenere → Le porte del laboratorio notturno → Victor Frankenstein, il creatore del vincolo immobile.
- **Sfondo di battaglia:** In un mondo gotico romantico, tra castelli nebbiosi, laboratori notturni e vette spazzate dal vento, Elizabeth Lavenza affronta le prove con dolcezza coraggiosa e lucidità, mentre Victor Frankenstein, alterato dal frammento, trasforma il proprio desiderio di c
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Elizabeth Lavenza | recluta (Ladro, Platino, abilità «Ombre di Ginevra») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Victor Frankenstein | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 76 · Epoca 37 · Rivoluzione Americana

- **Mappa** con 7 tappe: Piazze d'assemblea e mura in pietra → La misura ferma di George Washington → Il crollo di Nerea — i frammenti della boccetta azzurra la consumano → Le barricate lungo la via → L'eco tra le colonne del portico → L'ultima soglia verso la sala dell'assemblea → Abigail Adams, la custode dell'ordine immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Rivoluzione Americana, tra piazze di assemblea, strade acciottolate e mura in costruzione.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| George Washington | recluta (Guerriero, Platino, abilità «Traversata del Delaware») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Abigail Adams | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 77 · Filler 37 · Folklore coloniale

- **Mappa** con 5 tappe: Boschi d'autunno e ponti sulla nebbia → L'ardore superstizioso di Ichabod Crane → Il confine tra fascino e prigione → Le barriere verso la radura → Katrina Van Tassel e il Cavaliere senza testa, il cerchio immobile.
- **Sfondo di battaglia:** In un mondo ispirato al folklore coloniale, tra boschi autunnali, ponti di legno e sentieri avvolti nella nebbia, Ichabod Crane affronta le prove con timore superstizioso e slancio inatteso, mentre Katrina Van Tassel, alterata dal frammento e affiancata dal Ca
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ichabod Crane | recluta (Ladro, Platino, abilità «Fuga da Sleepy Hollow») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Katrina Van Tassel | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 78 · Epoca 38 · Rivoluzione e Napoleone

- **Mappa** con 7 tappe: Piazze rivoluzionarie e archi di pietra → La voce libera di Olympe de Gouges → Il respiro corto di Nerea e la mano ferma di Brace → Le barricate verso il comando → L'eco tra le colonne dell'arco → L'ultima soglia verso la sala del comando → Napoleone Bonaparte, il condottiero del comando immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Rivoluzione e di Napoleone, tra piazze cariche di fermento, archi di pietra e campi attraversati da spinte rivoluzionarie e ambizioni imperiali.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Olympe de Gouges | recluta (Mago, Platino, abilità «Diritti della cittadina») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Napoleone Bonaparte | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 79 · Filler 38 · Napoleonic Fantasy

- **Mappa** con 5 tappe: Bastioni d'inverno e lanterne di fuoco → La disciplina leale di Aurore de Valmont → Il confine tra giustizia e gabbia → Le porte del salone d'inverno → Edmond Dantès, il conte del vincolo immobile.
- **Sfondo di battaglia:** In un mondo di Napoleonic Fantasy, tra bastioni illuminati da lanterne magiche, strade d'inverno e saloni d'intrigo, Aurore de Valmont, comandante della guardia, affronta le prove con disciplina leale e coraggio, mentre Edmond Dantès, conte di Montecristo alte
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Aurore de Valmont | recluta (Arciere, Platino, abilità «Carabina incantata») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Edmond Dantès | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 80 · Epoca 39 · Restaurazione e Moti

- **Mappa** con 7 tappe: Viali sorvegliati e cortili d'attesa → L'impegno civile di Cristina Trivulzio di Belgiojoso → Il sostegno di Brace mentre Nerea resiste → Le cancellate della cancelleria → L'eco tra le colonne del salone → L'ultima soglia verso la sala diplomatica → Klemens von Metternich, il custode dell'assetto immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Restaurazione e dei Moti, tra salotti discreti, piazze sorvegliate e strade cariche di attesa e riscatto.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Cristina di Belgiojoso | recluta (Mago, Platino, abilità «Ospedali di Roma») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Klemens von Metternich | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 81 · Filler 39 · Barricate di Parigi

- **Mappa** con 5 tappe: Ciottoli sollevati e vicoli della notte → La compassione salda di Jean Valjean → Il peso di ciò che resta da custodire → Le travi e le sbarre lungo la via → Javert, l'esecutore della regola immobile.
- **Sfondo di battaglia:** In un mondo ispirato alle barricate di Parigi, tra strade strette, ciottoli sollevati e lanterne accese nella notte, Jean Valjean affronta le prove con compassione, forza d'animo e lealtà verso chi è in difficoltà, mentre Javert, alterato dal frammento, trasfo
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Jean Valjean | recluta (Guerriero, Platino, abilità «Forza del forzato») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Javert | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 82 · Epoca 40 · Risorgimento

- **Mappa** con 7 tappe: Piazze e strade del Risorgimento → La tessitura diplomatica di Cavour → Diplomazia e rivoluzione a confronto → Le sbarre lungo la via verso la piazza → L'eco tra le colonne del portico → L'ultima soglia verso la piazza centrale → Anita Garibaldi, la combattente del moto immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca del Risorgimento, tra piazze, strade e dibattiti dove si intrecciano diplomazia e slancio rivoluzionario.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Camillo Benso di Cavour | recluta (Mago, Platino, abilità «Il Tessitore») | 10 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Anita Garibaldi | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 83 · Filler 40 · Decadenza aristocratica

- **Mappa** con 5 tappe: Viali d'edera e ville al tramonto → La freschezza tenace di Rosalia → Il valore di ciò che si costruisce → Le porte del salone delle feste → Il Principe di Montefalco, il signore del salone immobile.
- **Sfondo di battaglia:** In un mondo ispirato alla decadenza aristocratica, tra ville in rovina, saloni polverosi e giardini abbandonati al tramonto, Rosalia, ragazza della nuova borghesia, affronta le prove con freschezza, determinazione e sguardo pratico, mentre il Principe di Monte
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Rosalia | recluta (Ladro, Platino, abilità «Ballo di palazzo») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Principe di Montefalco | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 84 · Epoca 41 · Guerra di Secessione

- **Mappa** con 7 tappe: Sentieri sotto le stelle e radure quiete → La guida ferma di Harriet Tubman → Il sostegno di Brace mentre Nerea resiste → Le sbarre lungo il guado → L'eco tra le pietre del presidio → L'ultima soglia verso il campo del Generale → Generale Cornelius Ferrocatene, il burattino delle catene immobili.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Guerra di Secessione, tra campi aperti, sentieri notturni e postazioni segnate da fratture profonde.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Harriet Tubman | recluta (Arciere, Platino, abilità «Stella polare») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Gen. Cornelius Ferrocatene | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 85 · Filler 41 · Weird West

- **Mappa** con 5 tappe: Canyon di polvere e rotaie nel vento → Il sangue freddo di Cole Harlan → Cosa resta quando cala la polvere → Le staccionate del ranch → Rosamunda Delacroix, l'ereditiera del dominio immobile.
- **Sfondo di battaglia:** In un mondo di Weird West, tra canyon polverosi, treni a vapore e cittadine di frontiera dove si mescolano polvere e bagliori strani, Cole Harlan, pistolero abile e disincantato, affronta le prove con sangue freddo e ironia asciutta, mentre Rosamunda Delacroix
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Cole Harlan | recluta (Arciere, Platino, abilità «Sei colpi») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Rosamunda Delacroix | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 86 · Epoca 42 · Seconda Rivoluzione Industriale

- **Mappa** con 7 tappe: Linee elettriche e cortili di laboratorio → La dedizione ostinata di Marie Curie → Il sostegno di Brace mentre Nerea resiste → Le barriere della sala generatori → L'eco tra i trasformatori → L'ultima soglia verso la centrale → Thomas Edison, il custode del circuito immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Seconda Rivoluzione Industriale, tra officine elettriche, cavi in tensione e laboratori dove nascono nuove tecnologie.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Marie Curie | recluta (Mago, Platino, abilità «Radiazione») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Thomas Edison | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 87 · Filler 42 · Viaggi straordinari

- **Mappa** con 5 tappe: Passerelle d'acciaio e abissi illuminati → L'orgoglio solitario del Capitano Nemo → Il confine tra rifugio e isolamento → Le paratie della sala d'osservazione → Mina Harker, posseduta dal vincolo immobile.
- **Sfondo di battaglia:** In un mondo ispirato ai viaggi straordinari, tra abissi marini, sommergibili d'acciaio e dimore avvolte da ombre antiche, il Capitano Nemo affronta le prove con solitudine fiera e dominio del mare, mentre Mina Harker, alterata dal frammento che agisce come una
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Capitano Nemo | recluta (Guerriero, Platino, abilità «Rostro del Nautilus») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Mina Harker | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 88 · Epoca 43 · Prima Guerra Mondiale

- **Mappa** con 7 tappe: Viali spogli e piazze di attesa → La visione d'intesa di Woodrow Wilson → Gnocco — il padre o la verità → Le sbarre della cancelleria → L'eco tra le colonne del palazzo → L'ultima soglia verso la sala del comando → Kaiser Baffobronzo, il sovrano dell'elmo immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Prima Guerra Mondiale, tra viali spogli, uffici di trattativa e piazze segnate da tensioni severe.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Woodrow Wilson | recluta (Mago, Platino, abilità «Quattordici punti») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Kaiser Baffobronzo | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 89 · Filler 43 · Dieselpunk delle trincee

- **Mappa** con 5 tappe: Passerelle di ferro e vapori di gasolio → La cura protettiva di Ida Croce → Il confine tra corazza e umanità → Le sbarre della sala motori → Hans Lindner, il soldato della macchina immobile.
- **Sfondo di battaglia:** In un mondo dieselpunk, tra macchinari a gasolio, passerelle metalliche e nebbie industriali (senza descrizioni crude delle trincee), Ida Croce, infermiera in armatura dieselpunk, affronta le prove con cura protettiva e determinazione, mentre Hans Lindner, sol
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ida Croce | recluta (Ladro, Platino, abilità «Trincea di fumo») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hans Lindner | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 90 · Epoca 44 · Rivoluzione Russa

- **Mappa** con 7 tappe: Piazze d'inverno e binari → La voce aperta di Aleksandra Kollontaj → Nerea e la boccetta — la scelta decisiva → Le sbarre della stazione → L'eco tra le colonne della sala → L'ultima soglia verso la sala principale → Vladimir Lenin, il custode dell'assetto immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Rivoluzione Russa, tra piazze, stazioni e vie attraversate da spinte di trasformazione profonda.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Aleksandra Kollontaj | recluta (Guerriero, Platino, abilità «Assalto rosso») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Vladimir Lenin | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 91 · Filler 44 · Red Fantasy

- **Mappa** con 5 tappe: Vagoni blindati e binari nella neve → La lucidità medica di Vera Snežnaja → Il confine tra cura e dominio → Le porte blindate tra i vagoni → Rasputin, il signore del vincolo immobile.
- **Sfondo di battaglia:** In un mondo di Red Fantasy, tra treni blindati lanciati su binari innevati, stazioni d'acciaio e bagliori mistici, Vera Snežnaja, medico sul treno blindato, affronta le prove con sangue freddo e cura verso chi è ferito, mentre Rasputin, alterato dal frammento,
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Vera Snežnaja | recluta (Arciere, Platino, abilità «Steppa bianca») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Rasputin | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 92 · Epoca 45 · Depressione e Totalitarismi

- **Mappa** con 7 tappe: Piazze grigie e facciate severe → Il pensiero lucido di Hannah Arendt → Il peso della responsabilità e la parola libera → Le transenne verso il balcone → L'eco tra le colonne della facciata → L'ultima soglia verso il balcone → Il Grande Oratore, il dittatore del balcone immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Depressione e dei Totalitarismi, tra piazze spoglie, edifici severi e atmosfere plumbee segnate da chiusure e propaganda.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Hannah Arendt | recluta (Mago, Platino, abilità «Vita activa») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Il Grande Oratore | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 93 · Filler 45 · Pulp anni '30

- **Mappa** con 5 tappe: Sentieri tra le rovine e eliche nel vento → Lo spirito d'avventura del Prof. Jack Calloway → Il valore di ciò che non si nasconde → Le sbarre del deposito → Rita Malloy, l'aviatrice del forziere immobile.
- **Sfondo di battaglia:** In un mondo ispirato al pulp degli anni '30, tra rovine nascoste, mappe consunte e piste d'atterraggio tra le foreste, il Prof.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Prof. Jack Calloway | recluta (Ladro, Platino, abilità «Idolo d'oro») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Rita Malloy | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 94 · Epoca 46 · Seconda Guerra Mondiale

- **Mappa** con 7 tappe: Viali oscurati e comunicazioni d'ombra → L'astuzia di Nancy Wake, «Topo Bianco» → Il confine tra fermezza e ostinazione cieca → Le barriere verso l'ufficio del comando → L'eco tra le colonne dell'ingresso → L'ultima soglia verso la sala del comando → Winston Churchill, l'ostinato del fronte immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Seconda Guerra Mondiale, tra viali oscurati, comunicazioni clandestine e piazze tese.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Nancy Wake | recluta (Arciere, Platino, abilità «Topo bianco») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Winston Churchill | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 95 · Filler 46 · Weird WWII

- **Mappa** con 5 tappe: Corridoi di bunker e lampade bizzarre → L'intuito freddo dell'Agente Margot Laine → Il limite della forza senza misura → Le porte blindate del laboratorio → Tom Valiant, il supersoldato del blocco immobile.
- **Sfondo di battaglia:** In un mondo di Weird WWII, tra bunker illuminati da lampade a olio, macchinari bizzarri e nebbie notturne, l'Agente Margot Laine affronta le prove con sangue freddo e intuito investigativo, mentre Tom Valiant, supersoldato senza bandiera alterato dal frammento
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Agente Margot Laine | recluta (Ladro, Platino, abilità «Agente doppio») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Tom Valiant | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 96 · Epoca 47 · Guerra Fredda

- **Mappa** con 7 tappe: Antenne e piazzali freddi → La parola misurata di John F. Kennedy → Gnocco — l'ultimo gesto o l'indizio su Vespero → Le barriere della sala trasmissioni → L'eco tra le colonne della sala → L'ultima soglia verso il centro di volo → Comandante Čajka, la custode dell'orbita immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Guerra Fredda, tra centri di controllo, antenne e spazi segnati da tensione e distanze fredde.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| John F. Kennedy | recluta (Guerriero, Platino, abilità «Nuova frontiera») | 8 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Comandante Čajka | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 97 · Filler 47 · Atompunk e spie

- **Mappa** con 5 tappe: Corridoi rétro e pannelli luminosi → L'ingegno svelto dell'Agente Rex Valentine → Il limite tra segreto e chiusura → Le porte dell'archivio → Amara Sol, l'ufficiale del segnale immobile.
- **Sfondo di battaglia:** In un mondo atompunk, tra centraline luminose, archivi segreti e stazioni dai contorni rétro-futuristi, l'Agente Rex Valentine affronta le prove con ingegno, battute pronte e gadgets artigianali, mentre Amara Sol, ufficiale delle comunicazioni alterata dal fra
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Agente Rex Valentine | recluta (Arciere, Platino, abilità «Gadget atomico») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Amara Sol | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 98 · Epoca 48 · Decolonizzazione

- **Mappa** con 7 tappe: Sentieri di terra battuta e piazze aperte → La resistenza non violenta del Mahatma Gandhi → Il valore della via pacifica e della dignità → Le barriere lungo il viale → L'eco tra le colonne del portico → L'ultima soglia verso la sala principale → Indira Gandhi, la custode del potere immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Decolonizzazione, tra sentieri di terra battuta, piazze luminose e spazi dove si afferma il diritto a camminare con la propria dignità.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Mahatma Gandhi | recluta (Mago, Platino, abilità «Marcia del sale») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Indira Gandhi | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 99 · Filler 48 · Realismo magico

- **Mappa** con 5 tappe: Cortili fioriti e vicoli sospesi → La curiosità concreta di Nia → Il confine tra ascolto e invasione → Le barriere del padiglione → Ravi Anand, il telepate del pensiero immobile.
- **Sfondo di battaglia:** In un mondo di realismo magico, tra cortili dove fioriscono piante luminose, vicoli sospesi tra quotidiano e meraviglia e stanze d'eco, Nia, scienziata di un regno appena nato, affronta le prove con curiosità concreta e apertura, mentre Ravi Anand, telepate al
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Nia | recluta (Ladro, Platino, abilità «Farfalle gialle») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Ravi Anand | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 100 · Epoca 49 · Muro di Berlino

- **Mappa** con 7 tappe: Viali divisi e piazze d'attesa → L'apertura al dialogo di Michail Gorbačëv → Il confine tra pazienza infinita e immobilità → Le barriere lungo il passaggio → L'eco tra le colonne della sala → L'ultima soglia verso la sala del consiglio → Kanzlerin Rautenmutti, la custode della pazienza immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca del Muro di Berlino, tra viali divisi, piazze in attesa e passaggi carichi di tensione e speranza d'incontro.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Michail Gorbačëv | recluta (Guerriero, Platino, abilità «Glasnost») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Kanzlerin Rautenmutti | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 101 · Filler 49 · Noir del Muro

- **Mappa** con 5 tappe: Vicoli nebbiosi e lampioni gialli → Il sangue freddo di Ilse Frost → Il peso di ciò che si finge che esista → Le barriere del passaggio → Lukas Brandt, l'uomo del confine immaginario immobile.
- **Sfondo di battaglia:** In un mondo noir legato al Muro, tra vicoli nebbiosi, lampioni gialli e ombre di doppi giochi, Ilse Frost, agente doppiogiochista, affronta le prove con ambiguità calcolata e sangue freddo, mentre Lukas Brandt, l'uomo che finge che il Muro esista ancora altera
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Ilse Frost | recluta (Ladro, Platino, abilità «Colpo dal tetto») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Lukas Brandt | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 102 · Epoca 50 · Rivoluzione Digitale

- **Mappa** con 7 tappe: Nodi luminosi e corridoi dell'Archivio → La voce chiara di Malika Pennadoro → L'Archivio — la teca più grande di tutte → Le barriere del nucleo dati → L'eco tra le colonne dell'Archivio → L'ultima soglia verso il centro della Rete → Sir Tim Ragnatela, il custode della Rete immobile.
- **Sfondo di battaglia:** La squadra giunge nell'epoca della Rivoluzione Digitale, dove i flussi d'informazione e le reti sono diventati l'Archivio del Collezionista: la teca più grande di tutte.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Malika Pennadoro | recluta (Mago, Platino, abilità «Penna d'oro») | 9 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Sir Tim Ragnatela | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 103 · Filler 50 · Cyberpunk e simulazione

- **Mappa** con 5 tappe: Passerelle al neon e corridoi virtuali → Lo sguardo lucido di Zero → Il confine tra rifugio virtuale e vita vera → Le barriere del server centrale → Hex, l'hacker della simulazione immobile.
- **Sfondo di battaglia:** In un mondo cyberpunk e di simulazione, tra luci al neon, passerelle sospese e ambienti virtuali stratificati, Zero, che si è appena svegliato dalla simulazione (senza alcun riferimento a pillole, occhiali scuri o richiami a Matrix), affronta le prove con sgua
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Zero | recluta (Arciere, Platino, abilità «Codice zero») | 7 | carta, chibi (rivolto a destra), ritratto, ritaglio per i dialoghi, Suprema, Variante 1 (carta e chibi) |
| Hex | boss | 4 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

### Cap. 104 · Finale · Vespero

- **Mappa** con 7 tappe: La soglia di cenere e silenzio → Le Pietre crepate e le teche spente → L'abbandono e l'amore diventato possesso → Le reclute — addii e scelte di restare → L'eco di chi non c'è più → L'ultima soglia verso il trono di cenere → Teodoro, il Collezionista.
- **Sfondo di battaglia:** Varcata la soglia, le eroine entrano in Vespero, il mondo spento e sospeso del Collezionista: un orizzonte di cenere chiara, Pietre crepate, teche vuote o colme d'eco e il silenzio immobile di chi si è abbandonato al trattenere.
- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario.
- **Set di armature:** 4 set (vedi `set-armature.md`).
- **Personaggi nuovi:**

| Personaggio | Ruolo | Battute | Immagini |
|---|---|---|---|
| Teodoro, il Collezionista | boss | 3 | ritratto, ritaglio per i dialoghi, sprite di battaglia (rivolto a sinistra), carta del Bestiario |

