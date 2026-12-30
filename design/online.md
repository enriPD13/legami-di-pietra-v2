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

## Arena (decisa il 30/12/2026, da sviluppare)
- Tre modalità settimanali con classifica e premi (oro, diamanti, carte esclusive) + missioni giornaliere online. Piano gratuito.
- **Fast & Furious** (prima da fare): un boss normale a rotazione, 3 difficoltà, iscrizione a una sola a settimana, 4 personaggi,
  stesso seme per tutti, cronometro che non conta le animazioni, classifica sul tempo, 5 tentativi al giorno.
- **Boss settimanale**: boss esistente ingrandito e infuriato a fasi (75/50/25%), vita in comune che si somma partita dopo partita,
  8 personaggi (due squadre da 4 che si danno il cambio; da valutare tutti e 8 in campo rimpiccioliti, come Spirit Stones),
  limite di mosse per partita, 3 tentativi al giorno, premi di gruppo a tappe e premi di classifica migliori se il boss muore.
- **VS**: squadra di difesa salvata nel cloud, l'avversario è guidato dal computer; **tabellone in comune a turni alternati**
  (il computer sceglie le mosse sul tabellone), 4 personaggi, 5 tentativi al giorno, punti da vittorie/sconfitte e danni, squadre fantasma finché i giocatori sono pochi.
- Premi per fascia percentuale. Guide: Milone di Crotone (sinistra) e Cinisca di Sparta (destra), prompt in `design/prompt-arena-perchance.txt`.
