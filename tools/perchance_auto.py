#!/usr/bin/env python3
"""Perchance AutoGen in automatico: incolla nel pannello dell'estensione i prompt a blocchi di 10, avvia il batch,
aspetta che finisca e passa al blocco successivo. Ricorda da dove ripartire.

PRIMA VOLTA (una sola volta, o se sposti/ridimensioni la finestra di Chrome):
    pip install pyautogui pyperclip pillow opencv-python
    python tools/perchance_auto.py --calibra
  Ti chiede di portare il mouse, a turno, su cinque punti del pannello AutoGen (hai 6 secondi per ognuno):
    1) la scritta «Prompt Queue»
    2) il riquadro dove si incollano i prompt
    3) la barra di scorrimento del pannello, all'estrema destra (serve a far scorrere il pannello e non il riquadro)
    4) il pulsante «Initialize Batch»
    5) la scritta «System Standing By.» (serve a capire quando il batch è finito)
  Del pulsante e della scritta salva una piccola foto: durante il lavoro li ritrova sullo schermo anche se il pannello
  scorre (dopo aver incollato i prompt la lista si allunga e il pulsante scende).

USO:
    python tools/perchance_auto.py                       riparte da dove era arrivato
    python tools/perchance_auto.py --dopo item_20686     riparte dal prompt dopo item_20686
    python tools/perchance_auto.py --blocchi 5           fa 5 blocchi e si ferma
    python tools/perchance_auto.py --lista nave          usa design/prompt-nave-perchance.txt (ognuna ricorda il suo punto)

  Mentre lavora il mouse è suo: lascia Chrome aperto e visibile (con il pannello AutoGen e la scheda di Perchance)
  e non bloccare il PC. PER FERMARLO: sposta il mouse nell'angolo in alto a sinistra dello schermo, oppure Ctrl+C qui.

I prompt vengono da design/prompt-perchance.txt (se hai il progetto sul PC) o, altrimenti, da GitHub."""
import os, sys, json, time, argparse, urllib.request

try:
    import pyautogui, pyperclip, cv2
    from PIL import Image
except ImportError:
    sys.exit('Mancano dei pezzi. Installa con:  pip install pyautogui pyperclip pillow opencv-python')

QUI = os.path.dirname(os.path.abspath(__file__))
CONF = os.path.join(QUI, 'perchance_auto.json')
LISTA = os.path.join(os.path.dirname(QUI), 'design', 'prompt-perchance.txt')
URL = 'https://raw.githubusercontent.com/enriPD13/legami-di-pietra-v2/main/design/prompt-perchance.txt'
N = 10                 # prompt per blocco (massimo di AutoGen)
INIZIO_MAX = 90        # secondi entro cui il batch deve partire
BATCH_MAX = 30 * 60    # secondi massimi per un blocco
STABILE = 12           # secondi di «Standing By» fermo per considerare finito il blocco
pyautogui.FAILSAFE = True
pyautogui.PAUSE = 0.15

def leggi_conf():
    try: return json.load(open(CONF, encoding='utf-8'))
    except Exception: return {}

def salva_conf(c): json.dump(c, open(CONF, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

def prompt(lista=''):
    global LISTA, URL
    if lista:
        LISTA = os.path.join(os.path.dirname(QUI), 'design', f'prompt-{lista}-perchance.txt'); URL = f'https://raw.githubusercontent.com/enriPD13/legami-di-pietra-v2/main/design/prompt-{lista}-perchance.txt'
    if os.path.exists(LISTA): t = open(LISTA, encoding='utf-8').read(); print('Prompt da', LISTA)
    else: t = urllib.request.urlopen(URL, timeout=60).read().decode('utf-8'); print('Prompt scaricati da GitHub')
    return [p.strip() for p in t.split('\n\n') if p.strip()]

nome = lambda p: p.split(',')[0].strip().lower()

TPL_START = os.path.join(QUI, 'perchance_auto_pulsante.png')
TPL_FERMO = os.path.join(QUI, 'perchance_auto_fermo.png')
TPL_CODA = os.path.join(QUI, 'perchance_auto_coda.png')

def foto_attorno(p, w, h):
    return pyautogui.screenshot(region=(int(max(0, p[0] - w // 2)), int(max(0, p[1] - h // 2)), int(w), int(h)))

def trova(tpl):
    """centro dell'immagine tpl sullo schermo, o None"""
    try: r = pyautogui.locateCenterOnScreen(tpl, confidence=.8, grayscale=True)
    except Exception: r = None
    return (int(r.x), int(r.y)) if r else None

def scorri(c, quanto):
    # la rotellina va usata sulla barra di scorrimento del pannello: sopra il riquadro dei prompt scorrerebbe il riquadro
    pyautogui.moveTo(*c.get('barra', c['box'])); pyautogui.scroll(quanto); time.sleep(.6)

def trova_pulsante(c):
    """il pulsante «Initialize Batch» riconosciuto dal colore, nella colonna del pannello"""
    import numpy as np
    W, H = pyautogui.size(); x0 = int(max(0, c['start'][0] - 260)); w = int(min(W - x0, 520))
    im = np.asarray(pyautogui.screenshot(region=(x0, 0, w, int(H))).convert('RGB'), dtype=int)
    m = (np.abs(im - np.array(c['colore'])).max(2) < 40).astype(np.uint8)
    n, lab, st, cen = cv2.connectedComponentsWithStats(m)
    best = max(range(1, n), key=lambda i: st[i, cv2.CC_STAT_AREA], default=None)
    if best is None or st[best, cv2.CC_STAT_AREA] < 1500: return None
    return (int(x0 + cen[best][0]), int(cen[best][1]))

def trova_scorrendo(c, tpl):
    """cerca tpl; se non c'è, fa scorrere il pannello verso il basso e riprova"""
    for _ in range(6):
        p = trova(tpl)
        if p: return p
        scorri(c, -400)
    return None

def fermo(): return trova(TPL_FERMO) is not None

def trova_coda(c):
    """riporta il pannello in cima finché non vede la scritta «Prompt Queue»; restituisce il punto del riquadro dei prompt"""
    for _ in range(8):
        p = trova(TPL_CODA)
        if p: return (int(p[0] + c['dbox'][0]), int(p[1] + c['dbox'][1]))
        scorri(c, 1500)
    return None

def lista(box): return pyautogui.screenshot(region=(int(max(0, box[0] - 150)), int(box[1] + 90), 300, 160)).convert('L')

def cambiata(a, b):
    import numpy as np
    return float(np.abs(np.asarray(a, dtype=float) - np.asarray(b, dtype=float)).mean()) > 3

def punto(testo, sec=6):
    print(f'\n→ Porta il mouse su: {testo}')
    for s in range(sec, 0, -1): print(f'   {s}…', end='\r'); time.sleep(1)
    p = pyautogui.position(); print(f'   preso: {p.x}, {p.y}        '); return [p.x, p.y]

def calibra():
    print('CALIBRAZIONE. Apri Chrome con la scheda di Perchance e il pannello AutoGen (Dashboard) visibile, a schermo intero.')
    print('Il batch NON deve essere in corso (deve esserci «System Standing By.»).')
    input('Premi Invio quando sei pronto…')
    c = leggi_conf()
    altra = input('Il riquadro dove si incollano i prompt è in un\'altra scheda del pannello (es. Settings) rispetto a «Initialize Batch»? (s/n) ').strip().lower().startswith('s')
    if altra: c['tab_in'] = punto('la scheda del pannello dove si incollano i prompt (es. «Settings»)')
    else: c.pop('tab_in', None); c.pop('tab_dash', None)
    q = punto('la scritta «Prompt Queue»' + (' (apri prima quella scheda)' if altra else '')); foto_attorno(q, 130, 26).save(TPL_CODA)
    c['box'] = punto('il riquadro dove si incollano i prompt'); c['dbox'] = [c['box'][0] - q[0], c['box'][1] - q[1]]
    c['barra'] = punto('il margine destro del pannello, subito a destra del riquadro dei prompt (dove compare la barra di scorrimento)')
    if altra: c['tab_dash'] = punto('la scheda «Dashboard» del pannello')
    c['start'] = punto('il pulsante «Initialize Batch»')
    pyautogui.moveTo(c['start'][0] - 300, c['start'][1]); time.sleep(.8)   # via il mouse: il pulsante torna al colore normale
    foto_attorno(c['start'], 150, 34).save(TPL_START)
    px = pyautogui.screenshot(region=(int(c['start'][0] - 3), int(c['start'][1] - 20), 7, 5)).convert('RGB').resize((1, 1)).getpixel((0, 0))
    c['colore'] = list(px); print(f'   colore del pulsante: {px}')
    c['stato'] = punto('la scritta «System Standing By.»')
    time.sleep(.5); foto_attorno(c['stato'], 200, 30).save(TPL_FERMO)
    salva_conf(c); print('\nFatto. Ora lancia:  python tools/perchance_auto.py --dopo <ultimo prompt usato>')

def incolla(c):
    if c.get('tab_in'): pyautogui.click(*c['tab_in']); time.sleep(1)
    box = trova_coda(c)                                # torna in cima e ritrova il riquadro dei prompt
    if not box: print('   non trovo la scritta «Prompt Queue»'); return False
    prima = lista(box)
    pyautogui.click(*box); pyautogui.hotkey('ctrl', 'a'); pyautogui.press('delete'); pyautogui.hotkey('ctrl', 'v'); time.sleep(2)
    box2 = trova_coda(c) or box
    if not cambiata(prima, lista(box2)):              # la lista dei prompt deve essere cambiata, altrimenti rifarebbe il blocco vecchio
        print('   la coda non è cambiata, riprovo a incollare'); pyautogui.click(*box2); pyautogui.hotkey('ctrl', 'a'); pyautogui.press('delete'); pyautogui.hotkey('ctrl', 'v'); time.sleep(2)
        if not cambiata(prima, lista(trova_coda(c) or box2)): print('   non riesco a incollare: mi fermo per non duplicare le immagini'); return False
    if c.get('tab_dash'): pyautogui.click(*c['tab_dash']); time.sleep(1)
    p = None
    for _ in range(6):                                # il pulsante è sceso: lo cerco (dal colore) scorrendo in giù
        p = trova_pulsante(c) if c.get('colore') else trova(TPL_START)
        if p: break
        scorri(c, -400)
    if not p: print('   non trovo il pulsante «Initialize Batch»'); return False
    pyautogui.moveTo(*p); time.sleep(.3); pyautogui.click(*p); return True

def aspetta_fine(c):
    t0 = time.time()
    while time.time() - t0 < INIZIO_MAX:            # 1) il batch parte: sparisce «System Standing By.»
        if trova_scorrendo(c, TPL_FERMO) is None or not fermo(): break
        time.sleep(2)
    else: return 'non partito'
    t1, fermo_da, giro = time.time(), None, 0
    while time.time() - t1 < BATCH_MAX:             # 2) il batch finisce: torna «System Standing By.» e ci resta
        giro += 1
        if giro % 8 == 0 and not fermo(): scorri(c, -400)   # se la scritta è uscita dalla vista, scorro un po' in giù
        if fermo():
            fermo_da = fermo_da or time.time()
            if time.time() - fermo_da >= STABILE: return 'finito'
        else: fermo_da = None
        time.sleep(3)
    return 'troppo lungo'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--calibra', action='store_true'); ap.add_argument('--dopo'); ap.add_argument('--blocchi', type=int, default=0); ap.add_argument('--lista', default='')
    a = ap.parse_args()
    if a.calibra: return calibra()
    c = leggi_conf()
    if not all(k in c for k in ('box', 'start', 'stato')): sys.exit('Prima fai la calibrazione:  python tools/perchance_auto.py --calibra')
    if not (os.path.exists(TPL_START) and os.path.exists(TPL_FERMO) and os.path.exists(TPL_CODA) and 'dbox' in c and 'barra' in c): sys.exit('Rifai la calibrazione:  python tools/perchance_auto.py --calibra')
    P = prompt(a.lista); KU = 'ultimo_' + a.lista if a.lista else 'ultimo'
    dopo = (a.dopo or c.get(KU) or '').lower().replace('item', 'item_').replace('item__', 'item_')
    i = 0
    if dopo:
        k = next((j for j, p in enumerate(P) if nome(p) == dopo), None)
        if k is None: print(f'{dopo} non è nella lista (è già prima del suo inizio): parto dal primo prompt della lista')
        else: i = k + 1
    fatti = 0
    print(f'Parto da {nome(P[i]) if i < len(P) else "-"} · {len(P) - i} prompt da fare · per fermarmi: mouse nell\'angolo in alto a sinistra o Ctrl+C')
    try:
        while i < len(P) and (not a.blocchi or fatti < a.blocchi):
            b = P[i:i + N]
            print(f'\n[{time.strftime("%H:%M")}] Blocco {i // N + 1}: {nome(b[0])} → {nome(b[-1])}')
            pyperclip.copy('\n\n'.join(b))
            for tentativo in (1, 2):
                esito = aspetta_fine(c) if incolla(c) else 'non partito'
                if esito != 'non partito': break
                print('   il batch non è partito, riprovo')
            if esito == 'non partito': sys.exit('   non parte: controlla Chrome (in Perchance c\'è il pulsante generate?) e rifai la calibrazione se hai spostato la finestra')
            print('   ' + ('fatto' if esito == 'finito' else 'più lungo del previsto, passo al blocco dopo'))
            i += len(b); fatti += 1; c[KU] = nome(b[-1]); salva_conf(c)
            time.sleep(3)
    except (KeyboardInterrupt, pyautogui.FailSafeException):
        print('\nFermato.')
    print(f'Ultimo prompt completato: {c.get(KU, "-")} (si riparte da lì)')

if __name__ == '__main__':
    main()
