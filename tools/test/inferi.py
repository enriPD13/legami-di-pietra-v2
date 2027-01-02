"""Porta degli Inferi: pagina, scheda dei dieci gironi, cambio di difficoltà, corsa (vittoria, discesa, sconfitta), porta che si apre e si toglie; nessuna scritta esce dai cerchi. iPhone 390 e 375."""
import asyncio,os
from playwright.async_api import async_playwright
CK="""()=>{const R=[];document.querySelectorAll('.icr').forEach(b=>{const r=b.getBoundingClientRect(),n=b.querySelector('.icn');if(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2)R.push('testo '+n.textContent.trim());
 const t=document.createRange();t.selectNodeContents(n);const q=t.getBoundingClientRect(),c=b.querySelector('.ich i');if(!b.matches('.coc')&&c&&q.right>c.getBoundingClientRect().left+16)R.push('coperto '+n.textContent.trim())});
 const a=document.querySelector('.infp .arb');if(a.scrollWidth>a.clientWidth+1&&getComputedStyle(a).overflowX!=='hidden')R.push('largo');document.querySelectorAll('.infp button').forEach(b=>{if(b.getBoundingClientRect().height<36)R.push('piccolo '+b.textContent)});
 const h=document.querySelector('.infp .arh');if(h.scrollWidth>h.clientWidth+1)R.push('testata');return R}"""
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
   await ev("window.__NODRAGON=0;S.nfxSeen=new Proxy({},{get:()=>1});for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;STAGES.filter(s=>typeof s.ch==='number'&&s.ch<30).forEach(s=>S.stars[s.id]=3);S.inf={intro:1,w:hellWeek(),hard:1,cards:{caronte:1,virgilio:1,dante:1,discesa:1},cw:{w:hellWeek(),f:{1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1,9:1,10:1}}};S.hellD=0;openHell();0")
   await ok('porta',"!!document.querySelector('.igate')");await g.mouse.click(W/2,H/2);await ok('porta saltata',"!document.querySelector('.igate')&&document.querySelectorAll('.icr').length===10")
   for d in(1,2,0):
    await g.click(f'[data-hd="{d}"]');await g.wait_for_timeout(120);await ok('difficolta',f"hellDsel()==={d}")
    r=await g.evaluate(CK)
    if r:e.append(f'{W} d{d} {r}')
   for f in range(1,11):
    await ev(f"infSheet({f});0");await ok(f'scheda {f}',"document.querySelectorAll('.ien li').length>0&&!/undefined|NaN/.test(document.querySelector('.ibx').textContent)");await g.click('.ibx [data-x]');await ok('chiusa',"!document.querySelector('.ibox')")
   await g.click('#infQ');await g.click('.ibx [data-x]')
   await g.click('#hGo');await g.wait_for_timeout(500);await ok('corsa',"!!HR&&HR.f===1&&stage.hell===1")
   await ev("finish(true,false);0");await g.wait_for_timeout(300);await ok('vittoria',"document.getElementById('over').classList.contains('infov')&&!!document.querySelector('.inx')");await g.click('#hNext');await g.wait_for_timeout(500)
   await ok('discesa',"HR.f===2&&stage.hf===2&&!document.getElementById('over').classList.contains('infov')")
   await ev("finish(false,false);0");await g.wait_for_timeout(300);await ok('sconfitta',"HR===null&&!!document.querySelector('.irec')");await g.click('#hOut');await g.wait_for_timeout(200);await ok('uscita',"!document.getElementById('over').classList.contains('infov')")
   await ev("hellBuild();HR={f:10,hp:.5,d:0};hellGo(10);0");await g.wait_for_timeout(400);await ev("finish(true,false);0");await g.wait_for_timeout(300);await ok('fine',"hellS(0).best===10&&document.getElementById('hOut').textContent.includes('stelle')");await g.screenshot(path=f'/tmp/inff{W}.png')
   await g.close()
  print('inferi err',e);await b.close()
asyncio.run(m())
