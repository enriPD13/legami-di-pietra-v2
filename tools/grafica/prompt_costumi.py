#!/usr/bin/env python3
"""Prompt dei costumi alternativi delle reclute (carta + chibi con lo STESSO costume), per Perchance.
Esce design/prompt-costumi.txt: per ogni recluta prima la carta (cNN_recluta_alt_carta), poi il chibi (cNN_recluta_alt_chibi).
Salta le reclute che hanno già il costume (alt_<id>Card.jpg in docs/img).
Uso: python3 tools/grafica/prompt_costumi.py"""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
G = open(os.path.join(ROOT, 'design', 'guida-immagini.md'), encoding='utf-8').read()
CAP = json.load(open(os.path.join(ROOT, 'tools', 'grafica', 'capitoli.json')))
IMG = set(os.listdir(os.path.join(ROOT, 'docs', 'img')))
COST = ['ceremonial parade attire with an embroidered sash, gold trims and a long flowing cape',
        'winter travel outfit with a fur-lined hooded cloak, wool scarf and leather gloves',
        'night stealth outfit with a dark hood, wrapped bracers and silver buckles',
        'royal court outfit with jewels, brocade fabric and a high collar',
        'summer festival outfit with light silk, flower garlands and ribbons',
        'battle-worn veteran outfit with patched cloth, bandages and war trophies']
GEAR = 'clothing, armor and gear typical of the setting, not medieval unless the setting is medieval'
CHIBI = ('super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, '
         'hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, '
         'isolated single character on a pure plain white background, no scenery, no clouds, no flowers, no ground, no props around, no shadow, no text')
out = []
for c in range(4, 105):
    rec = (CAP.get(str(c)) or {}).get('rec'); p = 'c%02d' % c
    if not rec or f'alt_{rec}Card.jpg' in IMG: continue
    m = re.search(r'\*\*' + p + r'_recluta_carta\*\*[^\n]*\n  ```\n  (.+?)\n', G)
    if not m: continue
    card = m.group(1)
    col = re.search(r'outfit dominated by (\w+)', card); col = col.group(1) if col else ''
    alt = f'alternative costume: {COST[c % len(COST)]}' + (f', {col} as the main color' if col else '')
    base = card.replace(GEAR, alt) if GEAR in card else card.replace(', setting:', ', ' + alt + ', setting:', 1)
    ident = base.split(', anime fantasy game card art')[0]
    out.append(f'{p}_recluta_alt_carta, {base}')
    out.append(f'{p}_recluta_alt_chibi, {ident}, {CHIBI}')
open(os.path.join(ROOT, 'design', 'prompt-costumi.txt'), 'w', encoding='utf-8').write('\n\n'.join(out) + '\n')
print(len(out) // 2, 'reclute in design/prompt-costumi.txt')
