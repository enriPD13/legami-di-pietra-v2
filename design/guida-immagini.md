# Guida alle immagini dei capitoli (4-104)

> Generata da `tools/grafica/guida.py` (dati: il gioco, `tools/grafica/guida_dati.txt`, `design/epoche.md`, `design/filler.md`). Non modificare a mano: cambia i dati e rigenera.

## Come si usa

1. **Un capitolo alla volta**, nell'ordine della guida. Ogni capitolo ha una lista di controllo con tutte le immagini, il nome del file e il prompt.
2. **Generazione a lotti su Perchance:** per ogni capitolo ci sono lotti pronti in `design/prompt/` da al massimo 10 prompt: `cNN_lottoK_quadrate.txt` (forma Square) e `cNN_lottoK_verticali.txt` (forma Portrait), prompt numerati da 1 per tutto il capitolo, con l'elenco numero → nome del file in `cNN_nomi.txt`. Si incollano in un'estensione di automazione di Perchance (es. «Perchance Automation» per Chrome, gratuita) che genera e scarica tutto nella cartella Download. Art Style: Painted Anime.
3. **Scelta:** se per un prompt escono più immagini, si tiene la migliore: la più sexy per le donne (sempre entro le regole), la più aggressiva per gli uomini.
4. **Consegna:** basta dire a Claude «capitolo NN pronto». Claude prende i file dalla cartella Download (collegata), li ritaglia, li scontorna, li converte nei formati del gioco, li carica su GitHub (`docs/img/`) e li collega al gioco.
**Totale: 2120 immagini da generare in 101 capitoli** (circa 21 per capitolo), più quelle ricavate per ritaglio.

5. Le immagini segnate *(ritaglio)* non si generano: Claude le ricava da quelle indicate.

## Regole fisse (valgono per ogni prompt)

- Personaggi femminili: adulte, glamour, **petto e inguine sempre coperti**. Chibi mai sessualizzate.
- Figure storiche reali: glamour dignitoso, mai caricaturale. Figure religiose (sante, riformatori, mistici, Guan Yu, Budai): stile sobrio.
- **Nessuna somiglianza con personaggi protetti** (supereroi, spie, archeologi e hacker famosi del cinema): se il risultato ricorda qualcuno di noto, rigenera.
- **Eroi rivolti a destra** (carta e chibi), **nemici e boss rivolti a sinistra**.
- **Colore della classe dominante** in costume, armi e set: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo.
- Niente testo nelle immagini (titoli, scritte, firme).

## Formati (li prepara Claude)

| File da generare | Proporzioni | Diventa nel gioco |
|---|---|---|
| `cNN_bg` | quadrato | sfondo di battaglia `bg_cNN.jpg` 720×720 |
| `cNN_map` | quadrato | mappa `map_cNN.jpg` 720×830 con le tappe |
| `cNN_mobK` (K = 0-3) | quadrato, fondo bianco | sprite `spr_cNN_K.webp` alto 420 px, scontornato |
| `cNN_mobK_carta` | 2:3 | carta del Bestiario `ill_cNN_K.jpg` 420×630 |
| `cNN_boss_carta` | 2:3 | carta del Bestiario + *(ritaglio)* ritratto `pt_` 240×300 e ritaglio per i dialoghi `dlg_` |
| `cNN_boss_sprite` | quadrato, fondo bianco | sprite `spr_cNN_b.webp` |
| `cNN_recluta_carta` | 2:3 | carta `hero_<id>Card.jpg` 400×600 + *(ritaglio)* ritratto e ritaglio per i dialoghi |
| `cNN_recluta_chibi` | quadrato, fondo bianco | chibi `hero_<id>Chibi.png` alta 300 px |
| `cNN_recluta_suprema` | 2:3 | Mossa Suprema `sup_<id>.jpg` 400×600 |
| `cNN_recluta_v1_carta` e `_v1_chibi` | 2:3 / quadrato | Variante 1 `v1_<id>Card.jpg` e `v1_<id>Chibi.png` |
| `cNN_<personaggio>` | 2:3 | ritratto `pt_<id>.jpg` 240×300 |
| `cNN_set_<classe>` | quadrato, fondo bianco | gli 8 pezzi del set, ritagliati in `item_<id>.jpg` 240×360 |

## Indice

[4](#cap-4) · [5](#cap-5) · [6](#cap-6) · [7](#cap-7) · [8](#cap-8) · [9](#cap-9) · [10](#cap-10) · [11](#cap-11) · [12](#cap-12) · [13](#cap-13) · [14](#cap-14) · [15](#cap-15) · [16](#cap-16) · [17](#cap-17) · [18](#cap-18) · [19](#cap-19) · [20](#cap-20) · [21](#cap-21) · [22](#cap-22) · [23](#cap-23) · [24](#cap-24) · [25](#cap-25) · [26](#cap-26) · [27](#cap-27) · [28](#cap-28) · [29](#cap-29) · [30](#cap-30) · [31](#cap-31) · [32](#cap-32) · [33](#cap-33) · [34](#cap-34) · [35](#cap-35) · [36](#cap-36) · [37](#cap-37) · [38](#cap-38) · [39](#cap-39) · [40](#cap-40) · [41](#cap-41) · [42](#cap-42) · [43](#cap-43) · [44](#cap-44) · [45](#cap-45) · [46](#cap-46) · [47](#cap-47) · [48](#cap-48) · [49](#cap-49) · [50](#cap-50) · [51](#cap-51) · [52](#cap-52) · [53](#cap-53) · [54](#cap-54) · [55](#cap-55) · [56](#cap-56) · [57](#cap-57) · [58](#cap-58) · [59](#cap-59) · [60](#cap-60) · [61](#cap-61) · [62](#cap-62) · [63](#cap-63) · [64](#cap-64) · [65](#cap-65) · [66](#cap-66) · [67](#cap-67) · [68](#cap-68) · [69](#cap-69) · [70](#cap-70) · [71](#cap-71) · [72](#cap-72) · [73](#cap-73) · [74](#cap-74) · [75](#cap-75) · [76](#cap-76) · [77](#cap-77) · [78](#cap-78) · [79](#cap-79) · [80](#cap-80) · [81](#cap-81) · [82](#cap-82) · [83](#cap-83) · [84](#cap-84) · [85](#cap-85) · [86](#cap-86) · [87](#cap-87) · [88](#cap-88) · [89](#cap-89) · [90](#cap-90) · [91](#cap-91) · [92](#cap-92) · [93](#cap-93) · [94](#cap-94) · [95](#cap-95) · [96](#cap-96) · [97](#cap-97) · [98](#cap-98) · [99](#cap-99) · [100](#cap-100) · [101](#cap-101) · [102](#cap-102) · [103](#cap-103) · [104](#cap-104)


---

<a id="cap-4"></a>
## Cap. 4 · Epoca 1 · Paleolitico

**Ambientazione:** Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters.
**Note dalla bibbia:** Lucy come spirito antenato custode del primo legame
**Tappe della mappa:** Il varco tra i pini ghiacciati → Orme nella brina → L'incontro con il cacciatore delle stelle → Le pietre dipinte della rupe → L'ombra sulla cresta → Il sentiero verso la radura sacra → Lucy, «la Madre di tutti».

### Scenario
- [ ] **c04_bg** · sfondo di battaglia
  ```
  Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c04_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c04_mob0** · sprite di battaglia · **Lupo della brina**
  ```
  frost wolf with icy fur, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters
  ```
- [ ] **c04_mob0_carta** · carta del Bestiario · Lupo della brina
  ```
  frost wolf with icy fur, fantasy creature card illustration, Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c04_mob1** · sprite di battaglia · **Orso delle caverne**
  ```
  huge cave bear, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters
  ```
- [ ] **c04_mob1_carta** · carta del Bestiario · Orso delle caverne
  ```
  huge cave bear, fantasy creature card illustration, Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c04_mob2** · sprite di battaglia · **Mammut giovane**
  ```
  young woolly mammoth, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters
  ```
- [ ] **c04_mob2_carta** · carta del Bestiario · Mammut giovane
  ```
  young woolly mammoth, fantasy creature card illustration, Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c04_mob3** · sprite di battaglia · **Sciamano delle zanne**
  ```
  tusked cave shaman with mammoth headdress, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters
  ```
- [ ] **c04_mob3_carta** · carta del Bestiario · Sciamano delle zanne
  ```
  tusked cave shaman with mammoth headdress, fantasy creature card illustration, Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Lucy
- [ ] **c04_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Lucy, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c04_boss_sprite** · sprite di battaglia
  ```
  Lucy, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Uomo di Cro-Magnon (Arciere verde, Argento, abilità «Dardi del branco»)
- [ ] **c04_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Uomo di Cro-Magnon, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c04_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Uomo di Cro-Magnon, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c04_recluta_suprema** · Mossa Suprema: «Dardi del branco»
  ```
  Uomo di Cro-Magnon, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c04_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Uomo di Cro-Magnon, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c04_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Uomo di Cro-Magnon, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c04_set_guerriero** · Set del Cacciatore di mammut · Guerriero rosso · Comune · arma: Lancia di selce
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, no text
  ```
- [ ] **c04_set_mago** · Set della Sciamana delle grotte · Mago blu · Raro · arma: Bastone d'osso
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, no text
  ```
- [ ] **c04_set_arciere** · Set del Cacciatore di renne · Arciere verde · Epico · arma: Propulsore e dardi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, no text
  ```
- [ ] **c04_set_ladro** · Set del Lupo grigio · Ladro giallo · Leggendario · arma: Lama d'ossidiana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Upper Paleolithic, glacial valley with pine forests, caves with ochre paintings, mammoth hunters, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-5"></a>
## Cap. 5 · Filler 1 · Stonepunk, umani e dinosauri

**Ambientazione:** stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village.
**Dalla bibbia:** recluta Iska, cacciatrice che ruba il fuoco alla tribù rivale ♀ · boss Brunto Pietraccia, capotribù fanfarone ♂
**Tappe della mappa:** Ossa, pulegge e grandi lucertoloni → Il furto della brace rubata → Discussioni attorno alle scorte → Il tamburo di pietra di Brunto → Brunto Pietraccia, capotribù fanfarone.

### Scenario
- [ ] **c05_bg** · sfondo di battaglia
  ```
  stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c05_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c05_mob0** · sprite di battaglia · **Raptor da guardia**
  ```
  small raptor with bone collar, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village
  ```
- [ ] **c05_mob0_carta** · carta del Bestiario · Raptor da guardia
  ```
  small raptor with bone collar, fantasy creature card illustration, stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c05_mob1** · sprite di battaglia · **Catapulta d'osso**
  ```
  walking bone catapult, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village
  ```
- [ ] **c05_mob1_carta** · carta del Bestiario · Catapulta d'osso
  ```
  walking bone catapult, fantasy creature card illustration, stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c05_mob2** · sprite di battaglia · **Triceratopo da soma**
  ```
  armored triceratops, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village
  ```
- [ ] **c05_mob2_carta** · carta del Bestiario · Triceratopo da soma
  ```
  armored triceratops, fantasy creature card illustration, stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c05_mob3** · sprite di battaglia · **Fuochista della tribù**
  ```
  tribal fire-stealer with torch, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village
  ```
- [ ] **c05_mob3_carta** · carta del Bestiario · Fuochista della tribù
  ```
  tribal fire-stealer with torch, fantasy creature card illustration, stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Brunto Pietraccia
- [ ] **c05_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Brunto Pietraccia, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c05_boss_sprite** · sprite di battaglia
  ```
  Brunto Pietraccia, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Iska (Ladro giallo, Argento, abilità «Polvere di brace»)
- [ ] **c05_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Iska, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c05_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Iska, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c05_recluta_suprema** · Mossa Suprema: «Polvere di brace»
  ```
  Iska, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c05_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Iska, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c05_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Iska, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c05_set_guerriero** · Set del Domatore di triceratopi · Guerriero rosso · Raro · arma: Clava a zanna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, no text
  ```
- [ ] **c05_set_mago** · Set della Veggente del vulcano · Mago blu · Epico · arma: Sfera d'ambra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, no text
  ```
- [ ] **c05_set_arciere** · Set del Cavaliere di pterodattilo · Arciere verde · Leggendario · arma: Arco a tendine
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, no text
  ```
- [ ] **c05_set_ladro** · Set del Raptor · Ladro giallo · Comune · arma: Artigli di raptor
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: stonepunk prehistory, dinosaurs living with stone-and-bone machines, volcano village, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-6"></a>
## Cap. 6 · Epoca 2 · Rivoluzione Neolitica

**Ambientazione:** Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages.
**Tappe della mappa:** Mura di terra e tetti vicini → I campi e il primo raccolto → La custode del focolare neolitico → Il deposito nascosto tra le rocce → L'osservatore tra le mura → Verso il riparo d'alta quota → Ötzi, il custode ossessionato dalle scorte.

### Scenario
- [ ] **c06_bg** · sfondo di battaglia
  ```
  Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c06_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c06_mob0** · sprite di battaglia · **Toro selvatico**
  ```
  wild aurochs bull, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages
  ```
- [ ] **c06_mob0_carta** · carta del Bestiario · Toro selvatico
  ```
  wild aurochs bull, fantasy creature card illustration, Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c06_mob1** · sprite di battaglia · **Spaventapasseri di spighe**
  ```
  wheat scarecrow golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages
  ```
- [ ] **c06_mob1_carta** · carta del Bestiario · Spaventapasseri di spighe
  ```
  wheat scarecrow golem, fantasy creature card illustration, Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c06_mob2** · sprite di battaglia · **Predone delle colline**
  ```
  hill raider with stone axe, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages
  ```
- [ ] **c06_mob2_carta** · carta del Bestiario · Predone delle colline
  ```
  hill raider with stone axe, fantasy creature card illustration, Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c06_mob3** · sprite di battaglia · **Toro dipinto**
  ```
  painted bull mural spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages
  ```
- [ ] **c06_mob3_carta** · carta del Bestiario · Toro dipinto
  ```
  painted bull mural spirit, fantasy creature card illustration, Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ötzi
- [ ] **c06_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ötzi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c06_boss_sprite** · sprite di battaglia
  ```
  Ötzi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Donna di Çatalhöyük (Mago blu, Argento, abilità «Pane del villaggio»)
- [ ] **c06_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Donna di Çatalhöyük, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c06_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Donna di Çatalhöyük, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c06_recluta_suprema** · Mossa Suprema: «Pane del villaggio»
  ```
  Donna di Çatalhöyük, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c06_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Donna di Çatalhöyük, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c06_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Donna di Çatalhöyük, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c06_set_guerriero** · Set del Guardiano del villaggio · Guerriero rosso · Epico · arma: Ascia levigata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, no text
  ```
- [ ] **c06_set_mago** · Set della Madre del grano · Mago blu · Leggendario · arma: Bastone di spighe
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, no text
  ```
- [ ] **c06_set_arciere** · Set del Pastore errante · Arciere verde · Comune · arma: Fionda di lana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, no text
  ```
- [ ] **c06_set_ladro** · Set del Ladro di sementi · Ladro giallo · Raro · arma: Falcetto di selce
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Neolithic revolution, Çatalhöyük mud-brick rooftops, wheat fields, first villages, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-7"></a>
## Cap. 7 · Filler 2 · Età dell'Oro e Dea Madre

**Ambientazione:** mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers.
**Dalla bibbia:** recluta Selvaggia, cresciuta dagli spiriti della foresta ♀ · boss Ruk, capotribù che vuole abbattere la foresta ♂
**Tappe della mappa:** Frutti d'oro e radici antiche → La ragazza cresciuta dagli spiriti → Il tramonto tra i rami → Le asce contro il tronco sacro → Ruk, il capotribù che vuole abbattere la foresta.

### Scenario
- [ ] **c07_bg** · sfondo di battaglia
  ```
  mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c07_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c07_mob0** · sprite di battaglia · **Cinghiale sacro**
  ```
  sacred boar with moss, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers
  ```
- [ ] **c07_mob0_carta** · carta del Bestiario · Cinghiale sacro
  ```
  sacred boar with moss, fantasy creature card illustration, mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c07_mob1** · sprite di battaglia · **Ninfa di corteccia**
  ```
  bark dryad, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers
  ```
- [ ] **c07_mob1_carta** · carta del Bestiario · Ninfa di corteccia
  ```
  bark dryad, fantasy creature card illustration, mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c07_mob2** · sprite di battaglia · **Spirito della sorgente**
  ```
  spring water spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers
  ```
- [ ] **c07_mob2_carta** · carta del Bestiario · Spirito della sorgente
  ```
  spring water spirit, fantasy creature card illustration, mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c07_mob3** · sprite di battaglia · **Taglialegna di Ruk**
  ```
  axe-wielding lumberjack tribesman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers
  ```
- [ ] **c07_mob3_carta** · carta del Bestiario · Taglialegna di Ruk
  ```
  axe-wielding lumberjack tribesman, fantasy creature card illustration, mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ruk
- [ ] **c07_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ruk, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c07_boss_sprite** · sprite di battaglia
  ```
  Ruk, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Selvaggia (Guerriero rosso, Argento, abilità «Furia selvaggia»)
- [ ] **c07_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Selvaggia, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c07_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Selvaggia, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c07_recluta_suprema** · Mossa Suprema: «Furia selvaggia»
  ```
  Selvaggia, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, unleashing a spectacular special attack, an explosive aura punch, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c07_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Selvaggia, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c07_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Selvaggia, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c07_set_guerriero** · Set della Custode del santuario · Guerriero rosso · Leggendario · arma: Labrys d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, no text
  ```
- [ ] **c07_set_mago** · Set della Dea Madre · Mago blu · Comune · arma: Sfera di luna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, no text
  ```
- [ ] **c07_set_arciere** · Set della Cacciatrice dell'età dell'oro · Arciere verde · Raro · arma: Arco di corno
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, no text
  ```
- [ ] **c07_set_ladro** · Set dell'Ombra del bosco sacro · Ladro giallo · Epico · arma: Pugnale lunare
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: mythic golden age of the Mother Goddess, sacred forest, stone circles, giant flowers, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-8"></a>
## Cap. 8 · Epoca 3 · Età del Bronzo e scrittura

**Ambientazione:** Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform.
**Note dalla bibbia:** Il codice come possesso: tutto scritto e immutabile
**Tappe della mappa:** Mattoni cotti e argilla fresca → Il tempio e i canti di Enheduanna → Il peso della stele → L'archivio delle tavolette → L'ombra tra le colonne → Verso la sala del trono → Hammurabi, il sovrano del codice immutabile.

### Scenario
- [ ] **c08_bg** · sfondo di battaglia
  ```
  Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c08_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c08_mob0** · sprite di battaglia · **Soldato di Lagash**
  ```
  Sumerian spearman with bronze helmet, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform
  ```
- [ ] **c08_mob0_carta** · carta del Bestiario · Soldato di Lagash
  ```
  Sumerian spearman with bronze helmet, fantasy creature card illustration, Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c08_mob1** · sprite di battaglia · **Scorpione del canale**
  ```
  giant canal scorpion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform
  ```
- [ ] **c08_mob1_carta** · carta del Bestiario · Scorpione del canale
  ```
  giant canal scorpion, fantasy creature card illustration, Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c08_mob2** · sprite di battaglia · **Tavoletta vivente**
  ```
  animated clay tablet golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform
  ```
- [ ] **c08_mob2_carta** · carta del Bestiario · Tavoletta vivente
  ```
  animated clay tablet golem, fantasy creature card illustration, Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c08_mob3** · sprite di battaglia · **Leone di Ur**
  ```
  lion with lapis lazuli mane, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform
  ```
- [ ] **c08_mob3_carta** · carta del Bestiario · Leone di Ur
  ```
  lion with lapis lazuli mane, fantasy creature card illustration, Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hammurabi
- [ ] **c08_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hammurabi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c08_boss_sprite** · sprite di battaglia
  ```
  Hammurabi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Enheduanna (Mago blu, Argento, abilità «Inno alla luna»)
- [ ] **c08_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Enheduanna, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c08_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Enheduanna, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c08_recluta_suprema** · Mossa Suprema: «Inno alla luna»
  ```
  Enheduanna, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c08_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Enheduanna, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c08_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Enheduanna, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c08_set_guerriero** · Set del Soldato di Lagash · Guerriero rosso · Comune · arma: Lancia di bronzo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, no text
  ```
- [ ] **c08_set_mago** · Set della Sacerdotessa di Ur · Mago blu · Raro · arma: Tavoletta della luna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, no text
  ```
- [ ] **c08_set_arciere** · Set dell'Arciere sumero · Arciere verde · Epico · arma: Arco composito
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, no text
  ```
- [ ] **c08_set_ladro** · Set dello Scriba furtivo · Ladro giallo · Leggendario · arma: Stilo affilato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Bronze Age Sumer, ziggurats, reed marshes, clay tablets and cuneiform, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-9"></a>
## Cap. 9 · Filler 3 · Sandalpunk mesopotamico

**Ambientazione:** sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest.
**Dalla bibbia:** recluta Gilgamesh ♂ · boss Ishtar ♀ (nel mito gli scaglia contro il Toro Celeste)
**Tappe della mappa:** Sabbia, bronzo e ingranaggi del deserto → Il re che cerca l'orizzonte → Il peso di chi non vuoi perdere → Il respiro del Toro Celeste → Ishtar, posseduta dall'orgoglio e dal possesso.

### Scenario
- [ ] **c09_bg** · sfondo di battaglia
  ```
  sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c09_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c09_mob0** · sprite di battaglia · **Toro alato meccanico**
  ```
  brass lamassu automaton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest
  ```
- [ ] **c09_mob0_carta** · carta del Bestiario · Toro alato meccanico
  ```
  brass lamassu automaton, fantasy creature card illustration, sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c09_mob1** · sprite di battaglia · **Guardiano dei cedri**
  ```
  cedar forest guardian, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest
  ```
- [ ] **c09_mob1_carta** · carta del Bestiario · Guardiano dei cedri
  ```
  cedar forest guardian, fantasy creature card illustration, sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c09_mob2** · sprite di battaglia · **Carro a ingranaggi**
  ```
  geared war chariot, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest
  ```
- [ ] **c09_mob2_carta** · carta del Bestiario · Carro a ingranaggi
  ```
  geared war chariot, fantasy creature card illustration, sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c09_mob3** · sprite di battaglia · **Scorpione-uomo**
  ```
  scorpion man warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest
  ```
- [ ] **c09_mob3_carta** · carta del Bestiario · Scorpione-uomo
  ```
  scorpion man warrior, fantasy creature card illustration, sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ishtar
- [ ] **c09_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ishtar, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c09_boss_sprite** · sprite di battaglia
  ```
  Ishtar, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Gilgamesh (Guerriero rosso, Argento, abilità «Colpo di Uruk»)
- [ ] **c09_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Gilgamesh, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c09_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Gilgamesh, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c09_recluta_suprema** · Mossa Suprema: «Colpo di Uruk»
  ```
  Gilgamesh, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c09_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Gilgamesh, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c09_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Gilgamesh, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c09_set_guerriero** · Set di Uruk · Guerriero rosso · Raro · arma: Ascia a mezzaluna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, no text
  ```
- [ ] **c09_set_mago** · Set dell'Oracolo di Babilonia · Mago blu · Epico · arma: Tavole del destino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, no text
  ```
- [ ] **c09_set_arciere** · Set del Carro alato · Arciere verde · Leggendario · arma: Balestra a ingranaggi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, no text
  ```
- [ ] **c09_set_ladro** · Set del Cedro di Humbaba · Ladro giallo · Comune · arma: Lame di cedro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: sandalpunk Mesopotamia, brass gears, winged bull machines, cedar forest, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-10"></a>
## Cap. 10 · Epoca 4 · Minoici e Micenei

**Ambientazione:** Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth.
**Tappe della mappa:** Il palazzo di Pilo sul mare → L'astuzia di Axotas → L'altare e il timore di perdere → Archivi e memorie d'argilla → Il Collezionista tra le colonne spezzate → Il cortile verso il santuario interno → Eritha, sacerdotessa di Pilo.

### Scenario
- [ ] **c10_bg** · sfondo di battaglia
  ```
  Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c10_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c10_mob0** · sprite di battaglia · **Toro di Creta**
  ```
  charging Cretan bull, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth
  ```
- [ ] **c10_mob0_carta** · carta del Bestiario · Toro di Creta
  ```
  charging Cretan bull, fantasy creature card illustration, Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c10_mob1** · sprite di battaglia · **Guerriero miceneo**
  ```
  Mycenaean warrior with boar-tusk helmet, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth
  ```
- [ ] **c10_mob1_carta** · carta del Bestiario · Guerriero miceneo
  ```
  Mycenaean warrior with boar-tusk helmet, fantasy creature card illustration, Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c10_mob2** · sprite di battaglia · **Serpe del santuario**
  ```
  sacred temple serpent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth
  ```
- [ ] **c10_mob2_carta** · carta del Bestiario · Serpe del santuario
  ```
  sacred temple serpent, fantasy creature card illustration, Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c10_mob3** · sprite di battaglia · **Grifone dipinto**
  ```
  fresco griffin come to life, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth
  ```
- [ ] **c10_mob3_carta** · carta del Bestiario · Grifone dipinto
  ```
  fresco griffin come to life, fantasy creature card illustration, Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Eritha
- [ ] **c10_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Eritha, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c10_boss_sprite** · sprite di battaglia
  ```
  Eritha, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Axotas (Ladro giallo, Argento, abilità «Salto del toro»)
- [ ] **c10_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Axotas, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c10_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Axotas, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c10_recluta_suprema** · Mossa Suprema: «Salto del toro»
  ```
  Axotas, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c10_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Axotas, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c10_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Axotas, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c10_set_guerriero** · Set di Micene · Guerriero rosso · Epico · arma: Spada a lingua di bue
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, no text
  ```
- [ ] **c10_set_mago** · Set della Sacerdotessa dei serpenti · Mago blu · Leggendario · arma: Bastone a doppia ascia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, no text
  ```
- [ ] **c10_set_arciere** · Set del Saltatore di tori · Arciere verde · Comune · arma: Arco di Creta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, no text
  ```
- [ ] **c10_set_ladro** · Set del Labirinto · Ladro giallo · Raro · arma: Pugnale d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Minoan and Mycenaean Bronze Age, Knossos palace, bull leaping, labyrinth, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-11"></a>
## Cap. 11 · Filler 4 · Mito egeo

**Ambientazione:** Greek myth, the walls of Troy, wooden horse, Aegean sea.
**Dalla bibbia:** recluta Elena di Troia ♀ (nuova versione: la carta Elena attuale resta nel Bonus) · boss Ulisse ♂ (il Cavallo)
**Tappe della mappa:** Le onde tra le isole del mito → L'ombra del Cavallo → La voce di Elena → Il varco tra le rocce → Ulisse, dominato dal calcolo possessivo.

### Scenario
- [ ] **c11_bg** · sfondo di battaglia
  ```
  Greek myth, the walls of Troy, wooden horse, Aegean sea, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c11_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Greek myth, the walls of Troy, wooden horse, Aegean sea, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c11_mob0** · sprite di battaglia · **Oplita acheo**
  ```
  Achaean hoplite, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea
  ```
- [ ] **c11_mob0_carta** · carta del Bestiario · Oplita acheo
  ```
  Achaean hoplite, fantasy creature card illustration, Greek myth, the walls of Troy, wooden horse, Aegean sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c11_mob1** · sprite di battaglia · **Arpia del mare**
  ```
  sea harpy, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea
  ```
- [ ] **c11_mob1_carta** · carta del Bestiario · Arpia del mare
  ```
  sea harpy, fantasy creature card illustration, Greek myth, the walls of Troy, wooden horse, Aegean sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c11_mob2** · sprite di battaglia · **Sirena degli scogli**
  ```
  siren on rocks, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea
  ```
- [ ] **c11_mob2_carta** · carta del Bestiario · Sirena degli scogli
  ```
  siren on rocks, fantasy creature card illustration, Greek myth, the walls of Troy, wooden horse, Aegean sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c11_mob3** · sprite di battaglia · **Soldato del cavallo**
  ```
  soldier climbing out of wooden horse, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea
  ```
- [ ] **c11_mob3_carta** · carta del Bestiario · Soldato del cavallo
  ```
  soldier climbing out of wooden horse, fantasy creature card illustration, Greek myth, the walls of Troy, wooden horse, Aegean sea in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ulisse
- [ ] **c11_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ulisse, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c11_boss_sprite** · sprite di battaglia
  ```
  Ulisse, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Elena di Troia (Mago blu, Argento, abilità «Mille navi»)
- [ ] **c11_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Elena di Troia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c11_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Elena di Troia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c11_recluta_suprema** · Mossa Suprema: «Mille navi»
  ```
  Elena di Troia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c11_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Elena di Troia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c11_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Elena di Troia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Greek myth, the walls of Troy, wooden horse, Aegean sea, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c11_set_guerriero** · Set di Troia · Guerriero rosso · Leggendario · arma: Lancia troiana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea, no text
  ```
- [ ] **c11_set_mago** · Set della Sibilla · Mago blu · Comune · arma: Sfera della profezia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea, no text
  ```
- [ ] **c11_set_arciere** · Set della Cacciatrice di Artemide · Arciere verde · Raro · arma: Arco d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea, no text
  ```
- [ ] **c11_set_ladro** · Set del Cavallo di legno · Ladro giallo · Epico · arma: Pugnale acheo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Greek myth, the walls of Troy, wooden horse, Aegean sea, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-12"></a>
## Cap. 12 · Epoca 5 · Età del Ferro, Fenici

**Ambientazione:** Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships.
**Note dalla bibbia:** Didone come boss: amore, abbandono, ossessione (tema pieno)
**Tappe della mappa:** Il porto delle navi fenicie → L'arte del ferro e del mare con Hiram I → L'eco di un addio → Rotte e promesse non mantenute → Il Collezionista sul promontorio → Verso la rocca sul mare → Didone, regina tra amore e possesso.

### Scenario
- [ ] **c12_bg** · sfondo di battaglia
  ```
  Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c12_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c12_mob0** · sprite di battaglia · **Marinaio di Tiro**
  ```
  Phoenician sailor with curved sword, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships
  ```
- [ ] **c12_mob0_carta** · carta del Bestiario · Marinaio di Tiro
  ```
  Phoenician sailor with curved sword, fantasy creature card illustration, Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c12_mob1** · sprite di battaglia · **Granchio della porpora**
  ```
  giant purple murex crab, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships
  ```
- [ ] **c12_mob1_carta** · carta del Bestiario · Granchio della porpora
  ```
  giant purple murex crab, fantasy creature card illustration, Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c12_mob2** · sprite di battaglia · **Sentinella di cedro**
  ```
  cedar wood sentinel, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships
  ```
- [ ] **c12_mob2_carta** · carta del Bestiario · Sentinella di cedro
  ```
  cedar wood sentinel, fantasy creature card illustration, Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c12_mob3** · sprite di battaglia · **Mercante armato**
  ```
  armed merchant guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships
  ```
- [ ] **c12_mob3_carta** · carta del Bestiario · Mercante armato
  ```
  armed merchant guard, fantasy creature card illustration, Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Didone
- [ ] **c12_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Didone, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c12_boss_sprite** · sprite di battaglia
  ```
  Didone, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Hiram I (Ladro giallo, Argento, abilità «Oro di Tiro»)
- [ ] **c12_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Hiram I, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c12_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Hiram I, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c12_recluta_suprema** · Mossa Suprema: «Oro di Tiro»
  ```
  Hiram I, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c12_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Hiram I, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c12_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Hiram I, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c12_set_guerriero** · Set di Tiro · Guerriero rosso · Comune · arma: Spada di ferro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, no text
  ```
- [ ] **c12_set_mago** · Set della Porpora · Mago blu · Raro · arma: Sfera di vetro fenicio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, no text
  ```
- [ ] **c12_set_arciere** · Set del Navigatore fenicio · Arciere verde · Epico · arma: Arco di cedro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, no text
  ```
- [ ] **c12_set_ladro** · Set del Mercante di Sidone · Ladro giallo · Leggendario · arma: Coltello ricurvo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Iron Age Phoenicia, Tyre harbor, purple dye vats, cedar ships, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-13"></a>
## Cap. 13 · Filler 5 · Thalassocracy fenicia

**Ambientazione:** Phoenician thalassocracy, Carthage war harbor, sea gods, storms.
**Dalla bibbia:** recluta Tanit ♀ · boss Melqart ♂
**Tappe della mappa:** Vele sulle acque di corallo → La voce di Tanit sull'onda → Il silenzio tra le vele → Il faro di bronzo → Melqart, dominato dal frammento.

### Scenario
- [ ] **c13_bg** · sfondo di battaglia
  ```
  Phoenician thalassocracy, Carthage war harbor, sea gods, storms, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c13_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Phoenician thalassocracy, Carthage war harbor, sea gods, storms, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c13_mob0** · sprite di battaglia · **Ippocampo**
  ```
  hippocampus sea horse, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms
  ```
- [ ] **c13_mob0_carta** · carta del Bestiario · Ippocampo
  ```
  hippocampus sea horse, fantasy creature card illustration, Phoenician thalassocracy, Carthage war harbor, sea gods, storms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c13_mob1** · sprite di battaglia · **Pirata del Mare di Mezzo**
  ```
  Mediterranean pirate, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms
  ```
- [ ] **c13_mob1_carta** · carta del Bestiario · Pirata del Mare di Mezzo
  ```
  Mediterranean pirate, fantasy creature card illustration, Phoenician thalassocracy, Carthage war harbor, sea gods, storms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c13_mob2** · sprite di battaglia · **Medusa delle maree**
  ```
  giant tide jellyfish, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms
  ```
- [ ] **c13_mob2_carta** · carta del Bestiario · Medusa delle maree
  ```
  giant tide jellyfish, fantasy creature card illustration, Phoenician thalassocracy, Carthage war harbor, sea gods, storms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c13_mob3** · sprite di battaglia · **Marinaio di Cartagine**
  ```
  Carthaginian marine, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms
  ```
- [ ] **c13_mob3_carta** · carta del Bestiario · Marinaio di Cartagine
  ```
  Carthaginian marine, fantasy creature card illustration, Phoenician thalassocracy, Carthage war harbor, sea gods, storms in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Melqart
- [ ] **c13_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Melqart, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c13_boss_sprite** · sprite di battaglia
  ```
  Melqart, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Tanit (Mago blu, Argento, abilità «Marea di Tanit»)
- [ ] **c13_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Tanit, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c13_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Tanit, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c13_recluta_suprema** · Mossa Suprema: «Marea di Tanit»
  ```
  Tanit, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c13_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Tanit, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c13_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Tanit, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c13_set_guerriero** · Set dell'Ammiraglio di Cartagine · Guerriero rosso · Raro · arma: Ancora da guerra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, no text
  ```
- [ ] **c13_set_mago** · Set di Tanit · Mago blu · Epico · arma: Scettro delle maree
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, no text
  ```
- [ ] **c13_set_arciere** · Set della Vedetta del faro · Arciere verde · Leggendario · arma: Arpione
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, no text
  ```
- [ ] **c13_set_ladro** · Set del Corsaro del Mare di Mezzo · Ladro giallo · Comune · arma: Stelle di conchiglia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Phoenician thalassocracy, Carthage war harbor, sea gods, storms, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-14"></a>
## Cap. 14 · Epoca 6 · Età Assiale

**Ambientazione:** Axial Age India, forest hermitages, Mauryan war elephants, Ganges.
**Note dalla bibbia:** Il Buddha non combatte; la guida spirituale è **Budai, il Monaco Ridente** (vedi sotto)
**Tappe della mappa:** L'entrata comica del Monaco Ridente → L'eco di Kalinga sul fiume → Il messaggio sul rame per Lumen → Le domande di Maitreyi → I pilastri della pace imposta → L'ultima soglia prima del sovrano → Ashoka, il sovrano della pace imposta.

### Scenario
- [ ] **c14_bg** · sfondo di battaglia
  ```
  Axial Age India, forest hermitages, Mauryan war elephants, Ganges, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c14_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Axial Age India, forest hermitages, Mauryan war elephants, Ganges, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c14_mob0** · sprite di battaglia · **Elefante da guerra**
  ```
  armored war elephant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges
  ```
- [ ] **c14_mob0_carta** · carta del Bestiario · Elefante da guerra
  ```
  armored war elephant, fantasy creature card illustration, Axial Age India, forest hermitages, Mauryan war elephants, Ganges in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c14_mob1** · sprite di battaglia · **Kshatriya ribelle**
  ```
  Indian kshatriya warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges
  ```
- [ ] **c14_mob1_carta** · carta del Bestiario · Kshatriya ribelle
  ```
  Indian kshatriya warrior, fantasy creature card illustration, Axial Age India, forest hermitages, Mauryan war elephants, Ganges in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c14_mob2** · sprite di battaglia · **Cobra del tempio**
  ```
  temple king cobra, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges
  ```
- [ ] **c14_mob2_carta** · carta del Bestiario · Cobra del tempio
  ```
  temple king cobra, fantasy creature card illustration, Axial Age India, forest hermitages, Mauryan war elephants, Ganges in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c14_mob3** · sprite di battaglia · **Asceta furioso**
  ```
  enraged ascetic with staff, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges
  ```
- [ ] **c14_mob3_carta** · carta del Bestiario · Asceta furioso
  ```
  enraged ascetic with staff, fantasy creature card illustration, Axial Age India, forest hermitages, Mauryan war elephants, Ganges in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ashoka
- [ ] **c14_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ashoka, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c14_boss_sprite** · sprite di battaglia
  ```
  Ashoka, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Maitreyi (Mago blu, Argento, abilità «Dialogo dell'anima»)
- [ ] **c14_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Maitreyi, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c14_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Maitreyi, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c14_recluta_suprema** · Mossa Suprema: «Dialogo dell'anima»
  ```
  Maitreyi, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c14_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Maitreyi, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c14_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Maitreyi, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Altri personaggi che parlano
- [ ] **c14_budai** · ritratto (9 battute)
  ```
  Budai, il Monaco Ridente, from Axial Age India, forest hermitages, Mauryan war elephants, Ganges, half-body portrait, anime fantasy style, expressive face, soft background, portrait format 2:3, no text
  ```

### Set di armature
- [ ] **c14_set_guerriero** · Set del Kshatriya · Guerriero rosso · Epico · arma: Spada khanda
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, no text
  ```
- [ ] **c14_set_mago** · Set del Saggio della foresta · Mago blu · Leggendario · arma: Rotolo delle Upanishad
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, no text
  ```
- [ ] **c14_set_arciere** · Set dell'Arciere del Gange · Arciere verde · Comune · arma: Arco di bambù
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, no text
  ```
- [ ] **c14_set_ladro** · Set del Monaco errante · Ladro giallo · Raro · arma: Lama nel bastone
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Axial Age India, forest hermitages, Mauryan war elephants, Ganges, no text
  ```

*Totale capitolo: 22 immagini da generare.*

---

<a id="cap-15"></a>
## Cap. 15 · Filler 6 · Wuxia mitologico

**Ambientazione:** mythological wuxia China, heavenly palace, peach gardens, clouds.
**Dalla bibbia:** recluta Sun Wukong, il Re Scimmia ♂ · boss Xiwangmu, custode delle pesche dell'immortalità ♀ (lui gliele ruba)
**Tappe della mappa:** Nuvole e ponti sulle cime → Il furto acrobatico del Re Scimmia → Il giardino delle pesche recintate → Le guardie delle vette d'ambra → Xiwangmu, custode posseduta delle pesche.

### Scenario
- [ ] **c15_bg** · sfondo di battaglia
  ```
  mythological wuxia China, heavenly palace, peach gardens, clouds, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c15_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, mythological wuxia China, heavenly palace, peach gardens, clouds, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c15_mob0** · sprite di battaglia · **Soldato celeste**
  ```
  heavenly soldier with halberd, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythological wuxia China, heavenly palace, peach gardens, clouds
  ```
- [ ] **c15_mob0_carta** · carta del Bestiario · Soldato celeste
  ```
  heavenly soldier with halberd, fantasy creature card illustration, mythological wuxia China, heavenly palace, peach gardens, clouds in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c15_mob1** · sprite di battaglia · **Demone toro**
  ```
  bull demon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythological wuxia China, heavenly palace, peach gardens, clouds
  ```
- [ ] **c15_mob1_carta** · carta del Bestiario · Demone toro
  ```
  bull demon, fantasy creature card illustration, mythological wuxia China, heavenly palace, peach gardens, clouds in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c15_mob2** · sprite di battaglia · **Volpe a nove code**
  ```
  nine-tailed fox spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythological wuxia China, heavenly palace, peach gardens, clouds
  ```
- [ ] **c15_mob2_carta** · carta del Bestiario · Volpe a nove code
  ```
  nine-tailed fox spirit, fantasy creature card illustration, mythological wuxia China, heavenly palace, peach gardens, clouds in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c15_mob3** · sprite di battaglia · **Guardiano delle pesche**
  ```
  peach orchard guardian, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: mythological wuxia China, heavenly palace, peach gardens, clouds
  ```
- [ ] **c15_mob3_carta** · carta del Bestiario · Guardiano delle pesche
  ```
  peach orchard guardian, fantasy creature card illustration, mythological wuxia China, heavenly palace, peach gardens, clouds in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Xiwangmu
- [ ] **c15_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Xiwangmu, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c15_boss_sprite** · sprite di battaglia
  ```
  Xiwangmu, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Sun Wukong (Ladro giallo, Argento, abilità «Settantadue trasformazioni»)
- [ ] **c15_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Sun Wukong, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c15_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Sun Wukong, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c15_recluta_suprema** · Mossa Suprema: «Settantadue trasformazioni»
  ```
  Sun Wukong, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c15_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Sun Wukong, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c15_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Sun Wukong, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: mythological wuxia China, heavenly palace, peach gardens, clouds, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c15_set_guerriero** · Set del Generale celeste · Guerriero rosso · Leggendario · arma: Alabarda a mezzaluna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: mythological wuxia China, heavenly palace, peach gardens, clouds, no text
  ```
- [ ] **c15_set_mago** · Set dell'Immortale della nuvola · Mago blu · Comune · arma: Ventaglio di piume
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: mythological wuxia China, heavenly palace, peach gardens, clouds, no text
  ```
- [ ] **c15_set_arciere** · Set dei Dieci Soli · Arciere verde · Raro · arma: Arco dei dieci soli
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: mythological wuxia China, heavenly palace, peach gardens, clouds, no text
  ```
- [ ] **c15_set_ladro** · Set della Scimmia di pietra · Ladro giallo · Epico · arma: Aghi di giada
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: mythological wuxia China, heavenly palace, peach gardens, clouds, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-16"></a>
## Cap. 16 · Epoca 7 · Grecia di Pericle

**Ambientazione:** Athens of Pericles, Acropolis under construction, agora, triremes.
**Tappe della mappa:** Marmi bianchi e voci sull'acropoli → Il peso dei tributi e degli alleati → Il biglietto nella teca vuota → Le parole di Pericle tra i portici → Il giardino delle idee trattenute → Verso l'altura di Aspasia → Aspasia, tra custodia e possesso.

### Scenario
- [ ] **c16_bg** · sfondo di battaglia
  ```
  Athens of Pericles, Acropolis under construction, agora, triremes, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c16_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Athens of Pericles, Acropolis under construction, agora, triremes, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c16_mob0** · sprite di battaglia · **Oplita ateniese**
  ```
  Athenian hoplite, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Athens of Pericles, Acropolis under construction, agora, triremes
  ```
- [ ] **c16_mob0_carta** · carta del Bestiario · Oplita ateniese
  ```
  Athenian hoplite, fantasy creature card illustration, Athens of Pericles, Acropolis under construction, agora, triremes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c16_mob1** · sprite di battaglia · **Sofista arrabbiato**
  ```
  angry sophist with scroll, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Athens of Pericles, Acropolis under construction, agora, triremes
  ```
- [ ] **c16_mob1_carta** · carta del Bestiario · Sofista arrabbiato
  ```
  angry sophist with scroll, fantasy creature card illustration, Athens of Pericles, Acropolis under construction, agora, triremes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c16_mob2** · sprite di battaglia · **Civetta di bronzo**
  ```
  bronze owl automaton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Athens of Pericles, Acropolis under construction, agora, triremes
  ```
- [ ] **c16_mob2_carta** · carta del Bestiario · Civetta di bronzo
  ```
  bronze owl automaton, fantasy creature card illustration, Athens of Pericles, Acropolis under construction, agora, triremes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c16_mob3** · sprite di battaglia · **Marinaio della trireme**
  ```
  trireme rower, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Athens of Pericles, Acropolis under construction, agora, triremes
  ```
- [ ] **c16_mob3_carta** · carta del Bestiario · Marinaio della trireme
  ```
  trireme rower, fantasy creature card illustration, Athens of Pericles, Acropolis under construction, agora, triremes in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Aspasia
- [ ] **c16_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Aspasia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Athens of Pericles, Acropolis under construction, agora, triremes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c16_boss_sprite** · sprite di battaglia
  ```
  Aspasia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Athens of Pericles, Acropolis under construction, agora, triremes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Pericle (Guerriero rosso, Argento, abilità «Lunghe mura»)
- [ ] **c16_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Pericle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Athens of Pericles, Acropolis under construction, agora, triremes, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c16_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Pericle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Athens of Pericles, Acropolis under construction, agora, triremes, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c16_recluta_suprema** · Mossa Suprema: «Lunghe mura»
  ```
  Pericle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Athens of Pericles, Acropolis under construction, agora, triremes, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c16_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Pericle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Athens of Pericles, Acropolis under construction, agora, triremes, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c16_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Pericle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Athens of Pericles, Acropolis under construction, agora, triremes, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c16_set_guerriero** · Set dell'Oplita ateniese · Guerriero rosso · Comune · arma: Dory
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Athens of Pericles, Acropolis under construction, agora, triremes, no text
  ```
- [ ] **c16_set_mago** · Set della Filosofa dell'Agorà · Mago blu · Raro · arma: Pergamena di Atene
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Athens of Pericles, Acropolis under construction, agora, triremes, no text
  ```
- [ ] **c16_set_arciere** · Set dello Scita di guardia · Arciere verde · Epico · arma: Arco scitico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Athens of Pericles, Acropolis under construction, agora, triremes, no text
  ```
- [ ] **c16_set_ladro** · Set dell'Ostracismo · Ladro giallo · Leggendario · arma: Coccio affilato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Athens of Pericles, Acropolis under construction, agora, triremes, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-17"></a>
## Cap. 17 · Filler 7 · Olimpo e tragedia

**Ambientazione:** Olympus and Greek tragedy, theatre masks, Nemean lands.
**Dalla bibbia:** recluta Eracle ♂ (dal mito, non dal film Disney) · boss Atena ♀
**Tappe della mappa:** Sentieri scoscesi tra le nuvole → Il peso sulle spalle di Eracle → La stanchezza di chi regge il cielo → Le colonne del santuario → Atena, dominata dal controllo rigido.

### Scenario
- [ ] **c17_bg** · sfondo di battaglia
  ```
  Olympus and Greek tragedy, theatre masks, Nemean lands, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c17_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Olympus and Greek tragedy, theatre masks, Nemean lands, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c17_mob0** · sprite di battaglia · **Leone di Nemea**
  ```
  Nemean lion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Olympus and Greek tragedy, theatre masks, Nemean lands
  ```
- [ ] **c17_mob0_carta** · carta del Bestiario · Leone di Nemea
  ```
  Nemean lion, fantasy creature card illustration, Olympus and Greek tragedy, theatre masks, Nemean lands in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c17_mob1** · sprite di battaglia · **Idra**
  ```
  small multi-headed hydra, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Olympus and Greek tragedy, theatre masks, Nemean lands
  ```
- [ ] **c17_mob1_carta** · carta del Bestiario · Idra
  ```
  small multi-headed hydra, fantasy creature card illustration, Olympus and Greek tragedy, theatre masks, Nemean lands in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c17_mob2** · sprite di battaglia · **Maschera tragica**
  ```
  floating tragic mask spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Olympus and Greek tragedy, theatre masks, Nemean lands
  ```
- [ ] **c17_mob2_carta** · carta del Bestiario · Maschera tragica
  ```
  floating tragic mask spirit, fantasy creature card illustration, Olympus and Greek tragedy, theatre masks, Nemean lands in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c17_mob3** · sprite di battaglia · **Uccello di Stinfalo**
  ```
  bronze Stymphalian bird, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Olympus and Greek tragedy, theatre masks, Nemean lands
  ```
- [ ] **c17_mob3_carta** · carta del Bestiario · Uccello di Stinfalo
  ```
  bronze Stymphalian bird, fantasy creature card illustration, Olympus and Greek tragedy, theatre masks, Nemean lands in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Atena
- [ ] **c17_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Atena, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c17_boss_sprite** · sprite di battaglia
  ```
  Atena, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Eracle (Guerriero rosso, Argento, abilità «Dodicesima fatica»)
- [ ] **c17_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Eracle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c17_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Eracle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c17_recluta_suprema** · Mossa Suprema: «Dodicesima fatica»
  ```
  Eracle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, unleashing a spectacular special attack, an explosive aura punch, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c17_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Eracle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c17_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Eracle, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Olympus and Greek tragedy, theatre masks, Nemean lands, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c17_set_guerriero** · Set delle Dodici Fatiche · Guerriero rosso · Raro · arma: Clava d'olivo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Olympus and Greek tragedy, theatre masks, Nemean lands, no text
  ```
- [ ] **c17_set_mago** · Set del Coro tragico · Mago blu · Epico · arma: Lira dell'oracolo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Olympus and Greek tragedy, theatre masks, Nemean lands, no text
  ```
- [ ] **c17_set_arciere** · Set del Centauro · Arciere verde · Leggendario · arma: Arco del centauro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Olympus and Greek tragedy, theatre masks, Nemean lands, no text
  ```
- [ ] **c17_set_ladro** · Set del Messaggero alato · Ladro giallo · Comune · arma: Caduceo affilato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Olympus and Greek tragedy, theatre masks, Nemean lands, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-18"></a>
## Cap. 18 · Epoca 8 · Alessandro ed Ellenismo

**Ambientazione:** Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria.
**Note dalla bibbia:** Madre possessiva: in pieno tema
**Tappe della mappa:** L'eco delle rotte ellenistiche → L'impulso verso l'orizzonte → Il turbamento del gufo → Le mura dell'Epiro nell'immaginario → Il peso del legame materno → L'ultima guardia della rocca → Olimpiade d'Epiro, la madre possessiva.

### Scenario
- [ ] **c18_bg** · sfondo di battaglia
  ```
  Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c18_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c18_mob0** · sprite di battaglia · **Falangita**
  ```
  Macedonian phalangite with sarissa, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria
  ```
- [ ] **c18_mob0_carta** · carta del Bestiario · Falangita
  ```
  Macedonian phalangite with sarissa, fantasy creature card illustration, Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c18_mob1** · sprite di battaglia · **Immortale persiano**
  ```
  Persian Immortal guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria
  ```
- [ ] **c18_mob1_carta** · carta del Bestiario · Immortale persiano
  ```
  Persian Immortal guard, fantasy creature card illustration, Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c18_mob2** · sprite di battaglia · **Elefante di Poro**
  ```
  Indian war elephant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria
  ```
- [ ] **c18_mob2_carta** · carta del Bestiario · Elefante di Poro
  ```
  Indian war elephant, fantasy creature card illustration, Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c18_mob3** · sprite di battaglia · **Scriba di Alessandria**
  ```
  scroll-wielding Alexandrian scholar, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria
  ```
- [ ] **c18_mob3_carta** · carta del Bestiario · Scriba di Alessandria
  ```
  scroll-wielding Alexandrian scholar, fantasy creature card illustration, Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Olimpiade d'Epiro
- [ ] **c18_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Olimpiade d'Epiro, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c18_boss_sprite** · sprite di battaglia
  ```
  Olimpiade d'Epiro, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Alessandro Magno (Guerriero rosso, Argento, abilità «Carica di Gaugamela»)
- [ ] **c18_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Alessandro Magno, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c18_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Alessandro Magno, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c18_recluta_suprema** · Mossa Suprema: «Carica di Gaugamela»
  ```
  Alessandro Magno, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c18_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Alessandro Magno, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c18_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Alessandro Magno, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c18_set_guerriero** · Set della Falange macedone · Guerriero rosso · Epico · arma: Sarissa
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, no text
  ```
- [ ] **c18_set_mago** · Set della Biblioteca di Alessandria · Mago blu · Leggendario · arma: Codice di papiro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, no text
  ```
- [ ] **c18_set_arciere** · Set dell'Arciere cretese · Arciere verde · Comune · arma: Arco di corno di capra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, no text
  ```
- [ ] **c18_set_ladro** · Set del Nodo di Gordio · Ladro giallo · Raro · arma: Lama di Gordio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Alexander the Great and Hellenism, Macedonian phalanx, Persian palaces, Alexandria, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-19"></a>
## Cap. 19 · Filler 8 · Romanzo di Alessandro

**Ambientazione:** Alexander Romance, griffins, water of life, fantastic East.
**Dalla bibbia:** recluta Talestri, regina delle Amazzoni ♀ · boss Efestione ♂
**Tappe della mappa:** Ai margini del regno leggendario → La sfida di Talestri → Il peso di non saper delegare → Le difese sull'altopiano → Efestione, dominato dalla fedeltà possessiva.

### Scenario
- [ ] **c19_bg** · sfondo di battaglia
  ```
  Alexander Romance, griffins, water of life, fantastic East, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c19_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Alexander Romance, griffins, water of life, fantastic East, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c19_mob0** · sprite di battaglia · **Grifone**
  ```
  griffin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander Romance, griffins, water of life, fantastic East
  ```
- [ ] **c19_mob0_carta** · carta del Bestiario · Grifone
  ```
  griffin, fantasy creature card illustration, Alexander Romance, griffins, water of life, fantastic East in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c19_mob1** · sprite di battaglia · **Amazzone di frontiera**
  ```
  Amazon rider, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander Romance, griffins, water of life, fantastic East
  ```
- [ ] **c19_mob1_carta** · carta del Bestiario · Amazzone di frontiera
  ```
  Amazon rider, fantasy creature card illustration, Alexander Romance, griffins, water of life, fantastic East in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c19_mob2** · sprite di battaglia · **Uomo senza testa**
  ```
  blemmyae headless man, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander Romance, griffins, water of life, fantastic East
  ```
- [ ] **c19_mob2_carta** · carta del Bestiario · Uomo senza testa
  ```
  blemmyae headless man, fantasy creature card illustration, Alexander Romance, griffins, water of life, fantastic East in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c19_mob3** · sprite di battaglia · **Pesce gigante**
  ```
  giant fish of legend, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Alexander Romance, griffins, water of life, fantastic East
  ```
- [ ] **c19_mob3_carta** · carta del Bestiario · Pesce gigante
  ```
  giant fish of legend, fantasy creature card illustration, Alexander Romance, griffins, water of life, fantastic East in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Efestione
- [ ] **c19_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Efestione, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander Romance, griffins, water of life, fantastic East, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c19_boss_sprite** · sprite di battaglia
  ```
  Efestione, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Alexander Romance, griffins, water of life, fantastic East, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Talestri (Arciere verde, Argento, abilità «Frecce delle Amazzoni»)
- [ ] **c19_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Talestri, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander Romance, griffins, water of life, fantastic East, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c19_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Talestri, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander Romance, griffins, water of life, fantastic East, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c19_recluta_suprema** · Mossa Suprema: «Frecce delle Amazzoni»
  ```
  Talestri, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander Romance, griffins, water of life, fantastic East, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c19_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Talestri, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander Romance, griffins, water of life, fantastic East, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c19_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Talestri, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Alexander Romance, griffins, water of life, fantastic East, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c19_set_guerriero** · Set della Regina delle Amazzoni · Guerriero rosso · Leggendario · arma: Ascia bipenne
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Alexander Romance, griffins, water of life, fantastic East, no text
  ```
- [ ] **c19_set_mago** · Set del Grifone volante · Mago blu · Comune · arma: Sfera del cielo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Alexander Romance, griffins, water of life, fantastic East, no text
  ```
- [ ] **c19_set_arciere** · Set dell'Amazzone · Arciere verde · Raro · arma: Arco lunato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Alexander Romance, griffins, water of life, fantastic East, no text
  ```
- [ ] **c19_set_ladro** · Set dell'Acqua di vita · Ladro giallo · Epico · arma: Pugnale di cristallo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Alexander Romance, griffins, water of life, fantastic East, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-20"></a>
## Cap. 20 · Epoca 9 · Repubblica Romana

**Ambientazione:** Roman Republic, Senate, legions, Forum.
**Note dalla bibbia:** La carta Cesare attuale resta nel Bonus (possibile contenuto premium); qui serve una nuova versione di Cesare per la storia principale
**Tappe della mappa:** Le vie della Repubblica → L'ombra del dubbio di Aurea → Il bivio tra clemenza e cautela → Le mura della memoria familiare → Il richiamo del Collezionista → L'ultima soglia prima della matrona → Cornelia, la matrona del controllo rigido.

### Scenario
- [ ] **c20_bg** · sfondo di battaglia
  ```
  Roman Republic, Senate, legions, Forum, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c20_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Roman Republic, Senate, legions, Forum, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c20_mob0** · sprite di battaglia · **Legionario**
  ```
  Roman legionary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman Republic, Senate, legions, Forum
  ```
- [ ] **c20_mob0_carta** · carta del Bestiario · Legionario
  ```
  Roman legionary, fantasy creature card illustration, Roman Republic, Senate, legions, Forum in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c20_mob1** · sprite di battaglia · **Gallo ribelle**
  ```
  Gallic warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman Republic, Senate, legions, Forum
  ```
- [ ] **c20_mob1_carta** · carta del Bestiario · Gallo ribelle
  ```
  Gallic warrior, fantasy creature card illustration, Roman Republic, Senate, legions, Forum in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c20_mob2** · sprite di battaglia · **Senatore congiurato**
  ```
  conspirator senator with dagger, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman Republic, Senate, legions, Forum
  ```
- [ ] **c20_mob2_carta** · carta del Bestiario · Senatore congiurato
  ```
  conspirator senator with dagger, fantasy creature card illustration, Roman Republic, Senate, legions, Forum in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c20_mob3** · sprite di battaglia · **Lupa capitolina**
  ```
  bronze she-wolf statue alive, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman Republic, Senate, legions, Forum
  ```
- [ ] **c20_mob3_carta** · carta del Bestiario · Lupa capitolina
  ```
  bronze she-wolf statue alive, fantasy creature card illustration, Roman Republic, Senate, legions, Forum in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Cornelia
- [ ] **c20_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Cornelia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Roman Republic, Senate, legions, Forum, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c20_boss_sprite** · sprite di battaglia
  ```
  Cornelia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Roman Republic, Senate, legions, Forum, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Giulio Cesare (Guerriero rosso, Argento, abilità «Il dado è tratto»)
- [ ] **c20_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Giulio Cesare, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman Republic, Senate, legions, Forum, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c20_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Giulio Cesare, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman Republic, Senate, legions, Forum, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c20_recluta_suprema** · Mossa Suprema: «Il dado è tratto»
  ```
  Giulio Cesare, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman Republic, Senate, legions, Forum, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c20_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Giulio Cesare, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman Republic, Senate, legions, Forum, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c20_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Giulio Cesare, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman Republic, Senate, legions, Forum, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c20_set_guerriero** · Set del Legionario · Guerriero rosso · Comune · arma: Gladio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Roman Republic, Senate, legions, Forum, no text
  ```
- [ ] **c20_set_mago** · Set dell'Aruspice · Mago blu · Raro · arma: Lituo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Roman Republic, Senate, legions, Forum, no text
  ```
- [ ] **c20_set_arciere** · Set del Velite · Arciere verde · Epico · arma: Fionda balearica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Roman Republic, Senate, legions, Forum, no text
  ```
- [ ] **c20_set_ladro** · Set della Congiura · Ladro giallo · Leggendario · arma: Pugio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Roman Republic, Senate, legions, Forum, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-21"></a>
## Cap. 21 · Filler 9 · Peplum repubblicano

**Ambientazione:** sword-and-sandal Republic, Carthage and Numidia, war elephants, desert.
**Dalla bibbia:** recluta Sofonisba ♀ · boss Duro di Gergovia, campione gallico ♂
**Tappe della mappa:** Sole sull'arena e polvere dorata → L'etichetta smarrita di Gnocco → La scelta libera di Sofonisba → Le difese sull'altura del campo → Duro di Gergovia, il campione possessivo.

### Scenario
- [ ] **c21_bg** · sfondo di battaglia
  ```
  sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c21_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c21_mob0** · sprite di battaglia · **Elefante di Annibale**
  ```
  Carthaginian war elephant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert
  ```
- [ ] **c21_mob0_carta** · carta del Bestiario · Elefante di Annibale
  ```
  Carthaginian war elephant, fantasy creature card illustration, sword-and-sandal Republic, Carthage and Numidia, war elephants, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c21_mob1** · sprite di battaglia · **Cavaliere numida**
  ```
  Numidian horseman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert
  ```
- [ ] **c21_mob1_carta** · carta del Bestiario · Cavaliere numida
  ```
  Numidian horseman, fantasy creature card illustration, sword-and-sandal Republic, Carthage and Numidia, war elephants, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c21_mob2** · sprite di battaglia · **Gallo di Gergovia**
  ```
  Gallic champion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert
  ```
- [ ] **c21_mob2_carta** · carta del Bestiario · Gallo di Gergovia
  ```
  Gallic champion, fantasy creature card illustration, sword-and-sandal Republic, Carthage and Numidia, war elephants, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c21_mob3** · sprite di battaglia · **Mercenario balearico**
  ```
  Balearic slinger, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert
  ```
- [ ] **c21_mob3_carta** · carta del Bestiario · Mercenario balearico
  ```
  Balearic slinger, fantasy creature card illustration, sword-and-sandal Republic, Carthage and Numidia, war elephants, desert in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Duro di Gergovia
- [ ] **c21_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Duro di Gergovia, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c21_boss_sprite** · sprite di battaglia
  ```
  Duro di Gergovia, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Sofonisba (Ladro giallo, Argento, abilità «Coppa di Cirta»)
- [ ] **c21_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Sofonisba, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c21_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Sofonisba, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c21_recluta_suprema** · Mossa Suprema: «Coppa di Cirta»
  ```
  Sofonisba, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c21_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Sofonisba, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c21_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Sofonisba, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c21_set_guerriero** · Set di Cartagine · Guerriero rosso · Raro · arma: Falcata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, no text
  ```
- [ ] **c21_set_mago** · Set della Regina di Numidia · Mago blu · Epico · arma: Sfera numidica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, no text
  ```
- [ ] **c21_set_arciere** · Set del Cavaliere numida · Arciere verde · Leggendario · arma: Giavellotti numidi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, no text
  ```
- [ ] **c21_set_ladro** · Set del Veleno di Cirta · Ladro giallo · Comune · arma: Stiletto di Cirta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: sword-and-sandal Republic, Carthage and Numidia, war elephants, desert, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-22"></a>
## Cap. 22 · Epoca 10 · Dinastia Qin

**Ambientazione:** Qin dynasty China, terracotta army, Great Wall, alchemists.
**Note dalla bibbia:** L'imperatore che voleva l'immortalità
**Tappe della mappa:** Mura e cantieri della Dinastia Qin → La cautela della Vedova Qing → L'oracolo ironico di Splendore → Gnocco e lo sguardo sull'imperatore → Il corridoio verso l'elisir → L'ultima guardia della sala imperiale → Qin Shi Huang, l'imperatore ossessionato dall'immortalità.

### Scenario
- [ ] **c22_bg** · sfondo di battaglia
  ```
  Qin dynasty China, terracotta army, Great Wall, alchemists, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c22_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Qin dynasty China, terracotta army, Great Wall, alchemists, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c22_mob0** · sprite di battaglia · **Guerriero di terracotta**
  ```
  terracotta warrior come alive, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Qin dynasty China, terracotta army, Great Wall, alchemists
  ```
- [ ] **c22_mob0_carta** · carta del Bestiario · Guerriero di terracotta
  ```
  terracotta warrior come alive, fantasy creature card illustration, Qin dynasty China, terracotta army, Great Wall, alchemists in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c22_mob1** · sprite di battaglia · **Balestriere Qin**
  ```
  Qin crossbowman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Qin dynasty China, terracotta army, Great Wall, alchemists
  ```
- [ ] **c22_mob1_carta** · carta del Bestiario · Balestriere Qin
  ```
  Qin crossbowman, fantasy creature card illustration, Qin dynasty China, terracotta army, Great Wall, alchemists in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c22_mob2** · sprite di battaglia · **Alchimista di cinabro**
  ```
  cinnabar alchemist, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Qin dynasty China, terracotta army, Great Wall, alchemists
  ```
- [ ] **c22_mob2_carta** · carta del Bestiario · Alchimista di cinabro
  ```
  cinnabar alchemist, fantasy creature card illustration, Qin dynasty China, terracotta army, Great Wall, alchemists in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c22_mob3** · sprite di battaglia · **Cavallo di terracotta**
  ```
  terracotta horse, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Qin dynasty China, terracotta army, Great Wall, alchemists
  ```
- [ ] **c22_mob3_carta** · carta del Bestiario · Cavallo di terracotta
  ```
  terracotta horse, fantasy creature card illustration, Qin dynasty China, terracotta army, Great Wall, alchemists in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Qin Shi Huang
- [ ] **c22_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Qin Shi Huang, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c22_boss_sprite** · sprite di battaglia
  ```
  Qin Shi Huang, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Vedova Qing (Ladro giallo, Argento, abilità «Vele di cinabro»)
- [ ] **c22_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Vedova Qing, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c22_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Vedova Qing, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c22_recluta_suprema** · Mossa Suprema: «Vele di cinabro»
  ```
  Vedova Qing, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c22_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Vedova Qing, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c22_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Vedova Qing, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Qin dynasty China, terracotta army, Great Wall, alchemists, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c22_set_guerriero** · Set dell'Esercito di terracotta · Guerriero rosso · Epico · arma: Spada di bronzo Qin
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Qin dynasty China, terracotta army, Great Wall, alchemists, no text
  ```
- [ ] **c22_set_mago** · Set dell'Alchimista dell'immortalità · Mago blu · Leggendario · arma: Elisir di cinabro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Qin dynasty China, terracotta army, Great Wall, alchemists, no text
  ```
- [ ] **c22_set_arciere** · Set della Balestra imperiale · Arciere verde · Comune · arma: Balestra a grilletto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Qin dynasty China, terracotta army, Great Wall, alchemists, no text
  ```
- [ ] **c22_set_ladro** · Set della Vedova del cinabro · Ladro giallo · Raro · arma: Lame di cinabro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Qin dynasty China, terracotta army, Great Wall, alchemists, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-23"></a>
## Cap. 23 · Filler 10 · Xianxia imperiale

**Ambientazione:** imperial xianxia, jade mountains, flying swords, lotus lakes.
**Dalla bibbia:** recluta Fiocco di Giada, assassina poetessa ♀ · boss Spada del Vento, spadaccino errante ♂
**Tappe della mappa:** Cascate di giada e nebbie d'altura → I versi silenziosi di Fiocco di Giada → Il legame trattenuto dal dovere → Il vento tra le gole → Spada del Vento, dominato dal possesso trattenuto.

### Scenario
- [ ] **c23_bg** · sfondo di battaglia
  ```
  imperial xianxia, jade mountains, flying swords, lotus lakes, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c23_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, imperial xianxia, jade mountains, flying swords, lotus lakes, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c23_mob0** · sprite di battaglia · **Spadaccino volante**
  ```
  flying sword cultivator, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: imperial xianxia, jade mountains, flying swords, lotus lakes
  ```
- [ ] **c23_mob0_carta** · carta del Bestiario · Spadaccino volante
  ```
  flying sword cultivator, fantasy creature card illustration, imperial xianxia, jade mountains, flying swords, lotus lakes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c23_mob1** · sprite di battaglia · **Drago di giada**
  ```
  small jade dragon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: imperial xianxia, jade mountains, flying swords, lotus lakes
  ```
- [ ] **c23_mob1_carta** · carta del Bestiario · Drago di giada
  ```
  small jade dragon, fantasy creature card illustration, imperial xianxia, jade mountains, flying swords, lotus lakes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c23_mob2** · sprite di battaglia · **Spettro del loto**
  ```
  lotus ghost, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: imperial xianxia, jade mountains, flying swords, lotus lakes
  ```
- [ ] **c23_mob2_carta** · carta del Bestiario · Spettro del loto
  ```
  lotus ghost, fantasy creature card illustration, imperial xianxia, jade mountains, flying swords, lotus lakes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c23_mob3** · sprite di battaglia · **Gru immortale**
  ```
  immortal crane spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: imperial xianxia, jade mountains, flying swords, lotus lakes
  ```
- [ ] **c23_mob3_carta** · carta del Bestiario · Gru immortale
  ```
  immortal crane spirit, fantasy creature card illustration, imperial xianxia, jade mountains, flying swords, lotus lakes in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Spada del Vento
- [ ] **c23_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Spada del Vento, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c23_boss_sprite** · sprite di battaglia
  ```
  Spada del Vento, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Fiocco di Giada (Arciere verde, Argento, abilità «Tempesta di neve»)
- [ ] **c23_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Fiocco di Giada, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c23_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Fiocco di Giada, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c23_recluta_suprema** · Mossa Suprema: «Tempesta di neve»
  ```
  Fiocco di Giada, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c23_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Fiocco di Giada, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c23_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Fiocco di Giada, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: imperial xianxia, jade mountains, flying swords, lotus lakes, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c23_set_guerriero** · Set del Drago di giada · Guerriero rosso · Leggendario · arma: Guandao di giada
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: imperial xianxia, jade mountains, flying swords, lotus lakes, no text
  ```
- [ ] **c23_set_mago** · Set del Coltivatore celeste · Mago blu · Comune · arma: Bastone delle nuvole
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: imperial xianxia, jade mountains, flying swords, lotus lakes, no text
  ```
- [ ] **c23_set_arciere** · Set della Fenice · Arciere verde · Raro · arma: Arco di fiamma
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: imperial xianxia, jade mountains, flying swords, lotus lakes, no text
  ```
- [ ] **c23_set_ladro** · Set del Loto nero · Ladro giallo · Epico · arma: Aghi di loto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: imperial xianxia, jade mountains, flying swords, lotus lakes, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-24"></a>
## Cap. 24 · Epoca 11 · Pax Romana

**Ambientazione:** Pax Romana, imperial Rome, Praetorians, marble palaces.
**Tappe della mappa:** Strade dritte e pietre miliari → Il passo misurato di Ottaviano Augusto → L'eco di una promessa taciuta → Giardini chiusi e sguardi attenti → Il messaggio nella nebbia del portico → L'ultima soglia verso l'atrio → Livia Drusilla, la custode dell'ordine immobile.

### Scenario
- [ ] **c24_bg** · sfondo di battaglia
  ```
  Pax Romana, imperial Rome, Praetorians, marble palaces, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c24_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Pax Romana, imperial Rome, Praetorians, marble palaces, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c24_mob0** · sprite di battaglia · **Pretoriano**
  ```
  Praetorian guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Pax Romana, imperial Rome, Praetorians, marble palaces
  ```
- [ ] **c24_mob0_carta** · carta del Bestiario · Pretoriano
  ```
  Praetorian guard, fantasy creature card illustration, Pax Romana, imperial Rome, Praetorians, marble palaces in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c24_mob1** · sprite di battaglia · **Gladiatore ribelle**
  ```
  rebel gladiator, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Pax Romana, imperial Rome, Praetorians, marble palaces
  ```
- [ ] **c24_mob1_carta** · carta del Bestiario · Gladiatore ribelle
  ```
  rebel gladiator, fantasy creature card illustration, Pax Romana, imperial Rome, Praetorians, marble palaces in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c24_mob2** · sprite di battaglia · **Statua animata**
  ```
  animated marble statue, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Pax Romana, imperial Rome, Praetorians, marble palaces
  ```
- [ ] **c24_mob2_carta** · carta del Bestiario · Statua animata
  ```
  animated marble statue, fantasy creature card illustration, Pax Romana, imperial Rome, Praetorians, marble palaces in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c24_mob3** · sprite di battaglia · **Spia di Livia**
  ```
  palace spy with poison, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Pax Romana, imperial Rome, Praetorians, marble palaces
  ```
- [ ] **c24_mob3_carta** · carta del Bestiario · Spia di Livia
  ```
  palace spy with poison, fantasy creature card illustration, Pax Romana, imperial Rome, Praetorians, marble palaces in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Livia Drusilla
- [ ] **c24_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Livia Drusilla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c24_boss_sprite** · sprite di battaglia
  ```
  Livia Drusilla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ottaviano Augusto (Guerriero rosso, Argento, abilità «Colpo dell'Imperatore»)
- [ ] **c24_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ottaviano Augusto, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c24_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ottaviano Augusto, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c24_recluta_suprema** · Mossa Suprema: «Colpo dell'Imperatore»
  ```
  Ottaviano Augusto, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c24_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ottaviano Augusto, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c24_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ottaviano Augusto, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Pax Romana, imperial Rome, Praetorians, marble palaces, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c24_set_guerriero** · Set del Pretoriano · Guerriero rosso · Comune · arma: Spatha
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Pax Romana, imperial Rome, Praetorians, marble palaces, no text
  ```
- [ ] **c24_set_mago** · Set del Pontefice massimo · Mago blu · Raro · arma: Scettro d'avorio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Pax Romana, imperial Rome, Praetorians, marble palaces, no text
  ```
- [ ] **c24_set_arciere** · Set della Coorte ausiliaria · Arciere verde · Epico · arma: Arco ausiliario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Pax Romana, imperial Rome, Praetorians, marble palaces, no text
  ```
- [ ] **c24_set_ladro** · Set dei Vicoli della Suburra · Ladro giallo · Leggendario · arma: Coltello della Suburra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Pax Romana, imperial Rome, Praetorians, marble palaces, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-25"></a>
## Cap. 25 · Filler 11 · Arena gladiatoria

**Ambientazione:** Roman gladiatorial arena, Colosseum, beasts.
**Dalla bibbia:** recluta Tito Callido, generale caduto e gladiatore ♂ · boss Lucilla ♀ (figura storica)
**Tappe della mappa:** Corridoi di sabbia e ruggiti lontani → Il passo stanco di Tito Callido → Combattere per non perdere → Le sbarre verso il centro della sabbia → Lucilla, dominata dal controllo possessivo.

### Scenario
- [ ] **c25_bg** · sfondo di battaglia
  ```
  Roman gladiatorial arena, Colosseum, beasts, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c25_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Roman gladiatorial arena, Colosseum, beasts, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c25_mob0** · sprite di battaglia · **Reziario**
  ```
  retiarius with net and trident, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman gladiatorial arena, Colosseum, beasts
  ```
- [ ] **c25_mob0_carta** · carta del Bestiario · Reziario
  ```
  retiarius with net and trident, fantasy creature card illustration, Roman gladiatorial arena, Colosseum, beasts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c25_mob1** · sprite di battaglia · **Leone dell'arena**
  ```
  arena lion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman gladiatorial arena, Colosseum, beasts
  ```
- [ ] **c25_mob1_carta** · carta del Bestiario · Leone dell'arena
  ```
  arena lion, fantasy creature card illustration, Roman gladiatorial arena, Colosseum, beasts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c25_mob2** · sprite di battaglia · **Mirmillone**
  ```
  murmillo gladiator, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman gladiatorial arena, Colosseum, beasts
  ```
- [ ] **c25_mob2_carta** · carta del Bestiario · Mirmillone
  ```
  murmillo gladiator, fantasy creature card illustration, Roman gladiatorial arena, Colosseum, beasts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c25_mob3** · sprite di battaglia · **Orso dell'arena**
  ```
  arena bear, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Roman gladiatorial arena, Colosseum, beasts
  ```
- [ ] **c25_mob3_carta** · carta del Bestiario · Orso dell'arena
  ```
  arena bear, fantasy creature card illustration, Roman gladiatorial arena, Colosseum, beasts in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Lucilla
- [ ] **c25_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Lucilla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Roman gladiatorial arena, Colosseum, beasts, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c25_boss_sprite** · sprite di battaglia
  ```
  Lucilla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Roman gladiatorial arena, Colosseum, beasts, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Tito Callido (Guerriero rosso, Argento, abilità «Furia dell'arena»)
- [ ] **c25_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Tito Callido, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman gladiatorial arena, Colosseum, beasts, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c25_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Tito Callido, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman gladiatorial arena, Colosseum, beasts, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c25_recluta_suprema** · Mossa Suprema: «Furia dell'arena»
  ```
  Tito Callido, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman gladiatorial arena, Colosseum, beasts, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c25_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Tito Callido, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman gladiatorial arena, Colosseum, beasts, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c25_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Tito Callido, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Roman gladiatorial arena, Colosseum, beasts, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c25_set_guerriero** · Set del Mirmillone · Guerriero rosso · Raro · arma: Gladio d'arena
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Roman gladiatorial arena, Colosseum, beasts, no text
  ```
- [ ] **c25_set_mago** · Set della Sacerdotessa di Nemesi · Mago blu · Epico · arma: Sfera di Nemesi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Roman gladiatorial arena, Colosseum, beasts, no text
  ```
- [ ] **c25_set_arciere** · Set del Sagittario d'arena · Arciere verde · Leggendario · arma: Arco d'arena
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Roman gladiatorial arena, Colosseum, beasts, no text
  ```
- [ ] **c25_set_ladro** · Set del Reziario · Ladro giallo · Comune · arma: Tridente corto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Roman gladiatorial arena, Colosseum, beasts, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-26"></a>
## Cap. 26 · Filler 12 · Tre Regni e Via della Seta

**Ambientazione:** Three Kingdoms China and Silk Road, river battles, caravans.
**Dalla bibbia:** recluta Guan Yu ♂ (con rispetto: è venerato) · boss Diaochan ♀
**Tappe della mappa:** Carovane tra seta e polvere → Il giuramento incrollabile di Guan Yu → Il peso di un debito non detto → Le difese sul passo dei Tre Regni → Diaochan, dominata dal legame possessivo.

### Scenario
- [ ] **c26_bg** · sfondo di battaglia
  ```
  Three Kingdoms China and Silk Road, river battles, caravans, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c26_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Three Kingdoms China and Silk Road, river battles, caravans, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c26_mob0** · sprite di battaglia · **Soldato dei Turbanti Gialli**
  ```
  Yellow Turban rebel, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Three Kingdoms China and Silk Road, river battles, caravans
  ```
- [ ] **c26_mob0_carta** · carta del Bestiario · Soldato dei Turbanti Gialli
  ```
  Yellow Turban rebel, fantasy creature card illustration, Three Kingdoms China and Silk Road, river battles, caravans in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c26_mob1** · sprite di battaglia · **Cavaliere della steppa**
  ```
  steppe horse archer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Three Kingdoms China and Silk Road, river battles, caravans
  ```
- [ ] **c26_mob1_carta** · carta del Bestiario · Cavaliere della steppa
  ```
  steppe horse archer, fantasy creature card illustration, Three Kingdoms China and Silk Road, river battles, caravans in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c26_mob2** · sprite di battaglia · **Predone del deserto**
  ```
  desert caravan raider, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Three Kingdoms China and Silk Road, river battles, caravans
  ```
- [ ] **c26_mob2_carta** · carta del Bestiario · Predone del deserto
  ```
  desert caravan raider, fantasy creature card illustration, Three Kingdoms China and Silk Road, river battles, caravans in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c26_mob3** · sprite di battaglia · **Stratega di carta**
  ```
  paper talisman strategist, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Three Kingdoms China and Silk Road, river battles, caravans
  ```
- [ ] **c26_mob3_carta** · carta del Bestiario · Stratega di carta
  ```
  paper talisman strategist, fantasy creature card illustration, Three Kingdoms China and Silk Road, river battles, caravans in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Diaochan
- [ ] **c26_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Diaochan, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Three Kingdoms China and Silk Road, river battles, caravans, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c26_boss_sprite** · sprite di battaglia
  ```
  Diaochan, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Three Kingdoms China and Silk Road, river battles, caravans, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Guan Yu (Guerriero rosso, Argento, abilità «Lama della luna verde»)
- [ ] **c26_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Guan Yu, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Three Kingdoms China and Silk Road, river battles, caravans, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c26_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Guan Yu, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Three Kingdoms China and Silk Road, river battles, caravans, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c26_recluta_suprema** · Mossa Suprema: «Lama della luna verde»
  ```
  Guan Yu, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Three Kingdoms China and Silk Road, river battles, caravans, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c26_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Guan Yu, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Three Kingdoms China and Silk Road, river battles, caravans, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c26_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Guan Yu, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Three Kingdoms China and Silk Road, river battles, caravans, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c26_set_guerriero** · Set del Generale dalla barba lunga · Guerriero rosso · Epico · arma: Falce della luna verde
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Three Kingdoms China and Silk Road, river battles, caravans, no text
  ```
- [ ] **c26_set_mago** · Set dello Stratega del ventaglio · Mago blu · Leggendario · arma: Ventaglio di piume di gru
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Three Kingdoms China and Silk Road, river battles, caravans, no text
  ```
- [ ] **c26_set_arciere** · Set della Carovana della seta · Arciere verde · Comune · arma: Arco della steppa
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Three Kingdoms China and Silk Road, river battles, caravans, no text
  ```
- [ ] **c26_set_ladro** · Set del Mercante di seta · Ladro giallo · Raro · arma: Lame di seta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Three Kingdoms China and Silk Road, river battles, caravans, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-27"></a>
## Cap. 27 · Epoca 12 · Dinastia Han

**Ambientazione:** Han dynasty China, Silk Road frontier, heavenly horses.
**Note dalla bibbia:** La storica che vuole «fissare» la storia per sempre
**Tappe della mappa:** Archivi di seta e vie della Dinastia Han → L'orizzonte di Zhang Qian → La ricevuta cade allo scoperto → La crepa dentro la squadra → L'ombra del Collezionista tra le pergamene → L'ultima soglia verso la sala della storica → Ban Zhao, la storica del testo immobile.

### Scenario
- [ ] **c27_bg** · sfondo di battaglia
  ```
  Han dynasty China, Silk Road frontier, heavenly horses, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c27_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Han dynasty China, Silk Road frontier, heavenly horses, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c27_mob0** · sprite di battaglia · **Cavallo celeste**
  ```
  heavenly horse of Ferghana, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Han dynasty China, Silk Road frontier, heavenly horses
  ```
- [ ] **c27_mob0_carta** · carta del Bestiario · Cavallo celeste
  ```
  heavenly horse of Ferghana, fantasy creature card illustration, Han dynasty China, Silk Road frontier, heavenly horses in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c27_mob1** · sprite di battaglia · **Xiongnu a cavallo**
  ```
  Xiongnu horse archer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Han dynasty China, Silk Road frontier, heavenly horses
  ```
- [ ] **c27_mob1_carta** · carta del Bestiario · Xiongnu a cavallo
  ```
  Xiongnu horse archer, fantasy creature card illustration, Han dynasty China, Silk Road frontier, heavenly horses in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c27_mob2** · sprite di battaglia · **Soldato Han**
  ```
  Han halberdier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Han dynasty China, Silk Road frontier, heavenly horses
  ```
- [ ] **c27_mob2_carta** · carta del Bestiario · Soldato Han
  ```
  Han halberdier, fantasy creature card illustration, Han dynasty China, Silk Road frontier, heavenly horses in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c27_mob3** · sprite di battaglia · **Bandito della Via della Seta**
  ```
  Silk Road bandit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Han dynasty China, Silk Road frontier, heavenly horses
  ```
- [ ] **c27_mob3_carta** · carta del Bestiario · Bandito della Via della Seta
  ```
  Silk Road bandit, fantasy creature card illustration, Han dynasty China, Silk Road frontier, heavenly horses in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ban Zhao
- [ ] **c27_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ban Zhao, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Han dynasty China, Silk Road frontier, heavenly horses, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c27_boss_sprite** · sprite di battaglia
  ```
  Ban Zhao, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Han dynasty China, Silk Road frontier, heavenly horses, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Zhang Qian (Arciere verde, Argento, abilità «Via della Seta»)
- [ ] **c27_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Zhang Qian, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Han dynasty China, Silk Road frontier, heavenly horses, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c27_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Zhang Qian, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Han dynasty China, Silk Road frontier, heavenly horses, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c27_recluta_suprema** · Mossa Suprema: «Via della Seta»
  ```
  Zhang Qian, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Han dynasty China, Silk Road frontier, heavenly horses, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c27_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Zhang Qian, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Han dynasty China, Silk Road frontier, heavenly horses, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c27_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Zhang Qian, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Han dynasty China, Silk Road frontier, heavenly horses, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c27_set_guerriero** · Set del Generale delle frontiere · Guerriero rosso · Leggendario · arma: Alabarda ji
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Han dynasty China, Silk Road frontier, heavenly horses, no text
  ```
- [ ] **c27_set_mago** · Set dell'Ambasciatore d'Occidente · Mago blu · Comune · arma: Bastone da ambasciatore
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Han dynasty China, Silk Road frontier, heavenly horses, no text
  ```
- [ ] **c27_set_arciere** · Set dei Cavalli celesti · Arciere verde · Raro · arma: Arco di Ferghana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Han dynasty China, Silk Road frontier, heavenly horses, no text
  ```
- [ ] **c27_set_ladro** · Set della Carta segreta · Ladro giallo · Epico · arma: Taglierino di bambù
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Han dynasty China, Silk Road frontier, heavenly horses, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-28"></a>
## Cap. 28 · Epoca 13 · Tarda Antichità

**Ambientazione:** Late Antiquity, Constantinople founding, Rhine frontier, early churches.
**Tappe della mappa:** Mura antiche e nuova soglia → Lo sguardo di Elena Flavia Giulia → L'unità che pesa → Le guardie del palazzo imperiale → L'eco di una voce lontana → L'ultima soglia verso il trono → Costantino I, l'imperatore dell'unità rigida.

### Scenario
- [ ] **c28_bg** · sfondo di battaglia
  ```
  Late Antiquity, Constantinople founding, Rhine frontier, early churches, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c28_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Late Antiquity, Constantinople founding, Rhine frontier, early churches, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c28_mob0** · sprite di battaglia · **Catafratto**
  ```
  armored cataphract, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches
  ```
- [ ] **c28_mob0_carta** · carta del Bestiario · Catafratto
  ```
  armored cataphract, fantasy creature card illustration, Late Antiquity, Constantinople founding, Rhine frontier, early churches in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c28_mob1** · sprite di battaglia · **Barbaro del Reno**
  ```
  Germanic warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches
  ```
- [ ] **c28_mob1_carta** · carta del Bestiario · Barbaro del Reno
  ```
  Germanic warrior, fantasy creature card illustration, Late Antiquity, Constantinople founding, Rhine frontier, early churches in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c28_mob2** · sprite di battaglia · **Pretoriano decaduto**
  ```
  fallen praetorian, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches
  ```
- [ ] **c28_mob2_carta** · carta del Bestiario · Pretoriano decaduto
  ```
  fallen praetorian, fantasy creature card illustration, Late Antiquity, Constantinople founding, Rhine frontier, early churches in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c28_mob3** · sprite di battaglia · **Pellegrino ossessionato**
  ```
  obsessed pilgrim with relic, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches
  ```
- [ ] **c28_mob3_carta** · carta del Bestiario · Pellegrino ossessionato
  ```
  obsessed pilgrim with relic, fantasy creature card illustration, Late Antiquity, Constantinople founding, Rhine frontier, early churches in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Costantino I
- [ ] **c28_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Costantino I, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c28_boss_sprite** · sprite di battaglia
  ```
  Costantino I, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Elena Flavia Giulia (Mago blu, Argento, abilità «Pellegrinaggio»)
- [ ] **c28_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Elena Flavia Giulia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c28_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Elena Flavia Giulia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c28_recluta_suprema** · Mossa Suprema: «Pellegrinaggio»
  ```
  Elena Flavia Giulia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c28_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Elena Flavia Giulia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c28_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Elena Flavia Giulia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Late Antiquity, Constantinople founding, Rhine frontier, early churches, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c28_set_guerriero** · Set del Catafratto · Guerriero rosso · Comune · arma: Kontos
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches, no text
  ```
- [ ] **c28_set_mago** · Set della Croce di Elena · Mago blu · Raro · arma: Reliquiario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches, no text
  ```
- [ ] **c28_set_arciere** · Set del Limes renano · Arciere verde · Epico · arma: Arco di frontiera
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches, no text
  ```
- [ ] **c28_set_ladro** · Set del Mercato di Nicomedia · Ladro giallo · Leggendario · arma: Pugnale di Nicomedia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Late Antiquity, Constantinople founding, Rhine frontier, early churches, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-29"></a>
## Cap. 29 · Filler 13 · Dark Antiquity

**Ambientazione:** dark antiquity Alexandria, burning library, Serapeum, lighthouse.
**Dalla bibbia:** recluta Ipazia ♀ (la filosofa storica) · boss Cassio Varo, ultimo comandante di Britannia ♂
**Tappe della mappa:** Nebbie sui confini di pietra → La luce di Ipazia tra i rotoli → Il peso della fiducia e del perdono → Le difese sull'ultimo vallo → Cassio Varo, l'ultimo comandante possessivo.

### Scenario
- [ ] **c29_bg** · sfondo di battaglia
  ```
  dark antiquity Alexandria, burning library, Serapeum, lighthouse, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c29_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, dark antiquity Alexandria, burning library, Serapeum, lighthouse, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c29_mob0** · sprite di battaglia · **Fanatico con la torcia**
  ```
  torch-bearing zealot, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse
  ```
- [ ] **c29_mob0_carta** · carta del Bestiario · Fanatico con la torcia
  ```
  torch-bearing zealot, fantasy creature card illustration, dark antiquity Alexandria, burning library, Serapeum, lighthouse in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c29_mob1** · sprite di battaglia · **Guardia del Serapeo**
  ```
  Serapeum guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse
  ```
- [ ] **c29_mob1_carta** · carta del Bestiario · Guardia del Serapeo
  ```
  Serapeum guard, fantasy creature card illustration, dark antiquity Alexandria, burning library, Serapeum, lighthouse in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c29_mob2** · sprite di battaglia · **Spettro della biblioteca**
  ```
  burning library ghost, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse
  ```
- [ ] **c29_mob2_carta** · carta del Bestiario · Spettro della biblioteca
  ```
  burning library ghost, fantasy creature card illustration, dark antiquity Alexandria, burning library, Serapeum, lighthouse in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c29_mob3** · sprite di battaglia · **Legionario di Britannia**
  ```
  last legionary of Britannia, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse
  ```
- [ ] **c29_mob3_carta** · carta del Bestiario · Legionario di Britannia
  ```
  last legionary of Britannia, fantasy creature card illustration, dark antiquity Alexandria, burning library, Serapeum, lighthouse in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Cassio Varo
- [ ] **c29_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Cassio Varo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c29_boss_sprite** · sprite di battaglia
  ```
  Cassio Varo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ipazia (Mago blu, Argento, abilità «Teorema di Alessandria»)
- [ ] **c29_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ipazia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c29_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ipazia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c29_recluta_suprema** · Mossa Suprema: «Teorema di Alessandria»
  ```
  Ipazia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c29_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ipazia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c29_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ipazia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dark antiquity Alexandria, burning library, Serapeum, lighthouse, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c29_set_guerriero** · Set del Serapeo · Guerriero rosso · Raro · arma: Mazza del Serapeo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse, no text
  ```
- [ ] **c29_set_mago** · Set dell'Astrolabio d'Alessandria · Mago blu · Epico · arma: Astrolabio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse, no text
  ```
- [ ] **c29_set_arciere** · Set del Faro di Alessandria · Arciere verde · Leggendario · arma: Arco del faro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse, no text
  ```
- [ ] **c29_set_ladro** · Set della Biblioteca in fiamme · Ladro giallo · Comune · arma: Lama di brace
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: dark antiquity Alexandria, burning library, Serapeum, lighthouse, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-30"></a>
## Cap. 30 · Epoca 14 · Caduta dell'Occidente

**Ambientazione:** fall of the Western Roman Empire, Ravenna, barbarian kingdoms.
**Tappe della mappa:** Mura stanche e cielo d'occidente → Il passo pragmatico di Odoacre → Il peso di fare da madre → Le guardie della corte di Ravenna → L'eco di una voce lontana → L'ultima soglia verso la sala → Galla Placidia, la custode dell'eredità immobile.

### Scenario
- [ ] **c30_bg** · sfondo di battaglia
  ```
  fall of the Western Roman Empire, Ravenna, barbarian kingdoms, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c30_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, fall of the Western Roman Empire, Ravenna, barbarian kingdoms, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c30_mob0** · sprite di battaglia · **Guerriero goto**
  ```
  Gothic warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms
  ```
- [ ] **c30_mob0_carta** · carta del Bestiario · Guerriero goto
  ```
  Gothic warrior, fantasy creature card illustration, fall of the Western Roman Empire, Ravenna, barbarian kingdoms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c30_mob1** · sprite di battaglia · **Arciere unno**
  ```
  Hunnic horse archer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms
  ```
- [ ] **c30_mob1_carta** · carta del Bestiario · Arciere unno
  ```
  Hunnic horse archer, fantasy creature card illustration, fall of the Western Roman Empire, Ravenna, barbarian kingdoms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c30_mob2** · sprite di battaglia · **Mercenario eruli**
  ```
  Herul mercenary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms
  ```
- [ ] **c30_mob2_carta** · carta del Bestiario · Mercenario eruli
  ```
  Herul mercenary, fantasy creature card illustration, fall of the Western Roman Empire, Ravenna, barbarian kingdoms in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c30_mob3** · sprite di battaglia · **Senatore in fuga**
  ```
  fleeing senator with gold, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms
  ```
- [ ] **c30_mob3_carta** · carta del Bestiario · Senatore in fuga
  ```
  fleeing senator with gold, fantasy creature card illustration, fall of the Western Roman Empire, Ravenna, barbarian kingdoms in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Galla Placidia
- [ ] **c30_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Galla Placidia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c30_boss_sprite** · sprite di battaglia
  ```
  Galla Placidia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Odoacre (Guerriero rosso, Argento, abilità «Fine dell'Impero»)
- [ ] **c30_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Odoacre, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c30_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Odoacre, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c30_recluta_suprema** · Mossa Suprema: «Fine dell'Impero»
  ```
  Odoacre, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c30_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Odoacre, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c30_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Odoacre, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c30_set_guerriero** · Set del Federato · Guerriero rosso · Epico · arma: Spatha germanica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, no text
  ```
- [ ] **c30_set_mago** · Set dell'Ultimo Augure · Mago blu · Leggendario · arma: Libro sibillino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, no text
  ```
- [ ] **c30_set_arciere** · Set dell'Arciere unno · Arciere verde · Comune · arma: Arco unno
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, no text
  ```
- [ ] **c30_set_ladro** · Set del Saccheggio · Ladro giallo · Raro · arma: Asce da lancio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: fall of the Western Roman Empire, Ravenna, barbarian kingdoms, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-31"></a>
## Cap. 31 · Filler 14 · Ciclo arturiano

**Ambientazione:** Arthurian legend, Camelot, misty Avalon, enchanted forests.
**Dalla bibbia:** recluta Re Artù ♂ · boss Morgana ♀
**Tappe della mappa:** Boschi antichi e brume di cavalleria → Il senso della tavola comune → L'ombra della madre tra i ricordi → Le difese verso la torre → Morgana, dominata dal controllo possessivo.

### Scenario
- [ ] **c31_bg** · sfondo di battaglia
  ```
  Arthurian legend, Camelot, misty Avalon, enchanted forests, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c31_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Arthurian legend, Camelot, misty Avalon, enchanted forests, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c31_mob0** · sprite di battaglia · **Cavaliere nero**
  ```
  black knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests
  ```
- [ ] **c31_mob0_carta** · carta del Bestiario · Cavaliere nero
  ```
  black knight, fantasy creature card illustration, Arthurian legend, Camelot, misty Avalon, enchanted forests in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c31_mob1** · sprite di battaglia · **Spettro di Avalon**
  ```
  Avalon mist wraith, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests
  ```
- [ ] **c31_mob1_carta** · carta del Bestiario · Spettro di Avalon
  ```
  Avalon mist wraith, fantasy creature card illustration, Arthurian legend, Camelot, misty Avalon, enchanted forests in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c31_mob2** · sprite di battaglia · **Drago bianco**
  ```
  small white dragon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests
  ```
- [ ] **c31_mob2_carta** · carta del Bestiario · Drago bianco
  ```
  small white dragon, fantasy creature card illustration, Arthurian legend, Camelot, misty Avalon, enchanted forests in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c31_mob3** · sprite di battaglia · **Guerriero sassone**
  ```
  Saxon warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests
  ```
- [ ] **c31_mob3_carta** · carta del Bestiario · Guerriero sassone
  ```
  Saxon warrior, fantasy creature card illustration, Arthurian legend, Camelot, misty Avalon, enchanted forests in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Morgana
- [ ] **c31_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Morgana, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c31_boss_sprite** · sprite di battaglia
  ```
  Morgana, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Re Artù (Guerriero rosso, Argento, abilità «Spada della roccia»)
- [ ] **c31_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Re Artù, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c31_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Re Artù, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c31_recluta_suprema** · Mossa Suprema: «Spada della roccia»
  ```
  Re Artù, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c31_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Re Artù, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c31_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Re Artù, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Arthurian legend, Camelot, misty Avalon, enchanted forests, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c31_set_guerriero** · Set della Tavola Rotonda · Guerriero rosso · Leggendario · arma: Spada della roccia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests, no text
  ```
- [ ] **c31_set_mago** · Set del Mago di Avalon · Mago blu · Comune · arma: Bastone di quercia sacra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests, no text
  ```
- [ ] **c31_set_arciere** · Set della Foresta di Broceliande · Arciere verde · Raro · arma: Arco di tasso
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests, no text
  ```
- [ ] **c31_set_ladro** · Set della Dama del Lago · Ladro giallo · Epico · arma: Pugnale d'acqua
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Arthurian legend, Camelot, misty Avalon, enchanted forests, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-32"></a>
## Cap. 32 · Epoca 15 · Bisanzio di Giustiniano

**Ambientazione:** Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races.
**Tappe della mappa:** Cupole dorate e vie di Costantinopoli → La voce di Teodora per chi è ai margini → La malinconia del Collezionista → Le guardie del palazzo imperiale → L'eco di una voce lontana → L'ultima soglia verso la sala → Giustiniano I, l'imperatore del codice immobile.

### Scenario
- [ ] **c32_bg** · sfondo di battaglia
  ```
  Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c32_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c32_mob0** · sprite di battaglia · **Auriga dei Verdi**
  ```
  Green faction charioteer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races
  ```
- [ ] **c32_mob0_carta** · carta del Bestiario · Auriga dei Verdi
  ```
  Green faction charioteer, fantasy creature card illustration, Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c32_mob1** · sprite di battaglia · **Rivoltoso di Nika**
  ```
  Nika riot rebel, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races
  ```
- [ ] **c32_mob1_carta** · carta del Bestiario · Rivoltoso di Nika
  ```
  Nika riot rebel, fantasy creature card illustration, Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c32_mob2** · sprite di battaglia · **Guardia scolaria**
  ```
  Byzantine scholae guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races
  ```
- [ ] **c32_mob2_carta** · carta del Bestiario · Guardia scolaria
  ```
  Byzantine scholae guard, fantasy creature card illustration, Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c32_mob3** · sprite di battaglia · **Leone d'oro meccanico**
  ```
  golden mechanical lion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races
  ```
- [ ] **c32_mob3_carta** · carta del Bestiario · Leone d'oro meccanico
  ```
  golden mechanical lion, fantasy creature card illustration, Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Giustiniano I
- [ ] **c32_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Giustiniano I, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c32_boss_sprite** · sprite di battaglia
  ```
  Giustiniano I, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Teodora (Ladro giallo, Argento, abilità «Porpora imperiale»)
- [ ] **c32_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Teodora, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c32_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Teodora, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c32_recluta_suprema** · Mossa Suprema: «Porpora imperiale»
  ```
  Teodora, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c32_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Teodora, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c32_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Teodora, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c32_set_guerriero** · Set della Guardia scolaria · Guerriero rosso · Comune · arma: Spada bizantina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, no text
  ```
- [ ] **c32_set_mago** · Set dell'Imperatrice del Codice · Mago blu · Raro · arma: Codice di Giustiniano
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, no text
  ```
- [ ] **c32_set_arciere** · Set del Catafratto arciere · Arciere verde · Epico · arma: Arco bizantino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, no text
  ```
- [ ] **c32_set_ladro** · Set dell'Ippodromo · Ladro giallo · Leggendario · arma: Lame dei Verdi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Byzantium of Justinian, Hagia Sophia, Hippodrome chariot races, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-33"></a>
## Cap. 33 · Filler 15 · Bisanzio fantastica

**Ambientazione:** fantastic Byzantium, living mosaics, Greek fire, golden automata.
**Dalla bibbia:** recluta Crisanto, maestro dei mosaici viventi ♂ · boss Teodata, imperatrice-attrice dell'Ippodromo ♀
**Tappe della mappa:** Tessere d'oro e figure in movimento → L'arte viva di Crisanto → Il respiro tra le tessere → Le difese verso l'Ippodromo → Teodata, dominata dal controllo possessivo.

### Scenario
- [ ] **c33_bg** · sfondo di battaglia
  ```
  fantastic Byzantium, living mosaics, Greek fire, golden automata, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c33_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, fantastic Byzantium, living mosaics, Greek fire, golden automata, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c33_mob0** · sprite di battaglia · **Mosaico vivente**
  ```
  living mosaic warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata
  ```
- [ ] **c33_mob0_carta** · carta del Bestiario · Mosaico vivente
  ```
  living mosaic warrior, fantasy creature card illustration, fantastic Byzantium, living mosaics, Greek fire, golden automata in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c33_mob1** · sprite di battaglia · **Uccello d'oro**
  ```
  golden automaton bird, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata
  ```
- [ ] **c33_mob1_carta** · carta del Bestiario · Uccello d'oro
  ```
  golden automaton bird, fantasy creature card illustration, fantastic Byzantium, living mosaics, Greek fire, golden automata in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c33_mob2** · sprite di battaglia · **Lanciafiamme**
  ```
  Greek fire siphon soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata
  ```
- [ ] **c33_mob2_carta** · carta del Bestiario · Lanciafiamme
  ```
  Greek fire siphon soldier, fantasy creature card illustration, fantastic Byzantium, living mosaics, Greek fire, golden automata in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c33_mob3** · sprite di battaglia · **Attrice dell'Ippodromo**
  ```
  Hippodrome actress-guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata
  ```
- [ ] **c33_mob3_carta** · carta del Bestiario · Attrice dell'Ippodromo
  ```
  Hippodrome actress-guard, fantasy creature card illustration, fantastic Byzantium, living mosaics, Greek fire, golden automata in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Teodata
- [ ] **c33_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Teodata, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c33_boss_sprite** · sprite di battaglia
  ```
  Teodata, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Crisanto (Mago blu, Argento, abilità «Mosaico d'acqua»)
- [ ] **c33_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Crisanto, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c33_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Crisanto, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c33_recluta_suprema** · Mossa Suprema: «Mosaico d'acqua»
  ```
  Crisanto, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c33_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Crisanto, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c33_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Crisanto, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: fantastic Byzantium, living mosaics, Greek fire, golden automata, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c33_set_guerriero** · Set del Fuoco greco · Guerriero rosso · Raro · arma: Sifone di fuoco greco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata, no text
  ```
- [ ] **c33_set_mago** · Set del Mosaico vivente · Mago blu · Epico · arma: Sfera d'oro bizantina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata, no text
  ```
- [ ] **c33_set_arciere** · Set del Leone meccanico · Arciere verde · Leggendario · arma: Balestra automatica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata, no text
  ```
- [ ] **c33_set_ladro** · Set dell'Eunuco di palazzo · Ladro giallo · Comune · arma: Stiletto d'avorio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: fantastic Byzantium, living mosaics, Greek fire, golden automata, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-34"></a>
## Cap. 34 · Epoca 16 · Espansione islamica

**Ambientazione:** 7th century North Africa, Aurès mountains, Berber tribes, desert.
**Note dalla bibbia:** Sostituisce Maometto e Khadija: vedi sotto
**Tappe della mappa:** Creste rosse e vento d'Africa → La voce di Dihya tra le dune → Il peso della conquista personale → Le pietre incise della gola → L'eco nella valle del vento → L'accampamento sulle alture → Hassan ibn al-Nu'man, il conquistatore bramoso.

### Scenario
- [ ] **c34_bg** · sfondo di battaglia
  ```
  7th century North Africa, Aurès mountains, Berber tribes, desert, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c34_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, 7th century North Africa, Aurès mountains, Berber tribes, desert, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c34_mob0** · sprite di battaglia · **Cavaliere berbero**
  ```
  Berber cavalryman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert
  ```
- [ ] **c34_mob0_carta** · carta del Bestiario · Cavaliere berbero
  ```
  Berber cavalryman, fantasy creature card illustration, 7th century North Africa, Aurès mountains, Berber tribes, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c34_mob1** · sprite di battaglia · **Guerriero dell'Aurès**
  ```
  Aurès mountain warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert
  ```
- [ ] **c34_mob1_carta** · carta del Bestiario · Guerriero dell'Aurès
  ```
  Aurès mountain warrior, fantasy creature card illustration, 7th century North Africa, Aurès mountains, Berber tribes, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c34_mob2** · sprite di battaglia · **Scorpione del deserto**
  ```
  desert scorpion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert
  ```
- [ ] **c34_mob2_carta** · carta del Bestiario · Scorpione del deserto
  ```
  desert scorpion, fantasy creature card illustration, 7th century North Africa, Aurès mountains, Berber tribes, desert in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c34_mob3** · sprite di battaglia · **Arciere a cammello**
  ```
  camel archer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert
  ```
- [ ] **c34_mob3_carta** · carta del Bestiario · Arciere a cammello
  ```
  camel archer, fantasy creature card illustration, 7th century North Africa, Aurès mountains, Berber tribes, desert in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hassan ibn al-Nu'man
- [ ] **c34_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hassan ibn al-Nu'man, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c34_boss_sprite** · sprite di battaglia
  ```
  Hassan ibn al-Nu'man, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Dihya «la Kahina» (Guerriero rosso, Oro, abilità «Ultima resistenza»)
- [ ] **c34_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Dihya «la Kahina», warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c34_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Dihya «la Kahina», warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c34_recluta_suprema** · Mossa Suprema: «Ultima resistenza»
  ```
  Dihya «la Kahina», warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, unleashing a spectacular special attack, an explosive aura punch, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c34_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Dihya «la Kahina», warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c34_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Dihya «la Kahina», warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: 7th century North Africa, Aurès mountains, Berber tribes, desert, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c34_set_guerriero** · Set della Kahina · Guerriero rosso · Epico · arma: Scimitarra berbera
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert, no text
  ```
- [ ] **c34_set_mago** · Set del Calligrafo · Mago blu · Leggendario · arma: Codice miniato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert, no text
  ```
- [ ] **c34_set_arciere** · Set del Deserto · Arciere verde · Comune · arma: Arco dei beduini
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert, no text
  ```
- [ ] **c34_set_ladro** · Set del Carovaniere · Ladro giallo · Raro · arma: Jambiya
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: 7th century North Africa, Aurès mountains, Berber tribes, desert, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-35"></a>
## Cap. 35 · Filler 16 · Epica delle sabbie

**Ambientazione:** desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors.
**Dalla bibbia:** recluta Antarah ibn Shaddad ♂ · boss Layla ♀
**Tappe della mappa:** Dune calde e canti d'accampamento → La fierezza di Antarah ibn Shaddad → Il coraggio di esporsi → Le tende fortificate del passo → Layla, prigioniera della promessa immobile.

### Scenario
- [ ] **c35_bg** · sfondo di battaglia
  ```
  desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c35_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c35_mob0** · sprite di battaglia · **Predone delle dune**
  ```
  dune raider, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors
  ```
- [ ] **c35_mob0_carta** · carta del Bestiario · Predone delle dune
  ```
  dune raider, fantasy creature card illustration, desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c35_mob1** · sprite di battaglia · **Jinn di sabbia**
  ```
  sand jinn, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors
  ```
- [ ] **c35_mob1_carta** · carta del Bestiario · Jinn di sabbia
  ```
  sand jinn, fantasy creature card illustration, desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c35_mob2** · sprite di battaglia · **Falco da caccia**
  ```
  hunting falcon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors
  ```
- [ ] **c35_mob2_carta** · carta del Bestiario · Falco da caccia
  ```
  hunting falcon, fantasy creature card illustration, desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c35_mob3** · sprite di battaglia · **Leone del deserto**
  ```
  desert lion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors
  ```
- [ ] **c35_mob3_carta** · carta del Bestiario · Leone del deserto
  ```
  desert lion, fantasy creature card illustration, desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Layla
- [ ] **c35_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Layla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c35_boss_sprite** · sprite di battaglia
  ```
  Layla, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Antarah ibn Shaddad (Arciere verde, Oro, abilità «Versi e frecce»)
- [ ] **c35_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Antarah ibn Shaddad, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c35_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Antarah ibn Shaddad, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c35_recluta_suprema** · Mossa Suprema: «Versi e frecce»
  ```
  Antarah ibn Shaddad, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c35_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Antarah ibn Shaddad, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c35_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Antarah ibn Shaddad, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c35_set_guerriero** · Set del Poeta guerriero · Guerriero rosso · Leggendario · arma: Sciabola del poeta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, no text
  ```
- [ ] **c35_set_mago** · Set dello Jinn · Mago blu · Comune · arma: Lampada dello jinn
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, no text
  ```
- [ ] **c35_set_arciere** · Set del Falco del deserto · Arciere verde · Raro · arma: Arco del falco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, no text
  ```
- [ ] **c35_set_ladro** · Set della Duna che cammina · Ladro giallo · Epico · arma: Lame di sabbia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: desert epic of pre-Islamic Arabia, dunes, oases, poets and warriors, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-36"></a>
## Cap. 36 · Epoca 17 · Impero Carolingio

**Ambientazione:** Carolingian Empire, Aachen, monasteries, scriptoriums.
**Tappe della mappa:** Corti e pergamene dell'impero → La lucidità di Dhuoda → Il peso della regola condivisa → Le scale verso la sala dei capitolari → L'eco tra i pilastri d'ardesia → L'anticamera del trono → Carlo Magno, il sovrano dell'ordine immobile.

### Scenario
- [ ] **c36_bg** · sfondo di battaglia
  ```
  Carolingian Empire, Aachen, monasteries, scriptoriums, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c36_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Carolingian Empire, Aachen, monasteries, scriptoriums, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c36_mob0** · sprite di battaglia · **Paladino franco**
  ```
  Frankish paladin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian Empire, Aachen, monasteries, scriptoriums
  ```
- [ ] **c36_mob0_carta** · carta del Bestiario · Paladino franco
  ```
  Frankish paladin, fantasy creature card illustration, Carolingian Empire, Aachen, monasteries, scriptoriums in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c36_mob1** · sprite di battaglia · **Sassone pagano**
  ```
  pagan Saxon warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian Empire, Aachen, monasteries, scriptoriums
  ```
- [ ] **c36_mob1_carta** · carta del Bestiario · Sassone pagano
  ```
  pagan Saxon warrior, fantasy creature card illustration, Carolingian Empire, Aachen, monasteries, scriptoriums in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c36_mob2** · sprite di battaglia · **Monaco copista furioso**
  ```
  angry copyist monk, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian Empire, Aachen, monasteries, scriptoriums
  ```
- [ ] **c36_mob2_carta** · carta del Bestiario · Monaco copista furioso
  ```
  angry copyist monk, fantasy creature card illustration, Carolingian Empire, Aachen, monasteries, scriptoriums in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c36_mob3** · sprite di battaglia · **Avaro a cavallo**
  ```
  Avar horseman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian Empire, Aachen, monasteries, scriptoriums
  ```
- [ ] **c36_mob3_carta** · carta del Bestiario · Avaro a cavallo
  ```
  Avar horseman, fantasy creature card illustration, Carolingian Empire, Aachen, monasteries, scriptoriums in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Carlo Magno
- [ ] **c36_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Carlo Magno, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c36_boss_sprite** · sprite di battaglia
  ```
  Carlo Magno, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Dhuoda (Mago blu, Oro, abilità «Manuale per il figlio»)
- [ ] **c36_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Dhuoda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c36_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Dhuoda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c36_recluta_suprema** · Mossa Suprema: «Manuale per il figlio»
  ```
  Dhuoda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c36_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Dhuoda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c36_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Dhuoda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian Empire, Aachen, monasteries, scriptoriums, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c36_set_guerriero** · Set del Paladino franco · Guerriero rosso · Comune · arma: Spada franca
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Carolingian Empire, Aachen, monasteries, scriptoriums, no text
  ```
- [ ] **c36_set_mago** · Set della Scuola Palatina · Mago blu · Raro · arma: Salterio miniato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Carolingian Empire, Aachen, monasteries, scriptoriums, no text
  ```
- [ ] **c36_set_arciere** · Set della Marca di frontiera · Arciere verde · Epico · arma: Arco di Aquisgrana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Carolingian Empire, Aachen, monasteries, scriptoriums, no text
  ```
- [ ] **c36_set_ladro** · Set dello Scrittorio · Ladro giallo · Leggendario · arma: Temperino del copista
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Carolingian Empire, Aachen, monasteries, scriptoriums, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-37"></a>
## Cap. 37 · Filler 17 · Ciclo carolingio

**Ambientazione:** Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles.
**Dalla bibbia:** recluta Bradamante ♀ · boss Orlando furioso ♂ (la follia d'amore è il frammento)
**Tappe della mappa:** Sentieri d'arme e rami fioriti → La fermezza di Bradamante → Il coraggio senza cecità → Le tracce della furia lungo il passo → Orlando furioso, travolto dalla follia d'amore.

### Scenario
- [ ] **c37_bg** · sfondo di battaglia
  ```
  Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c37_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c37_mob0** · sprite di battaglia · **Ippogrifo**
  ```
  hippogriff, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles
  ```
- [ ] **c37_mob0_carta** · carta del Bestiario · Ippogrifo
  ```
  hippogriff, fantasy creature card illustration, Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c37_mob1** · sprite di battaglia · **Saraceno**
  ```
  Saracen knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles
  ```
- [ ] **c37_mob1_carta** · carta del Bestiario · Saraceno
  ```
  Saracen knight, fantasy creature card illustration, Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c37_mob2** · sprite di battaglia · **Castello incantato**
  ```
  animated enchanted armor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles
  ```
- [ ] **c37_mob2_carta** · carta del Bestiario · Castello incantato
  ```
  animated enchanted armor, fantasy creature card illustration, Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c37_mob3** · sprite di battaglia · **Gigante di Roncisvalle**
  ```
  Pyrenees giant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles
  ```
- [ ] **c37_mob3_carta** · carta del Bestiario · Gigante di Roncisvalle
  ```
  Pyrenees giant, fantasy creature card illustration, Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Orlando
- [ ] **c37_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Orlando, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c37_boss_sprite** · sprite di battaglia
  ```
  Orlando, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Bradamante (Guerriero rosso, Oro, abilità «Lancia d'oro»)
- [ ] **c37_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Bradamante, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c37_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Bradamante, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c37_recluta_suprema** · Mossa Suprema: «Lancia d'oro»
  ```
  Bradamante, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c37_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Bradamante, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c37_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Bradamante, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c37_set_guerriero** · Set di Roncisvalle · Guerriero rosso · Raro · arma: Spada di Roncisvalle
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, no text
  ```
- [ ] **c37_set_mago** · Set del Mago Atlante · Mago blu · Epico · arma: Grimorio di Atlante
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, no text
  ```
- [ ] **c37_set_arciere** · Set dell'Ippogrifo · Arciere verde · Leggendario · arma: Arco dell'ippogrifo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, no text
  ```
- [ ] **c37_set_ladro** · Set del Saraceno furtivo · Ladro giallo · Comune · arma: Pugnale saraceno
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Carolingian chivalric cycle, Roncesvalles, hippogriffs, enchanted castles, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-38"></a>
## Cap. 38 · Epoca 18 · Età Vichinga

**Ambientazione:** Viking Age, longships, fjords, Vinland coast.
**Tappe della mappa:** Fiordi gelidi e onde del nord → La rotta oltre l'oceano di Leif Erikson → Il sospetto dei Custodi nelle teche → Le passerelle di legno sul fiordo → L'eco tra le rocce battute dalla risacca → L'ultima rampa verso la scogliera → Freydís Eiríksdóttir, la custode del perimetro ghiacciato.

### Scenario
- [ ] **c38_bg** · sfondo di battaglia
  ```
  Viking Age, longships, fjords, Vinland coast, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c38_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Viking Age, longships, fjords, Vinland coast, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c38_mob0** · sprite di battaglia · **Razziatore vichingo**
  ```
  Viking raider, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Viking Age, longships, fjords, Vinland coast
  ```
- [ ] **c38_mob0_carta** · carta del Bestiario · Razziatore vichingo
  ```
  Viking raider, fantasy creature card illustration, Viking Age, longships, fjords, Vinland coast in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c38_mob1** · sprite di battaglia · **Berserker**
  ```
  berserker in bear skin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Viking Age, longships, fjords, Vinland coast
  ```
- [ ] **c38_mob1_carta** · carta del Bestiario · Berserker
  ```
  berserker in bear skin, fantasy creature card illustration, Viking Age, longships, fjords, Vinland coast in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c38_mob2** · sprite di battaglia · **Lupo dei fiordi**
  ```
  fjord wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Viking Age, longships, fjords, Vinland coast
  ```
- [ ] **c38_mob2_carta** · carta del Bestiario · Lupo dei fiordi
  ```
  fjord wolf, fantasy creature card illustration, Viking Age, longships, fjords, Vinland coast in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c38_mob3** · sprite di battaglia · **Skraeling**
  ```
  Vinland coastal warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Viking Age, longships, fjords, Vinland coast
  ```
- [ ] **c38_mob3_carta** · carta del Bestiario · Skraeling
  ```
  Vinland coastal warrior, fantasy creature card illustration, Viking Age, longships, fjords, Vinland coast in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Freydís Eiríksdóttir
- [ ] **c38_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Freydís Eiríksdóttir, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Viking Age, longships, fjords, Vinland coast, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c38_boss_sprite** · sprite di battaglia
  ```
  Freydís Eiríksdóttir, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Viking Age, longships, fjords, Vinland coast, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Leif Erikson (Arciere verde, Oro, abilità «Rotta di Vinland»)
- [ ] **c38_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Leif Erikson, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Viking Age, longships, fjords, Vinland coast, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c38_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Leif Erikson, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Viking Age, longships, fjords, Vinland coast, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c38_recluta_suprema** · Mossa Suprema: «Rotta di Vinland»
  ```
  Leif Erikson, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Viking Age, longships, fjords, Vinland coast, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c38_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Leif Erikson, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Viking Age, longships, fjords, Vinland coast, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c38_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Leif Erikson, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Viking Age, longships, fjords, Vinland coast, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c38_set_guerriero** · Set dello Jarl · Guerriero rosso · Epico · arma: Ascia danese
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Viking Age, longships, fjords, Vinland coast, no text
  ```
- [ ] **c38_set_mago** · Set della Völva · Mago blu · Leggendario · arma: Bastone runico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Viking Age, longships, fjords, Vinland coast, no text
  ```
- [ ] **c38_set_arciere** · Set del Navigatore di Vinland · Arciere verde · Comune · arma: Arco di tasso norreno
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Viking Age, longships, fjords, Vinland coast, no text
  ```
- [ ] **c38_set_ladro** · Set del Razziatore · Ladro giallo · Raro · arma: Seax
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Viking Age, longships, fjords, Vinland coast, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-39"></a>
## Cap. 39 · Filler 18 · Mitologia norrena

**Ambientazione:** Norse mythology, Yggdrasil, frost giants, Valhalla.
**Dalla bibbia:** recluta Lagertha ♀ (dalle saghe, non dalla serie TV) · boss Ragnar Lodbrok ♂
**Tappe della mappa:** Sentieri di brina tra i fiordi → La fierezza di Lagertha → Il focolare e la rotta aperta → Le difese del poggiolo roccioso → Ragnar Lodbrok, travolto dalla brama di conquista.

### Scenario
- [ ] **c39_bg** · sfondo di battaglia
  ```
  Norse mythology, Yggdrasil, frost giants, Valhalla, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c39_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Norse mythology, Yggdrasil, frost giants, Valhalla, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c39_mob0** · sprite di battaglia · **Gigante di brina**
  ```
  frost giant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Norse mythology, Yggdrasil, frost giants, Valhalla
  ```
- [ ] **c39_mob0_carta** · carta del Bestiario · Gigante di brina
  ```
  frost giant, fantasy creature card illustration, Norse mythology, Yggdrasil, frost giants, Valhalla in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c39_mob1** · sprite di battaglia · **Draugr**
  ```
  draugr undead warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Norse mythology, Yggdrasil, frost giants, Valhalla
  ```
- [ ] **c39_mob1_carta** · carta del Bestiario · Draugr
  ```
  draugr undead warrior, fantasy creature card illustration, Norse mythology, Yggdrasil, frost giants, Valhalla in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c39_mob2** · sprite di battaglia · **Lupo Fenrir giovane**
  ```
  young Fenrir wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Norse mythology, Yggdrasil, frost giants, Valhalla
  ```
- [ ] **c39_mob2_carta** · carta del Bestiario · Lupo Fenrir giovane
  ```
  young Fenrir wolf, fantasy creature card illustration, Norse mythology, Yggdrasil, frost giants, Valhalla in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c39_mob3** · sprite di battaglia · **Valchiria corrotta**
  ```
  corrupted valkyrie, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Norse mythology, Yggdrasil, frost giants, Valhalla
  ```
- [ ] **c39_mob3_carta** · carta del Bestiario · Valchiria corrotta
  ```
  corrupted valkyrie, fantasy creature card illustration, Norse mythology, Yggdrasil, frost giants, Valhalla in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ragnar Lodbrok
- [ ] **c39_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ragnar Lodbrok, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c39_boss_sprite** · sprite di battaglia
  ```
  Ragnar Lodbrok, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Lagertha (Guerriero rosso, Oro, abilità «Muro di scudi»)
- [ ] **c39_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Lagertha, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c39_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Lagertha, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c39_recluta_suprema** · Mossa Suprema: «Muro di scudi»
  ```
  Lagertha, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c39_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Lagertha, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c39_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Lagertha, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Norse mythology, Yggdrasil, frost giants, Valhalla, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c39_set_guerriero** · Set della Valchiria · Guerriero rosso · Leggendario · arma: Lancia del Valhalla
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Norse mythology, Yggdrasil, frost giants, Valhalla, no text
  ```
- [ ] **c39_set_mago** · Set dei Corvi di Odino · Mago blu · Comune · arma: Rune di frassino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Norse mythology, Yggdrasil, frost giants, Valhalla, no text
  ```
- [ ] **c39_set_arciere** · Set di Skadi · Arciere verde · Raro · arma: Arco di ghiaccio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Norse mythology, Yggdrasil, frost giants, Valhalla, no text
  ```
- [ ] **c39_set_ladro** · Set del Serpente del mondo · Ladro giallo · Epico · arma: Zanne di serpente
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Norse mythology, Yggdrasil, frost giants, Valhalla, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-40"></a>
## Cap. 40 · Epoca 19 · Età d'oro islamica

**Ambientazione:** Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars.
**Tappe della mappa:** Cortili di studio e archi d'ombra → Il metodo limpido di Al-Khwarizmi → Mura di studio o finestre aperte → Le gallerie dei manoscritti → L'eco tra le arcate d'arenaria → L'ultima soglia verso il cortile d'onore → Fatima al-Fihri, la custode delle mura del sapere.

### Scenario
- [ ] **c40_bg** · sfondo di battaglia
  ```
  Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c40_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c40_mob0** · sprite di battaglia · **Guardia del califfo**
  ```
  caliph's guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars
  ```
- [ ] **c40_mob0_carta** · carta del Bestiario · Guardia del califfo
  ```
  caliph's guard, fantasy creature card illustration, Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c40_mob1** · sprite di battaglia · **Automa di Al-Jazari**
  ```
  Al-Jazari water automaton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars
  ```
- [ ] **c40_mob1_carta** · carta del Bestiario · Automa di Al-Jazari
  ```
  Al-Jazari water automaton, fantasy creature card illustration, Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c40_mob2** · sprite di battaglia · **Ladro del bazar**
  ```
  bazaar thief, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars
  ```
- [ ] **c40_mob2_carta** · carta del Bestiario · Ladro del bazar
  ```
  bazaar thief, fantasy creature card illustration, Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c40_mob3** · sprite di battaglia · **Astrolabio vivente**
  ```
  living astrolabe golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars
  ```
- [ ] **c40_mob3_carta** · carta del Bestiario · Astrolabio vivente
  ```
  living astrolabe golem, fantasy creature card illustration, Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Fatima al-Fihri
- [ ] **c40_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Fatima al-Fihri, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c40_boss_sprite** · sprite di battaglia
  ```
  Fatima al-Fihri, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Al-Khwarizmi (Mago blu, Oro, abilità «Algoritmo»)
- [ ] **c40_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Al-Khwarizmi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c40_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Al-Khwarizmi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c40_recluta_suprema** · Mossa Suprema: «Algoritmo»
  ```
  Al-Khwarizmi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c40_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Al-Khwarizmi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c40_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Al-Khwarizmi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c40_set_guerriero** · Set della Guardia di Baghdad · Guerriero rosso · Comune · arma: Scimitarra di Damasco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, no text
  ```
- [ ] **c40_set_mago** · Set della Casa della Saggezza · Mago blu · Raro · arma: Tavole dell'algebra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, no text
  ```
- [ ] **c40_set_arciere** · Set dell'Osservatorio · Arciere verde · Epico · arma: Balestra di Baghdad
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, no text
  ```
- [ ] **c40_set_ladro** · Set del Bazar di Baghdad · Ladro giallo · Leggendario · arma: Pugnale damascato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Islamic Golden Age Baghdad, House of Wisdom, observatories, bazaars, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-41"></a>
## Cap. 41 · Epoca 20 · Dinastia Song

**Ambientazione:** Song dynasty China, Kaifeng, movable type printing, gunpowder rockets.
**Tappe della mappa:** Nebbie e ponti della Dinastia Song → La sensibilità di Li Qingzhao → Il momento intimo di Budai vicino a casa → Le officine d'argilla e i caratteri mobili → L'eco tra i canneti del fiume → L'ultima soglia verso il padiglione → Bi Sheng, l'artigiano dei caratteri immobili.

### Scenario
- [ ] **c41_bg** · sfondo di battaglia
  ```
  Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c41_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c41_mob0** · sprite di battaglia · **Soldato con razzo**
  ```
  Song rocket soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets
  ```
- [ ] **c41_mob0_carta** · carta del Bestiario · Soldato con razzo
  ```
  Song rocket soldier, fantasy creature card illustration, Song dynasty China, Kaifeng, movable type printing, gunpowder rockets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c41_mob1** · sprite di battaglia · **Carattere mobile vivente**
  ```
  living movable type golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets
  ```
- [ ] **c41_mob1_carta** · carta del Bestiario · Carattere mobile vivente
  ```
  living movable type golem, fantasy creature card illustration, Song dynasty China, Kaifeng, movable type printing, gunpowder rockets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c41_mob2** · sprite di battaglia · **Bandito del Grande Canale**
  ```
  Grand Canal bandit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets
  ```
- [ ] **c41_mob2_carta** · carta del Bestiario · Bandito del Grande Canale
  ```
  Grand Canal bandit, fantasy creature card illustration, Song dynasty China, Kaifeng, movable type printing, gunpowder rockets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c41_mob3** · sprite di battaglia · **Drago di carta**
  ```
  paper dragon kite, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets
  ```
- [ ] **c41_mob3_carta** · carta del Bestiario · Drago di carta
  ```
  paper dragon kite, fantasy creature card illustration, Song dynasty China, Kaifeng, movable type printing, gunpowder rockets in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Bi Sheng
- [ ] **c41_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Bi Sheng, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c41_boss_sprite** · sprite di battaglia
  ```
  Bi Sheng, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Li Qingzhao (Arciere verde, Oro, abilità «Poesia della pioggia»)
- [ ] **c41_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Li Qingzhao, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c41_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Li Qingzhao, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c41_recluta_suprema** · Mossa Suprema: «Poesia della pioggia»
  ```
  Li Qingzhao, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c41_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Li Qingzhao, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c41_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Li Qingzhao, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c41_set_guerriero** · Set della Guardia imperiale Song · Guerriero rosso · Raro · arma: Dao
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, no text
  ```
- [ ] **c41_set_mago** · Set della Poetessa · Mago blu · Epico · arma: Pennello di giada
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, no text
  ```
- [ ] **c41_set_arciere** · Set della Polvere nera · Arciere verde · Leggendario · arma: Frecce di fuoco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, no text
  ```
- [ ] **c41_set_ladro** · Set del Mercato di Kaifeng · Ladro giallo · Comune · arma: Coltelli da lancio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Song dynasty China, Kaifeng, movable type printing, gunpowder rockets, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-42"></a>
## Cap. 42 · Filler 19 · Mille e una notte

**Ambientazione:** One Thousand and One Nights, Baghdad of legends, flying carpets, genies.
**Dalla bibbia:** recluta Sherazade ♀ · boss Sindbad ♂
**Tappe della mappa:** Bazar notturni e lanterne sospese → Il filo vivo di Sherazade → Il porto che sa aspettare → Le mura della darsena → Sindbad, il navigatore che non depone l'ancora.

### Scenario
- [ ] **c42_bg** · sfondo di battaglia
  ```
  One Thousand and One Nights, Baghdad of legends, flying carpets, genies, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c42_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, One Thousand and One Nights, Baghdad of legends, flying carpets, genies, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c42_mob0** · sprite di battaglia · **Ifrit**
  ```
  ifrit fire genie, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies
  ```
- [ ] **c42_mob0_carta** · carta del Bestiario · Ifrit
  ```
  ifrit fire genie, fantasy creature card illustration, One Thousand and One Nights, Baghdad of legends, flying carpets, genies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c42_mob1** · sprite di battaglia · **Ladrone**
  ```
  one of the forty thieves, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies
  ```
- [ ] **c42_mob1_carta** · carta del Bestiario · Ladrone
  ```
  one of the forty thieves, fantasy creature card illustration, One Thousand and One Nights, Baghdad of legends, flying carpets, genies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c42_mob2** · sprite di battaglia · **Uccello Roc**
  ```
  giant roc bird, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies
  ```
- [ ] **c42_mob2_carta** · carta del Bestiario · Uccello Roc
  ```
  giant roc bird, fantasy creature card illustration, One Thousand and One Nights, Baghdad of legends, flying carpets, genies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c42_mob3** · sprite di battaglia · **Guardia del sultano**
  ```
  sultan's scimitar guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies
  ```
- [ ] **c42_mob3_carta** · carta del Bestiario · Guardia del sultano
  ```
  sultan's scimitar guard, fantasy creature card illustration, One Thousand and One Nights, Baghdad of legends, flying carpets, genies in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Sindbad
- [ ] **c42_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Sindbad, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c42_boss_sprite** · sprite di battaglia
  ```
  Sindbad, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Sherazade (Mago blu, Oro, abilità «Mille e una notte»)
- [ ] **c42_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Sherazade, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c42_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Sherazade, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c42_recluta_suprema** · Mossa Suprema: «Mille e una notte»
  ```
  Sherazade, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c42_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Sherazade, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c42_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Sherazade, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c42_set_guerriero** · Set del Sultano · Guerriero rosso · Epico · arma: Scimitarra d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, no text
  ```
- [ ] **c42_set_mago** · Set della Narratrice · Mago blu · Leggendario · arma: Lampada delle storie
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, no text
  ```
- [ ] **c42_set_arciere** · Set del Tappeto volante · Arciere verde · Comune · arma: Arco di Bassora
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, no text
  ```
- [ ] **c42_set_ladro** · Set dei Quaranta ladroni · Ladro giallo · Raro · arma: Pugnale dei ladroni
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: One Thousand and One Nights, Baghdad of legends, flying carpets, genies, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-43"></a>
## Cap. 43 · Filler 20 · I briganti della palude

**Ambientazione:** Water Margin outlaws, Liangshan marsh, bandit fortress.
**Dalla bibbia:** recluta Lin Chong ♂ · boss Hu Sanniang ♀
**Tappe della mappa:** Canneti e argini nella nebbia → La lealtà ruvida di Lin Chong → Custodire senza chiudere il passo → Le torri d'osservazione sull'acqua → Hu Sanniang, la custode inflessibile del rifugio.

### Scenario
- [ ] **c43_bg** · sfondo di battaglia
  ```
  Water Margin outlaws, Liangshan marsh, bandit fortress, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c43_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Water Margin outlaws, Liangshan marsh, bandit fortress, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c43_mob0** · sprite di battaglia · **Bandito della palude**
  ```
  marsh outlaw, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Water Margin outlaws, Liangshan marsh, bandit fortress
  ```
- [ ] **c43_mob0_carta** · carta del Bestiario · Bandito della palude
  ```
  marsh outlaw, fantasy creature card illustration, Water Margin outlaws, Liangshan marsh, bandit fortress in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c43_mob1** · sprite di battaglia · **Soldato imperiale corrotto**
  ```
  corrupt imperial soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Water Margin outlaws, Liangshan marsh, bandit fortress
  ```
- [ ] **c43_mob1_carta** · carta del Bestiario · Soldato imperiale corrotto
  ```
  corrupt imperial soldier, fantasy creature card illustration, Water Margin outlaws, Liangshan marsh, bandit fortress in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c43_mob2** · sprite di battaglia · **Tigre di montagna**
  ```
  mountain tiger, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Water Margin outlaws, Liangshan marsh, bandit fortress
  ```
- [ ] **c43_mob2_carta** · carta del Bestiario · Tigre di montagna
  ```
  mountain tiger, fantasy creature card illustration, Water Margin outlaws, Liangshan marsh, bandit fortress in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c43_mob3** · sprite di battaglia · **Monaco guerriero**
  ```
  warrior monk, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Water Margin outlaws, Liangshan marsh, bandit fortress
  ```
- [ ] **c43_mob3_carta** · carta del Bestiario · Monaco guerriero
  ```
  warrior monk, fantasy creature card illustration, Water Margin outlaws, Liangshan marsh, bandit fortress in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hu Sanniang
- [ ] **c43_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hu Sanniang, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c43_boss_sprite** · sprite di battaglia
  ```
  Hu Sanniang, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Lin Chong (Arciere verde, Oro, abilità «Lancia della palude»)
- [ ] **c43_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Lin Chong, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c43_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Lin Chong, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c43_recluta_suprema** · Mossa Suprema: «Lancia della palude»
  ```
  Lin Chong, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c43_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Lin Chong, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c43_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Lin Chong, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Water Margin outlaws, Liangshan marsh, bandit fortress, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c43_set_guerriero** · Set di Liangshan · Guerriero rosso · Leggendario · arma: Lancia a serpente
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Water Margin outlaws, Liangshan marsh, bandit fortress, no text
  ```
- [ ] **c43_set_mago** · Set dello Stratega della palude · Mago blu · Comune · arma: Ventaglio di bambù
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Water Margin outlaws, Liangshan marsh, bandit fortress, no text
  ```
- [ ] **c43_set_arciere** · Set dei Centootto · Arciere verde · Raro · arma: Arco dei briganti
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Water Margin outlaws, Liangshan marsh, bandit fortress, no text
  ```
- [ ] **c43_set_ladro** · Set del Topo delle tegole · Ladro giallo · Epico · arma: Freccette di ferro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Water Margin outlaws, Liangshan marsh, bandit fortress, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-44"></a>
## Cap. 44 · Epoca 21 · Scisma d'Oriente

**Ambientazione:** East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard.
**Tappe della mappa:** Cupole d'oro e cortili del Bosforo → La fermezza di Michele Cerulario → L'indizio azzurro nella tasca di Nerea → Le gallerie dei sigilli imperiali → L'eco tra i mosaici della cupola → Il corridoio delle guardie della porpora → Zoe Porfirogenita, la custode della porpora immobile.

### Scenario
- [ ] **c44_bg** · sfondo di battaglia
  ```
  East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c44_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c44_mob0** · sprite di battaglia · **Varangiano**
  ```
  Varangian guard with axe, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard
  ```
- [ ] **c44_mob0_carta** · carta del Bestiario · Varangiano
  ```
  Varangian guard with axe, fantasy creature card illustration, East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c44_mob1** · sprite di battaglia · **Legato papale**
  ```
  papal legate with bull, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard
  ```
- [ ] **c44_mob1_carta** · carta del Bestiario · Legato papale
  ```
  papal legate with bull, fantasy creature card illustration, East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c44_mob2** · sprite di battaglia · **Icona animata**
  ```
  animated icon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard
  ```
- [ ] **c44_mob2_carta** · carta del Bestiario · Icona animata
  ```
  animated icon, fantasy creature card illustration, East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c44_mob3** · sprite di battaglia · **Mercenario normanno**
  ```
  Norman mercenary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard
  ```
- [ ] **c44_mob3_carta** · carta del Bestiario · Mercenario normanno
  ```
  Norman mercenary, fantasy creature card illustration, East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Zoe Porfirogenita
- [ ] **c44_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Zoe Porfirogenita, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c44_boss_sprite** · sprite di battaglia
  ```
  Zoe Porfirogenita, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Michele Cerulario (Mago blu, Oro, abilità «Liturgia di Santa Sofia»)
- [ ] **c44_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Michele Cerulario, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c44_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Michele Cerulario, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c44_recluta_suprema** · Mossa Suprema: «Liturgia di Santa Sofia»
  ```
  Michele Cerulario, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c44_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Michele Cerulario, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c44_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Michele Cerulario, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c44_set_guerriero** · Set del Varangiano · Guerriero rosso · Comune · arma: Ascia varangiana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, no text
  ```
- [ ] **c44_set_mago** · Set del Patriarca · Mago blu · Raro · arma: Incensiere d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, no text
  ```
- [ ] **c44_set_arciere** · Set di Santa Sofia · Arciere verde · Epico · arma: Arco del patriarca
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, no text
  ```
- [ ] **c44_set_ladro** · Set della Scomunica · Ladro giallo · Leggendario · arma: Sigillo affilato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: East-West Schism, Constantinople and Rome, cathedrals, Varangian Guard, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-45"></a>
## Cap. 45 · Filler 21 · Abbazie e manoscritti proibiti

**Ambientazione:** medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium.
**Dalla bibbia:** recluta Teofano, badessa dei manoscritti ♀ · boss Guglielmo da Volpiano ♂
**Tappe della mappa:** Chiostri d'ombra e leggii antichi → La pazienza di Teofano, badessa dei manoscritti → Il peso del segreto custodito → Le scaffalature sigillate dell'archivio → Guglielmo da Volpiano, il riformatore delle mura immobili.

### Scenario
- [ ] **c45_bg** · sfondo di battaglia
  ```
  medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c45_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c45_mob0** · sprite di battaglia · **Monaco incappucciato**
  ```
  hooded monk, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium
  ```
- [ ] **c45_mob0_carta** · carta del Bestiario · Monaco incappucciato
  ```
  hooded monk, fantasy creature card illustration, medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c45_mob1** · sprite di battaglia · **Codice animato**
  ```
  animated forbidden codex, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium
  ```
- [ ] **c45_mob1_carta** · carta del Bestiario · Codice animato
  ```
  animated forbidden codex, fantasy creature card illustration, medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c45_mob2** · sprite di battaglia · **Gargoyle**
  ```
  stone gargoyle, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium
  ```
- [ ] **c45_mob2_carta** · carta del Bestiario · Gargoyle
  ```
  stone gargoyle, fantasy creature card illustration, medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c45_mob3** · sprite di battaglia · **Inquisitore**
  ```
  inquisitor with lantern, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium
  ```
- [ ] **c45_mob3_carta** · carta del Bestiario · Inquisitore
  ```
  inquisitor with lantern, fantasy creature card illustration, medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Guglielmo da Volpiano
- [ ] **c45_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Guglielmo da Volpiano, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c45_boss_sprite** · sprite di battaglia
  ```
  Guglielmo da Volpiano, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Teofano (Mago blu, Oro, abilità «Inchiostro proibito»)
- [ ] **c45_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Teofano, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c45_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Teofano, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c45_recluta_suprema** · Mossa Suprema: «Inchiostro proibito»
  ```
  Teofano, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c45_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Teofano, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c45_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Teofano, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c45_set_guerriero** · Set del Monaco guerriero · Guerriero rosso · Raro · arma: Bastone ferrato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, no text
  ```
- [ ] **c45_set_mago** · Set del Manoscritto proibito · Mago blu · Epico · arma: Codice avvelenato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, no text
  ```
- [ ] **c45_set_arciere** · Set del Campanile · Arciere verde · Leggendario · arma: Arco del campanile
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, no text
  ```
- [ ] **c45_set_ladro** · Set dell'Abate in nero · Ladro giallo · Comune · arma: Coltello del refettorio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: medieval abbeys and forbidden manuscripts, labyrinth library, scriptorium, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-46"></a>
## Cap. 46 · Epoca 22 · Crociate

**Ambientazione:** the Crusades, Jerusalem, desert fortresses, siege of Acre.
**Tappe della mappa:** Colline di pietra e vento d'Oriente → La misura cavalleresca di Saladino → Oltre l'orgoglio e la brama → Le postazioni lungo il torrente asciutto → L'eco tra le rocce del passo → L'ultima soglia verso il padiglione → Eleonora d'Aquitania, la bramosa del dominio personale.

### Scenario
- [ ] **c46_bg** · sfondo di battaglia
  ```
  the Crusades, Jerusalem, desert fortresses, siege of Acre, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c46_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, the Crusades, Jerusalem, desert fortresses, siege of Acre, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c46_mob0** · sprite di battaglia · **Crociato**
  ```
  crusader knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre
  ```
- [ ] **c46_mob0_carta** · carta del Bestiario · Crociato
  ```
  crusader knight, fantasy creature card illustration, the Crusades, Jerusalem, desert fortresses, siege of Acre in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c46_mob1** · sprite di battaglia · **Mamelucco**
  ```
  Mamluk cavalry, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre
  ```
- [ ] **c46_mob1_carta** · carta del Bestiario · Mamelucco
  ```
  Mamluk cavalry, fantasy creature card illustration, the Crusades, Jerusalem, desert fortresses, siege of Acre in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c46_mob2** · sprite di battaglia · **Templare**
  ```
  Templar knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre
  ```
- [ ] **c46_mob2_carta** · carta del Bestiario · Templare
  ```
  Templar knight, fantasy creature card illustration, the Crusades, Jerusalem, desert fortresses, siege of Acre in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c46_mob3** · sprite di battaglia · **Assassino delle mura**
  ```
  wall assassin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre
  ```
- [ ] **c46_mob3_carta** · carta del Bestiario · Assassino delle mura
  ```
  wall assassin, fantasy creature card illustration, the Crusades, Jerusalem, desert fortresses, siege of Acre in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Eleonora d'Aquitania
- [ ] **c46_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Eleonora d'Aquitania, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c46_boss_sprite** · sprite di battaglia
  ```
  Eleonora d'Aquitania, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Saladino (Guerriero rosso, Oro, abilità «Spada di Hattin»)
- [ ] **c46_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Saladino, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c46_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Saladino, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c46_recluta_suprema** · Mossa Suprema: «Spada di Hattin»
  ```
  Saladino, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c46_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Saladino, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c46_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Saladino, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: the Crusades, Jerusalem, desert fortresses, siege of Acre, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c46_set_guerriero** · Set del Crociato · Guerriero rosso · Epico · arma: Spada crociata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre, no text
  ```
- [ ] **c46_set_mago** · Set di Gerusalemme · Mago blu · Leggendario · arma: Rosario di luce
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre, no text
  ```
- [ ] **c46_set_arciere** · Set del Mamelucco · Arciere verde · Comune · arma: Arco mamelucco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre, no text
  ```
- [ ] **c46_set_ladro** · Set dell'Assedio di Acri · Ladro giallo · Raro · arma: Lame di Acri
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: the Crusades, Jerusalem, desert fortresses, siege of Acre, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-47"></a>
## Cap. 47 · Filler 22 · Templari e setta segreta

**Ambientazione:** Templars and secret sect, Alamut fortress, hidden sanctuaries.
**Dalla bibbia:** recluta Rashid il Silenzioso, maestro della setta ♂ · boss Sibilla di Gerusalemme ♀
**Tappe della mappa:** Cripte di pietra e simboli incisi → La discrezione di Rashid il Silenzioso → Il limite tra segreto e fiducia → I chiavistelli della sala del capitolo → Sibilla di Gerusalemme, la custode della corona trattenuta.

### Scenario
- [ ] **c47_bg** · sfondo di battaglia
  ```
  Templars and secret sect, Alamut fortress, hidden sanctuaries, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c47_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Templars and secret sect, Alamut fortress, hidden sanctuaries, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c47_mob0** · sprite di battaglia · **Fedayin**
  ```
  hidden-blade fedayin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries
  ```
- [ ] **c47_mob0_carta** · carta del Bestiario · Fedayin
  ```
  hidden-blade fedayin, fantasy creature card illustration, Templars and secret sect, Alamut fortress, hidden sanctuaries in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c47_mob1** · sprite di battaglia · **Cavaliere templare**
  ```
  Templar guardian, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries
  ```
- [ ] **c47_mob1_carta** · carta del Bestiario · Cavaliere templare
  ```
  Templar guardian, fantasy creature card illustration, Templars and secret sect, Alamut fortress, hidden sanctuaries in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c47_mob2** · sprite di battaglia · **Sentinella di Alamut**
  ```
  Alamut sentinel, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries
  ```
- [ ] **c47_mob2_carta** · carta del Bestiario · Sentinella di Alamut
  ```
  Alamut sentinel, fantasy creature card illustration, Templars and secret sect, Alamut fortress, hidden sanctuaries in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c47_mob3** · sprite di battaglia · **Ombra del Graal**
  ```
  grail shadow wraith, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries
  ```
- [ ] **c47_mob3_carta** · carta del Bestiario · Ombra del Graal
  ```
  grail shadow wraith, fantasy creature card illustration, Templars and secret sect, Alamut fortress, hidden sanctuaries in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Sibilla di Gerusalemme
- [ ] **c47_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Sibilla di Gerusalemme, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c47_boss_sprite** · sprite di battaglia
  ```
  Sibilla di Gerusalemme, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Rashid il Silenzioso (Ladro giallo, Oro, abilità «Il Silenzioso»)
- [ ] **c47_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Rashid il Silenzioso, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c47_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Rashid il Silenzioso, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c47_recluta_suprema** · Mossa Suprema: «Il Silenzioso»
  ```
  Rashid il Silenzioso, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c47_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Rashid il Silenzioso, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c47_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Rashid il Silenzioso, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Templars and secret sect, Alamut fortress, hidden sanctuaries, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c47_set_guerriero** · Set del Templare · Guerriero rosso · Leggendario · arma: Spada del Tempio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries, no text
  ```
- [ ] **c47_set_mago** · Set del Graal nascosto · Mago blu · Comune · arma: Calice d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries, no text
  ```
- [ ] **c47_set_arciere** · Set della Rocca di Alamut · Arciere verde · Raro · arma: Balestra di Alamut
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries, no text
  ```
- [ ] **c47_set_ladro** · Set del Vecchio della Montagna · Ladro giallo · Epico · arma: Pugnale del Vecchio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Templars and secret sect, Alamut fortress, hidden sanctuaries, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-48"></a>
## Cap. 48 · Epoca 23 · Comuni e Repubbliche Marinare

**Ambientazione:** Italian communes and Maritime Republics, Venice, Genoa, Canossa.
**Tappe della mappa:** Piazze comunali e darsene operose → La mediazione ferma di Matilde di Canossa → Il bagliore della boccetta azzurra vicino alle insegne → Le mura del comune e il fossato → L'eco tra le torri della piazza → L'ultima soglia verso la sala del consiglio → Federico Barbarossa, l'imperatore del comando immobile.

### Scenario
- [ ] **c48_bg** · sfondo di battaglia
  ```
  Italian communes and Maritime Republics, Venice, Genoa, Canossa, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c48_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Italian communes and Maritime Republics, Venice, Genoa, Canossa, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c48_mob0** · sprite di battaglia · **Balestriere genovese**
  ```
  Genoese crossbowman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa
  ```
- [ ] **c48_mob0_carta** · carta del Bestiario · Balestriere genovese
  ```
  Genoese crossbowman, fantasy creature card illustration, Italian communes and Maritime Republics, Venice, Genoa, Canossa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c48_mob1** · sprite di battaglia · **Cavaliere imperiale**
  ```
  imperial German knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa
  ```
- [ ] **c48_mob1_carta** · carta del Bestiario · Cavaliere imperiale
  ```
  imperial German knight, fantasy creature card illustration, Italian communes and Maritime Republics, Venice, Genoa, Canossa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c48_mob2** · sprite di battaglia · **Marinaio veneziano**
  ```
  Venetian sailor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa
  ```
- [ ] **c48_mob2_carta** · carta del Bestiario · Marinaio veneziano
  ```
  Venetian sailor, fantasy creature card illustration, Italian communes and Maritime Republics, Venice, Genoa, Canossa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c48_mob3** · sprite di battaglia · **Milite del Carroccio**
  ```
  communal militia, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa
  ```
- [ ] **c48_mob3_carta** · carta del Bestiario · Milite del Carroccio
  ```
  communal militia, fantasy creature card illustration, Italian communes and Maritime Republics, Venice, Genoa, Canossa in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Federico Barbarossa
- [ ] **c48_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Federico Barbarossa, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c48_boss_sprite** · sprite di battaglia
  ```
  Federico Barbarossa, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Matilde di Canossa (Guerriero rosso, Oro, abilità «Rocca di Canossa»)
- [ ] **c48_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Matilde di Canossa, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c48_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Matilde di Canossa, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c48_recluta_suprema** · Mossa Suprema: «Rocca di Canossa»
  ```
  Matilde di Canossa, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c48_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Matilde di Canossa, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c48_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Matilde di Canossa, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian communes and Maritime Republics, Venice, Genoa, Canossa, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c48_set_guerriero** · Set del Carroccio · Guerriero rosso · Comune · arma: Spada comunale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa, no text
  ```
- [ ] **c48_set_mago** · Set della Gran Contessa · Mago blu · Raro · arma: Bastone pastorale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa, no text
  ```
- [ ] **c48_set_arciere** · Set del Balestriere genovese · Arciere verde · Epico · arma: Balestra genovese
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa, no text
  ```
- [ ] **c48_set_ladro** · Set della Serenissima · Ladro giallo · Leggendario · arma: Stiletto veneziano
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Italian communes and Maritime Republics, Venice, Genoa, Canossa, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-49"></a>
## Cap. 49 · Filler 23 · Comuni e giullari

**Ambientazione:** communes and jesters, Lombard court, medieval fairs.
**Dalla bibbia:** recluta Teodolinda ♀ (la regina longobarda) · boss Ser Smargiasso, cavaliere errante squattrinato ♂
**Tappe della mappa:** Piazze di mercato e palchi traballanti → La lungimiranza di Teodolinda → Il peso di fare la parte del grande → Le assi e le corde del teatro di piazza → Ser Smargiasso, il cavaliere della ribalta immobile.

### Scenario
- [ ] **c49_bg** · sfondo di battaglia
  ```
  communes and jesters, Lombard court, medieval fairs, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c49_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, communes and jesters, Lombard court, medieval fairs, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c49_mob0** · sprite di battaglia · **Giullare**
  ```
  jester with juggling knives, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: communes and jesters, Lombard court, medieval fairs
  ```
- [ ] **c49_mob0_carta** · carta del Bestiario · Giullare
  ```
  jester with juggling knives, fantasy creature card illustration, communes and jesters, Lombard court, medieval fairs in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c49_mob1** · sprite di battaglia · **Cavaliere squattrinato**
  ```
  penniless knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: communes and jesters, Lombard court, medieval fairs
  ```
- [ ] **c49_mob1_carta** · carta del Bestiario · Cavaliere squattrinato
  ```
  penniless knight, fantasy creature card illustration, communes and jesters, Lombard court, medieval fairs in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c49_mob2** · sprite di battaglia · **Orso ammaestrato**
  ```
  dancing bear, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: communes and jesters, Lombard court, medieval fairs
  ```
- [ ] **c49_mob2_carta** · carta del Bestiario · Orso ammaestrato
  ```
  dancing bear, fantasy creature card illustration, communes and jesters, Lombard court, medieval fairs in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c49_mob3** · sprite di battaglia · **Guardia longobarda**
  ```
  Lombard guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: communes and jesters, Lombard court, medieval fairs
  ```
- [ ] **c49_mob3_carta** · carta del Bestiario · Guardia longobarda
  ```
  Lombard guard, fantasy creature card illustration, communes and jesters, Lombard court, medieval fairs in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ser Smargiasso
- [ ] **c49_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ser Smargiasso, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: communes and jesters, Lombard court, medieval fairs, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c49_boss_sprite** · sprite di battaglia
  ```
  Ser Smargiasso, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: communes and jesters, Lombard court, medieval fairs, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Teodolinda (Mago blu, Oro, abilità «Corona ferrea»)
- [ ] **c49_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Teodolinda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: communes and jesters, Lombard court, medieval fairs, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c49_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Teodolinda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: communes and jesters, Lombard court, medieval fairs, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c49_recluta_suprema** · Mossa Suprema: «Corona ferrea»
  ```
  Teodolinda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: communes and jesters, Lombard court, medieval fairs, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c49_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Teodolinda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: communes and jesters, Lombard court, medieval fairs, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c49_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Teodolinda, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: communes and jesters, Lombard court, medieval fairs, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c49_set_guerriero** · Set della Regina longobarda · Guerriero rosso · Raro · arma: Spada di Monza
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: communes and jesters, Lombard court, medieval fairs, no text
  ```
- [ ] **c49_set_mago** · Set del Giullare · Mago blu · Epico · arma: Sfera da giocoliere
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: communes and jesters, Lombard court, medieval fairs, no text
  ```
- [ ] **c49_set_arciere** · Set del Palio · Arciere verde · Leggendario · arma: Arco del palio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: communes and jesters, Lombard court, medieval fairs, no text
  ```
- [ ] **c49_set_ladro** · Set del Cantastorie · Ladro giallo · Comune · arma: Coltelli da giocoliere
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: communes and jesters, Lombard court, medieval fairs, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-50"></a>
## Cap. 50 · Epoca 24 · Impero Mongolo

**Ambientazione:** Mongol Empire, steppes, yurts, horse archers.
**Tappe della mappa:** Erba alta e vento della steppa → La lucidità di Sorghaghtani Beki → Il segnale azzurro nella vastità → I varchi tra le tende della guardia → L'eco tra le colline del vento → L'ultima soglia verso il grande padiglione → Gengis Khan, il conquistatore dell'orizzonte immobile.

### Scenario
- [ ] **c50_bg** · sfondo di battaglia
  ```
  Mongol Empire, steppes, yurts, horse archers, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c50_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Mongol Empire, steppes, yurts, horse archers, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c50_mob0** · sprite di battaglia · **Arciere mongolo**
  ```
  Mongol horse archer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Mongol Empire, steppes, yurts, horse archers
  ```
- [ ] **c50_mob0_carta** · carta del Bestiario · Arciere mongolo
  ```
  Mongol horse archer, fantasy creature card illustration, Mongol Empire, steppes, yurts, horse archers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c50_mob1** · sprite di battaglia · **Lupo della steppa**
  ```
  steppe wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Mongol Empire, steppes, yurts, horse archers
  ```
- [ ] **c50_mob1_carta** · carta del Bestiario · Lupo della steppa
  ```
  steppe wolf, fantasy creature card illustration, Mongol Empire, steppes, yurts, horse archers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c50_mob2** · sprite di battaglia · **Aquila da caccia**
  ```
  golden eagle, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Mongol Empire, steppes, yurts, horse archers
  ```
- [ ] **c50_mob2_carta** · carta del Bestiario · Aquila da caccia
  ```
  golden eagle, fantasy creature card illustration, Mongol Empire, steppes, yurts, horse archers in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c50_mob3** · sprite di battaglia · **Lottatore della steppa**
  ```
  steppe wrestler, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Mongol Empire, steppes, yurts, horse archers
  ```
- [ ] **c50_mob3_carta** · carta del Bestiario · Lottatore della steppa
  ```
  steppe wrestler, fantasy creature card illustration, Mongol Empire, steppes, yurts, horse archers in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Gengis Khan
- [ ] **c50_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Gengis Khan, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Mongol Empire, steppes, yurts, horse archers, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c50_boss_sprite** · sprite di battaglia
  ```
  Gengis Khan, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Mongol Empire, steppes, yurts, horse archers, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Sorghaghtani Beki (Arciere verde, Oro, abilità «Frecce dell'Orda»)
- [ ] **c50_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Sorghaghtani Beki, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Mongol Empire, steppes, yurts, horse archers, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c50_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Sorghaghtani Beki, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Mongol Empire, steppes, yurts, horse archers, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c50_recluta_suprema** · Mossa Suprema: «Frecce dell'Orda»
  ```
  Sorghaghtani Beki, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Mongol Empire, steppes, yurts, horse archers, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c50_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Sorghaghtani Beki, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Mongol Empire, steppes, yurts, horse archers, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c50_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Sorghaghtani Beki, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Mongol Empire, steppes, yurts, horse archers, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c50_set_guerriero** · Set del Khan · Guerriero rosso · Epico · arma: Sciabola della steppa
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Mongol Empire, steppes, yurts, horse archers, no text
  ```
- [ ] **c50_set_mago** · Set della Madre dei Khan · Mago blu · Leggendario · arma: Bastone dello sciamano
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Mongol Empire, steppes, yurts, horse archers, no text
  ```
- [ ] **c50_set_arciere** · Set dell'Orda · Arciere verde · Comune · arma: Arco mongolo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Mongol Empire, steppes, yurts, horse archers, no text
  ```
- [ ] **c50_set_ladro** · Set del Messaggero della steppa · Ladro giallo · Raro · arma: Lame da lancio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Mongol Empire, steppes, yurts, horse archers, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-51"></a>
## Cap. 51 · Filler 24 · Steppe e Xanadu

**Ambientazione:** steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind.
**Dalla bibbia:** recluta Sō Hayato, samurai solitario di Tsushima ♂ · boss Khutulun ♀ (sfidava a lotta i pretendenti)
**Tappe della mappa:** Praterie d'argento e padiglioni lontani → La disciplina silenziosa di Sō Hayato → Il valore della sfida leale → Le corde del campo di prova → Khutulun, la lottatrice della presa immobile.

### Scenario
- [ ] **c51_bg** · sfondo di battaglia
  ```
  steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c51_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c51_mob0** · sprite di battaglia · **Samurai di Tsushima**
  ```
  Tsushima samurai, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind
  ```
- [ ] **c51_mob0_carta** · carta del Bestiario · Samurai di Tsushima
  ```
  Tsushima samurai, fantasy creature card illustration, steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c51_mob1** · sprite di battaglia · **Guardia di Xanadu**
  ```
  Xanadu palace guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind
  ```
- [ ] **c51_mob1_carta** · carta del Bestiario · Guardia di Xanadu
  ```
  Xanadu palace guard, fantasy creature card illustration, steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c51_mob2** · sprite di battaglia · **Lottatrice mongola**
  ```
  Mongol wrestler, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind
  ```
- [ ] **c51_mob2_carta** · carta del Bestiario · Lottatrice mongola
  ```
  Mongol wrestler, fantasy creature card illustration, steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c51_mob3** · sprite di battaglia · **Spirito del vento**
  ```
  kamikaze wind spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind
  ```
- [ ] **c51_mob3_carta** · carta del Bestiario · Spirito del vento
  ```
  kamikaze wind spirit, fantasy creature card illustration, steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Khutulun
- [ ] **c51_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Khutulun, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c51_boss_sprite** · sprite di battaglia
  ```
  Khutulun, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Sō Hayato (Arciere verde, Oro, abilità «Vento divino»)
- [ ] **c51_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Sō Hayato, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c51_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Sō Hayato, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c51_recluta_suprema** · Mossa Suprema: «Vento divino»
  ```
  Sō Hayato, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c51_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Sō Hayato, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c51_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Sō Hayato, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c51_set_guerriero** · Set di Tsushima · Guerriero rosso · Leggendario · arma: Tachi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, no text
  ```
- [ ] **c51_set_mago** · Set di Xanadu · Mago blu · Comune · arma: Sfera della cupola
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, no text
  ```
- [ ] **c51_set_arciere** · Set del Vento divino · Arciere verde · Raro · arma: Yumi della tempesta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, no text
  ```
- [ ] **c51_set_ladro** · Set del Palazzo di bambù · Ladro giallo · Epico · arma: Tantō
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: steppes and Xanadu, Kublai palace, Tsushima samurai, divine wind, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-52"></a>
## Cap. 52 · Epoca 25 · Peste Nera

**Ambientazione:** Black Death in Italy, Siena and Florence, plague doctors, empty streets.
**Note dalla bibbia:** Il «collezionista di storie»
**Tappe della mappa:** Strade quiete e finestre socchiuse → La parola viva di Caterina da Siena → Il «collezionista di storie» e il Collezionista delle teche → Le stanze del rifugio appartato → L'eco tra le arcate del cortile → L'ultima soglia verso la sala dei racconti → Giovanni Boccaccio, il collezionista delle storie immobili.

### Scenario
- [ ] **c52_bg** · sfondo di battaglia
  ```
  Black Death in Italy, Siena and Florence, plague doctors, empty streets, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c52_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Black Death in Italy, Siena and Florence, plague doctors, empty streets, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c52_mob0** · sprite di battaglia · **Medico della peste**
  ```
  plague doctor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets
  ```
- [ ] **c52_mob0_carta** · carta del Bestiario · Medico della peste
  ```
  plague doctor, fantasy creature card illustration, Black Death in Italy, Siena and Florence, plague doctors, empty streets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c52_mob1** · sprite di battaglia · **Ratto gigante**
  ```
  giant plague rat, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets
  ```
- [ ] **c52_mob1_carta** · carta del Bestiario · Ratto gigante
  ```
  giant plague rat, fantasy creature card illustration, Black Death in Italy, Siena and Florence, plague doctors, empty streets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c52_mob2** · sprite di battaglia · **Flagellante**
  ```
  flagellant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets
  ```
- [ ] **c52_mob2_carta** · carta del Bestiario · Flagellante
  ```
  flagellant, fantasy creature card illustration, Black Death in Italy, Siena and Florence, plague doctors, empty streets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c52_mob3** · sprite di battaglia · **Mercenario di ventura**
  ```
  condottiero mercenary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets
  ```
- [ ] **c52_mob3_carta** · carta del Bestiario · Mercenario di ventura
  ```
  condottiero mercenary, fantasy creature card illustration, Black Death in Italy, Siena and Florence, plague doctors, empty streets in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Giovanni Boccaccio
- [ ] **c52_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Giovanni Boccaccio, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c52_boss_sprite** · sprite di battaglia
  ```
  Giovanni Boccaccio, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Caterina da Siena (Mago blu, Oro, abilità «Lettere di fuoco»)
- [ ] **c52_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Caterina da Siena, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c52_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Caterina da Siena, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c52_recluta_suprema** · Mossa Suprema: «Lettere di fuoco»
  ```
  Caterina da Siena, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c52_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Caterina da Siena, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c52_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Caterina da Siena, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Black Death in Italy, Siena and Florence, plague doctors, empty streets, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c52_set_guerriero** · Set della Compagnia di ventura · Guerriero rosso · Comune · arma: Mazza ferrata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets, no text
  ```
- [ ] **c52_set_mago** · Set della Mistica di Siena · Mago blu · Raro · arma: Breviario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets, no text
  ```
- [ ] **c52_set_arciere** · Set del Medico della peste · Arciere verde · Epico · arma: Balestra del lazzaretto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets, no text
  ```
- [ ] **c52_set_ladro** · Set del Becchino · Ladro giallo · Leggendario · arma: Falcetto del becchino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Black Death in Italy, Siena and Florence, plague doctors, empty streets, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-53"></a>
## Cap. 53 · Filler 25 · Plague Gothic

**Ambientazione:** plague gothic, danse macabre, ravens, chess with Death.
**Dalla bibbia:** recluta Albane de Roche, in fuga con la fionda ♀ · boss Sire Anselmo, cavaliere che gioca a scacchi con la Morte ♂
**Tappe della mappa:** Guglie nella nebbia e lanterne d'ambra → L'agilità di Albane de Roche con la fionda → Oltre la scacchiera immobile → Le cancellate del chiostro gotico → Sire Anselmo, il cavaliere della scacchiera immobile.

### Scenario
- [ ] **c53_bg** · sfondo di battaglia
  ```
  plague gothic, danse macabre, ravens, chess with Death, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c53_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, plague gothic, danse macabre, ravens, chess with Death, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c53_mob0** · sprite di battaglia · **Scheletro danzante**
  ```
  dancing skeleton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: plague gothic, danse macabre, ravens, chess with Death
  ```
- [ ] **c53_mob0_carta** · carta del Bestiario · Scheletro danzante
  ```
  dancing skeleton, fantasy creature card illustration, plague gothic, danse macabre, ravens, chess with Death in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c53_mob1** · sprite di battaglia · **Corvo nero**
  ```
  giant raven, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: plague gothic, danse macabre, ravens, chess with Death
  ```
- [ ] **c53_mob1_carta** · carta del Bestiario · Corvo nero
  ```
  giant raven, fantasy creature card illustration, plague gothic, danse macabre, ravens, chess with Death in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c53_mob2** · sprite di battaglia · **Cavaliere della morte**
  ```
  death knight, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: plague gothic, danse macabre, ravens, chess with Death
  ```
- [ ] **c53_mob2_carta** · carta del Bestiario · Cavaliere della morte
  ```
  death knight, fantasy creature card illustration, plague gothic, danse macabre, ravens, chess with Death in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c53_mob3** · sprite di battaglia · **Pedone di scacchi**
  ```
  living chess pawn, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: plague gothic, danse macabre, ravens, chess with Death
  ```
- [ ] **c53_mob3_carta** · carta del Bestiario · Pedone di scacchi
  ```
  living chess pawn, fantasy creature card illustration, plague gothic, danse macabre, ravens, chess with Death in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Sire Anselmo
- [ ] **c53_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Sire Anselmo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: plague gothic, danse macabre, ravens, chess with Death, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c53_boss_sprite** · sprite di battaglia
  ```
  Sire Anselmo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: plague gothic, danse macabre, ravens, chess with Death, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Albane de Roche (Arciere verde, Oro, abilità «Fionda di Roche»)
- [ ] **c53_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Albane de Roche, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: plague gothic, danse macabre, ravens, chess with Death, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c53_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Albane de Roche, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: plague gothic, danse macabre, ravens, chess with Death, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c53_recluta_suprema** · Mossa Suprema: «Fionda di Roche»
  ```
  Albane de Roche, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: plague gothic, danse macabre, ravens, chess with Death, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c53_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Albane de Roche, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: plague gothic, danse macabre, ravens, chess with Death, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c53_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Albane de Roche, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: plague gothic, danse macabre, ravens, chess with Death, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c53_set_guerriero** · Set della Danza macabra · Guerriero rosso · Raro · arma: Falce macabra
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: plague gothic, danse macabre, ravens, chess with Death, no text
  ```
- [ ] **c53_set_mago** · Set della Badessa nera · Mago blu · Epico · arma: Lanterna dei morti
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: plague gothic, danse macabre, ravens, chess with Death, no text
  ```
- [ ] **c53_set_arciere** · Set del Cacciatore di topi · Arciere verde · Leggendario · arma: Balestra a dardi d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: plague gothic, danse macabre, ravens, chess with Death, no text
  ```
- [ ] **c53_set_ladro** · Set del Mantello di corvo · Ladro giallo · Comune · arma: Artigli di corvo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: plague gothic, danse macabre, ravens, chess with Death, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-54"></a>
## Cap. 54 · Epoca 26 · Rinascimento

**Ambientazione:** Italian Renaissance, Florence, Leonardo's workshop, Milan court.
**Note dalla bibbia:** Grande collezionista: in pieno tema
**Tappe della mappa:** Logge del rinascimento e cortili luminosi → Lo sguardo curioso di Leonardo da Vinci → Collezionare per mostrare o per sottrarre al tempo → Le stanze dello studiolo → L'eco tra i busti di marmo → La galleria delle meraviglie → Isabella d'Este, la collezionista dello scrigno immobile.

### Scenario
- [ ] **c54_bg** · sfondo di battaglia
  ```
  Italian Renaissance, Florence, Leonardo's workshop, Milan court, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c54_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Italian Renaissance, Florence, Leonardo's workshop, Milan court, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c54_mob0** · sprite di battaglia · **Macchina di Leonardo**
  ```
  Leonardo war machine, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court
  ```
- [ ] **c54_mob0_carta** · carta del Bestiario · Macchina di Leonardo
  ```
  Leonardo war machine, fantasy creature card illustration, Italian Renaissance, Florence, Leonardo's workshop, Milan court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c54_mob1** · sprite di battaglia · **Spadaccino dei Pazzi**
  ```
  Pazzi conspirator, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court
  ```
- [ ] **c54_mob1_carta** · carta del Bestiario · Spadaccino dei Pazzi
  ```
  Pazzi conspirator, fantasy creature card illustration, Italian Renaissance, Florence, Leonardo's workshop, Milan court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c54_mob2** · sprite di battaglia · **Lanzo svizzero**
  ```
  Swiss pikeman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court
  ```
- [ ] **c54_mob2_carta** · carta del Bestiario · Lanzo svizzero
  ```
  Swiss pikeman, fantasy creature card illustration, Italian Renaissance, Florence, Leonardo's workshop, Milan court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c54_mob3** · sprite di battaglia · **Automa di bottega**
  ```
  workshop automaton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court
  ```
- [ ] **c54_mob3_carta** · carta del Bestiario · Automa di bottega
  ```
  workshop automaton, fantasy creature card illustration, Italian Renaissance, Florence, Leonardo's workshop, Milan court in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Isabella d'Este
- [ ] **c54_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Isabella d'Este, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c54_boss_sprite** · sprite di battaglia
  ```
  Isabella d'Este, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Leonardo da Vinci (Arciere verde, Oro, abilità «Macchine da guerra»)
- [ ] **c54_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Leonardo da Vinci, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c54_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Leonardo da Vinci, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c54_recluta_suprema** · Mossa Suprema: «Macchine da guerra»
  ```
  Leonardo da Vinci, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c54_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Leonardo da Vinci, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c54_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Leonardo da Vinci, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Renaissance, Florence, Leonardo's workshop, Milan court, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c54_set_guerriero** · Set del Condottiero · Guerriero rosso · Epico · arma: Spada del condottiero
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court, no text
  ```
- [ ] **c54_set_mago** · Set della Bottega · Mago blu · Leggendario · arma: Codice di macchine
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court, no text
  ```
- [ ] **c54_set_arciere** · Set del Balestriere fiorentino · Arciere verde · Comune · arma: Balestra a manovella
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court, no text
  ```
- [ ] **c54_set_ladro** · Set della Congiura dei Pazzi · Ladro giallo · Raro · arma: Stiletto dei Pazzi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Italian Renaissance, Florence, Leonardo's workshop, Milan court, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-55"></a>
## Cap. 55 · Filler 26 · Rinascimento clockpunk

**Ambientazione:** clockpunk Renaissance, brass automata, ornithopters, Florence rooftops.
**Dalla bibbia:** recluta Tancredi Vallombrosa, spadaccino fiorentino ♂ · boss Caterina Sforza, la «tigre di Forlì» ♀
**Tappe della mappa:** Ingranaggi d'ottone e vicoli d'orologeria → La scherma agile di Tancredi Vallombrosa → Il limite tra fierezza e gabbia → Le paratie a molla della torre → Caterina Sforza, la tigre del meccanismo immobile.

### Scenario
- [ ] **c55_bg** · sfondo di battaglia
  ```
  clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c55_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c55_mob0** · sprite di battaglia · **Automa d'ottone**
  ```
  brass clockwork soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops
  ```
- [ ] **c55_mob0_carta** · carta del Bestiario · Automa d'ottone
  ```
  brass clockwork soldier, fantasy creature card illustration, clockpunk Renaissance, brass automata, ornithopters, Florence rooftops in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c55_mob1** · sprite di battaglia · **Ornitottero**
  ```
  ornithopter, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops
  ```
- [ ] **c55_mob1_carta** · carta del Bestiario · Ornitottero
  ```
  ornithopter, fantasy creature card illustration, clockpunk Renaissance, brass automata, ornithopters, Florence rooftops in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c55_mob2** · sprite di battaglia · **Spadaccino a molla**
  ```
  clockwork duelist, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops
  ```
- [ ] **c55_mob2_carta** · carta del Bestiario · Spadaccino a molla
  ```
  clockwork duelist, fantasy creature card illustration, clockpunk Renaissance, brass automata, ornithopters, Florence rooftops in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c55_mob3** · sprite di battaglia · **Leone meccanico**
  ```
  mechanical lion, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops
  ```
- [ ] **c55_mob3_carta** · carta del Bestiario · Leone meccanico
  ```
  mechanical lion, fantasy creature card illustration, clockpunk Renaissance, brass automata, ornithopters, Florence rooftops in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Caterina Sforza
- [ ] **c55_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Caterina Sforza, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c55_boss_sprite** · sprite di battaglia
  ```
  Caterina Sforza, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Tancredi Vallombrosa (Arciere verde, Oro, abilità «Balestra a ripetizione»)
- [ ] **c55_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Tancredi Vallombrosa, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c55_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Tancredi Vallombrosa, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c55_recluta_suprema** · Mossa Suprema: «Balestra a ripetizione»
  ```
  Tancredi Vallombrosa, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c55_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Tancredi Vallombrosa, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c55_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Tancredi Vallombrosa, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c55_set_guerriero** · Set dell'Automa da guerra · Guerriero rosso · Leggendario · arma: Martello a molla
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, no text
  ```
- [ ] **c55_set_mago** · Set dell'Ornitottero · Mago blu · Comune · arma: Sfera a ingranaggi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, no text
  ```
- [ ] **c55_set_arciere** · Set dell'Arciere a orologeria · Arciere verde · Raro · arma: Balestra a ripetizione
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, no text
  ```
- [ ] **c55_set_ladro** · Set della Maschera d'ottone · Ladro giallo · Epico · arma: Lame a scatto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: clockpunk Renaissance, brass automata, ornithopters, Florence rooftops, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-56"></a>
## Cap. 56 · Epoca 27 · Caduta di Costantinopoli

**Ambientazione:** fall of Constantinople 1453, Theodosian walls, great cannons.
**Tappe della mappa:** Mura antiche e brezza sul Corno d'Oro → La lucidità diplomatica di Mara Branković → Oltre l'orgoglio della conquista → Le torri e il fossato interno → L'eco tra le pietre del bastione → La soglia del comando avanzato → Maometto II, il conquistatore della brama immobile.

### Scenario
- [ ] **c56_bg** · sfondo di battaglia
  ```
  fall of Constantinople 1453, Theodosian walls, great cannons, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c56_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, fall of Constantinople 1453, Theodosian walls, great cannons, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c56_mob0** · sprite di battaglia · **Giannizzero**
  ```
  Janissary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of Constantinople 1453, Theodosian walls, great cannons
  ```
- [ ] **c56_mob0_carta** · carta del Bestiario · Giannizzero
  ```
  Janissary, fantasy creature card illustration, fall of Constantinople 1453, Theodosian walls, great cannons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c56_mob1** · sprite di battaglia · **Cannone vivente**
  ```
  living bombard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of Constantinople 1453, Theodosian walls, great cannons
  ```
- [ ] **c56_mob1_carta** · carta del Bestiario · Cannone vivente
  ```
  living bombard, fantasy creature card illustration, fall of Constantinople 1453, Theodosian walls, great cannons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c56_mob2** · sprite di battaglia · **Difensore bizantino**
  ```
  Byzantine wall defender, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of Constantinople 1453, Theodosian walls, great cannons
  ```
- [ ] **c56_mob2_carta** · carta del Bestiario · Difensore bizantino
  ```
  Byzantine wall defender, fantasy creature card illustration, fall of Constantinople 1453, Theodosian walls, great cannons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c56_mob3** · sprite di battaglia · **Spahi**
  ```
  Ottoman spahi cavalry, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of Constantinople 1453, Theodosian walls, great cannons
  ```
- [ ] **c56_mob3_carta** · carta del Bestiario · Spahi
  ```
  Ottoman spahi cavalry, fantasy creature card illustration, fall of Constantinople 1453, Theodosian walls, great cannons in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Maometto II
- [ ] **c56_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Maometto II, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of Constantinople 1453, Theodosian walls, great cannons, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c56_boss_sprite** · sprite di battaglia
  ```
  Maometto II, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of Constantinople 1453, Theodosian walls, great cannons, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Mara Branković (Ladro giallo, Oro, abilità «Diplomazia serba»)
- [ ] **c56_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Mara Branković, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of Constantinople 1453, Theodosian walls, great cannons, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c56_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Mara Branković, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of Constantinople 1453, Theodosian walls, great cannons, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c56_recluta_suprema** · Mossa Suprema: «Diplomazia serba»
  ```
  Mara Branković, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of Constantinople 1453, Theodosian walls, great cannons, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c56_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Mara Branković, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of Constantinople 1453, Theodosian walls, great cannons, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c56_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Mara Branković, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of Constantinople 1453, Theodosian walls, great cannons, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c56_set_guerriero** · Set dell'Ultimo Basileus · Guerriero rosso · Comune · arma: Spada di porpora
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: fall of Constantinople 1453, Theodosian walls, great cannons, no text
  ```
- [ ] **c56_set_mago** · Set della Principessa serba · Mago blu · Raro · arma: Icona d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: fall of Constantinople 1453, Theodosian walls, great cannons, no text
  ```
- [ ] **c56_set_arciere** · Set delle Mura di Teodosio · Arciere verde · Epico · arma: Arco delle mura
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: fall of Constantinople 1453, Theodosian walls, great cannons, no text
  ```
- [ ] **c56_set_ladro** · Set della Cisterna · Ladro giallo · Leggendario · arma: Pugnale della cisterna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: fall of Constantinople 1453, Theodosian walls, great cannons, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-57"></a>
## Cap. 57 · Filler 27 · Assedio ottomano

**Ambientazione:** Ottoman siege, Golden Horn chain, Genoese defenders.
**Dalla bibbia:** recluta Giovanni Giustiniani Longo ♂ · boss Anna Notaras ♀
**Tappe della mappa:** Terrapieni e bastioni sul mare → La tenacia di Giovanni Giustiniani Longo → Il peso di trattenere per paura → Le palizzate e la breccia costiera → Anna Notaras, la custode della casa immobile.

### Scenario
- [ ] **c57_bg** · sfondo di battaglia
  ```
  Ottoman siege, Golden Horn chain, Genoese defenders, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c57_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Ottoman siege, Golden Horn chain, Genoese defenders, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c57_mob0** · sprite di battaglia · **Bombardiere ottomano**
  ```
  Ottoman bombardier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Ottoman siege, Golden Horn chain, Genoese defenders
  ```
- [ ] **c57_mob0_carta** · carta del Bestiario · Bombardiere ottomano
  ```
  Ottoman bombardier, fantasy creature card illustration, Ottoman siege, Golden Horn chain, Genoese defenders in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c57_mob1** · sprite di battaglia · **Marinaio genovese**
  ```
  Genoese marine, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Ottoman siege, Golden Horn chain, Genoese defenders
  ```
- [ ] **c57_mob1_carta** · carta del Bestiario · Marinaio genovese
  ```
  Genoese marine, fantasy creature card illustration, Ottoman siege, Golden Horn chain, Genoese defenders in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c57_mob2** · sprite di battaglia · **Galea vivente**
  ```
  living galley prow, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Ottoman siege, Golden Horn chain, Genoese defenders
  ```
- [ ] **c57_mob2_carta** · carta del Bestiario · Galea vivente
  ```
  living galley prow, fantasy creature card illustration, Ottoman siege, Golden Horn chain, Genoese defenders in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c57_mob3** · sprite di battaglia · **Derviscio**
  ```
  whirling dervish, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Ottoman siege, Golden Horn chain, Genoese defenders
  ```
- [ ] **c57_mob3_carta** · carta del Bestiario · Derviscio
  ```
  whirling dervish, fantasy creature card illustration, Ottoman siege, Golden Horn chain, Genoese defenders in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Anna Notaras
- [ ] **c57_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Anna Notaras, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Ottoman siege, Golden Horn chain, Genoese defenders, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c57_boss_sprite** · sprite di battaglia
  ```
  Anna Notaras, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Ottoman siege, Golden Horn chain, Genoese defenders, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Giovanni Giustiniani Longo (Guerriero rosso, Oro, abilità «Ultime mura»)
- [ ] **c57_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Giovanni Giustiniani Longo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Ottoman siege, Golden Horn chain, Genoese defenders, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c57_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Giovanni Giustiniani Longo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Ottoman siege, Golden Horn chain, Genoese defenders, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c57_recluta_suprema** · Mossa Suprema: «Ultime mura»
  ```
  Giovanni Giustiniani Longo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Ottoman siege, Golden Horn chain, Genoese defenders, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c57_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Giovanni Giustiniani Longo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Ottoman siege, Golden Horn chain, Genoese defenders, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c57_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Giovanni Giustiniani Longo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Ottoman siege, Golden Horn chain, Genoese defenders, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c57_set_guerriero** · Set del Giannizzero · Guerriero rosso · Raro · arma: Yatağan
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Ottoman siege, Golden Horn chain, Genoese defenders, no text
  ```
- [ ] **c57_set_mago** · Set del Derviscio · Mago blu · Epico · arma: Sfera del derviscio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Ottoman siege, Golden Horn chain, Genoese defenders, no text
  ```
- [ ] **c57_set_arciere** · Set dei Difensori genovesi · Arciere verde · Leggendario · arma: Balestra della catena
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Ottoman siege, Golden Horn chain, Genoese defenders, no text
  ```
- [ ] **c57_set_ladro** · Set del Corno d'Oro · Ladro giallo · Comune · arma: Lame della catena
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Ottoman siege, Golden Horn chain, Genoese defenders, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-58"></a>
## Cap. 58 · Epoca 28 · Età delle Scoperte

**Ambientazione:** Age of Discovery, caravels, Atlantic ocean, Spanish court.
**Tappe della mappa:** Banchine sull'oceano e vele al vento → La rotta ostinata di Cristoforo Colombo → Il bagliore azzurro presso la bussola → Le caserme e le torri del porto → L'eco tra le pietre del faro → La terrazza verso il comando reale → Isabella di Castiglia, la custode della rotta immobile.

### Scenario
- [ ] **c58_bg** · sfondo di battaglia
  ```
  Age of Discovery, caravels, Atlantic ocean, Spanish court, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c58_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Age of Discovery, caravels, Atlantic ocean, Spanish court, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c58_mob0** · sprite di battaglia · **Marinaio ammutinato**
  ```
  mutinous sailor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court
  ```
- [ ] **c58_mob0_carta** · carta del Bestiario · Marinaio ammutinato
  ```
  mutinous sailor, fantasy creature card illustration, Age of Discovery, caravels, Atlantic ocean, Spanish court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c58_mob1** · sprite di battaglia · **Serpente di mare**
  ```
  sea serpent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court
  ```
- [ ] **c58_mob1_carta** · carta del Bestiario · Serpente di mare
  ```
  sea serpent, fantasy creature card illustration, Age of Discovery, caravels, Atlantic ocean, Spanish court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c58_mob2** · sprite di battaglia · **Conquistador**
  ```
  conquistador, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court
  ```
- [ ] **c58_mob2_carta** · carta del Bestiario · Conquistador
  ```
  conquistador, fantasy creature card illustration, Age of Discovery, caravels, Atlantic ocean, Spanish court in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c58_mob3** · sprite di battaglia · **Pappagallo gigante**
  ```
  giant parrot, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court
  ```
- [ ] **c58_mob3_carta** · carta del Bestiario · Pappagallo gigante
  ```
  giant parrot, fantasy creature card illustration, Age of Discovery, caravels, Atlantic ocean, Spanish court in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Isabella di Castiglia
- [ ] **c58_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Isabella di Castiglia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c58_boss_sprite** · sprite di battaglia
  ```
  Isabella di Castiglia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Cristoforo Colombo (Arciere verde, Oro, abilità «Terra in vista»)
- [ ] **c58_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Cristoforo Colombo, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c58_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Cristoforo Colombo, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c58_recluta_suprema** · Mossa Suprema: «Terra in vista»
  ```
  Cristoforo Colombo, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c58_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Cristoforo Colombo, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c58_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Cristoforo Colombo, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Age of Discovery, caravels, Atlantic ocean, Spanish court, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c58_set_guerriero** · Set del Capitano di caravella · Guerriero rosso · Epico · arma: Spada di Toledo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court, no text
  ```
- [ ] **c58_set_mago** · Set del Cartografo · Mago blu · Leggendario · arma: Mappamondo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court, no text
  ```
- [ ] **c58_set_arciere** · Set della Vedetta di coffa · Arciere verde · Comune · arma: Balestra di bordo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court, no text
  ```
- [ ] **c58_set_ladro** · Set del Mozzo clandestino · Ladro giallo · Raro · arma: Coltello da marinaio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Age of Discovery, caravels, Atlantic ocean, Spanish court, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-59"></a>
## Cap. 59 · Filler 28 · Mito dell'Eldorado

**Ambientazione:** El Dorado myth, golden city, jungle, lake Guatavita.
**Dalla bibbia:** recluta Ramiro Lestofante, avventuriero ♂ · boss Itzel, signora della città d'oro ♀
**Tappe della mappa:** Sentieri d'oro e foglie umide → L'astuzia leggera di Ramiro Lestofante → Il valore di ciò che non si ruba → I cancelli di pietra della città d'oro → Itzel, la signora del recinto dorato.

### Scenario
- [ ] **c59_bg** · sfondo di battaglia
  ```
  El Dorado myth, golden city, jungle, lake Guatavita, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c59_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, El Dorado myth, golden city, jungle, lake Guatavita, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c59_mob0** · sprite di battaglia · **Statua d'oro**
  ```
  golden statue guardian, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: El Dorado myth, golden city, jungle, lake Guatavita
  ```
- [ ] **c59_mob0_carta** · carta del Bestiario · Statua d'oro
  ```
  golden statue guardian, fantasy creature card illustration, El Dorado myth, golden city, jungle, lake Guatavita in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c59_mob1** · sprite di battaglia · **Giaguaro**
  ```
  jaguar, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: El Dorado myth, golden city, jungle, lake Guatavita
  ```
- [ ] **c59_mob1_carta** · carta del Bestiario · Giaguaro
  ```
  jaguar, fantasy creature card illustration, El Dorado myth, golden city, jungle, lake Guatavita in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c59_mob2** · sprite di battaglia · **Cercatore d'oro**
  ```
  gold-mad prospector, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: El Dorado myth, golden city, jungle, lake Guatavita
  ```
- [ ] **c59_mob2_carta** · carta del Bestiario · Cercatore d'oro
  ```
  gold-mad prospector, fantasy creature card illustration, El Dorado myth, golden city, jungle, lake Guatavita in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c59_mob3** · sprite di battaglia · **Serpente piumato**
  ```
  feathered serpent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: El Dorado myth, golden city, jungle, lake Guatavita
  ```
- [ ] **c59_mob3_carta** · carta del Bestiario · Serpente piumato
  ```
  feathered serpent, fantasy creature card illustration, El Dorado myth, golden city, jungle, lake Guatavita in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Itzel
- [ ] **c59_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Itzel, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: El Dorado myth, golden city, jungle, lake Guatavita, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c59_boss_sprite** · sprite di battaglia
  ```
  Itzel, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: El Dorado myth, golden city, jungle, lake Guatavita, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ramiro Lestofante (Ladro giallo, Oro, abilità «Oro falso»)
- [ ] **c59_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ramiro Lestofante, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: El Dorado myth, golden city, jungle, lake Guatavita, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c59_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ramiro Lestofante, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: El Dorado myth, golden city, jungle, lake Guatavita, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c59_recluta_suprema** · Mossa Suprema: «Oro falso»
  ```
  Ramiro Lestofante, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: El Dorado myth, golden city, jungle, lake Guatavita, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c59_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ramiro Lestofante, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: El Dorado myth, golden city, jungle, lake Guatavita, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c59_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ramiro Lestofante, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: El Dorado myth, golden city, jungle, lake Guatavita, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c59_set_guerriero** · Set del Conquistador dorato · Guerriero rosso · Leggendario · arma: Spada dorata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: El Dorado myth, golden city, jungle, lake Guatavita, no text
  ```
- [ ] **c59_set_mago** · Set del Lago Guatavita · Mago blu · Comune · arma: Sfera d'oro muisca
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: El Dorado myth, golden city, jungle, lake Guatavita, no text
  ```
- [ ] **c59_set_arciere** · Set della Giungla · Arciere verde · Raro · arma: Cerbottana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: El Dorado myth, golden city, jungle, lake Guatavita, no text
  ```
- [ ] **c59_set_ladro** · Set del Lestofante · Ladro giallo · Epico · arma: Pugnale del truffatore
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: El Dorado myth, golden city, jungle, lake Guatavita, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-60"></a>
## Cap. 60 · Epoca 29 · Conquista delle Americhe

**Ambientazione:** conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors.
**Tappe della mappa:** Altipiani e sentieri d'alta quota → La scelta difficile di La Malinche → Il peso di chi deve tradurre e scegliere → Le trincee sul passo roccioso → L'eco tra le pietre del valico → La soglia verso il comando sull'altipiano → Hernán Cortés, il conquistatore del dominio immobile.

### Scenario
- [ ] **c60_bg** · sfondo di battaglia
  ```
  conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c60_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c60_mob0** · sprite di battaglia · **Guerriero giaguaro**
  ```
  Aztec jaguar warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors
  ```
- [ ] **c60_mob0_carta** · carta del Bestiario · Guerriero giaguaro
  ```
  Aztec jaguar warrior, fantasy creature card illustration, conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c60_mob1** · sprite di battaglia · **Guerriero aquila**
  ```
  Aztec eagle warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors
  ```
- [ ] **c60_mob1_carta** · carta del Bestiario · Guerriero aquila
  ```
  Aztec eagle warrior, fantasy creature card illustration, conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c60_mob2** · sprite di battaglia · **Conquistador**
  ```
  Spanish conquistador, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors
  ```
- [ ] **c60_mob2_carta** · carta del Bestiario · Conquistador
  ```
  Spanish conquistador, fantasy creature card illustration, conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c60_mob3** · sprite di battaglia · **Sacerdote di ossidiana**
  ```
  obsidian priest, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors
  ```
- [ ] **c60_mob3_carta** · carta del Bestiario · Sacerdote di ossidiana
  ```
  obsidian priest, fantasy creature card illustration, conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hernán Cortés
- [ ] **c60_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hernán Cortés, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c60_boss_sprite** · sprite di battaglia
  ```
  Hernán Cortés, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · La Malinche (Ladro giallo, Oro, abilità «Lingua di due mondi»)
- [ ] **c60_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  La Malinche, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c60_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  La Malinche, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c60_recluta_suprema** · Mossa Suprema: «Lingua di due mondi»
  ```
  La Malinche, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c60_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  La Malinche, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c60_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  La Malinche, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c60_set_guerriero** · Set del Guerriero giaguaro · Guerriero rosso · Comune · arma: Macuahuitl
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, no text
  ```
- [ ] **c60_set_mago** · Set dell'Interprete · Mago blu · Raro · arma: Codice azteco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, no text
  ```
- [ ] **c60_set_arciere** · Set del Guerriero aquila · Arciere verde · Epico · arma: Atlatl
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, no text
  ```
- [ ] **c60_set_ladro** · Set di Tenochtitlan · Ladro giallo · Leggendario · arma: Lame d'ossidiana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: conquest of the Americas, Tenochtitlan, Aztec warriors, conquistadors, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-61"></a>
## Cap. 61 · Filler 29 · Imperi del sole

**Ambientazione:** sun empires of the Andes and jungle, Inca terraces, condors.
**Dalla bibbia:** recluta Nayeli, principessa guerriera ♀ · boss Kan, cacciatore della giungla ♂
**Tappe della mappa:** Terrazze di pietra e luce del sole → La fierezza di Nayeli, principessa guerriera → Il confine tra custodire e trattenere → I sentieri intrecciati della giungla → Kan, il cacciatore del perimetro immobile.

### Scenario
- [ ] **c61_bg** · sfondo di battaglia
  ```
  sun empires of the Andes and jungle, Inca terraces, condors, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c61_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, sun empires of the Andes and jungle, Inca terraces, condors, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c61_mob0** · sprite di battaglia · **Condor**
  ```
  Andean condor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sun empires of the Andes and jungle, Inca terraces, condors
  ```
- [ ] **c61_mob0_carta** · carta del Bestiario · Condor
  ```
  Andean condor, fantasy creature card illustration, sun empires of the Andes and jungle, Inca terraces, condors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c61_mob1** · sprite di battaglia · **Guerriero inca**
  ```
  Inca warrior with star mace, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sun empires of the Andes and jungle, Inca terraces, condors
  ```
- [ ] **c61_mob1_carta** · carta del Bestiario · Guerriero inca
  ```
  Inca warrior with star mace, fantasy creature card illustration, sun empires of the Andes and jungle, Inca terraces, condors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c61_mob2** · sprite di battaglia · **Cacciatore della giungla**
  ```
  jungle hunter with blowgun, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sun empires of the Andes and jungle, Inca terraces, condors
  ```
- [ ] **c61_mob2_carta** · carta del Bestiario · Cacciatore della giungla
  ```
  jungle hunter with blowgun, fantasy creature card illustration, sun empires of the Andes and jungle, Inca terraces, condors in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c61_mob3** · sprite di battaglia · **Lama da guerra**
  ```
  war llama, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: sun empires of the Andes and jungle, Inca terraces, condors
  ```
- [ ] **c61_mob3_carta** · carta del Bestiario · Lama da guerra
  ```
  war llama, fantasy creature card illustration, sun empires of the Andes and jungle, Inca terraces, condors in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Kan
- [ ] **c61_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Kan, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: sun empires of the Andes and jungle, Inca terraces, condors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c61_boss_sprite** · sprite di battaglia
  ```
  Kan, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: sun empires of the Andes and jungle, Inca terraces, condors, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Nayeli (Arciere verde, Oro, abilità «Raggio del sole»)
- [ ] **c61_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Nayeli, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sun empires of the Andes and jungle, Inca terraces, condors, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c61_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Nayeli, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sun empires of the Andes and jungle, Inca terraces, condors, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c61_recluta_suprema** · Mossa Suprema: «Raggio del sole»
  ```
  Nayeli, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sun empires of the Andes and jungle, Inca terraces, condors, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c61_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Nayeli, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sun empires of the Andes and jungle, Inca terraces, condors, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c61_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Nayeli, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: sun empires of the Andes and jungle, Inca terraces, condors, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c61_set_guerriero** · Set del Figlio del sole · Guerriero rosso · Raro · arma: Mazza a stella
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: sun empires of the Andes and jungle, Inca terraces, condors, no text
  ```
- [ ] **c61_set_mago** · Set della Sacerdotessa del sole · Mago blu · Epico · arma: Quipu magico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: sun empires of the Andes and jungle, Inca terraces, condors, no text
  ```
- [ ] **c61_set_arciere** · Set delle Ande · Arciere verde · Leggendario · arma: Fionda andina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: sun empires of the Andes and jungle, Inca terraces, condors, no text
  ```
- [ ] **c61_set_ladro** · Set del Condor · Ladro giallo · Comune · arma: Tumi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: sun empires of the Andes and jungle, Inca terraces, condors, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-62"></a>
## Cap. 62 · Epoca 30 · Riforma e Controriforma

**Ambientazione:** Reformation and Counter-Reformation, printing presses, Wittenberg.
**Note dalla bibbia:** Figura religiosa: stile sobrio
**Tappe della mappa:** Piazze di disputa e chiostri d'epoca → La concretezza di Katharina von Bora → La teca dei Custodi e il battito della boccetta azzurra → Le sale della disputa → L'eco tra le arcate del chiostro → La soglia verso la sala principale → Martin Lutero, il custode della tesi immobile.

### Scenario
- [ ] **c62_bg** · sfondo di battaglia
  ```
  Reformation and Counter-Reformation, printing presses, Wittenberg, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c62_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Reformation and Counter-Reformation, printing presses, Wittenberg, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c62_mob0** · sprite di battaglia · **Lanzichenecco**
  ```
  Landsknecht, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Reformation and Counter-Reformation, printing presses, Wittenberg
  ```
- [ ] **c62_mob0_carta** · carta del Bestiario · Lanzichenecco
  ```
  Landsknecht, fantasy creature card illustration, Reformation and Counter-Reformation, printing presses, Wittenberg in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c62_mob1** · sprite di battaglia · **Predicatore furioso**
  ```
  fiery preacher, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Reformation and Counter-Reformation, printing presses, Wittenberg
  ```
- [ ] **c62_mob1_carta** · carta del Bestiario · Predicatore furioso
  ```
  fiery preacher, fantasy creature card illustration, Reformation and Counter-Reformation, printing presses, Wittenberg in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c62_mob2** · sprite di battaglia · **Torchio da stampa vivente**
  ```
  living printing press, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Reformation and Counter-Reformation, printing presses, Wittenberg
  ```
- [ ] **c62_mob2_carta** · carta del Bestiario · Torchio da stampa vivente
  ```
  living printing press, fantasy creature card illustration, Reformation and Counter-Reformation, printing presses, Wittenberg in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c62_mob3** · sprite di battaglia · **Guardia del principe**
  ```
  prince's guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Reformation and Counter-Reformation, printing presses, Wittenberg
  ```
- [ ] **c62_mob3_carta** · carta del Bestiario · Guardia del principe
  ```
  prince's guard, fantasy creature card illustration, Reformation and Counter-Reformation, printing presses, Wittenberg in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Martin Lutero
- [ ] **c62_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Martin Lutero, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c62_boss_sprite** · sprite di battaglia
  ```
  Martin Lutero, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Katharina von Bora (Guerriero rosso, Oro, abilità «Tesi sulla porta»)
- [ ] **c62_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Katharina von Bora, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c62_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Katharina von Bora, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c62_recluta_suprema** · Mossa Suprema: «Tesi sulla porta»
  ```
  Katharina von Bora, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c62_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Katharina von Bora, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c62_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Katharina von Bora, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Reformation and Counter-Reformation, printing presses, Wittenberg, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c62_set_guerriero** · Set del Lanzichenecco · Guerriero rosso · Epico · arma: Spadone a due mani
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Reformation and Counter-Reformation, printing presses, Wittenberg, no text
  ```
- [ ] **c62_set_mago** · Set della Monaca fuggitiva · Mago blu · Leggendario · arma: Bibbia a stampa
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Reformation and Counter-Reformation, printing presses, Wittenberg, no text
  ```
- [ ] **c62_set_arciere** · Set dell'Archibugiere · Arciere verde · Comune · arma: Archibugio a miccia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Reformation and Counter-Reformation, printing presses, Wittenberg, no text
  ```
- [ ] **c62_set_ladro** · Set della Stamperia · Ladro giallo · Raro · arma: Taglierino da tipografo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Reformation and Counter-Reformation, printing presses, Wittenberg, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-63"></a>
## Cap. 63 · Filler 30 · Caccia alle streghe

**Ambientazione:** witch hunts, dark forest of Benevento, village trials.
**Dalla bibbia:** recluta Agnese, accusata di stregoneria ♀ · boss Dottor Faust ♂
**Tappe della mappa:** Vicoli bui e lanterne tremanti → Il coraggio di Agnese → Il prezzo del patto illimitato → I cancelli e i simboli dello studio → Dottor Faust, il prigioniero del patto immobile.

### Scenario
- [ ] **c63_bg** · sfondo di battaglia
  ```
  witch hunts, dark forest of Benevento, village trials, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c63_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, witch hunts, dark forest of Benevento, village trials, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c63_mob0** · sprite di battaglia · **Cacciatore di streghe**
  ```
  witch hunter, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: witch hunts, dark forest of Benevento, village trials
  ```
- [ ] **c63_mob0_carta** · carta del Bestiario · Cacciatore di streghe
  ```
  witch hunter, fantasy creature card illustration, witch hunts, dark forest of Benevento, village trials in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c63_mob1** · sprite di battaglia · **Gatto nero**
  ```
  black cat familiar, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: witch hunts, dark forest of Benevento, village trials
  ```
- [ ] **c63_mob1_carta** · carta del Bestiario · Gatto nero
  ```
  black cat familiar, fantasy creature card illustration, witch hunts, dark forest of Benevento, village trials in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c63_mob2** · sprite di battaglia · **Folla con forconi**
  ```
  pitchfork mob villager, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: witch hunts, dark forest of Benevento, village trials
  ```
- [ ] **c63_mob2_carta** · carta del Bestiario · Folla con forconi
  ```
  pitchfork mob villager, fantasy creature card illustration, witch hunts, dark forest of Benevento, village trials in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c63_mob3** · sprite di battaglia · **Demone di Faust**
  ```
  Faustian demon, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: witch hunts, dark forest of Benevento, village trials
  ```
- [ ] **c63_mob3_carta** · carta del Bestiario · Demone di Faust
  ```
  Faustian demon, fantasy creature card illustration, witch hunts, dark forest of Benevento, village trials in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Dottor Faust
- [ ] **c63_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Dottor Faust, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: witch hunts, dark forest of Benevento, village trials, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c63_boss_sprite** · sprite di battaglia
  ```
  Dottor Faust, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: witch hunts, dark forest of Benevento, village trials, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Agnese (Mago blu, Oro, abilità «Erbe di Benevento»)
- [ ] **c63_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Agnese, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: witch hunts, dark forest of Benevento, village trials, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c63_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Agnese, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: witch hunts, dark forest of Benevento, village trials, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c63_recluta_suprema** · Mossa Suprema: «Erbe di Benevento»
  ```
  Agnese, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: witch hunts, dark forest of Benevento, village trials, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c63_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Agnese, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: witch hunts, dark forest of Benevento, village trials, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c63_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Agnese, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: witch hunts, dark forest of Benevento, village trials, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c63_set_guerriero** · Set del Cacciatore di streghe · Guerriero rosso · Leggendario · arma: Spada dell'inquisitore
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: witch hunts, dark forest of Benevento, village trials, no text
  ```
- [ ] **c63_set_mago** · Set della Strega del bosco · Mago blu · Comune · arma: Sfera di erbe
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: witch hunts, dark forest of Benevento, village trials, no text
  ```
- [ ] **c63_set_arciere** · Set del Bosco di Benevento · Arciere verde · Raro · arma: Arco di noce
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: witch hunts, dark forest of Benevento, village trials, no text
  ```
- [ ] **c63_set_ladro** · Set della Notte delle streghe · Ladro giallo · Epico · arma: Spilloni da strega
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: witch hunts, dark forest of Benevento, village trials, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-64"></a>
## Cap. 64 · Epoca 31 · Rivoluzione Scientifica

**Ambientazione:** Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition.
**Note dalla bibbia:** Collezionista di insetti: in pieno tema
**Tappe della mappa:** Lenti d'ingrandimento e cortili d'osservazione → Il cielo aperto di Galileo Galilei → Metamorfosi e teca: la crepa di Lumen → Le tavole e le teche d'osservazione → L'eco tra gli strumenti d'ottone → L'ultima soglia verso l'osservatorio → Maria Sibylla Merian, la collezionista della forma immobile.

### Scenario
- [ ] **c64_bg** · sfondo di battaglia
  ```
  Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c64_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c64_mob0** · sprite di battaglia · **Inquisitore**
  ```
  inquisitor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition
  ```
- [ ] **c64_mob0_carta** · carta del Bestiario · Inquisitore
  ```
  inquisitor, fantasy creature card illustration, Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c64_mob1** · sprite di battaglia · **Automa planetario**
  ```
  planetary orrery golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition
  ```
- [ ] **c64_mob1_carta** · carta del Bestiario · Automa planetario
  ```
  planetary orrery golem, fantasy creature card illustration, Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c64_mob2** · sprite di battaglia · **Guardia medicea**
  ```
  Medici guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition
  ```
- [ ] **c64_mob2_carta** · carta del Bestiario · Guardia medicea
  ```
  Medici guard, fantasy creature card illustration, Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c64_mob3** · sprite di battaglia · **Insetto gigante**
  ```
  giant collector's beetle, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition
  ```
- [ ] **c64_mob3_carta** · carta del Bestiario · Insetto gigante
  ```
  giant collector's beetle, fantasy creature card illustration, Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Maria Sibylla Merian
- [ ] **c64_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Maria Sibylla Merian, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c64_boss_sprite** · sprite di battaglia
  ```
  Maria Sibylla Merian, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Galileo Galilei (Arciere verde, Oro, abilità «Eppur si muove»)
- [ ] **c64_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Galileo Galilei, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c64_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Galileo Galilei, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c64_recluta_suprema** · Mossa Suprema: «Eppur si muove»
  ```
  Galileo Galilei, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c64_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Galileo Galilei, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c64_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Galileo Galilei, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Altri personaggi che parlano
- [ ] **c64_orfeo** · ritratto (2 battute)
  ```
  Orfeo, Custode della Valle, from Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, half-body portrait, anime fantasy style, expressive face, soft background, portrait format 2:3, no text
  ```
- [ ] **c64_talia** · ritratto · facoltativo (1 battute)
  ```
  Talia, Custode della Valle, from Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, half-body portrait, anime fantasy style, expressive face, soft background, portrait format 2:3, no text
  ```

### Set di armature
- [ ] **c64_set_guerriero** · Set della Guardia medicea · Guerriero rosso · Comune · arma: Spada medicea
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, no text
  ```
- [ ] **c64_set_mago** · Set del Cannocchiale · Mago blu · Raro · arma: Cannocchiale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, no text
  ```
- [ ] **c64_set_arciere** · Set del Piano inclinato · Arciere verde · Epico · arma: Balestra a pendolo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, no text
  ```
- [ ] **c64_set_ladro** · Set dell'Indice · Ladro giallo · Leggendario · arma: Penna d'oca affilata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Scientific Revolution, Galileo's Pisa and Florence, telescopes, inquisition, no text
  ```

*Totale capitolo: 23 immagini da generare.*

---

<a id="cap-65"></a>
## Cap. 65 · Filler 31 · Clockpunk astronomico

**Ambientazione:** clockpunk astronomy, moon voyages, brass telescopes, cannonball flights.
**Dalla bibbia:** recluta Barone di Münchhausen ♂ · boss Margaret Cavendish, imperatrice del Mondo Sfavillante ♀
**Tappe della mappa:** Sfere d'ottone e terrazze celesti → L'ironia audace del Barone di Münchhausen → Il confine tra immaginazione e prigione → Le scale degli astrolabi → Margaret Cavendish, l'imperatrice del regno immobile.

### Scenario
- [ ] **c65_bg** · sfondo di battaglia
  ```
  clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c65_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c65_mob0** · sprite di battaglia · **Selenita**
  ```
  moon creature, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights
  ```
- [ ] **c65_mob0_carta** · carta del Bestiario · Selenita
  ```
  moon creature, fantasy creature card illustration, clockpunk astronomy, moon voyages, brass telescopes, cannonball flights in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c65_mob1** · sprite di battaglia · **Soldato a orologeria**
  ```
  clockwork soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights
  ```
- [ ] **c65_mob1_carta** · carta del Bestiario · Soldato a orologeria
  ```
  clockwork soldier, fantasy creature card illustration, clockpunk astronomy, moon voyages, brass telescopes, cannonball flights in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c65_mob2** · sprite di battaglia · **Cannoniere**
  ```
  cannoneer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights
  ```
- [ ] **c65_mob2_carta** · carta del Bestiario · Cannoniere
  ```
  cannoneer, fantasy creature card illustration, clockpunk astronomy, moon voyages, brass telescopes, cannonball flights in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c65_mob3** · sprite di battaglia · **Cometa vivente**
  ```
  living comet, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights
  ```
- [ ] **c65_mob3_carta** · carta del Bestiario · Cometa vivente
  ```
  living comet, fantasy creature card illustration, clockpunk astronomy, moon voyages, brass telescopes, cannonball flights in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Margaret Cavendish
- [ ] **c65_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Margaret Cavendish, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c65_boss_sprite** · sprite di battaglia
  ```
  Margaret Cavendish, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Barone di Münchhausen (Arciere verde, Oro, abilità «Palla di cannone»)
- [ ] **c65_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Barone di Münchhausen, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c65_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Barone di Münchhausen, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c65_recluta_suprema** · Mossa Suprema: «Palla di cannone»
  ```
  Barone di Münchhausen, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c65_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Barone di Münchhausen, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c65_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Barone di Münchhausen, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c65_set_guerriero** · Set della Palla di cannone · Guerriero rosso · Raro · arma: Cannone a mano
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, no text
  ```
- [ ] **c65_set_mago** · Set dell'Orrery · Mago blu · Epico · arma: Planetario tascabile
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, no text
  ```
- [ ] **c65_set_arciere** · Set della Luna · Arciere verde · Leggendario · arma: Arco lunare
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, no text
  ```
- [ ] **c65_set_ladro** · Set del Barone bugiardo · Ladro giallo · Comune · arma: Coltello del barone
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: clockpunk astronomy, moon voyages, brass telescopes, cannonball flights, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-66"></a>
## Cap. 66 · Epoca 32 · Giappone Edo

**Ambientazione:** Edo Japan, kabuki theatre, Tokugawa castles, samurai.
**Tappe della mappa:** Vie del teatro e portali di legno → La danza viva di Izumo no Okuni → L'ombra del patto e il racconto di Lumen → Le staccionate del presidio → L'eco tra i giardini di pietra → L'ultima soglia verso la sala del comando → Tokugawa Ieyasu, il custode dell'ordine immobile.

### Scenario
- [ ] **c66_bg** · sfondo di battaglia
  ```
  Edo Japan, kabuki theatre, Tokugawa castles, samurai, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c66_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Edo Japan, kabuki theatre, Tokugawa castles, samurai, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c66_mob0** · sprite di battaglia · **Ronin**
  ```
  ronin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai
  ```
- [ ] **c66_mob0_carta** · carta del Bestiario · Ronin
  ```
  ronin, fantasy creature card illustration, Edo Japan, kabuki theatre, Tokugawa castles, samurai in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c66_mob1** · sprite di battaglia · **Ninja**
  ```
  ninja, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai
  ```
- [ ] **c66_mob1_carta** · carta del Bestiario · Ninja
  ```
  ninja, fantasy creature card illustration, Edo Japan, kabuki theatre, Tokugawa castles, samurai in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c66_mob2** · sprite di battaglia · **Samurai Tokugawa**
  ```
  Tokugawa samurai, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai
  ```
- [ ] **c66_mob2_carta** · carta del Bestiario · Samurai Tokugawa
  ```
  Tokugawa samurai, fantasy creature card illustration, Edo Japan, kabuki theatre, Tokugawa castles, samurai in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c66_mob3** · sprite di battaglia · **Attore kabuki**
  ```
  kabuki actor warrior, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai
  ```
- [ ] **c66_mob3_carta** · carta del Bestiario · Attore kabuki
  ```
  kabuki actor warrior, fantasy creature card illustration, Edo Japan, kabuki theatre, Tokugawa castles, samurai in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Tokugawa Ieyasu
- [ ] **c66_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Tokugawa Ieyasu, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c66_boss_sprite** · sprite di battaglia
  ```
  Tokugawa Ieyasu, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Izumo no Okuni (Ladro giallo, Oro, abilità «Danza kabuki»)
- [ ] **c66_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Izumo no Okuni, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c66_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Izumo no Okuni, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c66_recluta_suprema** · Mossa Suprema: «Danza kabuki»
  ```
  Izumo no Okuni, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c66_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Izumo no Okuni, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c66_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Izumo no Okuni, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Edo Japan, kabuki theatre, Tokugawa castles, samurai, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c66_set_guerriero** · Set del Samurai · Guerriero rosso · Epico · arma: Katana
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai, no text
  ```
- [ ] **c66_set_mago** · Set del Kabuki · Mago blu · Leggendario · arma: Ventaglio del kabuki
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai, no text
  ```
- [ ] **c66_set_arciere** · Set del Kyūdō · Arciere verde · Comune · arma: Yumi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai, no text
  ```
- [ ] **c66_set_ladro** · Set del Ninja di Iga · Ladro giallo · Raro · arma: Shuriken
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Edo Japan, kabuki theatre, Tokugawa castles, samurai, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-67"></a>
## Cap. 67 · Filler 32 · Edo e yōkai

**Ambientazione:** Edo yōkai folklore, haunted temples, lanterns.
**Dalla bibbia:** recluta Hotaru, sacerdotessa arciera ♀ · boss Miyamoto Musashi ♂
**Tappe della mappa:** Boschi di cedri e lanterne nella nebbia → La mira ferma di Hotaru, sacerdotessa arciera → Il peso di proteggere chi cammina con noi → Le torri di legno sul crinale → Miyamoto Musashi, il duellante della lama immobile (Morte di Hotaru).

### Scenario
- [ ] **c67_bg** · sfondo di battaglia
  ```
  Edo yōkai folklore, haunted temples, lanterns, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c67_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Edo yōkai folklore, haunted temples, lanterns, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c67_mob0** · sprite di battaglia · **Kappa**
  ```
  kappa, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo yōkai folklore, haunted temples, lanterns
  ```
- [ ] **c67_mob0_carta** · carta del Bestiario · Kappa
  ```
  kappa, fantasy creature card illustration, Edo yōkai folklore, haunted temples, lanterns in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c67_mob1** · sprite di battaglia · **Oni**
  ```
  red oni, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo yōkai folklore, haunted temples, lanterns
  ```
- [ ] **c67_mob1_carta** · carta del Bestiario · Oni
  ```
  red oni, fantasy creature card illustration, Edo yōkai folklore, haunted temples, lanterns in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c67_mob2** · sprite di battaglia · **Lanterna stregata**
  ```
  chochin obake lantern, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo yōkai folklore, haunted temples, lanterns
  ```
- [ ] **c67_mob2_carta** · carta del Bestiario · Lanterna stregata
  ```
  chochin obake lantern, fantasy creature card illustration, Edo yōkai folklore, haunted temples, lanterns in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c67_mob3** · sprite di battaglia · **Tengu**
  ```
  tengu, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Edo yōkai folklore, haunted temples, lanterns
  ```
- [ ] **c67_mob3_carta** · carta del Bestiario · Tengu
  ```
  tengu, fantasy creature card illustration, Edo yōkai folklore, haunted temples, lanterns in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Miyamoto Musashi
- [ ] **c67_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Miyamoto Musashi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Edo yōkai folklore, haunted temples, lanterns, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c67_boss_sprite** · sprite di battaglia
  ```
  Miyamoto Musashi, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Edo yōkai folklore, haunted temples, lanterns, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Altri personaggi che parlano
- [ ] **c67_hotaru** · ritratto (7 battute)
  ```
  Hotaru, from Edo yōkai folklore, haunted temples, lanterns, half-body portrait, anime fantasy style, expressive face, soft background, portrait format 2:3, no text
  ```

### Set di armature
- [ ] **c67_set_guerriero** · Set dell'Oni · Guerriero rosso · Leggendario · arma: Kanabō
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Edo yōkai folklore, haunted temples, lanterns, no text
  ```
- [ ] **c67_set_mago** · Set della Kitsune · Mago blu · Comune · arma: Sfera di volpe
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Edo yōkai folklore, haunted temples, lanterns, no text
  ```
- [ ] **c67_set_arciere** · Set del Tengu · Arciere verde · Raro · arma: Arco del tengu
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Edo yōkai folklore, haunted temples, lanterns, no text
  ```
- [ ] **c67_set_ladro** · Set del Kappa · Ladro giallo · Epico · arma: Kunai
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Edo yōkai folklore, haunted temples, lanterns, no text
  ```

*Totale capitolo: 17 immagini da generare.*

---

<a id="cap-68"></a>
## Cap. 68 · Epoca 33 · Guerra dei Trent'anni

**Ambientazione:** Thirty Years' War, Richelieu's France, musketeers, battlefields.
**Tappe della mappa:** Strade battute e cancellerie d'epoca → Il calcolo politico del Cardinale Richelieu → Il peso di ciò che resta non detto → I cancelli della cancelleria → L'eco tra i marmi della galleria → L'ultima soglia verso la sala del trono → Cristina di Svezia, la sovrana del trono immobile.

### Scenario
- [ ] **c68_bg** · sfondo di battaglia
  ```
  Thirty Years' War, Richelieu's France, musketeers, battlefields, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c68_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Thirty Years' War, Richelieu's France, musketeers, battlefields, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c68_mob0** · sprite di battaglia · **Moschettiere**
  ```
  musketeer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields
  ```
- [ ] **c68_mob0_carta** · carta del Bestiario · Moschettiere
  ```
  musketeer, fantasy creature card illustration, Thirty Years' War, Richelieu's France, musketeers, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c68_mob1** · sprite di battaglia · **Corazziere**
  ```
  cuirassier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields
  ```
- [ ] **c68_mob1_carta** · carta del Bestiario · Corazziere
  ```
  cuirassier, fantasy creature card illustration, Thirty Years' War, Richelieu's France, musketeers, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c68_mob2** · sprite di battaglia · **Picchiere**
  ```
  pikeman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields
  ```
- [ ] **c68_mob2_carta** · carta del Bestiario · Picchiere
  ```
  pikeman, fantasy creature card illustration, Thirty Years' War, Richelieu's France, musketeers, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c68_mob3** · sprite di battaglia · **Spia del cardinale**
  ```
  cardinal's spy, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields
  ```
- [ ] **c68_mob3_carta** · carta del Bestiario · Spia del cardinale
  ```
  cardinal's spy, fantasy creature card illustration, Thirty Years' War, Richelieu's France, musketeers, battlefields in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Cristina di Svezia
- [ ] **c68_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Cristina di Svezia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c68_boss_sprite** · sprite di battaglia
  ```
  Cristina di Svezia, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Cardinale Richelieu (Ladro giallo, Oro, abilità «Ragion di Stato»)
- [ ] **c68_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Cardinale Richelieu, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c68_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Cardinale Richelieu, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c68_recluta_suprema** · Mossa Suprema: «Ragion di Stato»
  ```
  Cardinale Richelieu, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c68_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Cardinale Richelieu, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c68_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Cardinale Richelieu, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War, Richelieu's France, musketeers, battlefields, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c68_set_guerriero** · Set del Corazziere · Guerriero rosso · Comune · arma: Spada da cavalleria
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields, no text
  ```
- [ ] **c68_set_mago** · Set dell'Eminenza rossa · Mago blu · Raro · arma: Breviario del cardinale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields, no text
  ```
- [ ] **c68_set_arciere** · Set del Moschettiere svedese · Arciere verde · Epico · arma: Moschetto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields, no text
  ```
- [ ] **c68_set_ladro** · Set della Ragion di Stato · Ladro giallo · Leggendario · arma: Pugnale del sicario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Thirty Years' War, Richelieu's France, musketeers, battlefields, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-69"></a>
## Cap. 69 · Filler 33 · Guerra dei Trent'anni

**Ambientazione:** Thirty Years' War picaresque, burned villages, camp followers, golem.
**Dalla bibbia:** recluta Simplicius Simplicissimus ♂ · boss Mamma Pagnotta, vivandiera (+ il Golem) ♀
**Tappe della mappa:** Carri di rifornimento e fango del campo → L'ingenuità acuta di Simplicius Simplicissimus → Il Golem e la cura che si fa stretta → Le barriere intorno ai magazzini → Mamma Pagnotta e il Golem del recinto immobile.

### Scenario
- [ ] **c69_bg** · sfondo di battaglia
  ```
  Thirty Years' War picaresque, burned villages, camp followers, golem, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c69_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Thirty Years' War picaresque, burned villages, camp followers, golem, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c69_mob0** · sprite di battaglia · **Mercenario**
  ```
  mercenary soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War picaresque, burned villages, camp followers, golem
  ```
- [ ] **c69_mob0_carta** · carta del Bestiario · Mercenario
  ```
  mercenary soldier, fantasy creature card illustration, Thirty Years' War picaresque, burned villages, camp followers, golem in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c69_mob1** · sprite di battaglia · **Golem d'argilla**
  ```
  clay golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War picaresque, burned villages, camp followers, golem
  ```
- [ ] **c69_mob1_carta** · carta del Bestiario · Golem d'argilla
  ```
  clay golem, fantasy creature card illustration, Thirty Years' War picaresque, burned villages, camp followers, golem in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c69_mob2** · sprite di battaglia · **Lupo affamato**
  ```
  starving wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War picaresque, burned villages, camp followers, golem
  ```
- [ ] **c69_mob2_carta** · carta del Bestiario · Lupo affamato
  ```
  starving wolf, fantasy creature card illustration, Thirty Years' War picaresque, burned villages, camp followers, golem in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c69_mob3** · sprite di battaglia · **Saccheggiatore**
  ```
  looter, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Thirty Years' War picaresque, burned villages, camp followers, golem
  ```
- [ ] **c69_mob3_carta** · carta del Bestiario · Saccheggiatore
  ```
  looter, fantasy creature card illustration, Thirty Years' War picaresque, burned villages, camp followers, golem in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Mamma Pagnotta
- [ ] **c69_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Mamma Pagnotta, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c69_boss_sprite** · sprite di battaglia
  ```
  Mamma Pagnotta, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Simplicius Simplicissimus (Ladro giallo, Oro, abilità «Fortuna del picaro»)
- [ ] **c69_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Simplicius Simplicissimus, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c69_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Simplicius Simplicissimus, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c69_recluta_suprema** · Mossa Suprema: «Fortuna del picaro»
  ```
  Simplicius Simplicissimus, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c69_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Simplicius Simplicissimus, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c69_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Simplicius Simplicissimus, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Thirty Years' War picaresque, burned villages, camp followers, golem, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c69_set_guerriero** · Set del Soldato di ventura · Guerriero rosso · Raro · arma: Alabarda
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Thirty Years' War picaresque, burned villages, camp followers, golem, no text
  ```
- [ ] **c69_set_mago** · Set dell'Eremita · Mago blu · Epico · arma: Bastone dell'eremita
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Thirty Years' War picaresque, burned villages, camp followers, golem, no text
  ```
- [ ] **c69_set_arciere** · Set del Cacciatore di Soest · Arciere verde · Leggendario · arma: Archibugio a ruota
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Thirty Years' War picaresque, burned villages, camp followers, golem, no text
  ```
- [ ] **c69_set_ladro** · Set del Picaro · Ladro giallo · Comune · arma: Coltello del picaro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Thirty Years' War picaresque, burned villages, camp followers, golem, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-70"></a>
## Cap. 70 · Epoca 34 · Luigi XIV

**Ambientazione:** Louis XIV, Versailles, hall of mirrors, royal hunts.
**Tappe della mappa:** Gallerie dorate e specchi di corte → La maestà misurata di Luigi XIV → Il controllo e la domanda su Lumen → Le balaustre dei giardini reali → L'eco tra i marmi del salone → L'ultima soglia verso gli appartamenti → Madame de Maintenon, la custode della condotta immobile.

### Scenario
- [ ] **c70_bg** · sfondo di battaglia
  ```
  Louis XIV, Versailles, hall of mirrors, royal hunts, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c70_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Louis XIV, Versailles, hall of mirrors, royal hunts, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c70_mob0** · sprite di battaglia · **Guardia svizzera**
  ```
  Swiss guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Louis XIV, Versailles, hall of mirrors, royal hunts
  ```
- [ ] **c70_mob0_carta** · carta del Bestiario · Guardia svizzera
  ```
  Swiss guard, fantasy creature card illustration, Louis XIV, Versailles, hall of mirrors, royal hunts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c70_mob1** · sprite di battaglia · **Moschettiere del re**
  ```
  king's musketeer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Louis XIV, Versailles, hall of mirrors, royal hunts
  ```
- [ ] **c70_mob1_carta** · carta del Bestiario · Moschettiere del re
  ```
  king's musketeer, fantasy creature card illustration, Louis XIV, Versailles, hall of mirrors, royal hunts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c70_mob2** · sprite di battaglia · **Cortigiano intrigante**
  ```
  scheming courtier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Louis XIV, Versailles, hall of mirrors, royal hunts
  ```
- [ ] **c70_mob2_carta** · carta del Bestiario · Cortigiano intrigante
  ```
  scheming courtier, fantasy creature card illustration, Louis XIV, Versailles, hall of mirrors, royal hunts in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c70_mob3** · sprite di battaglia · **Cervo reale**
  ```
  royal stag, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Louis XIV, Versailles, hall of mirrors, royal hunts
  ```
- [ ] **c70_mob3_carta** · carta del Bestiario · Cervo reale
  ```
  royal stag, fantasy creature card illustration, Louis XIV, Versailles, hall of mirrors, royal hunts in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Madame de Maintenon
- [ ] **c70_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Madame de Maintenon, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c70_boss_sprite** · sprite di battaglia
  ```
  Madame de Maintenon, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Luigi XIV (Guerriero rosso, Platino, abilità «Lo Stato sono io»)
- [ ] **c70_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Luigi XIV, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c70_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Luigi XIV, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c70_recluta_suprema** · Mossa Suprema: «Lo Stato sono io»
  ```
  Luigi XIV, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, unleashing a spectacular special attack, an explosive aura punch, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c70_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Luigi XIV, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c70_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Luigi XIV, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Louis XIV, Versailles, hall of mirrors, royal hunts, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c70_set_guerriero** · Set della Guardia svizzera · Guerriero rosso · Epico · arma: Spada di corte
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Louis XIV, Versailles, hall of mirrors, royal hunts, no text
  ```
- [ ] **c70_set_mago** · Set del Re Sole · Mago blu · Leggendario · arma: Scettro solare
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Louis XIV, Versailles, hall of mirrors, royal hunts, no text
  ```
- [ ] **c70_set_arciere** · Set della Caccia reale · Arciere verde · Comune · arma: Fucile da caccia reale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Louis XIV, Versailles, hall of mirrors, royal hunts, no text
  ```
- [ ] **c70_set_ladro** · Set degli Specchi · Ladro giallo · Raro · arma: Stiletto di Versailles
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Louis XIV, Versailles, hall of mirrors, royal hunts, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-71"></a>
## Cap. 71 · Filler 34 · Cappa e spada

**Ambientazione:** swashbuckling cloak and dagger, Paris rooftops, cardinal's guards.
**Dalla bibbia:** recluta D'Artagnan ♂ · boss Milady de Winter ♀
**Tappe della mappa:** Vicoli acciottolati e lanterne d'ombra → Lo slancio leale di D'Artagnan → Il valore della parola leale → Le cancellate del cortile interno → Milady de Winter, la tessitrice del vincolo immobile.

### Scenario
- [ ] **c71_bg** · sfondo di battaglia
  ```
  swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c71_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c71_mob0** · sprite di battaglia · **Guardia del cardinale**
  ```
  cardinal's guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards
  ```
- [ ] **c71_mob0_carta** · carta del Bestiario · Guardia del cardinale
  ```
  cardinal's guard, fantasy creature card illustration, swashbuckling cloak and dagger, Paris rooftops, cardinal's guards in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c71_mob1** · sprite di battaglia · **Spadaccino mascherato**
  ```
  masked swordsman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards
  ```
- [ ] **c71_mob1_carta** · carta del Bestiario · Spadaccino mascherato
  ```
  masked swordsman, fantasy creature card illustration, swashbuckling cloak and dagger, Paris rooftops, cardinal's guards in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c71_mob2** · sprite di battaglia · **Sicario**
  ```
  hired assassin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards
  ```
- [ ] **c71_mob2_carta** · carta del Bestiario · Sicario
  ```
  hired assassin, fantasy creature card illustration, swashbuckling cloak and dagger, Paris rooftops, cardinal's guards in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c71_mob3** · sprite di battaglia · **Bandito di strada**
  ```
  highway robber, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards
  ```
- [ ] **c71_mob3_carta** · carta del Bestiario · Bandito di strada
  ```
  highway robber, fantasy creature card illustration, swashbuckling cloak and dagger, Paris rooftops, cardinal's guards in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Milady de Winter
- [ ] **c71_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Milady de Winter, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c71_boss_sprite** · sprite di battaglia
  ```
  Milady de Winter, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · D'Artagnan (Guerriero rosso, Platino, abilità «Uno per tutti»)
- [ ] **c71_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  D'Artagnan, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c71_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  D'Artagnan, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c71_recluta_suprema** · Mossa Suprema: «Uno per tutti»
  ```
  D'Artagnan, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, unleashing a spectacular special attack, one devastating blow on a single enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c71_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  D'Artagnan, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c71_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  D'Artagnan, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c71_set_guerriero** · Set del Moschettiere · Guerriero rosso · Leggendario · arma: Stocco
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, no text
  ```
- [ ] **c71_set_mago** · Set della Regina di Francia · Mago blu · Comune · arma: Sfera di diamante
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, no text
  ```
- [ ] **c71_set_arciere** · Set della Guardia del Cardinale · Arciere verde · Raro · arma: Pistola a pietra focaia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, no text
  ```
- [ ] **c71_set_ladro** · Set di Milady · Ladro giallo · Epico · arma: Pugnale avvelenato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: swashbuckling cloak and dagger, Paris rooftops, cardinal's guards, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-72"></a>
## Cap. 72 · Epoca 35 · Illuminismo

**Ambientazione:** Enlightenment, salons, encyclopedias, Ferney.
**Tappe della mappa:** Salotti d'idee e tavoli di studio → L'acume critico di Voltaire → Il dubbio su Lumen e ciò che resta celato → Le balaustre della biblioteca → L'eco tra i marmi della galleria → L'ultima soglia verso il gabinetto scientifico → Émilie du Châtelet, la custode del sistema immobile.

### Scenario
- [ ] **c72_bg** · sfondo di battaglia
  ```
  Enlightenment, salons, encyclopedias, Ferney, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c72_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Enlightenment, salons, encyclopedias, Ferney, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c72_mob0** · sprite di battaglia · **Censore**
  ```
  royal censor, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Enlightenment, salons, encyclopedias, Ferney
  ```
- [ ] **c72_mob0_carta** · carta del Bestiario · Censore
  ```
  royal censor, fantasy creature card illustration, Enlightenment, salons, encyclopedias, Ferney in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c72_mob1** · sprite di battaglia · **Granatiere**
  ```
  grenadier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Enlightenment, salons, encyclopedias, Ferney
  ```
- [ ] **c72_mob1_carta** · carta del Bestiario · Granatiere
  ```
  grenadier, fantasy creature card illustration, Enlightenment, salons, encyclopedias, Ferney in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c72_mob2** · sprite di battaglia · **Enciclopedia vivente**
  ```
  living encyclopedia, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Enlightenment, salons, encyclopedias, Ferney
  ```
- [ ] **c72_mob2_carta** · carta del Bestiario · Enciclopedia vivente
  ```
  living encyclopedia, fantasy creature card illustration, Enlightenment, salons, encyclopedias, Ferney in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c72_mob3** · sprite di battaglia · **Gendarme**
  ```
  gendarme, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Enlightenment, salons, encyclopedias, Ferney
  ```
- [ ] **c72_mob3_carta** · carta del Bestiario · Gendarme
  ```
  gendarme, fantasy creature card illustration, Enlightenment, salons, encyclopedias, Ferney in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Émilie du Châtelet
- [ ] **c72_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Émilie du Châtelet, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Enlightenment, salons, encyclopedias, Ferney, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c72_boss_sprite** · sprite di battaglia
  ```
  Émilie du Châtelet, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Enlightenment, salons, encyclopedias, Ferney, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Voltaire (Ladro giallo, Platino, abilità «Candido sarcasmo»)
- [ ] **c72_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Voltaire, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Enlightenment, salons, encyclopedias, Ferney, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c72_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Voltaire, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Enlightenment, salons, encyclopedias, Ferney, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c72_recluta_suprema** · Mossa Suprema: «Candido sarcasmo»
  ```
  Voltaire, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Enlightenment, salons, encyclopedias, Ferney, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c72_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Voltaire, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Enlightenment, salons, encyclopedias, Ferney, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c72_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Voltaire, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Enlightenment, salons, encyclopedias, Ferney, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c72_set_guerriero** · Set del Granatiere · Guerriero rosso · Comune · arma: Sciabola
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Enlightenment, salons, encyclopedias, Ferney, no text
  ```
- [ ] **c72_set_mago** · Set dell'Enciclopedia · Mago blu · Raro · arma: Enciclopedia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Enlightenment, salons, encyclopedias, Ferney, no text
  ```
- [ ] **c72_set_arciere** · Set del Cacciatore di Ferney · Arciere verde · Epico · arma: Fucile di Ferney
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Enlightenment, salons, encyclopedias, Ferney, no text
  ```
- [ ] **c72_set_ladro** · Set del Pamphlet · Ladro giallo · Leggendario · arma: Penna satirica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Enlightenment, salons, encyclopedias, Ferney, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-73"></a>
## Cap. 73 · Filler 35 · Viaggi impossibili

**Ambientazione:** impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa.
**Dalla bibbia:** recluta Lemuel Gulliver ♂ · boss la Regina di Brobdingnag ♀ (Glumdalclitch nel libro è una bambina)
**Tappe della mappa:** Sentieri alti e pietre gigantesche → Lo stupore lucido di Lemuel Gulliver → Grandezza e misura del cuore → Le sbarre della terrazza reale → Regina di Brobdingnag, la sovrana del recinto immobile.

### Scenario
- [ ] **c73_bg** · sfondo di battaglia
  ```
  impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c73_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c73_mob0** · sprite di battaglia · **Soldato di Lilliput**
  ```
  tiny Lilliputian soldiers, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa
  ```
- [ ] **c73_mob0_carta** · carta del Bestiario · Soldato di Lilliput
  ```
  tiny Lilliputian soldiers, fantasy creature card illustration, impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c73_mob1** · sprite di battaglia · **Gigante di Brobdingnag**
  ```
  Brobdingnag giant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa
  ```
- [ ] **c73_mob1_carta** · carta del Bestiario · Gigante di Brobdingnag
  ```
  Brobdingnag giant, fantasy creature card illustration, impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c73_mob2** · sprite di battaglia · **Scienziato di Laputa**
  ```
  Laputan scientist, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa
  ```
- [ ] **c73_mob2_carta** · carta del Bestiario · Scienziato di Laputa
  ```
  Laputan scientist, fantasy creature card illustration, impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c73_mob3** · sprite di battaglia · **Yahoo**
  ```
  Yahoo creature, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa
  ```
- [ ] **c73_mob3_carta** · carta del Bestiario · Yahoo
  ```
  Yahoo creature, fantasy creature card illustration, impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Regina di Brobdingnag
- [ ] **c73_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Regina di Brobdingnag, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c73_boss_sprite** · sprite di battaglia
  ```
  Regina di Brobdingnag, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Lemuel Gulliver (Arciere verde, Platino, abilità «Gigante tra i lillipuziani»)
- [ ] **c73_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Lemuel Gulliver, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c73_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Lemuel Gulliver, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c73_recluta_suprema** · Mossa Suprema: «Gigante tra i lillipuziani»
  ```
  Lemuel Gulliver, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, unleashing a spectacular special attack, summoning glowing arrow sigils, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c73_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Lemuel Gulliver, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c73_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Lemuel Gulliver, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c73_set_guerriero** · Set del Gigante di Brobdingnag · Guerriero rosso · Raro · arma: Mazza gigante
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, no text
  ```
- [ ] **c73_set_mago** · Set dell'Isola volante · Mago blu · Epico · arma: Sfera di Laputa
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, no text
  ```
- [ ] **c73_set_arciere** · Set di Lilliput · Arciere verde · Leggendario · arma: Arco di Lilliput
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, no text
  ```
- [ ] **c73_set_ladro** · Set degli Yahoo · Ladro giallo · Comune · arma: Coltellino da viaggio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: impossible voyages of Gulliver, Lilliput, Brobdingnag, Laputa, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-74"></a>
## Cap. 74 · Epoca 36 · Prima Rivoluzione Industriale

**Ambientazione:** First Industrial Revolution, factories, steam engines, prisons.
**Note dalla bibbia:** Boss-macchina a vapore
**Tappe della mappa:** Ciminiere e cortili di vapore → La cura operosa di Elizabeth Fry → La confessione di Lumen — l'apprendista di Teodoro a Vespero → Le valvole della sala macchine → L'eco tra le ruote del mulino → L'ultima soglia verso il cuore del vapore → James Watt, il motore immobile del vapore.

### Scenario
- [ ] **c74_bg** · sfondo di battaglia
  ```
  First Industrial Revolution, factories, steam engines, prisons, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c74_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, First Industrial Revolution, factories, steam engines, prisons, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c74_mob0** · sprite di battaglia · **Macchina a vapore**
  ```
  steam engine golem, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: First Industrial Revolution, factories, steam engines, prisons
  ```
- [ ] **c74_mob0_carta** · carta del Bestiario · Macchina a vapore
  ```
  steam engine golem, fantasy creature card illustration, First Industrial Revolution, factories, steam engines, prisons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c74_mob1** · sprite di battaglia · **Operaio della fonderia**
  ```
  foundry worker, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: First Industrial Revolution, factories, steam engines, prisons
  ```
- [ ] **c74_mob1_carta** · carta del Bestiario · Operaio della fonderia
  ```
  foundry worker, fantasy creature card illustration, First Industrial Revolution, factories, steam engines, prisons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c74_mob2** · sprite di battaglia · **Spazzacamino**
  ```
  chimney sweep, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: First Industrial Revolution, factories, steam engines, prisons
  ```
- [ ] **c74_mob2_carta** · carta del Bestiario · Spazzacamino
  ```
  chimney sweep, fantasy creature card illustration, First Industrial Revolution, factories, steam engines, prisons in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c74_mob3** · sprite di battaglia · **Guardia di Newgate**
  ```
  Newgate prison guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: First Industrial Revolution, factories, steam engines, prisons
  ```
- [ ] **c74_mob3_carta** · carta del Bestiario · Guardia di Newgate
  ```
  Newgate prison guard, fantasy creature card illustration, First Industrial Revolution, factories, steam engines, prisons in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · James Watt
- [ ] **c74_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  James Watt, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: First Industrial Revolution, factories, steam engines, prisons, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c74_boss_sprite** · sprite di battaglia
  ```
  James Watt, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: First Industrial Revolution, factories, steam engines, prisons, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Elizabeth Fry (Mago blu, Platino, abilità «Riforma delle carceri»)
- [ ] **c74_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Elizabeth Fry, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: First Industrial Revolution, factories, steam engines, prisons, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c74_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Elizabeth Fry, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: First Industrial Revolution, factories, steam engines, prisons, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c74_recluta_suprema** · Mossa Suprema: «Riforma delle carceri»
  ```
  Elizabeth Fry, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: First Industrial Revolution, factories, steam engines, prisons, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c74_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Elizabeth Fry, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: First Industrial Revolution, factories, steam engines, prisons, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c74_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Elizabeth Fry, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: First Industrial Revolution, factories, steam engines, prisons, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c74_set_guerriero** · Set della Fonderia · Guerriero rosso · Epico · arma: Martello a vapore
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: First Industrial Revolution, factories, steam engines, prisons, no text
  ```
- [ ] **c74_set_mago** · Set della Riformatrice · Mago blu · Leggendario · arma: Registro di Newgate
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: First Industrial Revolution, factories, steam engines, prisons, no text
  ```
- [ ] **c74_set_arciere** · Set del Telaio meccanico · Arciere verde · Comune · arma: Balestra a navetta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: First Industrial Revolution, factories, steam engines, prisons, no text
  ```
- [ ] **c74_set_ladro** · Set dello Spazzacamino · Ladro giallo · Raro · arma: Raschietto da camino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: First Industrial Revolution, factories, steam engines, prisons, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-75"></a>
## Cap. 75 · Filler 36 · Gotico romantico

**Ambientazione:** Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein.
**Dalla bibbia:** recluta Elizabeth Lavenza ♀ · boss Victor Frankenstein ♂
**Tappe della mappa:** Corridoi di pietra e nebbia notturna → La lucidità coraggiosa di Elizabeth Lavenza → Il limite tra creare e trattenere → Le porte del laboratorio notturno → Victor Frankenstein, il creatore del vincolo immobile.

### Scenario
- [ ] **c75_bg** · sfondo di battaglia
  ```
  Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c75_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c75_mob0** · sprite di battaglia · **Creatura galvanica**
  ```
  galvanic creature, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein
  ```
- [ ] **c75_mob0_carta** · carta del Bestiario · Creatura galvanica
  ```
  galvanic creature, fantasy creature card illustration, Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c75_mob1** · sprite di battaglia · **Lupo alpino**
  ```
  Alpine wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein
  ```
- [ ] **c75_mob1_carta** · carta del Bestiario · Lupo alpino
  ```
  Alpine wolf, fantasy creature card illustration, Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c75_mob2** · sprite di battaglia · **Corvo del castello**
  ```
  castle raven, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein
  ```
- [ ] **c75_mob2_carta** · carta del Bestiario · Corvo del castello
  ```
  castle raven, fantasy creature card illustration, Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c75_mob3** · sprite di battaglia · **Assistente del laboratorio**
  ```
  lab assistant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein
  ```
- [ ] **c75_mob3_carta** · carta del Bestiario · Assistente del laboratorio
  ```
  lab assistant, fantasy creature card illustration, Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Victor Frankenstein
- [ ] **c75_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Victor Frankenstein, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c75_boss_sprite** · sprite di battaglia
  ```
  Victor Frankenstein, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Elizabeth Lavenza (Mago blu, Platino, abilità «Ombre di Ginevra»)
- [ ] **c75_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Elizabeth Lavenza, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c75_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Elizabeth Lavenza, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c75_recluta_suprema** · Mossa Suprema: «Ombre di Ginevra»
  ```
  Elizabeth Lavenza, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c75_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Elizabeth Lavenza, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c75_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Elizabeth Lavenza, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c75_set_guerriero** · Set della Creatura · Guerriero rosso · Leggendario · arma: Mazza galvanica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, no text
  ```
- [ ] **c75_set_mago** · Set della Sposa di Ginevra · Mago blu · Comune · arma: Sfera galvanica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, no text
  ```
- [ ] **c75_set_arciere** · Set del Ghiacciaio artico · Arciere verde · Raro · arma: Fucile artico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, no text
  ```
- [ ] **c75_set_ladro** · Set del Castello in rovina · Ladro giallo · Epico · arma: Stiletto gotico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Gothic Romanticism, Geneva, Alps, laboratory of Frankenstein, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-76"></a>
## Cap. 76 · Epoca 37 · Rivoluzione Americana

**Ambientazione:** American Revolution, Boston, Continental Army, redcoats.
**Tappe della mappa:** Piazze d'assemblea e mura in pietra → La misura ferma di George Washington → Il crollo di Nerea — i frammenti della boccetta azzurra la consumano → Le barricate lungo la via → L'eco tra le colonne del portico → L'ultima soglia verso la sala dell'assemblea → Abigail Adams, la custode dell'ordine immobile.

### Scenario
- [ ] **c76_bg** · sfondo di battaglia
  ```
  American Revolution, Boston, Continental Army, redcoats, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c76_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, American Revolution, Boston, Continental Army, redcoats, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c76_mob0** · sprite di battaglia · **Giubba rossa**
  ```
  British redcoat, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Revolution, Boston, Continental Army, redcoats
  ```
- [ ] **c76_mob0_carta** · carta del Bestiario · Giubba rossa
  ```
  British redcoat, fantasy creature card illustration, American Revolution, Boston, Continental Army, redcoats in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c76_mob1** · sprite di battaglia · **Minuteman**
  ```
  minuteman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Revolution, Boston, Continental Army, redcoats
  ```
- [ ] **c76_mob1_carta** · carta del Bestiario · Minuteman
  ```
  minuteman, fantasy creature card illustration, American Revolution, Boston, Continental Army, redcoats in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c76_mob2** · sprite di battaglia · **Mercenario dell'Assia**
  ```
  Hessian soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Revolution, Boston, Continental Army, redcoats
  ```
- [ ] **c76_mob2_carta** · carta del Bestiario · Mercenario dell'Assia
  ```
  Hessian soldier, fantasy creature card illustration, American Revolution, Boston, Continental Army, redcoats in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c76_mob3** · sprite di battaglia · **Cannone di Boston**
  ```
  Boston cannon crew, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Revolution, Boston, Continental Army, redcoats
  ```
- [ ] **c76_mob3_carta** · carta del Bestiario · Cannone di Boston
  ```
  Boston cannon crew, fantasy creature card illustration, American Revolution, Boston, Continental Army, redcoats in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Abigail Adams
- [ ] **c76_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Abigail Adams, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Revolution, Boston, Continental Army, redcoats, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c76_boss_sprite** · sprite di battaglia
  ```
  Abigail Adams, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Revolution, Boston, Continental Army, redcoats, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · George Washington (Guerriero rosso, Platino, abilità «Traversata del Delaware»)
- [ ] **c76_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  George Washington, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Revolution, Boston, Continental Army, redcoats, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c76_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  George Washington, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Revolution, Boston, Continental Army, redcoats, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c76_recluta_suprema** · Mossa Suprema: «Traversata del Delaware»
  ```
  George Washington, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Revolution, Boston, Continental Army, redcoats, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c76_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  George Washington, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Revolution, Boston, Continental Army, redcoats, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c76_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  George Washington, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Revolution, Boston, Continental Army, redcoats, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c76_set_guerriero** · Set del Continentale · Guerriero rosso · Comune · arma: Baionetta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: American Revolution, Boston, Continental Army, redcoats, no text
  ```
- [ ] **c76_set_mago** · Set della Dichiarazione · Mago blu · Raro · arma: Pergamena della libertà
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: American Revolution, Boston, Continental Army, redcoats, no text
  ```
- [ ] **c76_set_arciere** · Set del Minuteman · Arciere verde · Epico · arma: Fucile Kentucky
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: American Revolution, Boston, Continental Army, redcoats, no text
  ```
- [ ] **c76_set_ladro** · Set del Tè di Boston · Ladro giallo · Leggendario · arma: Accette da lancio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: American Revolution, Boston, Continental Army, redcoats, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-77"></a>
## Cap. 77 · Filler 37 · Folklore coloniale

**Ambientazione:** colonial folklore, Sleepy Hollow, haunted woods.
**Dalla bibbia:** recluta Ichabod Crane ♂ · boss Katrina Van Tassel ♀ (+ il Cavaliere senza testa)
**Tappe della mappa:** Boschi d'autunno e ponti sulla nebbia → L'ardore superstizioso di Ichabod Crane → Il confine tra fascino e prigione → Le barriere verso la radura → Katrina Van Tassel e il Cavaliere senza testa, il cerchio immobile.

### Scenario
- [ ] **c77_bg** · sfondo di battaglia
  ```
  colonial folklore, Sleepy Hollow, haunted woods, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c77_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, colonial folklore, Sleepy Hollow, haunted woods, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c77_mob0** · sprite di battaglia · **Cavaliere senza testa**
  ```
  headless horseman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: colonial folklore, Sleepy Hollow, haunted woods
  ```
- [ ] **c77_mob0_carta** · carta del Bestiario · Cavaliere senza testa
  ```
  headless horseman, fantasy creature card illustration, colonial folklore, Sleepy Hollow, haunted woods in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c77_mob1** · sprite di battaglia · **Zucca stregata**
  ```
  haunted jack-o-lantern, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: colonial folklore, Sleepy Hollow, haunted woods
  ```
- [ ] **c77_mob1_carta** · carta del Bestiario · Zucca stregata
  ```
  haunted jack-o-lantern, fantasy creature card illustration, colonial folklore, Sleepy Hollow, haunted woods in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c77_mob2** · sprite di battaglia · **Spettro del bosco**
  ```
  forest specter, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: colonial folklore, Sleepy Hollow, haunted woods
  ```
- [ ] **c77_mob2_carta** · carta del Bestiario · Spettro del bosco
  ```
  forest specter, fantasy creature card illustration, colonial folklore, Sleepy Hollow, haunted woods in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c77_mob3** · sprite di battaglia · **Corvo di Sleepy Hollow**
  ```
  Sleepy Hollow crow, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: colonial folklore, Sleepy Hollow, haunted woods
  ```
- [ ] **c77_mob3_carta** · carta del Bestiario · Corvo di Sleepy Hollow
  ```
  Sleepy Hollow crow, fantasy creature card illustration, colonial folklore, Sleepy Hollow, haunted woods in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Katrina Van Tassel
- [ ] **c77_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Katrina Van Tassel, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: colonial folklore, Sleepy Hollow, haunted woods, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c77_boss_sprite** · sprite di battaglia
  ```
  Katrina Van Tassel, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: colonial folklore, Sleepy Hollow, haunted woods, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ichabod Crane (Ladro giallo, Platino, abilità «Fuga da Sleepy Hollow»)
- [ ] **c77_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ichabod Crane, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: colonial folklore, Sleepy Hollow, haunted woods, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c77_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ichabod Crane, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: colonial folklore, Sleepy Hollow, haunted woods, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c77_recluta_suprema** · Mossa Suprema: «Fuga da Sleepy Hollow»
  ```
  Ichabod Crane, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: colonial folklore, Sleepy Hollow, haunted woods, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c77_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ichabod Crane, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: colonial folklore, Sleepy Hollow, haunted woods, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c77_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ichabod Crane, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: colonial folklore, Sleepy Hollow, haunted woods, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c77_set_guerriero** · Set del Cavaliere senza testa · Guerriero rosso · Raro · arma: Sciabola dell'Assia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: colonial folklore, Sleepy Hollow, haunted woods, no text
  ```
- [ ] **c77_set_mago** · Set del Maestro di Sleepy Hollow · Mago blu · Epico · arma: Almanacco stregato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: colonial folklore, Sleepy Hollow, haunted woods, no text
  ```
- [ ] **c77_set_arciere** · Set del Bosco di Sleepy Hollow · Arciere verde · Leggendario · arma: Fucile coloniale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: colonial folklore, Sleepy Hollow, haunted woods, no text
  ```
- [ ] **c77_set_ladro** · Set della Zucca · Ladro giallo · Comune · arma: Falcetto da zucca
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: colonial folklore, Sleepy Hollow, haunted woods, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-78"></a>
## Cap. 78 · Epoca 38 · Rivoluzione e Napoleone

**Ambientazione:** French Revolution and Napoleon, barricades, Grande Armée.
**Tappe della mappa:** Piazze rivoluzionarie e archi di pietra → La voce libera di Olympe de Gouges → Il respiro corto di Nerea e la mano ferma di Brace → Le barricate verso il comando → L'eco tra le colonne dell'arco → L'ultima soglia verso la sala del comando → Napoleone Bonaparte, il condottiero del comando immobile.

### Scenario
- [ ] **c78_bg** · sfondo di battaglia
  ```
  French Revolution and Napoleon, barricades, Grande Armée, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c78_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, French Revolution and Napoleon, barricades, Grande Armée, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c78_mob0** · sprite di battaglia · **Granatiere della Guardia**
  ```
  Imperial Guard grenadier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: French Revolution and Napoleon, barricades, Grande Armée
  ```
- [ ] **c78_mob0_carta** · carta del Bestiario · Granatiere della Guardia
  ```
  Imperial Guard grenadier, fantasy creature card illustration, French Revolution and Napoleon, barricades, Grande Armée in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c78_mob1** · sprite di battaglia · **Sanculotto**
  ```
  sans-culotte, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: French Revolution and Napoleon, barricades, Grande Armée
  ```
- [ ] **c78_mob1_carta** · carta del Bestiario · Sanculotto
  ```
  sans-culotte, fantasy creature card illustration, French Revolution and Napoleon, barricades, Grande Armée in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c78_mob2** · sprite di battaglia · **Ussaro**
  ```
  hussar, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: French Revolution and Napoleon, barricades, Grande Armée
  ```
- [ ] **c78_mob2_carta** · carta del Bestiario · Ussaro
  ```
  hussar, fantasy creature card illustration, French Revolution and Napoleon, barricades, Grande Armée in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c78_mob3** · sprite di battaglia · **Ghigliottina vivente**
  ```
  living guillotine, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: French Revolution and Napoleon, barricades, Grande Armée
  ```
- [ ] **c78_mob3_carta** · carta del Bestiario · Ghigliottina vivente
  ```
  living guillotine, fantasy creature card illustration, French Revolution and Napoleon, barricades, Grande Armée in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Napoleone Bonaparte
- [ ] **c78_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Napoleone Bonaparte, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: French Revolution and Napoleon, barricades, Grande Armée, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c78_boss_sprite** · sprite di battaglia
  ```
  Napoleone Bonaparte, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: French Revolution and Napoleon, barricades, Grande Armée, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Olympe de Gouges (Ladro giallo, Platino, abilità «Diritti della cittadina»)
- [ ] **c78_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Olympe de Gouges, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: French Revolution and Napoleon, barricades, Grande Armée, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c78_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Olympe de Gouges, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: French Revolution and Napoleon, barricades, Grande Armée, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c78_recluta_suprema** · Mossa Suprema: «Diritti della cittadina»
  ```
  Olympe de Gouges, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: French Revolution and Napoleon, barricades, Grande Armée, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c78_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Olympe de Gouges, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: French Revolution and Napoleon, barricades, Grande Armée, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c78_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Olympe de Gouges, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: French Revolution and Napoleon, barricades, Grande Armée, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c78_set_guerriero** · Set della Vecchia Guardia · Guerriero rosso · Epico · arma: Sciabola napoleonica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: French Revolution and Napoleon, barricades, Grande Armée, no text
  ```
- [ ] **c78_set_mago** · Set dei Diritti della Donna · Mago blu · Leggendario · arma: Dichiarazione della cittadina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: French Revolution and Napoleon, barricades, Grande Armée, no text
  ```
- [ ] **c78_set_arciere** · Set del Tirailleur · Arciere verde · Comune · arma: Carabina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: French Revolution and Napoleon, barricades, Grande Armée, no text
  ```
- [ ] **c78_set_ladro** · Set della Ghigliottina · Ladro giallo · Raro · arma: Lama della ghigliottina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: French Revolution and Napoleon, barricades, Grande Armée, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-79"></a>
## Cap. 79 · Filler 38 · Napoleonic Fantasy

**Ambientazione:** Napoleonic fantasy, dragons in the Grande Armée, imperial eagles.
**Dalla bibbia:** recluta Aurore de Valmont, comandante della guardia ♀ · boss Edmond Dantès, conte di Montecristo ♂
**Tappe della mappa:** Bastioni d'inverno e lanterne di fuoco → La disciplina leale di Aurore de Valmont → Il confine tra giustizia e gabbia → Le porte del salone d'inverno → Edmond Dantès, il conte del vincolo immobile.

### Scenario
- [ ] **c79_bg** · sfondo di battaglia
  ```
  Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c79_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c79_mob0** · sprite di battaglia · **Dragone volante**
  ```
  dragon cavalry, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles
  ```
- [ ] **c79_mob0_carta** · carta del Bestiario · Dragone volante
  ```
  dragon cavalry, fantasy creature card illustration, Napoleonic fantasy, dragons in the Grande Armée, imperial eagles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c79_mob1** · sprite di battaglia · **Aquila imperiale**
  ```
  imperial eagle, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles
  ```
- [ ] **c79_mob1_carta** · carta del Bestiario · Aquila imperiale
  ```
  imperial eagle, fantasy creature card illustration, Napoleonic fantasy, dragons in the Grande Armée, imperial eagles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c79_mob2** · sprite di battaglia · **Corazziere incantato**
  ```
  enchanted cuirassier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles
  ```
- [ ] **c79_mob2_carta** · carta del Bestiario · Corazziere incantato
  ```
  enchanted cuirassier, fantasy creature card illustration, Napoleonic fantasy, dragons in the Grande Armée, imperial eagles in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c79_mob3** · sprite di battaglia · **Spia dell'Imperatore**
  ```
  imperial spy, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles
  ```
- [ ] **c79_mob3_carta** · carta del Bestiario · Spia dell'Imperatore
  ```
  imperial spy, fantasy creature card illustration, Napoleonic fantasy, dragons in the Grande Armée, imperial eagles in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Edmond Dantès
- [ ] **c79_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Edmond Dantès, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c79_boss_sprite** · sprite di battaglia
  ```
  Edmond Dantès, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Aurore de Valmont (Arciere verde, Platino, abilità «Carabina incantata»)
- [ ] **c79_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Aurore de Valmont, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c79_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Aurore de Valmont, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c79_recluta_suprema** · Mossa Suprema: «Carabina incantata»
  ```
  Aurore de Valmont, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c79_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Aurore de Valmont, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c79_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Aurore de Valmont, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c79_set_guerriero** · Set dei Dragoni di Valmont · Guerriero rosso · Leggendario · arma: Sciabola del drago
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, no text
  ```
- [ ] **c79_set_mago** · Set dell'Aquila imperiale · Mago blu · Comune · arma: Sfera dell'aquila
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, no text
  ```
- [ ] **c79_set_arciere** · Set dell'Ussaro alato · Arciere verde · Raro · arma: Carabina incantata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, no text
  ```
- [ ] **c79_set_ladro** · Set della Spia dell'Imperatore · Ladro giallo · Epico · arma: Pugnale del cifrario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Napoleonic fantasy, dragons in the Grande Armée, imperial eagles, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-80"></a>
## Cap. 80 · Epoca 39 · Restaurazione e Moti

**Ambientazione:** Restoration and uprisings, Milan, Carbonari, Metternich's police.
**Tappe della mappa:** Viali sorvegliati e cortili d'attesa → L'impegno civile di Cristina Trivulzio di Belgiojoso → Il sostegno di Brace mentre Nerea resiste → Le cancellate della cancelleria → L'eco tra le colonne del salone → L'ultima soglia verso la sala diplomatica → Klemens von Metternich, il custode dell'assetto immobile.

### Scenario
- [ ] **c80_bg** · sfondo di battaglia
  ```
  Restoration and uprisings, Milan, Carbonari, Metternich's police, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c80_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Restoration and uprisings, Milan, Carbonari, Metternich's police, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c80_mob0** · sprite di battaglia · **Poliziotto austriaco**
  ```
  Austrian police, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police
  ```
- [ ] **c80_mob0_carta** · carta del Bestiario · Poliziotto austriaco
  ```
  Austrian police, fantasy creature card illustration, Restoration and uprisings, Milan, Carbonari, Metternich's police in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c80_mob1** · sprite di battaglia · **Carbonaro**
  ```
  Carbonaro rebel, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police
  ```
- [ ] **c80_mob1_carta** · carta del Bestiario · Carbonaro
  ```
  Carbonaro rebel, fantasy creature card illustration, Restoration and uprisings, Milan, Carbonari, Metternich's police in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c80_mob2** · sprite di battaglia · **Gendarme**
  ```
  gendarme, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police
  ```
- [ ] **c80_mob2_carta** · carta del Bestiario · Gendarme
  ```
  gendarme, fantasy creature card illustration, Restoration and uprisings, Milan, Carbonari, Metternich's police in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c80_mob3** · sprite di battaglia · **Cospiratore**
  ```
  conspirator, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police
  ```
- [ ] **c80_mob3_carta** · carta del Bestiario · Cospiratore
  ```
  conspirator, fantasy creature card illustration, Restoration and uprisings, Milan, Carbonari, Metternich's police in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Klemens von Metternich
- [ ] **c80_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Klemens von Metternich, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c80_boss_sprite** · sprite di battaglia
  ```
  Klemens von Metternich, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Cristina di Belgiojoso (Arciere verde, Platino, abilità «Fucile dei moti»)
- [ ] **c80_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Cristina di Belgiojoso, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c80_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Cristina di Belgiojoso, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c80_recluta_suprema** · Mossa Suprema: «Fucile dei moti»
  ```
  Cristina di Belgiojoso, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c80_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Cristina di Belgiojoso, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c80_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Cristina di Belgiojoso, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Restoration and uprisings, Milan, Carbonari, Metternich's police, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c80_set_guerriero** · Set del Carbonaro · Guerriero rosso · Comune · arma: Sciabola del carbonaro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police, no text
  ```
- [ ] **c80_set_mago** · Set della Principessa rivoluzionaria · Mago blu · Raro · arma: Gazzetta clandestina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police, no text
  ```
- [ ] **c80_set_arciere** · Set dei Moti · Arciere verde · Epico · arma: Fucile dei moti
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police, no text
  ```
- [ ] **c80_set_ladro** · Set della Vendita segreta · Ladro giallo · Leggendario · arma: Pugnale carbonaro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Restoration and uprisings, Milan, Carbonari, Metternich's police, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-81"></a>
## Cap. 81 · Filler 39 · Barricate di Parigi

**Ambientazione:** Paris barricades of Les Misérables, sewers, cobblestones.
**Dalla bibbia:** recluta Jean Valjean ♂ · boss Javert ♂ al posto di Cosette, che nel romanzo è minorenne. Fantine compare nel menu Trama
**Tappe della mappa:** Ciottoli sollevati e vicoli della notte → La compassione salda di Jean Valjean → Il peso di ciò che resta da custodire → Le travi e le sbarre lungo la via → Javert, l'esecutore della regola immobile.

### Scenario
- [ ] **c81_bg** · sfondo di battaglia
  ```
  Paris barricades of Les Misérables, sewers, cobblestones, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c81_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Paris barricades of Les Misérables, sewers, cobblestones, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c81_mob0** · sprite di battaglia · **Guardia nazionale**
  ```
  National Guard soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Paris barricades of Les Misérables, sewers, cobblestones
  ```
- [ ] **c81_mob0_carta** · carta del Bestiario · Guardia nazionale
  ```
  National Guard soldier, fantasy creature card illustration, Paris barricades of Les Misérables, sewers, cobblestones in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c81_mob1** · sprite di battaglia · **Ladro delle fogne**
  ```
  sewer thief, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Paris barricades of Les Misérables, sewers, cobblestones
  ```
- [ ] **c81_mob1_carta** · carta del Bestiario · Ladro delle fogne
  ```
  sewer thief, fantasy creature card illustration, Paris barricades of Les Misérables, sewers, cobblestones in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c81_mob2** · sprite di battaglia · **Poliziotto di Javert**
  ```
  police inspector agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Paris barricades of Les Misérables, sewers, cobblestones
  ```
- [ ] **c81_mob2_carta** · carta del Bestiario · Poliziotto di Javert
  ```
  police inspector agent, fantasy creature card illustration, Paris barricades of Les Misérables, sewers, cobblestones in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c81_mob3** · sprite di battaglia · **Ratto delle fogne**
  ```
  sewer rat, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Paris barricades of Les Misérables, sewers, cobblestones
  ```
- [ ] **c81_mob3_carta** · carta del Bestiario · Ratto delle fogne
  ```
  sewer rat, fantasy creature card illustration, Paris barricades of Les Misérables, sewers, cobblestones in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Javert
- [ ] **c81_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Javert, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c81_boss_sprite** · sprite di battaglia
  ```
  Javert, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Jean Valjean (Guerriero rosso, Platino, abilità «Forza del forzato»)
- [ ] **c81_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Jean Valjean, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c81_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Jean Valjean, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c81_recluta_suprema** · Mossa Suprema: «Forza del forzato»
  ```
  Jean Valjean, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, unleashing a spectacular special attack, an explosive aura punch, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c81_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Jean Valjean, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c81_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Jean Valjean, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Paris barricades of Les Misérables, sewers, cobblestones, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c81_set_guerriero** · Set della Barricata · Guerriero rosso · Raro · arma: Asta della bandiera
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Paris barricades of Les Misérables, sewers, cobblestones, no text
  ```
- [ ] **c81_set_mago** · Set del Vescovo di Digne · Mago blu · Epico · arma: Candelabro d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Paris barricades of Les Misérables, sewers, cobblestones, no text
  ```
- [ ] **c81_set_arciere** · Set del Monello di Parigi · Arciere verde · Leggendario · arma: Fionda di Parigi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Paris barricades of Les Misérables, sewers, cobblestones, no text
  ```
- [ ] **c81_set_ladro** · Set delle Fogne di Parigi · Ladro giallo · Comune · arma: Coltello della fogna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Paris barricades of Les Misérables, sewers, cobblestones, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-82"></a>
## Cap. 82 · Epoca 40 · Risorgimento

**Ambientazione:** Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily.
**Note dalla bibbia:** Diplomazia contro rivoluzione
**Tappe della mappa:** Piazze e strade del Risorgimento → La tessitura diplomatica di Cavour → Diplomazia e rivoluzione a confronto → Le sbarre lungo la via verso la piazza → L'eco tra le colonne del portico → L'ultima soglia verso la piazza centrale → Anita Garibaldi, la combattente del moto immobile.

### Scenario
- [ ] **c82_bg** · sfondo di battaglia
  ```
  Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c82_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c82_mob0** · sprite di battaglia · **Camicia rossa**
  ```
  red shirt volunteer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily
  ```
- [ ] **c82_mob0_carta** · carta del Bestiario · Camicia rossa
  ```
  red shirt volunteer, fantasy creature card illustration, Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c82_mob1** · sprite di battaglia · **Soldato borbonico**
  ```
  Bourbon soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily
  ```
- [ ] **c82_mob1_carta** · carta del Bestiario · Soldato borbonico
  ```
  Bourbon soldier, fantasy creature card illustration, Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c82_mob2** · sprite di battaglia · **Bersagliere**
  ```
  bersagliere, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily
  ```
- [ ] **c82_mob2_carta** · carta del Bestiario · Bersagliere
  ```
  bersagliere, fantasy creature card illustration, Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c82_mob3** · sprite di battaglia · **Brigante**
  ```
  southern brigand, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily
  ```
- [ ] **c82_mob3_carta** · carta del Bestiario · Brigante
  ```
  southern brigand, fantasy creature card illustration, Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Anita Garibaldi
- [ ] **c82_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Anita Garibaldi, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c82_boss_sprite** · sprite di battaglia
  ```
  Anita Garibaldi, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Camillo Benso di Cavour (Ladro giallo, Platino, abilità «Il Tessitore»)
- [ ] **c82_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Camillo Benso di Cavour, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c82_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Camillo Benso di Cavour, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c82_recluta_suprema** · Mossa Suprema: «Il Tessitore»
  ```
  Camillo Benso di Cavour, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c82_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Camillo Benso di Cavour, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c82_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Camillo Benso di Cavour, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c82_set_guerriero** · Set della Camicia rossa · Guerriero rosso · Epico · arma: Sciabola garibaldina
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, no text
  ```
- [ ] **c82_set_mago** · Set del Tessitore · Mago blu · Leggendario · arma: Trattato di Plombières
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, no text
  ```
- [ ] **c82_set_arciere** · Set del Bersagliere · Arciere verde · Comune · arma: Carabina da bersagliere
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, no text
  ```
- [ ] **c82_set_ladro** · Set della Spedizione · Ladro giallo · Raro · arma: Pugnale di Calatafimi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Italian Risorgimento, Garibaldi's red shirts, Piedmont, Sicily, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-83"></a>
## Cap. 83 · Filler 40 · Decadenza aristocratica

**Ambientazione:** aristocratic decadence, Sicilian palaces, ballrooms, decline.
**Dalla bibbia:** recluta Rosalia, ragazza della nuova borghesia ♀ · boss Principe di Montefalco, nobile al tramonto ♂
**Tappe della mappa:** Viali d'edera e ville al tramonto → La freschezza tenace di Rosalia → Il valore di ciò che si costruisce → Le porte del salone delle feste → Il Principe di Montefalco, il signore del salone immobile.

### Scenario
- [ ] **c83_bg** · sfondo di battaglia
  ```
  aristocratic decadence, Sicilian palaces, ballrooms, decline, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c83_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, aristocratic decadence, Sicilian palaces, ballrooms, decline, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c83_mob0** · sprite di battaglia · **Servitore fedele**
  ```
  loyal footman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline
  ```
- [ ] **c83_mob0_carta** · carta del Bestiario · Servitore fedele
  ```
  loyal footman, fantasy creature card illustration, aristocratic decadence, Sicilian palaces, ballrooms, decline in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c83_mob1** · sprite di battaglia · **Duellante nobile**
  ```
  noble duelist, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline
  ```
- [ ] **c83_mob1_carta** · carta del Bestiario · Duellante nobile
  ```
  noble duelist, fantasy creature card illustration, aristocratic decadence, Sicilian palaces, ballrooms, decline in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c83_mob2** · sprite di battaglia · **Contadino in rivolta**
  ```
  rebel peasant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline
  ```
- [ ] **c83_mob2_carta** · carta del Bestiario · Contadino in rivolta
  ```
  rebel peasant, fantasy creature card illustration, aristocratic decadence, Sicilian palaces, ballrooms, decline in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c83_mob3** · sprite di battaglia · **Cane da caccia**
  ```
  hunting hound, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline
  ```
- [ ] **c83_mob3_carta** · carta del Bestiario · Cane da caccia
  ```
  hunting hound, fantasy creature card illustration, aristocratic decadence, Sicilian palaces, ballrooms, decline in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Principe di Montefalco
- [ ] **c83_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Principe di Montefalco, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c83_boss_sprite** · sprite di battaglia
  ```
  Principe di Montefalco, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Rosalia (Ladro giallo, Platino, abilità «Ballo di palazzo»)
- [ ] **c83_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Rosalia, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c83_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Rosalia, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c83_recluta_suprema** · Mossa Suprema: «Ballo di palazzo»
  ```
  Rosalia, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c83_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Rosalia, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c83_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Rosalia, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: aristocratic decadence, Sicilian palaces, ballrooms, decline, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c83_set_guerriero** · Set del Principe siciliano · Guerriero rosso · Leggendario · arma: Spada da parata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline, no text
  ```
- [ ] **c83_set_mago** · Set del Ballo di palazzo · Mago blu · Comune · arma: Ventaglio di pizzo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline, no text
  ```
- [ ] **c83_set_arciere** · Set della Caccia nobile · Arciere verde · Raro · arma: Fucile da caccia nobile
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline, no text
  ```
- [ ] **c83_set_ladro** · Set della Villa in rovina · Ladro giallo · Epico · arma: Stiletto d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: aristocratic decadence, Sicilian palaces, ballrooms, decline, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-84"></a>
## Cap. 84 · Epoca 41 · Guerra di Secessione

**Ambientazione:** American Civil War, Underground Railroad, plantations, battlefields.
**Note dalla bibbia:** Generale schiavista immaginario: caricatura dei comandanti confederati
**Tappe della mappa:** Sentieri sotto le stelle e radure quiete → La guida ferma di Harriet Tubman → Il sostegno di Brace mentre Nerea resiste → Le sbarre lungo il guado → L'eco tra le pietre del presidio → L'ultima soglia verso il campo del Generale → Generale Cornelius Ferrocatene, il burattino delle catene immobili.

### Scenario
- [ ] **c84_bg** · sfondo di battaglia
  ```
  American Civil War, Underground Railroad, plantations, battlefields, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c84_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, American Civil War, Underground Railroad, plantations, battlefields, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c84_mob0** · sprite di battaglia · **Soldato confederato**
  ```
  Confederate soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Civil War, Underground Railroad, plantations, battlefields
  ```
- [ ] **c84_mob0_carta** · carta del Bestiario · Soldato confederato
  ```
  Confederate soldier, fantasy creature card illustration, American Civil War, Underground Railroad, plantations, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c84_mob1** · sprite di battaglia · **Cacciatore di taglie**
  ```
  slave catcher, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Civil War, Underground Railroad, plantations, battlefields
  ```
- [ ] **c84_mob1_carta** · carta del Bestiario · Cacciatore di taglie
  ```
  slave catcher, fantasy creature card illustration, American Civil War, Underground Railroad, plantations, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c84_mob2** · sprite di battaglia · **Cane da traccia**
  ```
  tracking bloodhound, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Civil War, Underground Railroad, plantations, battlefields
  ```
- [ ] **c84_mob2_carta** · carta del Bestiario · Cane da traccia
  ```
  tracking bloodhound, fantasy creature card illustration, American Civil War, Underground Railroad, plantations, battlefields in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c84_mob3** · sprite di battaglia · **Soldato dell'Unione**
  ```
  Union soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: American Civil War, Underground Railroad, plantations, battlefields
  ```
- [ ] **c84_mob3_carta** · carta del Bestiario · Soldato dell'Unione
  ```
  Union soldier, fantasy creature card illustration, American Civil War, Underground Railroad, plantations, battlefields in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Gen. Cornelius Ferrocatene
- [ ] **c84_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Gen. Cornelius Ferrocatene, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Civil War, Underground Railroad, plantations, battlefields, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c84_boss_sprite** · sprite di battaglia
  ```
  Gen. Cornelius Ferrocatene, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: American Civil War, Underground Railroad, plantations, battlefields, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Harriet Tubman (Arciere verde, Platino, abilità «Stella polare»)
- [ ] **c84_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Harriet Tubman, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Civil War, Underground Railroad, plantations, battlefields, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c84_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Harriet Tubman, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Civil War, Underground Railroad, plantations, battlefields, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c84_recluta_suprema** · Mossa Suprema: «Stella polare»
  ```
  Harriet Tubman, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Civil War, Underground Railroad, plantations, battlefields, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c84_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Harriet Tubman, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Civil War, Underground Railroad, plantations, battlefields, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c84_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Harriet Tubman, archer hero, outfit dominated by green, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: American Civil War, Underground Railroad, plantations, battlefields, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c84_set_guerriero** · Set dell'Unione · Guerriero rosso · Comune · arma: Sciabola da cavalleria
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: American Civil War, Underground Railroad, plantations, battlefields, no text
  ```
- [ ] **c84_set_mago** · Set della Ferrovia sotterranea · Mago blu · Raro · arma: Lanterna della fuga
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: American Civil War, Underground Railroad, plantations, battlefields, no text
  ```
- [ ] **c84_set_arciere** · Set del Tiratore scelto · Arciere verde · Epico · arma: Fucile Springfield
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: American Civil War, Underground Railroad, plantations, battlefields, no text
  ```
- [ ] **c84_set_ladro** · Set della Fuga notturna · Ladro giallo · Leggendario · arma: Coltello Bowie
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: American Civil War, Underground Railroad, plantations, battlefields, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-85"></a>
## Cap. 85 · Filler 41 · Weird West

**Ambientazione:** Weird West, haunted canyons, ghost towns, railroads.
**Dalla bibbia:** recluta Cole Harlan, pistolero ♂ · boss Rosamunda Delacroix, ereditiera del Sud ♀
**Tappe della mappa:** Canyon di polvere e rotaie nel vento → Il sangue freddo di Cole Harlan → Cosa resta quando cala la polvere → Le staccionate del ranch → Rosamunda Delacroix, l'ereditiera del dominio immobile.

### Scenario
- [ ] **c85_bg** · sfondo di battaglia
  ```
  Weird West, haunted canyons, ghost towns, railroads, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c85_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Weird West, haunted canyons, ghost towns, railroads, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c85_mob0** · sprite di battaglia · **Pistolero spettrale**
  ```
  ghost gunslinger, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Weird West, haunted canyons, ghost towns, railroads
  ```
- [ ] **c85_mob0_carta** · carta del Bestiario · Pistolero spettrale
  ```
  ghost gunslinger, fantasy creature card illustration, Weird West, haunted canyons, ghost towns, railroads in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c85_mob1** · sprite di battaglia · **Coyote demoniaco**
  ```
  demon coyote, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Weird West, haunted canyons, ghost towns, railroads
  ```
- [ ] **c85_mob1_carta** · carta del Bestiario · Coyote demoniaco
  ```
  demon coyote, fantasy creature card illustration, Weird West, haunted canyons, ghost towns, railroads in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c85_mob2** · sprite di battaglia · **Locomotiva infernale**
  ```
  hellish locomotive, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Weird West, haunted canyons, ghost towns, railroads
  ```
- [ ] **c85_mob2_carta** · carta del Bestiario · Locomotiva infernale
  ```
  hellish locomotive, fantasy creature card illustration, Weird West, haunted canyons, ghost towns, railroads in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c85_mob3** · sprite di battaglia · **Bandito**
  ```
  outlaw bandit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Weird West, haunted canyons, ghost towns, railroads
  ```
- [ ] **c85_mob3_carta** · carta del Bestiario · Bandito
  ```
  outlaw bandit, fantasy creature card illustration, Weird West, haunted canyons, ghost towns, railroads in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Rosamunda Delacroix
- [ ] **c85_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Rosamunda Delacroix, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Weird West, haunted canyons, ghost towns, railroads, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c85_boss_sprite** · sprite di battaglia
  ```
  Rosamunda Delacroix, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Weird West, haunted canyons, ghost towns, railroads, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Cole Harlan (Arciere verde, Platino, abilità «Sei colpi»)
- [ ] **c85_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Cole Harlan, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Weird West, haunted canyons, ghost towns, railroads, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c85_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Cole Harlan, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Weird West, haunted canyons, ghost towns, railroads, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c85_recluta_suprema** · Mossa Suprema: «Sei colpi»
  ```
  Cole Harlan, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Weird West, haunted canyons, ghost towns, railroads, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c85_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Cole Harlan, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Weird West, haunted canyons, ghost towns, railroads, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c85_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Cole Harlan, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Weird West, haunted canyons, ghost towns, railroads, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c85_set_guerriero** · Set del Pioniere · Guerriero rosso · Raro · arma: Accetta del pioniere
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: Weird West, haunted canyons, ghost towns, railroads, no text
  ```
- [ ] **c85_set_mago** · Set dello Sciamano del canyon · Mago blu · Epico · arma: Bastone del canyon
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic staff, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: Weird West, haunted canyons, ghost towns, railroads, no text
  ```
- [ ] **c85_set_arciere** · Set del Pistolero · Arciere verde · Leggendario · arma: Revolver d'argento
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: Weird West, haunted canyons, ghost towns, railroads, no text
  ```
- [ ] **c85_set_ladro** · Set del Bandito senza volto · Ladro giallo · Comune · arma: Coltello del bandito
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: Weird West, haunted canyons, ghost towns, railroads, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-86"></a>
## Cap. 86 · Epoca 42 · Seconda Rivoluzione Industriale

**Ambientazione:** Second Industrial Revolution, electric lights, Paris world fair, laboratories.
**Tappe della mappa:** Linee elettriche e cortili di laboratorio → La dedizione ostinata di Marie Curie → Il sostegno di Brace mentre Nerea resiste → Le barriere della sala generatori → L'eco tra i trasformatori → L'ultima soglia verso la centrale → Thomas Edison, il custode del circuito immobile.

### Scenario
- [ ] **c86_bg** · sfondo di battaglia
  ```
  Second Industrial Revolution, electric lights, Paris world fair, laboratories, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c86_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Second Industrial Revolution, electric lights, Paris world fair, laboratories, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c86_mob0** · sprite di battaglia · **Automa elettrico**
  ```
  electric automaton, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories
  ```
- [ ] **c86_mob0_carta** · carta del Bestiario · Automa elettrico
  ```
  electric automaton, fantasy creature card illustration, Second Industrial Revolution, electric lights, Paris world fair, laboratories in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c86_mob1** · sprite di battaglia · **Dinamo vivente**
  ```
  living dynamo, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories
  ```
- [ ] **c86_mob1_carta** · carta del Bestiario · Dinamo vivente
  ```
  living dynamo, fantasy creature card illustration, Second Industrial Revolution, electric lights, Paris world fair, laboratories in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c86_mob2** · sprite di battaglia · **Operaio dell'acciaieria**
  ```
  steel worker, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories
  ```
- [ ] **c86_mob2_carta** · carta del Bestiario · Operaio dell'acciaieria
  ```
  steel worker, fantasy creature card illustration, Second Industrial Revolution, electric lights, Paris world fair, laboratories in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c86_mob3** · sprite di battaglia · **Fantasma radioattivo**
  ```
  glowing radium specter, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories
  ```
- [ ] **c86_mob3_carta** · carta del Bestiario · Fantasma radioattivo
  ```
  glowing radium specter, fantasy creature card illustration, Second Industrial Revolution, electric lights, Paris world fair, laboratories in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Thomas Edison
- [ ] **c86_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Thomas Edison, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c86_boss_sprite** · sprite di battaglia
  ```
  Thomas Edison, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Marie Curie (Mago blu, Platino, abilità «Radiazione»)
- [ ] **c86_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Marie Curie, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c86_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Marie Curie, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c86_recluta_suprema** · Mossa Suprema: «Radiazione»
  ```
  Marie Curie, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c86_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Marie Curie, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c86_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Marie Curie, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Second Industrial Revolution, electric lights, Paris world fair, laboratories, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c86_set_guerriero** · Set dell'Acciaieria · Guerriero rosso · Epico · arma: Maglio d'acciaio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories, no text
  ```
- [ ] **c86_set_mago** · Set del Radio · Mago blu · Leggendario · arma: Sfera di radio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories, no text
  ```
- [ ] **c86_set_arciere** · Set dell'Esposizione universale · Arciere verde · Comune · arma: Carabina elettrica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories, no text
  ```
- [ ] **c86_set_ladro** · Set del Gasometro · Ladro giallo · Raro · arma: Coltello del gasometro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Second Industrial Revolution, electric lights, Paris world fair, laboratories, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-87"></a>
## Cap. 87 · Filler 42 · Viaggi straordinari

**Ambientazione:** Jules Verne extraordinary voyages, submarine, balloons, deep sea.
**Dalla bibbia:** recluta Capitano Nemo ♂ · boss Mina Harker ♀ (posseduta da Dracula: tema pieno)
**Tappe della mappa:** Passerelle d'acciaio e abissi illuminati → L'orgoglio solitario del Capitano Nemo → Il confine tra rifugio e isolamento → Le paratie della sala d'osservazione → Mina Harker, posseduta dal vincolo immobile.

### Scenario
- [ ] **c87_bg** · sfondo di battaglia
  ```
  Jules Verne extraordinary voyages, submarine, balloons, deep sea, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c87_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, Jules Verne extraordinary voyages, submarine, balloons, deep sea, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c87_mob0** · sprite di battaglia · **Calamaro gigante**
  ```
  giant squid, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea
  ```
- [ ] **c87_mob0_carta** · carta del Bestiario · Calamaro gigante
  ```
  giant squid, fantasy creature card illustration, Jules Verne extraordinary voyages, submarine, balloons, deep sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c87_mob1** · sprite di battaglia · **Palombaro**
  ```
  deep sea diver, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea
  ```
- [ ] **c87_mob1_carta** · carta del Bestiario · Palombaro
  ```
  deep sea diver, fantasy creature card illustration, Jules Verne extraordinary voyages, submarine, balloons, deep sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c87_mob2** · sprite di battaglia · **Pirata dell'aria**
  ```
  sky pirate, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea
  ```
- [ ] **c87_mob2_carta** · carta del Bestiario · Pirata dell'aria
  ```
  sky pirate, fantasy creature card illustration, Jules Verne extraordinary voyages, submarine, balloons, deep sea in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c87_mob3** · sprite di battaglia · **Squalo meccanico**
  ```
  mechanical shark, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea
  ```
- [ ] **c87_mob3_carta** · carta del Bestiario · Squalo meccanico
  ```
  mechanical shark, fantasy creature card illustration, Jules Verne extraordinary voyages, submarine, balloons, deep sea in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Mina Harker
- [ ] **c87_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Mina Harker, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c87_boss_sprite** · sprite di battaglia
  ```
  Mina Harker, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Capitano Nemo (Guerriero rosso, Platino, abilità «Rostro del Nautilus»)
- [ ] **c87_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Capitano Nemo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c87_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Capitano Nemo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c87_recluta_suprema** · Mossa Suprema: «Rostro del Nautilus»
  ```
  Capitano Nemo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c87_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Capitano Nemo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c87_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Capitano Nemo, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: Jules Verne extraordinary voyages, submarine, balloons, deep sea, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c87_set_guerriero** · Set del Palombaro · Guerriero rosso · Leggendario · arma: Arpione del palombaro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea, no text
  ```
- [ ] **c87_set_mago** · Set del Nautilus · Mago blu · Comune · arma: Sfera dell'abisso
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea, no text
  ```
- [ ] **c87_set_arciere** · Set del Pallone aerostatico · Arciere verde · Raro · arma: Fucile elettrico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea, no text
  ```
- [ ] **c87_set_ladro** · Set del Giro del mondo · Ladro giallo · Epico · arma: Pugnale del giramondo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: Jules Verne extraordinary voyages, submarine, balloons, deep sea, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-88"></a>
## Cap. 88 · Epoca 43 · Prima Guerra Mondiale

**Ambientazione:** World War I, trenches, no man's land, biplanes.
**Note dalla bibbia:** Caricatura dell'imperatore tedesco (elmo chiodato, baffi all'insù). Edith Cavell compare nel menu Trama
**Tappe della mappa:** Viali spogli e piazze di attesa → La visione d'intesa di Woodrow Wilson → Gnocco — il padre o la verità → Le sbarre della cancelleria → L'eco tra le colonne del palazzo → L'ultima soglia verso la sala del comando → Kaiser Baffobronzo, il sovrano dell'elmo immobile.

### Scenario
- [ ] **c88_bg** · sfondo di battaglia
  ```
  World War I, trenches, no man's land, biplanes, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c88_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, World War I, trenches, no man's land, biplanes, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c88_mob0** · sprite di battaglia · **Fante**
  ```
  WWI infantryman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War I, trenches, no man's land, biplanes
  ```
- [ ] **c88_mob0_carta** · carta del Bestiario · Fante
  ```
  WWI infantryman, fantasy creature card illustration, World War I, trenches, no man's land, biplanes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c88_mob1** · sprite di battaglia · **Biplano**
  ```
  biplane, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War I, trenches, no man's land, biplanes
  ```
- [ ] **c88_mob1_carta** · carta del Bestiario · Biplano
  ```
  biplane, fantasy creature card illustration, World War I, trenches, no man's land, biplanes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c88_mob2** · sprite di battaglia · **Carro armato**
  ```
  early tank, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War I, trenches, no man's land, biplanes
  ```
- [ ] **c88_mob2_carta** · carta del Bestiario · Carro armato
  ```
  early tank, fantasy creature card illustration, World War I, trenches, no man's land, biplanes in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c88_mob3** · sprite di battaglia · **Mitragliere**
  ```
  machine gunner, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War I, trenches, no man's land, biplanes
  ```
- [ ] **c88_mob3_carta** · carta del Bestiario · Mitragliere
  ```
  machine gunner, fantasy creature card illustration, World War I, trenches, no man's land, biplanes in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Kaiser Baffobronzo
- [ ] **c88_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Kaiser Baffobronzo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c88_boss_sprite** · sprite di battaglia
  ```
  Kaiser Baffobronzo, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Woodrow Wilson (Guerriero rosso, Platino, abilità «Quattordici punti»)
- [ ] **c88_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Woodrow Wilson, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c88_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Woodrow Wilson, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c88_recluta_suprema** · Mossa Suprema: «Quattordici punti»
  ```
  Woodrow Wilson, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, unleashing a spectacular special attack, a shining protective barrier over the team, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c88_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Woodrow Wilson, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c88_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Woodrow Wilson, warrior hero, outfit dominated by red, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War I, trenches, no man's land, biplanes, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c88_set_guerriero** · Set della Trincea · Guerriero rosso · Comune · arma: Baionetta da trincea
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: World War I, trenches, no man's land, biplanes, no text
  ```
- [ ] **c88_set_mago** · Set dei Quattordici Punti · Mago blu · Raro · arma: Trattato di pace
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: World War I, trenches, no man's land, biplanes, no text
  ```
- [ ] **c88_set_arciere** · Set dell'Asso del cielo · Arciere verde · Epico · arma: Fucile da trincea
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: World War I, trenches, no man's land, biplanes, no text
  ```
- [ ] **c88_set_ladro** · Set della Terra di nessuno · Ladro giallo · Leggendario · arma: Coltello da trincea
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: World War I, trenches, no man's land, biplanes, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-89"></a>
## Cap. 89 · Filler 43 · Dieselpunk delle trincee

**Ambientazione:** dieselpunk trenches, mechs, gas masks, zeppelins.
**Dalla bibbia:** recluta Ida Croce, infermiera in armatura dieselpunk ♀ · boss Hans Lindner, soldato diventato macchina ♂
**Tappe della mappa:** Passerelle di ferro e vapori di gasolio → La cura protettiva di Ida Croce → Il confine tra corazza e umanità → Le sbarre della sala motori → Hans Lindner, il soldato della macchina immobile.

### Scenario
- [ ] **c89_bg** · sfondo di battaglia
  ```
  dieselpunk trenches, mechs, gas masks, zeppelins, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c89_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, dieselpunk trenches, mechs, gas masks, zeppelins, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c89_mob0** · sprite di battaglia · **Soldato meccanico**
  ```
  diesel mech soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dieselpunk trenches, mechs, gas masks, zeppelins
  ```
- [ ] **c89_mob0_carta** · carta del Bestiario · Soldato meccanico
  ```
  diesel mech soldier, fantasy creature card illustration, dieselpunk trenches, mechs, gas masks, zeppelins in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c89_mob1** · sprite di battaglia · **Zeppelin**
  ```
  war zeppelin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dieselpunk trenches, mechs, gas masks, zeppelins
  ```
- [ ] **c89_mob1_carta** · carta del Bestiario · Zeppelin
  ```
  war zeppelin, fantasy creature card illustration, dieselpunk trenches, mechs, gas masks, zeppelins in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c89_mob2** · sprite di battaglia · **Mostro del gas**
  ```
  gas cloud monster, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dieselpunk trenches, mechs, gas masks, zeppelins
  ```
- [ ] **c89_mob2_carta** · carta del Bestiario · Mostro del gas
  ```
  gas cloud monster, fantasy creature card illustration, dieselpunk trenches, mechs, gas masks, zeppelins in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c89_mob3** · sprite di battaglia · **Ratto delle trincee**
  ```
  trench rat, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: dieselpunk trenches, mechs, gas masks, zeppelins
  ```
- [ ] **c89_mob3_carta** · carta del Bestiario · Ratto delle trincee
  ```
  trench rat, fantasy creature card illustration, dieselpunk trenches, mechs, gas masks, zeppelins in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hans Lindner
- [ ] **c89_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hans Lindner, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: dieselpunk trenches, mechs, gas masks, zeppelins, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c89_boss_sprite** · sprite di battaglia
  ```
  Hans Lindner, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: dieselpunk trenches, mechs, gas masks, zeppelins, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ida Croce (Mago blu, Platino, abilità «Corsia da campo»)
- [ ] **c89_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ida Croce, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dieselpunk trenches, mechs, gas masks, zeppelins, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c89_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ida Croce, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dieselpunk trenches, mechs, gas masks, zeppelins, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c89_recluta_suprema** · Mossa Suprema: «Corsia da campo»
  ```
  Ida Croce, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dieselpunk trenches, mechs, gas masks, zeppelins, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c89_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ida Croce, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dieselpunk trenches, mechs, gas masks, zeppelins, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c89_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ida Croce, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: dieselpunk trenches, mechs, gas masks, zeppelins, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c89_set_guerriero** · Set del Corazzato · Guerriero rosso · Raro · arma: Pugno idraulico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: dieselpunk trenches, mechs, gas masks, zeppelins, no text
  ```
- [ ] **c89_set_mago** · Set dello Zeppelin · Mago blu · Epico · arma: Sfera a diesel
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: dieselpunk trenches, mechs, gas masks, zeppelins, no text
  ```
- [ ] **c89_set_arciere** · Set dell'Ardito · Arciere verde · Leggendario · arma: Moschetto a pistoni
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: dieselpunk trenches, mechs, gas masks, zeppelins, no text
  ```
- [ ] **c89_set_ladro** · Set della Maschera antigas · Ladro giallo · Comune · arma: Lame dentate
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: dieselpunk trenches, mechs, gas masks, zeppelins, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-90"></a>
## Cap. 90 · Epoca 44 · Rivoluzione Russa

**Ambientazione:** Russian Revolution, Petrograd, Winter Palace, armored trains.
**Tappe della mappa:** Piazze d'inverno e binari → La voce aperta di Aleksandra Kollontaj → Nerea e la boccetta — la scelta decisiva → Le sbarre della stazione → L'eco tra le colonne della sala → L'ultima soglia verso la sala principale → Vladimir Lenin, il custode dell'assetto immobile.

### Scenario
- [ ] **c90_bg** · sfondo di battaglia
  ```
  Russian Revolution, Petrograd, Winter Palace, armored trains, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c90_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Russian Revolution, Petrograd, Winter Palace, armored trains, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c90_mob0** · sprite di battaglia · **Cosacco**
  ```
  Cossack cavalry, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Russian Revolution, Petrograd, Winter Palace, armored trains
  ```
- [ ] **c90_mob0_carta** · carta del Bestiario · Cosacco
  ```
  Cossack cavalry, fantasy creature card illustration, Russian Revolution, Petrograd, Winter Palace, armored trains in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c90_mob1** · sprite di battaglia · **Guardia rossa**
  ```
  Red Guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Russian Revolution, Petrograd, Winter Palace, armored trains
  ```
- [ ] **c90_mob1_carta** · carta del Bestiario · Guardia rossa
  ```
  Red Guard, fantasy creature card illustration, Russian Revolution, Petrograd, Winter Palace, armored trains in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c90_mob2** · sprite di battaglia · **Ufficiale bianco**
  ```
  White Army officer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Russian Revolution, Petrograd, Winter Palace, armored trains
  ```
- [ ] **c90_mob2_carta** · carta del Bestiario · Ufficiale bianco
  ```
  White Army officer, fantasy creature card illustration, Russian Revolution, Petrograd, Winter Palace, armored trains in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c90_mob3** · sprite di battaglia · **Treno blindato**
  ```
  armored train, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Russian Revolution, Petrograd, Winter Palace, armored trains
  ```
- [ ] **c90_mob3_carta** · carta del Bestiario · Treno blindato
  ```
  armored train, fantasy creature card illustration, Russian Revolution, Petrograd, Winter Palace, armored trains in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Vladimir Lenin
- [ ] **c90_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Vladimir Lenin, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c90_boss_sprite** · sprite di battaglia
  ```
  Vladimir Lenin, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Aleksandra Kollontaj (Guerriero rosso, Platino, abilità «Assalto rosso»)
- [ ] **c90_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Aleksandra Kollontaj, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c90_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Aleksandra Kollontaj, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c90_recluta_suprema** · Mossa Suprema: «Assalto rosso»
  ```
  Aleksandra Kollontaj, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, unleashing a spectacular special attack, a sweeping strike that hits every enemy, red energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c90_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Aleksandra Kollontaj, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, alternative festive outfit, still mostly red, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c90_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Aleksandra Kollontaj, warrior hero, outfit dominated by red, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Russian Revolution, Petrograd, Winter Palace, armored trains, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c90_set_guerriero** · Set della Guardia rossa · Guerriero rosso · Epico · arma: Sciabola cosacca
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Russian Revolution, Petrograd, Winter Palace, armored trains, no text
  ```
- [ ] **c90_set_mago** · Set della Commissaria · Mago blu · Leggendario · arma: Manifesto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Russian Revolution, Petrograd, Winter Palace, armored trains, no text
  ```
- [ ] **c90_set_arciere** · Set dell'Incrociatore Aurora · Arciere verde · Comune · arma: Fucile Mosin
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Russian Revolution, Petrograd, Winter Palace, armored trains, no text
  ```
- [ ] **c90_set_ladro** · Set del Palazzo d'Inverno · Ladro giallo · Raro · arma: Coltello dello zar
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Russian Revolution, Petrograd, Winter Palace, armored trains, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-91"></a>
## Cap. 91 · Filler 44 · Red Fantasy

**Ambientazione:** red fantasy, snowy taiga, folklore witches, iron bears.
**Dalla bibbia:** recluta Vera Snežnaja, medico sul treno blindato ♀ · boss Rasputin ♂ (storico, al posto di Živago)
**Tappe della mappa:** Vagoni blindati e binari nella neve → La lucidità medica di Vera Snežnaja → Il confine tra cura e dominio → Le porte blindate tra i vagoni → Rasputin, il signore del vincolo immobile.

### Scenario
- [ ] **c91_bg** · sfondo di battaglia
  ```
  red fantasy, snowy taiga, folklore witches, iron bears, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c91_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, red fantasy, snowy taiga, folklore witches, iron bears, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c91_mob0** · sprite di battaglia · **Orso di ferro**
  ```
  iron bear, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: red fantasy, snowy taiga, folklore witches, iron bears
  ```
- [ ] **c91_mob0_carta** · carta del Bestiario · Orso di ferro
  ```
  iron bear, fantasy creature card illustration, red fantasy, snowy taiga, folklore witches, iron bears in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c91_mob1** · sprite di battaglia · **Lupo della taiga**
  ```
  taiga wolf, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: red fantasy, snowy taiga, folklore witches, iron bears
  ```
- [ ] **c91_mob1_carta** · carta del Bestiario · Lupo della taiga
  ```
  taiga wolf, fantasy creature card illustration, red fantasy, snowy taiga, folklore witches, iron bears in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c91_mob2** · sprite di battaglia · **Spirito della neve**
  ```
  snow spirit, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: red fantasy, snowy taiga, folklore witches, iron bears
  ```
- [ ] **c91_mob2_carta** · carta del Bestiario · Spirito della neve
  ```
  snow spirit, fantasy creature card illustration, red fantasy, snowy taiga, folklore witches, iron bears in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c91_mob3** · sprite di battaglia · **Soldato di ghiaccio**
  ```
  ice soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: red fantasy, snowy taiga, folklore witches, iron bears
  ```
- [ ] **c91_mob3_carta** · carta del Bestiario · Soldato di ghiaccio
  ```
  ice soldier, fantasy creature card illustration, red fantasy, snowy taiga, folklore witches, iron bears in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Rasputin
- [ ] **c91_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Rasputin, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: red fantasy, snowy taiga, folklore witches, iron bears, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c91_boss_sprite** · sprite di battaglia
  ```
  Rasputin, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: red fantasy, snowy taiga, folklore witches, iron bears, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Vera Snežnaja (Mago blu, Platino, abilità «Treno ospedale»)
- [ ] **c91_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Vera Snežnaja, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: red fantasy, snowy taiga, folklore witches, iron bears, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c91_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Vera Snežnaja, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: red fantasy, snowy taiga, folklore witches, iron bears, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c91_recluta_suprema** · Mossa Suprema: «Treno ospedale»
  ```
  Vera Snežnaja, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: red fantasy, snowy taiga, folklore witches, iron bears, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c91_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Vera Snežnaja, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: red fantasy, snowy taiga, folklore witches, iron bears, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c91_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Vera Snežnaja, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: red fantasy, snowy taiga, folklore witches, iron bears, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c91_set_guerriero** · Set dell'Orso di ferro · Guerriero rosso · Leggendario · arma: Martello stellato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: red fantasy, snowy taiga, folklore witches, iron bears, no text
  ```
- [ ] **c91_set_mago** · Set della Strega della neve · Mago blu · Comune · arma: Sfera di ghiaccio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: red fantasy, snowy taiga, folklore witches, iron bears, no text
  ```
- [ ] **c91_set_arciere** · Set della Steppa bianca · Arciere verde · Raro · arma: Arco di betulla
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: red fantasy, snowy taiga, folklore witches, iron bears, no text
  ```
- [ ] **c91_set_ladro** · Set della Strega della foresta · Ladro giallo · Epico · arma: Artigli della strega
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: red fantasy, snowy taiga, folklore witches, iron bears, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-92"></a>
## Cap. 92 · Epoca 45 · Depressione e Totalitarismi

**Ambientazione:** Great Depression and totalitarianism, rallies, secret police, exile.
**Note dalla bibbia:** Dittatore immaginario, caricatura dei tiranni dell'epoca: balcone, megafono, divise
**Tappe della mappa:** Piazze grigie e facciate severe → Il pensiero lucido di Hannah Arendt → Il peso della responsabilità e la parola libera → Le transenne verso il balcone → L'eco tra le colonne della facciata → L'ultima soglia verso il balcone → Il Grande Oratore, il dittatore del balcone immobile.

### Scenario
- [ ] **c92_bg** · sfondo di battaglia
  ```
  Great Depression and totalitarianism, rallies, secret police, exile, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c92_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Great Depression and totalitarianism, rallies, secret police, exile, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c92_mob0** · sprite di battaglia · **Poliziotto segreto**
  ```
  secret police agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Great Depression and totalitarianism, rallies, secret police, exile
  ```
- [ ] **c92_mob0_carta** · carta del Bestiario · Poliziotto segreto
  ```
  secret police agent, fantasy creature card illustration, Great Depression and totalitarianism, rallies, secret police, exile in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c92_mob1** · sprite di battaglia · **Squadrista**
  ```
  blackshirt thug, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Great Depression and totalitarianism, rallies, secret police, exile
  ```
- [ ] **c92_mob1_carta** · carta del Bestiario · Squadrista
  ```
  blackshirt thug, fantasy creature card illustration, Great Depression and totalitarianism, rallies, secret police, exile in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c92_mob2** · sprite di battaglia · **Propagandista**
  ```
  propaganda megaphone man, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Great Depression and totalitarianism, rallies, secret police, exile
  ```
- [ ] **c92_mob2_carta** · carta del Bestiario · Propagandista
  ```
  propaganda megaphone man, fantasy creature card illustration, Great Depression and totalitarianism, rallies, secret police, exile in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c92_mob3** · sprite di battaglia · **Gangster**
  ```
  gangster, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Great Depression and totalitarianism, rallies, secret police, exile
  ```
- [ ] **c92_mob3_carta** · carta del Bestiario · Gangster
  ```
  gangster, fantasy creature card illustration, Great Depression and totalitarianism, rallies, secret police, exile in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Il Grande Oratore
- [ ] **c92_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Il Grande Oratore, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Great Depression and totalitarianism, rallies, secret police, exile, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c92_boss_sprite** · sprite di battaglia
  ```
  Il Grande Oratore, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Great Depression and totalitarianism, rallies, secret police, exile, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Hannah Arendt (Mago blu, Platino, abilità «Vita activa»)
- [ ] **c92_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Hannah Arendt, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Great Depression and totalitarianism, rallies, secret police, exile, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c92_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Hannah Arendt, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Great Depression and totalitarianism, rallies, secret police, exile, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c92_recluta_suprema** · Mossa Suprema: «Vita activa»
  ```
  Hannah Arendt, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Great Depression and totalitarianism, rallies, secret police, exile, unleashing a spectacular special attack, a swirling tide of blue gems, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c92_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Hannah Arendt, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Great Depression and totalitarianism, rallies, secret police, exile, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c92_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Hannah Arendt, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Great Depression and totalitarianism, rallies, secret police, exile, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c92_set_guerriero** · Set della Brigata internazionale · Guerriero rosso · Comune · arma: Baionetta di Spagna
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Great Depression and totalitarianism, rallies, secret police, exile, no text
  ```
- [ ] **c92_set_mago** · Set della Pensatrice esule · Mago blu · Raro · arma: Taccuino dell'esule
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Great Depression and totalitarianism, rallies, secret police, exile, no text
  ```
- [ ] **c92_set_arciere** · Set della Resistenza · Arciere verde · Epico · arma: Fucile della resistenza
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Great Depression and totalitarianism, rallies, secret police, exile, no text
  ```
- [ ] **c92_set_ladro** · Set del Visto falso · Ladro giallo · Leggendario · arma: Taglierino del falsario
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Great Depression and totalitarianism, rallies, secret police, exile, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-93"></a>
## Cap. 93 · Filler 45 · Pulp anni '30

**Ambientazione:** pulp 1930s adventure, lost temples, seaplanes, idols.
**Dalla bibbia:** recluta Prof. Jack Calloway, archeologo avventuriero ♂ · boss Rita Malloy, aviatrice contrabbandiera che colleziona reliquie ♀
**Tappe della mappa:** Sentieri tra le rovine e eliche nel vento → Lo spirito d'avventura del Prof. Jack Calloway → Il valore di ciò che non si nasconde → Le sbarre del deposito → Rita Malloy, l'aviatrice del forziere immobile.

### Scenario
- [ ] **c93_bg** · sfondo di battaglia
  ```
  pulp 1930s adventure, lost temples, seaplanes, idols, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c93_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, pulp 1930s adventure, lost temples, seaplanes, idols, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c93_mob0** · sprite di battaglia · **Mummia**
  ```
  mummy, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: pulp 1930s adventure, lost temples, seaplanes, idols
  ```
- [ ] **c93_mob0_carta** · carta del Bestiario · Mummia
  ```
  mummy, fantasy creature card illustration, pulp 1930s adventure, lost temples, seaplanes, idols in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c93_mob1** · sprite di battaglia · **Mercenario**
  ```
  pulp mercenary, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: pulp 1930s adventure, lost temples, seaplanes, idols
  ```
- [ ] **c93_mob1_carta** · carta del Bestiario · Mercenario
  ```
  pulp mercenary, fantasy creature card illustration, pulp 1930s adventure, lost temples, seaplanes, idols in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c93_mob2** · sprite di battaglia · **Idolo vivente**
  ```
  living idol, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: pulp 1930s adventure, lost temples, seaplanes, idols
  ```
- [ ] **c93_mob2_carta** · carta del Bestiario · Idolo vivente
  ```
  living idol, fantasy creature card illustration, pulp 1930s adventure, lost temples, seaplanes, idols in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c93_mob3** · sprite di battaglia · **Serpente del tempio**
  ```
  temple snake, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: pulp 1930s adventure, lost temples, seaplanes, idols
  ```
- [ ] **c93_mob3_carta** · carta del Bestiario · Serpente del tempio
  ```
  temple snake, fantasy creature card illustration, pulp 1930s adventure, lost temples, seaplanes, idols in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Rita Malloy
- [ ] **c93_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Rita Malloy, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: pulp 1930s adventure, lost temples, seaplanes, idols, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c93_boss_sprite** · sprite di battaglia
  ```
  Rita Malloy, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: pulp 1930s adventure, lost temples, seaplanes, idols, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Prof. Jack Calloway (Ladro giallo, Platino, abilità «Idolo d'oro»)
- [ ] **c93_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Prof. Jack Calloway, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: pulp 1930s adventure, lost temples, seaplanes, idols, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c93_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Prof. Jack Calloway, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: pulp 1930s adventure, lost temples, seaplanes, idols, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c93_recluta_suprema** · Mossa Suprema: «Idolo d'oro»
  ```
  Prof. Jack Calloway, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: pulp 1930s adventure, lost temples, seaplanes, idols, unleashing a spectacular special attack, turning gems golden with a flourish, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c93_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Prof. Jack Calloway, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: pulp 1930s adventure, lost temples, seaplanes, idols, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c93_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Prof. Jack Calloway, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: pulp 1930s adventure, lost temples, seaplanes, idols, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c93_set_guerriero** · Set dell'Esploratore · Guerriero rosso · Raro · arma: Machete
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: pulp 1930s adventure, lost temples, seaplanes, idols, no text
  ```
- [ ] **c93_set_mago** · Set dell'Idolo d'oro · Mago blu · Epico · arma: Idolo d'oro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: pulp 1930s adventure, lost temples, seaplanes, idols, no text
  ```
- [ ] **c93_set_arciere** · Set del Pilota d'idrovolante · Arciere verde · Leggendario · arma: Pistola da segnalazione
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: pulp 1930s adventure, lost temples, seaplanes, idols, no text
  ```
- [ ] **c93_set_ladro** · Set del Tempio perduto · Ladro giallo · Comune · arma: Coltello del tempio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: pulp 1930s adventure, lost temples, seaplanes, idols, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-94"></a>
## Cap. 94 · Epoca 46 · Seconda Guerra Mondiale

**Ambientazione:** World War II, French Resistance, paratroopers, occupied villages.
**Note dalla bibbia:** Nancy Wake al posto di Anna Frank; Churchill boss «non ci arrenderemo mai» portato all'ossessione
**Tappe della mappa:** Viali oscurati e comunicazioni d'ombra → L'astuzia di Nancy Wake, «Topo Bianco» → Il confine tra fermezza e ostinazione cieca → Le barriere verso l'ufficio del comando → L'eco tra le colonne dell'ingresso → L'ultima soglia verso la sala del comando → Winston Churchill, l'ostinato del fronte immobile.

### Scenario
- [ ] **c94_bg** · sfondo di battaglia
  ```
  World War II, French Resistance, paratroopers, occupied villages, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c94_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, World War II, French Resistance, paratroopers, occupied villages, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c94_mob0** · sprite di battaglia · **Soldato occupante**
  ```
  occupying soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War II, French Resistance, paratroopers, occupied villages
  ```
- [ ] **c94_mob0_carta** · carta del Bestiario · Soldato occupante
  ```
  occupying soldier, fantasy creature card illustration, World War II, French Resistance, paratroopers, occupied villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c94_mob1** · sprite di battaglia · **Paracadutista**
  ```
  paratrooper, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War II, French Resistance, paratroopers, occupied villages
  ```
- [ ] **c94_mob1_carta** · carta del Bestiario · Paracadutista
  ```
  paratrooper, fantasy creature card illustration, World War II, French Resistance, paratroopers, occupied villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c94_mob2** · sprite di battaglia · **Carro armato**
  ```
  WWII tank, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War II, French Resistance, paratroopers, occupied villages
  ```
- [ ] **c94_mob2_carta** · carta del Bestiario · Carro armato
  ```
  WWII tank, fantasy creature card illustration, World War II, French Resistance, paratroopers, occupied villages in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c94_mob3** · sprite di battaglia · **Cane da guardia**
  ```
  guard dog, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: World War II, French Resistance, paratroopers, occupied villages
  ```
- [ ] **c94_mob3_carta** · carta del Bestiario · Cane da guardia
  ```
  guard dog, fantasy creature card illustration, World War II, French Resistance, paratroopers, occupied villages in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Winston Churchill
- [ ] **c94_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Winston Churchill, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War II, French Resistance, paratroopers, occupied villages, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c94_boss_sprite** · sprite di battaglia
  ```
  Winston Churchill, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: World War II, French Resistance, paratroopers, occupied villages, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Nancy Wake (Ladro giallo, Platino, abilità «Topo bianco»)
- [ ] **c94_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Nancy Wake, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: World War II, French Resistance, paratroopers, occupied villages, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c94_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Nancy Wake, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: World War II, French Resistance, paratroopers, occupied villages, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c94_recluta_suprema** · Mossa Suprema: «Topo bianco»
  ```
  Nancy Wake, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: World War II, French Resistance, paratroopers, occupied villages, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c94_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Nancy Wake, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: World War II, French Resistance, paratroopers, occupied villages, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c94_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Nancy Wake, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: World War II, French Resistance, paratroopers, occupied villages, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c94_set_guerriero** · Set del Commando · Guerriero rosso · Epico · arma: Machete da giungla
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: World War II, French Resistance, paratroopers, occupied villages, no text
  ```
- [ ] **c94_set_mago** · Set della Radio clandestina · Mago blu · Leggendario · arma: Radio da campo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: World War II, French Resistance, paratroopers, occupied villages, no text
  ```
- [ ] **c94_set_arciere** · Set del Cecchino · Arciere verde · Comune · arma: Fucile da cecchino
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: World War II, French Resistance, paratroopers, occupied villages, no text
  ```
- [ ] **c94_set_ladro** · Set del Topo bianco · Ladro giallo · Raro · arma: Pugnale della resistenza
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: World War II, French Resistance, paratroopers, occupied villages, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-95"></a>
## Cap. 95 · Filler 46 · Weird WWII

**Ambientazione:** weird WWII, occult experiments, super soldiers, mecha.
**Dalla bibbia:** recluta Agente Margot Laine ♀ · boss Tom Valiant, supersoldato senza bandiera ♂
**Tappe della mappa:** Corridoi di bunker e lampade bizzarre → L'intuito freddo dell'Agente Margot Laine → Il limite della forza senza misura → Le porte blindate del laboratorio → Tom Valiant, il supersoldato del blocco immobile.

### Scenario
- [ ] **c95_bg** · sfondo di battaglia
  ```
  weird WWII, occult experiments, super soldiers, mecha, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c95_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, weird WWII, occult experiments, super soldiers, mecha, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c95_mob0** · sprite di battaglia · **Soldato occulto**
  ```
  occult soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: weird WWII, occult experiments, super soldiers, mecha
  ```
- [ ] **c95_mob0_carta** · carta del Bestiario · Soldato occulto
  ```
  occult soldier, fantasy creature card illustration, weird WWII, occult experiments, super soldiers, mecha in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c95_mob1** · sprite di battaglia · **Esoscheletro**
  ```
  exoskeleton trooper, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: weird WWII, occult experiments, super soldiers, mecha
  ```
- [ ] **c95_mob1_carta** · carta del Bestiario · Esoscheletro
  ```
  exoskeleton trooper, fantasy creature card illustration, weird WWII, occult experiments, super soldiers, mecha in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c95_mob2** · sprite di battaglia · **Zombie di laboratorio**
  ```
  lab zombie, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: weird WWII, occult experiments, super soldiers, mecha
  ```
- [ ] **c95_mob2_carta** · carta del Bestiario · Zombie di laboratorio
  ```
  lab zombie, fantasy creature card illustration, weird WWII, occult experiments, super soldiers, mecha in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c95_mob3** · sprite di battaglia · **Drone a elica**
  ```
  propeller drone, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: weird WWII, occult experiments, super soldiers, mecha
  ```
- [ ] **c95_mob3_carta** · carta del Bestiario · Drone a elica
  ```
  propeller drone, fantasy creature card illustration, weird WWII, occult experiments, super soldiers, mecha in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Tom Valiant
- [ ] **c95_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Tom Valiant, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: weird WWII, occult experiments, super soldiers, mecha, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c95_boss_sprite** · sprite di battaglia
  ```
  Tom Valiant, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: weird WWII, occult experiments, super soldiers, mecha, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Agente Margot Laine (Ladro giallo, Platino, abilità «Agente doppio»)
- [ ] **c95_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Agente Margot Laine, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: weird WWII, occult experiments, super soldiers, mecha, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c95_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Agente Margot Laine, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: weird WWII, occult experiments, super soldiers, mecha, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c95_recluta_suprema** · Mossa Suprema: «Agente doppio»
  ```
  Agente Margot Laine, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: weird WWII, occult experiments, super soldiers, mecha, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c95_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Agente Margot Laine, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: weird WWII, occult experiments, super soldiers, mecha, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c95_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Agente Margot Laine, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: weird WWII, occult experiments, super soldiers, mecha, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c95_set_guerriero** · Set dell'Esoscheletro · Guerriero rosso · Leggendario · arma: Pugno corazzato
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: weird WWII, occult experiments, super soldiers, mecha, no text
  ```
- [ ] **c95_set_mago** · Set dell'Occultista · Mago blu · Comune · arma: Tomo occulto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: weird WWII, occult experiments, super soldiers, mecha, no text
  ```
- [ ] **c95_set_arciere** · Set della Contraerea · Arciere verde · Raro · arma: Fucile a raggi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: weird WWII, occult experiments, super soldiers, mecha, no text
  ```
- [ ] **c95_set_ladro** · Set dell'Agente doppio · Ladro giallo · Epico · arma: Penna pugnale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: weird WWII, occult experiments, super soldiers, mecha, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-96"></a>
## Cap. 96 · Epoca 47 · Guerra Fredda

**Ambientazione:** Cold War, Berlin, space race, spies.
**Note dalla bibbia:** «Čajka», gabbiano, era il suo nome in codice
**Tappe della mappa:** Antenne e piazzali freddi → La parola misurata di John F. Kennedy → Gnocco — l'ultimo gesto o l'indizio su Vespero → Le barriere della sala trasmissioni → L'eco tra le colonne della sala → L'ultima soglia verso il centro di volo → Comandante Čajka, la custode dell'orbita immobile.

### Scenario
- [ ] **c96_bg** · sfondo di battaglia
  ```
  Cold War, Berlin, space race, spies, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c96_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Cold War, Berlin, space race, spies, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c96_mob0** · sprite di battaglia · **Spia del KGB**
  ```
  Cold War spy, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Cold War, Berlin, space race, spies
  ```
- [ ] **c96_mob0_carta** · carta del Bestiario · Spia del KGB
  ```
  Cold War spy, fantasy creature card illustration, Cold War, Berlin, space race, spies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c96_mob1** · sprite di battaglia · **Astronauta**
  ```
  space suit soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Cold War, Berlin, space race, spies
  ```
- [ ] **c96_mob1_carta** · carta del Bestiario · Astronauta
  ```
  space suit soldier, fantasy creature card illustration, Cold War, Berlin, space race, spies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c96_mob2** · sprite di battaglia · **Soldato del Muro**
  ```
  Wall border guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Cold War, Berlin, space race, spies
  ```
- [ ] **c96_mob2_carta** · carta del Bestiario · Soldato del Muro
  ```
  Wall border guard, fantasy creature card illustration, Cold War, Berlin, space race, spies in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c96_mob3** · sprite di battaglia · **Satellite vivente**
  ```
  living satellite, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Cold War, Berlin, space race, spies
  ```
- [ ] **c96_mob3_carta** · carta del Bestiario · Satellite vivente
  ```
  living satellite, fantasy creature card illustration, Cold War, Berlin, space race, spies in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Comandante Čajka
- [ ] **c96_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Comandante Čajka, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Cold War, Berlin, space race, spies, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c96_boss_sprite** · sprite di battaglia
  ```
  Comandante Čajka, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Cold War, Berlin, space race, spies, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · John F. Kennedy (Arciere verde, Platino, abilità «Nuova frontiera»)
- [ ] **c96_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  John F. Kennedy, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Cold War, Berlin, space race, spies, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c96_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  John F. Kennedy, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Cold War, Berlin, space race, spies, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c96_recluta_suprema** · Mossa Suprema: «Nuova frontiera»
  ```
  John F. Kennedy, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Cold War, Berlin, space race, spies, unleashing a spectacular special attack, a rapid volley of shots, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c96_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  John F. Kennedy, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Cold War, Berlin, space race, spies, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c96_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  John F. Kennedy, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: Cold War, Berlin, space race, spies, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c96_set_guerriero** · Set della Cortina di ferro · Guerriero rosso · Comune · arma: Manganello d'acciaio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Cold War, Berlin, space race, spies, no text
  ```
- [ ] **c96_set_mago** · Set della Corsa allo spazio · Mago blu · Raro · arma: Sfera orbitale
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Cold War, Berlin, space race, spies, no text
  ```
- [ ] **c96_set_arciere** · Set di Berlino Ovest · Arciere verde · Epico · arma: Fucile di precisione
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Cold War, Berlin, space race, spies, no text
  ```
- [ ] **c96_set_ladro** · Set del Telefono rosso · Ladro giallo · Leggendario · arma: Coltello a scatto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Cold War, Berlin, space race, spies, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-97"></a>
## Cap. 97 · Filler 47 · Atompunk e spie

**Ambientazione:** atompunk spies, ray guns, secret labs, 1950s gadgets.
**Dalla bibbia:** recluta Agente Rex Valentine, spia dai mille gadget ♂ · boss Amara Sol, ufficiale delle comunicazioni ♀
**Tappe della mappa:** Corridoi rétro e pannelli luminosi → L'ingegno svelto dell'Agente Rex Valentine → Il limite tra segreto e chiusura → Le porte dell'archivio → Amara Sol, l'ufficiale del segnale immobile.

### Scenario
- [ ] **c97_bg** · sfondo di battaglia
  ```
  atompunk spies, ray guns, secret labs, 1950s gadgets, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c97_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, atompunk spies, ray guns, secret labs, 1950s gadgets, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c97_mob0** · sprite di battaglia · **Robot atomico**
  ```
  atomic robot, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: atompunk spies, ray guns, secret labs, 1950s gadgets
  ```
- [ ] **c97_mob0_carta** · carta del Bestiario · Robot atomico
  ```
  atomic robot, fantasy creature card illustration, atompunk spies, ray guns, secret labs, 1950s gadgets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c97_mob1** · sprite di battaglia · **Agente in smoking**
  ```
  tuxedo agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: atompunk spies, ray guns, secret labs, 1950s gadgets
  ```
- [ ] **c97_mob1_carta** · carta del Bestiario · Agente in smoking
  ```
  tuxedo agent, fantasy creature card illustration, atompunk spies, ray guns, secret labs, 1950s gadgets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c97_mob2** · sprite di battaglia · **Formica gigante**
  ```
  giant radioactive ant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: atompunk spies, ray guns, secret labs, 1950s gadgets
  ```
- [ ] **c97_mob2_carta** · carta del Bestiario · Formica gigante
  ```
  giant radioactive ant, fantasy creature card illustration, atompunk spies, ray guns, secret labs, 1950s gadgets in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c97_mob3** · sprite di battaglia · **Disco volante**
  ```
  flying saucer, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: atompunk spies, ray guns, secret labs, 1950s gadgets
  ```
- [ ] **c97_mob3_carta** · carta del Bestiario · Disco volante
  ```
  flying saucer, fantasy creature card illustration, atompunk spies, ray guns, secret labs, 1950s gadgets in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Amara Sol
- [ ] **c97_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Amara Sol, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c97_boss_sprite** · sprite di battaglia
  ```
  Amara Sol, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Agente Rex Valentine (Arciere verde, Platino, abilità «Gadget atomico»)
- [ ] **c97_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Agente Rex Valentine, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c97_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Agente Rex Valentine, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c97_recluta_suprema** · Mossa Suprema: «Gadget atomico»
  ```
  Agente Rex Valentine, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c97_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Agente Rex Valentine, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c97_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Agente Rex Valentine, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: atompunk spies, ray guns, secret labs, 1950s gadgets, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c97_set_guerriero** · Set dell'Atomo · Guerriero rosso · Raro · arma: Martello atomico
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: atompunk spies, ray guns, secret labs, 1950s gadgets, no text
  ```
- [ ] **c97_set_mago** · Set del Laboratorio segreto · Mago blu · Epico · arma: Sfera all'uranio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: atompunk spies, ray guns, secret labs, 1950s gadgets, no text
  ```
- [ ] **c97_set_arciere** · Set del Raggio della morte · Arciere verde · Leggendario · arma: Pistola a raggi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: atompunk spies, ray guns, secret labs, 1950s gadgets, no text
  ```
- [ ] **c97_set_ladro** · Set della Spia in smoking · Ladro giallo · Comune · arma: Lama nell'ombrello
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: atompunk spies, ray guns, secret labs, 1950s gadgets, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-98"></a>
## Cap. 98 · Epoca 48 · Decolonizzazione

**Ambientazione:** decolonization, India salt march, Algiers casbah, independence.
**Tappe della mappa:** Sentieri di terra battuta e piazze aperte → La resistenza non violenta del Mahatma Gandhi → Il valore della via pacifica e della dignità → Le barriere lungo il viale → L'eco tra le colonne del portico → L'ultima soglia verso la sala principale → Indira Gandhi, la custode del potere immobile.

### Scenario
- [ ] **c98_bg** · sfondo di battaglia
  ```
  decolonization, India salt march, Algiers casbah, independence, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c98_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, decolonization, India salt march, Algiers casbah, independence, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c98_mob0** · sprite di battaglia · **Soldato coloniale**
  ```
  colonial soldier, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: decolonization, India salt march, Algiers casbah, independence
  ```
- [ ] **c98_mob0_carta** · carta del Bestiario · Soldato coloniale
  ```
  colonial soldier, fantasy creature card illustration, decolonization, India salt march, Algiers casbah, independence in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c98_mob1** · sprite di battaglia · **Poliziotto con lathi**
  ```
  lathi police, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: decolonization, India salt march, Algiers casbah, independence
  ```
- [ ] **c98_mob1_carta** · carta del Bestiario · Poliziotto con lathi
  ```
  lathi police, fantasy creature card illustration, decolonization, India salt march, Algiers casbah, independence in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c98_mob2** · sprite di battaglia · **Mercante d'oppio**
  ```
  opium merchant, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: decolonization, India salt march, Algiers casbah, independence
  ```
- [ ] **c98_mob2_carta** · carta del Bestiario · Mercante d'oppio
  ```
  opium merchant, fantasy creature card illustration, decolonization, India salt march, Algiers casbah, independence in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c98_mob3** · sprite di battaglia · **Tigre del Bengala**
  ```
  Bengal tiger, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: decolonization, India salt march, Algiers casbah, independence
  ```
- [ ] **c98_mob3_carta** · carta del Bestiario · Tigre del Bengala
  ```
  Bengal tiger, fantasy creature card illustration, decolonization, India salt march, Algiers casbah, independence in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Indira Gandhi
- [ ] **c98_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Indira Gandhi, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: decolonization, India salt march, Algiers casbah, independence, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c98_boss_sprite** · sprite di battaglia
  ```
  Indira Gandhi, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: decolonization, India salt march, Algiers casbah, independence, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Mahatma Gandhi (Mago blu, Platino, abilità «Marcia del sale»)
- [ ] **c98_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Mahatma Gandhi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: decolonization, India salt march, Algiers casbah, independence, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c98_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Mahatma Gandhi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: decolonization, India salt march, Algiers casbah, independence, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c98_recluta_suprema** · Mossa Suprema: «Marcia del sale»
  ```
  Mahatma Gandhi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: decolonization, India salt march, Algiers casbah, independence, unleashing a spectacular special attack, a wave of healing light over the team, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c98_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Mahatma Gandhi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: decolonization, India salt march, Algiers casbah, independence, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c98_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Mahatma Gandhi, mage hero, outfit dominated by blue, adult man, heroic and aggressive look, classic armor or period clothing, setting: decolonization, India salt march, Algiers casbah, independence, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c98_set_guerriero** · Set della Marcia del sale · Guerriero rosso · Epico · arma: Lathi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: decolonization, India salt march, Algiers casbah, independence, no text
  ```
- [ ] **c98_set_mago** · Set dell'Arcolaio · Mago blu · Leggendario · arma: Arcolaio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: decolonization, India salt march, Algiers casbah, independence, no text
  ```
- [ ] **c98_set_arciere** · Set della Liberazione · Arciere verde · Comune · arma: Fucile della liberazione
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: decolonization, India salt march, Algiers casbah, independence, no text
  ```
- [ ] **c98_set_ladro** · Set della Casbah · Ladro giallo · Raro · arma: Pugnale della Casbah
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: decolonization, India salt march, Algiers casbah, independence, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-99"></a>
## Cap. 99 · Filler 48 · Realismo magico

**Ambientazione:** magical realism, tropical town, yellow butterflies, mangroves.
**Dalla bibbia:** recluta Nia, scienziata di un regno appena nato ♀ · boss Ravi Anand, telepate ♂
**Tappe della mappa:** Cortili fioriti e vicoli sospesi → La curiosità concreta di Nia → Il confine tra ascolto e invasione → Le barriere del padiglione → Ravi Anand, il telepate del pensiero immobile.

### Scenario
- [ ] **c99_bg** · sfondo di battaglia
  ```
  magical realism, tropical town, yellow butterflies, mangroves, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c99_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, magical realism, tropical town, yellow butterflies, mangroves, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c99_mob0** · sprite di battaglia · **Farfalla gigante**
  ```
  giant yellow butterfly, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: magical realism, tropical town, yellow butterflies, mangroves
  ```
- [ ] **c99_mob0_carta** · carta del Bestiario · Farfalla gigante
  ```
  giant yellow butterfly, fantasy creature card illustration, magical realism, tropical town, yellow butterflies, mangroves in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c99_mob1** · sprite di battaglia · **Spettro della piantagione**
  ```
  plantation ghost, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: magical realism, tropical town, yellow butterflies, mangroves
  ```
- [ ] **c99_mob1_carta** · carta del Bestiario · Spettro della piantagione
  ```
  plantation ghost, fantasy creature card illustration, magical realism, tropical town, yellow butterflies, mangroves in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c99_mob2** · sprite di battaglia · **Caimano**
  ```
  caiman, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: magical realism, tropical town, yellow butterflies, mangroves
  ```
- [ ] **c99_mob2_carta** · carta del Bestiario · Caimano
  ```
  caiman, fantasy creature card illustration, magical realism, tropical town, yellow butterflies, mangroves in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c99_mob3** · sprite di battaglia · **Telepate**
  ```
  telepath agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: magical realism, tropical town, yellow butterflies, mangroves
  ```
- [ ] **c99_mob3_carta** · carta del Bestiario · Telepate
  ```
  telepath agent, fantasy creature card illustration, magical realism, tropical town, yellow butterflies, mangroves in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Ravi Anand
- [ ] **c99_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Ravi Anand, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: magical realism, tropical town, yellow butterflies, mangroves, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c99_boss_sprite** · sprite di battaglia
  ```
  Ravi Anand, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: magical realism, tropical town, yellow butterflies, mangroves, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Nia (Mago blu, Platino, abilità «Farfalle gialle»)
- [ ] **c99_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Nia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: magical realism, tropical town, yellow butterflies, mangroves, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c99_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Nia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: magical realism, tropical town, yellow butterflies, mangroves, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c99_recluta_suprema** · Mossa Suprema: «Farfalle gialle»
  ```
  Nia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: magical realism, tropical town, yellow butterflies, mangroves, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c99_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Nia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: magical realism, tropical town, yellow butterflies, mangroves, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c99_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Nia, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: magical realism, tropical town, yellow butterflies, mangroves, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c99_set_guerriero** · Set della Piantagione · Guerriero rosso · Leggendario · arma: Machete fiorito
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: magical realism, tropical town, yellow butterflies, mangroves, no text
  ```
- [ ] **c99_set_mago** · Set della Nonna veggente · Mago blu · Comune · arma: Sfera di fiori
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: magical realism, tropical town, yellow butterflies, mangroves, no text
  ```
- [ ] **c99_set_arciere** · Set delle Mangrovie · Arciere verde · Raro · arma: Arco di mangrovia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: magical realism, tropical town, yellow butterflies, mangroves, no text
  ```
- [ ] **c99_set_ladro** · Set del Circo ambulante · Ladro giallo · Epico · arma: Coltelli del circo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: throwing weapons, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: magical realism, tropical town, yellow butterflies, mangroves, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-100"></a>
## Cap. 100 · Epoca 49 · Muro di Berlino

**Ambientazione:** fall of the Berlin Wall, checkpoints, East and West.
**Note dalla bibbia:** Mani a rombo, giacca a tre bottoni, pazienza infinita
**Tappe della mappa:** Viali divisi e piazze d'attesa → L'apertura al dialogo di Michail Gorbačëv → Il confine tra pazienza infinita e immobilità → Le barriere lungo il passaggio → L'eco tra le colonne della sala → L'ultima soglia verso la sala del consiglio → Kanzlerin Rautenmutti, la custode della pazienza immobile.

### Scenario
- [ ] **c100_bg** · sfondo di battaglia
  ```
  fall of the Berlin Wall, checkpoints, East and West, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c100_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, fall of the Berlin Wall, checkpoints, East and West, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c100_mob0** · sprite di battaglia · **Guardia di frontiera**
  ```
  border guard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Berlin Wall, checkpoints, East and West
  ```
- [ ] **c100_mob0_carta** · carta del Bestiario · Guardia di frontiera
  ```
  border guard, fantasy creature card illustration, fall of the Berlin Wall, checkpoints, East and West in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c100_mob1** · sprite di battaglia · **Agente della Stasi**
  ```
  Stasi agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Berlin Wall, checkpoints, East and West
  ```
- [ ] **c100_mob1_carta** · carta del Bestiario · Agente della Stasi
  ```
  Stasi agent, fantasy creature card illustration, fall of the Berlin Wall, checkpoints, East and West in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c100_mob2** · sprite di battaglia · **Pezzo di Muro vivente**
  ```
  living wall segment, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Berlin Wall, checkpoints, East and West
  ```
- [ ] **c100_mob2_carta** · carta del Bestiario · Pezzo di Muro vivente
  ```
  living wall segment, fantasy creature card illustration, fall of the Berlin Wall, checkpoints, East and West in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c100_mob3** · sprite di battaglia · **Cane della frontiera**
  ```
  border dog, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: fall of the Berlin Wall, checkpoints, East and West
  ```
- [ ] **c100_mob3_carta** · carta del Bestiario · Cane della frontiera
  ```
  border dog, fantasy creature card illustration, fall of the Berlin Wall, checkpoints, East and West in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Kanzlerin Rautenmutti
- [ ] **c100_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Kanzlerin Rautenmutti, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of the Berlin Wall, checkpoints, East and West, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c100_boss_sprite** · sprite di battaglia
  ```
  Kanzlerin Rautenmutti, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: fall of the Berlin Wall, checkpoints, East and West, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Michail Gorbačëv (Ladro giallo, Platino, abilità «Glasnost»)
- [ ] **c100_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Michail Gorbačëv, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Berlin Wall, checkpoints, East and West, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c100_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Michail Gorbačëv, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Berlin Wall, checkpoints, East and West, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c100_recluta_suprema** · Mossa Suprema: «Glasnost»
  ```
  Michail Gorbačëv, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Berlin Wall, checkpoints, East and West, unleashing a spectacular special attack, a hypnotic charm that freezes enemies, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c100_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Michail Gorbačëv, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Berlin Wall, checkpoints, East and West, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c100_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Michail Gorbačëv, rogue hero, outfit dominated by yellow, adult man, heroic and aggressive look, classic armor or period clothing, setting: fall of the Berlin Wall, checkpoints, East and West, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c100_set_guerriero** · Set del Checkpoint · Guerriero rosso · Comune · arma: Piccone del Muro
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: fall of the Berlin Wall, checkpoints, East and West, no text
  ```
- [ ] **c100_set_mago** · Set della Glasnost · Mago blu · Raro · arma: Dossier aperto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: fall of the Berlin Wall, checkpoints, East and West, no text
  ```
- [ ] **c100_set_arciere** · Set della Torretta · Arciere verde · Epico · arma: Fucile della torretta
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: fall of the Berlin Wall, checkpoints, East and West, no text
  ```
- [ ] **c100_set_ladro** · Set del Tunnel · Ladro giallo · Leggendario · arma: Coltello del tunnel
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: fall of the Berlin Wall, checkpoints, East and West, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-101"></a>
## Cap. 101 · Filler 49 · Noir del Muro

**Ambientazione:** noir Berlin after the Wall, rainy nights, neon, double agents.
**Dalla bibbia:** recluta Ilse Frost, agente doppiogiochista ♀ · boss Lukas Brandt, l'uomo che finge che il Muro esista ancora ♂
**Tappe della mappa:** Vicoli nebbiosi e lampioni gialli → Il sangue freddo di Ilse Frost → Il peso di ciò che si finge che esista → Le barriere del passaggio → Lukas Brandt, l'uomo del confine immaginario immobile.

### Scenario
- [ ] **c101_bg** · sfondo di battaglia
  ```
  noir Berlin after the Wall, rainy nights, neon, double agents, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c101_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, noir Berlin after the Wall, rainy nights, neon, double agents, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c101_mob0** · sprite di battaglia · **Gangster noir**
  ```
  noir gangster, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: noir Berlin after the Wall, rainy nights, neon, double agents
  ```
- [ ] **c101_mob0_carta** · carta del Bestiario · Gangster noir
  ```
  noir gangster, fantasy creature card illustration, noir Berlin after the Wall, rainy nights, neon, double agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c101_mob1** · sprite di battaglia · **Doppiogiochista**
  ```
  double agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: noir Berlin after the Wall, rainy nights, neon, double agents
  ```
- [ ] **c101_mob1_carta** · carta del Bestiario · Doppiogiochista
  ```
  double agent, fantasy creature card illustration, noir Berlin after the Wall, rainy nights, neon, double agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c101_mob2** · sprite di battaglia · **Ombra nella pioggia**
  ```
  rain shadow, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: noir Berlin after the Wall, rainy nights, neon, double agents
  ```
- [ ] **c101_mob2_carta** · carta del Bestiario · Ombra nella pioggia
  ```
  rain shadow, fantasy creature card illustration, noir Berlin after the Wall, rainy nights, neon, double agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c101_mob3** · sprite di battaglia · **Cecchino sui tetti**
  ```
  rooftop sniper, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: noir Berlin after the Wall, rainy nights, neon, double agents
  ```
- [ ] **c101_mob3_carta** · carta del Bestiario · Cecchino sui tetti
  ```
  rooftop sniper, fantasy creature card illustration, noir Berlin after the Wall, rainy nights, neon, double agents in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Lukas Brandt
- [ ] **c101_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Lukas Brandt, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: noir Berlin after the Wall, rainy nights, neon, double agents, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c101_boss_sprite** · sprite di battaglia
  ```
  Lukas Brandt, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: noir Berlin after the Wall, rainy nights, neon, double agents, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Ilse Frost (Ladro giallo, Platino, abilità «Colpo dal tetto»)
- [ ] **c101_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Ilse Frost, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: noir Berlin after the Wall, rainy nights, neon, double agents, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c101_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Ilse Frost, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: noir Berlin after the Wall, rainy nights, neon, double agents, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c101_recluta_suprema** · Mossa Suprema: «Colpo dal tetto»
  ```
  Ilse Frost, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: noir Berlin after the Wall, rainy nights, neon, double agents, unleashing a spectacular special attack, a smoke bomb with flashing blades, yellow energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c101_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Ilse Frost, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: noir Berlin after the Wall, rainy nights, neon, double agents, alternative festive outfit, still mostly yellow, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c101_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Ilse Frost, rogue hero, outfit dominated by yellow, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: noir Berlin after the Wall, rainy nights, neon, double agents, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c101_set_guerriero** · Set dell'Ispettore in impermeabile · Guerriero rosso · Raro · arma: Manganello noir
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: mace or axe, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, rare, fine materials, theme: noir Berlin after the Wall, rainy nights, neon, double agents, no text
  ```
- [ ] **c101_set_mago** · Set della Cantante del cabaret · Mago blu · Epico · arma: Sfera di fumo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, epic, ornate with glowing details, theme: noir Berlin after the Wall, rainy nights, neon, double agents, no text
  ```
- [ ] **c101_set_arciere** · Set del Tetto bagnato · Arciere verde · Leggendario · arma: Pistola col silenziatore
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, legendary, magnificent with radiant aura, theme: noir Berlin after the Wall, rainy nights, neon, double agents, no text
  ```
- [ ] **c101_set_ladro** · Set della Donna di ghiaccio · Ladro giallo · Comune · arma: Stiletto di ghiaccio
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, common, simple materials, theme: noir Berlin after the Wall, rainy nights, neon, double agents, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-102"></a>
## Cap. 102 · Epoca 50 · Rivoluzione Digitale

**Ambientazione:** Digital Revolution, servers, early internet, glowing networks.
**Note dalla bibbia:** Sir Tim vuole collegare tutto per sempre: la sua Rete è diventata l'Archivio del Collezionista. Ultima epoca, porta al finale
**Tappe della mappa:** Nodi luminosi e corridoi dell'Archivio → La voce chiara di Malika Pennadoro → L'Archivio — la teca più grande di tutte → Le barriere del nucleo dati → L'eco tra le colonne dell'Archivio → L'ultima soglia verso il centro della Rete → Sir Tim Ragnatela, il custode della Rete immobile.

### Scenario
- [ ] **c102_bg** · sfondo di battaglia
  ```
  Digital Revolution, servers, early internet, glowing networks, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c102_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Digital Revolution, servers, early internet, glowing networks, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c102_mob0** · sprite di battaglia · **Virus**
  ```
  computer virus creature, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Digital Revolution, servers, early internet, glowing networks
  ```
- [ ] **c102_mob0_carta** · carta del Bestiario · Virus
  ```
  computer virus creature, fantasy creature card illustration, Digital Revolution, servers, early internet, glowing networks in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c102_mob1** · sprite di battaglia · **Drone**
  ```
  quadcopter drone, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Digital Revolution, servers, early internet, glowing networks
  ```
- [ ] **c102_mob1_carta** · carta del Bestiario · Drone
  ```
  quadcopter drone, fantasy creature card illustration, Digital Revolution, servers, early internet, glowing networks in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c102_mob2** · sprite di battaglia · **Server vivente**
  ```
  living server tower, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Digital Revolution, servers, early internet, glowing networks
  ```
- [ ] **c102_mob2_carta** · carta del Bestiario · Server vivente
  ```
  living server tower, fantasy creature card illustration, Digital Revolution, servers, early internet, glowing networks in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c102_mob3** · sprite di battaglia · **Troll della rete**
  ```
  internet troll gremlin, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Digital Revolution, servers, early internet, glowing networks
  ```
- [ ] **c102_mob3_carta** · carta del Bestiario · Troll della rete
  ```
  internet troll gremlin, fantasy creature card illustration, Digital Revolution, servers, early internet, glowing networks in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Sir Tim Ragnatela
- [ ] **c102_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Sir Tim Ragnatela, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Digital Revolution, servers, early internet, glowing networks, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c102_boss_sprite** · sprite di battaglia
  ```
  Sir Tim Ragnatela, historical or legendary figure turned boss, adult man, heroic and aggressive look, classic armor or period clothing, setting: Digital Revolution, servers, early internet, glowing networks, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Malika Pennadoro (Mago blu, Platino, abilità «Penna d'oro»)
- [ ] **c102_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Malika Pennadoro, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Digital Revolution, servers, early internet, glowing networks, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c102_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Malika Pennadoro, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Digital Revolution, servers, early internet, glowing networks, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c102_recluta_suprema** · Mossa Suprema: «Penna d'oro»
  ```
  Malika Pennadoro, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Digital Revolution, servers, early internet, glowing networks, unleashing a spectacular special attack, shattering seals and blocks with arcane runes, blue energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c102_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Malika Pennadoro, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Digital Revolution, servers, early internet, glowing networks, alternative festive outfit, still mostly blue, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c102_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Malika Pennadoro, mage hero, outfit dominated by blue, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: Digital Revolution, servers, early internet, glowing networks, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c102_set_guerriero** · Set del Server · Guerriero rosso · Epico · arma: Spada in fibra ottica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, epic, ornate with glowing details, theme: Digital Revolution, servers, early internet, glowing networks, no text
  ```
- [ ] **c102_set_mago** · Set dell'Algoritmo · Mago blu · Leggendario · arma: Tablet arcano
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: spellbook or tablet, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, legendary, magnificent with radiant aura, theme: Digital Revolution, servers, early internet, glowing networks, no text
  ```
- [ ] **c102_set_arciere** · Set del Drone · Arciere verde · Comune · arma: Fucile a impulsi
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, common, simple materials, theme: Digital Revolution, servers, early internet, glowing networks, no text
  ```
- [ ] **c102_set_ladro** · Set dell'Hacker · Ladro giallo · Raro · arma: Chiavetta affilata
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, rare, fine materials, theme: Digital Revolution, servers, early internet, glowing networks, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-103"></a>
## Cap. 103 · Filler 50 · Cyberpunk e simulazione

**Ambientazione:** cyberpunk simulation, neon megacity, glitches, agents.
**Dalla bibbia:** recluta Zero, l'«eletto» che si sveglia dalla simulazione ♂ · boss Hex, hacker che vuole restare nella simulazione ♀
**Tappe della mappa:** Passerelle al neon e corridoi virtuali → Lo sguardo lucido di Zero → Il confine tra rifugio virtuale e vita vera → Le barriere del server centrale → Hex, l'hacker della simulazione immobile.

### Scenario
- [ ] **c103_bg** · sfondo di battaglia
  ```
  cyberpunk simulation, neon megacity, glitches, agents, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c103_map** · mappa (5 tappe)
  ```
  illustrated fantasy parchment map seen from above, cyberpunk simulation, neon megacity, glitches, agents, 5 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c103_mob0** · sprite di battaglia · **Agente della simulazione**
  ```
  simulation agent, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: cyberpunk simulation, neon megacity, glitches, agents
  ```
- [ ] **c103_mob0_carta** · carta del Bestiario · Agente della simulazione
  ```
  simulation agent, fantasy creature card illustration, cyberpunk simulation, neon megacity, glitches, agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c103_mob1** · sprite di battaglia · **Glitch**
  ```
  glitch creature, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: cyberpunk simulation, neon megacity, glitches, agents
  ```
- [ ] **c103_mob1_carta** · carta del Bestiario · Glitch
  ```
  glitch creature, fantasy creature card illustration, cyberpunk simulation, neon megacity, glitches, agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c103_mob2** · sprite di battaglia · **Cyborg**
  ```
  street cyborg, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: cyberpunk simulation, neon megacity, glitches, agents
  ```
- [ ] **c103_mob2_carta** · carta del Bestiario · Cyborg
  ```
  street cyborg, fantasy creature card illustration, cyberpunk simulation, neon megacity, glitches, agents in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c103_mob3** · sprite di battaglia · **Drone da sorveglianza**
  ```
  surveillance drone, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: cyberpunk simulation, neon megacity, glitches, agents
  ```
- [ ] **c103_mob3_carta** · carta del Bestiario · Drone da sorveglianza
  ```
  surveillance drone, fantasy creature card illustration, cyberpunk simulation, neon megacity, glitches, agents in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Hex
- [ ] **c103_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Hex, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: cyberpunk simulation, neon megacity, glitches, agents, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c103_boss_sprite** · sprite di battaglia
  ```
  Hex, historical or legendary figure turned boss, beautiful adult woman, glamorous and dignified, elegant outfit that fully covers chest and hips, setting: cyberpunk simulation, neon megacity, glitches, agents, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Recluta · Zero (Arciere verde, Platino, abilità «Codice zero»)
- [ ] **c103_recluta_carta** · carta (da qui ritratto e ritaglio per i dialoghi)
  ```
  Zero, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: cyberpunk simulation, neon megacity, glitches, agents, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c103_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  Zero, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: cyberpunk simulation, neon megacity, glitches, agents, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```
- [ ] **c103_recluta_suprema** · Mossa Suprema: «Codice zero»
  ```
  Zero, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: cyberpunk simulation, neon megacity, glitches, agents, unleashing a spectacular special attack, three barrages raining on all enemies, green energy effects, epic anime key visual, portrait format 2:3, no text
  ```
- [ ] **c103_recluta_v1_carta** · Variante 1: carta con costume alternativo
  ```
  Zero, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: cyberpunk simulation, neon megacity, glitches, agents, alternative festive outfit, still mostly green, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- [ ] **c103_recluta_v1_chibi** · Variante 1: chibi con lo stesso costume alternativo
  ```
  Zero, archer hero, outfit dominated by green, adult man, heroic and aggressive look, classic armor or period clothing, setting: cyberpunk simulation, neon megacity, glitches, agents, alternative festive outfit, cute chibi game sprite, full body, big head, aggressive battle pose, facing right, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c103_set_guerriero** · Set del Samurai cromato · Guerriero rosso · Leggendario · arma: Katana termica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, legendary, magnificent with radiant aura, theme: cyberpunk simulation, neon megacity, glitches, agents, no text
  ```
- [ ] **c103_set_mago** · Set della Simulazione · Mago blu · Comune · arma: Sfera olografica
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, common, simple materials, theme: cyberpunk simulation, neon megacity, glitches, agents, no text
  ```
- [ ] **c103_set_arciere** · Set del Cecchino al neon · Arciere verde · Raro · arma: Fucile a rotaia
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, rare, fine materials, theme: cyberpunk simulation, neon megacity, glitches, agents, no text
  ```
- [ ] **c103_set_ladro** · Set del Netrunner · Ladro giallo · Epico · arma: Lame monofilo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, epic, ornate with glowing details, theme: cyberpunk simulation, neon megacity, glitches, agents, no text
  ```

*Totale capitolo: 21 immagini da generare.*

---

<a id="cap-104"></a>
## Cap. 104 · Finale · Vespero

**Ambientazione:** Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight.
**Tappe della mappa:** La soglia di cenere e silenzio → Le Pietre crepate e le teche spente → L'abbandono e l'amore diventato possesso → Le reclute — addii e scelte di restare → L'eco di chi non c'è più → L'ultima soglia verso il trono di cenere → Teodoro, il Collezionista.

### Scenario
- [ ] **c104_bg** · sfondo di battaglia
  ```
  Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- [ ] **c104_map** · mappa (7 tappe)
  ```
  illustrated fantasy parchment map seen from above, Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, 7 distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

### Nemici comuni
- [ ] **c104_mob0** · sprite di battaglia · **Teca vuota**
  ```
  walking empty glass case, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight
  ```
- [ ] **c104_mob0_carta** · carta del Bestiario · Teca vuota
  ```
  walking empty glass case, fantasy creature card illustration, Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c104_mob1** · sprite di battaglia · **Eco di cenere**
  ```
  ash echo phantom, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight
  ```
- [ ] **c104_mob1_carta** · carta del Bestiario · Eco di cenere
  ```
  ash echo phantom, fantasy creature card illustration, Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c104_mob2** · sprite di battaglia · **Scheggia di Pietra**
  ```
  animated stone shard, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight
  ```
- [ ] **c104_mob2_carta** · carta del Bestiario · Scheggia di Pietra
  ```
  animated stone shard, fantasy creature card illustration, Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight in the background, dramatic, portrait format 2:3, no text
  ```
- [ ] **c104_mob3** · sprite di battaglia · **Custode del silenzio**
  ```
  silent cloaked keeper, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight
  ```
- [ ] **c104_mob3_carta** · carta del Bestiario · Custode del silenzio
  ```
  silent cloaked keeper, fantasy creature card illustration, Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight in the background, dramatic, portrait format 2:3, no text
  ```

### Boss · Teodoro, il Collezionista
- [ ] **c104_boss_carta** · carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)
  ```
  Teodoro, il Collezionista, historical or legendary figure turned boss, adult character, period clothing, setting: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- [ ] **c104_boss_sprite** · sprite di battaglia
  ```
  Teodoro, il Collezionista, historical or legendary figure turned boss, adult character, period clothing, setting: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression, chibi game enemy sprite, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```

### Set di armature
- [ ] **c104_set_guerriero** · Set del Vespero · Guerriero rosso · Comune · arma: Spada del tramonto
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: sword or spear, helmet, breastplate, gauntlets, shield, medallion, signet ring, greaves, matching warrior equipment set, dominant color red, common, simple materials, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, no text
  ```
- [ ] **c104_set_mago** · Set della Teca infranta · Mago blu · Raro · arma: Sfera dell'ultima luce
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: magic orb or artifact, diadem, robe, gloves, aegis shield, amulet, ring, slippers, matching mage equipment set, dominant color blue, rare, fine materials, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, no text
  ```
- [ ] **c104_set_arciere** · Set dell'Ultima stella · Arciere verde · Epico · arma: Arco della sera
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: bow or ranged weapon, light helmet, tunic, bracers, buckler, necklace, ring, boots, matching archer equipment set, dominant color green, epic, ornate with glowing details, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, no text
  ```
- [ ] **c104_set_ladro** · Set dell'Ombra del Collezionista · Ladro giallo · Leggendario · arma: Pugnale del crepuscolo
  ```
  game item sheet, 8 separate items on a plain white background in a 4x2 grid: dagger, hood, jerkin, gloves, small buckler, pendant, ring, boots, matching rogue equipment set, dominant color yellow, legendary, magnificent with radiant aura, theme: Vespero, a pale ash world of cracked spirit stones, empty glass display cases, silent twilight, no text
  ```

*Totale capitolo: 16 immagini da generare.*

---

## Finali (dopo il capitolo 104)

- [ ] **finale_frantumi** · illustrazione del finale «Frantumi» (riquadro dell'epilogo, 2:3)
- [ ] **finale_nuovacoll** · illustrazione del finale «La nuova Collezionista» (riquadro dell'epilogo, 2:3)
- [ ] **finale_teca** · illustrazione del finale «La Teca» (riquadro dell'epilogo, 2:3)
- [ ] **finale_nuovopatto** · illustrazione del finale «Il Nuovo Patto» (riquadro dell'epilogo, 2:3)
- [ ] **finale_liberazione** · illustrazione del finale «Liberazione» (riquadro dell'epilogo, 2:3)

Per i prompt dei finali Claude prepara una descrizione dal testo dell'epilogo quando si arriva a questo punto.
