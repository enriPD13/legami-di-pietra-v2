"""Spedizioni della Nave: 4 posti, esperienza, affinità per coppia, ordine e filtri, spedizioni già partite prima dell'aggiornamento."""
import asyncio,os,json
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(700);ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
  ok=lambda c,t:None if c else e.append(t)
  await ev("window.__NODRAGON=1;STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3);HEROES.filter(h=>h.start||(h.rc&&h.ch<26)).forEach((h,i)=>{const s=S.heroes[h.id];s.own=1;s.lv=20+i*7%15;s.exp=0;s.rk=[0,0,0,1,0,0,0,0]});S.pl.lv=50;S.team=['aurea','nerea','brace','silvana'];S.team.forEach(i=>S.heroes[i].lv=36);S.nave=null;show('lobby');window.IDS=HEROES.filter(h=>h.rc&&owned(h)).slice(0,4).map(h=>h.id);0")
  # ordine e filtro
  await ev("navPick(2,[]);0");await pg.click('[data-ord=lv]')
  lv=await pg.evaluate("[...document.querySelectorAll('.nvlv')].map(x=>parseInt(x.textContent.slice(5)))");ok(lv==sorted(lv) and len(lv)>8,'ordine per livello crescente: %s'%lv[:6])
  await pg.click('[data-fil="3"]');ok(await ev("[...document.querySelectorAll('.nvpick [data-h]')].every(b=>HERO[b.dataset.h].cls===3)"),'filtro arcieri');await pg.click('[data-fil="0"]')
  # 4 posti e non 5; partenza
  L=await pg.evaluate("[...document.querySelectorAll('.nvpick [data-h]')].slice(0,5).map(b=>b.dataset.h)")
  for x in L:await pg.click(f'.nvpick [data-h="{x}"]')
  ok(await ev("document.querySelectorAll('.nvsq [data-rm]').length")==4,'4 posti');await pg.click('#nvGoSp');ok(await ev("navS().sp[0].hs.length===4&&navS().sp[0].q>0"),'partenza')
  # rientro: 8 ore riuscite = almeno un livello a chi è sotto la media, e 4 punti a coppia (8 se stessa epoca)
  l0=json.loads(await ev("JSON.stringify(navS().sp[0].hs.map(i=>S.heroes[i].lv))"));await ev("navS().sp[0].end=0;navS().sp[0].ok=1;window.HS=navS().sp[0].hs.slice();navExp();0");await pg.click('[data-get]')
  l1=json.loads(await ev("JSON.stringify(HS.map(i=>S.heroes[i].lv))"));ok(all(y>x for x,y in zip(l0,l1)),'livelli %s %s'%(l0,l1));ok(await ev("Object.keys(navS().af).length===6&&Object.entries(navS().af).every(([k,p])=>{const[a,b]=k.split('|');return p===(afSame(a,b)?AF_T[0]+8:4)})"),'punti affinità')
  # limite della carta: niente esperienza oltre; limite del giocatore: resta in serbo
  ok(await ev("(()=>{const i=HS[0],s=S.heroes[i];s.lv=RCAP[hrk(HERO[i])];s.exp=0;const x=navSpXp([i],2,1,1,0)[0];return s.lv===RCAP[hrk(HERO[i])]&&s.exp===0&&x.max[0]==='A'})()"),'limite della carta')
  # scene a 3 e 5 cuori una volta sola, frammenti
  ok(await ev("(()=>{const[a,b]=HS,k=afK(a,b),f=spxS().fr;navS().af[k]=31;const x=afGain([a,b],2,1)[0],y=afGain([a,b],2,1)[0];return x.sc===3&&y.sc===0&&spxS().fr===f+3&&afLines(a,b,3).length>1})()"),'scena')
  # attacco nei livelli, non nell'Arena
  ok(await ev("(()=>{const[a,b]=HS;navS().af[afK(a,b)]=90;stage={};TEAM=[{id:a,atk:1000},{id:b,atk:1000},{id:'brace',atk:1000}];afApply();const r=TEAM.map(u=>u.atk).join();stage={arena:'raid'};TEAM.forEach(u=>u.atk=1000);afApply();const q=TEAM[0].atk;stage=null;TEAM=[];return r+':'+q})()")=='1050,1050,1000:1000','attacco')
  # spedizione partita con la versione di prima (senza q e af, 1 sola eroina)
  await ev("navS().sp=[{h:HS[1],d:0,end:0},{hs:HS.slice(1,3),d:1,end:0,p:.5,lm:1,ok:0}];navExp();0");await pg.click('[data-get="1"]');await ev("navExp();0");await pg.click('[data-get="0"]');ok(await ev("navS().sp.length===0"),'spedizioni di prima')
  await ev("afPage();0");ok(await ev("document.querySelectorAll('.afcd').length>=6"),'pagina Affinità');await ev("S.team=[HS[0],HS[1],'brace','nerea'];$('pkov').classList.remove('on');gTab='abil';show('squad');0");ok('Affinità con' in await pg.locator('#squad').inner_text(),'Squadra › Abilità')
  print('err',e);await b.close()
asyncio.run(m())
