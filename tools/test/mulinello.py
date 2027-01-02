# La Scalata del Mulinello: simulazione di bilanciamento, Casinò, una partita vinta (Mulinello si unisce alla squadra)
import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  E=lambda c:pg.evaluate('c=>__ev(c)',c)
  await pg.goto(URL);await pg.wait_for_timeout(900)
  print('sim:',await E("(()=>{const w=[0,0,0,0];let t=0;for(let k=0;k<300;k++){const s=mlSim(120);w[s.w<0?3:s.w]++;t+=s.t}return JSON.stringify({w,t:t/300})})()"))
  await E("window.__NTFAST=1;S.ml={l:20,t:Date.now(),dd:dToday(),bn:0,wins:0,g:null,seen:1};casOpen()");await pg.wait_for_timeout(300)
  await pg.evaluate("document.querySelector('#casMl:not(.up)')?.click()");await pg.click('#casMl');await pg.wait_for_timeout(500)
  await E("const g=mlS().g;g.h[0][0].p=58;g.h[0][1].p=60;g.deck.push('n4');mlDraw()")
  await pg.click('#mlDraw');await pg.wait_for_timeout(300);await pg.locator('.mlp.can').first.click()
  for k in range(30):
   await pg.wait_for_timeout(300)
   if await E("!!(S.ml.wins&&S.ml.g)"):break
   await pg.mouse.click(195,420)
   for t in ['Ottimo!','Continua','OK']:
    l=pg.locator('button:visible',has_text=t)
    if await l.count():
     try:await l.first.click(timeout=400)
     except Exception:pass
  r=await E("JSON.stringify([S.ml.wins,owned(HERO.mulinello),!CARD['m:mulinello'],CARD['h:mulinello'].pack])");print('vittoria:',r)
  if not r.startswith('[1,true,true'):e.append('vittoria non registrata')
  bad=await pg.evaluate("__ev(\"HEROES.filter(h=>h.el!==['','fire','water','earth','light'][h.cls]).map(h=>h.id).join()\")")
  if bad:e.append('colore diverso dalla classe: '+bad)
  print('err',e);await b.close()
asyncio.run(m())
