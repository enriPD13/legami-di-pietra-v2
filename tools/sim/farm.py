"""Quanto cresce la squadra ripetendo il livello x-6: forza (farmQ) dopo 0,20,40,60,80,120 ripetizioni vinte, spendendo oro in fusioni e livelli.
uso: python3 tools/build.py --test; python3 tools/sim/farm.py 10,20,35,50,75,90"""
import asyncio,os,sys
from playwright.async_api import async_playwright
here=os.path.dirname(os.path.abspath(__file__));src=open(here+'/bal_capitoli.py').read();SETUP=src[src.index('SETUP=r"""')+10:src.index('"""',src.index('SETUP=r"""')+10)]
JS="""(c=>{const o=[];for(let t=0;t<3;t++){(SETUP)(c,0);S.gold=0;S.pl={lv:Math.max(...S.team.map(i=>S.heroes[i].lv))+3,xp:0,pend:[]};
 /* copie sparse: ognuno ha già una parte delle copie verso la prossima rarità */S.team.forEach(id=>{const r=hrk(HERO[id]);let v=Math.floor(Math.random()*Math.pow(2,r));for(let k=r-1;k>=1;k--)if(v>=Math.pow(2,k)){S.heroes[id].rk[k]=1;v-=Math.pow(2,k)}ensureC().cards['h:'+id]=v>0?v:0});
 const st=STAGES.find(x=>x.id===c+'-6'),row=[];let cpn=0;
 for(let n=0;n<=120;n++){if([0,20,40,60,80,120].includes(n))row.push(farmQ(c));const f=farmF(st);S.gold+=Math.round(st.gold*.6*f);const g=battleCopies(st,false,f);if(g)g.forEach(x=>cpn+=x[1]);const fi=farmItem(f);if(fi)S.inv.push({u:S.uid++,id:fi.it.id,s:fi.s});plXP(22*(1+c/80));
  let d=1;while(d){d=0;for(const id of S.team){const h=HERO[id];for(let r=0;r<RKMAX;r++)if(canFuse(h,'h',r)){doFuse(h,'h',r);d=1}}
   const h=S.team.map(i=>HERO[i]).sort((a,b)=>S.heroes[a.id].lv-S.heroes[b.id].lv).find(h=>S.heroes[h.id].lv<lvCap(h));if(h&&S.gold>=lvGold(h)){lvBuy(h);d=1}else if(!h){const a=S.team.map(i=>HERO[i]).find(h=>awDo(h));if(a)d=1}
   for(const id of new Set(S.inv.map(x=>x.id)))if(canEvolveItem(id)){doEvolveItem(id);d=1}}}
 row.push(cpn);row.push(S.team.reduce((a,i)=>a+S.heroes[i].lv,0)/4);row.push(S.team.reduce((a,i)=>a+hrk(HERO[i]),0)/4);row.push(S.gold);o.push(row)}
 return o[0].map((_,k)=>+(o.reduce((a,r)=>a+r[k],0)/o.length).toFixed(2))})"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file://'+here+'/../../build/test.html');await pg.wait_for_timeout(800);await pg.evaluate("c=>__ev(c)","save=()=>{};setGold=()=>{};plFlush=()=>{};plDraw=()=>{};toast=()=>{};0")
    print('cap  forza dopo 0,20,40,60,80,120 ripetizioni | copie, livello, rarità, oro avanzato')
    for c in sys.argv[1].split(','):print(c,await pg.evaluate("c=>__ev(c)",JS.replace('SETUP',SETUP)+f'({c})'),flush=True)
    await b.close()
asyncio.run(m())
