/* ================= PORTA DEGLI INFERI: CLASSIFICHE ONLINE E PREMI (02/01/2027) =================
   Tre classifiche settimanali, ognuna divisa per difficoltà (nove tabelle). Pagine e logiche sono quelle dell'Arena (classifiche.js, premi.js),
   con la veste degli Inferi; i banner dei giocatori restano quelli dell'online.
     idan «Più danni»  danni inferti in tutta la settimana, in tutte le discese (anche quelle perse)
     ivel «Più veloce» tempo della discesa migliore: il cronometro corre solo mentre si decide, +1,5 s a mossa e +1 s ad abilità (come Fast & Furious)
     iast «Più astuto» mosse della discesa migliore
   In ivel e iast conta prima il piano raggiunto (un unico numero: piano × 10^8 o 10^6 + resto), così partecipa chiunque superi almeno un piano.
   Tempo e mosse valgono fino all'ultimo piano superato. Si registra tutto a fine discesa (hellClose → hbBank).
   Premi: stesse fasce dell'Arena (ARN_T) × HB_RW; per ogni classifica si paga una sola difficoltà, la più ricca per il giocatore.
   Stato: S.inf.lb = settimana in corso, S.inf.lbp = settimane da pagare, S.inf.lbd = premi già contati da ritirare. */
const HB_K=['idan','ivel','iast'],HB_RW=[.3,.6,1],HB_V=1e8,HB_A=1e6,HB_T0=Date.UTC(2027,0,2,13,30);
const hbIs=k=>HB_K.includes(k),hbTab=(k,w,d)=>`${k}-${w}-${d}`;
Object.assign(ARN_M,{idan:{n:'Più danni',s:'Danni inferti',c:'#ff5a2a',c2:'#ffb07a',ic:'💥'},ivel:{n:'Più veloce',s:'Tempo di discesa',c:'#ffb02a',c2:'#ffe08a',ic:'⏱️'},iast:{n:'Più astuto',s:'Mosse usate',c:'#8fd06a',c2:'#d6f5b0',ic:'🧠'}});
Object.assign(ARN_BGF,{idan:'inf_7',ivel:'inf_3',iast:'inf_9'});
Object.assign(ARN_TIT,{idan:'Flagello degli Inferi',ivel:'Più veloce di Caronte',iast:'Volpe di Malebolge'});
Object.assign(ARN_TITP,{idan:'Terrore dei dannati',ivel:'Anima in corsa',iast:'Ingegno di Ulisse'});
Object.assign(ARN_FRM,{idan:'flegetonte',ivel:'bufera',iast:'cocito'});
SPX_FR.push(['flegetonte','Cornice del Flegetonte',0,'#ff4a1a',1],['bufera','Cornice della bufera',0,'#ffb02a',1],['cocito','Cornice di Cocito',0,'#9fe0ff',1]);
Object.assign(OL_BOARDS,Object.fromEntries(HB_K.map(k=>[k,{hid:1,arn:1,n:ARN_M[k].n,sub:ARN_M[k].s,id:d=>hbTab(k,hellWeek(),d||0),ds:HELL_D.map(D=>D.n)}])));
[['idan','Le tombe di Dite','primi 3 per danni',7],['ivel','La bufera infernale','primi 3 per velocità',3],['iast','I fossati di Malebolge','primi 3 per astuzia',9]].forEach(([k,n,c,b])=>{if(ARTF.has('bg_inf_'+b+'.jpg'))addCard({id:'arn:pod-'+k,t:'npc',r:7,n,img:'img/bg_inf_'+b+'.jpg',pack:[],cat:'spec',grp:'arn',cap:'Inferi · '+c,fx:'gold'})});
{const f=SPX_SRC.arn;SPX_SRC.arn=x=>/^arn:pod-i/.test(x.id)?'Porta degli Inferi: '+x.cap.split(' · ')[1]:f(x)}
ARN_ICF=m=>hbIs(m)?arnImg({idan:'critico',ivel:'cronometro',iast:'goblin'}[m]):arnIc0(m);
/* ---- stato ---- */
const hbNew=w=>({w,idan:[0,0,0],ivel:[0,0,0],iast:[0,0,0],n:[0,0,0]});
function hbS(){const I=infS(),w=hellWeek();if(!I.lb)I.lb=hbNew(w);if(I.lb.w!==w){if(I.lb.n.some(Boolean))I.lbp=[...(I.lbp||[]),I.lb].slice(-3);I.lb=hbNew(w)}return I.lb}
const hbMine=(k,d)=>hbS()[k][d]||0,hbDue=()=>{hbS();const I=infS();return!!((I.lbp||[]).length||I.lbd)};
const hbVel=(f,ms)=>f*HB_V+HB_V-1-Math.min(HB_V-1,Math.round(ms)),hbAst=(f,m)=>f*HB_A+HB_A-1-Math.min(HB_A-1,m);
const hbF=(k,s)=>Math.floor(s/(k==='ivel'?HB_V:HB_A)),hbN=(k,s)=>k==='ivel'?HB_V-1-s%HB_V:HB_A-1-s%HB_A;
const hbMv=n=>n+(n===1?' mossa':' mosse');
/* testo della voce: «numero unità · dettaglio», come lo legge bnVal */
function hbTxt(k,s,n){if(k==='idan')return arnBig(s)+' danni'+(n?` · ${n} ${n===1?'discesa':'discese'}`:'');const f=hbF(k,s),x=f>=HELL_N?'fino a Cocito':'piano '+f;return(k==='ivel'?arnTime(hbN(k,s))+' tempo':hbMv(hbN(k,s)))+' · '+x}
/* quanto manca per superare un punteggio */
function hbGap(k,up,me){if(k==='idan')return`Ti mancano ${arnBig(up-me+1)} danni`;const a=hbF(k,up),b=hbF(k,me);if(a>b)return`Devi scendere fino al piano ${a}`;const d=hbN(k,me)-hbN(k,up)+1;return k==='ivel'?`Ti serve un tempo più basso di ${arnTime(Math.max(10,d))}`:`Ti serve${d===1?'':'no'} ${hbMv(d)} in meno`}
/* ---- durante la battaglia: danni, mosse e tempo della discesa (HR.dan, HR.mv, HR.ms; HR.cl = situazione all'ultimo piano superato) ---- */
let hbLast=0;
function hbHit(d){if(HR&&HR.in)HR.dan=(HR.dan||0)+Math.max(0,Math.round(d))}
function hbTick(){const n=performance.now();if(HR&&HR.in&&HR.ms!=null&&hbLast&&!busy&&!document.hidden)HR.ms+=Math.min(1000,n-hbLast);hbLast=n}
{const rs=resolve;resolve=async function(ch){if(stage&&stage.hell&&HR&&HR.in&&HR.mv!=null){hbTick();HR.mv++;HR.ms+=ARN_COST.move}return rs.call(this,ch)}}
{const us=useSkill;useSkill=async function(h){if(stage&&stage.hell&&HR&&HR.in&&HR.ms!=null){hbTick();HR.ms+=ARN_COST.skill}return us.call(this,h)}}
function hbHud(){hbTick();const a=`Piano ${stage.hf} · Ondata ${Math.min(wave+1,stage.waves.length)} / ${stage.waves.length}`,b=HR&&HR.mv!=null?`${arnTime(HR.ms).replace(/,\d+/,'')}  ·  ${hbMv(HR.mv)}`:'';ctx.font='800 14px Nunito';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.lineWidth=4;ctx.strokeStyle='#000b';
 [a,b].forEach((t,i)=>{if(t){ctx.strokeText(t,16,28-DYT+i*19);ctx.fillText(t,16,28-DYT+i*19)}})}
/* ---- fine discesa: si registra e si manda ---- */
function hbBank(R){const W=hbS(),d=R.d,f=R.L.length?Math.max(...R.L):0,out={d,sc:{},rec:{},ms:R.cl?R.cl.ms:0,mv:R.cl?R.cl.mv:0,dan:R.dan||0,f};W.n[d]++;
 const put=(k,s,rec)=>{out.sc[k]=s;out.rec[k]=rec;W[k][d]=s;arnS().pend[hbTab(k,W.w,d)]={score:s,v:hbTxt(k,s,W.n[d]),n:W.n[d],e:pfAv()}};
 if(R.dan>0)put('idan',W.idan[d]+R.dan,0);
 if(f&&R.cl&&R.mv!=null){const v=hbVel(f,R.cl.ms),a=hbAst(f,R.cl.mv);if(v>W.ivel[d])put('ivel',v,1);if(a>W.iast[d])put('iast',a,1)}save();arnFlush();return out}
const hbStats=(dan,ms,mv)=>`<div class="hbst">${[['idan',arnBig(dan||0),'danni'],['ivel',arnTime(ms||0),'tempo'],['iast',mv||0,mv===1?'mossa':'mosse']].map(([k,v,t])=>`<span>${arnIc(k)}<b>${v}</b><small>${t}</small></span>`).join('')}</div>`;
/* posizioni raggiunte, sotto il risultato */
async function hbRanks(o){if(!o)return;const e=()=>$('hbRk');if(!e())return;if(!arnOn()){e().innerHTML='<p class="note">Accedi dalla pagina degli Inferi per entrare in classifica.</p>';return}
 await Promise.resolve(arnFlush()).catch(()=>{});const L=await Promise.all(HB_K.map(async k=>{const s=hbMine(k,o.d);if(!s)return'';const r=await OL.rank(hbTab(k,hellWeek(),o.d),s).catch(()=>0);return r?`<span${o.rec[k]?' class="nw"':''}>${ARN_M[k].n}<b>${r}°</b>${o.rec[k]?'<small>nuovo record</small>':''}</span>`:''}));if(e())e().innerHTML=L.join('')}
/* ---- i tre pulsanti nella pagina degli Inferi ---- */
const hbBtns=d=>`<div class="hbbs">${HB_K.map(k=>{const s=hbMine(k,d);return`<button type="button" data-hb="${k}" aria-label="Classifica ${ARN_M[k].n}">${arnIc(k)}<b>${ARN_M[k].n}</b><small id="hbR-${k}">${s?bnVal(hbTxt(k,s))[0]:'classifica'}</small></button>`}).join('')}</div>${hbDue()?`<button type="button" class="ifer hbcl" id="hbCl"><b>Premi da ritirare</b></button>`:''}`;
function hbBind(d){const pk=$('pkov');arPg='inf';delete pk.dataset.ar;pk.querySelectorAll('[data-hb]').forEach(b=>b.onclick=()=>lbPage(b.dataset.hb,d));if($('hbCl'))$('hbCl').onclick=()=>{if(arnNeed())arnClaim(HB_SRC)};
 if(arnOn())HB_K.forEach(async k=>{const s=hbMine(k,d);if(!s)return;const r=await OL.rank(hbTab(k,hellWeek(),d),s).catch(()=>0),e=$('hbR-'+k);if(r&&e&&(HR?HR.d:hellDsel())===d)e.innerHTML=`<u>${r}°</u> posto`})}
/* veste infernale sopra le pagine dell'Arena */
function hbSkin(w,k){w.classList.remove('arx');w.classList.add('uibg','infp','infl');w.style.setProperty('--pbg',`url('${arnBgUrl(k)}')`)}
const hbChest=(k,d)=>{const v=pzList(arnRwScale(ARN_T[0].rw,HB_RW[d])).find(r=>r.k==='dia').n;return`<button type="button" class="hbpz" id="hbPz">${pzChest('#ff8a3a',1)}<span><b>Premi di questa classifica</b><small>fino a ${fmt(v)} 💎 · premi esclusivi per il podio</small></span><em>›</em></button>`};
/* ---- premi di fine settimana ---- */
async function hbSettle(){hbS();const I=infS();while(!I.lbd&&(I.lbp||[]).length){const W=I.lbp[0],out=[];
  for(const k of HB_K){let b=null;for(let d=0;d<3;d++){const s=W[k][d];if(!s)continue;const tab=hbTab(k,W.w,d),[r,g]=await Promise.all([OL.rank(tab,s),arnAgg(tab)]),n=Math.max(g.n||0,r),T=arnTier(r,n),v=T.rw.find(q=>q.k==='dia').v*HB_RW[d];if(!b||v>b.v||v===b.v&&d>b.d)b={m:k,r,n,d,v,T}}if(b)out.push(b)}
  const tot=[],ext=[];out.forEach(o=>{tot.push(...arnRwScale(o.T.rw,HB_RW[o.d]));if(o.r<=3){ext.push(['card','pod-'+o.m],['tit',ARN_TITP[o.m]],['fr',ARN_FRM[o.m]]);if(o.r===1)ext.push(['tit',ARN_TIT[o.m]])}});
  I.lbp.shift();if(out.length)I.lbd={out:out.map(o=>({m:o.m,r:o.r,n:o.n,t:ARN_T.indexOf(o.T),sub:`${HELL_D[o.d].n} · premi ${pzMulTxt(HB_RW[o.d])}`})),list:pzSum(tot),ext};save()}
 return I.lbd||null}
const HB_SRC={k:'inf',due:hbDue,settle:hbSettle,get:()=>infS().lbd,clear:()=>{infS().lbd=null},home:()=>infPage(),tt:'Premi degli Inferi',note:'esclusiva degli Inferi',
 line:D=>['virgilio',D.out.some(o=>o.r<=3)?'Il vostro nome è inciso sulla porta, tra i primi tre. Laggiù non si parla d\'altro.':'La settimana è chiusa. Anche all\'Inferno i conti tornano: ecco quello che vi spetta.']};
/* ---- giocatori simulati: gli stessi 100 dell'Arena, calcolati uguali su ogni telefono. Giocano nelle stesse sessioni (botWeek), con la squadra della
   loro scheda e del VS (botSnap: attacco, Vita e colori veri di quei quattro), la stessa bravura (sk) e la stessa velocità nel decidere di Fast & Furious.
   Difficoltà: la più alta che la squadra regge. La scheda mostra come «piano degli Inferi» il più profondo raggiunto in queste discese. ---- */
const hbPw={},hbPf=(d,f)=>hbPw[d+'-'+f]=hbPw[d+'-'+f]||pwTeam(hellX(d,f));
function hbFloor(d,f){const R=hbPf(d,f),n=HELL_W(f);let T=0;for(let k=0;k<n;k++){const last=f===HELL_N&&k===n-1;T+=(3.5+.35*(f-1))*(last?1.6:1)*(k===n-1&&!last?1.1:1)}return{T,hp:T*EPB.K*R.atk*.75}}
const hbBw={};
/* forza della squadra contro un piano: at = solo attacco, k = attacco e Vita; senza un colore quelle gemme non fanno danni */
function hbBotPw(b,w){const T=botSnap(b,w).T,c=.8+.05*new Set(T.map(u=>HERO[u.id].el)).size,A=c*T.reduce((a,u)=>a+u.a,0)/4,H=T.reduce((a,u)=>a+u.h,0),f=(d,f)=>{const R=hbPf(d,f);return{at:A/R.atk,k:Math.sqrt(A/R.atk*H/R.hp)}};
 f.p=(d,n)=>Math.max(.02,Math.min(.98,1/(1+Math.exp(-(f(d,n).k*(.94+.06*b.sk)-1)*7))));f.d=f.p(2,6)>=.4?2:f.p(1,6)>=.4?1:0;return f}
function hbBot(b,w){const key=b.i+'-'+w;if(hbBw[key])return hbBw[key];const r=botRng(b.sd+w*53+11),P=hbBotPw(b,w),out=[];for(let q=0;q<3;q++)r();
 for(const s of botWeek(b,w)){if(r()>.3+.4*b.act)continue;const n=1+(r()<b.act*.3?1:0);for(let j=0;j<n;j++){const d=P.d&&r()<.15?P.d-1:P.d,u=.06+.9*r();let F=0;while(F<HELL_N&&P.p(d,F+1)>=u)F++;
   let dan=0,mv=0,ms=0;const sl=(.9+.3*r())/Math.sqrt(b.sk),th=(1.8+1.9*r()+1.1*r())*(1.55-.62*b.sk);for(let f=1;f<=Math.min(HELL_N,F+1);f++){const L=hbFloor(d,f),k=P(d,f).at;if(f<=F){const m=Math.max(HELL_W(f),Math.round(L.T*1.15*sl/Math.max(.6,k)));mv+=m;ms+=m*(ARN_COST.move+th*1000)+Math.floor(r()*3)*ARN_COST.skill;dan+=L.hp*(1.06+.2*r()+Math.max(0,k-1)*.4)}else dan+=L.hp*(.2+.6*r())}
   out.push({t:s.t+(12+j*25)*6e4,d,F,dan:Math.round(dan),mv,ms:Math.round(ms+r()*900)})}}return hbBw[key]=out}
{const f=botCard;botCard=function(b){const r=f.apply(this,arguments),now=Date.now();r.to=Math.max(0,...hbBot(b,hellWeek()).filter(q=>q.t<=now).map(q=>q.F));return r}}
const hbBn={};
{const f=botRows;botRows=async function(tab){const m=/^(idan|ivel|iast)-(\d+)-([0-2])$/.exec(tab);if(!m)return f.apply(this,arguments);if(botOff())return[];const k=m[1],w=+m[2],d=+m[3],now=Date.now(),n=await botCount(w),out=[];
 for(let i=0;i<n;i++){const b=BOTS[i];let s=0,c=0;for(const q of hbBot(b,w)){if(q.t<=HB_T0||q.t>now||q.d!==d)continue;c++;if(k==='idan')s+=q.dan;else if(q.F)s=Math.max(s,k==='ivel'?hbVel(q.F,q.ms):hbAst(q.F,q.mv))}
  if(s){const z=b.uid+Math.floor(now/36e5);out.push({uid:b.uid,nome:b.nome,score:s,v:hbTxt(k,s,c),e:botTeam(b,w).e,b:hbBn[z]=hbBn[z]||bnStr(botCard(frBot(b.uid)))})}}return out}}
/* ---- avviso sul pulsante Inferi quando ci sono premi ---- */
function hbBadge(){const b=document.querySelector('.o-hell');if(b)b.classList.toggle('dot',hellOpen()&&hbDue())}
{const sh=show;show=function(v){const r=sh.apply(this,arguments);if(v==='lobby')try{hbBadge()}catch(e){}return r}}
{const oh=openHell;openHell=async function(){const r=await oh.apply(this,arguments);if(hellOpen()){arnFlush();if(hbDue()&&arnOn()&&arPg==='inf')arnClaim(HB_SRC)}return r}}
{const b=document.querySelector('.o-hell');if(b)b.onclick=openHell}
NEWS.unshift('Inferi online: tre classifiche per difficoltà (più danni, più veloce, più astuto) con premi ogni lunedì. Ora la squadra resta la stessa per tutta la discesa');
