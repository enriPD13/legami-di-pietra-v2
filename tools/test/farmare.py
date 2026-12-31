"""Ripetizioni: bonus alto se la squadra è indietro, ×1 se è molto avanti; Risveglio oltre il 70 senza NaN."""
import asyncio,os
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(1000);E=lambda c:pg.evaluate("c=>__ev(c)",c)
    r=await E("""(()=>{const st=STAGES.find(x=>x.id==='40-6'),lv=(l,r)=>S.team.forEach(i=>{const s=S.heroes[i];s.lv=l;s.rk=[0,0,0,0,0,0,0,0];s.rk[r]=1});const o=[];
     lv(45,3);o.push(farmF(st)===4);o.push(farmF(STAGES.find(x=>x.id==='1-1'))===1);lv(75,7);o.push(farmF(STAGES.find(x=>x.id==='4-1'))===1);o.push(S.team.every(i=>stats(HERO[i]).atk>0&&stats(HERO[i]).hp>0));return o})()""")
    print('farmare:',r)
    if not all(r):e.append('farmare')
    print('err',e);await b.close()
asyncio.run(m())
