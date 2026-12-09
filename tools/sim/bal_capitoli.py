import asyncio,os,sys,json
from playwright.async_api import async_playwright
CHS=[int(x) for x in sys.argv[1].split(',')]
N=int(sys.argv[2]) if len(sys.argv)>2 else 5
STG=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1,4,7').split(',')]
PF=float(sys.argv[4]) if len(sys.argv)>4 else 0  # chapter offset of team progress (e.g. -0.5 = half chapter behind)
SETUP=r"""(c,off)=>{const x=Math.max(3,c-1+off);S.team=['brace','aurea','silvana','nerea'];const L=Math.round(pwI(PW.L,x)),r=Math.round(pwI(PW.R,x)),ir=Math.round(pwI(PW.IR,x));
 S.inv=[];S.uid=S.uid||1000;
 S.team.forEach(id=>{const h=HERO[id],st=S.heroes[id];st.own=1;st.lv=Math.min(L,RCAP[r]);st.rk=[0,0,0,0,0,0,0,0];if(r>0)st.rk[r]=1;ensureC().cards['h:'+id]=r?0:1;st.ver='h';
  const sc=Math.max(4,Math.floor(x));const its=ITEMS.filter(it=>it.c===sc&&it.cls===h.cls&&it.set);st.eq=[null,null,null,null,null,null,null,null];
  its.forEach(it=>{const u=S.uid++;S.inv.push({u,id:it.id,s:ir});const k=slotOf(invItem(u));st.eq[k]=u})});
 save();return S.team.map(id=>{const s=stats(HERO[id]);return[id,S.heroes[id].lv,hrk(HERO[id]),s.atk,s.hp]})}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
    e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(800)
    await pg.evaluate("s=>__ev(s)",open('tools/sim/sim.js').read())
    EP=os.environ.get('EPB','{}')
    for c in CHS:
      await pg.evaluate("([e,c])=>__ev('Object.assign(EPB,'+e+');STAGES.filter(s=>s.ch==='+c+').forEach(s=>epBal(s,7))')",[EP,c])
      tm=await pg.evaluate("([s,c,o])=>__ev('('+s+')('+c+','+o+')')",[SETUP,c,PF])
      ref=await pg.evaluate(f"__ev('JSON.stringify(pwTeam({c}))')")
      print('CAP',c,'team',tm,'ref',ref,flush=True)
      for s in STG:
        i=await pg.evaluate(f"__ev('STAGES.findIndex(x=>x.id===\"{c}-{s}\")')")
        for good in ((True,False) if os.environ.get("BOTH") else (True,)):
          r=await pg.evaluate("([i,n,g])=>__trial(i,n,g)",[i,N,good])
          dbg=await pg.evaluate(f"__ev('JSON.stringify([STAGES[{i}].waves.map(w=>w.map(f=>[f.k,f.hp,f.atk,f.cd,f.def,f.weak])),STAGES[{i}].gim])')")
          pass
          w=sum(x['win'] for x in r);mv=[x['moves'] for x in r if x['win']];hp=[x['hp'] for x in r if x['win']]
          par=await pg.evaluate(f"__ev('STAGES[{i}].par')")
          lo=[(x["moves"],x["hp"]) for x in r if not x["win"]]
          print(f"  {c}-{s} {'bravo' if good else 'distr'} vinte {w}/{N} mosse {mv} par {par} vita {hp} perse {lo}",flush=True)
    print(e[:3]);await b.close()
asyncio.run(m())
