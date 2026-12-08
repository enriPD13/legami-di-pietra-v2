"""Simula partite casuali per verificare che i 5 finali siano raggiungibili.
Uso: python3 tools/story/sim_finali.py SOGLIA_FRANTUMI SOGLIA_COLLEZIONISTA SOGLIA_PATTO (oggi -4 0 2)"""
import json,re,random,collections,sys
s=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','..','src','story.js')).read()
E=[]
m=re.search(r'const EPOCHE=(\[.*?\]);\n',s,re.S)
E+=json.loads(m.group(1))
for p in re.findall(r'EPOCHE\.push\(\.\.\.(\[.*?\])\);\n',s,re.S):E+=json.loads(p)
H=['brace','nerea','aurea','silvana']
def key(a,b):return '|'.join(sorted([a,b]))
def cond(c,f):
  if not c:return True
  if 'all' in c:return all(cond(x,f) for x in c['all'])
  if 'any' in c:return any(cond(x,f) for x in c['any'])
  return bool(f.get(c['f']))==c['v']
def run(p,rng):
  f={};aff=collections.Counter();bil=0
  def ask(ch):
    nonlocal bil
    if ch.get('cond') and not cond(ch['cond'],f):return
    opts=ch['opts']
    if not opts:return
    lib=[o for o in opts if o.get('bil',0)>0];cus=[o for o in opts if o.get('bil',0)<=0]
    o=rng.choice(lib) if lib and (rng.random()<p or not cus) else rng.choice(cus or opts)
    f[o['f']]=o['v'];f.update(o.get('set',{}))
    for x in opts:
      if x is not o and x.get('spk')!=o.get('spk') and x.get('spk') and o.get('spk'):
        k=key(x['spk'],o['spk']);aff[k]=max(-5,min(5,aff[k]-1))
    for a,b,n in o.get('aff',[]):
      k=key(a,b);aff[k]=max(-5,min(5,aff[k]+n))
    bil=max(-10,min(10,bil+o.get('bil',0)))
  for c in E:
    if c.get('choice0'):ask(c['choice0'])
    if c.get('choice'):ask(c['choice'])
  deaths=1+(1 if f.get('custodi_liberati') else 0)+(1 if f.get('gnocco_salvato') is False else 0)
  aout=f.get('aurea_cacciata') and not f.get('aurea_rientrata')
  heroAff=sum(aff[key(a,b)] for i,a in enumerate(H) for b in H[i+1:] if not(aout and 'aurea' in (a,b)))
  braceAff=sum(aff[key('brace',x)] for x in H if x!='brace' and not(aout and x=='aurea'))
  wounds=(f.get('lumen_perdonato') is False)+bool(aout)+(f.get('gnocco_salvato') is False)
  return dict(bil=bil,heroAff=heroAff,braceAff=braceAff,deaths=deaths,aout=bool(aout),wounds=wounds,lumen=f.get('lumen_perdonato'),gnocco=f.get('gnocco_salvato'))
def ending(r,T):
  if r['heroAff']<=T['fr'] and r['wounds']>=2:return 'Frantumi'
  if r['deaths']>=2 and r['aout'] and r['braceAff']<=T['nc']:return 'NuovaColl'
  if r['bil']<=-3:return 'Teca'
  if r['bil']>=3 and r['lumen'] and r['gnocco'] and r['heroAff']>=T['np']:return 'NuovoPatto'
  return 'Liberazione'
if __name__=='__main__':
  rng=random.Random(1)
  T=dict(fr=int(sys.argv[1]),nc=int(sys.argv[2]),np=int(sys.argv[3]))
  for p in (0,.2,.5,.8,1):
    rs=[run(p,rng) for _ in range(3000)]
    C=collections.Counter(ending(r,T) for r in rs)
    av=lambda k:round(sum(r[k] for r in rs)/len(rs),1)
    print(p,dict(C),'bil',av('bil'),'heroAff',av('heroAff'),'braceAff',av('braceAff'),'min/max heroAff',min(r['heroAff'] for r in rs),max(r['heroAff'] for r in rs))
