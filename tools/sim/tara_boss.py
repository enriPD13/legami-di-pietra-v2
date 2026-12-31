"""Taratura dei boss della storia, uno per uno (scala adattiva).
Per ogni boss si gioca con il bot attento e la squadra in linea con il capitolo; dopo ogni vittoria il boss diventa un po' più duro,
dopo ogni sconfitta un po' più tenero, finché la quota di vittorie si ferma sull'obiettivo (tgt).
uso: python3 tools/build.py --test; python3 tools/sim/tara_boss.py "4-104" 40 out.json [resto] [modulo]
Il fattore k moltiplica l'attacco (k) e la vita (radice di k): va in BOSSK in src/balance.js."""
import asyncio,os,sys,json,time
from playwright.async_api import async_playwright
R=sys.argv[1];CH=[int(x) for x in R.split(',')] if ',' in R or '-' not in R else list(range(int(R.split('-')[0]),int(R.split('-')[1])+1))
N=int(sys.argv[2]);OUT=sys.argv[3]
if len(sys.argv)>5:CH=[c for i,c in enumerate(CH) if i%int(sys.argv[5])==int(sys.argv[4])]
here=os.path.dirname(os.path.abspath(__file__));src=open(here+'/bal_capitoli.py').read();SETUP=src[src.index('SETUP=r"""')+10:src.index('"""',src.index('SETUP=r"""')+10)]
# temporizzatori a zero senza il minimo di 4 ms del browser
FAST="""(()=>{const mc=new MessageChannel(),q=[];mc.port1.onmessage=()=>{const f=q.shift();f&&f()};const o=window.setTimeout.bind(window);window.setTimeout=(f,ms,...a)=>{if(ms>0)return o(f,ms,...a);q.push(()=>f(...a));mc.port2.postMessage(0);return 0}})()"""
JS="""async(c,N,tg,k0,o)=>{const i=STAGES.findIndex(x=>x.id===c+'-7'),st=STAGES[i],base=JSON.stringify(st.waves);const snaps=[];
 for(const g of [0,-1,-2]){if(c-1+g>=4||g===0){(SETUP)(c,(o||0)+g);const lv=[...S.team].map(id=>0);snaps.push(JSON.stringify(S))}}
 let x=Math.log(k0||1),out=[],xs=[],mv=[];
 for(let n=0;n<N;n++){const k=Math.exp(x),w=JSON.parse(base);w.flat().forEach(f=>{f.hp=Math.round(f.hp*Math.sqrt(k)/50)*50;f.atk=Math.round(f.atk*k/10)*10});st.waves=w;
  const r=(await __trial(i,1,window.__GOOD!==0,snaps[n%snaps.length]))[0];out.push(r.win?1:0);mv.push(r.moves);if(window.__FIX)continue;const a=.32/(1+n/8);x+=a*(r.win?1-tg:-tg)*2;xs.push(x)}
 st.waves=JSON.parse(base);const t=xs.slice(N>>1);return{k:t.length?Math.exp(t.reduce((a,b)=>a+b,0)/t.length):k0,w:out.reduce((a,b)=>a+b,0),n:N,mv:mv.reduce((a,b)=>a+b,0)/N}}"""
# obiettivo: scende con la storia (78% all'inizio, 50% alla fine); un «grande muro» ogni 10 capitoli (12 punti in meno)
def tgt(c):return round(.78-.28*(c-4)/100-(.12 if c%10==0 else 0),3)
async def m():
  res=json.load(open(OUT)) if os.path.exists(OUT) else {}
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page();await pg.add_init_script(FAST);await pg.goto('file://'+here+'/../../build/test.html');await pg.wait_for_timeout(800)
    await pg.evaluate("s=>__ev(s)",open(here+'/sim.js').read())
    for c in CH:
      if str(c) in res:continue
      t=time.time();r=await pg.evaluate("([s,c,n,t])=>__ev('('+s+')('+c+','+n+','+t+')')",[JS.replace('SETUP',SETUP),c,N,tgt(c)])
      r['t']=tgt(c);res[str(c)]=r;json.dump(res,open(OUT,'w'));print(c,'k',round(r['k'],3),'vinte',r['w'],r['n'],'mosse',round(r['mv'],1),'ob',tgt(c),round(time.time()-t),'s',flush=True)
    await b.close()
asyncio.run(m())
