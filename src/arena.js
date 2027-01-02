/* ================= ARENA ONLINE: motore comune, Fast & Furious, boss settimanale (30/12/2026) =================
   Stato (S.arn): day = tentativi di oggi, wk = settimana in corso (danni, tempi, punti), prev = settimane finite con premi da ritirare,
   team = squadre scelte per modalità, pend = punteggi non ancora arrivati al server, run = partita del boss in corso (i danni non si perdono
   nemmeno chiudendo l'app). La settimana è quella degli Inferi (hellWeek: da lunedì a lunedì, ora UTC).
   Il server (Firestore) tiene solo classifiche; la vita del boss è la SOMMA dei danni di tutti (nessun contatore da proteggere). */
const arnOk=()=>hellRef()>=ARN_CH;
const arnWeekNew=w=>({w,raid:{dmg:0,n:0,best:0,ms:{}},ff:{d:-1,best:0,n:0,ok:0},vs:{pts:0,n:0,w:0,l:0,dw:0,seen:{}}});
function arnS(){if(!S.arn)S.arn={};const A=S.arn,w=hellWeek(),d=dToday();A.team=A.team||{};A.tit=A.tit||[];A.pend=A.pend||{};A.seen=A.seen||{};A.prev=A.prev||[];
 if(!A.wk)A.wk=arnWeekNew(w);
 if(A.wk.w!==w){const o=A.wk;if(o.raid.n||o.ff.best||o.vs.n){A.prev.push(o);A.prev=A.prev.slice(-3)}A.wk=arnWeekNew(w)}
 if(!A.day||A.day.d!==d)A.day={d,raid:0,vs:0,ff:0,rf:0,df:0};
 return A}
const arnLeft=m=>ARN_LIM[m]?Math.max(0,ARN_LIM[m]-arnS().day[m]):Infinity;
/* paga l'energia e parte; se non basta apre la ricarica e poi riprova */
function arnPay(m,go){const c=ARN_EN[m]||0;if(!c||window.__NOENERGY)return go();const e=enS();if(e.v<c){openEnergy(c,()=>arnPay(m,go));return}
 const w=e.v;e.v-=c;if(e.v<EN_MAX&&w>=EN_MAX)e.t=Date.now();save();enDraw();qEv('energy',c);go()}
const arnEnd=()=>((hellWeek()+1)*7-3)*864e5;
function arnLeftTxt(){const m=Math.max(0,Math.round((arnEnd()-Date.now())/6e4)),g=Math.floor(m/1440),h=Math.floor(m%1440/60);return g?`${g} g ${h} h`:h?`${h} h ${m%60} min`:`${m} min`}
const arnRot=(L,w)=>L[(((w-ARN_W0)%L.length)+L.length)%L.length];
const arnRB=w=>{const[k,s]=arnRot(ARN_RB,w==null?hellWeek():w);return{k,s,e:EN[k]}};
const arnFB=w=>{const k=arnRot(ARN_FB,w==null?hellWeek():w);return{k,e:EN[k]}};
const arnBig=n=>n>=1e9?(n/1e9).toLocaleString('it-IT',{maximumFractionDigits:2})+' Mrd':n>=1e6?(n/1e6).toLocaleString('it-IT',{maximumFractionDigits:n>=1e8?0:n>=1e7?1:2})+' Mln':Math.round(n).toLocaleString('it-IT');
const arnTime=ms=>{const s=ms/1000,m=Math.floor(s/60);return(m?m+':'+String(Math.floor(s%60)).padStart(2,'0'):String(Math.floor(s)))+','+String(Math.floor(ms%1000/10)).padStart(2,'0')+(m?'':' s')};
/* ---- squadre ---- */
const arnN=m=>m==='raid'?8:4;
const arnForce=h=>{const s=stats(h);return s.atk*6+s.hp/2};
const arnPool=()=>HEROES.filter(h=>owned(h)&&!h.guest).sort((a,b)=>arnForce(b)-arnForce(a));
/* squadra consigliata: le più forti, ma con tutti e quattro i colori */
function arnAuto(m){const P=arnPool(),n=Math.min(arnN(m),P.length),out=[];ELS.forEach(e=>{const h=P.find(x=>x.el===e);if(h&&out.length<n)out.push(h.id)});P.forEach(h=>{if(out.length<n&&!out.includes(h.id))out.push(h.id)});return out}
function arnTeam(m){const A=arnS(),t=(A.team[m]||[]).filter(id=>HERO[id]&&owned(HERO[id])).slice(0,arnN(m));if(t.length)return t;
 if(m!=='raid'){const s=[...new Set(S.team)].filter(id=>HERO[id]&&owned(HERO[id]));if(s.length)return s}return arnAuto(m)}
const arnPow=ids=>Math.round(ids.reduce((a,id)=>a+arnForce(HERO[id]),0));
/* ---- collegamento ---- */
const arnOn=()=>!!(OL&&OLU&&olS().nome);
const arnVoce=tab=>`classifiche/${tab}/voci/${OLU.uid}`;
const arnTab={raid:w=>'raid-'+w,vs:w=>'vs-'+w,ff:(w,d)=>'ff-'+w+'-'+d};
/* un punteggio da mandare: resta in S.arn.pend finché il server non lo accetta */
function arnPush(tab,score,v,n){const P=arnS().pend;P[tab]={score:Math.round(score),v,n,e:pfAv()};save();return arnFlush()}
let arnFl=null,arnFt=0,arnFk=0;
function arnFlush(){if(arnFl)return arnFl;const P=arnS().pend,L=Object.keys(P);if(!L.length||!arnOn())return Promise.resolve(false);
 arnFl=(async()=>{let ok=true;for(const tab of L){const p=P[tab];if(!p)continue;const w=+tab.split('-')[1];if(w!==hellWeek()){delete P[tab];continue}/* settimana chiusa: la tabella non si tocca più */
   try{await bnSet(arnVoce(tab),{nome:olS().nome,score:p.score,v:p.v,ts:1,ver:olVer(),n:p.n,e:p.e});const Q=arnS();Q.sent=Q.sent||{};Q.sent[tab]={score:p.score,v:p.v,n:p.n};if(P[tab]&&P[tab].score===p.score)delete P[tab];const C=olS();C.sc=C.sc||{};C.sc[tab]=p.score;delete olLb[tab]}
   catch(e){ok=false;arnErr=String(e&&e.code||e);console.warn('arena',tab,e)}}
  save();arnFk=ok?0:arnFk+1;if(!ok){clearTimeout(arnFt);arnFt=setTimeout(arnFlush,25000*Math.min(24,2**Math.max(0,arnFk-2)))}/* limite di una scrittura ogni 20 s: si riprova, sempre più di rado se il server continua a rifiutare */return ok})().finally(()=>{arnFl=null});return arnFl}
let arnErr='';
const arnAgg=async tab=>OL.agg?OL.agg(tab):{n:0,s:0};
/* ---- le tabelle dell'Arena nelle classifiche del gioco ---- */
Object.assign(OL_BOARDS,{raid:{n:'Boss settimanale',sub:'danni totali della settimana',id:()=>arnTab.raid(hellWeek()),arn:1},vs:{n:'VS',sub:'punti delle sfide',id:()=>arnTab.vs(hellWeek()),arn:1},
 ff:{n:'Fast & Furious',sub:'tempo migliore',id:d=>arnTab.ff(hellWeek(),d),ds:ARN_FD.map(d=>d.n),arn:1}});
/* ---- livello dell'Arena: uno solo, ricostruito prima di ogni partita ---- */
WCH.A={n:'Arena',bg:'roma'};
const arnBg=(k,f)=>{const key=ARTF.has('bg_arn_'+k+'.jpg')?'arn_'+k:f;if(!WBG[key]){WBG[key]=new Image();WBG[key].dataset.src='img/bg_'+key+'.jpg'}return key};
const ARN_BGF={raid:'inf_7',vs:'grecia',ff:'roma'};
const arnBgUrl=m=>ARTF.has('bg_arn_'+m+'.jpg')?'img/bg_arn_'+m+'.jpg':'img/bg_'+ARN_BGF[m]+'.jpg';
function arnStage(o){for(let i=STAGES.length-1;i>=0;i--)if(STAGES[i].arena)STAGES.splice(i,1);
 const st={ch:'A',id:'arena-'+o.arena,world:'arena',wi:0,at:[50,50],n:ARN_M[o.arena].n,d:'',par:99,gold:0,exp:0,foe:'',boss:1,bgv:arnBg(o.arena,ARN_BGF[o.arena]),...o};STAGES.push(st);return STAGES.length-1}
function arnGo(i){const o=window.__NOENERGY;window.__NOENERGY=1;$('pkov').classList.remove('on');LD_P.delete(i);try{startStage(i)}finally{window.__NOENERGY=o}}
/* seme del tabellone: in Fast & Furious uguale per tutti e per tutta la settimana */
function arnSeed(){RND=stage.arena==='ff'?seeded((hellWeek()*7919+stage.fd*131+17)>>>0):Math.random;if(stage.arena==='ff')for(let i=0;i<5;i++)RND()}
/* ================= FAST & FURIOUS ================= */
let FT=null;/* cronometro: conta solo mentre il giocatore può muovere (busy=false), più un costo fisso per mossa e abilità */
function ffStart(d){const A=arnS(),k=arnFB().k,e=EN[k],D=ARN_FD[d],R=pwTeam(D.x);A.day.ff++;A.wk.ff.d=d;A.wk.ff.n++;save();
 FT={t:0,last:0,on:false,d};
 arnGo(arnStage({arena:'ff',fd:d,ids:arnTeam('ff'),waves:[[{k,weak:ELS[(hellWeek()*3+1)%4],hp:Math.round(D.T*EPB.K*R.atk/50)*50,atk:Math.round(R.hp*.16/10)*10,cd:3}]]}))}
/* tetto di potenza: la squadra non può superare di molto il livello della difficoltà, così conta la mano */
function ffCap(){const R=pwTeam(ARN_FD[stage.fd].x),n=TEAM.length||1,a=TEAM.reduce((s,u)=>s+u.atk,0)/n,ka=Math.min(1,R.atk*1.25/a),kh=Math.min(1,R.hp*1.4/team.max);
 TEAM.forEach(u=>{u.atk=Math.max(1,Math.round(u.atk*ka));u.hp=Math.round(u.hp*kh)});team.max=team.hp=Math.max(1,Math.round(team.max*kh));FT.cap=ka<1||kh<1}
function ffTick(){const n=performance.now();if(!FT)return;if(FT.on&&!busy&&!FT.end)FT.t+=n-FT.last;FT.last=n}
{const rs=resolve;resolve=async function(ch){if(stage&&stage.arena==='ff'&&FT){ffTick();FT.t+=ARN_COST.move}return rs.call(this,ch)}}
{const us=useSkill;useSkill=async function(h){if(stage&&stage.arena==='ff'&&FT){ffTick();FT.t+=ARN_COST.skill}return us.call(this,h)}}
/* 3, 2, 1, VIA */
function arnCount(cb){if(window.__NODRAGON){cb();return}const el=document.createElement('div');el.className='arcount';document.body.appendChild(el);let k=3;
 const f=()=>{if(!document.body.classList.contains('inbattle')){el.remove();return}el.innerHTML=`<b class="${k?'':'go'}">${k||'VIA!'}</b>`;if(k--)setTimeout(f,650);else{cb();setTimeout(()=>el.remove(),500)}};f()}
/* ================= BOSS SETTIMANALE ================= */
let RDI=null,RD=null;/* RDI: situazione del boss letta dal server; RD: partita in corso */
/* vita del boss n (0 = primo della settimana) e quanta ne resta, dai danni totali */
function rdLv(total,h0){let k=0,h=h0,r=total;while(r>=h&&k<30){r-=h;k++;h=Math.round(h*ARN_HK)}return{k,h,left:h-r,p:(h-r)/h}}
const rdFury=p=>p>.75?0:p>.5?1:p>.25?2:3;
/* vita di partenza: quella minima, oppure il 10% in più dei danni fatti da tutti la settimana prima (si calcola una volta a settimana) */
async function rdInfo(force){const w=hellWeek(),A=arnS();if(!force&&RDI&&RDI.w===w&&Date.now()-RDI.t<60000)return RDI;
 if(!arnOn())return RDI=null;
 if(!A.wk.raid.h0){const o=await (OL.raw&&OL.raw.agg?OL.raw.agg(arnTab.raid(w-1)):arnAgg(arnTab.raid(w-1)));/* solo danni dei giocatori veri */A.wk.raid.h0=o.s?Math.max(ARN_HMIN,Math.round(o.s*1.1/1e5)*1e5):ARN_H0;save()}
 const g=await arnAgg(arnTab.raid(w)),mine=olS().sc&&olS().sc[arnTab.raid(w)]||0,miss=Math.max(0,A.wk.raid.dmg-mine);/* danni miei non ancora arrivati */
 RDI={w,t:Date.now(),sum:(g.s||0)+miss,n:Math.max(g.n||0,A.wk.raid.n?1:0),h0:A.wk.raid.h0+botRaid(await botCount(w),w)};/* parte dei veri + danni previsti dei simulati (arena_bot.js) */return RDI}
const rdNow=()=>RDI?rdLv(RDI.sum,RDI.h0):null;
const RD_POS=[[36,292],[98,286],[160,292],[222,286],[66,352],[130,346],[194,352],[256,346]];
function rdStart(){const A=arnS(),L=rdNow();if(!L)return;const B=arnRB(),e=B.e,fu=rdFury(L.p),F=ARN_FURY[fu],R=pwTeam(Math.max(4,pwNow()));
 A.day.raid++;A.wk.raid.n++;A.run={w:hellWeek(),dmg:0};save();RD={dmg:0,fu,L,kill:0,rage:0,max:0};
 const ids=arnTeam('raid');
 arnGo(arnStage({arena:'raid',ids,hs:.76,pos:RD_POS,waves:[[{k:B.k,weak:ELS[(hellWeek()*5+2)%4],hp:L.left,atk:Math.max(10,Math.round(R.hp*ids.length/4*.26*F.a/10)*10),cd:F.cd}]]}))}
/* una partita lasciata a metà (app chiusa): i danni fatti contano lo stesso */
function rdRecover(){const A=arnS();if(A.run&&!document.body.classList.contains('inbattle')){if(A.run.dmg>0&&A.run.w===A.wk.w){rdBank(A.run.dmg);toast('Partita interrotta recuperata: '+arnBig(A.run.dmg)+' danni')}delete A.run;save()}}
function rdBank(d){const r=arnS().wk.raid;r.dmg+=d;r.best=Math.max(r.best,d);if(RDI)RDI.sum+=d;if(RDI&&!RDI.n)RDI.n=1;arnPush(arnTab.raid(hellWeek()),r.dmg,arnBig(r.dmg)+' danni',r.n)}
/* ================= AGGANCI AL MOTORE ================= */
/* con 8 personaggi i fumetti si coprirebbero: ne resta uno solo alla volta */
{const sy=say;say=function(u,s){if(stage&&stage.arena==='vs')return;if(stage&&stage.arena)TEAM.forEach(q=>q.say=null);return sy(u,s)}}
function arnReady(){if(stage.arena==='ff'){ffCap();busy=true;setTimeout(()=>{busy=true;arnCount(()=>{busy=false;FT.on=true;FT.last=performance.now()})},0)}
 if(stage.arena==='vs')vsReady()}
{const lw=loadWave;loadWave=function(){if(stage&&stage.arena==='vs'){BF={};vsWave();return}lw.apply(this,arguments);if(!stage||!stage.arena)return;$('splash').classList.remove('on');
  if(stage.arena==='raid'){const f=foes[0];f.max=RD.L.h;f.x=374;f.y=352;f.boss=1;f.raid=1;f.n=EN[f.k].n;
   if(ARTF.has('spr_'+f.img+'_v.webp'))f.img+='_v';f.ph2=1;f.turns=2;f.def=0;
   f.nfx=(f.nfx||[]).filter(x=>x!=='vamp');if(!f.nfx.length)f.nfx=['quake'];if(RD.fu>=2)f.nfx.push(...['tint','rocks'].filter(x=>!f.nfx.includes(x)).slice(0,RD.fu-1));f.nf2=1;f.nxi=0;f.nx=f.nfx[0];
   setTimeout(()=>float(240,250,ARN_FURY[RD.fu].n+'!','#ff7a5a',1),500)}}}
/* ogni danno passa da qui (battle.js): il boss accumula, il VS applica difese e furia */
function arnHit(f,d){d=Math.max(0,Math.round(d));if(stage.arena==='vs')return vsHit(f,d);if(stage.arena==='raid'&&RD){RD.dmg+=d;RD.hitT=t;arnS().run={w:hellWeek(),dmg:RD.dmg};if(d>=f.hp&&!f.dead)RD.kill=1}return d}
/* fine mossa */
{const cw=checkWave;checkWave=async function(et){if(!stage||!stage.arena)return cw.call(this,et);if(stage.arena==='vs')return vsCheck(et);
  if(stage.arena==='raid'){save();
   if(!alive().length){await sleep(900);finish(1);return}
   if(et&&moves>=ARN_MV){float(240,250,'Tempo scaduto!','#ffe27a',1);await sleep(900);finish(1);return}
   /* più si resta dentro, più si arrabbia: ogni 5 mosse +20% attacco */
   if(et&&moves%5===0){RD.rage++;const f=foes[0];f.atk=Math.round(f.atk*1.2);float(f.x-40,f.y-f.h+30,'Si infuria!','#ff5a3a',1);f.weak=ELS[(ELS.indexOf(f.weak)+1)%4];setTimeout(()=>float(240,225,'Nuova debolezza: '+EL[f.weak].n,EL[f.weak].c,1),500);shake=14;SUPS.wave=-1;await sleep(400)}}
  return cw.call(this,et)}}
{const df=defeat;defeat=function(){if(stage&&stage.arena){finish(0);return}return df.apply(this,arguments)}}
{const fi=finish;finish=function(win,retired){if(!(stage&&stage.arena))return fi.apply(this,arguments);busy=true;if(FT)FT.end=1;arnFinish(win,retired)}}
/* carte Speciali dell'Arena e trofei: si vincono, non escono dalle buste (eccezione voluta: «carte esclusive» delle classifiche) */
[['milone','Milone di Crotone','la guida del boss settimanale'],['cinisca','Cinisca di Sparta','la guida delle classifiche']].forEach(([k,n,c])=>{if(ARTF.has('arena_'+k+'_carta.jpg'))addCard({id:'arn:'+k,t:'npc',r:6,n,img:'img/arena_'+k+'_carta.jpg',pack:['valle'],cat:'spec',grp:'arn',cap:'Arena · '+c})});
[['raid','L\'Arena spezzata','primi 3 del boss settimanale'],['vs','L\'Arena di cristallo','primi 3 del VS'],['ff','La pista del cielo','primi 3 di Fast & Furious']].forEach(([k,n,c])=>{if(ARTF.has('bg_arn_'+k+'.jpg'))addCard({id:'arn:pod-'+k,t:'npc',r:7,n,img:'img/bg_arn_'+k+'.jpg',pack:[],cat:'spec',grp:'arn',cap:'Arena · '+c,fx:'gold'})});
ARN_RB.forEach(([k,s])=>{const e=EN[k];if(!e)return;const il=e.ill&&(ARTF.has('ill_'+e.ill+'_v.jpg')?e.ill+'_v':e.ill);addCard({id:'arn:t-'+k,t:il?'npc':'boss',r:7,n:e.n+', '+s,img:il?'img/ill_'+il+'.jpg':'img/spr_'+e.img+'.webp',pack:[],cat:'spec',grp:'arn',cap:'Trofeo · boss settimanale abbattuto',fx:'gold'})});
if(!SPX_G.some(g=>g[0]==='arn'))SPX_G.push(['arn','Trofei dell\'Arena']);
SPX_SRC.arn=x=>x.id.startsWith('arn:t-')?'Arena: partecipa alla settimana in cui il boss viene abbattuto':x.id.startsWith('arn:pod')?'Arena: '+x.cap.split(' · ')[1]:'Arena online';
const arnCard=k=>{if(CARD['arn:'+k]&&!hasCard(CARD['arn:'+k]))spxGet('arn:'+k,1)};
/* «Ritirati» nell'Arena consuma il tentativo: si chiede conferma */
{const b=$('retire'),o=b.onclick;b.onclick=function(){if(!stage||!stage.arena)return o.apply(this,arguments);if(busy&&!$('over').classList.contains('on'))return;
 const m=stage.arena,fr=m==='vs'&&VS.fr;if(fr||$('over').classList.contains('on'))return o.apply(this,arguments);
 $('modalBox').innerHTML=`<h2>Ti ritiri?</h2><p>${m==='raid'?`I ${arnBig(RD.dmg)} danni fatti finora restano. Il tentativo è usato.`:m==='ff'?'Senza vittoria il tempo non vale. L\'energia è spesa e il cronometro sta correndo!':'La sfida conta come persa, senza punti, e l\'energia è spesa.'}</p><div class="row2"><button type="button" class="btn2" id="arSi">Ritirati</button><button type="button" class="btn" id="arNo">Continua</button></div>`;
 $('modal').classList.add('on');$('arNo').onclick=closeModal;$('arSi').onclick=()=>{closeModal();if(!busy)finish(0,true)}}}
