"""Pagina Missione: in ogni capitolo e mondo bonus la mappa sta in una schermata, le tappe sono visibili, non si coprono e sono tutte toccabili; niente «Epoca»/«Filler» nei nomi. iPhone 390 e 375."""
import asyncio,os
from playwright.async_api import async_playwright
CK="""()=>{const R=[],v=document.querySelector('.mapv').getBoundingClientRect(),N=[...document.querySelectorAll('#map .node')].map(n=>[n,n.getBoundingClientRect()]),m=document.getElementById('map');
 if(m.scrollWidth>m.clientWidth+1&&getComputedStyle(m).overflowX!=='hidden')R.push('si trascina');
 const m0=document.querySelector('#map').getBoundingClientRect();if(!document.querySelector('#map .mapf'))R.push('senza cornice');
 N.forEach(([n,r],i)=>{if(r.left<m0.left+14||r.right>m0.right-14||r.top<m0.top+14||r.bottom>m0.bottom-14)R.push('fuori '+(i+1)+' '+[r.left-v.left,v.right-r.right,r.top-v.top,v.bottom-r.bottom].map(Math.round));
  N.slice(i+1).forEach(([q,s],j)=>{const d=Math.hypot(r.x+r.width/2-s.x-s.width/2,r.y+r.height/2-s.y-s.height/2);if(d<(r.width+s.width)/2-3)R.push('coperte '+(i+1)+'/'+(i+j+2)+' '+Math.round(d))})});
 if(/Epoca|Filler/.test(document.getElementById('v-map').textContent))R.push('nome');const h=document.getElementById('maptabs');if(h.scrollWidth>h.clientWidth+1)R.push('titolo largo');return R}"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();e=[]
  for W,H in((390,844),(375,667)):
   g=await b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda x:e.append(str(x)))
   await g.goto('file://'+os.path.abspath('build/test.html'));await g.wait_for_timeout(900)
   ev=lambda c:g.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
   await ev("S.nfxSeen=new Proxy({},{get:()=>1});for(const k in STORY)S.seen[k+'p']=S.seen[k+'o']=1;STAGES.forEach(s=>S.stars[s.id]=3);S.gold=2345678;S.dia=31365;0");await g.evaluate("__show('map')")
   r=await g.evaluate("""()=>[...document.querySelectorAll('header .gold')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth-2||e.getBoundingClientRect().left<document.getElementById('ttl').getBoundingClientRect().right).map(e=>e.textContent)""")
   if r:e.append(f'{W} testata {r}')
   await g.screenshot(path=f'/tmp/mh{W}.png')
   for c in await ev("[...Object.keys(CHAPTERS).map(Number),...Object.keys(BCH)]"):
    await ev(f"mapGo({c if isinstance(c,int) else repr(c)});0");r=await g.evaluate(CK)
    if r:e.append(f'{W} {c}: {r}')
   await ev("mapGo(30);mapIndex();0")
   n=await g.evaluate("document.querySelectorAll('.mxr').length")
   if n!=104:e.append(f'indice {n}')
   await g.close()
  print('missione err',e);await b.close()
asyncio.run(m())
