# Il Prato dei Goblin (Casinò)

Campo minato su esagoni. Codice in `src/prato.js`, stile in fondo a `src/style.css` (sezione omonima), test in `tools/test/prato.py`.

## Scelte (Enrico, 30/12/2026)
- Gioco di logica, **niente puntate** con le fiches.
- Padrona di casa: **Primula**, Arciere (Rubina è Ladro, Mulinello è Guerriero), con il Set del Prato in Fiore (90300-90307).
- Ogni prato è risolvibile ragionando: `prPlant` semina e `prSolve` controlla; in 900 prove un secondo risolutore indipendente li ha confermati tutti.

## Numeri
| Prato | Caselle | Goblin | Fiches | Senza errori | Diamanti |
|---|---|---|---|---|---|
| Facile | 7×8 | 9 | 15 | +5 | 3 |
| Medio | 8×10 | 15 | 30 | +10 | 6 |
| Difficile | 8×12 | 20 | 60 | +20 | 10 |
| Del giorno | 8×10 | 16 | 40 | +15 | 20 e 1 clessidra d'oro |

Premi per le prime 3 vittorie al giorno più il Prato del giorno: al massimo 295 fiches al giorno (il set completo ne costa 4.700).
Ogni 5 vittorie con premio, un dono. Vite: 4 eroine, una per classe; abilità una volta a prato.

## Immagini
Per ora: disegni SVG nel codice, sfondo `bg_c04`, banner `cas_banner_pr.jpg` ricavato dalla grafica del gioco, Primula con la lettera iniziale.
Prompt in `design/prompt-prato-perchance.txt`, importazione con `tools/grafica/importa_prato.py`: appena ci sono, il gioco le usa da solo.
