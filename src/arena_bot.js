/* ================= ARENA: GIOCATORI SIMULATI (30/12/2026) =================
   Finché i giocatori veri sono pochi, 100 giocatori simulati riempiono classifiche, boss settimanale e VS.
   ⚠️ DECISIONE DA RIPRENDERE PRIMA DI APRIRE IL GIOCO AL PUBBLICO (chiesto da Enrico): ora sono indistinguibili perché giocano solo amici;
      con giocatori sconosciuti vanno resi riconoscibili (e i premi calcolati solo tra veri). Vedi design/online.md › Giocatori simulati.
   - Niente passa da Firebase: ogni telefono li calcola con lo stesso seme, quindi tutti vedono gli stessi risultati e il database contiene
     SOLO dati veri (le statistiche restano pulite). uid «bot0»…«bot99».
   - Ognuno ha progressi nella storia (cresce di settimana in settimana), assiduità, bravura, orari; gioca a sessioni: i punteggi salgono nel tempo.
   - Uscita graduale: tutti e 100 fino a 100 veri, poi uno in meno per ogni nuovo giocatore; a 200 veri non ce ne sono più.
   - Boss: la sua vita comprende i danni che i simulati faranno in tutta la settimana, quindi la parte dei veri resta indispensabile. */
const BOT_N=100,BOT_T0=Date.UTC(2026,11,30,8);/* prima di quest'ora l'Arena non c'era: nessuna partita */
const BOT_NAMES=['Lucciola88','Giulio Spadone','NonnaRuna','Saetta_92','Marta PD','Tobia Neon','BeaCristallo','ElfaDiVigonza','Pietrolino','Sofi','Il Conte Max','xDavide','Chiara M','GattoArciere','Ale77','Zio Tano','Martina','Kekko','Vale_Rossi','Bubi','Andrea98','La Ste','Drago Pigro','Fede','Nico B','SuperMario Bros0','Giada','Teo','Ilaria88','Marco T','Peppe Na','Simo','AnnaLuna','Ricky','Cami','Lollo_93','Sara V','Barbagianni','Gigi 62','Elisa','Robi','Fra','PandaRossa','Matteo_G','Zanna','Ciccio','Alice','Luca FVG','Betta','Dany','Streghetta','Pit','Giorgia','Mirko','Tigre79','Vero','Samu','Noemi','Il Prof','Paolino','Katia','Gianlu','Ombra Blu','Ste_VR','Michi','Laura P','Torellino','Eli','Max75','Serena','Bolla','Giacomo','Arianna','Tommi','Nebbia','Francy','Ale e Basta','Dario','Miky','Cri','Gemma Verde','Luigi','Ludo','Manu','Orso Bruno','Sissi','Pietro','Gio_BS','Rebecca','Leo','Tata','Vitto','Mela','Jack','Benny','Stella84','Ivan','Ross','Ferro','Ginevra'];
BOT_NAMES[25]='Mario_85';
const botRng=s=>{let a=(s*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const botOff=()=>!!window.__NODRAGON&&!window.__BOTS;/* spenti nei test, salvo richiesta */
/* chi sono: dati fissi per sempre */
const BOTS=BOT_NAMES.slice(0,BOT_N).map((nome,i)=>{const r=botRng(i*7919+31);for(let k=0;k<4;k++)r();const u=r();
 return{i,uid:'bot'+i,nome,x0:4+Math.pow(u,1.5)*66,/* capitolo: molti all'inizio, pochi avanti */gr:.4+r()*2.6,act:.2+.78*Math.pow(r(),.8),sk:.72+r()*.56,h:7+Math.floor(r()*r()*4)+Math.floor(r()*12),fd:r(),sd:Math.floor(r()*1e9)}});
const botX=(b,w)=>Math.min(100,b.x0+b.gr*Math.max(0,w-ARN_W0)*(b.x0<15?1.6:1));
/* squadra e immagine: solo personaggi già incontrati nella storia a quel punto, cambiano ogni qualche settimana */
const botTm={};
function botTeam(b,w){const k=b.i+'-'+w;if(botTm[k])return botTm[k];const x=botX(b,w),r=botRng(b.sd+Math.floor((w+b.i)/3)*13),P=HEROES.filter(h=>!h.guest&&A[h.chibi]&&(h.start||h.rc&&typeof h.ch==='number'&&h.ch<x)),out=[];
 const keep=.85-.007*x;/* chi è avanti usa più reclute */shuffle(ELS.slice(),r).forEach((e,j)=>{const L=P.filter(h=>h.el===e&&!out.includes(h.id)),s=L.find(h=>h.start),n=L.filter(h=>!h.start);let h=!n.length||s&&r()<keep?s:n[Math.floor(r()*n.length)];if(j===3&&r()<.3){const q=P.filter(g=>!out.includes(g.id));h=q[Math.floor(r()*q.length)]||h}if(h)out.push(h.id)});
 const av=botRng(b.sd+5),av0=av(),e=av0<.35?(BOT_E[Math.floor(av()*4)]):(out[Math.floor(av()*out.length)]);return botTm[k]={ids:out,e:pfImg(e)?e:'aurea'}}
const BOT_E=['aurea','nerea','brace','silvana'];
function botSnap(b,w){const x=botX(b,w),R=pwTeam(x),t=botTeam(b,w),r=botRng(b.sd+w),gq=.78+.44*r(),T=t.ids.map(id=>{const v=.88+.24*r();return{id,a:Math.round(R.atk*gq*v),h:Math.round(R.hp/4*gq*(2-v)),cd:Math.max(1,HERO[id].sk0.cd-(x>25?1:0)),cr:Math.round(4+x*.25),cx:1.5,ab:[],pf:{},im:'',s:x>15?1:0,lv:Math.max(1,Math.round(pwI(PW.L,x)+r()*4-2)),rk:Math.min(7,Math.floor(pwI(PW.R,x)))}});
 return{T,G:{def:Math.round(Math.min(25,x*.3)),dodge:Math.round(Math.min(12,x*.12)),cure:Math.round(x*.3),guard:1,regen:0,evade:0,revive:0}}}
/* tutte le partite della settimana, con l'ora: [{t, raid:[danni…], vs:[[punti,vinta]…], ff:[ms o 0…]}] */
const botWk={},RD_BK=860;/* dalla settimana dopo il 31/12/2026 anche loro hanno la Catena Suprema: danni circa doppi */
function botWeek(b,w){const k=b.i+'-'+w;if(botWk[k])return botWk[k];const r=botRng(b.sd+w*101+7),x=botX(b,w),R=pwTeam(x,w<=ARN_W0),S0=(w*7-3)*864e5,out=[],d=botFd(b,w);for(let q=0;q<3;q++)r();
 const mood=.75+.5*r(),wild=()=>Math.exp((r()+r()+r()-1.5)*.55),nMv=[7,8.5,10][d];
 for(let g=0;g<7;g++){const act=Math.min(.97,b.act*mood*(g>4?1.12:1));if(r()>act)continue;const full=b.act>.75,two=r()<.35,L2=w>ARN_W0?botRng(b.sd+w*31+g):null,/* dalla settimana dopo il lancio VS e FF costano energia, senza limite al giorno */lim={raid:w>ARN_W0?5:3,vs:L2?Math.round(3+b.act*9*L2()):5,ff:L2?Math.round(2+b.act*8*L2()):5};
  for(let s=0;s<(two?2:1);s++){const hr=Math.max(0,Math.min(22.9,b.h-1+(s?3+r()*5:0)+(r()-.5)*4)),t=S0+(g+hr/24)*864e5,o={t,raid:[],vs:[],ff:[]};
   const n=(m,p)=>{let c=0;while(lim[m]>0&&r()<p){lim[m]--;c++}return c},base=full?.9:.45+.4*b.act;
   for(let c=n('raid',base);c--;)o.raid.push(Math.round(R.atk*(w>ARN_W0?RD_BK:430)*b.sk*wild()*(r()<.12?.45:1)));
   for(let c=n('vs',base*.92);c--;){const slot=Math.floor(r()*3),win=r()<[.72,.52,.3][slot]*(.55+.45*b.sk/1);o.vs.push(win?[[21,28,39][slot]+Math.floor(r()*8)-2+Math.floor(r()*9),1]:[5+Math.floor(r()*10),0])}
   if(r()<.75)for(let c=n('ff',base*.88);c--;){const mv=Math.max(5,Math.round((nMv+(r()+r()-1)*3.5)/Math.sqrt(b.sk))),th=(1.8+1.9*r()+1.1*r())*(1.55-.62*b.sk);o.ff.push(r()<.16-.08*b.sk?0:Math.round(mv*ARN_COST.move+Math.floor(r()*3)*ARN_COST.skill+mv*th*1000+r()*900))}
   if(o.raid.length+o.vs.length+o.ff.length&&t>BOT_T0)out.push(o)}}
 out.sort((p,q)=>p.t-q.t);return botWk[k]=out}
/* difficoltà di Fast & Furious: secondo i progressi, con qualche coraggioso e qualche prudente */
const botFd=(b,w)=>{const x=botX(b,w)+(b.fd-.5)*24;return x<20?0:x<52?1:2};
/* situazione a un certo istante */
function botAt(b,w,now){let raid=0,rn=0,pts=0,win=0,vn=0,best=0,fn=0;for(const s of botWeek(b,w)){if(s.t>now)break;s.raid.forEach(d=>{raid+=d;rn++});s.vs.forEach(([p,v])=>{pts+=p;win+=v;vn++});s.ff.forEach(m=>{fn++;if(m&&(!best||m<best))best=m});
  const q=botRng(b.sd+Math.floor(s.t/1e6));if(q()<.35)pts+=8}/* difese respinte */return{raid,rn,pts,win,vn,best,fn}}
/* quanti in gioco questa settimana (si decide una volta, così la vita del boss non balla): 100 fino a 100 veri, poi via uno alla volta */
async function botCount(w){if(botOff())return 0;const A=arnS(),W=[A.wk,...A.prev].find(q=>q.w===w);if(W&&W.bots!=null)return W.bots;let real=0;try{if(OL&&OL.raw&&OL.raw.agg)real=(await OL.raw.agg('livello')).n||0}catch(e){return BOT_N}
 const n=Math.max(0,Math.min(BOT_N,200-real));if(W){W.bots=n;save()}return n}
const botSum={};
function botRaid(n,w,now){const k=n+'-'+w+'-'+(now==null?'all':Math.floor(now/6e4));if(botSum[k]!=null)return botSum[k];let s=0;for(let i=0;i<n;i++)s+=botAt(BOTS[i],w,now==null?Infinity:now).raid;return botSum[k]=s}
/* voci di una tabella */
async function botRows(tab){if(botOff())return[];const m=/^(raid|vs|ff|torre)-(\d+)(?:-(\d))?$/.exec(tab),now=Date.now(),w=m?+m[2]:hellWeek(),n=await botCount(w),out=[];
 for(let i=0;i<n;i++){const b=BOTS[i],x=botX(b,w),row=(score,v)=>out.push({uid:b.uid,nome:b.nome,score,v,e:botTeam(b,w).e});
  if(!m){const xx=x+b.gr*(((now/864e5+3)/7)%1);if(tab==='storia'){const c=Math.floor(xx),st=Math.round(c*21*(.72+.27*((b.sd%100)/100)));row(c*100000+st,`Capitolo ${c} · ${st} ★`)}else if(tab==='livello'){const L=Math.max(3,Math.round(pwI(PW.L,xx)*1.25+(b.sd%9)-3));row(L*1e7+(b.sd%9000),`Livello ${L}`)}continue}
  if(m[1]==='torre'){const d=+m[3],r=botRng(b.sd+w*17+d*3),top=HELL_D[d],f=Math.floor(1+9*(x-top.x0*.75)/(top.x1-top.x0*.75)+r()*2.5-1),day=r()*6.5,t=(w*7-3)*864e5+day*864e5;if(f>=1&&r()<b.act*.8&&t<now&&t>BOT_T0-2*864e5){const fl=Math.min(10,f);row(fl*1e6+Math.round(604800-day*86400),`Piano ${fl}`)}continue}
  const a=botAt(b,w,now);if(m[1]==='raid'){if(a.raid)row(a.raid,arnBig(a.raid)+' danni')}else if(m[1]==='vs'){if(a.pts)row(a.pts,`${a.pts} punti · ${a.win} vinte`)}else if(a.best&&botFd(b,w)===+m[3])row(3600000-a.best,arnTime(a.best))}
 return out}
/* ---- si aggiungono alle risposte del server: tutto il resto del gioco non sa che esistono ---- */
function botWrap(){if(!OL||OL.raw||botOff())return;const R=OL;OL={...R,raw:R,
  top:async(tab,n)=>{const[a,b]=await Promise.all([R.top(tab,n),botRows(tab)]),nm=new Set(a.map(x=>String(x.nome).toLowerCase()));return a.concat(b.filter(x=>!nm.has(x.nome.toLowerCase()))).sort((p,q)=>q.score-p.score).slice(0,n)},
  rank:async(tab,s)=>{const[a,b]=await Promise.all([R.rank(tab,s),botRows(tab)]);return a+b.filter(x=>x.score>s).length},
  agg:async tab=>{const[a,b]=await Promise.all([R.agg?R.agg(tab):{n:0,s:0},botRows(tab)]);return{n:a.n+b.length,s:a.s+b.reduce((t,x)=>t+x.score,0)}},
  near:async(path,pow)=>{const w=+path.split('/')[1],n=await botCount(w),a=R.near?await R.near(path,pow).catch(()=>[]):[];
   const L=BOTS.slice(0,n).filter(b=>botAt(b,w,Date.now()).vn>0||b.act>.4).map(b=>{const sn=botSnap(b,w);return{b,sn,p:vsPow(sn)}}).sort((p,q)=>Math.abs(Math.log(p.p/pow))-Math.abs(Math.log(q.p/pow))).slice(0,26);
   return a.concat(L.map(({b,sn,p})=>({uid:b.uid,nome:b.nome,e:botTeam(b,w).e,pow:p,team:JSON.stringify(sn)})))}}}
{const oi=olInit;olInit=async function(){const r=await oi.apply(this,arguments);botWrap();return OL||r}}
/* ---- qualcuno di loro sfida anche la mia squadra: fino a 3 volte al giorno, da chi ha una forza simile ---- */
async function botAttacks(){if(botOff()||!arnOn())return[];const A=arnS(),W=A.wk.vs,w=A.wk.w,n=await botCount(w),now=Date.now(),from=Math.max(W.bt||W.en0||now,(w*7-3)*864e5),out=[];if(!W.bt){W.bt=now;save();return out}
 const mp=vsPow(vsSnap(arnTeam('vs'))),L=BOTS.slice(0,n).filter(b=>{const p=vsPow(botSnap(b,w))/mp;return p>.6&&p<1.7});W.bt=now;if(!L.length)return out;
 for(let d=Math.floor(from/864e5);d<=Math.floor(now/864e5);d++)for(let k=0;k<3;k++){const r=botRng(d*37+k*911+(OLU.uid.length?[...OLU.uid].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7):1)%1e6);r();if(r()>.42)continue;const t=(d+(7+r()*14)/24)*864e5;if(t<=from||t>now)continue;
  const b=L[Math.floor(r()*L.length)],p=vsPow(botSnap(b,w))/mp;out.push({nome:b.nome,e:botTeam(b,w).e,win:r()<Math.max(.2,Math.min(.85,.55-(p-1)*.8)),bot:1,uid:b.uid})}
 save();return out}
