#!/usr/bin/env python3
"""Importa le immagini caricate a mano nella cartella art-raw/da-importare/ o direttamente in art-raw/ (anche da GitHub, dal sito: Add file > Upload files).

Nomi dei file (png, jpg o webp; maiuscole indifferenti, il resto del nome viene ignorato):
  cNN_bg  cNN_map  cNN_mob0..cNN_mob3  cNN_mob0_carta..cNN_mob3_carta  cNN_boss_carta  cNN_boss_sprite
  cNN_recluta_carta  cNN_recluta_chibi  cNN_recluta_suprema  cNN_recluta_v1_carta  cNN_recluta_v1_chibi
  item_<numero>                      (un oggetto: es. item_20530)
  evento di Natale: xm_ + le chiavi dei capitoli (recluta = Befana) e xm_reboss_sprite, xm_reboss_carta, xm_babbo_vero, xm_krampus,
  xm_pinolo, xm_costume_<brace|nerea|silvana|aurea>_<carta|chibi>
  Non t'arrabbiare: nt_rubina_carta, nt_rubina_chibi, nt_rubina_suprema, nt_rubina_v1_carta, nt_rubina_v1_chibi,
  nt_rubina_alt_carta, nt_rubina_alt_chibi, nt_tabellone
Se per la stessa immagine carichi più versioni (es. _1 e _2), viene usata quella con _ok nel nome, altrimenti la prima in ordine
alfabetico; la seconda diventa una variante (tools/grafica/varianti.py: nemico alfa, seconda fase del boss, sfondo dei
livelli 4-7, seconda suprema, aspetto dell'oggetto da Ultra rara) e tutto finisce in art-raw/cNN o art-raw/items.
Costume alternativo della recluta: cNN_recluta_alt_carta e cNN_recluta_alt_chibi (stesso costume).
Aggiungendo _f prima dell'estensione l'immagine viene specchiata (es. c14_mob2_f.png, se il nemico guarda dalla parte sbagliata).

Lo script le converte nei formati del gioco (ritaglio, scontorno degli sprite, misure), le mette in docs/img,
sposta i grezzi in art-raw/cNN o art-raw/items e scrive un resoconto in art-raw/ultimo_import.txt.
Lo esegue da solo GitHub (.github/workflows/importa-immagini.yml) a ogni caricamento; poi tools/build.py
ricostruisce il gioco, che attiva da solo i capitoli e le reclute con tutte le immagini."""
import os, re, sys, json, glob, shutil, tempfile, subprocess
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'grafica'))
import importa as IMP
import varianti as VAR

INBOX = os.path.join(ROOT, 'art-raw', 'da-importare')
KEYS = ['bg', 'map', 'mob0', 'mob1', 'mob2', 'mob3', 'mob0_carta', 'mob1_carta', 'mob2_carta', 'mob3_carta', 'boss_carta', 'boss_sprite',
        'recluta_carta', 'recluta_chibi', 'recluta_suprema', 'recluta_v1_carta', 'recluta_v1_chibi']
CKEYS = ['recluta_alt_carta', 'recluta_alt_chibi']   # costume alternativo della recluta del capitolo
XKEYS = ['reboss_sprite', 'reboss_carta', 'babbo_vero', 'krampus', 'pinolo'] + [f'costume_{h}_{t}' for h in ('brace', 'nerea', 'silvana', 'aurea') for t in ('carta', 'chibi')]
NKEYS = ['rubina_carta', 'rubina_chibi', 'rubina_suprema', 'rubina_v1_carta', 'rubina_v1_chibi', 'rubina_alt_carta', 'rubina_alt_chibi', 'tabellone', 'titolo', 'casino'] + [f'veneziana_{h}_{t}' for h in ('brace','nerea','silvana','aurea','mulinello','ossidiana') for t in ('carta','chibi')] + ['ico_' + k for k in ('oro','diamanti','energia','clessidra','oggetto','carta','lanci','avanti','indietro','scambio','tempo','regole','scudo','casa','fiche')]   # minigioco Non t'arrabbiare (src/dadi.js)
CAP = json.load(open(os.path.join(ROOT, 'tools', 'grafica', 'capitoli.json')))
EXT = ('.png', '.jpg', '.jpeg', '.webp')

def natale_extra(key, path, flip):
    """pezzi dell'evento di Natale che non esistono nei capitoli: Re dei Topi (boss intermedio), ritratti, costumi delle eroine"""
    im = Image.open(path).convert('RGB')
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    D = os.path.join(ROOT, 'docs', 'img') + os.sep
    spr = lambda name: (im.save(os.path.join(ROOT, 'art-raw', 'sprites', f'spr_{name}.png')), subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'cut_sprite.py'), name], check=True))
    if key == 'reboss_sprite': spr('xm_m')
    elif key == 'reboss_carta': IMP.fit(im, 420, 630, D + 'ill_xm_m.jpg', top=True)
    elif key in ('babbo_vero', 'krampus', 'pinolo'): IMP.pt(im, D + 'pt_xm_' + {'babbo_vero': 'babbo'}.get(key, key) + '.jpg')
    elif key.endswith('_carta'): IMP.fit(im, 400, 600, D + 'xm_' + key.split('_')[1] + 'Card.jpg', top=True)
    elif key.endswith('_chibi'): spr('xm_' + key.split('_')[1])

def nt_trasparente(path, flip, dst, maxw):
    """icone e titolo di Non t'arrabbiare: toglie lo sfondo bianco collegato ai bordi, ritaglia e salva in webp trasparente"""
    import numpy as np
    from scipy import ndimage
    im = Image.open(path).convert('RGBA')
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    a = np.array(im)
    if a[..., 3].min() < 250:  # ha già la trasparenza
        out = im
    else:
        rgb = a[..., :3].astype(int)
        white = (rgb.min(-1) > 228) & ((rgb.max(-1) - rgb.min(-1)) < 22)
        lab, _ = ndimage.label(white)
        edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        bg = np.isin(lab, list(edge))
        bg = ndimage.binary_dilation(bg, iterations=1)
        alpha = np.where(bg, 0, 255).astype(np.uint8)
        alpha = np.array(Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8)))
        a[..., 3] = alpha
        out = Image.fromarray(a)
    bb = out.getbbox()
    if bb: out = out.crop(bb)
    out.thumbnail((maxw, maxw if maxw < 300 else 400), Image.LANCZOS)
    out.save(dst, 'WEBP', quality=90, method=6)

def dadi_extra(key, path, flip):
    """minigioco Non t'arrabbiare: Rubina (carta, ritratto, chibi) e tabellone"""
    im = Image.open(path).convert('RGB')
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    D = os.path.join(ROOT, 'docs', 'img') + os.sep
    if key == 'rubina_carta': IMP.fit(im, 400, 600, D + 'hero_rubinaCard.jpg', top=True); IMP.pt(im, D + 'pt_rubina.jpg')
    elif key in ('rubina_chibi', 'rubina_v1_chibi', 'rubina_alt_chibi'):
        name = {'rubina_chibi': 'rc_rubina', 'rubina_v1_chibi': 'rc_rubina_v1', 'rubina_alt_chibi': 'alt_rubina'}[key]
        im.save(os.path.join(ROOT, 'art-raw', 'sprites', f'spr_{name}.png'))
        subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'cut_sprite.py'), name], check=True)
    elif key == 'rubina_suprema': IMP.fit(im, 400, 600, D + 'sup_rubina.jpg', top=True)
    elif key == 'rubina_v1_carta': IMP.fit(im, 400, 600, D + 'v1_rubinaCard.jpg', top=True)
    elif key == 'rubina_alt_carta': IMP.fit(im, 400, 600, D + 'alt_rubinaCard.jpg', top=True)
    elif key == 'tabellone': IMP.fit(im, 720, 720, D + 'nt_board.jpg')
    elif key.startswith('veneziana_'):
        h, t = key.split('_')[1:3]
        if t == 'carta': IMP.fit(im, 400, 600, D + f'alt_{h}Card.jpg', top=True)
        else:
            im.save(os.path.join(ROOT, 'art-raw', 'sprites', f'spr_alt_{h}.png'))
            subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'cut_sprite.py'), f'alt_{h}'], check=True)
    elif key == 'casino': IMP.fit(im, 900, 1600, D + 'nt_casino.jpg')
    elif key == 'titolo' or key.startswith('ico_'):
        nt_trasparente(path, flip, D + 'nt_' + key + '.webp', 720 if key == 'titolo' else 160)

def alt_extra(pre, key, path, flip):
    """costume alternativo della recluta: carta alt_<id>Card.jpg e chibi spr_alt_<id>.webp"""
    rec = (CAP.get(str(int(pre[1:]))) or {}).get('rec')
    if not rec: return False
    im = Image.open(path).convert('RGB')
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    if key.endswith('_carta'): IMP.fit(im, 400, 600, os.path.join(ROOT, 'docs', 'img', f'alt_{rec}Card.jpg'), top=True)
    else:
        im.save(os.path.join(ROOT, 'art-raw', 'sprites', f'spr_alt_{rec}.png'))
        subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'cut_sprite.py'), f'alt_{rec}'], check=True)
    return True

def archivia(path, sub):
    d = os.path.join(ROOT, 'art-raw', sub); os.makedirs(d, exist_ok=True); shutil.move(path, os.path.join(d, os.path.basename(path)))

def main():
    os.makedirs(INBOX, exist_ok=True); os.makedirs(os.path.join(ROOT, 'art-raw', 'sprites'), exist_ok=True)
    files = sorted([os.path.join(INBOX, f) for f in os.listdir(INBOX) if f.lower().endswith(EXT)] +
                   [os.path.join(ROOT, 'art-raw', f) for f in os.listdir(os.path.join(ROOT, 'art-raw')) if f.lower().endswith(EXT) and re.match(r'(c\d{2,3}_|item_|xm_|nt_)', f.lower())],
                   key=lambda p: os.path.basename(p).lower())
    AVV = os.path.join(ROOT, 'art-raw', 'sprites', '_avvisi.txt')
    if os.path.exists(AVV): os.remove(AVV)
    report, gruppi = [], {}
    for path in files:
        f = os.path.basename(path); low = f.lower()
        m = re.search(r'item_(\d{4,6})', low)
        if m: gruppi.setdefault(('item', m.group(1)), []).append(path); continue
        m = re.search(r'(?<![a-z0-9])xm_(' + '|'.join(sorted(KEYS + XKEYS, key=len, reverse=True)) + r')(?=[^a-z0-9]|$)', low)
        if m: gruppi.setdefault(('xm', m.group(1)), []).append(path); continue
        m = re.search(r'(?<![a-z0-9])tg_([a-z0-9]+)(?=[^a-z0-9]|$)', low)
        if m: gruppi.setdefault(('tg', m.group(1)), []).append(path); continue
        m = re.search(r'(?<![a-z0-9])nt_(' + '|'.join(sorted(NKEYS, key=len, reverse=True)) + r')(?=[^a-z0-9]|$)', low)
        if m: gruppi.setdefault(('nt', m.group(1)), []).append(path); continue
        m = re.search(r'(c\d{2,3})_(' + '|'.join(sorted(KEYS + CKEYS, key=len, reverse=True)) + r')(?=[^a-z0-9]|$)', low)
        if not m:
            report.append(f'{f} -> NON RICONOSCIUTO (nome non valido), lasciato dov\'era'); continue
        gruppi.setdefault(('c%02d' % int(m.group(1)[1:]), m.group(2)), []).append(path)
    chapters, var = {}, []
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
        elif key in CKEYS:
            ok2 = alt_extra(pre, key, path, flip); report.append(f'{os.path.basename(path)} -> ' + ('costume alternativo della recluta' if ok2 else 'NESSUNA RECLUTA in questo capitolo')); archivia(path, sub)
        elif pre == 'tg':
            nt_trasparente(path, flip, os.path.join(ROOT, 'docs', 'img', f'tg_{key}.webp'), 256); report.append(f'{os.path.basename(path)} -> traguardo tg_{key}.webp'); archivia(path, 'tg')
        elif pre == 'nt':
            dadi_extra(key, path, flip); report.append(f'{os.path.basename(path)} -> Non t\'arrabbiare ({key})'); archivia(path, 'nt')
        elif pre == 'xm' and key in XKEYS:
            natale_extra(key, path, flip); report.append(f'{os.path.basename(path)} -> evento di Natale ({key})'); archivia(path, 'xm')
        else:
            chapters.setdefault(pre, {})[key] = (path, flip)
        for p in altri:
            archivia(p, sub); np_ = os.path.join(ROOT, 'art-raw', sub, os.path.basename(p))
            if pre == 'item': var.append((pre, key, np_))
            elif key in VAR.KEYS: var.append((pre, key, np_))
            else: report.append(f'{os.path.basename(p)} -> alternativa non usata, archiviata in art-raw/{sub}')
    for pre, F in chapters.items():
        c = 'Natale' if pre == 'xm' else str(int(pre[1:])); rec = 'befana' if pre == 'xm' else (CAP.get(c) or {}).get('rec')
        tmp = tempfile.mkdtemp(); scelte = []
        for key, (path, flip) in F.items():
            shutil.copy(path, os.path.join(tmp, f'1__{pre}_{key}__x_1.png' if path.lower().endswith('.png') else f'1__{pre}_{key}__x_1.jpg'))
            scelte.append(f'{key}=1' + ('f' if flip else ''))
        IMP.importa(tmp, pre, ','.join(scelte), rec)
        for key, (path, flip) in F.items():
            report.append(f'{os.path.basename(path)} -> {"evento di Natale" if pre == "xm" else "capitolo " + c} ({key})'); archivia(path, pre)
    for pre, key, p in var:   # la seconda immagine diventa una variante
        try: out = VAR.make_item(key, p) if pre == 'item' else VAR.make(pre, key, p)
        except Exception as ex: out = None; report.append(f'{os.path.basename(p)} -> variante NON creata ({ex})')
        if out: report.append(f'{os.path.basename(p)} -> variante {out}')
        elif out is None and pre != 'item': report.append(f'{os.path.basename(p)} -> alternativa archiviata')
    if os.path.exists(AVV): report += ['ATTENZIONE ' + l.strip() for l in open(AVV)]; os.remove(AVV)
    QD = os.path.join(ROOT, 'art-raw', 'sprites', '_direzione.txt')
    if os.path.exists(QD): report.append(f'DIREZIONE: {len(set(open(QD).read().split()))} sprite nuovi da verificare (python3 tools/grafica/rev_direzione.py)')
    with open(os.path.join(ROOT, 'art-raw', 'ultimo_import.txt'), 'w', encoding='utf-8') as o:
        o.write('Ultimo import automatico\n\n' + ('\n'.join(report) if report else 'Nessun file da importare.') + '\n')
    print('\n'.join(report) or 'niente da importare')

if __name__ == '__main__':
    main()
