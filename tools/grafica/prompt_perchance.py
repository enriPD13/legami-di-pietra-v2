#!/usr/bin/env python3
"""Elenco semplice dei prompt per Perchance (un prompt per riga, una riga vuota tra l'uno e l'altro), nell'ordine dei capitoli.
Salta tutto ciò che è già nel gioco (file presenti in docs/img) e, con --dopo, anche tutto ciò che viene prima del prompt indicato.
Uso: python3 tools/grafica/prompt_perchance.py [--dopo item_20630]   → design/prompt-perchance.txt"""
import os, re, sys, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dopo = sys.argv[sys.argv.index('--dopo') + 1].lower().replace('item', 'item_').replace('item__', 'item_') if '--dopo' in sys.argv else None
tmp = '/tmp/prompt_full.md'
subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'grafica', 'prompt_file.py')], env={**os.environ, 'PROMPT_FULL': '1', 'PROMPT_OUT': tmp}, check=True, stdout=subprocess.DEVNULL)
IMG = set(os.listdir(os.path.join(ROOT, 'docs', 'img')))
CAP = json.load(open(os.path.join(ROOT, 'tools', 'grafica', 'capitoli.json')))
def file_di(nome):
    """il file che il gioco usa per questo nome; se c'è già, l'immagine è fatta"""
    m = re.match(r'item_(\d+)$', nome)
    if m: return f'item_{m.group(1)}.jpg'
    m = re.match(r'c(\d+)_(\w+)$', nome); c, k = m.group(1), m.group(2); p = 'c%02d' % int(c); r = (CAP.get(str(int(c))) or {}).get('rec')
    return {'bg': f'bg_{p}.jpg', 'map': f'map_{p}.jpg', 'boss_sprite': f'spr_{p}_b.webp', 'boss_carta': f'ill_{p}_b.jpg',
            'recluta_carta': f'hero_{r}Card.jpg', 'recluta_chibi': f'spr_rc_{r}.webp', 'recluta_suprema': f'sup_{r}.jpg',
            'recluta_v1_carta': f'v1_{r}Card.jpg', 'recluta_v1_chibi': f'spr_rc_{r}_v1.webp'}.get(k) or \
           (f'spr_{p}_{k[3]}.webp' if re.match(r'mob\d$', k) else f'ill_{p}_{k[3]}.jpg' if re.match(r'mob\d_carta$', k) else None)
righe = [l.strip() for l in open(tmp, encoding='utf-8') if re.match(r'\s+(item_\d+|c\d+_\w+), ', l)]
if dopo:
    i = next((n for n, l in enumerate(righe) if l.split(',')[0] == dopo), None)
    if i is None: sys.exit(f'{dopo} non trovato')
    righe = righe[i + 1:]
righe = [l for l in righe if file_di(l.split(',')[0]) not in IMG]
open(os.path.join(ROOT, 'design', 'prompt-perchance.txt'), 'w', encoding='utf-8').write('\n\n'.join(righe) + '\n')
print(len(righe), 'prompt in design/prompt-perchance.txt; primo:', righe[0].split(',')[0] if righe else '-')
