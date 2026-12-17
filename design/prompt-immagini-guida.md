# Legami di Pietra v2 — prompt delle immagini, capitolo per capitolo

Questo file contiene **tutte le immagini ancora da fare** (dal capitolo 13 al 104), con il nome da dare a ogni file e il prompt da incollare nel generatore.
Si rigenera con `python3 tools/grafica/prompt_file.py` quando le regole grafiche cambiano.

## 1. Come generare

1. Copia il prompt (blocco grigio) in un generatore di immagini. Ogni prompt **comincia già con il nome del file** (es. `c14_mob0, ...` o `item_20560, ...`): con l'estensione «Perchance Automation» il file scaricato prende quel nome da solo.
2. Formato: **verticale 2:3** va bene per tutto. Lo sfondo (`_bg`) viene tagliato a quadrato partendo dal basso, quindi la parte interessante deve stare nei due terzi inferiori. Se il generatore lo permette, usa la risoluzione più alta.
3. Ordine consigliato per ogni personaggio: **prima la carta, poi il chibi**, così il chibi copia lo stesso costume.
4. Se un nemico nello sprite guarda a destra, aggiungi `_f` al nome (es. `c14_mob2_f.png`): l'importatore lo specchia. In battaglia i **nemici guardano a sinistra**, gli **eroi a destra**.
5. Regole fisse: eroine adulte e glamour ma **petto e inguine sempre coperti**, chibi mai sessualizzati, Kaori sempre vestita, nessun personaggio protetto da copyright, colori delle classi **Guerriero rosso, Ladro giallo, Mago blu, Arciere verde**.

## 2. Come dare un nome ai file

| Nome del file | Cosa è | Dove finisce nel gioco |
|---|---|---|
| `cNN_bg` | sfondo della battaglia (tagliato a quadrato dal basso) | `docs/img/bg_cNN.jpg` |
| `cNN_map` | mappa del capitolo | `docs/img/map_cNN.jpg` |
| `cNN_mob0` … `cNN_mob3` | sprite dei 4 nemici, fondo bianco | `spr_cNN_0..3.webp` |
| `cNN_mob0_carta` … `cNN_mob3_carta` | carte dei nemici (2:3) | `ill_cNN_0..3.jpg` |
| `cNN_boss_sprite`, `cNN_boss_carta` | sprite e carta del boss | `spr_cNN_b.webp`, `ill_cNN_b.jpg` |
| `cNN_recluta_carta` | carta della recluta del capitolo | `hero_<id>Card.jpg` |
| `cNN_recluta_chibi` | chibi della recluta, fondo bianco | `spr_rc_<id>.webp` |
| `cNN_recluta_suprema` | illustrazione della mossa suprema | `sup_<id>.jpg` |
| `cNN_recluta_v1_carta`, `cNN_recluta_v1_chibi` | seconda versione (evoluzione) | `v1_<id>Card.jpg`, `spr_rc_<id>_v1.webp` |
| `item_<numero>` | un oggetto (arma, elmo, anello…) | `item_<numero>.jpg` 240×360 |

`NN` ha almeno due cifre (`c07`, `c14`, `c104`). Estensioni accettate: `.png`, `.jpg`, `.webp`. Maiuscole e il prefisso numerico che aggiunge Perchance (`3__c14_mob0...`) vengono ignorati.

## 3. Dove caricarle perché entrino nel gioco

1. Apri **github.com/enriPD13/legami-di-pietra-v2** → cartella `art-raw/da-importare/`.
2. **Add file → Upload files**, trascina (va bene anche direttamente in `art-raw/`) le immagini (meglio da computer; anche decine alla volta), poi **Commit changes**.
3. Parte da solo il robot «Importa immagini» (scheda **Actions**): ritaglia il fondo bianco, ridimensiona, converte, sposta gli originali in `art-raw/cNN/` o `art-raw/items/`, ricostruisce il gioco e lo pubblica. In 2–4 minuti il gioco aggiornato è su **https://enripd13.github.io/legami-di-pietra-v2/**.
4. Se carichi più versioni della stessa immagine (es. `_1` e `_2`) viene usata la prima; per sceglierne un'altra aggiungi `_ok` al nome di quella buona prima di caricarla. Le altre restano archiviate in `art-raw/cNN/` come alternative.
5. **Le seconde versioni non si buttano:** se carichi entrambe le immagini di un prompt (`_1` e `_2`), la seconda diventa una variante nel gioco: forma «alfa» del nemico (livelli 4-7), seconda fase del boss (sotto metà vita), sfondo dei livelli 4-7, seconda illustrazione della suprema, aspetto dell'oggetto da Ultra rara in su. Conviene quindi caricarle tutte e due.
6. **Costumi alternativi delle reclute:** prompt in `prompt-costumi.txt` (`cNN_recluta_alt_carta` poi `cNN_recluta_alt_chibi`, stesso costume). Si sbloccano quando la carta base della recluta arriva a Super rara.
7. Il resoconto è in `art-raw/ultimo_import.txt` (cosa è stato importato, cosa è stato scartato e perché).
8. L'anteprima su Claude **non** si aggiorna da sola: chiedimelo quando vuoi rinfrescarla.

**Quando un capitolo si accende:** solo quando ci sono tutti e 12 i pezzi (sfondo, mappa, 4 sprite, 4 carte, sprite e carta del boss). Fino ad allora il capitolo usa la grafica provvisoria, quindi puoi caricare a pezzi senza rompere nulla.
**Quando una recluta si accende:** basta il chibi; carta, suprema e seconda versione si aggiungono appena ci sono.
**Gli oggetti** appaiono subito, uno per uno.
I ritratti dei personaggi secondari dei dialoghi non sono gestiti in automatico (vanno chiesti a me).

## 4. Quale AI usare per generarne tante senza spendere crediti di Claude

| Strumento | Costo | Pro | Contro |
|---|---|---|---|
| **Perchance + estensione Chrome «Perchance Automation»** (consigliato per iniziare) | gratis | incolli una lista di prompt (uno per riga), genera e scarica da solo; è lo stesso generatore usato finora, quindi lo stile resta uguale | lento (una immagine ogni pochi secondi), qualità variabile, va lasciato aperto il browser |
| **fal.ai (FLUX)** via script | ~0,003 $ a immagine (schnell), ~0,025–0,05 $ (dev/pro) | qualità alta, si automatizza con uno script Python che legge questo file e salva già con il nome giusto; 2000 immagini ≈ 6 $ (schnell) – 80 $ (pro) | serve una chiave API e una carta; i filtri possono rifiutare le pose più audaci |
| **NovelAI (Opus)** | 25 $/mese | specializzato in anime/chibi, generazioni illimitate a dimensione normale | non ha un'automazione ufficiale a lista: si fa a mano o con script non ufficiali |
| **Stable Diffusion / ComfyUI in locale** | gratis | nessun limite, nessun filtro esterno | serve un PC con scheda video NVIDIA da almeno 8 GB: il portatile attuale non basta |

Flusso consigliato: **Perchance Automation** per oggetti e chibi (tanti e semplici), **fal.ai FLUX dev** per carte e sfondi se la qualità di Perchance non basta. In entrambi i casi i file escono già con il nome giusto e vanno solo trascinati in `art-raw/da-importare/`.

---

# Elenco per capitolo
