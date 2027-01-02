"""Arena con accesso fatto e fine spedizione della Nave (finto Firebase): in nessuna pagina un pulsante copre un testo o un altro pulsante, e nessuna scritta esce dal suo pulsante. iPhone 390 e 375."""
import asyncio,os,re
from playwright.async_api import async_playwright
Q=os.path.dirname(os.path.abspath(__file__));URL='file://'+os.path.join(Q,'../../build/test.html')
MOCK=re.search(r'MOCK=r"""(.*?)"""',open(os.path.join(Q,'amici.py')).read(),re.S).group(1)
CK=r"""()=>{const R=[],vis=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=='hidden'},ov=(a,b,t)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>t&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>t;
 const root=[...document.querySelectorAll('#modal.on .box,.pkov.on .arw')].filter(vis)[0];if(!root)return['pagina non trovata'];
 const B=[...root.querySelectorAll('button')].filter(vis),foot=b=>!!b.closest('.arf,.arh');
 const T=[];const w=document.createTreeWalker(root,4);let t;while(t=w.nextNode()){if(!t.nodeValue.trim()||!vis(t.parentElement))continue;const g=document.createRange();g.selectNodeContents(t);for(const r of g.getClientRects())T.push([t,r])}
 B.forEach(b=>{const r=b.getBoundingClientRect();T.forEach(([t,q])=>{const inn=b.contains(t);if(inn){if(q.left<r.left-1||q.right>r.right+1)R.push('esce: '+t.nodeValue.trim().slice(0,24))}
   else if(!t.parentElement.contains(b)&&!foot(b)&&!foot(t.parentElement)&&!(t.parentElement.closest('button')||{contains:()=>false}).contains(b)&&ov(r,q,3))R.push('coperto: '+t.nodeValue.trim().slice(0,24)+' da '+b.textContent.trim().slice(0,16))});
  B.forEach(c=>{if(c!==b&&!b.matches('.nvhex')&&!b.contains(c)&&!c.contains(b)&&!foot(b)&&!foot(c)&&ov(r,c.getBoundingClientRect(),3))R.push('pulsanti: '+b.textContent.trim().slice(0,16)+' / '+c.textContent.trim().slice(0,16))})});
 return [...new Set(R)].slice(0,8)}"""
PG={'casa':"arnHome()",'boss':"rdPage()",'vs':"vsPage()",'ff':"ffPage()",'classifiche':"lbPage('vs')",'classifiche boss':"lbPage('raid')",'amici':"frPage()",'premi':"arnPrizes('raid')",'premi ff':"arnPrizes('ff')",'regole':"arnHome();arnRules()",'scheda':"frPage();frView('u1','EnriPD13')"}
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();e=[]
  for W,H in((390,844),(375,667)):
   pg=await b.new_page(viewport={'width':W,'height':H});pg.on('pageerror',lambda x:e.append(str(x)[:120]))
   await pg.goto(URL);await pg.wait_for_timeout(900);await pg.evaluate(MOCK);await pg.evaluate("window.__BOTS=1;window.__NODRAGON=1")
   ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
   await ev("S.nfxSeen=new Proxy({},{get:()=>1});STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3);HEROES.filter(h=>h.start||(h.rc&&h.ch<24)).forEach(h=>{const s=S.heroes[h.id];if(s){s.own=1;s.lv=80}});S.gold=1949801;S.dia=30205;S.pl.lv=98;save();olInit();0")
   await pg.wait_for_timeout(100);await pg.evaluate("__CLMOCK.signIn()");await pg.wait_for_timeout(200)
   await pg.evaluate("c=>__ev(c)","OL.claim('enripd13','u1').then(()=>{S.cloud.nome='EnriPD13';arnS().seen.intro=1;save();return olProfile()}).then(()=>{closeModal();return 1})")
   await pg.evaluate("__DB['amici/u1/richieste/u2']={nome:'Massimiliano99',e:'nerea',lv:133,ts:Date.now()};__DB['amici/u1/lista/u3']={nome:'Gino',e:'aurea',lv:5,ts:Date.now()}")
   for n,c in PG.items():
    await ev("closeModal();0");await ev(c+";0");await pg.wait_for_timeout(900);r=await pg.evaluate(CK)
    if r:e.append(f'{W} {n}: {r}')
    if W==390:await pg.screenshot(path=f'/tmp/sp_{n.replace(" ","_")}.png')
   # la Nave di legno: tutte le stanze e il viaggio
   await ev("closeModal();(()=>{const N=navS();N.sh=12345;N.mat=167;N.mp=12;N.pv=9;N.cap=4;N.lv.scafo=3;S.seen.nvn0=1;N.sp=[{hs:HEROES.filter(h=>h.rc).slice(3,7).map(h=>h.id),d:1,end:Date.now()+5e6,p:.8,ok:1},{hs:['nausicaa'],d:0,end:1,p:.8,ok:1}]})();0")
   for n,c in {'porto':"navPorto()",'moli':"navExp()",'scelta':"navPick(1,[])",'cantiere':"navYard()",'bottega':"navShop()",'taglia':"navTaglia()",'bacheca':"navBach()",'partenza':"navPrep(3,{sc:2,ca:3,st:1})",'mappa':"navMap()",'diario':"navDiario()",'affinita':"afPage()",'guida':"navGuide()",'viaggio':"navS().v=null;navSail(0,{sc:2,ca:1,st:3})",'evento':"navGo('ev')",'mercante':"navGo('mer')",'tesoro':"navGo('tes')",'arrivo':"navEnd(true)"}.items():
    await ev(c+";0");await pg.wait_for_timeout(700);r=await pg.evaluate(CK)
    if await pg.evaluate("!document.querySelector('.pkov.on .nvwd')"):r=(r or[])+['senza legno']
    if r:e.append(f'{W} nave {n}: {r}')
    await pg.screenshot(path=f'/tmp/sn{W}_{n}.png')
   # fine spedizione con nomi lunghi: cuori e nomi dentro il riquadro, pagina che scorre solo in verticale
   await ev("closeModal();['rubina','nausicaa','cromagn','cesare'].forEach(k=>{S.heroes[k].own=1;S.heroes[k].lv=45});const hs=['rubina','nausicaa','cromagn','cesare'],P=[];hs.forEach((a,i)=>hs.slice(i+1).forEach(b=>P.push({a,b,o:0,n:1})));navSpEnd(1,['+12'],hs.map(id=>({id,l0:45,l1:46,up:1,f0:10,f1:40,pc:101})),P);0");await pg.wait_for_timeout(300)
   r=await pg.evaluate("()=>{const R=[];document.querySelectorAll('.afr').forEach(a=>{const q=a.getBoundingClientRect();a.querySelectorAll('*').forEach(x=>{const r=x.getBoundingClientRect();if(r.left<q.left-1||r.right>q.right+1||r.bottom>q.bottom+1)R.push(x.className||x.tagName)})});const b=document.querySelector('.arb');b.scrollLeft=50;if(b.scrollLeft||/auto|scroll/.test(getComputedStyle(b).overflowX))R.push('scorre di lato');if(!document.querySelector('.afr'))R.push('vuota');return[...new Set(R)]}")
   if r:e.append(f'{W} spedizione: {r}')
   await pg.close()
  print('err',e);await b.close()
asyncio.run(m())
