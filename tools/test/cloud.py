"""Online (cloud.js, prefisso ol) con un finto Firebase in memoria: accesso, nome, salvataggio, scelta tra due salvataggi, classifiche, eliminazione."""
import asyncio,os,json
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
MOCK=r"""(()=>{const db={},U={cb:null,u:null};window.__DB=db;
 window.__CLMOCK={onUser:cb=>{U.cb=cb;cb(U.u)},signIn:async()=>{U.u={uid:'u1'};U.cb(U.u)},signOut:async()=>{U.u=null;U.cb(null)},delUser:async()=>{U.u=null;U.cb(null)},
  get:async p=>db[p]?JSON.parse(JSON.stringify(db[p])):null,set:async(p,d)=>{db[p]={...d,ts:Date.now()}},del:async p=>{delete db[p]},
  claim:async(n,uid,old)=>{if(db['nomi/'+n]&&db['nomi/'+n].uid!==uid)throw new Error('preso');db['nomi/'+n]={uid};if(old&&old!==n)delete db['nomi/'+old]},
  top:async(tab,n)=>Object.entries(db).filter(([k])=>k.startsWith('classifiche/'+tab+'/voci/')).map(([k,v])=>({uid:k.split('/').pop(),...v})).sort((a,b)=>b.score-a.score).slice(0,n),
  rank:async(tab,s)=>Object.entries(db).filter(([k,v])=>k.startsWith('classifiche/'+tab+'/voci/')&&v.score>s).length+1}})()"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900);await pg.evaluate(MOCK)
  ev=lambda c:pg.evaluate("c=>__ev(c)",c)
  # un altro giocatore in classifica
  await pg.evaluate("__DB['classifiche/storia/voci/u9']={nome:'Rivale',score:500000,v:'Capitolo 5'}")
  await ev("for(let c=1;c<=5;c++)STAGES.filter(s=>s.ch===c).forEach(s=>S.stars[s.id]=3);plS().lv=12;save();0")
  await ev("plOpen();0");await pg.wait_for_timeout(200);await pg.evaluate("document.querySelector('.olbox,.clbox')&&document.querySelector('.clbox').scrollIntoView()");await pg.screenshot(path='/tmp/cl1.png');print('pulsante:',await pg.locator('#olIn').count())
  await ev("olInit();0");await pg.wait_for_timeout(100);await pg.click('#olIn');await pg.wait_for_timeout(300)
  await pg.fill('#olN','Enrico');await pg.click('#olNo');await pg.wait_for_timeout(500)
  db=json.loads(await pg.evaluate("JSON.stringify(Object.keys(__DB))"));print('db:',sorted(db))
  if 'salvataggi/u1' not in db or 'profili/u1' not in db or 'nomi/enrico' not in db:e.append('salvataggio/profilo/nome mancanti')
  # classifiche
  await ev("olBoards('storia');0");await pg.wait_for_timeout(500)
  await pg.screenshot(path='/tmp/cl2.png');rows=await pg.locator('.clrow').all_inner_texts();print('classifica:',rows)
  if len(rows)<2:e.append('classifica vuota')
  # finestra chiusa mentre la classifica carica: nessun errore
  await pg.evaluate("__CLMOCK.top0=__CLMOCK.top;__CLMOCK.top=async(t,n)=>{await new Promise(r=>setTimeout(r,300));return __CLMOCK.top0(t,n)}")
  await ev("olBoards('livello');closeModal();0");await pg.wait_for_timeout(600);await pg.evaluate("__CLMOCK.top=__CLMOCK.top0")
  # salvataggio diverso nel cloud (da altro dispositivo) + modifica locale -> scelta
  await pg.evaluate("(()=>{const c=JSON.parse(__DB['salvataggi/u1'].data);c.cloud.up=Date.now()+5000;c.gold=123456789;__DB['salvataggi/u1'].data=JSON.stringify(c);__DB['salvataggi/u1'].ch=9})()")
  await ev("closeModal();S.gold=1;save();olOnUser();0");await pg.wait_for_timeout(400)
  print('scelta:',await pg.locator('#olC').count())
  if not await pg.locator('#olC').count():e.append('manca la scelta tra i salvataggi')
  await pg.click('#olL');await pg.wait_for_timeout(400)
  g=await pg.evaluate("JSON.parse(__DB['salvataggi/u1'].data).gold");print('oro nel cloud dopo «telefono»:',g)
  if g!=1:e.append('il cloud non ha preso il salvataggio del telefono')
  # nome già preso
  await pg.evaluate("__DB['nomi/rivale']={uid:'u9'}");await ev("olName();0");await pg.fill('#olN','Rivale');await pg.click('#olNo');await pg.wait_for_timeout(300)
  print('nome preso:',await pg.inner_text('#olNe'))
  # eliminazione
  await ev("closeModal();olDelete();0");await pg.wait_for_timeout(500)
  left=[k for k in json.loads(await pg.evaluate("JSON.stringify(Object.keys(__DB))")) if 'u1' in k or k=='nomi/enrico'];print('resti:',left)
  if left:e.append('dati non eliminati')
  print('err',e);await b.close()
asyncio.run(m())
