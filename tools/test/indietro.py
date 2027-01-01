# ogni pagina a tutto schermo deve chiudersi davvero con il tasto in alto a sinistra (la Trama restava visibile, 01/01/2027)
import asyncio,os
from playwright.async_api import async_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
P={'Trama':'openTrama()','Missioni':'openQuests()','Premi':'openDaily()','Livello Collezione':'openCL()','Traguardi':'tgOpen()','Eventi':'openEvents()','Mondi bonus':'openGuests()','Inferi':'openHell()','Natale':'openXmas()','Casinò':'casOpen()','Nave':'navPorto()','Arena':'arnHome()'}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto(U);await pg.wait_for_timeout(800)
    await pg.evaluate("__ev(\"window.__NODAILY=1;STAGES.forEach(s=>{if(typeof s.ch==='number'&&s.ch<12){S.stars[s.id]=3;S.seen[s.id+'p']=1}});S.inf={intro:1};show('lobby');0\")")
    for n,c in P.items():
      await pg.evaluate("c=>__ev(c)",f"try{{infS().intro=1}}catch(x){{}}void({c})");await pg.wait_for_timeout(350)
      for _ in range(12):
        if not await pg.evaluate("!!document.querySelector('#dlg.on')"):break
        await pg.evaluate("document.querySelector('#dlg .skip').click()");await pg.wait_for_timeout(120)
      vis="(()=>{const o=document.getElementById('pkov');return getComputedStyle(o).display!=='none'&&o.innerHTML!==''})()"
      if not await pg.evaluate(vis):
        if n not in('Natale','Nave'):e.append(n+': non si apre')
        continue
      for k in range(3):# alcune pagine tornano prima al loro menu
        x=pg.locator('#pkov .arbk,#pkov .clx,#pkov .tgh .ntclose').first
        if not await x.count():break
        await x.click(timeout=4000);await pg.wait_for_timeout(200)
        if not await pg.evaluate(vis):break
      if await pg.evaluate(vis):e.append(n+': non si chiude')
      await pg.evaluate("__ev(\"closeModal();$('pkov').classList.remove('on');$('pkov').innerHTML='';0\")")
    print('err',e[:8]);await b.close()
asyncio.run(m())
