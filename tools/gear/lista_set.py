#!/usr/bin/env python3
"""Genera design/set-armature.md dai dati del gioco (src/sets.js e i set dei mondi in src/game.js).
Uso: python3 tools/build.py --test && python3 tools/gear/lista_set.py"""
import asyncio, json, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
JS = """JSON.stringify({
 ch:Object.fromEntries(Object.keys(CHAPTERS).map(c=>[c,CHAPTERS[c].n])),
 bch:Object.fromEntries(Object.keys(BCH).map(k=>[k,BCH[k].n])),
 sets:Object.values(SETS),
 pieces:SET_PIECES,tier:SET_TIER,
 old:Object.keys(GWORLD).flatMap(w=>[0,1].map(r=>({w:+w,r,name:setName('w'+w+'-'+r),cls:ITEMS.find(i=>i.set==='w'+w+'-'+r).cls,g:ITEMS.find(i=>i.set==='w'+w+'-'+r).g,
   items:ITEMS.filter(i=>i.set==='w'+w+'-'+r).map(i=>i.n)})))})"""
CLS = {1: 'Guerriero (rosso)', 2: 'Mago (blu)', 3: 'Arciere (verde)', 4: 'Ladro (giallo)'}
GQ = {1: 'Comune', 2: 'Non comune', 3: 'Raro', 4: 'Epico', 5: 'Leggendario'}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto((ROOT / 'build/test.html').as_uri()); await pg.wait_for_timeout(900)
        d = json.loads(await pg.evaluate('__ev(%s)' % json.dumps(JS))); await b.close()
    T = d['tier']; out = []
    w = out.append
    w('# Set di armature: lista per la grafica\n')
    w('> Generata da `tools/gear/lista_set.py` (dati in `src/sets.js` e `src/game.js`). Non modificare a mano: cambia i dati e rigenera.\n')
    w('## Regole\n')
    w('- **Un set = una classe = un colore**, sempre: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo.')
    w('- **8 pezzi per set**: 1 arma (solo quella della classe del set) + elmo, armatura, guanti, scudo, collana, anello, stivali.')
    w('- Il bonus di set (3 pezzi Difesa, 5 Critico, 8 abilità) vale solo se l\'eroe è della classe del set.')
    w('- **Capitoli 4-104** (epoche, filler, Vespero): 4 set per capitolo, uno per classe, con rarità **Comune, Raro, Epico (super raro), Leggendario**. Chi prende quale rarità ruota di capitolo in capitolo: ogni classe ha 25-26 set per rarità.')
    w('- Abilità: l\'arma di ogni set Leggendario ha un potere; i set Epici e Leggendari completi (8 pezzi) danno un\'abilità.')
    w('- Bottino: tappe normali 70% Comune, 22% Raro, 7% Epico, 1% Leggendario; boss 55% Raro, 33% Epico, 12% Leggendario. Il negozio vende il set Comune degli ultimi 3 capitoli raggiunti.')
    w('- **Prologo (mondi 1-3) e mondi bonus (4-11)** tengono i loro 2 set per mondo (base e raro), ora con una sola arma ciascuno.\n')
    w('### Nomi dei pezzi per classe (dopo l\'arma)\n')
    w('| Classe | Elmo | Armatura | Guanti | Scudo | Collana | Anello | Stivali |\n|---|---|---|---|---|---|---|---|')
    for c in '1234':
        w('| %s | %s |' % (CLS[int(c)], ' | '.join(d['pieces'][c])))
    cnt = {}
    for s in d['sets']: cnt[(s['cls'], s['t'])] = cnt.get((s['cls'], s['t']), 0) + 1
    w('\n### Distribuzione (capitoli 4-104)\n')
    w('| Classe | ' + ' | '.join(t['n'] for t in T) + ' |\n|---|---|---|---|---|')
    for c in range(1, 5): w('| %s | %s |' % (CLS[c], ' | '.join(str(cnt.get((c, t), 0)) for t in range(4))))
    w('\nTotale: %d set, %d pezzi da illustrare. Proposta per la grafica: una tavola per set (gli 8 pezzi insieme, nei colori della classe e nello stile del capitolo), poi ritaglio delle 8 icone.\n' % (len(d['sets']), len(d['sets']) * 8))
    w('## Set dei capitoli\n')
    by = {}
    for s in d['sets']: by.setdefault(s['c'], []).append(s)
    for c in sorted(by):
        w('### Cap. %d · %s\n' % (c, d['ch'].get(str(c), '')))
        w('| Classe | Rarità | Set | Arma |\n|---|---|---|---|')
        for s in sorted(by[c], key=lambda s: -s['t']):
            w('| %s | %s | Set %s | %s |' % (CLS[s['cls']], T[s['t']]['n'], s['n'], s['wn']))
        w('')
    w('## Set del prologo e dei mondi bonus\n')
    w('| Mondo | Set | Classe | Grado | Pezzi |\n|---|---|---|---|---|')
    for o in d['old']:
        nm = d['ch'].get(str(o['w'])) if o['w'] <= 3 else d['bch'].get('B%d' % o['w'], '')
        w('| %d · %s | %s | %s | %s | %s |' % (o['w'], nm, o['name'], CLS[o['cls']], GQ[o['g']], ', '.join(o['items'])))
    (ROOT / 'design/set-armature.md').write_text('\n'.join(out) + '\n')
    print('scritto design/set-armature.md:', len(d['sets']), 'set dei capitoli +', len(d['old']), 'set dei mondi')
asyncio.run(main())
