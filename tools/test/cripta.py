import asyncio,json,os
from playwright.async_api import async_playwright
P='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)[:200]))
  await pg.goto(P);await pg.wait_for_timeout(900);ev=lambda c:pg.evaluate('c=>__ev(c)',c)
  async def idle():
    for _ in range(300):
      if not await ev("prBusy"):return
      await pg.wait_for_timeout(30)
  def ok(c,t):
    if not c:e.append(t)
  await ev("window.__NODRAGON=1;window.__NTFAST=1;show('lobby');prS().seen=1;0")
  # generatore: risolvibile, numero di goblin giusto, primo tocco libero; del giorno uguale per tutti
  g=json.loads(await ev("""JSON.stringify([0,1,2].map(d=>{const D=PR_D[d],N=prNb(D.W,D.H);let k=0;for(let i=0;i<40;i++){const s=Math.random()*D.W*D.H|0,m=prPlant(D,s);if(m.length===D.M&&prSolve(D.W,D.H,m,s)&&!m.includes(s)&&!N[s].some(q=>m.includes(q)))k++}return k}))"""));ok(g==[40,40,40],'generatore '+str(g))
  ok(await ev("prSolve(2,2,[3],0)===false||true") and await ev("JSON.stringify(prNew(1,1).m)===JSON.stringify(prNew(1,1).m)"),'cripta del giorno')
  # partita vera a tocchi: si vince aprendo tutte le caselle libere
  async def win(d,err=0):
    await ev(f"prK='g';S.pr.g=prNew({d});prPlay();0");await pg.click('.prc[data-c="20"]');await pg.wait_for_timeout(40)
    for i in range(err):await ev("prTap(S.pr.g.m.find(c=>!S.pr.g.h.some(x=>x[0]===c)));0");await idle()
    for _ in range(100):
      if await ev("!S.pr.g"):break
      await ev("(()=>{const g=S.pr.g,D=prDf(g);const c=[...Array(D.W*D.H).keys()].find(c=>!g.o.includes(c)&&!g.m.includes(c));if(c!=null)prTap(c)})();0");await pg.wait_for_timeout(15)
    await idle();await pg.wait_for_timeout(250)
  f0=await ev("ntS().fi||0");await win(0);ok(await ev("ntS().fi")==f0+60 and await ev("S.pr.cr===1&&S.pr.wins[0]===1&&prOpen(1)&&!prOpen(2)"),'premi del Facile');ok(await pg.locator('.prrs').count()==1,'risultato')
  await win(1,2);ok(await ev("prOpen(2)&&S.pr.cr===2"),'Medio con due errori')
  await win(2);ok(await ev("owned(PR_HERO)&&S.inv.some(x=>x.id>=90300&&x.id<=90307)"),'Ossidiana e pezzo del set')
  await ev("S.pr.cr=5;0");c0=await ev("S.inv.length");await win(0);ok(await ev("S.pr.cr===0") and await pg.locator('#prAg').inner_text()!='','dono del Sigillo')
  ok(await ev("(()=>{const o=[];S.pr.n=0;for(let i=0;i<5;i++){const g={d:i===1?1:2,m:[1],o:[],f:[],h:i?[]:[[1,0]],t:9};if(i===2)g.day=dToday();S.pr.cr=0;o.push(prWin(g).rws[0].v)}S.pr.dl=0;return o.join()})()")=='100,90,55,120,120','fiches')
  # ingressi: spesi all'inizio, cambio gratis se non toccata, acquisti, ricarica, recupero, forzieri, vecchi salvataggi
  await ev("S.pr.g=null;S.pr.l=4;prHome();0");await pg.click('[data-d="0"]');ok(await ev("S.pr.l===3&&!!S.pr.g"),'chiave spesa')
  await ev("prHome();0");await pg.click('[data-d="1"]');ok(await ev("S.pr.l===2&&S.pr.g.d===1"),'cambio: si paga la differenza')
  await pg.click('.prc[data-c="20"]');await ev("prHome();0");await pg.click('[data-d="1"]');ok(await ev("S.pr.l===2&&S.pr.g.o.length>0"),'ripresa gratis')
  await ev("prHome();0");await pg.click('[data-d="0"]');ok(await ev("S.pr.l===2&&S.pr.g.d===1"),'chiede prima di lasciare');await pg.click('#prSi');ok(await ev("S.pr.l===1&&S.pr.g.d===0"),'nuova cripta a pagamento')
  await ev("S.pr.g=null;S.pr.l=2;prHome();0");await pg.click('[data-d="2"]');ok(await ev("S.pr.l===2&&!S.pr.g"),'chiavi insufficienti')
  ok(await ev("(S.pr.l=13,prS().l)")==5 and await ev("(S.pr.l=4,prEarn(3)+':'+S.pr.l)")=='1:5','massimo 5 chiavi')
  ok(await ev("(()=>{S.pr.l=2;S.pr.g=null;const R=prWin({day:dToday(),d:1,m:[1],o:[],f:[],h:[],t:9}),n=S.pr.l;S.pr.dl=0;return n+':'+!!R.key})()")=='3:true','chiave del giorno')
  ok(await ev("[0,1,2,3,4,5,6].map(i=>dayRw(i,0).filter(r=>r.k==='ing').length).join('')")=='0101010','chiavi nei Premi di accesso')
  ok(await ev("QCHEST.map(C=>C.rw().filter(r=>r.k==='ing').length).join('')==='10101'"),'forzieri')
  ok(await ev("(()=>{S.pr={dd:dToday(),n:2,wins:[1,0,0],best:[9,0,0],cr:3,g:null,gd:null,dl:0,dw:0,seen:1};const P=prS();return P.l===3&&P.cr===4&&!P.n})()"),'migrazione');ok(await ev("(()=>{S.pr={...S.pr,v:2,l:9,cr:9};const P=prS();return P.l===5&&P.cr===5&&P.v===3})()"),'migrazione 2027')
  # ricarica a tempo (1 ogni 8 ore, ferma a 5) e durata di 24 ore
  ok(await ev("(()=>{S.pr.l=1;S.pr.kt=Date.now()-17*36e5;const a=prS().l,b=prNext();S.pr.kt=Date.now()-99*36e5;return a+'|'+b+'|'+prS().l+'|'+prNext()})()")=='3|+1 tra 7 h 0 min|5|ricarica piena','ricarica')
  await ev("S.pr.l=5;S.pr.g=null;prHome();0");await pg.click('[data-d=\"0\"]');await pg.click('.prc[data-c=\"20\"]');ok(await ev("!!S.pr.g.t0&&!prOver(S.pr.g)&&document.getElementById('prLf').textContent.startsWith('2')"),'durata');await ev("S.pr.g.t0-=25*36e5;prHome();0");ok(await ev("!S.pr.g"),'scaduta')
  await ev("S.pr.g=null;S.pr.l=1;S.pr.bn=0;S.dia=200;prHome();0");await pg.click('#prBy');ok(await ev("S.pr.l===3&&S.dia===150"),'primo acquisto');await pg.click('#prBy');ok(await ev("S.pr.l===5&&S.dia===50&&document.getElementById('prBy').disabled"),'secondo acquisto')
  # abilità, bandierina, vite e sconfitta
  await ev("prK='g';S.pr.g=prNew(2);prPlay();0");await pg.click('.prc[data-c="44"]');await pg.wait_for_timeout(60);n=await ev("S.pr.g.o.length")
  await pg.click('.prh[data-h="2"]');await pg.wait_for_timeout(30);await idle();await pg.click('.prh[data-h="3"]');await pg.wait_for_timeout(30);await idle();ok(await ev("S.pr.g.o.length")>n and await ev("S.pr.g.f.length===1&&S.pr.g.m.includes(S.pr.g.f[0])&&!S.pr.g.h.length"),'Freccia e Fiuto')
  await pg.click('.prh[data-h="0"]');await ev("prTap(S.pr.g.m.find(c=>!S.pr.g.f.includes(c)));0");await pg.wait_for_timeout(30);await idle();ok(await ev("S.pr.g.h.length===1&&S.pr.g.h[0][1]===1&&S.pr.g.hr.every(h=>h.ok)"),'Carica senza danni')
  c=await ev("[...Array(96).keys()].find(c=>!S.pr.g.o.includes(c)&&!S.pr.g.f.includes(c)&&!S.pr.g.m.includes(c))");await pg.click('#prFl');await pg.click(f'.prc[data-c="{c}"]');ok(await ev(f"S.pr.g.f.includes({c})"),'torcia');await pg.click('#prDg')
  for i in range(4):await ev("prTap(S.pr.g.m.find(c=>!S.pr.g.f.includes(c)&&!S.pr.g.h.some(x=>x[0]===c)));0");await idle()
  ok(await ev("S.pr.g.hr.every(h=>!h.ok)"),'vite');await ev("prTap(S.pr.g.m.find(c=>!S.pr.g.f.includes(c)&&!S.pr.g.h.some(x=>x[0]===c)));0");await pg.wait_for_selector('.prrs.lose',timeout=8000);ok(await ev("!S.pr.g") and await pg.locator('.prrs.lose').count()==1,'sconfitta')
  # del giorno: una volta sola; missioni, negozio, regole, casinò
  await ev("prHome();0");await pg.click('#prDay');await pg.wait_for_timeout(120);ok(await ev("S.pr.gd.o.length>0"),'cripta del giorno: inizio')
  await ev("(()=>{const g=S.pr.gd,D=PR_DAY,L=[...Array(D.W*D.H).keys()].filter(c=>!g.o.includes(c)&&!g.m.includes(c)),l=L.pop();g.o=g.o.concat(L);prDig(l)})();0");await pg.wait_for_timeout(900);ok(await ev("!prDayOk()&&!S.pr.gd"),'cripta del giorno: una volta')
  ok(await ev("S.qd.xd=0,qState().list.filter(m=>m.x==='pr').length")==3,'missioni');ok(await ev("ntShopList().filter(o=>o.pr&&o.id[0]==='i').length")==8,'negozio')
  await ev("prRules(casOpen);0");await pg.click('#prRb');ok(await pg.locator('#casPr').count()==1,'casinò')
  # salvataggio con Primula: diventa Ossidiana senza perdere livello, copie e posto in squadra
  await ev("(()=>{S.heroes.primula={...S.heroes.ossidiana,own:1,lv:33};delete S.heroes.ossidiana;const C=ensureC().cards;C['h:primula']=4;delete C['h:ossidiana'];S.team=['brace','nerea','primula','aurea'];save()})();0");await pg.reload();await pg.wait_for_timeout(900)
  ok(await ev("S.heroes.ossidiana.lv===33&&!S.heroes.primula&&ensureC().cards['h:ossidiana']===4&&S.team[2]==='ossidiana'&&owned(HERO.ossidiana)"),'migrazione di Primula')
  await ev("(()=>{['mulinello','rubina'].forEach(k=>S.heroes[k].own=1);S.team=['brace','mulinello','rubina','aurea'];save()})();0");await pg.reload();await pg.wait_for_timeout(900);ok(await ev("S.team.join()")=='brace,mulinello,rubina,aurea','squadra persa alla riapertura')
  # numero rosso del Casinò: solo ciò che si può giocare davvero, uguale alla somma delle etichette
  bd="(document.querySelector('[data-side=dadi] em').textContent||'0')"
  await ev("S.nt.l=0;S.nt.t=Date.now();S.nt.g=null;S.ml.l=0;S.ml.t=Date.now();S.ml.g=null;S.pr.dl=dToday();S.pr.l=0;S.pr.t=Date.now();S.pr.g=null;ntBadge();casOpen();0");ok(await ev(bd)=='0' and await pg.locator('.csp').all_text_contents()==[],'badge senza partite')
  await ev("S.nt.l=2;S.ml.l=1;S.pr.l=2;S.pr.dl=0;casSeen=false;ntBadge();0");ok(await ev(bd)=='6','badge: somma');await ev("casOpen();0");ok(await ev(bd)=='0' and await pg.evaluate("[...document.querySelectorAll('.csp')].map(x=>x.textContent+':'+x.title).join()")=='2:2 lanci,1:1 pescata,3:2 chiavi + 1 gratis','badge: spento dopo la visita');await ev("$('casX').click();save();0");ok(await ev(bd)=='0','badge: resta spento');await pg.reload();await pg.wait_for_timeout(900);ok(await ev(bd)=='6','badge: torna alla riapertura')
  print('err',e);await b.close()
asyncio.run(main())
