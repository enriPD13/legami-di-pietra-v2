# Evento di Natale al Polo Nord — prompt delle immagini

Stesse regole dei capitoli (vedi `prompt-immagini.md`): ogni prompt comincia con il nome del file, si carica in `art-raw/` (o `art-raw/da-importare/`) su GitHub e il gioco si aggiorna da solo in pochi minuti. Se carichi due versioni, aggiungi `_ok` a quella buona.

**Cosa cambia appena carichi:**
- `xm_bg` e `xm_map`: sfondo delle battaglie e mappa dell'evento (lo sfondo viene tagliato a quadrato dal basso).
- `xm_mob0`…`xm_mob3`, `xm_reboss_sprite`, `xm_boss_sprite`: nemici in battaglia (fondo bianco, guardano a sinistra; aggiungi `_f` se guardano a destra).
- `xm_mob0_carta`…`xm_mob3_carta`, `xm_reboss_carta`, `xm_boss_carta`: carte del Bestiario e schermata del boss (dalla carta del boss viene anche il ritratto del falso Babbo Natale nei dialoghi).
- `xm_recluta_carta`, `xm_recluta_chibi`: la Befana (carta, ritratto nei dialoghi, chibi in battaglia).
- `xm_costume_<eroina>_carta` e `_chibi`: i costumi natalizi di Brace, Nerea, Silvana e Aurea.
- `xm_babbo_vero`, `xm_krampus`, `xm_pinolo`: ritratti per i dialoghi.
- `item_90010` … `item_90047`: gli oggetti del set natalizio.

Ordine consigliato: prima le carte, poi i chibi con lo stesso costume. Regole fisse: eroine adulte, petto e inguine sempre coperti, chibi mai sessualizzati, colori delle classi (Guerriero rosso, Mago blu, Arciere verde, Ladro giallo).


## Scenario

- **xm_bg** · sfondo di battaglia
  ```
  xm_bg, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, snowy clearing in front of Santa's workshop, wide fantasy anime background painting, empty open snowy ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text
  ```
- **xm_map** · mappa (12 tappe)
  ```
  xm_map, illustrated fantasy parchment map seen from above, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, 12 distinct landmarks (ice portal, elf village, gingerbread bakery, reindeer stables, letter post office, cellar, toy workshop, frozen lake, sleigh hangar, aurora tower, sugar gate, Santa's hall) connected by one winding path from bottom to top, hand-painted, no text, no labels
  ```

## Nemici comuni

- **xm_mob0** · sprite di battaglia · **Pupazzo di neve furioso**
  ```
  xm_mob0, angry snowman monster with ice-shard fists, coal eyes glowing red, carrot nose, wool scarf, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights
  ```
- **xm_mob0_carta** · carta del Bestiario · Pupazzo di neve furioso
  ```
  xm_mob0_carta, angry snowman monster with ice-shard fists, coal eyes glowing red, carrot nose, wool scarf, fantasy creature card illustration, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights in the background, dramatic, portrait format 2:3, no text
  ```
- **xm_mob1** · sprite di battaglia · **Soldatino schiaccianoci**
  ```
  xm_mob1, wooden nutcracker toy soldier, red and gold uniform, tall black hat, big square jaw, wooden sabre, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights
  ```
- **xm_mob1_carta** · carta del Bestiario · Soldatino schiaccianoci
  ```
  xm_mob1_carta, wooden nutcracker toy soldier, red and gold uniform, tall black hat, big square jaw, wooden sabre, fantasy creature card illustration, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights in the background, dramatic, portrait format 2:3, no text
  ```
- **xm_mob2** · sprite di battaglia · **Omino di pan di zenzero**
  ```
  xm_mob2, gingerbread man monster with icing details, sharp frosting teeth, candy buttons, mischievous grin, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights
  ```
- **xm_mob2_carta** · carta del Bestiario · Omino di pan di zenzero
  ```
  xm_mob2_carta, gingerbread man monster with icing details, sharp frosting teeth, candy buttons, mischievous grin, fantasy creature card illustration, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights in the background, dramatic, portrait format 2:3, no text
  ```
- **xm_mob3** · sprite di battaglia · **Renna stregata**
  ```
  xm_mob3, bewitched reindeer with glowing red eyes, a black cursed bell on its collar, frosty antlers, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text, theme: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights
  ```
- **xm_mob3_carta** · carta del Bestiario · Renna stregata
  ```
  xm_mob3_carta, bewitched reindeer with glowing red eyes, a black cursed bell on its collar, frosty antlers, fantasy creature card illustration, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights in the background, dramatic, portrait format 2:3, no text
  ```

## Boss

- **xm_reboss_sprite** · sprite del boss intermedio · **Re dei Topi** (livello 6)
  ```
  xm_reboss_sprite, the Mouse King, a giant rat king with seven small crowned heads, royal red cape, tiny sword, sitting on a sack of coal, comic but menacing, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```
- **xm_reboss_carta** · carta del Re dei Topi
  ```
  xm_reboss_carta, the Mouse King, a giant rat king with seven small crowned heads, royal red cape, tiny sword, sitting on a sack of coal, comic but menacing, in a dark cellar full of coal sacks under a toy workshop, fantasy villain card art, dramatic lighting, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```
- **xm_boss_sprite** · sprite del boss finale · **Babbo Natale** (l'impostore)
  ```
  xm_boss_sprite, a sinister fake Santa Claus, adult man, heavyset fat build with a round belly, red coat with black fur trim, obviously glued-on white beard slightly crooked, small curved horns hidden under the hat, glowing red eyes, holding a sack of black coal, charismatic and captivating, full of personality, dynamic action pose, fierce menacing presence, super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text
  ```
- **xm_boss_carta** · carta del boss (da qui anche il ritratto nei dialoghi)
  ```
  xm_boss_carta, a sinister fake Santa Claus, adult man, heavyset fat build with a round belly, red coat with black fur trim, obviously glued-on white beard slightly crooked, small curved horns hidden under the hat, glowing red eyes, holding a sack of black coal, charismatic and captivating, full of personality, dynamic action pose, fierce menacing presence, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, dark aurora sky, villain card art, dramatic lighting, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing left
  ```

## La Befana (recluta, Mago blu)

- **xm_recluta_carta** · carta (da qui ritratto e chibi)
  ```
  xm_recluta_carta, Befana, mage hero, outfit dominated by blue, beautiful adult woman in her thirties, Italian, olive skin, long dark wavy hair with soot smudges, dark brown eyes, mischievous smile, patched blue headscarf, flying broom, stockings full of sweets and coal candy, very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- **xm_recluta_chibi** · chibi di battaglia (stesso costume della carta)
  ```
  xm_recluta_chibi, Befana, mage hero, outfit dominated by blue, beautiful adult woman in her thirties, Italian, olive skin, long dark wavy hair with soot smudges, dark brown eyes, mischievous smile, patched blue headscarf, flying broom, stockings full of sweets and coal candy, cute and confident, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text
  ```

## Costumi natalizi delle eroine

- **xm_costume_brace_carta** · carta · Brace (Guerriero rosso)
  ```
  xm_costume_brace_carta, Brace, warrior heroine, beautiful adult woman, fair skin, long flowing fiery red-orange hair like flames, golden eyes, greatsword, Christmas costume: red velvet with white fur trim, gold bells, outfit dominated by red, very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- **xm_costume_brace_chibi** · chibi · Brace (Guerriero rosso) (stesso costume della carta)
  ```
  xm_costume_brace_chibi, Brace, warrior heroine, beautiful adult woman, fair skin, long flowing fiery red-orange hair like flames, golden eyes, greatsword, Christmas costume: red velvet with white fur trim, gold bells, outfit dominated by red, cute and confident, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text
  ```
- **xm_costume_nerea_carta** · carta · Nerea (Mago blu)
  ```
  xm_costume_nerea_carta, Nerea, mage heroine, beautiful adult woman, fair skin, very long flowing bright blue hair, blue eyes, staff with a water orb, Christmas costume: icy blue and silver with snowflake patterns and white fur trim, outfit dominated by blue, very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- **xm_costume_nerea_chibi** · chibi · Nerea (Mago blu) (stesso costume della carta)
  ```
  xm_costume_nerea_chibi, Nerea, mage heroine, beautiful adult woman, fair skin, very long flowing bright blue hair, blue eyes, staff with a water orb, Christmas costume: icy blue and silver with snowflake patterns and white fur trim, outfit dominated by blue, cute and confident, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text
  ```
- **xm_costume_silvana_carta** · carta · Silvana (Arciere verde)
  ```
  xm_costume_silvana_carta, Silvana, archer heroine, beautiful adult elf woman with pointed ears, long wavy chestnut brown hair with a holly crown, green eyes, wooden bow, Christmas costume: evergreen velvet with mistletoe, red berries and white fur trim, outfit dominated by green, very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- **xm_costume_silvana_chibi** · chibi · Silvana (Arciere verde) (stesso costume della carta)
  ```
  xm_costume_silvana_chibi, Silvana, archer heroine, beautiful adult elf woman with pointed ears, long wavy chestnut brown hair with a holly crown, green eyes, wooden bow, Christmas costume: evergreen velvet with mistletoe, red berries and white fur trim, outfit dominated by green, cute and confident, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text
  ```
- **xm_costume_aurea_carta** · carta · Aurea (Ladro giallo)
  ```
  xm_costume_aurea_carta, Aurea, rogue heroine, beautiful adult woman, fair skin, wavy platinum blonde hair, amber eyes, twin daggers, Christmas costume: golden yellow hooded cape with star ornaments, white fur trim and black leather, outfit dominated by yellow, very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3, facing right
  ```
- **xm_costume_aurea_chibi** · chibi · Aurea (Ladro giallo) (stesso costume della carta)
  ```
  xm_costume_aurea_chibi, Aurea, rogue heroine, beautiful adult woman, fair skin, wavy platinum blonde hair, amber eyes, twin daggers, Christmas costume: golden yellow hooded cape with star ornaments, white fur trim and black leather, outfit dominated by yellow, cute and confident, setting: North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text
  ```

## Ritratti per i dialoghi

- **xm_babbo_vero** · Babbo Natale, quello vero
  ```
  xm_babbo_vero, the real Santa Claus, jolly elderly man with a long white natural beard, rosy cheeks, round glasses on the tip of his nose, red coat with white fur, kind warm smile, a little soot on his face, half-body portrait, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy illustration, portrait format 2:3, no text
  ```
- **xm_krampus** · il Krampus smascherato
  ```
  xm_krampus, Krampus from Alpine folklore, adult goat-horned creature with shaggy dark fur, long tongue, grumpy embarrassed expression, holding a fake white beard, half-body portrait, comic, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy illustration, portrait format 2:3, no text
  ```
- **xm_pinolo** · l'Elfo Pinolo
  ```
  xm_pinolo, cheerful Christmas elf, adult man, skinny lanky build, pointed ears, green and red outfit with ribbons and bows, pine cone hat, freckles, half-body portrait, North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, anime fantasy illustration, portrait format 2:3, no text
  ```

## Set natalizio (32 oggetti)


### Set Schiaccianoci · Guerriero rosso

- **item_90010** · Sciabola
  ```
  item_90010, a single nutcracker soldier sabre, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90011** · Elmo
  ```
  item_90011, a single nutcracker soldier helmet, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90012** · Corazza
  ```
  item_90012, a single nutcracker soldier breastplate, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90013** · Manopole
  ```
  item_90013, a single nutcracker soldier gauntlets, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90014** · Scudo
  ```
  item_90014, a single nutcracker soldier shield, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90015** · Medaglione
  ```
  item_90015, a single nutcracker soldier medallion, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90016** · Sigillo
  ```
  item_90016, a single nutcracker soldier signet ring, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90017** · Schinieri
  ```
  item_90017, a single nutcracker soldier greaves, dyed red, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```

### Set Stella Cometa · Mago blu

- **item_90020** · Palla di neve
  ```
  item_90020, a single comet star mage enchanted snow globe orb, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90021** · Diadema
  ```
  item_90021, a single comet star mage diadem, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90022** · Veste
  ```
  item_90022, a single comet star mage robe, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90023** · Guanti
  ```
  item_90023, a single comet star mage gloves, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90024** · Egida
  ```
  item_90024, a single comet star mage aegis shield, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90025** · Amuleto
  ```
  item_90025, a single comet star mage amulet, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90026** · Anello
  ```
  item_90026, a single comet star mage ring, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90027** · Calzari
  ```
  item_90027, a single comet star mage slippers, dyed blue, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```

### Set Renna Polare · Arciere verde

- **item_90030** · Arco di vischio
  ```
  item_90030, a single polar reindeer archer mistletoe bow, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90031** · Elmetto
  ```
  item_90031, a single polar reindeer archer light helmet with small antlers, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90032** · Casacca
  ```
  item_90032, a single polar reindeer archer tunic, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90033** · Bracciali
  ```
  item_90033, a single polar reindeer archer bracers, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90034** · Rotella
  ```
  item_90034, a single polar reindeer archer buckler, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90035** · Collana
  ```
  item_90035, a single polar reindeer archer necklace, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90036** · Anello
  ```
  item_90036, a single polar reindeer archer ring, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90037** · Stivali
  ```
  item_90037, a single polar reindeer archer boots, dyed green, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```

### Set Elfo Furtivo · Ladro giallo

- **item_90040** · Pugnale di zucchero
  ```
  item_90040, a single sneaky Christmas elf rogue candy cane dagger, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90041** · Cappuccio
  ```
  item_90041, a single sneaky Christmas elf rogue hood, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90042** · Giubba
  ```
  item_90042, a single sneaky Christmas elf rogue jerkin, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90043** · Guanti
  ```
  item_90043, a single sneaky Christmas elf rogue gloves, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90044** · Brocchiere
  ```
  item_90044, a single sneaky Christmas elf rogue small buckler, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90045** · Ciondolo
  ```
  item_90045, a single sneaky Christmas elf rogue pendant, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90046** · Anello
  ```
  item_90046, a single sneaky Christmas elf rogue ring, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
- **item_90047** · Stivali
  ```
  item_90047, a single sneaky Christmas elf rogue boots, dyed yellow, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text
  ```
