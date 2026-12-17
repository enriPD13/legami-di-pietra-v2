#!/usr/bin/env python3
"""Crea il file dei prompt da usare a mano (design/prompt-immagini.md), ordinato per capitoli.
Ogni prompt comincia con il nome del file (es. «c14_mob0, ...» o «item_20560, ...»): l'estensione di Perchance usa l'inizio
del prompt come nome del file scaricato, e la cartella art-raw/da-importare riconosce le immagini da quel nome.
Uso: python3 tools/grafica/prompt_file.py [capitolo_da] (default 13)"""
import os, re, sys, glob, json
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
G = open(os.path.join(ROOT, 'design', 'guida-immagini.md'), encoding='utf-8').read()
DA = int(sys.argv[1]) if len(sys.argv) > 1 else 13
FULL = os.environ.get('PROMPT_FULL') == '1'   # tutto, anche ciò che è già nel gioco (serve a prompt_perchance.py)
DONE_ITEMS = set() if FULL else {int(re.search(r'item_(\d+)', f).group(1)) for f in glob.glob(os.path.join(ROOT, 'docs', 'img', 'item_*.jpg'))}
ITEMS = json.load(open(sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'tools', 'grafica', 'oggetti.json')))   # [id, capitolo, nome, tipo, classe, grado]
CLS = {1: ('guerriero', 'warrior', 'red'), 2: ('mago', 'mage', 'blue'), 3: ('arciere', 'archer', 'green'), 4: ('ladro', 'rogue', 'yellow')}
INTRO = open(os.path.join(ROOT, 'design', 'prompt-immagini-guida.md'), encoding='utf-8').read()

def sezione(c):
    a = G.index(f'<a id="cap-{c}">'); b = G.find(f'<a id="cap-{c + 1}">'); return G[a:b if b > 0 else len(G)]

out = [INTRO]
for c in range(DA, 105):
    s = sezione(c); pre = 'c%02d' % c
    titolo = re.search(r'## (Cap\. .+)', s).group(1)
    amb = re.search(r'\*\*Ambientazione:\*\* (.+?)\.?\n', s).group(1)
    out.append(f'\n---\n\n## {titolo}\n\n*Ambientazione:* {amb}\n')
    gia = c <= 13 and not FULL   # i capitoli fino al 13 hanno già sfondo, nemici, boss e recluta
    if not gia:
        sez = None
        for m in re.finditer(r'(### [^\n]+)|- \[ \] \*\*(c\d+_\w+)\*\* · ([^\n]+)\n  ```\n  (.+?)\n  ```', s):
            if m.group(1):
                h = m.group(1)
                sez = None if ('Set di armature' in h or 'Altri personaggi' in h) else h
                if sez: out.append('\n' + sez.replace('###', '###') + '\n')
                continue
            if not sez or '_set_' in m.group(2): continue
            key, desc, p = m.group(2), m.group(3), m.group(4)
            if 'plain white background' in p:   # sprite e chibi: solo il personaggio, niente nuvole, fiori o terreno intorno
                p = p.replace('plain white background', 'isolated single character on a pure plain white background, no scenery, no clouds, no flowers, no ground, no props around')
            out.append(f'- **{key}** · {desc}\n  ```\n  {key}, {p}\n  ```')
    # oggetti, uno per uno
    sets = {}
    for m in re.finditer(r'- \[ \] \*\*c\d+_set_(\w+)\*\* · Set (?:del |della |dello |dell\'|degli |delle |dei )?([^·]+?) · [^\n]*\n  ```\n  (.+?) equipment set, made with the materials and craft typical of (.+?), empty objects without any person: (.+?), all dyed (\w+), (.+?), game item sheet', s):
        sets[m.group(1)] = dict(nome=m.group(2).strip(), arche=m.group(3), mat=m.group(4), slots=[x.strip() for x in m.group(5).split(', ')], col=m.group(6), grade=m.group(7))
    righe = []
    for cl in (1, 2, 3, 4):
        S = sets.get(CLS[cl][0])
        ids = sorted(x[0] for x in ITEMS if x[1] == c and x[4] == cl)
        for n, i in enumerate(ids):
            if i in DONE_ITEMS: continue
            slot = S['slots'][n] if S and n < len(S['slots']) else 'equipment piece'
            arche = S['arche'] if S else ''
            base = (f"{arche}'s {slot}" if arche.endswith(CLS[cl][1]) else f"{arche} {CLS[cl][1]}'s {slot}").strip()
            p = (f"item_{i}, a single {base}, dyed {CLS[cl][2]}, {S['grade'] if S else ''}, made with the materials and craft typical of {S['mat'] if S else amb}, "
                 f"displayed alone on a stone pedestal, background evoking {S['mat'] if S else amb}, fantasy RPG game item illustration, dramatic lighting, painterly digital art, centered, highly detailed, no people, no text")
            nome = next(x[2] for x in ITEMS if x[0] == i)
            righe.append(f'- **item_{i}** · {nome}\n  ```\n  {p}\n  ```')
    if righe:
        out.append(f'\n### Oggetti ({len(righe)} da fare, uno per immagine)\n')
        out += righe
    if gia and not righe:
        out.append('Già completo nel gioco.')
OUT = os.environ.get('PROMPT_OUT') or os.path.join(ROOT, 'design', 'prompt-immagini.md')
open(OUT, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('scritto', os.path.relpath(OUT, ROOT))
