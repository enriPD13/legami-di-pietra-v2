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
   await ev("document.querySelector('[data-om=\"9\"]').click();0");await g.click('#orQ');await ok('easter egg: nessun riferimento',"!/Padova|Signori|astrario|Bilancia|giustizia/.test(document.querySelector('.orw').textContent)&&!NEWS.some(n=>/Padova/.test(n))");await g.click('.gbx [data-x]')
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
  # riquadro del tempo mai tagliato: schermi bassi, tacca e barra, testo piu' alto
  for W,H,pad,fs in((390,664,0,1),(393,852,93,1),(390,844,93,1.15),(430,932,93,1),(375,667,20,1.1),(390,745,40,1),(360,640,0,1)):
   g=await b.new_page(viewport={'width':W,'height':H});await g.goto('file://'+os.path.abspath('build/test.html'));await g.wait_for_timeout(700)
   await g.add_style_tag(content=f".orw{{padding-bottom:{pad}px!important;box-sizing:border-box}}.oin h3{{font-size:{24*fs}px!important}}.oin p{{font-size:{14.5*fs}px!important}}")
   r=await g.evaluate("()=>__ev(`window.__XMAS=1;window.__NTFAST=1;window.__NODRAGON=0;S.nfxSeen=new Proxy({},{get:()=>1});S.tempo={intro:1,st:{natale:xmSeason()},en:{natale:xmSeason()},c:{kairos:1,kronos:1}};openEvents();(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),o=q('.oin'),d=q('.oin>div'),c=q('#orC'),g=q('#orGo');return [d.top>=o.top+6,d.bottom<=o.bottom-6,g.bottom<=innerHeight,c.width>=200,q('#orG').bottom<=o.top+2,Math.round(c.width),Math.round(o.height-d.height)]})()`)")
   if not all(r[:5]):e.append(f'riquadro {W}x{H}+{pad}: {r}')
   else:print('  ',W,H,pad,r[5:])
   await g.close()
  # la lancetta scatta ogni minuto; nessun premio allo scoccare dell'ora, la carta sta nelle buste
  import datetime
  g=await b.new_page(viewport={'width':390,'height':844},timezone_id='Europe/Rome');g.on('pageerror',lambda x:e.append(str(x)[:200]))
  await g.clock.install(time=datetime.datetime(2027,1,2,14,58,30,tzinfo=datetime.timezone.utc));await g.goto('file://'+os.path.abspath('build/test.html'));await g.clock.run_for(900)
  await g.evaluate("()=>{__ev(`window.__NTFAST=1;window.__NODRAGON=1;S.tempo={intro:1,st:{natale:xmSeason()},en:{natale:xmSeason()},c:{}};orPage();0`)}")
  st=lambda:g.evaluate("()=>__ev(`[document.getElementById('orL').style.transform,(ensureC().cards['evt:ora']||0)+CARD['evt:ora'].pack.join()]`)")
  R=[await st()]
  for ms in(60000,60000,3600000):await g.clock.run_for(ms);R.append(await st())
  if R!=[[f'rotate({a}deg)','0valle'] for a in('239.5','239.75','240','255')]:e.append(f'lancetta: {R}')
  await g.close()
  print('orologio err',e);await b.close()
asyncio.run(m())
