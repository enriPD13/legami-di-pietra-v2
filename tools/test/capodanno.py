"""Regalo di Capodanno 2027: apertura, premi, scelta interrotta e ripresa, ricordi, una volta sola."""
import asyncio,os,sys
from playwright.async_api import async_playwright
SH=len(sys.argv)>1
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();e=[]
    for k in('eroine','tesoro','armi'):
      pg=await b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda x:e.append(str(x)));E=lambda c:pg.evaluate("c=>__ev(c)",c)
      await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(1000);await E("window.__CAP27=1;window.__NODRAGON=1;0");await pg.evaluate("__show('lobby')");await E("c27Btn();0");await pg.wait_for_timeout(300)
      if SH and k=='eroine':await pg.screenshot(path='/tmp/c0.png')
      d0=await E("dia()");await E("void c27Open();0");await pg.wait_for_timeout(1500)
      if SH and k=='eroine':await pg.screenshot(path='/tmp/c1.png')
      await pg.evaluate("document.getElementById('c27G').click()");await pg.wait_for_timeout(1300)
      if SH and k=='eroine':await pg.screenshot(path='/tmp/c2.png')
      async def until(sel,n=60):
        for _ in range(n):
          if await pg.evaluate("s=>!!document.querySelector(s)",sel):return True
          await pg.evaluate("(()=>{const s=document.querySelector('#dlg.on .skip')||document.querySelector('#dpok');if(s){s.click();return}const k=[...document.querySelectorAll('#pkov button,#pkov a,#pkov .skip')].find(x=>/Salta|Ottimo|Continua|Fine|Chiudi/.test(x.textContent));if(k)k.click();else document.getElementById('pkov').click()})()");await pg.wait_for_timeout(350)
        return False
      async def shot(n):
        if SH and k=='eroine':await pg.wait_for_timeout(900);await pg.screenshot(path=n)
      if SH and k=='eroine':
        await pg.evaluate("document.querySelector('#dlg .skip').click()");await pg.wait_for_timeout(2600);await pg.screenshot(path='/tmp/c3.png')
      if not await until('[data-c]'):e.append('scelta non arrivata');break
      ok=[await E("dia()")-d0==400,await E("arnS().tit.includes(C27_TIT)&&!!spxS().own.y27&&!!schS().own.cap27"),await E("c27On()&&!c27S().ch")]
      await pg.evaluate("k=>document.querySelector('[data-c='+k+']').click()",k);await shot('/tmp/c4.png')
      await pg.evaluate("document.getElementById('c27Ok').click()");await pg.wait_for_timeout(400)
      if not await until('#c27U'):e.append('ricordi non arrivati '+k);break
      await pg.evaluate("document.getElementById('c27U').click()");await shot('/tmp/c5.png')
      ok+=[await E("S.spx.cf==='y27'&&schS().bg==='cap27'&&pfS().motto===C27_TIT"),await E("c27S().ch")==k,await E("cosHas(HERO.bramante,'g')&&cosHas(HERO.nausicaa,'g')&&c27S().co===1")];await pg.evaluate("document.getElementById('c27X').click()");await pg.wait_for_timeout(200)
      ok+=[await E("!c27On()&&!document.getElementById('c27Btn')")];print('capodanno',k,ok)
      if not all(ok):e.append(k)
      await pg.close()
    pg=await b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda x:e.append(str(x)));E=lambda c:pg.evaluate("c=>__ev(c)",c)
    await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(1000);await E("window.__NODRAGON=1;S.dia=1600;shopTab='dia';show('shop');renderShop();0");await pg.wait_for_timeout(300)
    n=await pg.locator('[data-gala]').count();await pg.locator('[data-gala=nerea]').click();await pg.wait_for_timeout(300)
    await pg.click('#galBuy');await pg.wait_for_timeout(900);r=[n==4,await E("dia()===100&&cosHas(HERO.nerea,'g')&&cosOf(HERO.nerea)==='g'&&/spr_gala_nerea/.test(heroChibi(HERO.nerea))")]
    print('gala in bottega',r)
    if not all(r):e.append('gala')
    print('err',e);await b.close()
asyncio.run(m())
