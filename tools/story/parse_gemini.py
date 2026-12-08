"""Converte un blocco di epoche/filler scritto da Gemini (formato del prompt di continuazione) in JSON per src/story.js.
Uso: python3 tools/story/parse_gemini.py design/gemini/FILE.md > /tmp/out.json"""
import re,json,sys
FIX={'su un saio':'su un sauro','Menomale':'Meno male','Fermo lì.':'Ferma lì.'}
def clean(t):
    t=t.strip()
    for a,b in FIX.items():t=t.replace(a,b)
    t=re.sub(r'\*([^*]+)\*',lambda m:'('+m.group(1).strip()[0].lower()+m.group(1).strip()[1:]+')',t)
    return re.sub(r'\s+',' ',t).strip()
def line(m,cond=None):
    l=[m.group('id'),clean(m.group('tx'))]
    if cond:l.append(cond)
    return l
LRE=re.compile(r'^\* (?:\*\((?:Se scelto|Se|Solo se) (?P<c>[^)]*)\)\* )?`\[(?P<id>\w+)\] (?P<tx>.*)`$')
def cond(t):
    """`a` = sì / `a` = no / `a` ≠ sì, uniti da ' e ' oppure ' o ' -> {f,v} | {all:[..]} | {any:[..]}"""
    if not t:return None
    op='any' if ' o `' in t else 'all'
    cl=[]
    for a,neg,v in re.findall(r'`(\w+)` (=|≠) (sì|no)',t):
        cl.append({'f':a,'v':(v=='sì')!=(neg=='≠')})
    if not cl:return None
    return cl[0] if len(cl)==1 else {op:cl}
def parse(src):
    out=[];ch=None;mode=None;lv=None
    for raw in src.split('\n'):
        l=raw.strip()
        m=re.match(r'### (Epoca|Filler) (\d+) — (.*)',l)
        if m:
            ch={'kind':m.group(1).lower(),'num':int(m.group(2)),'n':m.group(3).strip(),'lv':[],'choice':None,'after':[],'pres':[],'free':[],'rec':{'ric':[]},'trama':None,'sin':''};out.append(ch);mode=None;continue
        if l.startswith('## Registro'):break
        if not ch:continue
        if l.startswith('**Sinossi**'):mode='sin';continue
        if l.startswith('**Livelli'):mode=None;continue
        m=re.match(r'\* \*\*Livello \d+\.(\d+): (.*)\*\*',l)
        if m:lv={'t':m.group(2).strip(),'sit':'','pre':[],'post':[]};ch['lv'].append(lv);mode='lv';continue
        if l.startswith('**Dilemma'):
            if ch['choice']:ch['choice0']=ch['choice'];ch['choice0']['after']=ch['after'];ch['after']=[]
            mode='dil';ch['choice']={'sit':'','opts':[]}
            mc=re.search(r'Solo se (.*?) —',l)
            if mc:ch['choice']['cond']=cond(mc.group(1))
            continue
        if l.startswith('**Varianti per presenza'):mode='pres';continue
        if l.startswith('**Boss**'):mode='boss';continue
        if l.startswith('**Recluta**'):mode='rec';continue
        if l.startswith('**Cosa cambia'):mode='rel';continue
        m=re.match(r'\*\*Scena del menu Trama \(Punto di vista: (\w+)\)\*\*',l)
        if m:ch['trama']={'pov':m.group(1).lower(),'t':''};mode='trama';continue
        if l.startswith('---'):mode=None;continue
        if mode=='sin' and l:ch['sin']+=l
        elif mode=='trama' and l:ch['trama']['t']+=(' ' if ch['trama']['t'] else '')+l
        elif mode=='lv':
            if l.startswith('* **Situazione:**'):lv['sit']=clean(l.split('**Situazione:**')[1])
            elif l.startswith('* **Prima'):lv['_m']='pre'
            elif l.startswith('* **Dopo'):lv['_m']='post'
            else:
                m=LRE.match(l)
                if m:lv[lv.get('_m','pre')].append(line(m,cond(m.group('c'))))
        elif mode=='dil':
            c=ch['choice']
            if l.startswith('* **Situazione:**'):c['sit']=clean(l.split('**Situazione:**')[1]);continue
            m=re.match(r'\* \*\*Opzione (\w) — (.*?) \(`(\w+)` = (sì|no)\):\*\*',l)
            if m:c['opts'].append({'lab':clean(m.group(2)),'f':m.group(3),'v':m.group(4)=='sì','aff':[],'bil':0});continue
            if l.startswith('* *Effetti:*') and c['opts']:
                o=c['opts'][-1]
                for a,b,n in re.findall(r'`aff\((\w+),(\w+)\) ([+-]\d)`',l):o['aff'].append([a,b,int(n)])
                mb=re.search(r'`bilancia ([+-]\d)`',l)
                if mb:o['bil']=int(mb.group(1))
                continue
            m=LRE.match(l)
            if m:
                if m.group('c'):ch['after'].append(line(m,cond(m.group('c'))))
                elif c['opts'] and 'say' not in c['opts'][-1]:c['opts'][-1]['spk']=m.group('id');c['opts'][-1]['say']=clean(m.group('tx'))
        elif mode=='pres':
            m=re.match(r'\* Se è presente \*\*(.*?)\*\*: `\[(\w+)\] (.*)`',l)
            if m:ch['pres'].append([m.group(2),clean(m.group(3)),{'r':m.group(2)}])
        elif mode=='boss':
            m=LRE.match(l)
            if m:ch['free'].append(line(m))
        elif mode=='rec':
            m=re.match(r'\* \*\*Come entra in squadra:\*\* (.*)',l)
            if m:ch['rec']['join']=clean(m.group(1));continue
            m=re.match(r'\* \*\*Ricordo \d \(([^)]*)\):\*\* (.*)',l)
            if m:ch['rec']['ric'].append(clean(m.group(2)))
    for c in out:
        for v in c['lv']:v.pop('_m',None)
    return out
if __name__=='__main__':
    print(json.dumps(parse(open(sys.argv[1]).read()),ensure_ascii=False))
