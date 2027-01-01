# Livello Collezione (il grande album): caselle, pagine, riscatto, Gran premio, titoli, arrivo dopo un'evoluzione
import asyncio,os
from playwright.async_api import async_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':375,'height':667});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto(U);await pg.wait_for_timeout(800);ev=lambda c:pg.evaluate("c=>__ev(c)",c)
    def ok(c,t):
      if not c:e.append(t)
    async def fine():# festa, poi eventuali carte
      for _ in range(40):
        if await pg.locator('.lcw').count() and not await pg.locator('.lcpt').count():return
        await ev("(()=>{const s=document.getElementById('crskip');if(s)s.click();else if(document.querySelector('.crv'))$('pkov').click()})();0");await pg.wait_for_timeout(250)
    await ev("window.__NODAILY=1;show('lobby');S.cl={xp:12,got:0};S.dia=0;void openCL()");await pg.wait_for_timeout(300)
    ok(await ev("[...document.querySelectorAll('.lcs')].map(b=>['ready','next','lock','done'].find(k=>b.classList.contains(k))[0]).join('')")=='rrllllll','stati delle caselle')
    ok(await pg.locator('#lcL').is_disabled() and await ev("document.querySelector('.lcw .arb').scrollWidth<=document.querySelector('.lcw .arb').clientWidth"),'prima pagina')
    g=await ev("S.gold");await pg.click('.lcs[data-m="1"]');await fine();ok(await ev("S.cl.got")==1 and await ev("S.gold")>g,'un premio solo')
    await ev("S.cl={xp:41,got:5};document.getElementById('clx').click();void openCL()");await pg.wait_for_timeout(200);n=await ev("S.inv.length");j=await ev("bagN()")
    await pg.click('#clall');await fine();ok(await ev("S.cl.got")==8 and await ev("S.dia")>=100 and await ev("bagN()")==j+1 and await ev("S.inv.length")>n,'Gran premio')
    ok(await ev("S.arn.tit.includes('Apprendista dell\\'Album')&&pfMotti().includes('Apprendista dell\\'Album')"),'titolo')
    await pg.wait_for_timeout(500);await pg.click('#lcR');await pg.wait_for_timeout(450);ok('Pagina 2' in await pg.inner_text('.lcnav'),'volta pagina')
    await pg.click('#clx');ok(not await ev("$('pkov').classList.contains('on')"),'chiusura')
    await ev("void clGain(3)");await pg.wait_for_timeout(1800);ok(await pg.inner_text('#cllv')==str(await ev("S.cl.xp")),'livelli dopo un\'evoluzione');await pg.click('#clx')
    await ev("S.cl={xp:5200,got:1039};void openCL()");await pg.wait_for_timeout(200);ok(await ev("S.arn.tit.includes('Collezione Eterna')"),'titoli arretrati')
    print('err',e[:8]);await b.close()
asyncio.run(m())
