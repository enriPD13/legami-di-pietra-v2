#!/usr/bin/env python3
"""Capitoli bonus «fai da te».
Ogni capitolo è una cartella bonus/<nome>/ con:
  capitolo.txt   storia, dialoghi, nemici, recluta, premi (vedi bonus/_esempio/capitolo.txt)
  le immagini    bg, map, mob0..mob3, mob0_carta..mob3_carta, boss_sprite, boss_carta, recluta_carta, recluta_chibi, ritratto_<nome>
                 (il nome del file deve COMINCIARE con la chiave: «mob0_lupo.png», «mob0__a_shadow_wolf_1.jpg»; la seconda
                 immagine della stessa chiave diventa la variante, come nei capitoli)
Le cartelle che cominciano con _ (es. _esempio) sono ignorate.
- parse(cartella)  → dati per il gioco (usato da tools/build.py)
- main()           → importa le immagini (in docs/img, grezzi in art-raw/<pre>/) e scrive bonus/<nome>/controllo.txt"""
import os, re, sys, json, shutil, tempfile, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BON = os.path.join(ROOT, 'bonus')
EXT = ('.png', '.jpg', '.jpeg', '.webp')
KEYS = ['bg', 'map', 'mob0_carta', 'mob1_carta', 'mob2_carta', 'mob3_carta', 'mob0', 'mob1', 'mob2', 'mob3', 'boss_sprite', 'boss_carta', 'recluta_carta', 'recluta_chibi']
CLS = {'guerriero': 1, 'mago': 2, 'arciere': 3, 'ladro': 4}
SK = {'esecuzione': 'exec', 'legione': 'legion', 'aura': 'aura', 'scudo': 'guard', 'cura': 'heal', 'marea': 'tide', 'pulizia': 'hack', 'frecce': 'arrows',
      'raffica': 'volley', 'sbarramento': 'barrage', 'colore': 'paint', 'fascino': 'charm', 'fumo': 'smoke'}
PS = {'attacco': 'atkbuf', 'furia': 'lowhp', 'difesa': 'def', 'rigenerazione': 'regen', 'pulizia': 'clean', 'primo colpo': 'firstcrit',
      'doppio colpo': 'multi', 'stordimento': 'stun', 'gemme': 'bias'}
RAR = {'bronzo': 1, 'argento': 2, 'oro': 3}
EL = {'fuoco': 'fire', 'acqua': 'water', 'terra': 'earth', 'luce': 'light'}
PREMI = {'diamanti': 'dia', 'diamante': 'dia', 'oro': 'gold', 'energia': 'en', 'clessidre': 'hg', 'clessidra': 'hg'}

def slug(s, n=12):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]', '', s)[:n] or 'x'

def pre_of(cartella): return 'k' + slug(os.path.basename(cartella))

def parse(cartella):
    """legge capitolo.txt; restituisce (dati, avvisi)"""
    A, W = {}, []
    path = os.path.join(cartella, 'capitolo.txt')
    if not os.path.exists(path): return None, ['manca il file capitolo.txt']
    pre = pre_of(cartella); d = {'key': 'K' + pre[1:], 'pre': pre, 'lv': []}
    cur, sez = None, None
    for n, raw in enumerate(open(path, encoding='utf-8-sig'), 1):
        l = raw.strip()
        if not l or l.startswith('#'): continue
        m = re.match(r'^=+\s*livello\s*(\d+)?\s*[:\-–]?\s*(.*?)\s*=*$', l, re.I)
        if m:
            cur = {'t': m.group(2) or f'Livello {len(d["lv"]) + 1}', 'sit': '', 'pre': [], 'post': []}; d['lv'].append(cur); sez = None; continue
        m = re.match(r'^(prima|dopo)\s*:?\s*$', l, re.I)
        if m and cur is not None: sez = 'pre' if m.group(1).lower() == 'prima' else 'post'; continue
        m = re.match(r'^([^:]{1,40}):\s*(.*)$', l)
        if not m: W.append(f'riga {n}: non capita («{l[:50]}»)'); continue
        k, v = m.group(1).strip(), m.group(2).strip(); kl = k.lower()
        if cur is not None and kl in ('situazione', 'descrizione') and sez is None: cur['sit'] = v; continue
        if cur is not None and sez:
            cur[sez].append([k, v]); continue
        A[kl] = v
    g = lambda *ks: next((A[k] for k in ks if k in A and A[k]), '')
    d['n'] = g('titolo') or os.path.basename(cartella)
    d['d'] = g('descrizione')
    try: d['c'] = max(1, min(104, int(re.sub(r'\D', '', g('difficoltà', 'difficolta')) or 10)))
    except ValueError: d['c'] = 10
    try: d['need'] = max(0, min(104, int(re.sub(r'\D', '', g('si apre dopo il capitolo', 'si apre dopo')) or 0)))
    except ValueError: d['need'] = 0
    d['wk'] = EL.get(g('debolezza').lower(), 'fire')
    mob = [x.strip() for x in re.split(r'[,;|]', g('nemici')) if x.strip()]
    if len(mob) < 4: W.append(f'servono 4 nemici, ne ho trovati {len(mob)}' + (' (ripeto i primi)' if mob else ''))
    d['mob'] = (mob * 4)[:4] if mob else ['Ombra', 'Spettro', 'Golem', 'Strega']
    d['boss'] = g('boss') or 'Il Guardiano'
    if not g('boss'): W.append('manca «Boss:»')
    pr = []
    for x in re.split(r'[,;]', g('premio finale', 'premi', 'premio')):
        m = re.match(r'\s*(\d[\d.]*)\s+([a-zàè]+)', x.lower())
        if m and m.group(2) in PREMI: pr.append([PREMI[m.group(2)], int(m.group(1).replace('.', ''))])
        elif x.strip(): W.append(f'premio non capito: «{x.strip()}» (vanno bene diamanti, oro, energia, clessidre)')
    d['prize'] = pr
    if g('recluta'):
        cls = CLS.get(g('classe').lower())
        if not cls: W.append('classe della recluta non capita (guerriero, mago, arciere o ladro): metto mago'); cls = 2
        sk = SK.get(g('abilità', 'abilita').lower())
        if not sk: W.append('abilità non capita: metto «raffica»'); sk = 'volley'
        ps = PS.get(g('passiva').lower())
        if not ps: W.append('passiva non capita: metto «attacco»'); ps = 'atkbuf'
        try: lvl = int(re.sub(r'\D', '', g('arriva al livello')) or 0)
        except ValueError: lvl = 0
        d['rec'] = {'id': pre + 'r', 'name': g('recluta'), 'cls': cls, 'sk': sk, 'skn': g('nome abilità', 'nome abilita') or '', 'ps': ps,
                    'r': RAR.get(g('rarità', 'rarita').lower(), 2), 'lvl': lvl, 'bio': g('descrizione recluta', 'storia recluta'),
                    'q': [x.strip() for x in g('frasi').split('|') if x.strip()]}
    if not d['lv']: W.append('nessun livello (servono righe «== Livello 1: titolo»): creo 7 livelli vuoti'); d['lv'] = [{'t': f'Livello {i + 1}', 'sit': '', 'pre': [], 'post': []} for i in range(7)]
    if len(d['lv']) < 3: W.append('servono almeno 3 livelli: ne aggiungo'); d['lv'] += [{'t': f'Livello {i + 1}', 'sit': '', 'pre': [], 'post': []} for i in range(len(d['lv']), 3)]
    if len(d['lv']) > 12: W.append('massimo 12 livelli: tengo i primi 12'); d['lv'] = d['lv'][:12]
    if d.get('rec') and not (1 <= d['rec']['lvl'] <= len(d['lv'])): d['rec']['lvl'] = min(len(d['lv']), max(1, len(d['lv']) // 2 + 1))
    return d, W

def nascosti():
    """prefissi (k<nome>) dei capitoli con «Nascosto: sì»: il gioco si monta come se non esistessero, i file restano"""
    out = []
    for f in sorted(os.listdir(BON)):
        c = os.path.join(BON, f, 'capitolo.txt')
        if not f.startswith('_') and os.path.exists(c) and re.search(r'^\s*nascosto\s*:\s*s[iì]', open(c, encoding='utf-8-sig').read(), re.I | re.M): out.append(pre_of(os.path.join(BON, f)))
    return out

def tutti():
    out = []
    if not os.path.isdir(BON): return out
    for f in sorted(os.listdir(BON)):
        c = os.path.join(BON, f)
        if f.startswith('_') or not os.path.isdir(c): continue
        d, _ = parse(c)
        if d: out.append(d)
    return out

def immagini(cartella, pre, rec):
    """importa le immagini della cartella; restituisce le righe del resoconto"""
    sys.path.insert(0, os.path.join(ROOT, 'tools', 'grafica'))
    import importa as IMP, varianti as VAR
    files = sorted(f for f in os.listdir(cartella) if f.lower().endswith(EXT))
    gr, rit, rep = {}, [], []
    for f in files:
        low = re.sub(r'^\d+__', '', f.lower())
        m = re.match(r'ritratto_([a-z0-9àèéìòù]+)', low)
        if m: rit.append((slug(m.group(1), 20), f)); continue
        k = next((k for k in KEYS if re.match(k + r'(?=[^a-z0-9]|$)', low)), None)
        if not k: rep.append(f'{f}: nome non riconosciuto, lasciato lì'); continue
        gr.setdefault(k, []).append(f)
    raw = os.path.join(ROOT, 'art-raw', pre); os.makedirs(raw, exist_ok=True); os.makedirs(os.path.join(ROOT, 'art-raw', 'sprites'), exist_ok=True)
    tmp = tempfile.mkdtemp(); scelte = []
    for k, l in gr.items():
        ok = [f for f in l if '_ok' in f.lower()]; main = (ok or l)[0]
        flip = bool(re.search(r'_f(?=[^a-z0-9]|$)', main.lower().rsplit('.', 1)[0] + '.'))
        shutil.copy(os.path.join(cartella, main), os.path.join(tmp, f'1__{pre}_{k}__x_1' + os.path.splitext(main)[1].lower().replace('.jpeg', '.jpg')))
        scelte.append(f'{k}=1' + ('f' if flip else ''))
    if scelte: IMP.importa(tmp, pre, ','.join(scelte), rec)
    for k, l in gr.items():
        ok = [f for f in l if '_ok' in f.lower()]; main = (ok or l)[0]
        rep.append(f'{main} -> {k}')
        for f in l:
            dst = os.path.join(raw, f); shutil.move(os.path.join(cartella, f), dst)
            if f != main and k in VAR.KEYS:
                try: out = VAR.make(pre, k, dst); rep.append(f'{f} -> variante {out}')
                except Exception as ex: rep.append(f'{f} -> variante non creata ({ex})')
    from PIL import Image
    for s, f in rit:
        IMP.pt(Image.open(os.path.join(cartella, f)).convert('RGB'), os.path.join(ROOT, 'docs', 'img', f'pt_{pre}_{s}.jpg'))
        shutil.move(os.path.join(cartella, f), os.path.join(raw, f)); rep.append(f'{f} -> ritratto di «{s}»')
    return rep

def controllo(cartella, d, W, rep):
    pre = d['pre']; D = os.path.join(ROOT, 'docs', 'img')
    need = {'sfondo (bg)': f'bg_{pre}.jpg', 'mappa (map)': f'map_{pre}.jpg', 'sprite del boss (boss_sprite)': f'spr_{pre}_b.webp', 'carta del boss (boss_carta)': f'ill_{pre}_b.jpg'}
    for i in range(4): need[f'sprite di «{d["mob"][i]}» (mob{i})'] = f'spr_{pre}_{i}.webp'; need[f'carta di «{d["mob"][i]}» (mob{i}_carta)'] = f'ill_{pre}_{i}.jpg'
    if d.get('rec'): need['carta della recluta (recluta_carta)'] = f'hero_{d["rec"]["id"]}Card.jpg'; need['chibi della recluta (recluta_chibi)'] = f'spr_rc_{d["rec"]["id"]}.webp'
    manca = [k for k, f in need.items() if not os.path.exists(os.path.join(D, f))]
    parl = sorted({k for lv in d['lv'] for k, _ in lv['pre'] + lv['post']})
    t = [f'Controllo del capitolo bonus «{d["n"]}»', '',
         f'Livelli: {len(d["lv"])} (l\'ultimo è il boss «{d["boss"]}») · difficoltà {d["c"]} · si apre dopo il capitolo {d["need"]}',
         f'Nemici: {", ".join(d["mob"])}',
         'Recluta: ' + (f'{d["rec"]["name"]} (arriva al livello {d["rec"]["lvl"]})' if d.get('rec') else 'nessuna'),
         'Premio finale: ' + (', '.join(f'{v} {dict(dia="diamanti", gold="oro", en="energia", hg="clessidre")[k]}' for k, v in d['prize']) or 'nessuno'),
         'Chi parla nei dialoghi: ' + (', '.join(parl) or 'nessuno') + ' (chi non è un\'eroina, la recluta o il boss compare con l\'iniziale; per un ritratto carica «ritratto_<nome>»)', '']
    t += ['AVVISI'] + [' - ' + w for w in W] + [''] if W else ['Nessun errore nel testo.', '']
    t += ['IMMAGINI CHE MANCANO (finché mancano si usa la grafica provvisoria)'] + [' - ' + m for m in manca] + [''] if manca else ['Tutte le immagini principali ci sono.', '']
    if rep: t += ['ULTIMO CARICAMENTO'] + [' - ' + r for r in rep]
    open(os.path.join(cartella, 'controllo.txt'), 'w', encoding='utf-8').write('\n'.join(t) + '\n')

def main():
    if not os.path.isdir(BON): return
    for f in sorted(os.listdir(BON)):
        c = os.path.join(BON, f)
        if f.startswith('_') or not os.path.isdir(c): continue
        d, W = parse(c)
        if not d: continue
        rep = immagini(c, d['pre'], d['rec']['id'] if d.get('rec') else None)
        controllo(c, d, W, rep); print(f, ':', len(rep), 'immagini,', len(W), 'avvisi')

if __name__ == '__main__':
    main()
