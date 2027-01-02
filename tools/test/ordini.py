"""La Nave: i rinforzi si pagano una volta e valgono solo per quel viaggio; gli ordini si consegnano una volta sola e danno il premio promesso; le decorazioni restano nascoste senza immagini."""
import asyncio,os
from playwright.async_api import async_playwright
U='file://'+os.path.abspath('build/test.html')
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();g=await b.new_page(viewport={'width':390,'height':844});er=[];g.on('pageerror',lambda x:er.append(str(x)))
    await g.goto(U);await g.wait_for_timeout(900)
    async def ev(c):return await g.evaluate("c=>__ev(c)",c)
    async def ok(n,c):
      r=await ev(c)
      if r is not True:er.append(f'{n}: {r}')
    await ev("S.nfxSeen=new Proxy({},{get:()=>1});S.seen.nvn0=1;STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3)")
    await ok("costo","navRfCost({sc:3,ca:3,st:3})===90&&navRfCost({})===0")
    await ev("(()=>{const N=navS();N.cap=4;N.mat=50;N.pv=3;N.sh=1000;N.v=null;navPrep(0)})()")
    await g.click('[data-rf=sc][data-d="1"]');await g.click('[data-rf=sc][data-d="1"]');await g.click('[data-rf=ca][data-d="1"]')
    await g.click("#nvGo");await g.wait_for_timeout(300)
    await ok('rinforzi pagati',"navS().mat===28&&navS().pv===2&&navS().v.rf.sc===2&&navS().v.rf.ca===1")
    await ok('scafo rinforzato',"Math.abs(navS().v.hmax-navHmax()*1.2)<1.01||JSON.stringify(navS().v)")
    await ev("(()=>{const N=navS();N.v=null;N.mat=5;navPrep(0)})()")
    await ok('senza materiali',"[...document.querySelectorAll('[data-rf][data-d=\"1\"]')].every(x=>x.disabled)")
    await ev("(()=>{const N=navS();N.mat=500;N.pv=9;N.sh=5000;N.ord2=null;window.__o=null;navBach()})()")
    for i in range(3):
      a=await ev(f"(()=>{{const N=navS(),o=navOrders()[{i}];return [N.mat-(o.need.mat||0),N.pv-(o.need.pv||0),N.sh-(o.need.sh||0)]}})()")
      await g.evaluate(f"()=>{{const x=document.querySelector('[data-or=\"{i}\"]');x.click();x.click()}}")
      for _ in range(12):
        await g.wait_for_timeout(250)
        if await ev(f"!!navOrS().d[{i}]&&!document.querySelector('[data-or=\"{i}\"]')&&!document.querySelector('.crv,.cardrev')"):break
        await g.mouse.click(195,800)
      n=await ev("(()=>{const N=navS();return [N.mat,N.pv,N.sh]})()")
      if a!=n:er.append(f'ordine {i}: attesi {a}, trovati {n}')
      await ev("navBach()")
    await ok('premio finale',"navOrReady()===true&&!!document.getElementById('nvOrB')")
    d=await ev("S.inv.length");await g.evaluate("()=>{const x=document.getElementById('nvOrB');x.click();x.click()}");await g.wait_for_timeout(600)
    if await ev("S.inv.length")!=d+1:er.append('pezzo del set non consegnato una volta')
    await ok('settimana chiusa',"navOrReady()===false&&navOrLeft()===0")
    await ev("navS().ord2.w--");await ok('settimana nuova',"navOrLeft()===3&&navOrS().b===0")
    await ok('decorazioni nascoste',"!navDecoOn()||navDcList().every(navDcHas)")
    print('ordini err',er);await b.close()
asyncio.run(m())
