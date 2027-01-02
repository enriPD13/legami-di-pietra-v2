# La Cripta dei Golem (Casinò)

Campo minato su esagoni, in una cripta di rune. Codice in `src/cripta.js`, stile in fondo a `src/style.css` (sezione omonima), test in `tools/test/cripta.py`.
Il 30/12/2026 era uscito come «Il Prato dei Goblin», con i fiori: Enrico ha scelto questa ambientazione fra tre prove. I nomi interni restano `pr…` e `S.pr`; Primula è diventata Ossidiana con migrazione del salvataggio.

## Scelte (Enrico, 30/12/2026)
- Gioco di logica, **niente puntate** con le fiches. **Niente fiori.**
- Padrona di casa: **Ossidiana**, Arciere (Rubina è Ladro, Mulinello è Guerriero), con il Set della Runa Desta (90300-90307).
- Ogni cripta è risolvibile ragionando: `prPlant` sistema i golem e `prSolve` controlla; in 900 prove un secondo risolutore indipendente le ha confermate tutte.
- Le rune non devono somigliare a cifre (una prima versione sembrava un 2).

## Numeri
| Cripta | Lastre | Golem | Fiches | Senza errori | Diamanti |
|---|---|---|---|---|---|
| Facile | 7×8 | 9 | 50 | +10 | 10 |
| Medio | 8×10 | 15 | 75 | +15 | 30 |
| Difficile | 8×12 | 20 | 100 | +20 | 50 |
| Del giorno | 8×10 | 16 | 40 | +15 | 20 e 1 clessidra d'oro |

### Chiavi (Enrico, 01/01/2027; prima «ingressi»)
- Costo: Facile **1**, Medio **2**, Difficile **3**, pagato all'inizio, vinta o persa. Uscendo si riprende; se non è stata toccata nessuna lastra si cambia cripta pagando la differenza.
- Se ne tengono al massimo **5** (`PR_MAX`): quelle oltre si perdono, con un avviso.
- **Ricarica: 1 chiave ogni 8 ore** fino a 5 (Enrico, 02/01/2027; `PR_MS`). Gli altri due giochi danno 12 tiri al giorno, ma lì servono 36-51 tiri per una partita di 3 giorni; qui 3 chiavi al giorno valgono una Difficile al giorno con la sola ricarica.
- **Durata: 24 ore** dalla prima lastra (`PR_LEN`, `g.t0`); allo scadere la cripta si richiude e le chiavi sono perse. La Cripta del giorno scade a mezzanotte.
- Altre chiavi, circa 4 al giorno: forzieri 1, 3 e 5 delle Missioni, vittoria nella Cripta del giorno, giorni 2, 4 e 6 dei Premi di accesso.
- **Acquisto** (Enrico, 02/01/2027): 2 chiavi con i diamanti, 50 e poi 100, al massimo 2 volte al giorno, come negli altri minigiochi. Due e non tre: con tre chiavi una Difficile (50 💎) ripagherebbe da sola il primo acquisto.
- La Cripta del giorno è gratis e a parte.
- Premi: Facile 50 fiches e 10 💎, Medio 75 e 30, Difficile 100 e 50; senza errori +10/15/20 fiches. Tolto il ×3 sulle prime 3 vittorie (i premi nuovi valgono già circa quello).

Sigillo: 2 vittorie = 1 Pietra, 3 Pietre = 1 dono (6 vittorie); la Cripta del giorno vale una Pietra intera. Vite: 4 eroine, una per classe; abilità una volta a cripta.

## Immagini
Tutte dai prompt di `design/prompt-cripta-perchance.txt`, generate da Enrico il 30/12/2026 e importate con `tools/grafica/importa_cripta.py` (originali in `art-raw/cr/`; dell'arco c'è anche una seconda versione scartata).
Restano disegnate nel codice (SVG): lastre, rune, Pietre e cerchio magico.
