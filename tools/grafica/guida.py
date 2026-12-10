#!/usr/bin/env python3
"""Genera design/guida-immagini.md: guida unica, capitolo per capitolo, per generare le immagini dei capitoli 4-104.
Dati: il gioco (build/test.html), tools/grafica/guida_dati.txt (ambientazione e nemici), design/epoche.md e design/filler.md (sesso e note).
Uso: python3 tools/build.py --test && python3 tools/grafica/guida.py"""
import asyncio, json, pathlib, re
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
IMG = {p.stem for p in (ROOT / 'docs/img').iterdir()}
JS = r"""JSON.stringify(Object.keys(CHAPTERS).map(Number).filter(c=>c>=4).map(c=>{const E=EPOCHE[c-4]||{},L=STAGES.filter(s=>s.ch===c&&!s.world);
 const cnt={};L.forEach(s=>{const t=JSON.stringify(STORY[s.id]||{});for(const m of t.matchAll(/\["([a-z0-9_]+)","/g))if(SPK[m[1]])cnt[m[1]]=(cnt[m[1]]||0)+1});
 const h=HEROES.find(x=>x.rc&&x.ch===c);
 return{c,n:CHAPTERS[c].n,lab:CHAPTERS[c].lab,kind:E.kind,num:E.num,rec:E.rec&&E.rec.id,boss:E.boss,lv:L.map(s=>s.n),cnt,
  hero:h?{id:h.id,name:h.name,cls:h.cls,r:RNAME[h.r],sk:h.sk.n,ski:h.sk.id}:null,
  spk:Object.fromEntries(Object.keys(cnt).map(k=>[k,{n:SPK[k].n,img:SPK[k].img||null}])),
  sets:Object.values(SETS).filter(q=>q.c===c).map(q=>({cls:q.cls,t:SET_TIER[q.t].n,ti:q.t,n:q.n,wn:q.wn,wk:q.wk}))}}))"""
CLS = {1: ('Guerriero', 'rosso', 'red'), 2: ('Mago', 'blu', 'blue'), 3: ('Arciere', 'verde', 'green'), 4: ('Ladro', 'giallo', 'yellow')}
CLS_EN = {1: 'warrior', 2: 'mage', 3: 'archer', 4: 'rogue'}
SK_EN = {'exec': 'a sweeping strike that hits every enemy', 'legion': 'one devastating blow on a single enemy', 'aura': 'an explosive aura punch', 'guard': 'a shining protective barrier over the team',
 'heal': 'a wave of healing light over the team', 'tide': 'a swirling tide of blue gems', 'hack': 'shattering seals and blocks with arcane runes', 'arrows': 'summoning glowing arrow sigils',
 'volley': 'a rapid volley of shots', 'barrage': 'three barrages raining on all enemies', 'paint': 'turning gems golden with a flourish', 'charm': 'a hypnotic charm that freezes enemies', 'smoke': 'a smoke bomb with flashing blades'}
PIECES_EN = {1: ['helmet', 'breastplate', 'gauntlets', 'shield', 'medallion', 'signet ring', 'greaves'], 2: ['diadem', 'robe', 'gloves', 'aegis shield', 'amulet', 'ring', 'slippers'],
 3: ['light helmet', 'tunic', 'bracers', 'buckler', 'necklace', 'ring', 'boots'], 4: ['hood', 'jerkin', 'gloves', 'small buckler', 'pendant', 'ring', 'boots']}
WK_EN = {'blade': 'sword or spear', 'mace': 'mace or axe', 'staff': 'magic staff', 'orb': 'magic orb or artifact', 'book': 'spellbook or tablet', 'bow': 'bow or ranged weapon', 'dagger': 'dagger', 'star': 'throwing weapons'}
TIER_EN = ['common, simple materials', 'rare, fine materials', 'epic, ornate with glowing details', 'legendary, magnificent with radiant aura']

def tables():
    """numero epoca/filler -> (recluta, sesso, boss, sesso, note)"""
    out = {}
    for fn, k in (('epoche.md', 'epoca'), ('filler.md', 'filler')):
        for l in (ROOT / 'design' / fn).read_text().splitlines():
            m = re.match(r'^\| (\d+) \|(.+)\|\s*$', l)
            if not m: continue
            cells = [x.strip() for x in m.group(2).split('|')]
            sx = lambda t: 'F' if '♀' in t else 'M' if '♂' in t else '?'
            if k == 'epoca':
                rec, boss, note = cells[1], cells[3], cells[4] if len(cells) > 4 else ''
            else:
                rec, boss, note = cells[1], cells[2], ''
            out[(k, int(m.group(1)))] = dict(rs=sx(rec), bs=sx(boss), note=note, rt=re.sub(r'[*✳️📜]', '', rec).strip(), bt=re.sub(r'[*✳️📜]', '', boss).strip())
    return out

def data():
    d = {}
    for l in (ROOT / 'tools/grafica/guida_dati.txt').read_text().splitlines():
        if not l or l[0] == '#': continue
        c, setting, mobs = l.split('|')
        d[int(c)] = (setting, [m.split('=') for m in mobs.split(';')])
    return d

def has_img(k, sp):
    return (sp['img'] and sp['img'] in IMG) or ('pt_' + k) in IMG or ('dlg_' + k) in IMG

# aspetto per area: le figure storiche hanno i tratti della loro terra
REGION = [(r'Qin|Han dynasty|Song dynasty|Three Kingdoms|wuxia|xianxia|Water Margin|Xanadu', 'East Asian, fair to golden skin, straight black hair, dark almond eyes'),
 (r'Edo|Tsushima|Japan', 'Japanese, fair skin, glossy black hair, dark eyes'),
 (r'India|Ganges|salt march', 'South Asian, warm brown skin, long black hair, dark eyes'),
 (r'Sumer|Mesopotamia|Babylon|Phoenicia|Tyre|Carthage|Baghdad|Arabia|Nights|Islamic|desert epic|Alamut', 'Middle Eastern, olive to bronze skin, black hair, dark kohl-lined eyes'),
 (r'North Africa|Berber|Aur|Numidia|Algiers|casbah', 'North African Amazigh, tan to brown skin, dark curly hair, sometimes light eyes'),
 (r'Aztec|Tenochtitlan|Andes|Inca|El Dorado|Guatavita|Americas', 'Indigenous American, copper-brown skin, long black hair, dark eyes'),
 (r'Viking|Norse|Vinland', 'Nordic, pale skin, blond or red hair, blue or grey eyes'),
 (r'Mongol|steppe', 'Central Asian, golden skin, black hair, dark eyes'),
 (r'Russian|Petrograd|taiga|red fantasy', 'Slavic, fair skin, light brown or blond hair, blue eyes'),
 (r'Civil War|Underground Railroad|American Revolution|Weird West|Sleepy Hollow', 'North American, fair to tan skin, brown hair'),
 (r'magical realism|tropical', 'Latin American, caramel skin, dark wavy hair, dark eyes'),
 (r'Greek|Athens|Troy|Aegean|Minoan|Mycenae|Knossos|Olympus|Alexander|Rom|Byzant|Constantinople|Italian|Florence|Venice|Sicil|Risorgimento|Renaissance', 'Mediterranean, olive skin, dark hair, dark eyes'),
 (r'Paleolithic|Neolithic|Çatalhöyük|Mother Goddess', 'ancient Eurasian, olive to tan skin, dark hair, dark eyes')]
# personaggi reali con tratti diversi da quelli dell'ambientazione
LOOK_OVR = {'Harriet Tubman': 'African American, deep brown skin, dark hair, dark eyes', 'Malika Pennadoro': 'Pakistani Pashtun, light brown skin, black hair, dark eyes',
 'Nancy Wake': 'New Zealander, fair skin, dark brown hair, blue eyes', 'La Malinche': 'Nahua Indigenous Mexican, copper-brown skin, long black hair, dark eyes'}
def region(setting, name=''):
    if name in LOOK_OVR: return LOOK_OVR[name]
    for pat, look in REGION:
        if re.search(pat, setting): return look
    return 'European, fair skin, brown or blond hair, light eyes'
# eroine di fantasia: tutte le etnie, a rotazione, con colori a volte esagerati ma coerenti
ETHN = ['West African, deep ebony skin', 'East Asian, porcelain skin', 'South Asian, warm brown skin', 'Latina, caramel skin', 'Nordic, pale ivory skin', 'Middle Eastern, golden olive skin',
        'Polynesian, bronze skin', 'Slavic, fair skin', 'Afro-Caribbean, rich brown skin', 'Southeast Asian, honey skin', 'Native American, copper skin', 'Mediterranean, olive skin']
NAT = [('glossy black hair', 'dark brown eyes', 'deep berry lips'), ('long auburn hair', 'green eyes', 'rose lips'), ('honey blonde hair', 'blue eyes', 'coral lips'), ('dark curly hair', 'amber eyes', 'plum lips')]
EXA = [('platinum white hair', 'violet eyes', 'dark cherry lips'), ('crimson red hair', 'golden eyes', 'glossy red lips'), ('silver-lavender hair', 'ice blue eyes', 'mauve lips'),
       ('emerald green hair', 'amber eyes', 'deep plum lips'), ('jet black hair with blue sheen', 'jade eyes', 'scarlet lips'), ('copper hair', 'turquoise eyes', 'berry lips')]
def heroine(c, seed):
    e = ETHN[(c * 7 + seed) % len(ETHN)]
    h, ey, li = (EXA if (c + seed) % 3 == 0 else NAT)[(c + seed * 3) % (len(EXA) if (c + seed) % 3 == 0 else len(NAT))]
    return f'{e}, {h}, {ey}, {li}'

# tratti unici per personaggio (stessi tra carta, chibi e ritratto): scelti in modo fisso dal nome
import hashlib
def _pick(name, key, L):
    return L[int(hashlib.md5((name + key).encode()).hexdigest(), 16) % len(L)]
FACE = ['oval face', 'heart-shaped face', 'square jaw', 'round face', 'long angular face', 'diamond-shaped face with high cheekbones', 'soft triangular face']
EYES_SHAPE = ['almond eyes', 'large round eyes', 'narrow sharp eyes', 'hooded eyes', 'upturned cat-like eyes', 'deep-set eyes']
NOSE = ['small upturned nose', 'aquiline nose', 'broad nose', 'straight narrow nose', 'button nose', 'strong roman nose']
MARK_F = ['beauty mark above the lip', 'freckles across the nose', 'thin scar on the eyebrow', 'delicate tribal tattoo on the shoulder', 'painted dots under the eyes', 'gold nose ring', 'tattooed vines along the arm', 'one braided lock with beads', 'heterochromia', 'small tattoo on the collarbone']
MARK_M = ['scar across the cheek', 'tribal tattoos on the arms', 'broken nose', 'missing ear tip', 'tattooed face markings', 'gold earrings', 'burn scar on the neck', 'deep laugh lines', 'one milky scarred eye', 'shaved side of the head']
HAIR_F = ['very long wavy hair', 'short pixie cut', 'high ponytail', 'thick braids', 'voluminous curls', 'straight hair with blunt bangs', 'messy bob', 'twin buns', 'side-swept hair', 'shaved undercut with long top']
HAIR_M = ['long hair tied back', 'shaved head', 'short cropped hair', 'wild shaggy mane', 'topknot', 'braided hair', 'slicked back hair', 'curly hair']
BEARD = ['full thick beard', 'short stubble', 'clean shaven', 'braided beard', 'long goatee', 'thick mustache', 'sideburns and stubble', 'clean shaven with a scar on the chin']
BUILD_M = ['skinny lanky build', 'plump build with a round belly', 'average ordinary build', 'tall slender build', 'short stocky build', 'heavyset fat build', 'wiry build', 'athletic build']  # fisici vari, non per forza muscolosi
AGE_M = ['young adult', 'man in his thirties', 'mature man with grey streaks', 'weathered veteran']
def traits(name, sex):
    t = [_pick(name, 'f', FACE), _pick(name, 'e', EYES_SHAPE), _pick(name, 'n', NOSE)]
    if sex == 'F': t += [_pick(name, 'h', HAIR_F), _pick(name, 'm', MARK_F)]
    elif sex == 'M': t += [_pick(name, 'a', AGE_M), _pick(name, 'b', BUILD_M), _pick(name, 'h', HAIR_M), _pick(name, 'd', BEARD), _pick(name, 'm', MARK_M)]
    return ', '.join(t)

def person(sex, name, role, setting, boss=False, kind='epoca', c=0, note='', chibi=False, seed=0):
    sober = re.search(r'religios|sobri|santa|mistic', note, re.I)
    tr = traits(name, sex)
    if sex == 'F':
        if kind == 'epoca':  # figura storica reale: glamour dignitoso, tratti della sua terra
            look = f'beautiful adult woman, {region(setting, name)}, {tr}, ' + ('serene and dignified, modest elegant period clothing' if sober else ('cute and confident' if chibi else SEXY))
        else:  # personaggio di fantasia o leggenda: il massimo di sensualità consentito dalle regole del gioco
            look = f'stunning adult woman, {heroine(c, seed)}, {tr}, ' + ('cute and confident' if chibi else SEXY)
    elif sex == 'M':
        look = f'adult man, {region(setting, name)}, {tr}, charismatic and captivating, full of personality, dynamic action pose, ' + ('fierce menacing presence' if boss else 'heroic bold look') + ', not necessarily muscular, clothing, armor and gear typical of the setting, not medieval unless the setting is medieval, dramatic lighting'
    else:
        look = f'adult character, {tr}, clothing typical of the setting'
    shard = ', a glowing crystal shard embedded in the outfit with cracks of cold light, possessed and obsessive expression' if boss else ''
    return f'{name}, {role}, {look}, setting: {setting}{shard}'

STYLE_CARD = 'anime fantasy game card art, full body, dynamic pose, detailed, vibrant colors, soft rim light, portrait format 2:3'
# regole grafiche (dic 2026): donne il più succinte possibile in pose sensuali da pin-up, sempre adulte, petto e inguine coperti, nessun nudo;
# uomini accattivanti e dinamici con fisici vari; chibi super deformed a testa grande, fedeli alla carta (stesso costume, colori, accessori), mai sessualizzati
SEXY = 'very sensual and seductive, voluptuous curvy figure, the most skimpy minimal outfit possible in the style of the setting showing lots of bare skin, chest and groin always covered, no nudity, provocative sensual pin-up pose, beautifully detailed glamour illustration'
STYLE_CHIBI = 'super deformed chibi game sprite, very big head about half of the total height, tiny body, exactly the same outfit, colors, hairstyle and accessories as the character card, cute non-sexualized pose, full body, battle pose, facing right, plain white background, no shadow, no text'
STYLE_SPR = 'super deformed chibi game enemy sprite, very big head, small body, full body, menacing pose, facing left, plain white background, no shadow, no text'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto((ROOT / 'build/test.html').as_uri()); await pg.wait_for_timeout(900)
        chs = json.loads(await pg.evaluate('__ev(%s)' % json.dumps(JS)))
        fin = json.loads(await pg.evaluate('__ev(%s)' % json.dumps("JSON.stringify(Object.entries(FINALI).map(([k,f])=>[k,f.t]))"))); await b.close()
    T = tables(); D = data(); out = []; w = out.append; lotti = {}
    own = {}
    for C in chs:
        for k in (C['rec'], C['boss']):
            if k and k not in own: own[k] = C['c']
    seen = set()
    w('# Guida alle immagini dei capitoli (4-104)\n')
    w('> Generata da `tools/grafica/guida.py` (dati: il gioco, `tools/grafica/guida_dati.txt`, `design/epoche.md`, `design/filler.md`). Non modificare a mano: cambia i dati e rigenera.\n')
    w('## Come si usa\n')
    w('1. **Un capitolo alla volta**, nell\'ordine della guida. Ogni capitolo ha una lista di controllo con tutte le immagini, il nome del file e il prompt.')
    w('2. **Generazione a lotti su Perchance:** per ogni capitolo ci sono lotti pronti in `design/prompt/` da al massimo 10 prompt, tutti in forma Portrait: `cNN_lotto1_essenziale.txt` (sfondo, mappa, nemici, boss, chibi e carta della recluta: basta questo per vedere il capitolo nel gioco), `cNN_lotto2_carte.txt` (carte del Bestiario, Suprema, Variante 1), `cNN_lotto3_set.txt` (set e ritratti dei comprimari), prompt numerati da 1 per tutto il capitolo e che cominciano con il codice del file (es. «c04 mob0»: l\'estensione usa l\'inizio del prompt come nome del file, così Claude riconosce ogni immagine), con l\'elenco numero → nome del file in `cNN_nomi.txt`. Si incollano in un\'estensione di automazione di Perchance (es. «Perchance Automation» per Chrome, gratuita) che genera e scarica tutto nella cartella Download. Art Style: Painted Anime.')
    w('3. **Scelta:** se per un prompt escono più immagini, si tiene la migliore: la più sexy per le donne (sempre entro le regole), la più aggressiva per gli uomini.')
    w('4. **Consegna:** basta dire a Claude «capitolo NN pronto». Claude prende i file dalla cartella Download (collegata), li ritaglia, li scontorna, li converte nei formati del gioco, li carica su GitHub (`docs/img/`) e li collega al gioco.')
    w('5. Le immagini segnate *(ritaglio)* non si generano: Claude le ricava da quelle indicate.\n')
    w('## Regole fisse (valgono per ogni prompt)\n')
    w('- **Eroine di fantasia e di leggenda** (filler, miti): adulte, molto sensuali, forme generose, costumi minimi e succinti nello stile dell\'epoca, pose seducenti, illustrazioni curate; **petto e inguine sempre coperti**.')
    w('- **Uomini:** carismatici e d\'impatto, con luci drammatiche; i boss minacciosi.')
    w('- **Ogni personaggio è unico:** forma del viso, occhi, naso, capelli, barba, età, corporatura e un segno particolare (cicatrice, tatuaggio, lentiggini, orecchini…) sono scelti in modo fisso dal nome, quindi restano uguali tra carta, chibi e ritratto.')
    w('- **Figure storiche reali** (epoche): glamour dignitoso, mai caricaturale né provocante, con i tratti della loro terra. Figure religiose (sante, riformatori, mistici, Guan Yu, Budai): stile sobrio.')
    w('- **Chibi mai sessualizzate**: solo carine e grintose.')
    w('- **Tutte le etnie**: le eroine di fantasia ruotano tra africane, asiatiche, latine, nordiche, mediorientali, polinesiane, native americane e altre, con capelli, occhi e labbra in combinazioni coerenti e, una volta su tre, volutamente esagerate (capelli platino con occhi viola, rosso cremisi con occhi dorati…).')
    w('- **Nessuna somiglianza con personaggi protetti** (supereroi, spie, archeologi e hacker famosi del cinema): se il risultato ricorda qualcuno di noto, rigenera.')
    w('- **Eroi rivolti a destra** (carta e chibi), **nemici e boss rivolti a sinistra**.')
    w('- **Colore della classe dominante** in costume, armi e set: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo.')
    w('- Niente testo nelle immagini (titoli, scritte, firme).\n')
    w('## Formati (li prepara Claude)\n')
    w('| File da generare | Proporzioni | Diventa nel gioco |\n|---|---|---|')
    for r in [('`cNN_bg`', 'quadrato', 'sfondo di battaglia `bg_cNN.jpg` 720×720'), ('`cNN_map`', 'quadrato', 'mappa `map_cNN.jpg` 720×830 con le tappe'),
              ('`cNN_mobK` (K = 0-3)', 'quadrato, fondo bianco', 'sprite `spr_cNN_K.webp` alto 420 px, scontornato'), ('`cNN_mobK_carta`', '2:3', 'carta del Bestiario `ill_cNN_K.jpg` 420×630'),
              ('`cNN_boss_carta`', '2:3', 'carta del Bestiario + *(ritaglio)* ritratto `pt_` 240×300 e ritaglio per i dialoghi `dlg_`'), ('`cNN_boss_sprite`', 'quadrato, fondo bianco', 'sprite `spr_cNN_b.webp`'),
              ('`cNN_recluta_carta`', '2:3', 'carta `hero_<id>Card.jpg` 400×600 + *(ritaglio)* ritratto e ritaglio per i dialoghi'), ('`cNN_recluta_chibi`', 'quadrato, fondo bianco', 'chibi `hero_<id>Chibi.png` alta 300 px'),
              ('`cNN_recluta_suprema`', '2:3', 'Mossa Suprema `sup_<id>.jpg` 400×600'), ('`cNN_recluta_v1_carta` e `_v1_chibi`', '2:3 / quadrato', 'Variante 1 `v1_<id>Card.jpg` e `v1_<id>Chibi.png`'),
              ('`cNN_<personaggio>`', '2:3', 'ritratto `pt_<id>.jpg` 240×300'), ('`cNN_set_<classe>`', 'quadrato, fondo bianco', 'gli 8 pezzi del set, ritagliati in `item_<id>.jpg` 240×360')]:
        w('| %s | %s | %s |' % r)
    w('\n## Indice\n')
    w(' · '.join('[%d](#cap-%d)' % (C['c'], C['c']) for C in chs) + '\n')
    tot = 0
    for C in chs:
        c = C['c']; setting, mobs = D[c]; key = ('epoca' if C['kind'] == 'epoca' else 'filler', C['num'])
        tb = T.get(key, {}); nn = '%02d' % c if c < 100 else str(c); pre = 'c' + nn
        items = []
        w('\n---\n\n<a id="cap-%d"></a>\n## Cap. %d · %s\n' % (c, c, C['n']))
        w('**Ambientazione:** %s.' % setting)
        if tb.get('note'): w('**Note dalla bibbia:** %s' % tb['note'])
        if key[0] == 'filler' and tb: w('**Dalla bibbia:** recluta %s · boss %s' % (tb['rt'], tb['bt']))
        w('**Tappe della mappa:** %s.\n' % ' → '.join(C['lv']))
        def item(fn, what, prompt=None):
            items.append(fn)
            if prompt: lotti.setdefault(pre, []).append((fn, prompt))
            w('- [ ] **%s** · %s' % (fn, what))
            if prompt: w('  ```\n  %s\n  ```' % prompt)
        w('### Scenario')
        item(pre + '_bg', 'sfondo di battaglia', f'{setting}, wide fantasy anime background painting, empty open ground in the lower third, no people, dramatic lighting, vibrant colors, high detail, no text')
        item(pre + '_map', 'mappa (%d tappe)' % len(C['lv']), f'illustrated fantasy parchment map seen from above, {setting}, {len(C["lv"])} distinct landmarks connected by one winding path from bottom to top, hand-painted, no text, no labels')
        w('\n### Nemici comuni')
        for k, (it, en) in enumerate(mobs):
            item(f'{pre}_mob{k}', f'sprite di battaglia · **{it}**', f'{en}, {STYLE_SPR}, theme: {setting}')
            item(f'{pre}_mob{k}_carta', f'carta del Bestiario · {it}', f'{en}, fantasy creature card illustration, {setting} in the background, dramatic, portrait format 2:3, no text')
        if C['boss']:
            bn = C['spk'].get(C['boss'], {}).get('n', tb.get('bt', C['boss']))
            w('\n### Boss · %s' % bn)
            bkind = C['kind']; _bt = re.sub(r'[♀♂]', '', tb.get('bt', '')); brole = _bt.split(',', 1)[1].strip() if ',' in _bt else 'historical figure'; bdesc = person(tb.get('bs', '?'), bn, f'villain of this world ({brole})', setting, boss=True, kind=bkind, c=c, note=tb.get('note', ''), seed=1)
            item(pre + '_boss_carta', 'carta del Bestiario (da qui anche ritratto e ritaglio per i dialoghi)', f'{bdesc}, {STYLE_CARD}, facing left')
            item(pre + '_boss_sprite', 'sprite di battaglia', f'{person(tb.get("bs", "?"), bn, "boss", setting, boss=True, kind=bkind, c=c, note=tb.get("note", ""), chibi=True, seed=1)}, {STYLE_SPR}')
        H = C['hero']
        if H:
            cn, ci, ce = CLS[H['cls']]
            w('\n### Recluta · %s (%s %s, %s, abilità «%s»)' % (H['name'], cn, ci, H['r'], H['sk']))
            rargs = (tb.get('rs', '?'), H['name'], f'{CLS_EN[H["cls"]]} hero, outfit dominated by {ce}', setting); rkw = dict(kind=C['kind'], c=c, note=tb.get('note', ''))
            rdesc = person(*rargs, **rkw); rchibi = person(*rargs, chibi=True, **rkw)
            item(pre + '_recluta_carta', 'carta (da qui ritratto e ritaglio per i dialoghi)', f'{rdesc}, {STYLE_CARD}, facing right')
            item(pre + '_recluta_chibi', 'chibi di battaglia (stesso costume della carta)', f'{rchibi}, {STYLE_CHIBI}')
            item(pre + '_recluta_suprema', 'Mossa Suprema: «%s»' % H['sk'], f'{rdesc}, unleashing a spectacular special attack, {SK_EN[H["ski"]]}, {ce} energy effects, epic anime key visual, portrait format 2:3, no text')
            item(pre + '_recluta_v1_carta', 'Variante 1: carta con costume alternativo', f'{rdesc}, alternative festive outfit, still mostly {ce}, {STYLE_CARD}, facing right')
            item(pre + '_recluta_v1_chibi', 'Variante 1: chibi con lo stesso costume alternativo', f'{rchibi}, alternative festive outfit, {STYLE_CHIBI}')
        mine = [k for k in C['cnt'] if own.get(k, c) == c and k not in (C['rec'], C['boss'])]
        new = [k for k in sorted(mine, key=lambda k: -C['cnt'][k]) if k not in seen and not has_img(k, C['spk'][k])]
        seen.update(mine); seen.update([C['rec'], C['boss']])
        if new:
            w('\n### Altri personaggi che parlano')
            for k in new:
                n = C['spk'][k]['n']; few = C['cnt'][k] < 2
                item(f'{pre}_{k}', 'ritratto%s (%d battute)' % (' · facoltativo' if few else '', C['cnt'][k]), f'{n}, from {setting}, half-body portrait, anime fantasy style, expressive face, soft background, portrait format 2:3, no text')
        w('\n### Set di armature')
        for q in sorted(C['sets'], key=lambda q: q['cls']):
            cn, ci, ce = CLS[q['cls']]
            item(f'{pre}_set_{cn.lower()}', f'Set {q["n"]} · {cn} {ci} · {q["t"]} · arma: {q["wn"]}',
                 f'{setting.split(",")[0]} {CLS_EN[q["cls"]]} equipment set, made with the materials and craft typical of {setting}, empty objects without any person: {WK_EN[q["wk"]]}, {", ".join(PIECES_EN[q["cls"]])}, all dyed {ce}, {TIER_EN[q["ti"]]}, game item sheet, 8 separate items arranged in a 4x2 grid on plain white background, no text')
        w('\n*Totale capitolo: %d immagini da generare.*' % len(items)); tot += len(items)
    w('\n---\n\n## Finali (dopo il capitolo 104)\n')
    for k, t in fin:
        w('- [ ] **finale_%s** · illustrazione del finale «%s» (riquadro dell\'epilogo, 2:3)' % (k, t))
        tot += 1
    w('\nPer i prompt dei finali Claude prepara una descrizione dal testo dell\'epilogo quando si arriva a questo punto.')
    out.insert(7, '**Totale: %d immagini da generare in %d capitoli** (circa %d per capitolo), più quelle ricavate per ritaglio.\n' % (tot, len(chs), round(tot / len(chs))))
    (ROOT / 'design/guida-immagini.md').write_text('\n'.join(out) + '\n')
    # lotti per l'automazione di Perchance: al massimo 10 prompt per lotto, una sola forma per lotto
    # (quadrate = Square, verticali = Portrait); prompt numerati da 1 in tutto il capitolo,
    # e l'elenco numero -> nome del file in cNN_nomi.txt
    d = ROOT / 'design/prompt'
    for f in d.glob('*.txt'): f.unlink()
    d.mkdir(exist_ok=True)
    # lotto 1 = l'essenziale per vedere il capitolo nel gioco; lotto 2 = carte e varianti; lotto 3 = set e ritratti dei comprimari.
    # Tutto in formato Portrait (l'estensione genera comunque 512x768; Claude ritaglia).
    ESS = ['bg', 'map', 'mob0', 'mob1', 'mob2', 'mob3', 'boss_sprite', 'boss_carta', 'recluta_chibi', 'recluta_carta']
    EXTRA = ['mob0_carta', 'mob1_carta', 'mob2_carta', 'mob3_carta', 'recluta_suprema', 'recluta_v1_carta', 'recluta_v1_chibi']
    for pre, L in lotti.items():
        code = lambda f: f.split('_', 1)[1]
        g1 = [x for x in L if code(x[0]) in ESS]; g2 = [x for x in L if code(x[0]) in EXTRA]; g3 = [x for x in L if x not in g1 and x not in g2]
        g1.sort(key=lambda x: ESS.index(code(x[0])))
        n = 0; nomi = []; k = 0
        for nome, G in (('essenziale', g1), ('carte', g2), ('set', g3)):
            for P in [G[i:i + 10] for i in range(0, len(G), 10)]:
                k += 1; lines = []
                for f, pr in P:
                    n += 1; lines.append(f'{n}. {f.replace("_", " ")}, {pr}'); nomi.append(f'{n}\t{f}\tlotto {k} ({nome})')
                (d / f'{pre}_lotto{k}_{nome}.txt').write_text('\n\n'.join(lines) + '\n')
        (d / f'{pre}_nomi.txt').write_text('\n'.join(nomi) + '\n')
asyncio.run(main())
