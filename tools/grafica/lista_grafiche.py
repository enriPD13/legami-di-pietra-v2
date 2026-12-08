#!/usr/bin/env python3
"""Genera design/grafiche-capitoli.md: tutte le immagini che servono ai capitoli 4-104, dai dati del gioco.
Uso: python3 tools/build.py --test && python3 tools/grafica/lista_grafiche.py"""
import asyncio, json, pathlib, re
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
IMG = {p.stem for p in (ROOT / 'docs/img').iterdir()}
JS = r"""JSON.stringify(Object.keys(CHAPTERS).map(Number).filter(c=>c>=4).map(c=>{const E=EPOCHE[c-4]||{},L=STAGES.filter(s=>s.ch===c&&!s.world);
 const cnt={};L.forEach(s=>{const t=JSON.stringify(STORY[s.id]||{});for(const m of t.matchAll(/\["([a-z0-9_]+)","/g))if(SPK[m[1]])cnt[m[1]]=(cnt[m[1]]||0)+1});
 return{c,n:CHAPTERS[c].n,sin:E.sin||'',rec:E.rec&&E.rec.id,boss:E.boss,lv:L.map(s=>s.n),cnt,spk:Object.fromEntries(Object.keys(cnt).map(k=>[k,{n:SPK[k].n,img:SPK[k].img||null,h:HERO[k]&&HERO[k].rc?CLS[HERO[k].cls]+', '+RNAME[HERO[k].r]+', abilità «'+HERO[k].sk.n+'»':null}]))}}))"""
def has_img(k, sp):
    return (sp['img'] and sp['img'] in IMG) or ('pt_' + k) in IMG or ('dlg_' + k) in IMG
def first_sentence(t):
    m = re.match(r'(.+?[.!?])(\s|$)', t)
    return (m.group(1) if m else t)[:260]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto((ROOT / 'build/test.html').as_uri()); await pg.wait_for_timeout(900)
        chs = json.loads(await pg.evaluate('__ev(%s)' % json.dumps(JS))); await b.close()
    seen = set(); out = []; w = out.append
    own = {}
    for C in chs:
        for k in (C['rec'], C['boss']):
            if k and k not in own: own[k] = C['c']
    tot = dict(map=0, bg=0, mob=0, bspr=0, pt=0, dlg=0, rec=0, chars=0)
    body = []
    for C in chs:
        mine = [k for k in C['cnt'] if own.get(k, C['c']) == C['c']]
        new = [k for k in sorted(mine, key=lambda k: -C['cnt'][k]) if k not in seen and not has_img(k, C['spk'][k])]
        seen.update(mine)
        rows = []
        for k in new:
            role = 'recluta' if k == C['rec'] else 'boss' if k == C['boss'] else 'comprimario'
            n = C['cnt'][k]; imgs = ['ritratto', 'ritaglio per i dialoghi']
            if role == 'boss': imgs += ['sprite di battaglia (rivolto a sinistra)', 'carta del Bestiario']; tot['bspr'] += 1
            if role == 'recluta': imgs = ['carta', 'chibi (rivolto a destra)', 'ritratto', 'ritaglio per i dialoghi', 'Suprema', 'Variante 1 (carta e chibi)']; tot['rec'] += 1
            if role == 'comprimario' and n < 3: imgs = ['ritratto']
            tot['pt'] += 1; tot['dlg'] += 'ritaglio per i dialoghi' in imgs; tot['chars'] += 1
            rows.append('| %s | %s | %d | %s |' % (C['spk'][k]['n'], role + (' (%s)' % C['spk'][k]['h'] if C['spk'][k].get('h') else ''), n, ', '.join(imgs)))
        boss_old = C['boss'] and C['boss'] not in new
        if boss_old: tot['bspr'] += 1
        tot['map'] += 1; tot['bg'] += 1; tot['mob'] += 4
        body.append('### Cap. %d · %s\n' % (C['c'], C['n']))
        body.append('- **Mappa** con %d tappe: %s.' % (len(C['lv']), ' → '.join(C['lv'])))
        body.append('- **Sfondo di battaglia:** %s' % first_sentence(C['sin']))
        body.append('- **Nemici:** 4 nemici comuni a tema col capitolo, ciascuno con sprite di battaglia e carta del Bestiario%s.' % ('' if not boss_old else '; boss (%s): sprite e carta del Bestiario, il ritratto c\'è già' % C['spk'].get(C['boss'], {}).get('n', C['boss'])))
        body.append('- **Set di armature:** 4 set (vedi `set-armature.md`).')
        if rows:
            body.append('- **Personaggi nuovi:**\n\n| Personaggio | Ruolo | Battute | Immagini |\n|---|---|---|---|')
            body.extend(rows)
        body.append('')
    w('# Grafiche dei capitoli 4-104: lista completa\n')
    w('> Generata da `tools/grafica/lista_grafiche.py` leggendo i capitoli già scritti (tappe, dialoghi, reclute, boss) e le immagini già presenti in `docs/img/`. Non modificare a mano: rigenera dopo ogni cambio di storia o di immagini.\n')
    w('## Oggi\n')
    w('I capitoli 4-104 usano grafica provvisoria: mappe e sfondi presi dal prologo e dai mondi della v1 con una tinta di colore (`EP_LOOK` in `epoche.js`), nemici riciclati, e per i personaggi nuovi un medaglione con l\'iniziale. Le reclute sono già giocabili con carta e chibi segnaposto (medaglione nel colore della classe, `src/reclute.js`); classe, abilità e passiva di ognuna sono nella loro sezione.\n')
    w('## Totale\n')
    w('| Tipo | Quantità | Note |\n|---|---|---|')
    w('| Mappe dei capitoli | %d | da 5 a 7 tappe (i nomi sono nella sezione di ogni capitolo), formato delle mappe esistenti (`map_*.jpg`) |' % tot['map'])
    w('| Sfondi di battaglia | %d | formato `bg_*.jpg`, la scena sta in alto e le gemme in basso |' % tot['bg'])
    w('| Nemici comuni | %d | 4 per capitolo, come quelli esistenti: sprite di battaglia `spr_*.webp` rivolto a sinistra + carta del Bestiario `ill_*.jpg` (%d immagini) |' % (tot['mob'], tot['mob'] * 2))
    w('| Boss | %d | come i boss esistenti: sprite di battaglia `spr_*_b.webp` + carta del Bestiario; il boss è un personaggio della storia, quindi ha anche ritratto e ritaglio (%d immagini di battaglia e Bestiario) |' % (tot['bspr'], tot['bspr'] * 2))
    w('| Personaggi nuovi da ritrarre | %d | ritratto `pt_*.jpg` per tutti |' % tot['chars'])
    w('| Ritagli per i dialoghi | %d | `dlg_*.png` per chi ha almeno 3 battute, reclute e boss |' % tot['dlg'])
    w('| Reclute giocabili | %d | come gli eroi esistenti: carta `hero_*Card.jpg`, chibi `hero_*Chibi.png`, ritratto, ritaglio, Suprema `sup_*.jpg`, Variante 1 carta e chibi: 7 immagini ciascuna (%d in tutto) |' % (tot['rec'], tot['rec'] * 7))
    w('| Set di armature | 404 | 3232 pezzi, lista in `set-armature.md` |')
    w('| Illustrazioni dei finali | 5 | una per finale, nel riquadro dell\'epilogo (lo sfondo di Vespero è già contato tra gli sfondi) |')
    w('\n**Come ridurre il lavoro:** le coppie epoca/filler con la stessa ambientazione (es. capitoli 68 e 69, Guerra dei Trent\'anni) possono condividere mappa e sfondo cambiando tinta; i nemici comuni possono essere 2 nuovi + 2 ricolorati per capitolo; i comprimari con poche battute possono restare con il medaglione.\n')
    w('## Altre grafiche già in backlog (fuori dai capitoli)\n')
    w('- Tana del Tasso: mappa a 7 livelli e sfondo; schede dei mondi bonus nel menu Battaglia.')
    w('- Suprema di Grifo, 6 oggetti mancanti del set di Aurora, carte dei mostri del Bestiario, simboli delle gemme per daltonici.\n')
    w('## Capitolo per capitolo\n')
    w('Ogni personaggio compare una volta sola: reclute e boss nel loro capitolo, gli altri nel primo capitolo in cui parlano. "Battute" = righe di dialogo in quel capitolo, utile per decidere le priorità.\n')
    out.extend(body)
    (ROOT / 'design/grafiche-capitoli.md').write_text('\n'.join(out) + '\n')
    print(tot)
asyncio.run(main())
