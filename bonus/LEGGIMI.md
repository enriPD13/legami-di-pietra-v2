# Capitoli bonus «fai da te»

Un capitolo bonus è una cartella qui dentro: `bonus/<nome>/`. Compare nel gioco in **Battaglia → Mondi bonus**.

## Come si crea
1. Su GitHub apri `bonus/_esempio/capitolo.txt`, copiane il contenuto.
2. **Add file → Create new file**, nome `bonus/valle-dei-sogni/capitolo.txt` (la cartella si crea da sola), incolla e cambia i testi. **Commit changes**.
   Nel nome della cartella usa solo lettere, numeri e trattini: niente spazi, `< > : " / \ | ? *` (su Windows impediscono di scaricare il progetto).
3. Carica le immagini nella stessa cartella (**Add file → Upload files**). Il nome del file deve **cominciare** con la chiave:

| Chiave | Cosa | Formato |
|---|---|---|
| `bg` | sfondo delle battaglie (tagliato a quadrato dal basso) | verticale va bene |
| `map` | mappa del capitolo | verticale |
| `mob0` … `mob3` | sprite dei 4 nemici, nell'ordine della riga «Nemici», **fondo bianco**, guardano a sinistra | 2:3 |
| `mob0_carta` … `mob3_carta` | carte dei 4 nemici | 2:3 |
| `boss_sprite`, `boss_carta` | sprite e carta del boss (dalla carta viene il ritratto nei dialoghi) | 2:3 |
| `recluta_carta`, `recluta_chibi` | carta e chibi della recluta (chibi su fondo bianco, guarda a destra) | 2:3 |
| `ritratto_<nome>` | ritratto di un altro personaggio dei dialoghi (es. `ritratto_Pisolo.png`) | 2:3 |

Esempi di nomi validi: `mob0.png`, `mob0_lupo.jpg`, `mob0__shadow_wolf_chibi_1.jpg` (quello di Perchance con il prompt che comincia con «mob0, …»).
Come nei capitoli: se carichi due immagini con la stessa chiave, la prima va nel gioco e la seconda diventa la variante (nemico «alfa», seconda fase del boss, sfondo della seconda metà); `_ok` nel nome sceglie quale usare; `_f` specchia lo sprite.

## Cosa succede dopo
In 2–4 minuti il robot di GitHub importa le immagini (gli originali finiscono in `art-raw/k<nome>/`), ricostruisce il gioco e scrive **`controllo.txt`** nella cartella: cosa ha capito del testo, gli errori e le immagini che mancano. Finché mancano immagini il capitolo si gioca con la grafica provvisoria.

Per cambiare i testi basta modificare `capitolo.txt`: il gioco si aggiorna da solo. **Non rinominare la cartella** dopo averci giocato: il nome tiene i progressi e le stelle.
