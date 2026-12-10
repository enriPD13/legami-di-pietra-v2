"""Simulazione veloce della campagna (senza battaglie): un giocatore che ogni giorno fa ~18 vittorie
(livelli nuovi + ripetizioni), apre i forzieri delle missioni, gioca gli Inferi a settimana e fonde appena può.
Controlla rarità dei titolari, livelli, livello giocatore e oro rispetto al modello PW.
Uso: python3 tools/sim/campagna_economia.py [ripetizioni_per_capitolo] [vittorie_al_giorno]"""
import os,sys,json
from playwright.sync_api import sync_playwright
REP=int(sys.argv[1]) if len(sys.argv)>1 else 10
PERDAY=int(sys.argv[2]) if len(sys.argv)>2 else 18
JS=r"""(([REP,PERDAY])=>{toast=()=>{};S.team.forEach(id=>S.heroes[id].own=1);let wins=0,day=1,out=[],gin=0,gout=0,gl=0;
const MS=STAGES.filter(x=>typeof x.ch==='number'&&!x.world&&!x.hell);
const pxp=st=>(10+st.waves.flat().reduce((a,q)=>{const e=EN[q.k]||{};return a+(e.boss?20:e.elite?6:2)},0))*(1+Math.min(104,st.ch)/80);
const fuse=()=>{let did=1;while(did){did=0;for(const id of S.team){const h=HERO[id];for(let r=0;r<7;r++){if(canFuse(h,'h',r)){const g0=S.gold;doFuse(h,'h',r);gout+=g0-S.gold;did=1}}}}};
const buyLv=()=>{let did=1;while(did){did=0;const ids=[...S.team].sort((a,b)=>S.heroes[a].lv-S.heroes[b].lv);for(const id of ids){const h=HERO[id],st=S.heroes[id];if(st.lv>=lvCap(h))continue;/* tiene da parte l'oro per la prossima fusione possibile */const res=(()=>{for(let r=0;r<7;r++)if(rkCounts(h,'h')[r]>=2)return FUSG[r+1];return 0})(),c=lvGold(h);if(S.gold-c<res)continue;const g0=S.gold;lvBuy(h,false);gl+=g0-S.gold;did=1;break}}};
const newDay=()=>{day++;[{k:'copy',m:.1},{k:'copy',m:.2}].forEach(r=>{const x=qRw(r);if(x.k==='copy')cpGive(x.v)});const g=Math.round(goldRw(7.5));/* missioni e forzieri della giornata */S.gold+=g;gin+=g;plXP(260);
 if(day%7===0){[4,7,10].forEach(()=>cpGive(Math.max(1,Math.round(.08*cpNeed(pwNow())))));const g2=Math.round(goldRw(3));S.gold+=g2;gin+=g2;plXP(120)}};
const win=(st,first)=>{wins++;const g=first?st.gold:Math.round(st.gold*.6);S.gold+=g;gin+=g;if(first)S.stars[st.id]=3;
battleCopies(st,first);plXP(pxp(st));if(wins%PERDAY===0)newDay();fuse();buyLv()};
const MARK=new Set([3,4,8,11,15,20,30,40,50,60,75,90,100,104]);
for(let c=1;c<=104;c++){const L=MS.filter(x=>x.ch===c);L.forEach(st=>win(st,true));for(let k=0;k<(c<=3?2:REP);k++)win(L[k%L.length],false);
 if(MARK.has(c))out.push({c,day,rk:S.team.map(id=>RK[hrk(HERO[id])].k).join(' '),prev:RK[Math.round(pwI(PW.R,c))].k,lv:S.team.map(id=>S.heroes[id].lv).join(' '),Lprev:Math.round(pwI(PW.L,c)),pl:plS().lv,gold:S.gold,gin,gout,gl})}
return JSON.stringify(out)})"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();err=[];pg.on('pageerror',lambda x:err.append(str(x)))
    pg.goto('file://'+os.path.abspath('build/test.html'));pg.wait_for_timeout(1200)
    pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(1200)
    r=pg.evaluate("([j,a])=>__ev('('+j+')('+JSON.stringify(a)+')')",[JS,[REP,PERDAY]])
    print('cap giorno | rarità titolari (prevista) | livelli (previsto) | liv.giocatore | oro in cassa | oro guadagnato | speso in fusioni | speso in livelli')
    for x in json.loads(r):print(f"{x['c']:>3} {x['day']:>4} | {x['rk']:<14} ({x['prev']}) | {x['lv']:<12} ({x['Lprev']}) | {x['pl']:>3} | {x['gold']:>9} | {x['gin']:>10} | {x['gout']:>9} | {x['gl']:>9}")
    print(err[:3])
