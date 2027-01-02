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
   let r=run(B,3);o.push(!!r.wait&&!st.own&&r.n===16);   // 16
   r=run(L[1].id,3);o.push(!!r.wait&&r.quiet&&!st.own);             // 17
   r=run(L[2].id,3);o.push(!!r.join&&!!st.own);                     // 18: si unisce fuori dal boss
   o.push(run(L[3].id,3)===null);r=run(B,1);o.push(!!r.dup);        // gia' in squadra
   const g=recOf(21);S.heroes[g.id].own=1;stage=STAGES[id('21-1')];recruitCheck();o.push(S.heroes[g.id].own===1);
   const c=recOf(22);STAGES.filter(s=>s.ch===22).forEach(s=>S.stars[s.id]=3);S.stars[joinStage(c)]=0;r=run(joinStage(c),1);o.push(!!r.join); // 19
   o.push(HEROES.filter(recStory).length===100,recOf(1).id==='bramante');
   const q=HEROES.find(h=>h.id==='cesare');[1,2,3,4,5,6].forEach(i=>S.stars['B4-'+i]=2);r=run('B4-7',1);o.push(!!r.join); // mondo bonus: regola di prima
   return JSON.stringify(o)})()""")
  if 'false' in r:e.append(r)
  # ogni recluta ha le due battute; chi non si e' unito tace nei capitoli dopo
  r2=await ev("""(()=>{const H=HEROES.filter(recStory),o=[];o.push(H.every(h=>recSay(h,'wait')&&recSay(h,'join')&&SPK[recSay(h,'wait')[0][0]]));
   o.push(Object.keys(RC_VOCI).length===99,H.every(h=>/sfid|stelle|finito il lavoro/i.test(recSay(h,'wait')[0][1])));
   stage=STAGES[STAGES.findIndex(s=>s.id==='31-1')];const g=recOf(30);S.heroes[g.id].own=0;const s=stoS();s.rec=s.rec||{};delete s.rec[g.rid];
   playDialog([[g.rid,'zzz'],['brace','yyy']]);o.push(!/zzz/.test($('dlg').textContent)&&/yyy/.test($('dlg').textContent));$('dlg').onclick();
   s.rec[g.rid]=1;playDialog([[g.rid,'zzz']]);o.push(/zzz/.test($('dlg').textContent));$('dlg').onclick();return JSON.stringify(o)})()""")
  if 'false' in r2:e.append(r2)
  # partita vera: boss del capitolo 25 con poche stelle. Parla la recluta, a fine battaglia nessun numero
  await ev("window.__NODRAGON=1;window.__NOENERGY=1;S.nfxSeen=new Proxy({},{get:()=>1});STAGES.filter(s=>s.ch<=24).forEach(s=>S.stars[s.id]=3);for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;stoS().done=new Proxy({},{get:()=>1});startStage(STAGES.findIndex(s=>s.id===joinStage(recOf(25))));0");await pg.wait_for_timeout(1500)
  await ev("finish(true);0");await pg.wait_for_timeout(700);t=await pg.evaluate("document.getElementById('dlg').textContent");await pg.screenshot(path='/tmp/rcsay.png')
  if 'pollice' not in t:e.append('battuta: '+t[:80])
  await ev("$('dlg').onclick();0");await pg.wait_for_timeout(1500);t=await pg.evaluate("document.getElementById('overIn').textContent")
  if 'Vittoria' not in t or 'Tito' in t:e.append('fine: '+t[:160])
  print(r,r2,'err',e);await b.close()
asyncio.run(main())
