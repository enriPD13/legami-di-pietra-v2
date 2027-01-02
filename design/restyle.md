# Restyle dell'interfaccia (dal 01/01/2027)

Obiettivo di Enrico: portare tutti i menu allo stile dell'Arena online (nata il 30/12/2026). Escluso il gameplay (tabelloni, battaglia).
Atlante delle schermate: 50 pagine fotografate e confrontate (script da rifare con Playwright: una pagina per funzione di apertura).

## Cosa rende riconoscibile l'Arena
1. Una sola testata: indietro quadrato a sinistra, titolo, informazione utile a destra.
2. Copertina illustrata con un protagonista; un colore d'accento per sezione (`--ac`, `--ac2`).
3. Numeri in riquadri corti, pochi testi; la spiegazione lunga sta dietro a un pulsante.
4. Una sola azione principale, dorata, larga, fissa in basso.
5. Cornici sottili luminose su fondo scuro, non legno o velluto dietro ai testi.

## Problemi misurati
- 5 testate diverse (Arena; placca rossa di Casinò e Nave; finestra dorata di Missioni, Premi, Trama; titolo centrato di Eventi, Inferi, Mondi; nessun titolo in Squadra, Bottega, Buste) e 4 modi di chiudere.
- style.css: 40 dimensioni di testo (161 dichiarazioni su 778 sotto i 12 px), 22 raggi degli angoli, oltre 900 colori.
- Bottega: 8 schede su due righe e una nota di 4 righe prima della merce; titoli illeggibili sullo scaffale; prezzi spenti quando non si può comprare.
- Squadra: il riquadro dell'eroina occupa due terzi dello schermo anche in Zaino, Abilità e Personaggi.
- Vittoria: la schermata più vista è la più spoglia.

## Tappe
- [x] 0. Prototipo: negozi a moneta propria (`evShop`: Casinò, Natale, Porto).
- [x] 1. Basi: cornice comune `.arw.uibg` (testata, sfondo del luogo in trasparenza con `--pbg`, accento `--ac`/`--ac2`, pulsanti spenti leggibili, note di due righe che si aprono). Si completa man mano che le pagine ci entrano.
- [x] 2. Bottega.
- [x] 3. Casinò (menu: tre schede col padrone di casa, un tocco e si gioca) e Nave (Porto con la Vetraia in copertina e 6 riquadri; tutte le pagine da `navPage`).
- [x] 4. Eventi, Inferi, Mondi bonus, Missioni, Premi, Trama, Traguardi, profilo.
- [x] 5. Squadra, scheda del personaggio, Carte, Buste.
- [x] 6. Vittoria e sconfitta, scheda del livello.
- [ ] 7. Home lasciata com'era (già forte). Resta la pulizia: togliere da `style.css` le regole vecchie ormai coperte da quelle in fondo.

### Strumenti comuni (`src/cornice.js`)
- `uiPage({close,t,ac,ac2,bg,right,go,cls})`: porta una vecchia finestra `.pkbox` nella cornice (indietro in alto, pulsante `go` in basso) spostando i nodi, quindi senza ricollegare i pulsanti.
- `SHOP_CV`/`shpCover`: copertina, colore e «?» di ogni reparto della Bottega. Reparto nuovo = una riga in `SHOP_CV`.
- Le finestre `.dlw` (Missioni, Premi, Trama) e `.clw` (Livello Collezione) sono pagine intere solo via CSS.
- Note oltre 130 caratteri: due righe che si aprono al tocco, in automatico.
- Fine partita: `vcImg` per i premi a riquadri, sfondo del capitolo in `--vbg` (Inferi: il girone).

## Regole per le pagine nuove
Testo mai sotto 12 px; tocchi da 44 px; 3 raggi (12, 16, 20); un accento per sezione; prezzo sempre leggibile anche se non si può comprare; note di più di 2 righe dietro al «?».

## Decisioni di Enrico (01/01/2027)
- La pagina **Squadra resta com'era prima del restyle** (testata grande, menu sotto): non rifarla.
- Le file che scorrono in orizzontale devono farlo capire: `scHint(el)` mette le frecce ai lati; se le voci ci stanno tutte, meglio senza scorrimento (Carte: 5 colonne).
- Stile del negozio del Casinò approvato, con lo sfondo leggermente visibile e colori di contrasto scelti bene.
- Stessa struttura per tutti i luoghi, colori propri: Casinò oro `#ffb648`, Nave turchese `#5fd8d0`, Natale azzurro `#7fd0ff`; nel Casinò Rubina giallo, Mulinello rosso, Ossidiana verde.
- Copertine solo con immagini già nel gioco.
- Ordine: prima Casinò e Nave, poi Bottega e le altre tappe.

- (01/01/2027) Niente riquadri di spiegazione in pagina: vanno dietro al «?» con `infoB`/`infoMv` (cornice.js) o con `info:` in `uiPage`. In pagina restano solo le informazioni che cambiano (tempi, conteggi).

## Nave di legno (scelte di Enrico, 02/01/2027): fatta in `src/nave_legno.js` e `.nvwd` in style.css
- Legno **caldo color miele**; testi lunghi su pergamena, pulsanti come targhe d'ottone, testata = trave con corda.
- Pagina principale: veliero grande in alto, sotto **sei insegne appese** a corde.
- **Equipaggio solo nella principale**, un membro diverso ogni giorno (Soraia, Teo, Mirella, Odoardo, Corvo, Tiro).
- Movimenti (spenti con «riduci movimento»): insegne che dondolano, luce di lanterna, veliero che rolla, pagine che si srotolano.
- Stanze riconoscibili: Cantiere banco da lavoro, Diario quaderno, Taglia manifesto inchiodato, Spedizioni lavagna del molo, Bottega bancone. Riempire i vuoti di Spedizioni, Cantiere, Affinità, Bottega.
- Immagini: `design/prompt-materiali-nave-gemini.txt` (6 pezzi, da usare con border-image).
