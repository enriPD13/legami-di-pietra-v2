# reclute della storia: boss battuto + 18 stelle nel capitolo, anche raggiunte dopo; chi c'è già resta
import asyncio,os
from playwright.async_api import async_playwright
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)[:120]))
  await pg.goto('file://'+R+'/build/test.html');await pg.wait_for_timeout(1200);ev=lambda c:pg.evaluate("c=>__ev(c)",c)
  r=await ev("""(()=>{const o=[],id=i=>STAGES.findIndex(s=>s.id===i),h=recOf(20),L=STAGES.filter(s=>s.ch===20),B=joinStage(h),st=S.heroes[h.id];
   const run=(sid,n)=>{stage=STAGES[id(sid)];const f=stNow;stNow=()=>n;const r=recruitCheck();stNow=f;S.stars[sid]=Math.max(S.stars[sid]||0,n);return r};
   L.forEach(s=>S.stars[s.id]=s.id===B?0:2);                       // 12 stelle, boss da battere
   o.push(run(L[0].id,3)===null);                                   // 13, boss non battuto: nessun avviso
   let r=run(B,3);o.push(!!r.wait&&!st.own&&/hai 16/.test(r.tx));   // 16
   r=run(L[1].id,3);o.push(!!r.wait&&r.quiet&&!st.own);             // 17
   r=run(L[2].id,3);o.push(!!r.join&&!!st.own);                     // 18: si unisce fuori dal boss
   o.push(run(L[3].id,3)===null);r=run(B,1);o.push(!!r.dup);        // gia' in squadra
   const g=recOf(21);S.heroes[g.id].own=1;stage=STAGES[id('21-1')];recruitCheck();o.push(S.heroes[g.id].own===1);
   const c=recOf(22);STAGES.filter(s=>s.ch===22).forEach(s=>S.stars[s.id]=3);S.stars[joinStage(c)]=0;r=run(joinStage(c),1);o.push(!!r.join); // 19
   o.push(HEROES.filter(recStory).length===100,recOf(1).id==='bramante');
   const q=HEROES.find(h=>h.id==='cesare');[1,2,3,4,5,6].forEach(i=>S.stars['B4-'+i]=2);r=run('B4-7',1);o.push(!!r.join); // mondo bonus: regola di prima
   return JSON.stringify(o)})()""")
  if 'false' in r:e.append(r)
  await ev("STAGES.filter(s=>s.ch<=23).forEach(s=>S.stars[s.id]=S.stars[s.id]||1);show('map');selCh=23;renderMap();0");t=await pg.evaluate("document.querySelector('.chrc')&&document.querySelector('.chrc').textContent")
  if t!='Recluta: 7/18 ★':e.append('mappa '+str(t))
  await pg.screenshot(path='/tmp/rcmap.png');print(r,'err',e);await b.close()
asyncio.run(main())
