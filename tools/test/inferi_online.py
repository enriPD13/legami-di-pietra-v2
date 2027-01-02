"""Classifiche e premi degli Inferi con un finto Firebase: squadra bloccata, danni, tempo e mosse registrati, nove tabelle, pagine, premi del lunedì (una difficoltà per classifica), giocatori simulati."""
import asyncio,os,json
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
MOCK=r"""(()=>{const db={},U={cb:null,u:null};window.__DB=db;const kids=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));const id=k=>k.split('/').pop();
 window.__CLMOCK={onUser:cb=>{U.cb=cb;cb(U.u)},signIn:async()=>{U.u={uid:'u1'};U.cb(U.u)},signOut:async()=>{},delUser:async()=>{},
  get:async p=>db[p]?JSON.parse(JSON.stringify(db[p])):null,set:async(p,d)=>{if(window.__DENY)throw{code:'permission-denied'};db[p]={...d,ts:Date.now()}},del:async p=>{delete db[p]},claim:async(n,uid)=>{db['nomi/'+n]={uid}},
  top:async(t,n)=>kids('classifiche/'+t+'/voci').map(([k,v])=>({uid:id(k),...v})).sort((a,b)=>b.score-a.score).slice(0,n),
  rank:async(t,s)=>kids('classifiche/'+t+'/voci').filter(([k,v])=>v.score>s).length+1,
  agg:async t=>{const L=kids('classifiche/'+t+'/voci');return{n:L.length,s:L.reduce((a,[k,v])=>a+v.score,0)}},
  near:async p=>kids(p).map(([k,v])=>({uid:id(k),...v})),list:async p=>kids(p).map(([k,v])=>({id:id(k),...v}))}})()"""
WIDE="(()=>{const R=[],a=document.querySelector('#pkov .arb');if(a.scrollWidth>a.clientWidth+1&&getComputedStyle(a).overflowX!=='hidden')R.push('largo');document.querySelectorAll('.lbt b,.hbbs b,.hbbs small,.hbst b,.hbrk span').forEach(b=>{const r=b.getBoundingClientRect(),p=b.parentElement.getBoundingClientRect();if(r.width&&(r.left<p.left-1||r.right>p.right+1||b.scrollWidth>b.clientWidth+2&&getComputedStyle(b).display!=='inline'))R.push('esce '+b.textContent)});return R})()"
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();e=[]
  for W,H in((390,844),(375,667)):
   pg=await b.new_page(viewport={'width':W,'height':H});pg.on('pageerror',lambda x:e.append(str(x)[:300]))
   await pg.goto(URL);await pg.wait_for_timeout(900);await pg.evaluate(MOCK)
   ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
   async def ok(t,c):
    r=await ev(c)
    if r is not True:e.append(f'{W} {t}: {r}')
   async def wide(t):
    r=await pg.evaluate(WIDE)
    if r:e.append(f'{W} {t} {r}')
   J=lambda n:pg.screenshot(path=f'/tmp/hb_{n}_{W}.png')
   await ev("window.__BOTS=1;S.nfxSeen=new Proxy({},{get:()=>1});for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3);HEROES.filter(h=>h.start||h.rc&&h.ch<24).forEach(h=>{const s=S.heroes[h.id];if(s){s.own=1;s.lv=60;s.rk=[0,0,0,0,1,0,0,0]}});S.inf={intro:1,w:hellWeek(),hard:1,cards:{caronte:1,virgilio:1,dante:1,discesa:1}};S.hellD=0;save();olInit();0")
   await pg.wait_for_timeout(100);await pg.evaluate("__CLMOCK.signIn()");await pg.wait_for_timeout(100);await ev("OL.claim('enrico','u1');S.cloud.nome='Enrico';save();olProfile();closeModal();0")
   await ev("openHell();0");await pg.wait_for_timeout(300);await ok('pulsanti',"document.querySelectorAll('.hbbs button').length===3");await wide('home')
   await pg.click('#hGo');await pg.wait_for_timeout(400)
   await ok('squadra salvata',"HR.tm.join()===S.team.join()&&HR.mv===0&&team.max>0");await ev("window.M0=team.max;window.T0=S.team.slice();0")
   await ev("(async()=>{hitFoe(alive()[0],500,'fire');HR.mv=7;HR.ms=23450;finish(true,false)})();0");await pg.wait_for_timeout(300);await ok('danni',"HR.dan>=500&&HR.cl.mv===7&&!!document.querySelector('.hbst')");await wide('vittoria');await J('win')
   # squadra ed equipaggiamento cambiati in pausa: in battaglia restano quelli della partenza
   await ev("S.team=S.team.slice().reverse();S.team[0]=HEROES.find(h=>owned(h)&&!S.team.includes(h.id)).id;HR.tm.forEach(id=>S.heroes[id].eq=Array(8).fill(null));hellNext();0");await pg.wait_for_timeout(400)
   await ok('squadra bloccata',"TEAM.map(u=>u.id).join()===T0.join()&&team.max===M0&&HR.tm.every(id=>S.heroes[id].eq.every(x=>x==null))")
   await ev("show('lobby');infPage();0");await pg.wait_for_timeout(200);await J('pausa');await wide('pausa');await ev("hellNext();0");await pg.wait_for_timeout(300)
   await ev("HR.mv=20;HR.ms=61234;finish(false,false);0");await pg.wait_for_timeout(500)
   await ok('registrato',"hbS().n[0]===1&&hbS().idan[0]>=500&&hbF('ivel',hbS().ivel[0])===1&&hbN('ivel',hbS().ivel[0])===23450&&hbN('iast',hbS().iast[0])===7")
   await ok('inviato',"HB_K.every(k=>__DB['classifiche/'+hbTab(k,hellWeek(),0)+'/voci/u1'])&&Object.keys(S.arn.pend).length===0");await ok('posizioni',"document.querySelectorAll('#hbRk b').length===3");await wide('sconfitta');await J('lose')
   # settimana piena di simulati: le pagine
   await ev("show('lobby');infPage();0");await pg.wait_for_timeout(200);await J('home')
   for k in('idan','ivel','iast'):
    await ev("infPage();0");await pg.click(f'[data-hb="{k}"]');await pg.wait_for_timeout(350);await ok(k,f"LB.k==='{k}'&&LB.d===0&&!!document.querySelector('.infl .bn,.infl .pdc')&&!!document.querySelector('#lbTo')&&!/undefined|NaN/.test(document.querySelector('.infl').textContent)");await wide(k);await J(k)
   await pg.click('[data-d="2"]');await pg.wait_for_timeout(300);await ok('difficolta',"LB.d===2");await pg.click('#hbPz');await pg.wait_for_timeout(400);await ok('premi',"PZ.d===2&&PZ.k==='iast'&&document.querySelectorAll('.pzd button').length===3&&!/undefined|NaN/.test(document.querySelector('.ar-pz').textContent)");await wide('premi');await J('premi')
   await pg.click('#arBk');await pg.wait_for_timeout(200);await ok('indietro',"arPg==='lb'");await pg.click('#arBk');await pg.wait_for_timeout(200);await ok('home',"arPg==='inf'&&!!document.querySelector('.hbbs')")
   # lunedì: una difficoltà sola per classifica, la più ricca
   await ev("window.__BOTS=0;S.gold=0;{const w=hellWeek()-1;S.inf.lb={w,idan:[9e9,5e9,0],ivel:[0,0,hbVel(10,5e5)],iast:[hbAst(4,40),0,0],n:[2,1,1]}}infPage();0");await ok('premi da ritirare',"hbDue()&&!!document.querySelector('#hbCl')");await pg.click('#hbCl');await pg.wait_for_timeout(1800)
   await ok('conto',"S.inf.lbd.out.map(o=>o.m+o.r+o.sub[0]).join()==='idan1I,ivel1D,iast1F'&&S.inf.lbd.list.find(r=>r.k==='dia').v===950");await J('fine')
   await ev("window.D0=dia();0");await pg.click('#arRit');await pg.wait_for_timeout(2500)
   await ok('consegna',"dia()-D0===950&&S.arn.tit.includes('Flagello degli Inferi')&&S.arn.tit.includes('Volpe di Malebolge')&&spxS().own.cocito===1&&hasCard(CARD['arn:pod-ivel'])&&!S.inf.lbd&&!hbDue()")
   # simulati: numeri sensati a fine settimana
   await ok('simulati coerenti',"(()=>{const w=hellWeek()+1,R=BOTS.flatMap(b=>hbBot(b,w).map(q=>({b,q}))),pw=b=>vsPow(botSnap(b,w)),av=L=>L.reduce((a,x)=>a+x,0)/L.length,D=d=>av(R.filter(x=>x.q.d===d).map(x=>pw(x.b)));return R.length>60&&R.every(x=>botWeek(x.b,w).some(s=>x.q.t-s.t>=0&&x.q.t-s.t<4e6))&&D(0)<D(1)&&D(1)<D(2)&&BOTS.every(b=>{const n=Date.now(),L=hbBot(b,hellWeek()).filter(q=>q.t<=n).map(q=>q.F);return botCard(b).to===Math.max(0,...L)})})()")
   if W==390:print('simulati',await ev("JSON.stringify(HB_K.flatMap(k=>[0,1,2].map(d=>{const L=BOTS.map(b=>hbBot(b,hellWeek()+1).filter(q=>q.d===d)).filter(l=>l.length);const s=L.map(l=>k==='idan'?l.reduce((a,q)=>a+q.dan,0):Math.max(...l.map(q=>q.F?k==='ivel'?hbVel(q.F,q.ms):hbAst(q.F,q.mv):0))).sort((a,b)=>b-a);return[L.length,hbTxt(k,s[0]),hbTxt(k,s[s.length>>1])]})))"))
   await pg.close()
  print('inferi online err',e);await b.close()
asyncio.run(m())
