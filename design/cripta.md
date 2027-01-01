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
| Facile | 7×8 | 9 | 8 | +2 | 1 |
| Medio | 8×10 | 15 | 15 | +4 | 1 |
| Difficile | 8×12 | 20 | 24 | +6 | 2 |
| Del giorno | 8×10 | 16 | 40 | +15 | 20 e 1 clessidra d'oro |

### Ingressi (Enrico, 30/12/2026: come lanci e pescate)
- (01/01/2027, Enrico: ancora troppi per la durata delle partite) 1 ogni **8 ore** (la ricarica si ferma a 3; chi ne ha di più li tiene), +1 dal quinto forziere delle missioni, 1 per 20 💎 (poi 40 💎) al massimo 2 volte al giorno. Si parte con 3.
- Ogni cripta ne spende 1 **all'inizio**, vinta o persa. Uscendo si riprende; se non è stata toccata nessuna lastra si cambia cripta senza pagare.
- Vittoria senza errori: 1 volta su 3 l'ingresso torna indietro (`PR_BACK`).
- La Cripta del giorno è gratis e a parte.
- Senza ingressi non si gioca (niente allenamento senza premi).

Tutte le vittorie danno premi. **Le prime 3 vittorie del giorno valgono fiches ×3** (Enrico: deve invogliare anche chi gioca poco). Con 3 vittorie su Difficile senza errori: 270 fiches, più 55 del giorno (prima degli ingressi il massimo era 295). Fino a 4 ingressi gratis al giorno: vincendoli tutti su Difficile senza errori, circa 360 fiches con la Cripta del giorno, più i recuperi. Il set completo costa 4.700.
I diamanti vinti con un ingresso (2) restano molto sotto il prezzo per comprarlo (20).
Sigillo: 2 vittorie = 1 Pietra, 3 Pietre = 1 dono (6 vittorie); la Cripta del giorno vale una Pietra intera. Vite: 4 eroine, una per classe; abilità una volta a cripta.

## Immagini
Tutte dai prompt di `design/prompt-cripta-perchance.txt`, generate da Enrico il 30/12/2026 e importate con `tools/grafica/importa_cripta.py` (originali in `art-raw/cr/`; dell'arco c'è anche una seconda versione scartata).
Restano disegnate nel codice (SVG): lastre, rune, Pietre e cerchio magico.
