#!/usr/bin/env python3
# Crea design/prompt-natale.md (prompt delle immagini dell'evento di Natale). Uso: python3 tools/grafica/prompt_natale.py
import os
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
import sys,re
sys.path.insert(0,'tools/grafica')
src=open('tools/grafica/guida.py').read()
g={}
for k in ['STYLE_CARD','SEXY','STYLE_CHIBI','STYLE_SPR']:
    g[k]=re.search(k+r" = '(.+?)'\n",src).group(1)
SET='North Pole Christmas village at night, snowy pine forest, gingerbread houses, candy canes, toy workshop, aurora borealis, warm golden lights'
ISO='isolated single character on a pure plain white background, no scenery, no ground, no props around'
SPRITE=g['STYLE_SPR'];CARD=g['STYLE_CARD'];CHIBI=g['STYLE_CHIBI'];SEXY=g['SEXY']
out=[]
A=out.append
A("""# Evento di Natale al Polo Nord — prompt delle immagini

Stesse regole dei capitoli (vedi `prompt-immagini.md`): ogni prompt comincia con il nome del file, si carica in `art-raw/` (o `art-raw/da-importare/`) su GitHub e il gioco si aggiorna da solo in pochi minuti. Se carichi due versioni, aggiungi `_ok` a quella buona.

**Cosa cambia appena carichi:**
- `xm_bg` e `xm_map`: sfondo delle battaglie e mappa dell'evento (lo sfondo viene tagliato a quadrato dal basso).
- `xm_mob0`…`xm_mob3`, `xm_reboss_sprite`, `xm_boss_sprite`: nemici in battaglia (fondo bianco, guardano a sinistra; aggiungi `_f` se guardano a destra).
- `xm_mob0_carta`…`xm_mob3_carta`, `xm_reboss_carta`, `xm_boss_carta`: carte del Bestiario e schermata del boss (dalla carta del boss viene anche il ritratto del falso Babbo Natale nei dialoghi).
- `xm_recluta_carta`, `xm_recluta_chibi`: la Befana (carta, ritratto nei dialoghi, chibi in battaglia).
- `xm_costume_<eroina>_carta` e `_chibi`: i costumi natalizi di Brace, Nerea, Silvana e Aurea.
- `xm_babbo_vero`, `xm_krampus`, `xm_pinolo`: ritratti per i dialoghi.
- `item_90010` … `item_90047`: gli oggetti del set natalizio.

**Sprite e chibi:** devono avere il fondo bianco pulito, senza paesaggio, perché il gioco li scontorna togliendo il bianco. Se il generatore aggiunge comunque uno sfondo, rigenera.

Ordine consigliato: prima le carte, poi i chibi con lo stesso costume. Regole fisse: eroine adulte, petto e inguine sempre coperti, chibi mai sessualizzati, colori delle classi (Guerriero rosso, Mago blu, Arciere verde, Ladro giallo).
""")
def P(key,desc,prompt):A(f"- **{key}** · {desc}\n  ```\n  {key}, {prompt}\n  ```")
A("\n## Scenario\n")
P('xm_bg','sfondo di battaglia',f'{SET}, snowy clearing in front of Santa\'s workshop, wide fantasy anime background painting, empty open snowy ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text')
P('xm_map','mappa (12 tappe)',f'illustrated fantasy parchment map seen from above, {SET}, 12 distinct landmarks (ice portal, elf village, gingerbread bakery, reindeer stables, letter post office, cellar, toy workshop, frozen lake, sleigh hangar, aurora tower, sugar gate, Santa\'s hall) connected by one winding path from bottom to top, hand-painted, no text, no labels')
mobs=[('xm_mob0','Pupazzo di neve furioso','angry snowman monster with ice-shard fists, coal eyes glowing red, carrot nose, wool scarf'),
 ('xm_mob1','Soldatino schiaccianoci','wooden nutcracker toy soldier, red and gold uniform, tall black hat, big square jaw, wooden sabre'),
 ('xm_mob2','Omino di pan di zenzero','gingerbread man monster with icing details, sharp frosting teeth, candy buttons, mischievous grin'),
 ('xm_mob3','Renna stregata','bewitched reindeer with glowing red eyes, a black cursed bell on its collar, frosty antlers')]
A("\n## Nemici comuni\n")
for k,n,d in mobs:
    P(k,f'sprite di battaglia · **{n}**',f'{d}, {SPRITE}, {ISO}')
    P(k+'_carta',f'carta del Bestiario · {n}',f'{d}, fantasy creature card illustration, {SET} in the background, dramatic, portrait format 2:3, no text')
A("\n## Boss\n")
rk='the Mouse King, a giant rat king with seven small crowned heads, royal red cape, tiny sword, sitting on a sack of coal, comic but menacing'
P('xm_reboss_sprite','sprite del boss intermedio · **Re dei Topi** (livello 6)',f'{rk}, {SPRITE}, {ISO}')
P('xm_reboss_carta','carta del Re dei Topi',f'{rk}, in a dark cellar full of coal sacks under a toy workshop, fantasy villain card art, dramatic lighting, {CARD}, facing left')
fb="a sinister fake Santa Claus, adult man, heavyset fat build with a round belly, red coat with black fur trim, obviously glued-on white beard slightly crooked, small curved horns hidden under the hat, glowing red eyes, holding a sack of black coal, charismatic and captivating, full of personality, dynamic action pose, fierce menacing presence"
P('xm_boss_sprite','sprite del boss finale · **Babbo Natale** (l\'impostore)',f'{fb}, {SPRITE}, {ISO}')
P('xm_boss_carta','carta del boss (da qui anche il ritratto nei dialoghi)',f'{fb}, {SET}, dark aurora sky, villain card art, dramatic lighting, {CARD}, facing left')
A("\n## La Befana (recluta, Mago blu)\n")
bf="Befana, mage hero, outfit dominated by blue, beautiful adult woman in her thirties, Italian, olive skin, long dark wavy hair with soot smudges, dark brown eyes, mischievous smile, patched blue headscarf, flying broom, stockings full of sweets and coal candy"
P('xm_recluta_carta','carta (da qui ritratto e chibi)',f'{bf}, {SEXY}, setting: {SET}, {CARD}, facing right')
P('xm_recluta_chibi','chibi di battaglia (stesso costume della carta)',f'{bf}, cute and confident, {CHIBI}, {ISO}')
A("\n## Costumi natalizi delle eroine\n")
H=[('brace','Brace (Guerriero rosso)','Brace, warrior heroine, beautiful adult woman, fair skin, long flowing fiery red-orange hair like flames, golden eyes, greatsword, Christmas costume: red velvet with white fur trim, gold bells, outfit dominated by red'),
 ('nerea','Nerea (Mago blu)','Nerea, mage heroine, beautiful adult woman, fair skin, very long flowing bright blue hair, blue eyes, staff with a water orb, Christmas costume: icy blue and silver with snowflake patterns and white fur trim, outfit dominated by blue'),
 ('silvana','Silvana (Arciere verde)','Silvana, archer heroine, beautiful adult elf woman with pointed ears, long wavy chestnut brown hair with a holly crown, green eyes, wooden bow, Christmas costume: evergreen velvet with mistletoe, red berries and white fur trim, outfit dominated by green'),
 ('aurea','Aurea (Ladro giallo)','Aurea, rogue heroine, beautiful adult woman, fair skin, wavy platinum blonde hair, amber eyes, twin daggers, Christmas costume: golden yellow hooded cape with star ornaments, white fur trim and black leather, outfit dominated by yellow')]
for k,n,d in H:
    P(f'xm_costume_{k}_carta',f'carta · {n}',f'{d}, {SEXY}, setting: {SET}, {CARD}, facing right')
    P(f'xm_costume_{k}_chibi',f'chibi · {n} (stesso costume della carta)',f'{d}, cute and confident, {CHIBI}, {ISO}')
A("\n## Ritratti per i dialoghi\n")
P('xm_babbo_vero','Babbo Natale, quello vero',f'the real Santa Claus, jolly elderly man with a long white natural beard, rosy cheeks, round glasses on the tip of his nose, red coat with white fur, kind warm smile, a little soot on his face, half-body portrait, {SET}, anime fantasy illustration, portrait format 2:3, no text')
P('xm_krampus','il Krampus smascherato',f'Krampus from Alpine folklore, adult goat-horned creature with shaggy dark fur, long tongue, grumpy embarrassed expression, holding a fake white beard, half-body portrait, comic, {SET}, anime fantasy illustration, portrait format 2:3, no text')
P('xm_pinolo','l\'Elfo Pinolo',f'cheerful Christmas elf, adult man, skinny lanky build, pointed ears, green and red outfit with ribbons and bows, pine cone hat, freckles, half-body portrait, {SET}, anime fantasy illustration, portrait format 2:3, no text')
A("\n## Set natalizio (32 oggetti)\n")
SETS={1:('Schiaccianoci','nutcracker soldier','red','sabre',['helmet','breastplate','gauntlets','shield','medallion','signet ring','greaves']),
 2:('Stella Cometa','comet star mage','blue','enchanted snow globe orb',['diadem','robe','gloves','aegis shield','amulet','ring','slippers']),
 3:('Renna Polare','polar reindeer archer','green','mistletoe bow',['light helmet with small antlers','tunic','bracers','buckler','necklace','ring','boots']),
 4:('Elfo Furtivo','sneaky Christmas elf rogue','yellow','candy cane dagger',['hood','jerkin','gloves','small buckler','pendant','ring','boots'])}
IT={1:['Sciabola','Elmo','Corazza','Manopole','Scudo','Medaglione','Sigillo','Schinieri'],2:['Palla di neve','Diadema','Veste','Guanti','Egida','Amuleto','Anello','Calzari'],
 3:['Arco di vischio','Elmetto','Casacca','Bracciali','Rotella','Collana','Anello','Stivali'],4:['Pugnale di zucchero','Cappuccio','Giubba','Guanti','Brocchiere','Ciondolo','Anello','Stivali']}
cl={1:'Guerriero',2:'Mago',3:'Arciere',4:'Ladro'}
for c,(sn,arch,col,wp,pcs) in SETS.items():
    A(f"\n### Set {sn} · {cl[c]} {'rosso blu verde giallo'.split()[c-1]}\n")
    for i in range(8):
        thing=wp if i==0 else pcs[i-1]
        P(f'item_{90000+c*10+i}',IT[c][i],f'a single {arch} {thing}, dyed {col}, legendary, magnificent with radiant aura, Christmas decorations (holly, snowflakes, gold bells), displayed alone on a snowy stone pedestal, background evoking {SET}, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text')
open('design/prompt-natale.md','w').write('\n'.join(out)+'\n')
print(len(re.findall(r'^- \*\*',open('design/prompt-natale.md').read(),re.M)))
