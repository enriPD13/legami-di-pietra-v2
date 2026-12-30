"""Amici dell'Arena (amici.js) con un finto Firebase: ricerca, richieste, accettazione, scheda, sfondi, simulati."""
import asyncio,os,json
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
MOCK=r"""(()=>{const db={},U={cb:null,u:null};window.__DB=db;const kids=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));const id=k=>k.split('/').pop();
 window.__CLMOCK={onUser:cb=>{U.cb=cb;cb(U.u)},signIn:async()=>{U.u={uid:'u1'};U.cb(U.u)},signOut:async()=>{},delUser:async()=>{},
  get:async p=>db[p]?JSON.parse(JSON.stringify(db[p])):null,set:async(p,d)=>{if(window.__DENY)throw{code:'permission-denied'};db[p]={...d,ts:Date.now()}},del:async p=>{delete db[p]},claim:async(n,uid)=>{db['nomi/'+n]={uid}},
  top:async(t,n)=>kids('classifiche/'+t+'/voci').map(([k,v])=>({uid:id(k),...v})).sort((a,b)=>b.score-a.score).slice(0,n),
  rank:async(t,s)=>kids('classifiche/'+t+'/voci').filter(([k,v])=>v.score>s).length+1,
  agg:async t=>{const L=kids('classifiche/'+t+'/voci');return{n:L.length,s:L.reduce((a,[k,v])=>a+v.score,0)}},
  find:async(p,k,v)=>kids(p).filter(([_,x])=>x[k]===v).map(([k2,x])=>({...x,id:id(k2)})),near:async p=>kids(p).map(([k,v])=>({uid:id(k),...v})),list:async p=>kids(p).map(([k,v])=>({id:id(k),...v}))}})()"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900);await pg.evaluate(MOCK);await pg.evaluate("window.__BOTS=1")
  ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c);aw=lambda c:pg.evaluate("c=>__ev(c)",c)
  ok=lambda c,t:None if c else e.append(t)
  await ev("S.nfxSeen=new Proxy({},{get:()=>1});STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3);HEROES.filter(h=>h.start||(h.rc&&h.ch<24)).forEach(h=>{const s=S.heroes[h.id];if(s){s.own=1;s.lv=40}});S.gold=1e6;save();0")
  await ev("olInit();0");await pg.wait_for_timeout(100);await pg.evaluate("__CLMOCK.signIn()");await pg.wait_for_timeout(200)
  await aw("OL.claim('enrico','u1').then(()=>{S.cloud.nome='Enrico';save();return olProfile()}).then(()=>{closeModal();return 1})")
  sc=json.loads(await pg.evaluate("JSON.stringify(__DB['schede/u1']||null)"));ok(sc and sc['nome']=='Enrico' and len(sc['id'])==16 and len(sc['data'])<5000,'scheda pubblica');print('scheda:',len(sc['data']),'caratteri')
  # un altro giocatore vero: scheda «sporca» che non deve rompere nulla
  await pg.evaluate("""__ev(`(()=>{const d=JSON.parse(__DB['schede/u1'].data);d.mo='<img src=x onerror=alert(1)>';d.bg='boh';d.fr='x"';d.tp.push(['nessuno',9]);__DB['schede/u2']={nome:'Marta',id:pfIdOf('u2').replace(/-/g,''),lv:33,ch:21,data:JSON.stringify(d),ts:Date.now()};__DB['nomi/marta']={uid:'u2'};__DB['nomi/gino']={uid:'u3'};__DB['profili/u3']={nome:'Gino',lv:5,ch:3,eroe:'aurea'}})()`)""")
  ok(await aw("frFind('Marta')")=='u2','cerca per nome');ok(await aw("frFind(pfIdOf('u2'))")=='u2','cerca per ID');ok(await aw("frFind('Nessuno Qui')") is None,'cerca: nessuno')
  bn=await ev("BOTS[7].nome");ok(await aw(f"frFind('{bn}')")=='bot7' and await aw("frFind(pfIdOf('bot7'))")=='bot7','cerca simulato')
  # richiesta inviata, annullata, ricevuta, accettata, rimossa
  ok(await aw("frAsk('u2','Marta')") and await pg.evaluate("!!__DB['amici/u2/richieste/u1']"),'richiesta');ok(not await aw("frAsk('u2','Marta')"),'richiesta doppia');await aw("frCancel('u2')");ok(not await pg.evaluate("!!__DB['amici/u2/richieste/u1']"),'annulla')
  await pg.evaluate("__DB['amici/u1/richieste/u2']={nome:'Marta',e:'nerea',lv:33,ts:Date.now()};__DB['amici/u1/richieste/u3']={nome:'Gino',e:'aurea',lv:5,ts:Date.now()}")
  await aw("frLoad(1)");ok(await ev("FRC.R.length")==2,'ricevute');await ev("arnS().seen.intro=1;arnHome();0");ok(await pg.locator('#arFr.dot').count()==1,'pallino sul pulsante')
  await pg.click('#arFr');await pg.wait_for_timeout(300);ok(await pg.locator('[data-si]').count()==2,'pagina: richieste');await pg.click('[data-si="0"]');await pg.wait_for_timeout(300)
  ok(await pg.evaluate("!!__DB['amici/u1/lista/u2']&&!!__DB['amici/u2/lista/u1']&&!__DB['amici/u1/richieste/u2']"),'accettata');await pg.click('[data-no="0"]');await pg.wait_for_timeout(200);ok(not await pg.evaluate("!!__DB['amici/u1/richieste/u3']"),'rifiutata')
  await pg.click('[data-ft="a"]');await pg.wait_for_timeout(200);ok(await pg.locator('.frl1 .frc').count()==1,'scheda in elenco');await pg.click('.frl1 .frc');await pg.wait_for_timeout(400)
  t=await pg.locator('#modalBox').inner_text();ok('Marta' in t and 'Collezione'.upper() in t.upper() and await pg.locator('#modalBox img[src="x"]').count()==0,'scheda completa');await pg.click('#fD');await pg.click('#fY');await pg.wait_for_timeout(300);ok(not await pg.evaluate("!!__DB['amici/u2/lista/u1']"),'rimossa')
  # giocatore con versione vecchia: solo il profilo
  await aw("frView('u3','Gino')");ok('non ha ancora aggiornato' in await pg.locator('#modalBox').inner_text(),'solo profilo');await ev("closeModal();0")
  # simulati: accettano (in media 7 su 10) solo dopo l'ora prevista
  r=json.loads(await aw("""(async()=>{for(let i=0;i<40;i++)frBotAsk(BOTS[i]);const F=frS(),q=Object.values(F.bot),si=q.filter(x=>x.at).length,min=Math.min(...q.filter(x=>x.at).map(x=>x.at-Date.now()));await frLoad(1);const a=FRC.L.length;q.forEach(x=>{if(x.at)x.at=Date.now()-1});await frLoad(1);const b=FRC.L.length;const cs=BOTS.map(botCard),bad=cs.filter(c=>!c.t.length||!(c.h>=4)||isNaN(c.st)||isNaN(c.al)||!SCH_BG.some(s=>s.k===c.bg)).length;return JSON.stringify({si,ore:min/36e5,a,b,bad,mx:Math.max(...cs.map(c=>c.al))})})()"""));print('simulati:',r)
  ok(20<=r['si']<=36 and r['ore']>.3 and r['a']==0 and r['b']==r['si'] and r['bad']==0,'simulati');ok(r['mx']<=await ev("schAlbum().length"),'album dei simulati')
  # sfondi: acquisto e risultati
  await ev("S.fr.bot={};schPick();0");await pg.click('[data-on="bg:kyoto"]');ok(await ev("S.sch.bg==='valle'"),'prova senza comprare');await pg.click('[data-on="bg:kyoto"]');ok(await ev("S.sch.bg==='kyoto'&&S.gold===920000"),'sfondo comprato');ok(await ev("!schHas(schBg('duelli'))"),'sfondo chiuso');await ev("arnS().wk.vs.w=10;schCheck();0");ok(await ev("schHas(schBg('duelli'))"),'sfondo vinto');await ev("closeModal();0")
  miss=await ev("SCH_BG.map(b=>b.f).join()");d=os.path.join(os.path.dirname(__file__),'../../docs');ok(all(os.path.exists(os.path.join(d,f)) for f in miss.split(',')),'immagini degli sfondi')
  await ev("S.dia=1000;show('shop');shopTab='onl';renderShop();0");await pg.click('[data-on="au:fiamme"]');ok(await ev("dia()===1000&&!S.sch.au"),'aura in prova');await pg.click('[data-on="au:fiamme"]');ok(await ev("dia()===400&&S.sch.au==='fiamme'"),'aura comprata');ok(await ev("JSON.parse(JSON.stringify(schMake())).au==='fiamme'"),'aura nella scheda');ok(await pg.locator('#shop .schb').count()==await ev("SCH_BG.length"),'sfondi in Bottega')
  # riga della classifica: apre la scheda
  await ev("show('lobby');olBoards('vs',0);0");await pg.wait_for_timeout(500);n=await pg.locator('.bn[data-u],.pdc[data-u]').count();ok(n>=3 and await pg.locator('.pdc').count()==3 and await pg.locator('#lbMe').inner_text()!='','pagina classifica')
  if n:await pg.locator('.pdc[data-u]').first.click();await pg.wait_for_timeout(400);ok(await pg.locator('#modalBox .frc.big').count()==1,'classifica: scheda')
  # il risultato di sempre si somma al cambio di settimana
  ok(await ev("(()=>{const A=arnS();A.wk.vs.w=7;const c=arnCar().vw;A.wk.w--;arnS();const d=arnCar().vw;return c===d})()"),'carriera')
  print('err',e);await b.close()
asyncio.run(m())
