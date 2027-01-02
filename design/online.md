# Online: account Google, salvataggio nel cloud, classifiche

Area: Meccaniche (codice in `src/cloud.js`, regole in `firebase/firestore.rules`). Avviato il 28/12/2026.
Il gioco resta un file statico su GitHub Pages: tutto passa da **Firebase** (Authentication + Firestore), piano gratuito Spark.
Finché `FB_CFG` in `src/cloud.js` è vuoto, l'online è spento e il gioco funziona come prima (solo salvataggio locale).

## Principi
- **Offline prima di tutto**: il salvataggio vero resta in `localStorage`; il cloud è una copia. Si gioca anche senza rete e senza account.
- **Account facoltativo**: «Accedi con Google» dalla scheda del livello giocatore (badge in alto). Senza account niente classifiche.
- **Nome pubblico scelto dal giocatore** (3-16 caratteri, unico): l'email e il nome Google non vengono mai mostrati agli altri.
- **Pochi accessi al database**: il salvataggio sale al massimo ogni 2 minuti di gioco e quando l'app va in secondo piano;
  le classifiche si leggono a richiesta (prime 50 + la propria posizione) e restano in memoria 5 minuti.
- **Accesso con popup** (`signInWithPopup`): il reindirizzamento non funziona su Safari quando il gioco non è ospitato da Firebase.
  Da provare anche col gioco aggiunto alla schermata Home di iPhone. Nell'anteprima su Claude l'accesso non funziona (pagina chiusa): si prova su GitHub Pages.

## Dati (Firestore)
| Raccolta | Documento | Contenuto | Chi legge / scrive |
|---|---|---|---|
| `salvataggi` | `{uid}` | `data` (JSON del salvataggio, stringa), `ts`, `ver` (build), `ch`, `lv` | solo il proprietario |
| `profili` | `{uid}` | `nome`, `nomeLc`, `lv`, `ch`, `eroe` (avatar), `ts` | tutti gli utenti con account / il proprietario |
| `nomi` | `{nomeLc}` | `uid` — prenotazione del nome, garantisce l'unicità | tutti / solo chi lo prenota, una volta |
| `classifiche` | `{tabella}` → `voci/{uid}` | `nome`, `score`, `v` (testo da mostrare), `ts`, `ver` | tutti gli utenti con account / il proprietario, solo a salire |
| `bloccati` | `{uid}` | motivo — chi è qui non può scrivere in classifica | solo console (admin) |

### Tabelle di classifica (id della tabella)
- `torre-<settimana>-<d>`: Porta degli Inferi della settimana, per difficoltà (d = 0 Facile, 1 Intermedio, 2 Difficile).
  `score = piano × 1.000.000 + (604.800 − secondi dall'inizio della settimana)`: a parità di piano vince chi ci è arrivato prima.
  Nessuna pulizia: ogni settimana è una tabella nuova (le vecchie restano come storico, pochi KB).
- `storia`: avanzamento. `score = capitolo massimo × 100.000 + stelle totali`.
- `livello`: livello giocatore. `score = livello × 10.000.000 + PE`.
- Pronte per la modalità online (da fare): `mulinello` (vittorie), `pvp-<stagione>` (punti), `evento-<id>`.
Una tabella nuova = una riga in `CL_BOARDS` (src/cloud.js) + un limite di punteggio nelle regole.

## Anti-imbroglio (per gradi)
Il gioco gira tutto sul telefono, quindi chi sa modificare il salvataggio può barare. Difese:
1. **Adesso (piano gratuito)**: regole del database. Punteggi solo in salita, entro limiti plausibili per tabella, al massimo una scrittura ogni 20 s,
   nome obbligatoriamente uguale a quello del profilo, lista `bloccati` gestita a mano dalla console.
2. **Prima di aprire al pubblico**: Firebase App Check (reCAPTCHA v3) per accettare richieste solo dal sito del gioco.
3. **Modalità online vera (PvP, eventi a premi)**: piano Blaze + Cloud Functions. Il client manda seme della battaglia e mosse,
   il server ricalcola il risultato e scrive lui il punteggio (le regole vietano allora la scrittura diretta di quelle tabelle).

## Privacy (GDPR)
Dati raccolti: identificativo Google, email (solo in Firebase Authentication, non nel database), salvataggio, nome pubblico, punteggi.
Nel gioco: informativa breve prima del primo accesso + pulsante «Elimina account e dati» (cancella salvataggio, profilo, nome,
voci di classifica e l'account). Prima della pubblicazione: pagina dell'informativa completa sul sito.

## Da fare a mano nella console Firebase (Enrico)
1. console.firebase.google.com → Aggiungi progetto (nome es. «legami-di-pietra»), Google Analytics non serve.
2. Authentication → Inizia → Metodo di accesso: **Google** → attiva, email di assistenza.
   Impostazioni → Domini autorizzati: aggiungi `enripd13.github.io`.
3. Firestore Database → Crea database → posizione `eur3` (Europa) → modalità produzione.
   Regole: incolla `firebase/firestore.rules` → Pubblica.
4. Impostazioni progetto → Le tue app → icona Web `</>` → registra l'app (niente Hosting) → copia l'oggetto `firebaseConfig` e mandalo a Claude.

## Stato
- [x] Progetto tecnico, modello dati, regole, `src/cloud.js` (spento finché manca la configurazione)
- [x] Configurazione Firebase: progetto «legami-di-pietra» (Spark), FB_CFG in src/cloud.js
- [ ] Prima prova di accesso su GitHub Pages / iPhone (Safari e icona Home)
- [ ] App Check prima dell'apertura al pubblico
- [ ] Informativa privacy completa sul sito
- [ ] Modalità online (PvP/eventi) con Cloud Functions

## Registro
- 28/12/2026: progetto dell'online (account Google, salvataggio nel cloud, classifiche torre/storia/livello) e prima versione di cloud.js e delle regole.
- 28/12/2026: configurazione Firebase inserita, online acceso. Nella build di test Firebase non si carica (__NODRAGON): si usa __CLMOCK. Il pulsante di accesso apre il popup senza attese (Safari lo bloccherebbe).
- 28/12/2026: prima prova su iPhone riuscita (accesso). Corretto: la classifica non cerca più la lista se la finestra è stata chiusa durante il caricamento; i propri punteggi salgono in parallelo alla lettura; l'errore mostra il codice.
- 29/12/2026: niente più «Due salvataggi diversi» a ogni apertura. Causa: il caricamento alla chiusura dell'app (iPhone) si interrompeva ma il telefono lo segnava come fatto. Ora il segno si registra solo a caricamento riuscito (con «pu» per i caricamenti interrotti ma arrivati); se il cloud è cambiato su un altro dispositivo si prende il cloud senza chiedere; si chiede solo collegando un telefono con progressi suoi. La copia sostituita resta come copia di riserva (localStorage legami-di-pietra-v2-riserva), ripristinabile dal profilo.
- 29/12/2026: «Accedi con Google» con l'aspetto ufficiale di Google (sfondo bianco, logo G a colori, Roboto Medium 14, bordo #747775, pillola alta 40).

## Arena (30/12/2026)
Pulsante «Arena» nella pagina principale, aperta dopo il boss del capitolo 4 (`ARN_CH`). Codice: `src/arena_dati.js` (numeri, premi, testi),
`src/arena.js` (stato, invii, Fast & Furious, boss), `src/arena_vs.js` (VS, computer, disegno in battaglia), `src/arena_ui.js` (schermate, fine partita, premi).
Settimana = `hellWeek()` (lunedì 00:00 UTC). Per giocare servono accesso e nome; senza, si vedono le pagine e c'è l'allenamento VS. Niente energia.

| Modalità | Regole | Tabella | Punteggio |
|---|---|---|---|
| Boss settimanale | 8 personaggi tutti in campo (scala 0,76), 15 mosse, 3 partite al giorno; +20% attacco e debolezza nuova ogni 5 mosse; furia a 75/50/25% | `raid-<w>` | danni totali |
| VS | 4 contro 4, tabellone in comune, un turno a testa, senza limiti, 5 energia; danni ×0,36, dal round 9 +15% a round, massimo 15 round; elemento della settimana +50% | `vs-<w>` | punti: vittoria 18-50 (secondo la forza) + fino a 10 per la vita, sconfitta 5-15, difesa respinta 8 (max 10 al giorno) |
| Fast & Furious | 4 personaggi, boss a rotazione, senza limiti, 5 energia, una difficoltà a settimana, stesso seme (`RND` in battle.js), tetto di potenza | `ff-<w>-<d>` | 3.600.000 − ms |

- **Vita del boss**: somma dei punteggi della tabella (`getAggregateFromServer`), nessun contatore. Partenza: 30 milioni la prima settimana, poi i danni di
  tutti della settimana prima +10% (minimo 5 milioni). Se cade si rialza con vita ×1,5; i premi di classifica valgono ×2,5.
- **Cronometro**: conta solo quando si può muovere, +1,5 s a mossa e +1 s ad abilità (altrimenti si penserebbe gratis durante le animazioni).
- **VS**: `arena/<w>/squadre/<uid>` = copia della squadra (valori di battaglia già calcolati, `vsSnap`; in lettura `vsClean` scarta i dati non validi), `…/difese/<sfidante_giorno_n>` =
  esiti. Avversari in tre fasce di potenza; dove mancano giocatori, squadre fantasma. Il computer cerca le catene e pesa la mossa che lascia (`VS_Q` = bravura).
- **Premi**: fasce in `ARN_T`, si ritirano dal lunedì aprendo l'Arena. Podio: cornice, titolo (motto del profilo), carta esclusiva. Boss abbattuto: trofeo a chi ha partecipato.
- **Invii**: `S.arn.pend` tiene i punteggi finché il server non li accetta (limite 20 s, rete, regole).
- **Guide**: Milone (sinistra) e Cinisca (destra). Immagini del 30/12 in `art-raw/arena`, importate con `tools/grafica/importa_guide.py`: ritratti, carte Speciali, icona `orb_arena.png`, sfondi `bg_arn_<raid|vs|ff>.jpg`
  (anche carte esclusive del podio).
- **Bilanciamento** (prove con i bot, 30/12): VS con un bot alla pari vince circa 50% contro il più debole, 38% alla pari, 19% contro il più forte, prima di un piccolo ritocco a favore del giocatore;
  sfide di 8-15 round; Fast & Furious 9-15 mosse con squadra adatta; boss a furia massima: squadra a terra tra 8 e 15 mosse. Da ritarare con i dati veri.
- **Da fare**: controlli lato server (Blaze) prima di aprire a tanti giocatori; App Check.

## Giocatori simulati (30/12/2026, `src/arena_bot.js`)
100 giocatori simulati riempiono Arena e classifiche finché i veri sono pochi. Sono calcolati sul telefono con un seme uguale per tutti: **su Firebase ci sono solo
giocatori veri**, quindi le statistiche lette dal database sono già pulite. Tutti e 100 fino a 100 veri, poi uno in meno per ogni nuovo giocatore, zero a 200.
Contano in classifica e per i premi; la vita del boss comprende i loro danni previsti, così la parte dei veri resta indispensabile.

> ⚠️ **PRIMA DI APRIRE IL GIOCO AL PUBBLICO** (Enrico ha chiesto di ricordarglielo): decidere se renderli riconoscibili (simbolo + riga nelle regole) e se calcolare
> i premi solo tra i giocatori veri. Ora sono senza simbolo perché il gioco è riservato a pochi amici.
- 30/12/2026 · Arena: VS e Fast & Furious senza limite al giorno, 5 energia a partita (ARN_EN, arnPay); boss sempre 3 al giorno. Cambio avversari: 3 per ogni sfida. I giocatori simulati giocano di più dalla settimana 2975. Regole Firestore aggiornate (n fino a 120 al giorno, punti VS fino a 50.000): VANNO RIPUBBLICATE.
- 30/12/2026 · DECISO da Enrico: la classifica VS resta la somma di tutti i punti della settimana (è giusto premiare chi gioca di più). Non proporre più il conteggio delle sole sfide migliori.
- 30/12/2026 · Classifiche visibili: solo Arena (boss, VS, Fast & Furious). Torre, storia e livello hanno hid:1 in OL_BOARDS: i dati continuano a salire a ogni salvataggio (olScores) per le nostre statistiche, ma i giocatori non li vedono.

## Amici e scheda del giocatore (`src/amici.js`, 30/12/2026)
- **Scheda pubblica** `schede/{uid}`: `nome`, `id` (ID amico, 16 cifre ricavate dall'uid), `lv`, `ch`, `data` (JSON < 5 KB: avatar, sfondo, cornice, motto, squadra, stelle, personaggi, carte, traguardi, badge, risultati Arena). Si riscrive solo se cambia o dopo 6 ore.
- **Amicizie** `amici/{uid}/richieste/{chi chiede}` e `amici/{uid}/lista/{amico}`: chi accetta scrive entrambi gli elenchi (le regole controllano che la richiesta esista). Massimo 50 amici; una richiesta senza risposta scade dopo 7 giorni; chi viene rifiutato non riceve avvisi.
- **Dove si chiede**: Arena › Amici (nome o ID), fine di una sfida VS, qualsiasi riga delle classifiche o di «Chi ti ha sfidato».
- **Simulati**: scelta di Enrico: il 70% accetta dopo alcune ore, gli altri non rispondono. Solo in locale (`S.fr.bot`), mai su Firebase.
- **Con gli amici** per ora si vedono solo le schede (niente sfide amichevoli, regali, classifica o prestiti: decisione di Enrico).
- **Sfondi** `SCH_BG`: 25, solo immagini già nel gioco: 2 gratis, 12 con l'oro (80.000-400.000), 11 con Arena, Traguardi e badge mensili. In Arena › Amici › Sfondo e in Bottega › Decori.
- **Regole Firestore da ripubblicare** (nuove sezioni `schede` e `amici`).

## Accesso obbligatorio e dati di gioco (`src/accesso.js`, `src/statistiche.html`, 30/12/2026)
- Sul sito pubblico si gioca solo con l'account Google e un nome. Chi è già entrato una volta può giocare senza rete. Anteprima e test: blocco spento (`window.__GATE` lo accende).
- I dati stanno nel diario dentro al salvataggio (`S.diario`, già caricato in `salvataggi/{uid}`): ultime 300 partite di tutte le modalità (esito, mosse, durata `du`, versione `vr`, abbandoni `ab`, Arena `ar`/`fd`), giornate, aperture `op`, errori `e`.
- **Lettura**: `statistiche.html` sul sito, solo per chi ha un documento `admin/{uid}` creato a mano in Firestore. «Esporta per Claude» produce un file senza nomi da analizzare.
- L'avviso sui dati compare all'accesso e una volta a chi era già registrato (`S.cloud.inf`). **Prima dell'apertura al pubblico**: informativa privacy completa e verifica dell'età (consultare un esperto).
- La lettura scarica tutti i salvataggi: va bene per decine di giocatori; oltre qualche centinaio serve un riassunto a parte.

## Classifiche, banner e aure (`src/classifiche.js`, 30/12/2026)
- Pagina a tutto schermo `lbPage(k,d)`: podio animato (chibi, icona, sfondo personale), un banner per giocatore, separatori con le fasce premio, barra fissa con posizione, posti guadagnati (`S.arn.rk`) e distacco da chi sta sopra. A fine partita si vede la posizione raggiunta.
- L'aspetto viaggia nella voce della classifica: campo `b` = `livello~sfondo~cornice~aura~motto` (max 120). **Regole Firestore da ripubblicare**; con le regole vecchie il gioco manda la voce senza `b` e legge le schede.
- **Aure** (`AURE`, 9, da 400 a 1200 diamanti): solo estetiche, valgono in banner, podio, schede. `S.sch.au` in uso, `S.sch.oa` comprate. Bottega › Online: anteprima dal vivo, primo tocco prova, secondo compra. Gli sfondi della scheda sono stati spostati lì da Decori.
- **Cornici del podio**: non in vendita, compaiono finché si è tra i primi tre.
- Immagini ancora da fare: 3 cornici podio + 9 aure (`design/prompt-cornici-gemini.txt`, importa_cornici.py). Senza, si vedono gli anelli animati in CSS.
- 30/12/2026 · Cornici: 12 scelte fra gli 8 fogli Perchance di Enrico (art-raw/icons/cornici), ritagliate da importa_cornici.py (tabella SCELTE per cambiarne una).
- 30/12/2026 · Pagina dei premi a tutto schermo e apertura del forziere di fine settimana (`src/premi.js`): forziere per fascia, scala con la propria posizione, interruttore ×2,5 del boss, difficoltà di Fast & Furious, esclusive, forzieri di gruppo. Il conto dei premi resta in `S.arn.due` finché non si ritira: prima, chiudendo la finestra senza toccare «Ritira», i premi andavano persi.
- 02/01/2027: **classifiche degli Inferi** `idan-<w>-<d>` (danni), `ivel-<w>-<d>` (piano × 10^8 + 99.999.999 − ms), `iast-<w>-<d>` (piano × 10^6 + 999.999 − mosse). ⚠️ Servono le regole nuove di `firebase/firestore.rules`: finché non sono pubblicate i punteggi restano in `S.arn.pend` e si riprova sempre più di rado (`arnFk`). I simulati partono dal 02/01/2027 13:30 UTC (`HB_T0`). Una discesa iniziata nella settimana prima non entra in classifica.
- 02/01/2027: simulati degli Inferi legati a quelli dell'Arena: stesse sessioni di gioco (`botWeek`), risultati calcolati dalla squadra della loro scheda (`botSnap`: attacco, Vita, colori), stessa bravura e velocità; il «piano degli Inferi» della scheda è quello delle loro discese della settimana.
