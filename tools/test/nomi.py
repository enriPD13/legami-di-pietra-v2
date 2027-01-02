"""Nomi delle carte: nella scheda e nella carta grande ogni nome (reclute, mondi bonus, varianti) si legge intero, su una, due o al massimo tre righe."""
import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)[:120]))
  await pg.goto(URL);await pg.wait_for_timeout(1000)
  r=await pg.evaluate("c=>__ev(c)","""(()=>{const out=[];const H=document.createElement('div');H.style.cssText='position:fixed;left:0;top:0;width:237px;z-index:99';document.body.append(H);let min=99,w='';
   HEROES.forEach(h=>{H.innerHTML=cardHTML(h,'h',2);const P=H.querySelector('.plate'),B=P.querySelector('b'),s=B.querySelector('span'),c=H.querySelector('.card').getBoundingClientRect(),r=s.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(s);const L=[...g.getClientRects()],rt=Math.max(...L.map(x=>x.right)),f=parseFloat(getComputedStyle(B).fontSize);
    if(rt>c.right-9||new Set(L.map(x=>Math.round(x.top))).size>3)out.push(h.name+' '+Math.round(rt-c.right)+' righe '+L.length);if(f<min){min=f;w=h.name}});H.remove();return JSON.stringify([out,min,w])})()""")
  print(r)
  import json
  q=json.loads(r)
  if q[0]:e.append(q[0][:12])
  if q[1]<9:e.append('troppo piccolo: %s %s'%(q[2],q[1]))
  print('err',e);await b.close()
asyncio.run(m())
