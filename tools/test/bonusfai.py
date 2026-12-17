import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
# capitoli bonus fai da te (bonus/<nome>/capitolo.txt): elenco, mappa, dialoghi, recluta, premio finale
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  ks=await pg.evaluate("__ev('JSON.stringify(BONUS_FAI.map(B=>[B.key,B.n,B.lv.length]))')");print('capitoli:',ks)
  if ks=='[]':print('err',e);await b.close();return
  k=await pg.evaluate("__ev('BONUS_FAI[0].key')")
  await pg.evaluate("__ev(\"for(let c=1;c<=20;c++)for(let s=1;s<=7;s++)S.stars[c+'-'+s]=3;0\")")
  await pg.evaluate("__show('lobby')");await pg.wait_for_timeout(300)
  await pg.evaluate("__ev('openGuests()')");await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/bf1.png')
  await pg.click(f'[data-b="{k}"]');await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/bf2.png')
  await pg.evaluate(f"__start(__idx('{k}-1'))");await pg.wait_for_timeout(1000)
  for i in range(2): await pg.mouse.click(195,700);await pg.wait_for_timeout(200)
  await pg.screenshot(path='/tmp/bf3.png')
  rl=await pg.evaluate("__ev('BONUS_FAI[0].rec?BONUS_FAI[0].rec.lvl:0')")
  if rl:
   await pg.evaluate(f"__ev(\"S.seen=new Proxy({{}},{{get:()=>1}});0\")")
   await pg.evaluate(f"__start(__idx('{k}-{rl}'))");await pg.wait_for_timeout(800);await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1500)
   print('recluta:',await pg.evaluate("__ev('owned(HERO[BONUS_FAI[0].rec.id])')"))
  n=await pg.evaluate("__ev('BONUS_FAI[0].lv.length')");d0=await pg.evaluate("__ev('S.dia')")
  await pg.evaluate(f"__ev(\"S.seen=new Proxy({{}},{{get:()=>1}});0\")")
  await pg.evaluate(f"__start(__idx('{k}-{n}'))");await pg.wait_for_timeout(800);await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1500)
  for i in range(4): await pg.mouse.click(195,120);await pg.wait_for_timeout(200)
  await pg.screenshot(path='/tmp/bf4.png');print('diamanti:',d0,'->',await pg.evaluate("__ev('S.dia')"))
  print('err',e);await b.close()
asyncio.run(m())
