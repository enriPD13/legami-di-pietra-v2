"""Arena online (arena*.js) con un finto Firebase: boss settimanale, VS a turni alternati, Fast & Furious, premi della settimana, missioni."""
import asyncio,os,json
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
MOCK=r"""(()=>{const db={},U={cb:null,u:null};window.__DB=db;const kids=p=>Object.entries(db).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));const id=k=>k.split('/').pop();
 window.__CLMOCK={onUser:cb=>{U.cb=cb;cb(U.u)},signIn:async()=>{U.u={uid:'u1'};U.cb(U.u)},signOut:async()=>{},delUser:async()=>{},
  get:async p=>db[p]?JSON.parse(JSON.stringify(db[p])):null,set:async(p,d)=>{if(window.__DENY)throw{code:'permission-denied'};db[p]={...d,ts:Date.now()}},del:async p=>{delete db[p]},claim:async(n,uid)=>{db['nomi/'+n]={uid}},
  top:async(t,n)=>kids('classifiche/'+t+'/voci').map(([k,v])=>({uid:id(k),...v})).sort((a,b)=>b.score-a.score).slice(0,n),
  rank:async(t,s)=>kids('classifiche/'+t+'/voci').filter(([k,v])=>v.score>s).length+1,
  agg:async t=>{const L=kids('classifiche/'+t+'/voci');return{n:L.length,s:L.reduce((a,[k,v])=>a+v.score,0)}},
  near:async p=>kids(p).map(([k,v])=>({uid:id(k),...v})),list:async p=>kids(p).map(([k,v])=>({id:id(k),...v}))}})()"""
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900);await pg.evaluate(MOCK)
  await pg.evaluate("(()=>{const st=setTimeout;window.setTimeout=(f,ms,...a)=>st(f,(ms||0)/12,...a)})()")  # animazioni veloci
  ev=lambda c:pg.evaluate("c=>{const r=__ev(c);return r instanceof Promise?null:r}",c)
  ok=lambda c,t:None if c else e.append(t)
  await ev("window.__NOSUPCUT=1;S.nfxSeen=new Proxy({},{get:()=>1});STAGES.filter(s=>typeof s.ch==='number'&&s.ch<=30).forEach(s=>S.stars[s.id]=3);HEROES.filter(h=>h.start||(h.rc&&h.ch<24)).forEach(h=>{const s=S.heroes[h.id];if(s){s.own=1;s.lv=60;s.rk=[0,0,0,0,1,0,0,0]}});save();0")
  await ev("olInit();0");await pg.wait_for_timeout(100);await pg.evaluate("__CLMOCK.signIn()");await pg.wait_for_timeout(100)
  await ev("OL.claim('enrico','u1');S.cloud.nome='Enrico';save();olProfile();closeModal();S.seen=new Proxy({},{get:()=>1,set:()=>true});0")
  over=lambda:ev("$('over').classList.contains('on')")
  async def play(n,mv="()=>{const s=document.querySelector('#dlg.on .skip');if(s)s.click();if(__g().busy)return;const c=__best();if(c.length)__play(c)}"):
    for i in range(n):
      if await over():return True
      await pg.evaluate(mv)
      for _ in range(300):
        await pg.wait_for_timeout(25)
        await pg.evaluate("(()=>{const s=document.querySelector('#dlg.on .skip');if(s)s.click()})()")
        if await ev("!busy||$('over').classList.contains('on')"):break
    return await over()
  # squadra vera di un altro giocatore, con dati sporchi da ripulire
  await ev("(()=>{const w=hellWeek(),sn=vsSnap(arnTeam('vs'));sn.T[0].a='<img>';sn.T[1].im='../x.png';sn.T.push({id:'falso'});__DB[`arena/${w}/squadre/u9`]={nome:'<b>Rivale</b>',e:'nerea',lv:9,pow:5,team:JSON.stringify(sn)};__DB[`arena/${w}/squadre/u8`]={nome:'Rotto',team:'{'};__DB[`classifiche/raid-${w}/voci/u9`]={nome:'Rivale',score:4e6,v:'4 Mln',e:'nerea'}})();0")
  # boss
  await ev("arnMode('raid');0");await pg.wait_for_timeout(300);await ev("$('arGo').click();0");await pg.wait_for_timeout(100)
  n8=await ev("TEAM.length");h0=await ev("foes[0].hp");ok(n8==8 and h0==26e6,'boss: squadra o vita sbagliate %s %s'%(n8,h0))
  ok(await play(20),'boss: partita non finita');r=json.loads(await ev("JSON.stringify([S.arn.wk.raid,RDI.sum,__DB['classifiche/raid-'+hellWeek()+'/voci/u1'].score,moves,BS.supc||0])"));print('boss:',r)
  ok(r[0]['dmg']==r[2]>0 and r[1]==4e6+r[2] and r[3]<=15,'boss: danni non registrati')
  ok(r[4]>=3,'boss: Catena Suprema mai partita');ok(await ev("HEROES.every(h=>h.guest||SUP[h.id])"),'boss: recluta senza Suprema')
  # partita interrotta: i danni si recuperano
  await ev("show('lobby');S.arn.run={w:hellWeek(),dmg:1000};rdRecover();0");ok(await ev("S.arn.wk.raid.dmg")==r[0]['dmg']+1000,'boss: recupero')
  # VS contro la squadra salvata: turni alternati fino alla fine
  await ev("VSO=null;arnMode('vs');0");await pg.wait_for_timeout(500);L=json.loads(await ev("JSON.stringify(VSO.L.map(o=>[o.nome,!!o.ghost,o.sn.T.length]))"));print('avversari:',L)
  await ev("(async()=>{const x=(await OL.near('arena/'+hellWeek()+'/squadre')).find(q=>q.uid==='u9'),sn=vsClean(JSON.parse(x.team));vsStart({uid:'u9',nome:'Rivale',e:'nerea',pow:vsPow(sn),sn,q:0});VS.mp=vsPow(sn)})();0");await pg.wait_for_timeout(300)
  ok(await ev("VS.s[1].T.length===4&&VS.s[1].T[0].atk===100"),'VS: pulizia dei dati')
  ok(await play(20),'VS: sfida non finita');v=json.loads(await ev("JSON.stringify([S.arn.wk.vs,VS.round,VS.dmg,Object.keys(__DB).filter(k=>k.includes('/difese/')).length])"));print('VS:',v)
  ok(v[0]['pts']>0 and v[2][0]>0 and v[2][1]>0 and v[3]==1,'VS: punti, danni o registro')
  ok(await ev("!TEAM.some(u=>u.opp)||VS.side===1"),'VS: squadre scambiate')
  # difesa riuscita: +8
  await ev("show('lobby');VS=null;__DB[vsPath()+'/difese/u9_1_1']={nome:'Rivale',e:'nerea',win:true};vsDef();0");await pg.wait_for_timeout(200);ok(await ev("S.arn.wk.vs.pts")==v[0]['pts']+8,'VS: punti di difesa')
  # fuori dal boss le Supreme restano come prima: quelle generate non valgono e ne parte una sola per ondata
  await ev("__NODRAGON=1;(()=>{const g=HEROES.find(h=>h.rc&&SUP[h.id].g&&owned(h));S.team=['brace','silvana','nerea',g.id];stage=null;window.NG=supOk(g)+':'+vsSnap([g.id]).T[0].s;startStage(0);TEAM.forEach(u=>{if(u.supOn)u.sp=1});window.NQ=0;const d=supDo;supDo=function(u){NQ++;return d(u)};supAfterMove(1).then(()=>supDo=d)})();0");await pg.wait_for_timeout(700);ok(await ev("NG+','+NQ+','+TEAM.map(u=>+u.supOn).join('')")=='false:0,1,1110','Suprema fuori dal boss: '+str(await ev("NG+','+NQ+','+TEAM.map(u=>+u.supOn).join('')")))
  # Fast & Furious: stesso tabellone per tutti, tempo in classifica
  g=[]
  for _ in range(2):
    await ev("show('lobby');ffStart(0);0");await pg.wait_for_timeout(100);g.append(await ev("CELLS.map(p=>G(p).t+(G(p).el||G(p).k||'')).join()"))
  ok(g[0]==g[1],'FF: tabellone diverso');ok(await play(40),'FF: corsa non finita')
  f=json.loads(await ev("JSON.stringify([S.arn.wk.ff,FT.t,moves])"));print('FF:',f);ok(f[0]['best']>=f[2]*1500>0,'FF: tempo')
  # server che rifiuta: il punteggio resta in attesa, poi parte
  await ev("window.__DENY=1;arnPush('vs-'+hellWeek(),999,'x',1);0");await pg.wait_for_timeout(100);a=await ev("Object.keys(S.arn.pend).length");await ev("window.__DENY=0;arnFlush();0");await pg.wait_for_timeout(100);ok(a==1 and await ev("Object.keys(S.arn.pend).length")==0,'invio in attesa')
  # missioni del giorno: contano anche Inferi, Nave e Arena; le speciali valgono per i forzieri; regalo del badge
  q=json.loads(await ev("""(()=>{const s=qState(),o=JSON.stringify(s.list);const mk=k=>({id:k+'#3',k,p:0,c:0});s.list=['win','kill','bonus','skill'].map(mk).concat({id:'ar_ff#x',k:'ar_ff',p:1,c:0,x:'arn'});
   hellBuild();HR={f:1,hp:null,d:0};hellGo(1);BS.skill=5;finish(true,false);const a=s.list.map(m=>m.p),n=qCount();$('over').classList.remove('on');HR=null;show('lobby');
   const T=tgMo();tgS().st.mis=5;T.mo['2026-12']=40;delete T.g2612;delete T.mb['2026-12'];const g=tgGift(),v=T.mo['2026-12'],p=tgPk();T.g2612=2;s.list=JSON.parse(o);save();return JSON.stringify({a,n,g,v,p})})()"""));print('missioni:',q)
  ok(q['a'][0]==1 and q['a'][1]>0 and q['a'][2]==1 and q['a'][3]==5 and q['n']==1,'missioni dagli Inferi');ok(q['g'] and q['v']==300 and q['p']=='2026-12','regalo badge')
  # boss: 3 al giorno; VS e FF: senza limiti ma con l'energia
  await ev("S.arn.day.raid=5;S.arn.day.ff=50;0");ok(await ev("arnLeft('raid')")==0,'limite del boss');ok(await ev("arnLeft('ff')>100"),'FF senza limiti')
  en=await ev("(()=>{const o=window.__NOENERGY;window.__NOENERGY=0;let n=0;enS().v=7;arnPay('vs',()=>n++);const a=enS().v;arnPay('vs',()=>n++);const m=$('modal').classList.contains('on');closeModal();enS().v=150;window.__NOENERGY=o;return n+'-'+a+'-'+m})()");ok(en=='1-2-true','energia: '+en)
  # fine settimana: boss abbattuto, primo posto, premi e ricompense esclusive
  d0=await ev("dia()");await ev("(()=>{const W=S.arn.wk;W.w--;const w=W.w;W.raid.h0=1000;['raid-'+w,'vs-'+w].forEach((t,i)=>{__DB['classifiche/'+t+'/voci/u1']={score:i?W.vs.pts:W.raid.dmg}});arnS();show('lobby');arnOpen()})();0");await pg.wait_for_timeout(500)
  ok(await pg.locator('#arRit').count()==1,'premi: finestra');
  # chiudere prima di aprire il forziere non fa perdere i premi
  ok(await ev("!!S.arn.due&&!S.arn.prev.length&&JSON.parse(localStorage.getItem('legami-di-pietra-v2')||'{}').arn?.due?.list?.length>0"),'premi: conto non salvato');await ev("arnClose();arnOpen();0");await pg.wait_for_timeout(300);ok(await pg.locator('#arRit').count()==1,'premi: persi alla chiusura')
  await pg.screenshot(path='/tmp/ar_premi.png');await pg.evaluate("document.querySelector('#arRit').click()");await pg.wait_for_timeout(300)
  await pg.evaluate("document.querySelector('#dpok')&&document.querySelector('#dpok').click()");await pg.wait_for_timeout(600)
  for _ in range(40):
    if await ev("S.arn.tit.length"):break
    await pg.evaluate("document.querySelectorAll('.crv .btn,.crv button,#pkov .btn').forEach(b=>b.click());document.querySelector('.crv')&&document.querySelector('.crv').click()");await pg.wait_for_timeout(120)
  w=json.loads(await ev("JSON.stringify([dia(),S.arn.tit,S.spx.own,S.arn.prev.length,Object.keys(S.cs.cards).filter(k=>k.startsWith('arn:'))])"));print('premi:',w)
  ok(w[0]>d0+1500 and len(w[1])>=2 and w[2].get('titano') and w[3]==0 and w[4],'premi non consegnati')
  ok(await ev("!S.arn.due&&!arnDue()"),'premi: ritirabili due volte')
  # pagina dei premi: tutte le modalità e tutte le fasce
  for m in ('raid','vs','ff'):
    await ev(f"arnPrizes('{m}');0");await pg.wait_for_timeout(150)
    ok(await ev("(()=>{let k=0;for(let i=0;i<6;i++){PZ.t=i;pzDraw(PZ.num);k+=$('pzH').querySelectorAll('.pzi').length>=3}return k})()")==6,'premi: pagina '+m)
  await ev("arnClose();0")
  # missioni online
  await ev("S.qd.xd=0;qState();0");ok(await ev("qState().list.filter(m=>m.x==='arn').length")==3,'missioni online')
  # giocatori simulati: uguali a ogni calcolo, avversari validi, mai nel database, uscita graduale
  await ev("window.__BOTS=1;botWrap();delete S.arn.wk.bots;0")
  q=json.loads(await pg.evaluate("c=>__ev(c)","""(async()=>{const w=hellWeek()+1,t=(w*7-3+4)*864e5,f=()=>JSON.stringify(BOTS.map(b=>botAt(b,w,t))),a=f();for(const k in botWk)delete botWk[k];const L=await OL.near('arena/'+hellWeek()+'/squadre',vsPow(vsSnap(arnTeam('vs'))));
   const n0=await botCount(hellWeek());delete S.arn.wk.bots;OL.raw.agg=async()=>({n:150,s:0});const n1=await botCount(hellWeek());return JSON.stringify([a===f(),L.filter(x=>x.uid.startsWith('bot')&&vsClean(JSON.parse(x.team)).T.length===4).length,n0,n1,Object.keys(__DB).filter(k=>/bot\\d/.test(k)).length,BOTS.reduce((s,b)=>s+botAt(b,w,t).rn,0)])})()"""));print('simulati:',q)
  ok(q[0] and q[1]>=20 and q[2]==100 and q[3]==50 and q[4]==0 and q[5]>200,'giocatori simulati')
  print('err',e);await b.close()
asyncio.run(m())
