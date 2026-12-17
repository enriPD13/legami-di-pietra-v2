#!/usr/bin/env python3
"""Immagini di riserva → varianti nel gioco.
Perchance crea 2 immagini per prompt: una va nel gioco, l'altra finiva solo in archivio (art-raw/cNN, art-raw/xm, art-raw/items).
Questo script le trasforma in varianti (suffisso _v):
  mobN          → spr_cNN_N_v.webp   forma «alfa» del nemico (livelli 4-7 del capitolo)
  mobN_carta    → ill_cNN_N_v.jpg    la sua carta del Bestiario
  boss_sprite   → spr_cNN_b_v.webp   seconda fase del boss (sotto metà vita)
  boss_carta    → ill_cNN_b_v.jpg
  bg            → bg_cNN_v.jpg       sfondo dei livelli 4-7
  recluta_suprema → sup_<id>_v.jpg   seconda illustrazione della mossa suprema (a caso)
  item_<id>     → item_<id>_v.jpg    aspetto dell'oggetto da Ultra rara in su
Quale delle due è già nel gioco si capisce confrontandole con il file in docs/img: l'altra diventa la variante.
Uso: python3 tools/grafica/varianti.py            (recupera tutto l'archivio; salta le varianti già fatte)
     da auto_importa.py: make(pre, key, path, rec) per le alternative appena caricate"""
import os, re, sys, glob, json, hashlib, subprocess
from PIL import Image
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'grafica'))
import importa as IMP
D = os.path.join(ROOT, 'docs', 'img') + os.sep
CAP = json.load(open(os.path.join(ROOT, 'tools', 'grafica', 'capitoli.json')))
KEYS = ['bg', 'boss_sprite', 'boss_carta', 'recluta_suprema', 'reboss_sprite', 'reboss_carta'] + [f'mob{i}' for i in range(4)] + [f'mob{i}_carta' for i in range(4)]
EXT = ('.png', '.jpg', '.jpeg', '.webp')
_NO = os.path.join(ROOT, 'tools', 'grafica', 'varianti_no.txt')
NO = set(l.strip() for l in open(_NO) if l.strip() and not l.startswith('#')) if os.path.exists(_NO) else set()   # scartate a mano

def rec_of(pre):
    if pre == 'xm': return 'befana'
    if not pre[1:].isdigit(): return None   # capitoli bonus fai da te
    return (CAP.get(str(int(pre[1:]))) or {}).get('rec')

def target(pre, key):
    """(tipo, file nel gioco già presente, file della variante)"""
    rec = rec_of(pre)
    m = re.match(r'mob(\d)$', key)
    if m: return 'spr', f'spr_{pre}_{m.group(1)}.webp', f'{pre}_{m.group(1)}_v'
    m = re.match(r'mob(\d)_carta$', key)
    if m: return 'ill', f'ill_{pre}_{m.group(1)}.jpg', f'ill_{pre}_{m.group(1)}_v.jpg'
    return {'bg': ('bg', f'bg_{pre}.jpg', f'bg_{pre}_v.jpg'),
            'boss_sprite': ('spr', f'spr_{pre}_b.webp', f'{pre}_b_v'), 'boss_carta': ('ill', f'ill_{pre}_b.jpg', f'ill_{pre}_b_v.jpg'),
            'reboss_sprite': ('spr', f'spr_{pre}_m.webp', f'{pre}_m_v'), 'reboss_carta': ('ill', f'ill_{pre}_m.jpg', f'ill_{pre}_m_v.jpg'),
            'recluta_suprema': ('sup', f'sup_{rec}.jpg', f'sup_{rec}_v.jpg') if rec else (None, None, None)}.get(key, (None, None, None))

def make(pre, key, path, rec=None):
    """crea la variante da un file grezzo; restituisce il nome del file creato (o None)"""
    kind, cur, out = target(pre, key)
    if not kind or (out if kind != 'spr' else f'spr_{out}.webp') in NO: return None
    im = Image.open(path).convert('RGB')
    if kind in ('spr', 'ill') and re.search(r'_f(?=[^a-z0-9]|$)', os.path.basename(path).lower().rsplit('.', 1)[0] + '.'): im = im.transpose(Image.FLIP_LEFT_RIGHT)   # _f anche sulle varianti
    if kind == 'bg':
        w, h = im.size; s = min(w, h); im.crop((0, h - s, s, h)).resize((720, 720), Image.LANCZOS).save(D + out, quality=84)
    elif kind == 'ill': IMP.fit(im, 420, 630, D + out, top=True)
    elif kind == 'sup': IMP.fit(im, 400, 600, D + out, top=True)
    elif kind == 'spr':
        im.save(os.path.join(ROOT, 'art-raw', 'sprites', f'spr_{out}.png'))
        subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'cut_sprite.py'), out], check=True, stdout=subprocess.DEVNULL)
        out = f'spr_{out}.webp'
    return out

def make_item(iid, path):
    IMP.fit(Image.open(path).convert('RGB'), 240, 360, D + f'item_{iid}_v.jpg'); return f'item_{iid}_v.jpg'

def _thumb(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg
    return np.asarray(im.convert('L').resize((40, 60), Image.BILINEAR), dtype=float)

def _diff(raw, cur, kind):
    r = Image.open(raw).convert('RGB')
    if kind == 'bg': w, h = r.size; s = min(w, h); r = r.crop((0, h - s, s, h))
    elif kind in ('ill', 'sup', 'item'):   # stesso ritaglio del gioco (2:3, dall'alto)
        w, h = r.size; tw = min(w, h * 2 / 3); th = tw * 3 / 2; r = r.crop((int((w - tw) / 2), 0, int((w + tw) / 2), int(th)))
    a = np.asarray(r.convert('L').resize((40, 60), Image.BILINEAR), dtype=float)
    if kind == 'raw': return float(np.abs(a - _thumb(cur)).mean())
    b = _thumb(cur)
    if kind == 'spr':   # lo sprite è ritagliato: si confrontano solo le proporzioni e i toni medi
        return abs(a.mean() - b.mean()) + abs(a.std() - b.std())
    return float(np.abs(a - b).mean())

def scegli(cands, cur, kind):
    """tra i grezzi della stessa immagine, quelli che NON sono nel gioco (il più simile al file del gioco è quello usato)"""
    uniq, seen = [], set()
    for p in sorted(cands):
        h = hashlib.md5(open(p, 'rb').read()).hexdigest()
        if h not in seen: seen.add(h); uniq.append(p)
    if len(uniq) < 2 or not os.path.exists(D + cur): return []
    ok = [p for p in uniq if '_ok' in os.path.basename(p).lower()]
    ref, k2 = D + cur, kind
    raw = os.path.join(ROOT, 'art-raw', 'sprites', cur.replace('.webp', '.png'))
    if kind == 'spr' and os.path.exists(raw) and Image.open(raw).mode == 'RGB': ref, k2 = raw, 'raw'   # il grezzo usato è salvato intero
    used = ok[0] if ok else min(uniq, key=lambda p: _diff(p, ref, k2))
    return [p for p in uniq if p != used]

def backfill():
    fatti = []
    for d in sorted(glob.glob(os.path.join(ROOT, 'art-raw', 'c*')) + [os.path.join(ROOT, 'art-raw', 'xm')]):
        pre = os.path.basename(d)
        if not re.match(r'(c\d+|xm)$', pre): continue
        files = [os.path.join(d, f) for f in os.listdir(d) if f.lower().endswith(EXT)]
        for key in KEYS:
            kind, cur, out = target(pre, key)
            fo = out if kind != 'spr' else f'spr_{out}.webp'
            if not kind or fo in NO or os.path.exists(D + fo): continue
            rx = re.compile(r'(?<![a-z0-9])' + pre + '_' + key + r'(?!_carta|_sprite)(?=[^a-z0-9]|$)')
            altri = scegli([p for p in files if rx.search(os.path.basename(p).lower())], cur, kind)
            if altri: fatti.append(make(pre, key, altri[0]))
    it = {}
    for f in os.listdir(os.path.join(ROOT, 'art-raw', 'items')):
        m = re.match(r'item_(\d+)', f.lower())
        if m and f.lower().endswith(EXT): it.setdefault(m.group(1), []).append(os.path.join(ROOT, 'art-raw', 'items', f))
    for iid, l in it.items():
        if os.path.exists(D + f'item_{iid}_v.jpg'): continue
        altri = scegli(l, f'item_{iid}.jpg', 'item')
        if altri: fatti.append(make_item(iid, altri[0]))
    return [f for f in fatti if f]

if __name__ == '__main__':
    f = backfill(); print(len(f), 'varianti create'); print('\n'.join(f))
