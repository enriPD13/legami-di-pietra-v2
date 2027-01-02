# Legami di Pietra v2 — istruzioni per Claude

> Questa è la **v2**: stessa struttura di gioco della v1 (repo `enriPD13/legami-di-pietra`, congelata), da riadattare alla nuova storia ramificata (prologo + 50 epoche + 50 filler, vedi `design/`).

Gioco web (puzzle RPG a gemme esagonali) per iPhone, remake originale ispirato a Spirit Stones.
Autore: Enrico. Si lavora e si risponde **in italiano**.

## Lo sviluppo è diviso in tre aree
Ogni sessione lavora su **una sola area**. All'inizio leggi questo file e poi il documento dell'area:

| Area | Documento | File principali |
|---|---|---|
| 1. Storia | `design/storia.md` | `src/story.js`, `src/reclute_voci.js` (che cosa dice ogni recluta quando si unisce o rimanda), `src/coppie.js` (coppie fisse: Sir Bramante e Nausicaa), testi in `src/dragon.js`, `src/guest.js`, frasi `q` e `NEWS` in `src/game.js` |
| 2. Grafica | `design/grafica.md` | `src/orologio.js` (pagina Eventi: il grande orologio di Padova, e la pagina interna comune a tutti gli eventi; elenco in `EVT`), `src/casino_ui.js` (pagina del Casinò: il tavolo verde; un gioco nuovo = una riga in `CAS_G`), `src/giro.js` (pagina Battaglia: il giro dei mondi in mongolfiera, oblò, biglietto), `src/inferi_ui.js` (pagina della Porta degli Inferi: voragine, porta, scheda del girone, schermate di fine piano), `src/mappa.js` (pagina Missione: mappa, tappe, indice dei capitoli), `src/mappe_dati.js` (generato da `tools/grafica/tappe_mappe.py`), `src/cornice.js` (cornice comune delle pagine, vedi `design/restyle.md`), `src/style.css`, `src/icons.js`, `src/fx.js`, `docs/img/`, `art-raw/`, `tools/make_*.py`, `tools/cut_*.py` |
| 3. Meccaniche | `design/meccaniche.md` | `src/varianti_mosse.js` (indole, abilità e Suprema di ogni variante), `src/game.js`, `src/battle.js`, `src/gear.js`, `src/sets.js`, `src/reclute.js`, `src/evo.js`, `src/energy.js`, `src/hell.js`, `src/daily.js`, `src/supreme.js`, `src/indole.js` (indoli dei personaggi, resistenze dei nemici), `src/supreme2.js` (Catena Suprema del boss online), `src/eventi.js`, `src/dadi.js`, `src/cripta.js` (La Cripta dei Golem), `src/costumi.js`, `src/icone.js`, `src/speciali.js`, `src/illustrazioni.js` (illustrazioni dei nemici come carte a parte), `src/buste2.js`, `src/attacchi.js`, `src/nemici_fx.js`, `src/nave.js`, `src/nave_testi.js`, `src/nave_legno.js` (stile di legno della Nave, equipaggio sul ponte), `src/nave_ordini.js` (rinforzi prima di salpare e Bacheca del porto), `src/nave_deco.js` (decorazioni della nave, nascoste finché mancano le immagini), `src/affinita.js` (affinità ed esperienza nelle Spedizioni), `src/missioni.js`, `src/giocatore.js`, `src/albumlv.js` (Livello Collezione, il grande album), `src/traguardi.js`, `src/arena*.js` (Arena online), `src/amici.js` (amici e scheda del giocatore), `src/classifiche.js` (pagina classifiche, banner, aure, Bottega › Online), `src/premi.js` (pagina dei premi e fine settimana), `src/inferi_classifiche.js` (Inferi online: tre classifiche per difficoltà e premi), `src/capodanno.js` (regalo di Capodanno 2027), `src/accesso.js` (accesso obbligatorio e diario), `src/statistiche.html` (pagina privata dei dati), `src/cloud.js`, `src/balance.js`, `src/curves.json`, `tools/sim/` |

Se una richiesta tocca un'altra area, falla pure, ma annotalo nel documento di quell'area (sezione "Registro").
Le regole di qualità comuni sono in `design/linee-guida.md` (checklist con fonti).

## Regole fisse (valgono per tutte le aree)
- Eroine glamour e adulte, petto e inguine sempre coperti. Chibi mai sessualizzati. Kaori sempre completamente vestita.
- Nessun personaggio protetto da copyright (niente somiglianze con Batman, Iron Man, Wolverine ecc.).
- In battaglia gli eroi guardano a destra.
- Colori delle classi, sempre: **Guerriero rosso, Ladro giallo, Mago blu, Arciere verde** (indipendente dalla posizione in formazione).
- Citazioni famose nei dialoghi: solo di pubblico dominio, con ironia e senza esagerare.
- **Nomi dei capitoli**: in gioco sempre «Capitolo N», mai «Epoca» o «Filler» (termini interni).
- **Minigiochi** (Casinò e futuri): stessa struttura per tutti. Una risorsa che si ricarica a tempo, in alto a sinistra con il conto alla rovescia (`.ntlanci`); ogni partita ha una durata, con il tempo che resta al centro del piede (`.nttime`, «alla fine»). Acquisto con i diamanti nel primo pulsante del piede: 50, poi 100, al massimo 2 al giorno. Oggi: dadi e Scalata 1 ogni 2 ore e 3 giorni a partita; Cripta 1 chiave ogni 8 ore e 24 ore a partita.
- **Mondi nascosti**: «Nascosto: sì» in `bonus/<nome>/capitolo.txt` toglie un capitolo bonus dal gioco senza cancellare niente (oggi: weapon-x, per i nomi protetti). Non riattivarlo senza che Enrico lo chieda.
- **Ogni carta nuova va in una busta** (Bestiario, eroine, equipaggiamento, carte di modalità nuove) e ogni nemico nuovo ha la sua carta nel Bestiario: lo controlla `tools/test/carte.py`. Fanno eccezione solo i set e i costumi venduti nei negozi degli eventi, le varianti e le carte esclusive dell'Arena (trofei e podi, gruppo `arn`: si vincono nelle classifiche).

## Flusso di lavoro dopo ogni modifica
1. `git pull` prima di iniziare (altre sessioni possono aver lavorato su altre aree).
2. Modifica i file in `src/` (mai `docs/index.html` a mano).
3. `python3 tools/build.py` e `tools/test/run.sh` (test automatici con Playwright: tutte le righe «err []», oggi 31).
4. Commit e push su `main` (repo `enriPD13/legami-di-pietra-v2`), poi di nuovo `python3 tools/build.py` e commit "build" perché il numero di versione dipende dal numero di commit.
5. Pubblica l'anteprima su Claude: artifact "Legami di Pietra v2" (slug in `design/README.md`) con `publish_files`, di solito solo `index.html`. Limite 512 file: se si aggiungono immagini, toglierne di obsolete.
6. Aggiorna il documento dell'area: stato, backlog e una riga nel Registro.

## Report delle partite
Quando Enrico manda un'esportazione (sua o di tutti i giocatori), seguire «Lettura dei report delle partite» in `design/meccaniche.md` e usare `tools/sim/report.py`: confronta prima e dopo i cambi di bilanciamento. A ogni cambio importante di difficoltà o premi aggiungere la versione a `FASI`.

## Come è montato il gioco
`tools/build.py` unisce in `docs/index.html`: `head.html` (con `style.css` al posto di `/*@STYLE*/`) + `game.js` (con `story.js` al posto di `/*@STORY*/` `sets.js` al posto di `/*@SETS*/` e `reclute.js` al posto di `/*@RECLUTE*/`) + gli altri file JS in ordine fisso.
`--test` produce `build/test.html` con agganci per i test (`__ev`, `__show`, `__start`, `__finish`, `__NOENERGY`, `__NODRAGON`).
Il salvataggio è in `localStorage` alla chiave `legami-di-pietra-v2` (la v1 usa `valle-lucciole-v1`); ogni modifica alla struttura dei dati richiede una migrazione (vedi `migItems`, `mig7`, `S.it3` in gear.js).
