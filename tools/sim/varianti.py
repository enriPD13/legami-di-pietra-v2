"""Equilibrio delle varianti: le stesse squadre (una per classe, stesso livello, senza bonus del costume) giocano lo stesso boss con la carta base e con ogni variante.
Uso: python3 tools/sim/varianti.py livello forza squadre"""
import asyncio,sys,statistics as st
from playwright.async_api import async_playwright
SID,LV,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();R={}
  async def one(k):
   g=await b.new_page();await g.goto('file:///home/claude/legami-di-pietra-v2/build/test.html');await g.wait_for_timeout(700);await g.evaluate("s=>__ev(s)",open('tools/sim/sim.js').read())
   await g.evaluate("k=>__ev(`cosM=()=>1;VFORCE='${k}';HEROES.forEach(h=>{const s=S.heroes[h.id];s.own=1;s.lv=%d;s.eq=[]});1`)"%LV,k)
   r=await g.evaluate("([id,n,k])=>__ev(`(async()=>{const i=STAGES.findIndex(s=>s.id==='${id}'),rn=seeded(77),o=[];for(let t=0;t<${n};t++){S.team=[1,2,3,4].map(c=>{const A=HEROES.filter(h=>h.cls===c&&!h.guest),B=A.filter(h=>CARD[COS['${k}'||'v'].card(h.id)]),L=B.length?B:A;return L[rn()*L.length|0].id});HEROES.forEach(h=>rkSet(h,'h',3,1));o.push(...await __trial(i,2,true))}return o})()`)",[SID,N,k]);R[k]=r;await g.close()
  for a in(['','v'],['a','x'],['k','g']):await asyncio.gather(*[one(k) for k in a])
  for k in['','v','a','x','k','g']:
   w=[x for x in R[k] if x['win']];print(k or 'base','vittorie',len(w),'/',len(R[k]),'mosse',round(st.mean([x['moves'] for x in w]),1) if w else '-','vita',round(st.mean([x['hp'] for x in w]),2) if w else '-')
  await b.close()
asyncio.run(m())
