import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
# varianti dalle immagini di riserva: nemici alfa, sfondo dei livelli 4-7, seconda fase del boss, oggetti, costume alternativo
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  await pg.evaluate("__ev(\"S.seen=new Proxy({},{get:()=>1});0\")")
  print('alfa c15:',await pg.evaluate("__ev('JSON.stringify([EN.c15_0v&&EN.c15_0v.n,STAGES.find(s=>s.id===\"15-5\").waves.flat().map(f=>f.k).join(\",\"),STAGES.find(s=>s.id===\"15-5\").bgv||null,STAGES.find(s=>s.id===\"15-2\").bgv||null])')"))
  await pg.evaluate("__start(__idx('15-7'))");await pg.wait_for_timeout(1500)
  await pg.evaluate("__ev(\"wave=stage.waves.length-1;loadWave();0\")");await pg.wait_for_timeout(500)
  r=await pg.evaluate("__ev('(()=>{const f=foes.find(x=>x.boss);const a=f.img;hitFoe(f,Math.ceil(f.hp*0.6),\"fire\");return JSON.stringify([a,f.img,f.ph2,f.hp>0])})()')")
  print('seconda fase:',r);await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/v1.png')
  print('oggetto:',await pg.evaluate("__ev('JSON.stringify([itemImg(20530,0),itemImg(20530,4),itemImg(1,6)])')"))
  # costumi (simulato: file dichiarati presenti): costume alternativo sbloccato a Super rara, carta 'a:' nell'album, 1 copia in più
  await pg.evaluate("__ev(\"ARTF.add('alt_maitreyiCard.jpg');ARTF.add('spr_alt_maitreyi.webp');S.heroes.maitreyi.own=1;addCard({id:'a:maitreyi',t:'hero',r:7,n:'Maitreyi · Costume',hero:'maitreyi',img:'img/alt_maitreyiCard.jpg',pack:[],cat:'cos'});ensureC().cards['h:maitreyi']=1;0\")")
  await pg.evaluate("__ev('openHeroCard(\"maitreyi\")')");await pg.wait_for_timeout(300)
  print('costume bloccato:',await pg.evaluate("__ev('JSON.stringify([cosHas(HERO.maitreyi,\"a\"),!!document.querySelector(\"#modal.on .vers\")])')"))
  await pg.evaluate("__ev('closeModal()')")
  await pg.evaluate("__ev('rkOf=(h,l)=>h.id===\"maitreyi\"?4:0;0')")
  await pg.evaluate("__ev('openHeroCard(\"maitreyi\")')");await pg.wait_for_timeout(300)
  await pg.click('.vbtn[data-v=a]');await pg.wait_for_timeout(200);await pg.click('#setcos');await pg.wait_for_timeout(300)
  print('costume indossato:',await pg.evaluate("__ev('JSON.stringify([S.heroes.maitreyi.cos,ensureC().cards[\"h:maitreyi\"],cosM(HERO.maitreyi),heroArt(HERO.maitreyi),baseArt(HERO.maitreyi),heroChibi(HERO.maitreyi)])')"))
  await pg.screenshot(path='/tmp/v2.png')
  print('err',e)
  await b.close()
asyncio.run(m())
