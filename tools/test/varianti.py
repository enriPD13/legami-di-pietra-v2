"""Varianti con indole, abilità e Suprema proprie: tutte diverse dentro la stessa carta; si applicano quando si indossano, in battaglia e nella copia per il VS; tutte le Supreme generate funzionano."""
import asyncio,os,json
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();g=await b.new_page(viewport={'width':390,'height':844});e=[];g.on('pageerror',lambda x:e.append(str(x)[:200]))
  await g.goto('file://'+os.path.abspath('build/test.html'));await g.wait_for_timeout(900);ev=lambda c:g.evaluate('c=>__ev(c)',c)
  def ok(c,t):
   if not c:e.append(t)
  ok(await ev("HEROES.filter(h=>!h.guest).every(h=>{const V=varAll(h),L=Object.values(V),n=L.length+1;return new Set([IND_OF[h.id],...L.map(x=>x.ind)]).size===n&&new Set([h.sk0.id,...L.map(x=>x.sk.id)]).size===n&&VAR_ORD.every(k=>!!V[k]===!!CARD[COS[k].card(h.id)])&&L.every(x=>x.sk.n&&x.sk.cd>=3&&(!x.sup||x.sup.n&&!/undefined|NaN/.test(x.sup.d)))})"),'forme uguali')
  await ev("window.__NODRAGON=1;window.__NOSUPCUT=1;S.nfxSeen=new Proxy({},{get:()=>1});S.dia=9;ensureC().cards['v:brace']=1;S.team=['brace','nerea','silvana','aurea'];Object.assign(S.heroes.brace,{lv:60,cos:''});rkSet(HERO.brace,'h',3,1);0")
  a=json.loads(await ev("JSON.stringify([HERO.brace.sk.id,indOf(HERO.brace).n,stats(HERO.brace).atk,supH(HERO.brace).n])"))
  await ev("S.heroes.brace.cos='v';0");c=json.loads(await ev("JSON.stringify([HERO.brace.sk.id,indOf(HERO.brace).n,stats(HERO.brace).atk,supH(HERO.brace).n])"))
  ok(all(x!=y for x,y in zip(a,c)),f'nessun cambio {a} {c}')
  await ev("openHeroCard('brace','h');0");ok(await ev("document.querySelector('.vrinf').textContent.includes(HERO.brace.sk0.n)&&document.querySelectorAll('.vbtn').length>1"),'confronto nella scheda');await g.screenshot(path='/tmp/var.png');await ev("openHeroCard('brace','v');0");await g.screenshot(path='/tmp/var2.png');await ev("closeModal();0")
  ok(await ev("(()=>{const s=vsClean(JSON.parse(JSON.stringify(vsSnap(S.team))));return s.T[0].vk==='v'&&skH(HERO.brace,'v').id===HERO.brace.sk.id&&skH(HERO.brace,'').id===HERO.brace.sk0.id})()"),'copia VS')
  await g.evaluate("__start(__idx('2-3'))");await g.wait_for_timeout(700)
  ok(await ev("TEAM[0].supOn===true&&TEAM[0].sk.id===HERO.brace.sk.id"),'in battaglia')
  for cl in(1,2,3,4):
   for i in range(6):
    await g.evaluate("c=>{const r=__ev(c);return r}",f"(async()=>{{const u=TEAM.find(x=>x.h.cls==={cl}),M=[...SUP_GEN[{cl}],...SUP_GEN2[{cl}]];foes.forEach(f=>{{f.hp=f.max=9e7}});await supGen(u,M[{i}],u.atk);return 1}})()")
  for s in['exec','legion','aura','guard','heal','tide','hack','arrows','volley','barrage','paint','charm','smoke']:
   await g.evaluate("c=>__ev(c)",f"(async()=>{{const u=TEAM[0];u.sk={{...u.sk,id:'{s}'}};u.cd=0;foes.forEach(f=>f.hp=f.max=9e7);await useSkill(u);return 1}})()")
  print('varianti err',e);await b.close()
asyncio.run(m())
