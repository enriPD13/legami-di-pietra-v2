# La Scalata del Mulinello (minigioco del Casinò)

Ispirato a una corsa in montagna da tavolo con trottola (nomi, mostro e grafica originali).

## Il mostro: Mulinello il Vortisauro
- Piccolo dinosauro paffuto a forma di trottola: squame rosso mattone, pancia crema, sorrisone pieno di dentini, cresta di piume grigio tempesta; dalla vita in giù è un vortice di polvere, sassi e foglie.
- Carattere: caotico e allegro, non cattivo; vive nella tana in cima al monte e si diverte a buttare giù chi sale.
- Recluta: **Guerriero (rosso)**, elemento fuoco (rosso, corretto il 31/12/2026: era terra), rarità come Rubina (r4).
  - Abilità «Colpo di coda» (exec: tutti i nemici ATK ×4).
  - Passiva «Capogiro» (stun: 15% di ritardare il nemico colpito).
  - Suprema «Mulinello furioso»: colpisce tutti e ritarda tutti i nemici di 1 turno.
- Si sblocca alla **prima vittoria**; le copie successive e la Variante 1 nel Negozio del Casinò.
- Carte: carta recluta, Variante 1, carta del Bestiario (versione arrabbiata). Tutte nella busta del Casinò.

## Regole
- Tu: 2 escursioniste scelte tra le 4 eroine iniziali. Avversari: 2 squadre con 2 escursionisti ciascuna (nemici dei capitoli), guidate dal computer.
- Sentiero a spirale di 60 caselle dal Campo base alla Vetta. 6 grotte laterali: ci entri solo col numero esatto, una persona per grotta.
- Caselle premio e speciali, diverse a ogni partita: fiches, diamanti, energia, clessidre, carta, pescata extra; avanti 3, indietro 3.
- A ogni pescata muovi una delle tue di tutto il valore. Per arrivare in Vetta non serve il numero esatto. Poi tocca agli avversari.
- **Mazzo da 56 carte:**
  - 1 ×8, 3 ×8, 4 ×8, 7 ×6, 10 ×4;
  - Scambia o 11 ×5;
  - Dividi 8 ×5;
  - Indietro 5 ×5 (su una tua o un'avversaria);
  - Grifone ×3: dal Campo base voli accanto a un escursionista;
  - **Mulinello ×4.**
- **Mulinello:** si libera dalla tana e scende per 8-40 caselle a caso.
  - Chi incontra cade: 60% a terra (salta il prossimo movimento), 25% giù dal sentiero (torna al Campo base).
  - Le grotte proteggono, ma il 30% viene sbalzato fuori.
  - Chi ha pescato la carta è al sicuro.
- Vince chi porta per primo **entrambe** le sue in Vetta. Una partita dura al massimo 3 giorni.

## Economia (come Non t'arrabbiare)
- **Pescate:** 1 ogni 2 ore (massimo 40), +1 da ogni forziere delle missioni; 5 per 50 💎 (poi 100 💎), al massimo 2 acquisti al giorno.
- Premi di vittoria:
  - prima vittoria: Mulinello;
  - poi un premio a caso tra i pezzi del Set del Vortisauro (Guerriero: martello 90200 + 7 pezzi) e le carte di Mulinello;
  - fiches e diamanti.
- Sconfitta: premio di consolazione in base a quante sono arrivate.
- Le **fiches** sono condivise con Non t'arrabbiare; Negozio del Casinò unico, con set e carte di Rubina e Mulinello.

## Casinò (icona dadi)
L'icona dadi apre la pagina **Casinò** con sfondo e tendine (una per gioco), ognuna con banner, stato e pulsante «Entra»:
1. **Non t'arrabbiare**: lanci disponibili, partita in corso, giorni rimasti.
2. **La Scalata del Mulinello**: pescate, partita in corso, giorni rimasti.
3. **Negozio del Casinò**: fiches.
4. **Guida** a ciascun gioco.

Pallino rosso sull'icona se uno dei giochi ha mosse disponibili.

## Missioni e traguardi
- **Missioni giornaliere (gruppo Casinò):**
  - Pesca 5 carte (+15 fiches);
  - Libera il Mulinello (+1 pescata);
  - Porta un'eroina in una grotta (+10 fiches);
  - Fai salire un'eroina di 30 caselle (+20 fiches).
- **Traguardo «Re della Vetta»:** vittorie alla Scalata (icona `tg_ml_vetta`).

## Immagini
Prompt in `design/prompt-mulinello-perchance.txt` (20, prefissi `ml_`, `cas_`, `item_90200`, `tg_ml_vetta`). Finché mancano: segnaposto disegnati, sentiero disegnato dal codice sopra lo sfondo del monte.

## Stato (26/12/2026)
Fatto: gioco completo (src/mulinello.js), menu Casinò con tendine, Mulinello recluta (Guerriero, fuoco, Suprema «Mulinello furioso»), Set del Vortisauro (90200-90207), carte (h:, v:, m:mulinello), busta «Espansione · Il Casinò» (si apre dopo la prima vittoria in uno dei due giochi), 5 missioni (3 al giorno), traguardo «Re della Vetta», test tools/test/mulinello.py.
Bilanciamento (simulazione, giocatore «greedy»): ~53% di vittorie, ~30 pescate a partita; gli avversari scelgono a caso metà delle volte (ML_BOTDUMB).
Rivali: Lanzichenecco (c62) e Creatura galvanica (c75). Le immagini mancanti degli altri pezzi del set (item_90201-90207) usano l'icona.
