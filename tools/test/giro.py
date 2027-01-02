"""Battaglia, il giro dei mondi: oblò aperti e chiusi, ingresso animato saltabile, biglietti, mondo chiuso, iride che si apre, pulsante che riprende, nomi che non si coprono. iPhone 390 e 375."""
import asyncio,os
from playwright.async_api import async_playwright
CK="""()=>{const R=[],E=[...document.querySelectorAll('.gpo')],W=document.querySelector('.giw').getBoundingClientRect();E.forEach((e,i)=>{const n=e.querySelector('.gpn').getBoundingClientRect();if(n.left<W.left+2||n.right>W.right-2)R.push('nome fuori '+i);
 E.forEach((f,j)=>{if(j===i)return;const a=f.querySelector('.gpr').getBoundingClientRect(),cx=a.left+a.width/2,cy=a.top+a.height/2,x=Math.max(n.left,Math.min(cx,n.right)),y=Math.max(n.top,Math.min(cy,n.bottom));if(Math.hypot(x-cx,y-cy)<a.width/2-12)R.push('nome '+i+' sopra oblo '+j)})});
 const t=document.querySelector('.girw .arh');if(t.scrollWidth>t.clientWidth+1)R.push('testata');return R}"""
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
   # inizio: nessun mondo aperto
   await ev("S.nfxSeen=new Proxy({},{get:()=>1});for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;S.via={intro:1,w:{},d:{},c:{}};openGuests();0");await g.wait_for_timeout(150)
   await ok('a terra',"document.querySelectorAll('.gpo.lk').length===giroKs().length&&document.getElementById('giGo').disabled")
   await ev("window.__NODRAGON=0;STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=46).forEach(s=>S.stars[s.id]=3);STAGES.filter(s=>s.ch==='G').forEach(s=>S.stars[s.id]=3);openGuests();0");await g.wait_for_timeout(200)
   await ok('sale',"giroUp===1");await g.mouse.click(W/2,H*.55);await g.wait_for_timeout(80);await ok('saltata',"giroUp===0&&!document.querySelector('.gbx')&&!!document.querySelector('.giw.arr')")
   r=await g.evaluate(CK)
   if r:e.append(f'{W} {r}')
   await ok('corrente',"giroCur()==='B4'&&document.querySelector('.gpo.now').dataset.gw==='B4'&&document.querySelectorAll('.gps').length===1")
   await g.wait_for_timeout(1700);await ok('iride',"document.querySelectorAll('.gpo.nw.open').length>0&&giroKs().every(k=>!bonusOk(k)||S.via.o[k])")
   for k in await ev("giroKs().filter(bonusOk)"):
    await ev(f"giroTicket('{k}');0");await g.wait_for_timeout(450);await ok('biglietto '+k,"document.querySelectorAll('.tkl span').length===7&&document.querySelectorAll('.tke span').length>=4&&!/undefined|NaN|Infinity/.test(document.querySelector('.tkt').textContent)&&document.querySelector('.tkf').getBoundingClientRect().bottom<=innerHeight");await g.click('.tkt [data-x]');await ok('chiuso',"!document.querySelector('.gbx')")
   await ev("document.querySelector('.gpo.lk').click();0");await ok('mondo chiuso',"!document.querySelector('.gbx')&&/capitolo/.test(document.querySelector('#giG').textContent)")
   await g.click('#giQ');await g.click('.tkt [data-x]')
   await ev("S.via.w=new Proxy({},{get:()=>1,set:()=>true});giroTicket('B5');document.querySelector('[data-go]').click();0");await g.wait_for_timeout(300)
   await ok('mappa',"selCh==='B5'&&document.getElementById('v-map').classList.contains('on')&&S.via.l==='B5'&&!document.getElementById('pkov').classList.contains('on')")
   await g.close()
  print('giro err',e);await b.close()
asyncio.run(m())
