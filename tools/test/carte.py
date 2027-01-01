import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
# ogni carta nuova deve stare in una busta: Bestiario, eroine (non ospiti/evento), equipaggiamento (tranne set di eventi a negozio),
# carte della Nave (le reclute dei capitoli bonus fai da te, ch 'K…', per ora restano fuori); e ogni nemico che compare in battaglia deve avere la sua carta nel Bestiario
CHECK=r"""(()=>{const out=[];const EVOK=new Set(['natale','dadi']);
 CARDS.forEach(c=>{if(c.cat==='off'||c.pack.length)return;
  if(c.cat==='best'||c.cat==='ill')out.push(c.id);
  else if(c.cat==='hero'&&c.t==='hero'){const h=HERO[c.hero];if(h&&!h.guest&&!h.ev&&!(typeof h.ch==='string'&&/^K/.test(h.ch))&&c.id.startsWith('h:'))out.push(c.id)}
  else if(c.t==='item'){const it=ITEM[c.item];if(it&&!EVOK.has(it.ev))out.push(c.id)}
  else if(/^(k:|ve:|nv:|vs:)/.test(c.id))out.push(c.id)});
 const noCard=[];for(let c=1;c<=7;c++)[0,1,2,'b'].forEach(k=>{if(EN['nv'+c+'_'+k]&&!CARD['m:nv'+c+'_'+k])noCard.push('nv'+c+'_'+k)});
 return JSON.stringify({senza_busta:out.slice(0,20),n:out.length,bestiario_mancante:noCard,nave:CARDS.filter(c=>c.pack.includes('nave')).length})})()"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  r=await pg.evaluate("c=>__ev(c)",CHECK);print('carte:',r)
  import json;d=json.loads(r)
  if d['n'] or d['bestiario_mancante']:e.append('carte senza busta o nemici senza carta')
  # 31/12/2026: Corona e Immersiva non esistono più; il Desiderio dà carte R+ e oggetti del capitolo
  w=await pg.evaluate("c=>__ev(c)","JSON.stringify([CARDS.filter(c=>/^[xc]:/.test(c.id)).length,[...Array(200)].flatMap(()=>wishPool(60)).filter(x=>x.card&&(x.card.id[0]==='h'&&x.rk<2||x.card.t==='item'&&ITEM[x.card.item].c!==60)).length])")
  if w!='[0,0]':e.append('desiderio o carte vecchie: '+w)
  await pg.evaluate("c=>{__ev(c)}","ensureC().cards['c:brace']=1;ensureC().cards['x:brace']=1;save();window.B0=0");n0=await pg.evaluate("c=>__ev(c)","ensureC().cards['h:brace']||0");await pg.reload();await pg.wait_for_timeout(900)
  n1=await pg.evaluate("c=>__ev(c)","ensureC().cards['c:brace']==null&&ensureC().cards['h:brace']")
  if n1!=n0+9:e.append('rimborso Corona/Immersiva: %s -> %s'%(n0,n1))
  # sprite e illustrazioni: carte diverse; chi aveva lo sprite tiene l'illustrazione, dopo la migrazione vanno per conto loro
  q=await pg.evaluate("c=>__ev(c)","(()=>{const c=ensureC().cards,B=CARDS.filter(x=>x.cat==='best'&&x.il),a=B[30],b=B[40];c[a.id]=2;delete c[b.id];delete c[a.il];delete c[b.il];delete S.ilm;ilMigra();const m=[c[a.il],c[b.il]];grant(b);const s=shopGen().list.filter(o=>o.t==='c');return JSON.stringify([m,!c[b.il],B.length>900,s.filter(o=>CARD[o.id].t==='ill').length,cardFace(a).includes('spr_'),cardFace(CARD[a.il]).includes('ill_')])})()")
  if q!='[[1,null],true,true,3,true,true]':e.append('illustrazioni: '+str(q))
  # bestiario unico: ogni carta una volta sola, prima gli sprite poi le illustrazioni della stessa epoca, dicitura nel nome
  g=await pg.evaluate("c=>__ev(c)","(()=>{const G=albGroups('best').map(g=>g[2]),l=G.flat(),A=CARDS.filter(x=>x.cat==='best'||x.cat==='ill');return JSON.stringify([l.length===A.length&&new Set(l).size===A.length,G.every(g=>g.every((x,i)=>x.cat!=='ill'||g.slice(0,i).some(y=>y.il===x.id)&&g.slice(i).every(y=>y.cat==='ill'))),A.filter(x=>!x.n.endsWith(x.cat==='ill'?' · Illustrazione':/spr_/.test(x.img)?' · In battaglia':' · Illustrazione')).length])})()")
  if g!='[true,true,0]':e.append('bestiario: '+str(g))
  await pg.evaluate("c=>{__ev(c)}","show('team');document.querySelector('.atabs [data-a=best]').click();document.querySelectorAll('#team [data-acc]')[3].click()");g=await pg.evaluate("[document.querySelectorAll('#team .vacc').length,document.querySelectorAll('#team .bcap').length]")
  if g[0]<20 or g[1]<4:e.append('album bestiario: %s'%g)
  print('err',e);await b.close()
asyncio.run(m())
