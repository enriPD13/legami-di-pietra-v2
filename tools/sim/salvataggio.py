"""Simulazioni partendo da un salvataggio esportato (Album › Esporta salvataggio).
Uso: python3 tools/sim/salvataggio.py file.json "44,46,48,49,50,52,55" [N] [livelli "1,4,7"]
Carica il salvataggio nel gioco vero, confronta la squadra col modello PW e gioca N prove per livello
col bot attento e col bot distratto (tools/sim/sim.js)."""
import asyncio,os,sys,json
from playwright.async_api import async_playwright
F=sys.argv[1];CHS=[int(x) for x in sys.argv[2].split(',')];N=int(sys.argv[3]) if len(sys.argv)>3 else 5
STG=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '1,4,7').split(',')]
SAVE=json.load(open(F));SAVE=SAVE.get('salvataggio',SAVE)
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(800)
  await pg.evaluate("s=>localStorage.setItem('legami-di-pietra-v2',s)",json.dumps(SAVE));await pg.reload();await pg.wait_for_timeout(1500)
  await pg.evaluate("s=>__ev(s)",open('tools/sim/sim.js').read())
  if os.environ.get('PRE'):print('PRE',await pg.evaluate("s=>__ev(s)",os.environ['PRE']))
  await pg.evaluate("__ev(`finish=(f=>function(w,r){if(stage)window.__OBJ={o:stage.obj,ok:stage.obj?OBJ[stage.obj[0]].ok(BS,stage.obj[1]):1,BS:{...BS}};return f(w,r)})(finish);1`)")
  info=await pg.evaluate("""__ev(`JSON.stringify({team:S.team.map(id=>{const h=HERO[id],s=stats(h);return{id,lv:S.heroes[id].lv,cap:lvCap(h),rk:hrk(h),atk:s.atk,hp:s.hp,ea:s.ea,eh:s.eh}}),
   ref:[45,49,50,55,60].map(c=>({c,L:+pwI(PW.L,c).toFixed(1),R:+pwI(PW.R,c).toFixed(2),IR:+pwI(PW.IR,c).toFixed(2),...Object.fromEntries(Object.entries(pwTeam(c)).map(([k,v])=>[k,Math.round(v)]))})),
   best:HEROES.filter(owned).map(h=>{const s=stats(h);return[h.id,S.heroes[h.id].lv,hrk(h),Math.round(s.atk+s.hp/10)]}).sort((a,b)=>b[3]-a[3]).slice(0,10)})`)""")
  I=json.loads(info);t=I['team'];print('SQUADRA');[print(' ',x) for x in t]
  print('  media atk',round(sum(x['atk'] for x in t)/4),'vita tot',sum(x['hp'] for x in t))
  print('MODELLO');[print(' ',x) for x in I['ref']]
  print('MIGLIORI PER POTENZA',I['best'])
  for c in CHS:
   for s in STG:
    i=await pg.evaluate(f"__ev('STAGES.findIndex(x=>x.id===\"{c}-{s}\")')")
    if i<0:continue
    for good in (True,False):
     r=[]
     for k in range(N):
      x=(await pg.evaluate("([i,g])=>__trial(i,1,g)",[i,good]))[0];o=await pg.evaluate("__ev('JSON.stringify(window.__OBJ)')");x['obj']=json.loads(o) if o else None;r.append(x)
     w=sum(1 for x in r if x['win']);mv=sorted(x['moves'] for x in r if x['win']);hp=sorted(round(x['hp']*100) for x in r if x['win'])
     par=await pg.evaluate(f"__ev('STAGES[{i}].par')")
     print(f"{c}-{s} {'attento ' if good else 'distratto'} vinte {w}/{N} mosse {mv} (par {par}) vita% {hp} obiettivo {r[0]['obj']['o'] if r[0]['obj'] else '-'} riuscito {sum(1 for x in r if x['obj'] and x['obj']['ok'])}/{N} stelle {[1+(x['moves']<=par)+bool(x['obj'] and x['obj']['ok']) for x in r if x['win']]}",flush=True)
  print('err',e[:3]);await b.close()
asyncio.run(m())
