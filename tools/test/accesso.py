"""Accesso obbligatorio (accesso.js), diario delle partite in tutte le modalità, guida senza emoji, pagina statistiche."""
import asyncio,os,json
from playwright.async_api import async_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
MOCK=r"""(()=>{const db={},U={cb:null,u:null};window.__DB=db;const kids=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));const id=k=>k.split('/').pop();
 window.__CLMOCK={onUser:cb=>{U.cb=cb;cb(U.u)},signIn:async()=>{U.u={uid:'u1'};U.cb(U.u)},signOut:async()=>{},delUser:async()=>{},
  get:async p=>db[p]?JSON.parse(JSON.stringify(db[p])):null,set:async(p,d)=>{if(window.__DENY)throw{code:'permission-denied'};db[p]={...d,ts:Date.now()}},del:async p=>{delete db[p]},claim:async(n,uid)=>{db['nomi/'+n]={uid}},
  top:async(t,n)=>kids('classifiche/'+t+'/voci').map(([k,v])=>({uid:id(k),...v})).sort((a,b)=>b.score-a.score).slice(0,n),
  rank:async(t,s)=>kids('classifiche/'+t+'/voci').filter(([k,v])=>v.score>s).length+1,
  agg:async t=>{const L=kids('classifiche/'+t+'/voci');return{n:L.length,s:L.reduce((a,[k,v])=>a+v.score,0)}},
  find:async(p,k,v)=>kids(p).filter(([_,x])=>x[k]===v).map(([k2,x])=>({...x,id:id(k2)})),near:async p=>kids(p).map(([k,v])=>({uid:id(k),...v})),list:async p=>kids(p).map(([k,v])=>({id:id(k),...v}))}})()"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();cx=await b.new_context(viewport={'width':390,'height':844});e=[];ok=lambda c,t:None if c else e.append(t)
  await cx.add_init_script('window.__GATE=1;'+MOCK);pg=await cx.new_page();pg.on('pageerror',lambda x:e.append(str(x)))
  ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
  await pg.goto('file://'+R+'/build/test.html');await pg.wait_for_timeout(900);await ev("olInit();0");await pg.wait_for_timeout(200)
  ok(await pg.locator('#gate').count()==1 and await pg.locator('#gtIn').count()==1,'blocco senza account');await pg.screenshot(path='/tmp/ac1.png')
  await pg.click('#gtIn');await pg.wait_for_timeout(500);ok(await pg.locator('#gate').count()==1,'blocco finché manca il nome')
  if not await pg.locator('#olN').count():await pg.click('#gtNm')
  await pg.fill('#olN','Enrico');await pg.click('#olNo');await pg.wait_for_timeout(600);ok(await pg.locator('#gate').count()==0,'entrato');ok('dati' in (await pg.locator('#modalBox').inner_text()).lower(),'avviso sui dati')
  await pg.click('#cls');ok(await ev("S.cloud.inf")==1,'avviso letto')
  # chi è già entrato può giocare senza rete
  await pg.wait_for_timeout(200);await pg.reload();await pg.wait_for_timeout(900);ok(await pg.locator('#gate').count()==0,'secondo avvio libero')
  # diario: storia, Arena, abbandono
  d=json.loads(await ev("""(()=>{S.nfxSeen=new Proxy({},{get:()=>1});startStage(0);finish(true,false);const a=diaS().b.slice(-1)[0];$('over').classList.remove('on');for(let c=1;c<=5;c++)STAGES.filter(s=>s.ch===c).forEach(s=>S.stars[s.id]=3);
   arnS();ffStart(0);finish(false,false);const f=diaS().b.slice(-1)[0],n=diaS().b.length;$('over').classList.remove('on');show('lobby');startStage(1);const c=!!diaS().cur;save();return JSON.stringify({a,f,n,c})})()"""));print('diario:',{k:d['a'].get(k) for k in('s','w','du','vr')},{k:d['f'].get(k) for k in('ar','fd','w','du')})
  ok(d['a']['w']==1 and 'du' in d['a'],'diario storia');ok(d['f'].get('ar')=='ff' and d['f']['fd']==0 and d['c'],'diario Arena')
  await pg.wait_for_timeout(200);await pg.reload();await pg.wait_for_timeout(900);ok(await ev("diaS().b.slice(-1)[0].ab===1&&!diaS().cur"),'partita abbandonata')
  await ev("window.dispatchEvent(new ErrorEvent('error',{message:'prova'}));0");ok(await ev("diaS().e[0].m")=='prova','errori')
  # mondo nascosto: sparisce dal gioco, i progressi restano da parte e tornano
  h=json.loads(await ev("""(()=>{const x=S;S.heroes.kweaponxr={lv:22,own:1,eq:[1,null],exp:0};S.stars['Kweaponx-3']=3;ensureC().cards['h:kweaponxr']=2;S.team=['aurea','kweaponxr','brace','silvana'];S.arn.team.raid=['aurea','kweaponxr'];nascS();
   const a=[!S.heroes.kweaponxr,!S.stars['Kweaponx-3'],!S.cs.cards['h:kweaponxr'],S.arn.team.raid.length===1,!BCH.Kweaponx,!CARDS.some(c=>/weaponx/i.test(c.id))],n=NASC.splice(0);nascS();const b=[S.heroes.kweaponxr&&S.heroes.kweaponxr.lv===22,S.stars['Kweaponx-3']===3,S.cs.cards['h:kweaponxr']===2,S.arn.team.raid.length===2,!S.nasc];NASC.push(...n);nascS();S.team=['aurea','nerea','brace','silvana'];save();return JSON.stringify({a,b})})()"""));ok(all(h['a']) and all(h['b']),'mondo nascosto: '+str(h))
  import re as _r;ok(not _r.search(r'(?<!k)weapon ?x|wolverine|sabretooth|madripoor',open(R+'/docs/index.html',encoding='utf-8').read(),_r.I),'nomi protetti nel gioco')
  # Splendore: capitoli senza testi propri, frasi diverse da un capitolo all'altro
  ok(await ev("[...Array(60)].every((_,i)=>wishSay(12+i).length===2&&wishSay(12+i).join()!==wishSay(13+i).join()&&(S.wish={1:1},wishIntro(12+i)!==wishIntro(13+i)))"),'Splendore si ripete');ok(await ev("[...Array(101)].every((_,i)=>DRAGON_WISH[4+i]&&DRAGON_WISH[4+i].length===2)"),'Splendore: capitoli senza frasi')
  _t=0
  # Trama: la scena delle sette stelle si rivede e si torna al capitolo giusto
  await ev("closeModal();S.wish={2:1};show('lobby');openTrama();0");ok(await pg.locator('[data-wi]').count()==1,'Trama: Splendore');await pg.evaluate("document.querySelector('.tram[data-c=\"2\"]').open=true");await pg.click('[data-wi="2"]');await pg.wait_for_timeout(1100)
  while await pg.locator('.divine').count() and _t<9:await pg.click('.divine');await pg.wait_for_timeout(80);_t+=1
  await pg.wait_for_timeout(300);ok(await pg.evaluate("(document.querySelector('.tram[open]')||{dataset:{}}).dataset.c")=='2','Trama: ritorno');await ev("$('pkov').classList.remove('on');0")
  # guida: nessuna immagine rotta
  bad=[]
  for k in await ev("GUIDE.map(g=>g.k)"):
    await ev(f"nfxGuide('{k}');0");await pg.wait_for_timeout(120)
    bad+=await pg.evaluate("[...document.querySelectorAll('#modalBox img')].filter(i=>i.complete&&!i.naturalWidth&&i.loading!=='lazy').map(i=>i.src)")
  fl=await ev("[...new Set(Object.values(GUI_IMG).map(L=>L.map(f=>/\\./.test(f)?f:f+'.webp').find(f=>ARTF.has(f))).filter(Boolean))]");ok(not bad and all(os.path.exists(R+'/docs/img/'+f) for f in fl),'immagini della guida: '+str(bad)[:200])
  # pagina statistiche con dati di esempio
  s=await cx.new_page();s.on('pageerror',lambda x:e.append('stat: '+str(x)));await s.goto('file://'+R+'/docs/statistiche.html?demo');await s.wait_for_timeout(400);ok(await s.locator('table').count()>=8,'statistiche');await s.screenshot(path='/tmp/ac2.png',full_page=True)
  print('err',e);await b.close()
asyncio.run(m())
