"""Coppia Sir Bramante + Nausicaa: battute nella storia, fasi, affinità, bonus in squadra, scheda."""
import asyncio,os,sys
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto('file://'+os.path.abspath('build/test.html'));await pg.wait_for_timeout(1000);E=lambda c:pg.evaluate("c=>__ev(c)",c)
    r=await E("""(()=>{window.__NODRAGON=1;const A='bramante',B='nausicaa',o=[];
     o.push(Object.keys(CP_STO).every(k=>STAGES.some(s=>s.id===k)&&[...(CP_STO[k].pre||[]),...(CP_STO[k].post||[])].every(l=>SPK[l[0]]&&l[1])));
     o.push(JSON.stringify(STORY['1-3'].post).includes('Alt! Questo ponte'));o.push(cpLv(A,B)===0&&afHe(A,B)===0);
     S.stars['11-7']=3;o.push(cpLv(B,A)===1&&afHe(A,B)===2);S.stars['18-5']=3;o.push(cpLv(A,B)===2&&afHe(A,B)===3);
     [A,B].forEach(i=>{S.heroes[i].own=1});S.team=[A,B,'brace','nerea'];stage={};TEAM=S.team.map(id=>({id,atk:1000}));afApply();o.push(TEAM.map(u=>u.atk).join()==='1030,1030,1000,1000');
     o.push(HERO.bramante.q.length>3&&/coppia fissa/.test(HERO.nausicaa.bio));stage={arena:'vs'};TEAM.forEach(u=>u.atk=1000);afApply();o.push(TEAM[0].atk===1000);stage=null;TEAM=[];
     const g=afGain([A,B],2,1)[0];o.push(g.sc===3&&afPts(A,B)===40);o.push(afLines(A,B,3).length===5&&afList().length===1);o.push(!stoIf({own:'bramante',v:false})&&stoIf({cp:2}));return o})()""")
    print('coppie',r)
    if not all(r):e.append('coppie')
    await E("show('squad');0");await pg.wait_for_timeout(300)
    if len(sys.argv)>1:
      await E("openHero?openHero('nausicaa'):0;0") if await E("typeof openHero==='function'") else None
      await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/a1.png')
    await E("playDialog(cpStory(COPPIE[0]));0");await pg.wait_for_timeout(300)
    if not await pg.evaluate("document.getElementById('dlg').classList.contains('on')"):e.append('storia')
    if len(sys.argv)>1:await pg.screenshot(path='/tmp/a2.png')
    print('err',e);await b.close()
asyncio.run(m())
