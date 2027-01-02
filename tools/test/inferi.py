"""Porta degli Inferi: pagina, scheda dei dieci gironi, cambio di difficoltà, discesa (vittoria, pausa nella voragine, blocchi, ripresa dopo la chiusura, sconfitta con premi, cambio di settimana), porta che si apre e si toglie; nessuna scritta esce dai cerchi. iPhone 390 e 375."""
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
   J=lambda n:g.screenshot(path=f'/tmp/inf_{n}_{W}.png')
   await g.click('#hGo');await g.wait_for_timeout(500);await ok('discesa aperta',"!!HR&&HR.f===1&&stage.hell===1&&getComputedStyle(document.getElementById('retire')).display==='none'")
   await ev("S.gold=1000;team.hp=Math.round(team.max*.5);finish(true,false);0");await g.wait_for_timeout(300);await ok('vittoria senza premi',"S.gold===1000&&hellS(0).best===0&&HR.f===2&&Math.abs(HR.hp-.6)<.01&&document.getElementById('over').classList.contains('infov')&&!!document.querySelector('.inx')");await J('win')
   await g.click('#hNext');await g.wait_for_timeout(700);await ok('pausa nella voragine',"document.querySelector('.icr.now').dataset.cer==='2'&&document.querySelectorAll('.icr.ok').length===1&&document.querySelectorAll('.icr.lk').length===8&&document.getElementById('hGo').textContent.includes('piano 2')");await J('pausa')
   r=await g.evaluate(CK)
   if r:e.append(f'{W} pausa {r}')
   await ev("document.querySelector('[data-hd=\"2\"]').click();hellStartRun();0");await ok('niente cambio né nuova discesa',"HR.d===0&&HR.f===2&&HR.L.length===1&&!!document.querySelector('.icr.now')")
   await ev("infSheet(5);0");await ok('piano chiuso',"!document.querySelector('[data-go]')");await g.click('.ibx [data-x]')
   await g.click('.icr.now');await J('scheda');await g.click('[data-go]');await g.wait_for_timeout(500);await ok('piano 2',"HR.f===2&&stage.hf===2&&HR.in===1&&Math.abs(team.hp/team.max-.6)<.02&&!document.getElementById('over').classList.contains('infov')")
   # chiusura in battaglia: si riprende con la vita che restava, senza nuova energia
   await ev("team.hp=Math.round(team.max*.3);hellKeep();0");await g.reload();await g.wait_for_timeout(900);await ev("window.__NODRAGON=0;openHell();0");await g.wait_for_timeout(200);await ok('ripresa',"HR&&HR.in===1&&Math.abs(HR.hp-.3)<.02&&document.getElementById('hGo').textContent.includes('Riprendi')")
   if await ev("!!document.querySelector('.igate')"):await g.mouse.click(W/2,H/2)
   await g.click('#hGo');await g.wait_for_timeout(500);await ok('vita ripresa',"stage.hf===2&&Math.abs(team.hp/team.max-.3)<.02")
   await ev("finish(true,false);HR.f=3;HR.hp=1;hellNext();0");await g.wait_for_timeout(400);await ev("finish(true,false);0");await ev("hellNext();0");await g.wait_for_timeout(400)
   await ev("finish(false,false);0");await g.wait_for_timeout(300);await ok('sconfitta: premi',"HR===null&&!S.hrun&&S.gold===1000+hellGold(0,1)+hellGold(0,2)+hellGold(0,3)&&hellS(0).best===3&&hellS(0).got[3]===1&&!!document.querySelector('.irec')");await J('lose')
   await g.click('#hOut');await g.wait_for_timeout(200);await ok('uscita',"!document.getElementById('over').classList.contains('infov')")
   # settimana finita a metà discesa: si paga al ritorno, il record nuovo resta a zero
   await ev("HR={f:4,hp:.5,d:1,L:[1,2,3],w:hellWeek()-1};S.gold=0;infPage();0");await ok('settimana finita',"HR===null&&S.gold===hellGold(1,1)+hellGold(1,2)+hellGold(1,3)&&hellS(1).best===0&&S.hell.w===hellWeek()&&document.querySelector('.ibx').textContent.includes('settimana')");await J('tardi');await g.click('.ibx [data-x]')
   await ev("HR={f:2,hp:0,d:1,in:1,L:[1]};infPage();0");await ok('caduti a gioco chiuso',"HR===null&&document.querySelector('.ibx').textContent.includes('caduti')");await g.click('.ibx [data-x]')
   await ev("startStage(0);0");await g.wait_for_timeout(300);await ok('Ritirati altrove',"getComputedStyle(document.getElementById('retire')).display!=='none'")
   await ev("hellBuild();HR={f:10,hp:.5,d:0,L:[1,2,3,4,5,6,7,8,9]};infPage();0");await g.wait_for_timeout(300);await J('fondo');await ev("hellNext();0");await g.wait_for_timeout(400);await ev("finish(true,false);0");await g.wait_for_timeout(300);await ok('fine',"HR===null&&hellS(0).best===10&&document.getElementById('hOut').textContent.includes('stelle')");await g.screenshot(path=f'/tmp/inff{W}.png')
   await g.close()
  print('inferi err',e);await b.close()
asyncio.run(m())
