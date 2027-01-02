"""Eventi, il grande orologio: ruota che si gira col dito e scatta, stati dei mesi (aperto, programmato con ???, in arrivo), ingresso saltabile, pagina interna del Natale, regole. iPhone 390 e 375."""
import asyncio,os,math
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();e=[]
  for W,H in((390,844),(375,667)):
   g=await b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda x:e.append(str(x)[:200]))
   await g.goto('file://'+os.path.abspath('build/test.html'));await g.wait_for_timeout(900)
   ev=lambda c:g.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
   async def ok(t,c):
    r=await ev(c)
    if r is not True:e.append(f'{W} {t}: {r}')
   SEL="[...document.querySelectorAll('.omz')].findIndex(b=>b.classList.contains('sel'))"
   await ev("window.__XMAS=1;window.__NODRAGON=0;S.nfxSeen=new Proxy({},{get:()=>1});S.tempo={intro:1,st:{natale:xmSeason()},en:{natale:xmSeason()},c:{kairos:1,kronos:1}};openEvents();0");await g.wait_for_timeout(200)
   r=await g.evaluate("(()=>{const r=document.querySelector('#orC').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]})()")
   pt=lambda a,q=140:(r[0]+q*r[2]/400*math.sin(math.radians(a)),r[1]-q*r[2]/400*math.cos(math.radians(a)))
   await g.mouse.click(*pt(200));await g.wait_for_timeout(100)
   r=await g.evaluate("(()=>{const r=document.querySelector('#orC').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width]})()")
   await ok('salto',f"evSt(evOf({SEL}))==='on'&&!document.getElementById('orGo').disabled")
   await ok('dentro lo schermo',"document.getElementById('orGo').getBoundingClientRect().bottom<=innerHeight&&document.querySelector('.oin').scrollHeight<=document.querySelector('.oin').clientHeight+1&&document.querySelector('#orG p').getBoundingClientRect().top>=document.querySelector('.orw .arh').getBoundingClientRect().bottom-4")
   s0=await ev(SEL);await g.mouse.click(*pt(90));await g.wait_for_timeout(750);await ok('tocco a destra: +3 mesi',f"{SEL}===({s0}+3)%12&&/In arrivo/.test(document.getElementById('orI').textContent)&&document.getElementById('orGo').disabled")
   # giro col dito: 60 gradi in senso orario = due mesi indietro
   await g.mouse.move(*pt(0));await g.mouse.down()
   for a in range(4,61,4):await g.mouse.move(*pt(a));await g.wait_for_timeout(16)
   await g.wait_for_timeout(150);await g.mouse.up();await g.wait_for_timeout(800);await ok('giro',f"{SEL}===({s0}+1)%12")
   for k in range(12):await ev(f"document.querySelector('[data-om=\"{k}\"]').click();0");await ok(f'mese {k}',f"{SEL}==={k}&&!/undefined|NaN/.test(document.querySelector('.orw').textContent)")
   await ev("document.querySelector('[data-om=\"9\"]').click();0");await ok('Bilancia',"/Bilancia/.test(document.getElementById('orG').textContent)")
   await g.click('#orQ');await g.click('.gbx [data-x]')
   # evento chiuso: programmato, mascherato se mai giocato, col nome se già giocato
   await ev("window.__XMAS=0;S.ev={};orPage();document.querySelector('[data-om=\"11\"]').click();0");await ok('programmato',"document.querySelector('.oin.pr')&&/\\?\\?\\?/.test(document.getElementById('orI').textContent)&&!/Natale|Babbo|Befana/.test(document.querySelector('.orw').textContent)&&document.getElementById('orGo').disabled")
   await ev("xmS().bar=50;orPage();document.querySelector('[data-om=\"11\"]').click();0");await ok('già giocato',"/Natale/.test(document.getElementById('orI').textContent)")
   # pagina interna
   await ev("window.__XMAS=1;const X=xmS();X.bar=430;X.fio=212;X.tk=2;[0,1,2,3].forEach(i=>X.barGot[i]=1);orPage();document.getElementById('orGo').click();0");await g.wait_for_timeout(200)
   await ok('Natale',"document.querySelectorAll('.qvb').length===XM_BAR.length&&document.querySelectorAll('.qvb.ok').length===4&&document.querySelectorAll('.qvd button').length===3&&document.querySelectorAll('.qva button').length===4&&!/undefined|NaN/.test(document.querySelector('.qvw').textContent)")
   await ok('Natale nello schermo',"(()=>{const a=document.querySelector('.qvw .arb'),g=document.getElementById('xmGo').getBoundingClientRect();return a.scrollHeight<=a.clientHeight+2&&g.bottom<=innerHeight})()")
   await g.click('[data-xd="2"]');await ok('difficolta',"xmDsel()===2&&document.querySelector('[data-xd=\"2\"]').getAttribute('aria-selected')==='true'");await g.click('#evQ');await g.click('.gbx [data-x]');await g.click('#evG')
   await g.click('#xmClose');await ok('torna all orologio',"!!document.querySelector('.orw')");await g.click('#evClose');await ok('chiusa',"!document.getElementById('pkov').classList.contains('on')")
   await g.close()
  print('orologio err',e);await b.close()
asyncio.run(m())
