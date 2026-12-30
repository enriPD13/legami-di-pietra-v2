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
| Facile | 7×8 | 9 | 15 | +5 | 3 |
| Medio | 8×10 | 15 | 30 | +10 | 6 |
| Difficile | 8×12 | 20 | 60 | +20 | 10 |
| Del giorno | 8×10 | 16 | 40 | +15 | 20 e 1 clessidra d'oro |

Premi per le prime 3 vittorie al giorno più la Cripta del giorno: al massimo 295 fiches al giorno (il set completo ne costa 4.700).
Ogni 5 vittorie con premio il Sigillo delle Pietre si completa e dà un dono. Vite: 4 eroine, una per classe; abilità una volta a cripta.

## Immagini
Tutte dai prompt di `design/prompt-cripta-perchance.txt`, generate da Enrico il 30/12/2026 e importate con `tools/grafica/importa_cripta.py` (originali in `art-raw/cr/`; dell'arco c'è anche una seconda versione scartata).
Restano disegnate nel codice (SVG): lastre, rune, Pietre e cerchio magico.
