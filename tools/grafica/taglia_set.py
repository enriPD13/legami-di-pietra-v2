#!/usr/bin/env python3
"""Taglia una tavola di set (oggetti su fondo bianco) nelle immagini dei pezzi.

  trova  TAVOLA.png OUT.jpg            -> riquadri numerati degli oggetti trovati
  taglia TAVOLA.png cNN CLASSE "0=3,1=5+6,..."
        slot: 0 arma, 1 elmo, 2 armatura, 3 guanti, 4 scudo, 5 collana, 6 anello, 7 stivali
        valore: numero del riquadro (uniti con +), oppure rX0:Y0:X1:Y1 per un ritaglio a mano
        CLASSE: 1 guerriero, 2 mago, 3 arciere, 4 ladro
  Produce docs/img/item_<id>.jpg 240x360 con l'oggetto sopra lo sfondo sfocato del capitolo.
"""
import sys, os
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy import ndimage
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


def boxes(path):
    im = Image.open(path).convert('RGB')
    a = np.asarray(im).astype(int)
    mask = (a.min(axis=2) < 235)
    mask = ndimage.binary_dilation(mask, iterations=3)
    lab, n = ndimage.label(mask)
    out = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        y, x = sl
        if (y.stop - y.start) * (x.stop - x.start) < 300:
            continue
        out.append((x.start, y.start, x.stop, y.stop, i + 1))
    out.sort(key=lambda b: (b[1] // 40, b[0]))
    boxes.lab = lab
    return im, out


def trova(path, dst):
    im, bx = boxes(path)
    big = im.resize((im.width * 2, im.height * 2))
    d = ImageDraw.Draw(big)
    for i, (x0, y0, x1, y1, _) in enumerate(bx):
        d.rectangle([x0 * 2, y0 * 2, x1 * 2, y1 * 2], outline=(255, 0, 0), width=2)
        d.rectangle([x0 * 2, y0 * 2, x0 * 2 + 26, y0 * 2 + 20], fill=(255, 0, 0))
        d.text((x0 * 2 + 4, y0 * 2 + 3), str(i), fill=(255, 255, 255))
    big.save(dst, quality=85)
    print(len(bx), 'oggetti')


def piece(im, bx, ids, rect=None):
    if rect:
        x0, y0, x1, y1 = rect
        keep = None
    else:
        x0 = min(bx[i][0] for i in ids); y0 = min(bx[i][1] for i in ids)
        x1 = max(bx[i][2] for i in ids); y1 = max(bx[i][3] for i in ids)
        keep = np.isin(boxes.lab, [bx[i][4] for i in ids])
    pad = 4
    x0, y0 = max(0, x0 - pad), max(0, y0 - pad)
    x1, y1 = min(im.width, x1 + pad), min(im.height, y1 + pad)
    c = im.crop((x0, y0, x1, y1))
    a = np.asarray(c).astype(int)
    # trasparenza: bianco -> alfa 0, con bordo morbido
    w = a.min(axis=2)
    wl, wn = ndimage.label(w >= 236)
    tr = np.zeros_like(w, bool)
    edge = set(np.unique(np.concatenate([wl[0], wl[-1], wl[:, 0], wl[:, -1]])))
    sizes = ndimage.sum(np.ones_like(w), wl, range(wn + 1))
    for k in range(1, wn + 1):
        if k in edge or sizes[k] > 60:
            tr |= wl == k
    alpha = ndimage.binary_erosion(~tr, iterations=1)
    if keep is not None:
        alpha &= keep[y0:y1, x0:x1]
    al, an = ndimage.label(alpha)
    if an > 1:
        sz = ndimage.sum(alpha, al, range(1, an + 1))
        alpha &= np.isin(al, [i + 1 for i, v in enumerate(sz) if v >= sz.max() * .03])
    alpha = alpha * 255
    alpha = Image.fromarray(alpha.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    c = c.convert('RGBA'); c.putalpha(alpha)
    return c


def taglia(path, ch, cls, spec):
    im, bx = boxes(path)
    c = int(ch.lstrip('c'))
    bg = Image.open(os.path.join(ROOT, 'docs', 'img', 'bg_c%02d.jpg' % c)).convert('RGB')
    bg = ImageOps.fit(bg, (240, 360)).filter(ImageFilter.GaussianBlur(6))
    dark = Image.new('RGB', (240, 360), (10, 10, 14))
    bg = Image.blend(bg, dark, .45)
    glow = Image.new('L', (240, 360), 0)
    ImageDraw.Draw(glow).ellipse([20, 70, 220, 290], fill=120)
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    bg = Image.composite(Image.new('RGB', (240, 360), (255, 240, 210)), bg, glow)
    for part in spec.split(','):
        slot, v = part.split('=')
        slot = int(slot)
        if v.startswith('r'):
            p = piece(im, bx, [], [int(x) for x in v[1:].split(':')])
        else:
            p = piece(im, bx, [int(x) for x in v.split('+')])
        s = min(200 / p.width, 300 / p.height)
        p = p.resize((max(1, round(p.width * s)), max(1, round(p.height * s))), Image.LANCZOS)
        sh = Image.new('RGBA', p.size, (0, 0, 0, 0)); sh.putalpha(p.getchannel('A').point(lambda v: v * .55))
        sh = sh.filter(ImageFilter.GaussianBlur(5))
        out = bg.copy().convert('RGBA')
        x, y = (240 - p.width) // 2, (360 - p.height) // 2
        out.alpha_composite(sh, (x + 4, y + 6))
        out.alpha_composite(p, (x, y))
        iid = 20000 + c * 40 + (int(cls) - 1) * 10 + slot
        out.convert('RGB').save(os.path.join(ROOT, 'docs', 'img', 'item_%d.jpg' % iid), quality=86)
        print('item_%d.jpg' % iid)


if __name__ == '__main__':
    if sys.argv[1] == 'trova':
        trova(sys.argv[2], sys.argv[3])
    else:
        taglia(*sys.argv[2:6])
