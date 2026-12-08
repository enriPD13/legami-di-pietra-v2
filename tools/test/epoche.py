import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  print(await pg.evaluate("__ev(\"JSON.stringify([STAGES[STAGES.findIndex(s=>s.id==='4-1')-1].id,STAGES[STAGES.findIndex(s=>s.id==='5-1')-1].id])\")"))
  await pg.evaluate("__ev(\"for(let c=1;c<=3;c++)for(let j=1;j<=7;j++)S.stars[c+'-'+j]=3;S.sto={f:{villaggio_salutato:true},aff:{},bil:0,done:{}};0\")")
  await pg.evaluate("__show('map')");await pg.wait_for_timeout(500)
  print(await pg.evaluate("document.querySelector('#maptabs').textContent"))
  await pg.screenshot(path='/tmp/e1.png')
  await pg.evaluate("__start(__idx('4-1'))");await pg.wait_for_timeout(900)
  print('4-1 first line:',await pg.evaluate("document.querySelector('#dlg .tx').textContent"))
  await pg.screenshot(path='/tmp/e2.png')
  for i in range(8): await pg.mouse.click(195,700);await pg.wait_for_timeout(200)
  await pg.evaluate("__start(__idx('4-7'))");await pg.wait_for_timeout(700)
  for i in range(8): await pg.mouse.click(195,700);await pg.wait_for_timeout(200)
  await pg.evaluate("void __finish(true)");await pg.wait_for_timeout(1200)
  for i in range(10):
    if await pg.locator('.chopt').count():break
    await pg.mouse.click(195,700);await pg.wait_for_timeout(300)
  await pg.screenshot(path='/tmp/e3.png')
  await pg.click('.chopt[data-i="1"]');await pg.wait_for_timeout(400);await pg.mouse.click(195,700);await pg.wait_for_timeout(1500)
  print(await pg.evaluate("__ev('JSON.stringify(S.sto)')"))
  await pg.evaluate("__ev(\"S.seen={};0\")");await pg.evaluate("__start(__idx('5-1'))");await pg.wait_for_timeout(900)
  print('5-1 first line:',await pg.evaluate("document.querySelector('#dlg .tx').textContent"))
  await pg.evaluate("__ev(\"S.stars['4-7']=3;0\")");await pg.evaluate("__show('lobby')");await pg.wait_for_timeout(300)
  await pg.evaluate("document.querySelector('[data-side=trama]').click()");await pg.wait_for_timeout(300)
  await pg.evaluate("document.querySelectorAll('.tram')[3].open=true;document.querySelectorAll('.tram')[3].scrollIntoView()");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/e4.png')
  print('err',e);await b.close()
asyncio.run(m())
