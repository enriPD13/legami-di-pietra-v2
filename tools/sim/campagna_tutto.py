"""Campagna completa da zero, nel motore vero, con un giocatore automatico che fa «tutto quello che si può»:
storia in ordine (bot attento o distratto), forzieri delle missioni ogni giorno, premi giornalieri, buste, fusioni,
livelli comprati con l'oro, negozio, Casinò (una vittoria ogni 3 giorni a Non t'arrabbiare e alla Scalata, fiches delle missioni
spese nel negozio del Casinò), spedizioni (dal cap. 20), copie degli Inferi una volta a settimana, scelte della storia a caso.
La pagina si ricarica a ogni capitolo (così gli oggetti di evento si aggiornano al capitolo raggiunto, come nel gioco).
Uso: python3 tools/sim/campagna_tutto.py out.json [attento|distratto] [capitolo_finale] [vittorie_al_giorno]"""
import asyncio,json,os,sys,time
from playwright.async_api import async_playwright
OUT=sys.argv[1];GOOD=(sys.argv[2] if len(sys.argv)>2 else 'attento')=='attento';LAST=int(sys.argv[3]) if len(sys.argv)>3 else 104;PERDAY=int(sys.argv[4]) if len(sys.argv)>4 else 14
EXT=r"""
askChoice=(id,ch)=>{const o=ch.opts[Math.random()*ch.opts.length|0],s=stoS();s.f[o.f]=o.v;if(o.set)Object.assign(s.f,o.set);s.done[id]=1;save();return Promise.resolve()};
window.__lastDay=window.__lastDay||0;
async function dayExtra(day){const x=S.simx=S.simx||{fic:0,ntw:0,mlw:0,sped:0,chests:0,lvg:0,shop:0,casino:[]};
 for(const C of QCHEST.slice(0,4)){for(const rw of C.rw())await giveRw(qRw(rw));x.chests++}/* forzieri delle missioni (4 su 5 al giorno) */
 ntFicAdd(25);x.fic+=25;/* missioni speciali del Casinò */
 if(day%3===0&&!window.__NOCAS){try{ntS().g=ntNew();const R=ntFinal(true);for(const rw of R.rws)await giveRw(rw);x.ntw++;x.casino.push(R.lines.join(','))}catch(e){}
  try{mlS().g=mlNew();const R=mlFinal(true);for(const rw of R.rws)await giveRw(rw);x.mlw++;x.casino.push(R.lines.join(','))}catch(e){}}
 if(maxCh()>=20){ntFicAdd(30);x.fic+=30;x.sped++}/* una spedizione al giorno */
 if(day%7===0){cpGive(Math.max(1,Math.round(.08*cpNeed(pwNow()))));}/* Inferi: copie del record settimanale */
 /* negozio del Casinò: compra il pezzo che migliora di più la squadra */
 for(let k=0;k<(window.__NOCAS?0:6);k++){const L=ntShopList().filter(o=>o.id[0]==='i'&&o.c<=ntS().fi);let best=null,bv=0;
  for(const o of L){const it=ITEM[+o.id.slice(1)],sl=slotOf(it);for(const id of S.team){const h=HERO[id],cu=S.heroes[id].eq[sl]&&invItem(S.heroes[id].eq[sl]),g=itemVal({...it,s:0},h)-(cu?itemVal(cu,h):0);if(g>bv){bv=g;best=o}}}
  if(!best)break;ntFicAdd(-best.c);best.go();x.shop++}}
function buyLevels(){const res=S.gold*.3;let did=1,n=0;while(did&&n++<400){did=0;const ids=[...S.team].sort((a,b)=>S.heroes[a].lv-S.heroes[b].lv);for(const id of ids){const h=HERO[id],st=S.heroes[id];if(st.lv>=lvCap(h))continue;const c=lvGold(h);if(S.gold-c<res)continue;S.gold-=c;st.lv++;st.exp=0;S.simx.lvg+=c;did=1;break}}}
window.dayExtra=dayExtra;window.buyLevels=buyLevels;
const MAINS=STAGES.map((s,i)=>[s,i]).filter(([s])=>typeof s.ch==='number'&&!s.world&&!s.hell&&CHAPTERS[s.ch]);
window.__chap=async(c,good)=>{const out=[];S.simx=S.simx||{fic:0,ntw:0,mlw:0,sped:0,chests:0,lvg:0,shop:0,casino:[]};const sc=S.simc||[0,0];__simCnt(sc[0],sc[1]);
 for(const[s,i]of MAINS.filter(([s])=>s.ch===c)){let att=0,res=null,farm=0;
  const st1=async()=>{await __step();const d=__simCnt()[0];if(d>window.__lastDay){window.__lastDay=d;await dayExtra(d)}buyLevels();__autoTeam();__autoEquip()};
  await st1();const pre=__snap();
  while(att<10){if(att)await st1();att++;res=await __fight(i,good);if(res.win)break;if(att%2===0){for(let k=0;k<2;k++){await st1();await __fight(i-1,good);farm++}}}
  out.push({id:s.id,boss:!!s.boss,att,farm,win:res.win,mv:res.moves,par:s.par,hp:Math.round((res.hp||0)*100),stars:S.stars[s.id]||0,
   team:pre.team.map(t=>[t.id,t.lv,hrk(HERO[t.id])]),atk:pre.atk,hpT:pre.hp,gold:S.gold,dia:S.dia||0,fi:(S.nt&&S.nt.fi)||0,inv:S.inv.length,day:__simCnt()[0],
   ref:Object.fromEntries(Object.entries(pwTeam(c)).map(([k,v])=>[k,Math.round(v)])),ev:S.team.reduce((a,id)=>a+S.heroes[id].eq.filter(u=>{const it=u&&invItem(u);return it&&it.ev}).length,0)});
  if(!res.win)break}
 S.simc=__simCnt();save();return out};
"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
  e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  url='file://'+os.path.abspath('build/test.html')
  await pg.goto(url);await pg.wait_for_timeout(600);await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(800)
  await pg.evaluate("__ev('S.team.forEach(id=>S.heroes[id].own=1);save()')")
  log=[];t0=time.time()
  for c in range(1,LAST+1):
   await pg.evaluate(f"window.__perDay={PERDAY};window.__NOCAS={1 if os.environ.get('NOCAS') else 0}")
   await pg.evaluate("s=>__ev(s)",open('tools/sim/sim.js').read());await pg.evaluate("s=>__ev(s)",EXT)
   r=await pg.evaluate("([c,g])=>__chap(c,g)",[c,GOOD]);log+=r
   if r:
    bo=r[-1];print(f"cap {c:>3} g{bo['day']:>3} {'OK ' if bo['win'] else 'BLOCCO'} tent.boss {bo['att']} mosse {bo['mv']}/{bo['par']} vita {bo['hp']}% stelle {[x['stars'] for x in r]} | liv {[t[1] for t in bo['team']]} rango {[t[2] for t in bo['team']]} atk {bo['atk']}/{bo['ref']['atk']} vita {bo['hpT']}/{bo['ref']['hp']} | oro {bo['gold']} dia {bo['dia']} fiches {bo['fi']} zaino {bo['inv']} ev {bo['ev']} | {time.time()-t0:.0f}s",flush=True)
    if not bo['win']:print('si ferma al capitolo',c);break
   json.dump({'log':log,'x':await pg.evaluate("__ev('JSON.stringify(S.simx)')"),'err':e[:5]},open(OUT,'w'))
   await pg.reload();await pg.wait_for_timeout(700)
  print('errori',e[:5]);await b.close()
asyncio.run(m())
