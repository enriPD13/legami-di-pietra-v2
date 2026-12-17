# Area 2 — Grafica

Tutto ciò che il giocatore vede: stile delle immagini, interfaccia, animazioni, leggibilità e accessibilità visiva.

## File di questa area
- `src/style.css`: tutto lo stile dell'interfaccia. La build lo inserisce in `head.html` al posto di `/*@STYLE*/`.
- `src/head.html`: struttura HTML delle schermate (menu, barra in basso, pannelli).
- `src/icons.js` (icone), `src/gems.js` (disegno delle gemme), `src/fx.js` (effetti).
- Disegno della battaglia in `src/battle.js`: funzioni `scene`, `draw` e `fit`. È condiviso con l'area Meccaniche.
- `docs/img/`: immagini pubblicate.
- `art-raw/`: immagini originali prima della lavorazione.
- Strumenti in `tools/`:
  - `make_heroes.py`: carte e chibi delle eroine. `HFLIP` per girarle a destra, `FACE` per il ritaglio del volto.
  - `make_dialog_chibi.py`: ritratti nei dialoghi.
  - `make_portraits.py`, `cut_portraits.py`: ritratti.
  - `cut_sprite.py`: scontorno dei nemici. Se il nemico guarda a destra va aggiunto a `flip.txt`.
  - `make_map.py`: mappe dei mondi.
  - `make_supreme.py`: illustrazioni delle Suprema.
  - `make_variants.py`: carte Variante.
  - `make_orbs.py`: pulsanti tondi del menu.
  - `make_chibi.py`: chibi.
  - `add_items.py`: immagini degli oggetti.

## Stato attuale (bibbia)
**Stile:**
- Carte delle eroine in stile glamour.
- Chibi per le battaglie e i dialoghi.
- Eroi maschili con armature classiche.
- Sfondi illustrati in stile fantasy o anime.
- Interfaccia viola scuro e oro, con i font Cinzel per i titoli e Nunito per i testi.

**Colori delle classi** (anche gemme, cornici e anelli): Guerriero rosso `#ff5a2a`, Ladro giallo `#ffc531`, Mago blu, Arciere verde.

**Immagini presenti:**
- 13 sfondi, 28 immagini di eroi tra carte e chibi, 15 ritratti per i dialoghi, 21 ritratti.
- 62 sprite di nemici, 8 illustrazioni, 13 Suprema, 26 Varianti 1.
- 319 oggetti, 8 mappe, 4 sfere del menu.

**Generazione delle immagini:**
- **Metodo automatico (senza estensione):** Claude usa Perchance nel Chrome dell'utente (Claude in Chrome): scrive il prompt, genera 2 immagini, poi con JavaScript allunga l'iframe del generatore e lo sposta in alto (`__show(1)`, `translateY(-345px)`) così le due immagini stanno ferme nello schermo, e le cattura con lo zoom a scala 1 (375×563 px, file in `/tmp/claude-tool-results/`). Il mouse va spostato fuori dalle immagini prima dello zoom. Le catture vanno in `~/gen/cNN/` con il nome `N__cNN_codice__x_1.png` e si importano con `tools/grafica/importa.py`.
- Si usa Perchance nel browser, con un'immagine per generazione per risparmiare crediti.
- Scelta tra le proposte: la più sexy per le donne (sempre entro le regole), la più aggressiva per gli uomini.
- Gli oggetti vengono ritagliati a 240×360.
- Canva è un'alternativa quando ci sono crediti.

**Layout:**
- Lo sfondo occupa tutto lo schermo e la barra in basso è bassa e trasparente.
- In battaglia la griglia di gemme sta in fondo e lo spazio in più va alla scena (variabile `DYT` in `battle.js`).

**Limite dell'anteprima su Claude:** al massimo 512 file pubblicati. Oggi sono circa 447.

## Regole dell'area
Le regole fisse sono in `CLAUDE.md`: eroine adulte e coperte, chibi non sessualizzati, Kaori vestita, niente personaggi protetti, eroi rivolti a destra. In più:
- Le immagini dei personaggi devono essere coerenti tra carta, chibi e ritratto, con stessi colori e stesso costume.
- **Regole delle immagini (dic 2026, Enrico):**
  - Chibi in stile super deformed ben definito: testa molto grande (circa metà dell'altezza), corpo piccolo; vale per eroi e nemici.
  - Il chibi è il più fedele possibile alla carta: stesso costume, colori, capelli e accessori (nel prompt del chibi si descrive il costume uscito nella carta). I chibi non sono mai sessualizzati.
  - Figure femminili nelle illustrazioni: il più succinte possibile, in pose sensuali da pin-up; sempre adulte, petto e inguine coperti, nessun nudo (regola fissa di CLAUDE.md). Eccezione: figure religiose (sante, mistiche) restano sobrie.
  - Figure maschili: accattivanti e dinamiche, con fisici vari (magri, grassi, normali, robusti), non per forza muscolose.
  - Regole applicate nei prompt da `tools/grafica/guida.py` (`SEXY`, `BUILD_M`, `STYLE_CHIBI`, `STYLE_SPR`).
- Le soglie di leggibilità sono in `linee-guida.md`, ambito 2:
  - target toccabili di almeno 44×44 pt;
  - testo di almeno 11 pt (17 pt per il testo normale);
  - contrasto del testo almeno 4,5:1;
  - sopra gli sfondi illustrati il testo va su una velatura scura.
- Rispettare `prefers-reduced-motion` per animazioni lunghe o lampeggianti, con al massimo 3 lampi al secondo.

## Liste di lavoro
- **`design/guida-immagini.md`: guida unica da seguire, un capitolo alla volta** (prompt per Perchance, nomi dei file, formati). Generata con `tools/grafica/guida.py` da `tools/grafica/guida_dati.txt` (ambientazione e 4 nemici per capitolo).
- `design/grafiche-capitoli.md`: tutte le immagini dei capitoli 4-104 (mappe, sfondi, nemici, boss, personaggi nuovi), generata con `tools/grafica/lista_grafiche.py`.
- `design/set-armature.md`: i 404 set di armature dei capitoli e i 22 dei mondi 1-11, generata con `tools/gear/lista_set.py`.


## Backlog
- [ ] **Vespero e i finali:** sfondo di Vespero (cenere chiara, Pietre crepate, teche), ritratto di Teodoro senza volto, e un'illustrazione per ciascuno dei 5 finali.
- [ ] **Epoche 46-50 e filler 46-50:** reclute Nancy Wake, Margot Laine, Kennedy, Rex Valentine, Gandhi, Nia, Gorbačëv, Ilse Frost, Malika Pennadoro, Zero; boss Churchill, Tom Valiant (nessuna somiglianza con Capitan America), Čajka, Amara Sol, Indira Gandhi, Ravi Anand, Rautenmutti, Lukas Brandt, Sir Tim Ragnatela, Hex. Sfondo dell'Archivio e della soglia di Vespero.
- [ ] **Epoche 41-45 e filler 41-45:** reclute Harriet Tubman, Cole Harlan, Marie Curie, Capitano Nemo, Wilson, Ida Croce, Kollontaj, Vera Snežnaja, Hannah Arendt, Jack Calloway; boss Gen. Ferrocatene, Rosamunda, Edison, Mina Harker, Kaiser Baffobronzo, Hans Lindner, Lenin, Rasputin, il Grande Oratore (senza simboli reali), Rita Malloy.
- [ ] **Epoche 36-40 e filler 36-40:** reclute Elizabeth Fry, Elizabeth Lavenza, Washington, Ichabod Crane, Olympe de Gouges, Aurore de Valmont, Cristina di Belgiojoso, Jean Valjean, Cavour, Rosalia; boss James Watt (macchina a vapore), Victor Frankenstein, Abigail Adams, Katrina e il Cavaliere senza testa, Napoleone, Dantès, Metternich, Javert, Anita Garibaldi, Principe di Montefalco. Il gioco ha superato 1 MB: valutare la compressione dei testi.
- [ ] **Epoche 31-35 e filler 31-35:** reclute Galileo, Münchhausen, Okuni, Richelieu, Simplicius, Luigi XIV, D'Artagnan, Voltaire, Gulliver; Hotaru (muore, serve un ritratto per la scena); boss Merian, Margaret Cavendish, Ieyasu, Musashi, Cristina di Svezia, Mamma Pagnotta e il Golem, Maintenon, Milady, Émilie du Châtelet, Regina di Brobdingnag. Custodi Orfeo e Talia.
- [ ] **Epoche 26-30 e filler 26-30:** reclute Leonardo, Tancredi, Mara Branković, Giustiniani, Colombo, Ramiro, La Malinche, Nayeli, Katharina von Bora, Agnese; boss Isabella d'Este, Caterina Sforza, Maometto II, Anna Notaras, Isabella di Castiglia, Itzel, Cortés, Kan, Lutero, Faust. Serve uno sfondo per la teca dei Custodi (epoca 30).
- [ ] **Epoche 21-25 e filler 21-25:** reclute Michele Cerulario, Teofano, Saladino, Rashid, Matilde di Canossa, Teodolinda, Sorghaghtani Beki, Sō Hayato, Caterina da Siena, Albane de Roche; boss Zoe, Guglielmo da Volpiano, Eleonora d'Aquitania, Sibilla, Federico Barbarossa, Ser Smargiasso, Gengis Khan, Khutulun, Boccaccio, Sire Anselmo. Mancano sfondi per Bisanzio, la steppa, il gotico.
- [ ] **Epoche 16-20 e filler 16-20:** reclute Dihya, Antarah, Dhuoda, Bradamante, Leif Erikson, Lagertha, Al-Khwarizmi, Li Qingzhao, Sherazade, Lin Chong; boss Hassan, Layla, Carlo Magno, Orlando, Freydís, Ragnar, Fatima al-Fihri, Bi Sheng, Sindbad, Hu Sanniang. Mancano sfondi propri per il Nord (fiordi), la Cina Song e la palude.
- [ ] **Epoche 11-15 e filler 11-15:** reclute Ottaviano Augusto, Tito Callido, Guan Yu (con rispetto: è venerato), Zhang Qian, Elena Flavia Giulia, Ipazia, Odoacre, Re Artù, Teodora, Crisanto; boss Livia, Lucilla, Diaochan, Ban Zhao, Costantino, Cassio Varo, Galla Placidia, Morgana, Giustiniano, Teodata. Mancano anche le immagini degli oggetti 2151-2159 (anello di Aurora ecc.).
- [ ] **Epoche 6-10 e filler 6-10:** illustrazioni di Budai (guida comica, ruolo fisso), di 9 reclute nuove (Maitreyi, Sun Wukong, Pericle, Eracle, Alessandro, Talestri, Sofonisba, Vedova Qing, Fiocco di Giada) e di Cesare in versione nuova; boss Ashoka, Xiwangmu, Aspasia, Atena, Olimpiade, Efestione, Cornelia, Duro, Qin Shi Huang, Spada del Vento.
- [ ] **Filone v2, epoche 1-5 e filler 1-5: tutta la grafica è provvisoria.** Per i 20 nuovi personaggi i ritratti sono medaglioni con l'iniziale. Servono: carta, chibi e ritratto delle 10 reclute (Uomo di Cro-Magnon, Iska, Donna di Çatalhöyük, Selvaggia, Enheduanna, Gilgamesh, Axotas, Elena, Hiram I, Tanit); illustrazione e sprite dei 10 boss (Lucy, Brunto, Ötzi, Ruk, Hammurabi, Ishtar, Eritha, Ulisse, Didone, Melqart); sfondi e mappe per Paleolitico, Neolitico, Stonepunk ed Età dell'Oro (ora riusano la Valle con una tinta). Mesopotamia, Egeo e Fenici riusano Egitto, Grecia e Roma.
- [ ] **Accessibilità per daltonici:** le gemme si distinguono solo per colore, e rosso e verde si confondono. Serve un simbolo per ogni colore dentro la gemma (es. fiamma, goccia, foglia, stella) e lo stesso simbolo negli anelli degli eroi. *(linee guida WCAG 1.4.1 e GAG)*
- [ ] **Carte dei mostri:** illustrazioni vere, coerenti con i chibi, al posto dei chibi nelle carte da collezione del Bestiario.
- [ ] **6 immagini mancanti** del set raro di Aurora: oggetti 2151, 2152, 2153, 2156, 2157, 2159.
- [ ] **Suprema di Grifo:** illustrazione `sup_grifo.jpg`. Grifo ora è rosso (Guerriero): l'illustrazione va su toni fuoco.
- [ ] Controllo delle dimensioni dei pulsanti e dei testi piccoli in tutte le schermate (sotto 44 pt e sotto 11 pt).
- [ ] Spazio nuovo in alto nella battaglia: decidere quali elementi aggiungere (meteo, compagni, nome del mondo, indicatori).
- [ ] Verificare sul telefono vero i margini della barra in basso e della battaglia.

- [ ] **Set di armature dei capitoli:** 404 set da illustrare (una tavola per set con gli 8 pezzi, nei colori della classe e nello stile del capitolo, poi le icone ritagliate). Lista completa in `design/set-armature.md`. Anche i 22 set dei mondi 1-11 vanno ricontrollati: ora ogni set ha una sola arma e un solo colore di classe.
- [ ] **Tana del Tasso (Grifo):** mappa dedicata a 7 livelli (oggi usa la mappa delle Isole del Cielo), sfondo di battaglia, nemici a tema scavi.
- [ ] **Menu Battaglia · Mondi bonus:** immagine per ogni mondo nelle schede (oggi la carta della recluta) e icona del mezzo che porta ai mondi bonus, quando la storia lo decide.

## Registro
- 2026-12-08: CSS spostato da `head.html` a `src/style.css`, senza modifiche (build identica).
- 2026-12-03: barra in basso più bassa e trasparente; battaglia con griglia in fondo e scena più alta.
- 2026-12-08 (v2): annotati i lavori per i set di armature (lista in `design/set-armature.md`), la mappa della Tana del Tasso e le schede dei mondi bonus. Pallino del colore di classe nella scheda dell'oggetto (`CLSC` in game.js).
- 2026-12-08 (v2): lista completa delle grafiche dei capitoli 4-104 in `design/grafiche-capitoli.md` (101 mappe, 101 sfondi, 404 nemici comuni, 101 sprite di boss, 202 personaggi nuovi da ritrarre, 5 illustrazioni dei finali), generata dai dati del gioco.
- 2026-12-08 (v2): `grafiche-capitoli.md` aggiornata: le 97 reclute sono giocabili e servono 7 immagini ciascuna come gli eroi esistenti; nemici comuni e boss con sprite di battaglia e carta del Bestiario come quelli esistenti. Segnaposto delle reclute disegnati in `reclute.js` (`rcPh`).
- 2026-12-08 (v2): guida unica alle immagini `design/guida-immagini.md`: per ogni capitolo 4-104 sfondo, mappa, 4 nemici (sprite e carta del Bestiario), boss, recluta (carta, chibi, Suprema, Variante 1), altri personaggi, 4 set; più i 5 finali. 2120 immagini da generare. I nemici comuni hanno ora nome e descrizione in `guida_dati.txt`.
- 2026-12-08 (v2): lotti di prompt per capitolo in `design/prompt/` (quadrate e verticali, con i nomi dei file), per generare con un'estensione di automazione di Perchance. Le immagini nuove vanno su GitHub Pages (`docs/img/`): l'anteprima su Claude non può caricare immagini esterne (solo file propri, massimo 512).
- 2026-12-09 (v2): **capitolo 4, prime immagini vere** (Perchance con estensione di automazione, file in `Download\Perchance`, grezzi in `art-raw/c04/`): sfondo `bg_c04`, mappa `map_c04`, 4 nemici `spr_c04_0-3`, boss Lucy `spr_c04_b`, chibi della recluta `spr_rc_cromagn` (+ Variante 1). Collegate con `EP_ART` (epoche.js) e `RC_ART` (reclute.js). Mancano: 3 set su 4 (c'è solo la tavola del Guerriero, da ritagliare), tutto il lotto 3 (carte e Suprema). Il quarto nemico è diventato «Sciamano delle zanne».
- 2026-12-09 (v2): prompt delle persone: eroine di fantasia (filler, miti) glamour provocanti e succinte, sempre con petto e inguine coperti; figure storiche reali glamour dignitoso con i tratti della loro terra; chibi mai sessualizzate; eroine di fantasia di tutte le etnie con colori a volte esagerati (`heroine()` in tools/grafica/guida.py). Ogni prompt dei lotti comincia con il codice del file.
- 2026-12-09 (v2): capitolo 4 completato tranne i set: carte del Bestiario `ill_c04_0-3` e `ill_c04_b`, ritratti `pt_c04_b` (Lucy) e `pt_cromagn`, carta `hero_cromagnCard`, chibi nuovi (e Variante 1), pronte `sup_cromagn` e `v1_cromagnCard` da collegare. Set: tavole di Guerriero, Mago e Arciere in `art-raw/c04/`, da ritagliare in pezzi (lavoro da fare per più capitoli insieme); la tavola del Ladro è venuta sbagliata e va rigenerata.
- 2026-12-09 (v2): **capitolo 5** importato con il nuovo `tools/grafica/importa.py` (tavola delle proposte, poi importazione con le scelte): sfondo, mappa, 4 nemici con carte, boss (da rifare: è uscito un cavaliere, non un capotribù dell'età della pietra), Iska con carta, chibi, ritratto, Suprema e Variante 1 pronte. Prompt corretti: abiti tipici dell'ambientazione (niente armature medievali fuori luogo) e ruolo del boss preso dalla bibbia.
- 2026-12-09 (v2): boss del capitolo 5 rifatto (capotribù con teschio di dinosauro). **Capitolo 6** in parte: sfondo, mappa, 4 nemici, boss Ötzi (sprite), chibi della Donna di Çatalhöyük; mancano carte e ritratti (`EP_NOCARD`). Lotti riorganizzati: lotto 1 «essenziale» (10 immagini bastano per il capitolo nel gioco), lotto 2 carte e varianti, lotto 3 set; tutto Portrait.
- 2026-12-09 (v2): capitolo 6 completato (carte del Bestiario, carta del boss Ötzi, carta, Suprema e Variante 1 della Donna di Çatalhöyük) con il metodo di cattura in Chrome; l'estensione di automazione aveva finito la quota.
- 2026-12-09 (v2): prompt delle persone con tratti unici e fissi per personaggio (`traits()` in guida.py: viso, occhi, naso, capelli, barba, età, corporatura, segno particolare), eroine di fantasia più sensuali (sempre adulte, petto e inguine coperti), uomini carismatici; le figure storiche reali restano glamour ma dignitose.
- 2026-12-09 (v2): **capitolo 7 completato** con la cattura in Chrome: carte dei 4 nemici (Bestiario attivo, `EP_NOCARD` vuoto), Suprema, carta e chibi della Variante 1 di Selvaggia, e i 4 set (32 pezzi `item_20280-20317`). Nuovo `tools/grafica/taglia_set.py`: `trova` numera gli oggetti di una tavola, `taglia` li ritaglia (per numero o rettangolo a mano) e li posa sullo sfondo sfocato del capitolo. Suprema e Variante 1 delle reclute sono pronte ma non ancora collegate nel gioco (serve la programmazione, area Meccaniche).
- 2026-12-09 (v2): **capitoli 4–6 completati**: rifatti tutti i 12 set (prima erano armature medievali o mancavano) con materiali dell'epoca (avorio e pelliccia; ossa di dinosauro, squame e ambra; pietra levigata, lana, argilla e rame), tagliati con `taglia_set.py` in 96 pezzi `item_20160-20277`. `taglia_set.py` ora scarta i frammenti minuscoli e rende trasparenti i buchi bianchi. Prompt dei set in `guida.py` aggiornati (materiali tipici dell'epoca, «empty objects without any person», griglia 4x2) e file `design/prompt/` rigenerati.
- 2026-12-09 (v2): **capitolo 8 (Sumer) completato** in un'unica passata: sfondo, mappa, 4 nemici con carte (Soldato di Lagash, Scorpione del canale, Tavoletta vivente, Leone di Ur), Hammurabi (sprite e carta), Enheduanna (chibi, carta, Suprema, Variante 1 in abito da festa Akitu, sobria perché figura storica), 4 set tagliati (`item_20320-20357`).
- 2026-12-09 (v2): **capitoli 9 (Mesopotamia sandalpunk) e 10 (Creta minoica) completati**: sfondi, mappe, nemici con carte, boss (Ishtar, Eritha), reclute Gilgamesh e Axotas con Suprema e Variante 1, 8 set tagliati. Capitolo 11 iniziato e sospeso (in `/home/claude/gen/c11` solo sfondo, mappa e Oplita acheo, non importati). Da qui si generano due prompt in parallelo su due schede di Perchance.
- 2026-12-09 (v2, da sessione Meccaniche): nuova grafica della carta personaggio con bordi neon per rarità, sigla, esagono classe con simbolo nero, pallini equipaggiamento, gemma elemento (CSS in fondo a style.css, classi `.nk .nr0-7`).
- 2026-12-09 (v2): carte equipaggiamento con gli stessi segni delle carte eroe: bordo neon per rarità, sigla, esagono classe con simbolo nero, stelle 1-8; intestazione della scheda oggetto nel colore della rarità; nome di chi lo indossa e numero copie spostati in alto a destra.
- 2026-12-09 (v2): animazione di fusione: due carte della rarità di partenza si avvicinano e diventano la carta della rarità successiva (colore della nuova rarità), non più la carta più rara posseduta; vale per eroi, reclute, Varianti e oggetti. Gemma dell'elemento colorata senza gradiente (prima a volte risultava grigia).
- 2026-12-09 (v2): **controllo direzione dei personaggi** (contact sheet di tutti gli sprite di battaglia e i ritratti dei dialoghi). Specchiati i file che guardavano dalla parte sbagliata: eroi `hero_bramanteChibi.png`, `spr_rc_iska.webp`, `spr_rc_catalhoyuk.webp` (ora a destra); nemici `spr_grecia_2`, `spr_sengoku_0`, `spr_c06_2`, `spr_c10_1` (ora a sinistra). Dialoghi: alleati (Lumen, Gnocco, eroi del primo gioco, Grifo, Splendore) spostati a sinistra; `SPK[k].flip=1` specchia il ritratto via CSS (`.pt.flip`) per Lumen, Bramante, Splendore, Collezionista, Ruk, Hammurabi (regola in fondo a `giocatore.js`). I ritratti quasi frontali non sono stati toccati. Regola per le nuove immagini: eroi e buoni guardano a destra, nemici e cattivi a sinistra.
- 2026-12-09 (v2): **correzione direzione**: annullate le modifiche ai dialoghi (lati e ritratti specchiati tornano come prima; tolti `SPK.flip` e `.pt.flip`). La regola riguarda solo i chibi di battaglia: alleati a destra, nemici a sinistra. Nuovo controllo di tutti gli sprite: specchiati anche `spr_dragon`, `spr_grecia_0` (nemici ora a sinistra) e `spr_rc_cromagn`, `spr_rc_selvaggia`, `spr_rc_iska_v1`, `spr_rc_catalhoyuk_v1` (reclute ora a destra).
- 2026-12-09 (v2): il Guerriero miceneo (`spr_c10_1`) risultava ancora rivolto a destra: il file è giusto (specchiato), ma i browser tenevano la copia vecchia. `tools/build.py` ora aggiunge `?v=IMGV` a tutti gli sprite `spr_*` e ai chibi degli eroi: quando si modifica un'immagine esistente basta aumentare `IMGV`. Ricontrollati tutti gli sprite di battaglia: nessun altro rivolto dalla parte sbagliata.
- 2026-12-09 (v2): secondo controllo della direzione, guardando anche i personaggi quasi frontali ma girati di tre quarti. Specchiati i nemici `spr_c10_b` (Eritha), `spr_c09_b`, `spr_c08_b`, `spr_heroes_b`, `spr_sengoku_b` (ora a sinistra) e le reclute `spr_rc_axotas`, `spr_rc_gilgamesh`, `spr_rc_gilgamesh_v1`, `spr_rc_enheduanna_v1` (ora a destra). IMGV portato a 5.
- 2026-12-09 (v2): grafica delle buste di espansione: due colori propri per capitolo (tonalità con l'angolo aureo, `hsl`), tre chibi del capitolo (boss, recluta, nemico scelto) composti in CSS sulla busta; all'apertura le tre buste mostrano le carte illustrate di boss, recluta e nemico (capitoli con grafica). Nessun file immagine nuovo.
- 2026-12-09 (v2): **Porta degli Inferi, nuova grafica dei piani** (`hellCard` in hell.js): schedine alte con colore che scende dall'oro (piano 1) al viola (piano 9), sfondi dall'archivio (`HELL_BG`: c05, roma, egitto, sengoku, c10, battle, neon, team, orbit), numero grande, premio e fino a 3 chibi dei nemici del piano a destra; piano finale alto il doppio con l'illustrazione del boss come sfondo e il suo chibi a destra; spunta verde sui piani già superati. L'oro mostrato è quello vero del piano (prima restava la vecchia formula).
- 2026-12-09 (v2): **correzione**: alcuni specchiamenti di oggi erano sbagliati perché giudicati da armi e corpo. La regola giusta è guardare il volto: se il viso è spostato a destra dentro la testa (orecchio o capelli a sinistra), il personaggio guarda a destra. Ripristinati gli originali di `spr_grecia_0` (l'oplita), `spr_dragon`, `spr_rc_cromagn`, `spr_rc_selvaggia`, `spr_rc_gilgamesh`, `spr_rc_gilgamesh_v1`, `spr_rc_enheduanna_v1`. Restano specchiati (corretti) Eritha e gli altri boss `c08_b`, `c09_b`, `heroes_b`, `sengoku_b`, le reclute `axotas`, `iska_v1`, `catalhoyuk_v1`. IMGV 6.
- 2026-12-09 (v2): copertina delle buste di espansione nella schermata Buste: sfondo di battaglia del capitolo (`bg_<capitolo>.jpg`) con sopra i tre chibi; all'apertura restano le carte illustrate.
- 2026-12-09 (v2): Inferi: schermata fissa (niente scorrimento), la torre intera sta nello schermo (piano finale 2 parti, gli altri 1 parte ciascuno, griglia a righe uguali, testi che si adattano all'altezza). Schede allineate: la classe `top` del piano finale prendeva lo spostamento della classe generica `.top` del menu, rinominata `hfin`. Premi abbreviati.
- 2026-12-09 (v2): buste: anche le tre base con sfondo di battaglia (Valle `bg_battle`, Portali Antichi `bg_roma`, Portali Futuri `bg_neon`) e due eroine (Brace+Silvana, Aurea+Cleopatra, Nerea+Kaori); le espansioni mostrano solo i due personaggi principali del capitolo: recluta a sinistra e boss a destra.
- 2026-12-09 (v2): copertina delle buste rifatta: area dell'immagine divisa in 3 triangoli (centrale con la punta in basso, due laterali) separati da una linea nel colore della busta; in ognuno l'immagine illustrata di un personaggio. Valle: Silvana, Treant, goblin; Portali Antichi: Cleopatra, Cesare, Tomoe; Portali Futuri: Kaori, Ix-9, Vipra; espansioni: recluta al centro, boss a sinistra, nemico scelto a destra (capitoli senza grafica: chibi provvisori).
- 2026-12-09 (v2): barra in alto di mappa e negozio: il titolo è solo «Capitolo N» / «Epoca N» / «Filler N» (`chShort`), così oro, diamanti ed energia ci stanno; il nome del capitolo (`chNameOnly`) sta sopra la mappa, sopra al contatore del drago, al posto dell'etichetta.
- 2026-12-09 (v2): copertina buste: divisione a Y dal centro (spicchio in alto fino al 56%, due spicchi laterali), parti quasi uguali; in ogni spicchio busto e testa del personaggio al centro (in alto immagine al 88% di larghezza, ai lati ingrandita a 165% d'altezza).
- 2026-12-09 (v2): mappa senza bande nere: l'immagine riempie tutto il riquadro in altezza (stesse proporzioni 720×830, tappe allineate al disegno); se è più larga dello schermo si scorre di lato e all'apertura si centra sull'insieme delle tappe (o sulla tappa attuale se non ci stanno tutte).
- 2026-12-09 (v2): schedine del negozio: carta come sfondo (illustrazione dell'eroe, dell'oggetto o del nemico; chibi intero se non c'è), bordo spesso e luminoso del colore della rarità (C grigio … UR viola, M rosso, L oro; LMAX arcobaleno animato; collezione: boss arancio, personaggi viola, nemici azzurro), sigla della rarità ed esagono della classe in alto, testi e prezzo in basso su sfumatura scura.
- 2026-12-09 (v2): Bottega: sfondo del negozio fermo a tutto schermo e più luminoso; menu a 5 colonne fisso in alto (Eroi, Oggetti, Collezione, Inventario, Diamanti: ogni sezione è una scheda); schedine più piccole (90% della colonna) e più distanziate, così si vede lo sfondo.
- 2026-12-09 (v2): Bottega · Diamanti con la veste dei listini (`dCard` in diamonds.js): forzieri (argento grigio, ossidiana viola), offerte del giorno (illustrazione dell'oggetto o dell'eroe, bordo del colore del grado), scorciatoie (sacco d'oro, busta, clessidre, rianimazione) con le immagini dei premi `rw_*` come sfondo; titoli delle sezioni su targhette scure; grigie solo le offerte già comprate.
- 2026-12-09 (v2): Bottega: «Bottega» è il titolo nella barra in alto (al posto di «Legami di Pietra» rimasto dalla schermata precedente); tolto il riquadro del titolo sopra il menu, più spazio per i listini.
- 2026-12-09 (v2): Bottega: il menu a colonne scorre con la pagina (non più fisso); forzieri e scorciatoie (illustrazioni che non sono carte) in schede quadrate più piccole, tre per riga. Meccaniche: quarta offerta del giorno in diamanti, una carta personaggio Rara (75%) o Super rara (25%) di un titolare, prezzo 0,9 × copie equivalenti (Rara 95 💎, Super rara 190 💎).
- 2026-12-09 (v2): battaglia nei capitoli 1-3: lo sfondo `bg_battle` (piattaforma di pietra vista dall'alto) è spostato in basso in modo che il bordo anteriore della piattaforma (58% dell'immagine) stia sotto i piedi dei personaggi; prima stavano sulla nebbia sotto la piattaforma.
- 2026-12-09 (v2): menu principale: sugli schermi bassi (iPhone con le barre di Safari) il contenitore dei cerchi `.orbs` copriva i pulsanti laterali Missioni, Premi e Trama, che quindi non rispondevano; ora `.orbs` lascia passare i tocchi (solo i cerchi li ricevono) e `.side` sta sopra.
- 2026-12-10 (v2): ripristinati gli originali (erano giusti, specchiati per errore l'8-9 dic) di `spr_grecia_2` (Serpe del tempio), `spr_sengoku_0`, `spr_c06_2` (nemici, guardano a sinistra), `spr_rc_catalhoyuk` e `hero_bramanteChibi` (alleati, guardano a destra); restano specchiati `spr_c10_1` e `spr_rc_iska`. Controllo col volto. IMGV 7.
- 2026-12-10 (v2): finestra dei premi (`rwPop`: forzieri delle missioni, livelli, accesso): non esce più dallo schermo; con 5 o più premi le icone diventano più piccole e su tre colonne, se servono ancora righe la lista scorre e il pulsante «Ottimo!» resta sempre visibile in fondo.
- 2026-12-10 (v2): Album · Eroine: ogni carta ha il bordo neon del colore della rarità più alta posseduta (linea base o Variante 1), la sigla della rarità in alto a sinistra e il nome della rarità al posto di «Evo»; LMAX con bordo arcobaleno animato. L'equipaggiamento mostrava già il rango più alto posseduto.
- 2026-12-10 (v2): menu principale, in alto: sotto livello giocatore e traguardi, una riga con le risorse da spendere (energia, oro, diamanti, con le loro icone e colori) e una con i progressi (Squadra, stelle, frammenti) con etichette accorciate; i valori si aggiornano con `setGold`/`enDraw`. Prima energia, oro e diamanti non comparivano nel menu principale.
- 2026-12-10: Squadra: schede nell'ordine Formazione, Zaino, Eroe, Personaggi (Formazione predefinita); in Formazione le frecce scorrono solo i titolari, nelle altre tutti gli eroi posseduti (`sqList`, contatore «n / tot» oltre 8). Cornice del riquadro eroe al neon del colore della rarità più alta posseduta (`--rc`). Nuove icone SVG minimal `UIC` (tratto oro) per le schede di Squadra e Bottega; «Inventario» della Bottega rinominato «Zaino».
- 2026-12-10: controllo del verso su tutti i chibi (138) giudicando il volto: girati verso destra spr_rc_cromagn, spr_rc_enheduanna, spr_rc_gilgamesh, spr_rc_iska, v1_silvanaChibi, v1_tomoeChibi; nemici tutti già verso sinistra o frontali. IMGV 8 (anche sui chibi delle Varianti). Inferi: la riga sotto le difficoltà ha altezza fissa, così i piani hanno la stessa misura in tutte e tre le difficoltà.
- 2026-12-10: spr_rc_gilgamesh riportato all'originale (era giusto, indicazione di Enrico); IMGV 9.
- 2026-12-10: icone SVG delle clessidre (`UIC.hgG` oro, `UIC.hgS` argento) al posto delle emoji; rw_whg.jpg ricolorata in argento, rw_hg.jpg più satura.
- 2026-12-10: menu Battaglia › Mondi bonus nella veste della Torre degli Inferi: schermata ferma, una schedina per mondo (sfondo del mondo, neon dall'oro al viola salendo di difficoltà, numero grande, recluta a sinistra e boss a destra), mondi chiusi in grigio con il capitolo che li apre (`bonusRow` in guest.js).
- 2026-12-10: menu Formazione/Zaino/Eroe/Personaggi non più fisso in alto: scorre con la pagina.
- 2026-12-10: schermata Buste con sfondo a tutto schermo sfumato come la Bottega (bg_c07, sentiero nel bosco); testi su riquadri scuri semitrasparenti.
- 2026-12-10: sfondo delle Buste spostato su un livello fisso vero (`#vbg`, classe `body.vbg-summon`) invece di body::before, che su iPhone restava coperto.
- 2026-12-10: fix: la regola dello sfondo Buste rendeva .app position:relative e bloccava lo scorrimento (.app è il contenitore fisso che scorre); ora solo z-index.
- 2026-12-10: **capitolo 11 (Filler 4, Mito egeo) completato** con due schede di Perchance in parallelo: sfondo, mappa, 4 nemici con carte (Oplita acheo, Arpia del mare, Sirena degli scogli, Soldato del cavallo), Ulisse (sprite, carta, ritratto), Nausicaa (carta, chibi, ritratto, Suprema «Onda dei Feaci», Variante 1 carta e chibi), e i 32 oggetti dei 4 set generati uno per uno (`item_20440-20477`, prompt in `/home/claude/gen/c11/items.py`). Scontorno controllato: bianchi di occhi e vesti conservati. Le immagini nuove sono solo su GitHub Pages (anteprima Claude al limite di 512 file).
- 2026-12-10: barra in alto: in Squadra, Buste e Bottega niente titolo (`body.nottl`), energia/oro/diamanti su tre colonne a tutta larghezza; cifre compatte (`shortN`: 12,3 Mln, 345 mila). Accanto ai fulmini orologio `.enclk` con il conto alla rovescia alla prossima ricarica (o arancio: minuti prima che scada l'energia in più), aggiornato ogni secondo, nascosto a energia piena; anche nel menu principale. Mappa: titolo su una riga, orologio nascosto.
- 2026-12-10: **capitolo 12 (Epoca 5, Fenici) completato**: sfondo del porto di Tiro, mappa, 4 nemici con carte (Marinaio di Tiro, Granchio della porpora, Sentinella di cedro, Mercante armato), Didone (sprite, carta, ritratto), Hiram I (carta, chibi, ritratto, Suprema «Tesoro di Tiro», Variante 1 carta e chibi), 32 oggetti generati uno per uno (`item_20480-20517`, prompt da `/home/claude/gen/jobs.py`). Due schede di Perchance in parallelo, 3-4 immagini per comando.
- 2026-12-10: nuove regole delle immagini nei prompt (chibi super deformed fedeli alla carta, donne il più succinte possibile in pose pin-up entro le regole fisse, uomini dinamici con fisici vari); guida e lotti rigenerati.
- 2026-12-10: **capitolo 13 (Filler 5, Talassocrazia fenicia)**: sfondo, mappa, 4 nemici con carte (Ippocampo e boss specchiati verso sinistra), Melqart (sprite e carta, fisico robusto con pancia secondo le nuove regole), Tanit (carta, chibi fedele alla carta, Suprema «Marea di Tanit», Variante 1 carta e chibi). Oggetti: 16 su 32 fatti (set dell'Ammiraglio completo, set di Tanit tranne bastone, diadema, veste e calzari 20530-20532/20537, set della Vedetta 20540-20543); restano 20530-20532, 20537, 20544-20547, 20550-20557 (mostrano l'icona finché manca l'immagine).
- 16/12: importazione manuale delle immagini: caricare in `art-raw/da-importare/` (azione GitHub `importa-immagini.yml` → `tools/grafica/auto_importa.py`); capitoli e reclute si accendono da soli quando i file ci sono. Prompt per capitolo in `design/prompt-immagini.md` (`tools/grafica/prompt_file.py`).
- 17/12: cap. 14 importato dalle 60 immagini caricate a mano da Enrico (scelta la versione migliore di ogni coppia); auto_importa accetta anche file in `art-raw/`, varianti multiple (`_ok` per scegliere) e archivia i grezzi in `art-raw/cNN`; workflow più robusto ai conflitti.
- 17/12: sfondo c14 ricaricato da Enrico e importato in automatico dal workflow (primo import riuscito senza intervento); guida corretta: lo sfondo è tagliato a quadrato dal basso, non serve il 16:9.
- 17/12: evento di Natale: immagini con prefisso `xm_` (prompt in `design/prompt-natale.md`), importate da `auto_importa.py`; neve, luci e gemme innevate disegnate in CSS/canvas.
