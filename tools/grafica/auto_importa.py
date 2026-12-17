#!/usr/bin/env python3
"""Importa le immagini caricate a mano nella cartella art-raw/da-importare/ o direttamente in art-raw/ (anche da GitHub, dal sito: Add file > Upload files).

Nomi dei file (png, jpg o webp; maiuscole indifferenti, il resto del nome viene ignorato):
  cNN_bg  cNN_map  cNN_mob0..cNN_mob3  cNN_mob0_carta..cNN_mob3_carta  cNN_boss_carta  cNN_boss_sprite
  cNN_recluta_carta  cNN_recluta_chibi  cNN_recluta_suprema  cNN_recluta_v1_carta  cNN_recluta_v1_chibi
  item_<numero>                      (un oggetto: es. item_20530)
Se per la stessa immagine carichi più versioni (es. _1 e _2), viene usata quella con _ok nel nome, altrimenti la prima in ordine
alfabetico; le altre restano come alternative in art-raw/cNN o art-raw/items.
Aggiungendo _f prima dell'estensione l'immagine viene specchiata (es. c14_mob2_f.png, se il nemico guarda dalla parte sbagliata).

Lo script le converte nei formati del gioco (ritaglio, scontorno degli sprite, misure), le mette in docs/img,
sposta i grezzi in art-raw/cNN o art-raw/items e scrive un resoconto in art-raw/ultimo_import.txt.
Lo esegue da solo GitHub (.github/workflows/importa-immagini.yml) a ogni caricamento; poi tools/build.py
ricostruisce il gioco, che attiva da solo i capitoli e le reclute con tutte le immagini."""
import os, re, sys, json, glob, shutil, tempfile
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'grafica'))
import importa as IMP

INBOX = os.path.join(ROOT, 'art-raw', 'da-importare')
KEYS = ['bg', 'map', 'mob0', 'mob1', 'mob2', 'mob3', 'mob0_carta', 'mob1_carta', 'mob2_carta', 'mob3_carta', 'boss_carta', 'boss_sprite',
        'recluta_carta', 'recluta_chibi', 'recluta_suprema', 'recluta_v1_carta', 'recluta_v1_chibi']
CAP = json.load(open(os.path.join(ROOT, 'tools', 'grafica', 'capitoli.json')))
EXT = ('.png', '.jpg', '.jpeg', '.webp')

def archivia(path, sub):
    d = os.path.join(ROOT, 'art-raw', sub); os.makedirs(d, exist_ok=True); shutil.move(path, os.path.join(d, os.path.basename(path)))

def main():
    os.makedirs(INBOX, exist_ok=True); os.makedirs(os.path.join(ROOT, 'art-raw', 'sprites'), exist_ok=True)
    files = sorted([os.path.join(INBOX, f) for f in os.listdir(INBOX) if f.lower().endswith(EXT)] +
                   [os.path.join(ROOT, 'art-raw', f) for f in os.listdir(os.path.join(ROOT, 'art-raw')) if f.lower().endswith(EXT) and re.match(r'(c\d{2,3}_|item_)', f.lower())],
                   key=lambda p: os.path.basename(p).lower())
    report, gruppi = [], {}
    for path in files:
        f = os.path.basename(path); low = f.lower()
        m = re.search(r'item_(\d{4,6})', low)
        if m: gruppi.setdefault(('item', m.group(1)), []).append(path); continue
        m = re.search(r'(c\d{2,3})_(' + '|'.join(sorted(KEYS, key=len, reverse=True)) + r')(?=[^a-z0-9]|$)', low)
        if not m:
            report.append(f'{f} -> NON RICONOSCIUTO (nome non valido), lasciato dov\'era'); continue
        gruppi.setdefault(('c%02d' % int(m.group(1)[1:]), m.group(2)), []).append(path)
    chapters = {}
    for (pre, key), paths in gruppi.items():
        ok = [p for p in paths if '_ok' in os.path.basename(p).lower()]
        path = (ok or paths)[0]; altri = [p for p in paths if p != path]
        flip = bool(re.search(r'_f(?=[^a-z0-9]|$)', os.path.basename(path).lower().rsplit('.', 1)[0] + '.'))
        sub = 'items' if pre == 'item' else pre
        if pre == 'item':
            im = Image.open(path).convert('RGB')
            if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
            IMP.fit(im, 240, 360, os.path.join(ROOT, 'docs', 'img', f'item_{key}.jpg'))
            report.append(f'{os.path.basename(path)} -> item_{key}.jpg')
            archivia(path, sub)
        else:
            chapters.setdefault(pre, {})[key] = (path, flip)
        for p in altri:
            report.append(f'{os.path.basename(p)} -> alternativa non usata, archiviata in art-raw/{sub}'); archivia(p, sub)
    for pre, F in chapters.items():
        c = str(int(pre[1:])); rec = (CAP.get(c) or {}).get('rec')
        tmp = tempfile.mkdtemp(); scelte = []
        for key, (path, flip) in F.items():
            shutil.copy(path, os.path.join(tmp, f'1__{pre}_{key}__x_1.png' if path.lower().endswith('.png') else f'1__{pre}_{key}__x_1.jpg'))
            scelte.append(f'{key}=1' + ('f' if flip else ''))
        IMP.importa(tmp, pre, ','.join(scelte), rec)
        for key, (path, flip) in F.items():
            report.append(f'{os.path.basename(path)} -> capitolo {c} ({key})'); archivia(path, pre)
    with open(os.path.join(ROOT, 'art-raw', 'ultimo_import.txt'), 'w', encoding='utf-8') as o:
        o.write('Ultimo import automatico\n\n' + ('\n'.join(report) if report else 'Nessun file da importare.') + '\n')
    print('\n'.join(report) or 'niente da importare')

if __name__ == '__main__':
    main()
