import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
# Non t'arrabbiare: pulsante in lobby, dialogo di Rubina, lanci, mosse, avversari, premi finali, lanci dalle missioni
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  await pg.evaluate("__show('lobby')");await pg.wait_for_timeout(400)
  print('pulsante:',await pg.evaluate("!!document.querySelector('[data-side=dadi]')"))
  await pg.click('[data-side=dadi]');await pg.wait_for_timeout(500)
  print('casino:',await pg.evaluate("!!document.querySelector('.casw #casNt')"));await pg.click('.castab[data-t=nt] summary');await pg.wait_for_timeout(200);await pg.click('#casNt');await pg.wait_for_timeout(500)
  for i in range(10): await pg.mouse.click(195,700);await pg.wait_for_timeout(150)
  await pg.screenshot(path='/tmp/d1.png')
  print('partita:',await pg.evaluate("__ev('!!S.nt.g')"),'lanci:',await pg.evaluate("__ev('S.nt.l')"))
  await pg.evaluate("__ev('window.__NTFAST=1;0')")
  # forza un doppio 6 per uscire
  await pg.evaluate("__ev('Math.__r=Math.random;Math.random=()=>.99;0')");await pg.click('#ntRoll');await pg.wait_for_timeout(200);await pg.evaluate("__ev('Math.random=Math.__r;0')")
  await pg.screenshot(path='/tmp/d2.png')
  print('mosse:',await pg.evaluate("__ev('JSON.stringify(ntMoves(S.nt.g))')"))
  await pg.click('[data-die=a]');await pg.wait_for_timeout(100);await pg.click('.ntp.me.can >> nth=0');await pg.wait_for_timeout(400)
  await pg.click('[data-die=b]');await pg.wait_for_timeout(100);await pg.click('.ntp.me.can >> nth=0');await pg.wait_for_timeout(1500)
  for i in range(6): await pg.mouse.click(195,120);await pg.wait_for_timeout(150)
  await pg.screenshot(path='/tmp/d3.png')
  print('pos:',await pg.evaluate("__ev('JSON.stringify(S.nt.g.p)')"),'free',await pg.evaluate("__ev('S.nt.g.free')"))
  # gioca 30 lanci automatici (popup e dialoghi saltati)
  await pg.evaluate("__ev('window.__rp=rwPop;window.__pd=playDialog;window.__cr=cardReveal;rwPop=async()=>{};playDialog=async()=>{};cardReveal=async()=>{};ntShield=async()=>true;0')")
  for t in range(30):
   ok=await pg.evaluate("""__ev('(async()=>{const g=S.nt.g;if(!g)return 0;S.nt.l=Math.max(S.nt.l,5);if(!g.dice)await ntRoll();for(let k=0;k<3&&S.nt.g&&S.nt.g.dice;k++){const m=ntMoves(S.nt.g);if(!m.length)break;m.sort((x,y)=>ntScoreMv(S.nt.g,y)-ntScoreMv(S.nt.g,x));ntSel=m[0].use;await ntTap(m[0].i)}return 1})()')""")
  await pg.evaluate("__ev('rwPop=window.__rp;playDialog=window.__pd;cardReveal=window.__cr;0')")
  await pg.screenshot(path='/tmp/d4.png')
  print('dopo 30:',await pg.evaluate("__ev('JSON.stringify(S.nt.g&&S.nt.g.p)')"))
  # bilanciamento
  print('sim:',await pg.evaluate("""__ev('(()=>{let w=0,b=0,to=0,T=0,h=0;for(let k=0;k<2000;k++){const r=ntSim(60);if(r.w===0){w++;T+=r.t}else if(r.w>0)b++;else{to++;h+=r.h}}return JSON.stringify({vinte:w/20,bot:b/20,tempo:to/20,turniMedi:T/Math.max(1,w),pedineSeTempo:h/Math.max(1,to)})})()')"""))
  # vittoria e premi
  await pg.evaluate("__ev('S.nt.g=ntNew();S.nt.g.p[0]=[40,41,42,39];S.nt.g.dice={a:4,b:1,ua:0,ub:1};S.nt.g.p[1]=[-1,-1,-1,-1];0')")
  await pg.evaluate("__ev('ntDraw()')");await pg.wait_for_timeout(200)
  await pg.evaluate("__ev('ntSel=\"a\";ntTap(3);0')");await pg.wait_for_timeout(800)
  for i in range(12):
   await pg.mouse.click(195,700);await pg.wait_for_timeout(200)
   if await pg.evaluate("!!document.querySelector('#dpok')"): await pg.screenshot(path='/tmp/d5.png');await pg.click('#dpok');await pg.wait_for_timeout(300)
  await pg.screenshot(path='/tmp/d6.png')
  print('vittorie:',await pg.evaluate("__ev('JSON.stringify([S.nt.wins,S.nt.got,owned(HERO.rubina),S.inv.some(x=>x.id===90100)])')"))
  # lanci dai forzieri
  print('forziere:',await pg.evaluate("__ev('JSON.stringify(QCHEST[0].rw().map(qRw).map(r=>r.t))')"))
  await pg.evaluate("__ev('closeModal&&0')");await pg.evaluate("__ev(\"$('pkov').classList.remove('on');0\")")
  await pg.evaluate("__ev('openDadi()')");await pg.wait_for_timeout(300);await pg.click('#ntRules');await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/d7.png')
  print('err',e)
  await b.close()
asyncio.run(m())
