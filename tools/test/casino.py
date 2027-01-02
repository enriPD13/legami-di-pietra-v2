"""Casinò, il tavolo verde: carte distribuite e girate, scelta con tocco, scorrimento e pulsante, gettoni, pile di fiches uguali al saldo, tutto dentro lo schermo."""
import asyncio,os
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();e=[]
  for W,H in((390,844),(375,667),(390,664),(430,932)):
   g=await b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda x:e.append(str(x)[:200]))
   await g.goto('file://'+os.path.abspath('build/test.html'));await g.wait_for_timeout(800)
   ev=lambda c:g.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
   async def ok(t,c):
    r=await ev(c)
    if r is not True:e.append(f'{W}x{H} {t}: {r}')
   UP="[...document.querySelectorAll('.ccd.up')].map(c=>c.id).join()"
   await ev("S.nt={...ntS(),l:2,fi:12340,g:null};mlS().l=1;mlS().t=Date.now();mlS().g=null;prS().l=0;prS().g=prS().gd=null;prS().dl=dToday();prS().t=Date.now();S.seen=new Proxy(S.seen,{get:(t,k)=>t[k]??1});casOpen();0");await g.wait_for_timeout(1500)
   await ok('una sola girata',UP+"==='casNt'&&document.querySelector('#casNt').classList.contains('p0')")
   await ok('gettoni',"[...document.querySelectorAll('.csp')].map(x=>x.textContent).join()==='2,1'")
   await ok('pile = saldo',"['o','v','r'].map(k=>document.querySelectorAll('.csk .k'+k+' i').length).join()==='12,3,4'")
   await ok('dentro lo schermo',"(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),c=q('.ccd.p0'),t=q('#casT');return q('#casGo').bottom<=innerHeight&&c.top>=t.top-2&&c.bottom<=t.bottom+2&&[...document.querySelectorAll('.p1 .ccm,.p2 .ccm')].every(m=>{const r=m.getBoundingClientRect();return r.left>=-4&&r.right<=innerWidth+4})&&q('.csk span:last-child').right<=q('#casShop').left&&q('.csn').bottom<=q('.csr').top+1})()")
   await g.mouse.click(W-20,H*.4);await g.wait_for_timeout(900);await ok('tocco di lato',UP+"==='casMl'&&/Mulinello/.test(document.getElementById('casGo').textContent)&&!!document.querySelector('.csw')")
   await g.mouse.move(W*.7,H*.4);await g.mouse.down();await g.mouse.move(W*.3,H*.4,steps=4);await g.mouse.up();await g.wait_for_timeout(900);await ok('scorrimento',UP+"==='casPr'&&/\\+1 tra/.test(document.getElementById('casI').textContent)&&!!document.querySelector('.csw')")
   await ev("document.getElementById('casPr').click();0");await ok('gioca',"!document.querySelector('.csw')||document.querySelector('#dlg').classList.contains('on')")
   await ev("(()=>{const d=document.querySelector('#dlg');d&&d.classList.remove('on')})();casOpen();0");await g.click('#casR');await ok('regole',"!document.querySelector('.csw')")
   await ev("casOpen();0");await g.click('#casShop');await ok('cassa',"!document.querySelector('.csw')")
   await ev("ntS().fi=0;casOpen();0");await ok('senza fiches',"/Nessuna fiche/.test(document.querySelector('.csk').textContent)&&!/undefined|NaN/.test(document.querySelector('.csw').textContent)");await ev("document.getElementById('casX').click();0");await ok('chiude',"!document.getElementById('pkov').classList.contains('on')");await g.close()
  print('casino err',e);await b.close()
asyncio.run(m())
