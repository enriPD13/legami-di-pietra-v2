#!/usr/bin/env python3
"""Importa le immagini di un capitolo scaricate dall'estensione di Perchance (nome «N__cNN_codice__..._V.jpg").
  python3 tools/grafica/importa.py tavola CARTELLA cNN      -> /tmp/cNN_tavola.jpg (tutte le proposte, numerate, per scegliere)
  python3 tools/grafica/importa.py importa CARTELLA cNN SCELTE
SCELTE: codice=variante[f] separati da virgola, f = specchia (es. bg=1,map=2,mob0=1f,boss_sprite=2,recluta_chibi=1f,...)
Produce in docs/img: bg_cNN, map_cNN, spr_cNN_0-3, spr_cNN_b, ill_cNN_0-3, ill_cNN_b, pt_cNN_b, e per la recluta
hero_<id>Card, pt_<id>, spr_rc_<id>(_v1), sup_<id>, v1_<id>Card. I grezzi vanno in art-raw/cNN/."""
import sys, os, re, glob, shutil, subprocess
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(ROOT, 'docs/img/')

def files(folder, pre):
    out = {}
    for f in glob.glob(os.path.join(folder, f'*__{pre}_*.jpg')) + glob.glob(os.path.join(folder, f'*__{pre}_*.png')):
        m = re.match(rf'\d+__{pre}_(.+?)__.*_(\d)( \(\d\))?\.(jpg|png)$', os.path.basename(f))
        if m:
            k = (m.group(1), int(m.group(2)))
            if k not in out or os.path.getmtime(f) > os.path.getmtime(out[k]): out[k] = f  # la più recente
    return out

def tavola(folder, pre):
    F = files(folder, pre); keys = sorted(F, key=lambda k: (k[0], k[1]))
    W = 170; cols = 8; rows = -(-len(keys) // cols)
    sh = Image.new('RGB', (cols * W, rows * (W * 3 // 2 + 14)), 'white'); d = ImageDraw.Draw(sh)
    for i, k in enumerate(keys):
        im = Image.open(F[k]).convert('RGB'); im.thumbnail((W, W * 3 // 2)); x = (i % cols) * W; y = (i // cols) * (W * 3 // 2 + 14)
        sh.paste(im, (x + (W - im.width) // 2, y)); d.text((x + 2, y + W * 3 // 2 + 1), f'{k[0]}={k[1]}', fill='black')
    sh.save(f'/tmp/{pre}_tavola.jpg', quality=78); print(f'/tmp/{pre}_tavola.jpg', len(keys))

def fit(im, W, H, dst, top=False):
    w, h = im.size; r = W / H
    if w / h > r: nw = round(h * r); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w / r); y = 0 if top else (h - nh) // 2
        im = im.crop((0, y, w, y + nh))
    im.resize((W, H), Image.LANCZOS).save(dst, quality=84)

def pt(im, dst):
    w, h = im.size; cw = int(w * .44); ch = int(cw * 1.25); x = (w - cw) // 2; y = int(h * .03)
    im.crop((x, y, x + cw, y + ch)).resize((240, 300), Image.LANCZOS).save(dst, quality=85)

def importa(folder, pre, scelte, rec):
    F = files(folder, pre); raw = os.path.join(ROOT, 'art-raw', pre); os.makedirs(raw, exist_ok=True)
    for f in F.values(): shutil.copy(f, raw)
    S = {}
    for x in scelte.split(','):
        k, v = x.split('='); S[k] = (int(v[0]), v.endswith('f'))
    get = lambda k: (lambda im: im.transpose(Image.FLIP_LEFT_RIGHT) if S[k][1] else im)(Image.open(F[(k, S[k][0])]).convert('RGB'))
    sprites = []
    if 'bg' in S:
        im = get('bg'); w, h = im.size; s = min(w, h); im.crop((0, h - s, s, h)).resize((720, 720), Image.LANCZOS).save(D + f'bg_{pre}.jpg', quality=84)
    if 'map' in S: fit(get('map'), 720, 830, D + f'map_{pre}.jpg')
    for k, name in [('mob0', '0'), ('mob1', '1'), ('mob2', '2'), ('mob3', '3'), ('boss_sprite', 'b')]:
        if k in S: get(k).save(os.path.join(ROOT, 'art-raw/sprites', f'spr_{pre}_{name}.png')); sprites.append(f'{pre}_{name}')
    for k, name in [('mob0_carta', '0'), ('mob1_carta', '1'), ('mob2_carta', '2'), ('mob3_carta', '3'), ('boss_carta', 'b')]:
        if k in S: fit(get(k), 420, 630, D + f'ill_{pre}_{name}.jpg', top=True)
    if 'boss_carta' in S: pt(get('boss_carta'), D + f'pt_{pre}_b.jpg')
    if rec:
        if 'recluta_carta' in S: fit(get('recluta_carta'), 400, 600, D + f'hero_{rec}Card.jpg', top=True); pt(get('recluta_carta'), D + f'pt_{rec}.jpg')
        if 'recluta_suprema' in S: fit(get('recluta_suprema'), 400, 600, D + f'sup_{rec}.jpg', top=True)
        if 'recluta_v1_carta' in S: fit(get('recluta_v1_carta'), 400, 600, D + f'v1_{rec}Card.jpg', top=True)
        for k, name in [('recluta_chibi', f'rc_{rec}'), ('recluta_v1_chibi', f'rc_{rec}_v1')]:
            if k in S: get(k).save(os.path.join(ROOT, 'art-raw/sprites', f'spr_{name}.png')); sprites.append(name)
    if sprites: subprocess.run([sys.executable, os.path.join(ROOT, 'tools/cut_sprite.py')] + sprites, check=True)
    # tavola di controllo dei risultati
    outs = [f for f in sorted(glob.glob(D + f'*{pre}*')) + sorted(glob.glob(D + f'*{rec}*' if rec else '/x')) if not f.endswith('.webp') or True]
    sh = Image.new('RGB', (len(outs) * 110, 170), (40, 30, 70))
    for i, f in enumerate(outs):
        im = Image.open(f).convert('RGBA'); im.thumbnail((105, 165)); sh.paste(im, (i * 110, 2), im)
    sh.save(f'/tmp/{pre}_risultato.jpg', quality=78); print('risultato:', f'/tmp/{pre}_risultato.jpg', len(outs))

if __name__ == '__main__':
    if sys.argv[1] == 'tavola': tavola(sys.argv[2], sys.argv[3])
    else: importa(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None)
