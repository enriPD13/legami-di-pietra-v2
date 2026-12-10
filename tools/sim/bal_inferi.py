import asyncio,os,sys
from playwright.async_api import async_playwright
sys.path.insert(0,'tools/sim')
SETUP=open('tools/sim/bal_capitoli.py').read().split('SETUP=r"""')[1].split('"""')[0]
X=float(sys.argv[1]);D=int(sys.argv[2]);FS=[int(f) for f in sys.argv[3].split(',')];N=int(sys.argv[4])
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
    await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(800)
    await pg.evaluate("s=>__ev(s)",open('tools/sim/sim.js').read())
    await pg.evaluate("([s,c])=>__ev('('+s+')('+c+',0)')",[SETUP,int(X)+1])
    await pg.evaluate("__ev('hellBuild()')")
    print('chance',await pg.evaluate(f"__ev('JSON.stringify([{','.join(str(f) for f in FS)}].map(f=>Math.round(hellChance({D},f)*100)))')"))
    for f in FS:
      i=await pg.evaluate(f"__ev('STAGES.findIndex(s=>s.id===\"hell-{D}-{f}\")')")
      r=await pg.evaluate("([i,n])=>__trial(i,n,true)",[i,N])
      print(f'x={X} d={D} piano {f}: vinte {sum(x["win"] for x in r)}/{N} vita',[x['hp'] for x in r if x['win']],flush=True)
    await b.close()
asyncio.run(m())
