/* ================= ARENA: AMICI E SCHEDA DEL GIOCATORE (30/12/2026) =================
   Scheda pubblica: documento schede/{uid} con i campi nome, id (ID amico senza trattini), lv, ch e «data» (JSON piccolo, vedi schMake).
   Si aggiorna da sola a ogni salvataggio nel cloud, solo se è cambiata o se sono passate 6 ore («attivo oggi»).
   Amicizie: amici/{uid}/richieste/{chi chiede} e amici/{uid}/lista/{amico} (copia da tutt'e due le parti, scritta da chi accetta).
   Giocatori simulati: tutto in locale (S.fr.bot); il 70% accetta dopo qualche ora, gli altri non rispondono. Mai su Firebase.
   Sfondi della scheda (SCH_BG): oro, risultati nell'Arena, traguardi e badge mensili. Stato in S.sch = {bg, own}. */
const FR_MAX=50,FR_DAYS=7;
const frS=()=>{if(!S.fr)S.fr={};const F=S.fr;F.sent=F.sent||{};F.bot=F.bot||{};F.known=F.known||{};return F};
const schS=()=>{if(!S.sch)S.sch={bg:'valle',own:{}};return S.sch};
/* ---- risultati di sempre nell'Arena: somma delle settimane chiuse (S.arn.car) + settimana in corso ---- */
const arnCar0=()=>({vw:0,vn:0,dw:0,rd:0,rn:0,rb:0,fo:0,ft:[0,0,0],kill:0,pod:0,win:0});
function arnCarAdd(C,o){C.vw+=o.vs.w||0;C.vn+=o.vs.n||0;C.dw+=o.vs.dw||0;C.rd+=o.raid.dmg||0;C.rn+=o.raid.n||0;C.rb=Math.max(C.rb,o.raid.best||0);C.fo+=o.ff.ok||0;if(o.ff.best&&o.ff.d>=0)C.ft[o.ff.d]=C.ft[o.ff.d]?Math.min(C.ft[o.ff.d],o.ff.best):o.ff.best;return C}
{const f=arnS;arnS=function(){const o=S.arn&&S.arn.wk,A=f();if(!A.car)A.car=arnCar0();if(o&&o!==A.wk)arnCarAdd(A.car,o);return A}}
const arnCar=()=>{const A=arnS();return arnCarAdd({...A.car,ft:[...A.car.ft]},A.wk)};
/* ---- sfondi: g = prezzo in oro, r = [condizione, testo] ---- */
const frTg=()=>TG.reduce((x,a)=>x+tgTier(a),0),frMb=()=>Object.keys(tgMo().mb).length;
const SCH_BG=[
 ['valle','La Valle','bg_menu'],['bottega','La Bottega','bg_shop'],
 ['kyoto','Autunno a Kyoto','bg_sengoku',{g:80000}],['ciliegi','Ciliegi in fiore','bg_anime',{g:80000}],['egeo','Tempio sull\'Egeo','bg_grecia',{g:80000}],['piramidi','Oro delle piramidi','bg_egitto',{g:100000}],
 ['colosseo','L\'arena di Roma','bg_roma',{g:100000}],['metropoli','La metropoli','bg_heroes',{g:120000}],['neve','Villaggio nella neve','bg_xm_v',{g:120000}],['neon','Notte al neon','bg_neon',{g:180000}],
 ['orbita','Ponte dell\'astronave','bg_orbit',{g:200000}],['porto','Porto al tramonto','nave_porto',{g:250000}],['grotta','Grotta marina','nave_bg6',{g:250000}],['casino','Il gran Casinò','cas_sfondo',{g:400000}],
 ['duelli','Teatro dei duelli','bg_arn_vs',{r:[()=>arnCar().vw>=10,'Vinci 10 sfide VS']}],['pista','La pista del tempo','bg_arn_ff',{r:[()=>arnCar().fo>=5,'Completa 5 corse di Fast & Furious']}],
 ['tana','La tana del boss','bg_arn_raid',{r:[()=>arnCar().rn>=10,'Attacca 10 volte il boss settimanale']}],['luce','Castello di luce','bg_inf_2',{r:[()=>arnCar().vw>=50,'Vinci 50 sfide VS']}],
 ['cristalli','Mare di cristallo','nave_bg7',{r:[()=>arnCar().pod>=1,'Arriva sul podio di una classifica dell\'Arena']}],['vortice','Il grande vortice','bg_inf_3',{r:[()=>arnCar().win>=1,'Arriva primo in una classifica dell\'Arena']}],
 ['meduse','Meduse lucenti','nave_bg4',{r:[()=>frMb()>=1,'Ottieni un badge mensile']}],['tempesta','Rotta nella notte','nave_bg5',{r:[()=>frMb()>=3,'Ottieni 3 badge mensili']}],
 ['dite','Le mura di Dite','bg_inf_7',{r:[()=>frTg()>=40,'Raggiungi 40 gradi nei Traguardi']}],['fiume','Il fiume di fuoco','bg_inf_8',{r:[()=>frTg()>=90,'Raggiungi 90 gradi nei Traguardi']}],['cocito','I ghiacci di Cocito','bg_inf_10',{r:[()=>frTg()>=140,'Raggiungi 140 gradi nei Traguardi']}]
 ].map(([k,n,f,o])=>({k,n,f:'img/'+f+'.jpg',...(o||{})}));
const schBg=k=>SCH_BG.find(b=>b.k===k)||SCH_BG[0];
const schHas=b=>!b.g&&!b.r||!!schS().own[b.k];
/* sfondi vinti: diventano tuoi appena raggiungi il risultato */
function schCheck(){let n=0;SCH_BG.forEach(b=>{if(b.r&&!schS().own[b.k])try{if(b.r[0]()){schS().own[b.k]=1;n++;toast('Nuovo sfondo per la tua scheda: '+b.n)}}catch(e){}});if(n)save();return n}
function schTile(b){const own=schHas(b),on=schS().bg===b.k;return`<div class="schb${on?' on':''}${own?'':' no'}"><img src="${b.f}" alt="" loading="lazy"><span><b>${esc(b.n)}</b>${own?`<button type="button" class="btn2" data-sch="${b.k}"${on?' disabled':''}>${on?'In uso':'Usa'}</button>`
 :b.g?`<button type="button" class="btn2" data-sch="${b.k}"${S.gold<b.g?' disabled':''}>${fmt(b.g)} oro</button>`:`<small>${arnImg('lucchetto')}${esc(b.r[1])}</small>`}</span></div>`}
function schBind(root,again){root.querySelectorAll('[data-sch]').forEach(b=>b.onclick=()=>{const x=schBg(b.dataset.sch);if(!schHas(x)){if(!x.g||S.gold<x.g)return;S.gold-=x.g;schS().own[x.k]=1;setGold();toast('Sfondo acquistato: '+x.n)}schS().bg=x.k;save();schUp();again()})}
function schPick(){schCheck();const draw=()=>{const c=$('modalBox'),y=c.scrollTop;c.innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Sfondo della scheda</h2><p class="note">Lo vedono i tuoi amici. Si comprano con l'oro o si vincono con Arena, Traguardi e badge mensili.</p><div class="schg">${SCH_BG.map(schTile).join('')}</div>`;
 $('modal').classList.add('on','big');c.scrollTop=y;$('cls').onclick=closeModal;schBind(c,()=>{draw();if(arnIs('amici'))frPage()})};draw()}
/* gli stessi sfondi anche in Bottega › Decori */
{const dh=decoHTML;decoHTML=function(){schCheck();return dh.apply(this,arguments)+`<h3 class="shh spxh">Sfondi della scheda giocatore</h3><p class="note shn">Per la scheda che vedono i tuoi amici nell'Arena.</p><div class="schg shn">${SCH_BG.map(schTile).join('')}</div>`}
 const bd=bindDeco;bindDeco=function(){bd.apply(this,arguments);schBind($('shop'),renderShop)}}
/* ---- la mia scheda ---- */
const schAlbum=()=>CARDS.filter(x=>x.cat!=='off'),schStars=()=>Object.values(S.stars||{}).reduce((a,b)=>a+(+b||0),0);
function schMake(){const ids=[...new Set(S.team)].filter(id=>HERO[id]&&owned(HERO[id])).slice(0,4),W=arnS().wk,H=typeof hellAll==='function'?Math.max(0,...hellAll().d.map(d=>d.best||0)):0;
 return{v:1,e:pfAv(),bg:schS().bg,fr:S.spx&&S.spx.cf||'',mo:pfS().motto||'',t:vsSnap(ids).T.map(u=>({id:u.id,im:u.im||'',lv:u.lv,rk:u.rk})),st:schStars(),h:HEROES.filter(owned).length,al:schAlbum().filter(hasCard).length,
  tp:arnPool().slice(0,8).map(h=>[h.id,S.heroes[h.id].lv]),tg:frTg(),mb:Object.keys(tgMo().mb).slice(-12),to:H,ca:arnCar(),
  wk:{w:W.w,r:W.raid.dmg,p:W.vs.pts,v:W.vs.w,f:W.ff.best,d:W.ff.d}}}
let schLast='',schT=0;
async function schUp(){if(!arnOn())return;try{const m=olMeta(S),data=JSON.stringify(schMake());if(data===schLast&&Date.now()-schT<6*36e5)return;
 await OL.set('schede/'+OLU.uid,{nome:olS().nome,id:pfIdOf(OLU.uid).replace(/-/g,''),lv:m.lv,ch:m.ch,data,ts:1});schLast=data;schT=Date.now()}catch(e){console.warn('scheda',e)}}
{const op=olProfile;olProfile=async function(){const r=await op.apply(this,arguments);await schUp();return r}}
/* ---- lettura di una scheda: i dati arrivano da altri, quindi si ripulisce tutto ---- */
const frN=(x,a,b)=>{x=+x;return isFinite(x)?Math.max(a,Math.min(b,x)):a},frMs=t=>t&&t.toMillis?t.toMillis():+t||0;
function schClean(uid,d){let j={};try{j=JSON.parse(d.data||'{}')||{}}catch(e){}const c=j.ca||{},w=j.wk||{},sn=vsClean({T:(Array.isArray(j.t)?j.t:[]).map(u=>({...u,a:1,h:1})),G:{}});
 return{uid,nome:String(d.nome||'?').slice(0,16),lv:frN(d.lv,1,200),ch:frN(d.ch,0,200),ts:frMs(d.ts),e:HERO[j.e]||SPK[j.e]?j.e:HERO[d.eroe]?d.eroe:'aurea',bg:schBg(j.bg).k,fr:SPX_FR.some(f=>f[0]===j.fr)?j.fr:'',mo:String(j.mo||'').slice(0,40),
  t:sn?sn.T.map((u,i)=>({...u,lv:frN((j.t[i]||{}).lv,1,200)})):[],st:frN(j.st,0,99999),h:frN(j.h,0,999),al:frN(j.al,0,9999),tp:(Array.isArray(j.tp)?j.tp:[]).filter(x=>x&&HERO[x[0]]).slice(0,8).map(x=>[x[0],frN(x[1],1,200)]),
  tg:frN(j.tg,0,TG.length*8),mb:(Array.isArray(j.mb)?j.mb:[]).filter(k=>/^20\d\d-(0[1-9]|1[0-2])$/.test(k)).slice(-12),to:frN(j.to,0,10),
  ca:{...Object.fromEntries(['vw','vn','dw','rd','rn','rb','fo','kill','pod','win'].map(k=>[k,frN(c[k],0,1e13)])),ft:[0,1,2].map(i=>frN((c.ft||[])[i],0,36e5))},wk:{w:frN(w.w,0,1e5),r:frN(w.r,0,1e13),p:frN(w.p,0,1e6),v:frN(w.v,0,1e5),f:frN(w.f,0,36e5),d:frN(w.d,-1,2)},ok:!!d.data}}
/* ---- ID amico: ricavato dall'uid; per i simulati da dati fissi, così ha lo stesso aspetto ---- */
function pfIdOf(u){if(!u)return'';const B=/^bot(\d+)$/.exec(u);if(B){const b=BOTS[+B[1]];u=('q'+b.sd+b.nome+b.sd*7+'KmZt9rLwXv3').slice(0,28)}
 let h=0n;for(const c of u)h=(h*131n+BigInt(c.charCodeAt(0)))%10000000000000000n;return String(h).padStart(16,'0').replace(/(\d{4})(?=\d)/g,'$1-')}
/* ---- giocatori simulati ---- */
const frBot=u=>{const m=/^bot(\d+)$/.exec(u||'');return m?BOTS[+m[1]]:null};
function botCard(b){const w=hellWeek(),x=botX(b,w),now=Date.now(),a=botAt(b,w,now),r=botRng(b.sd+909),t=botSnap(b,w).T,xx=x+b.gr*(((now/864e5+3)/7)%1),c=Math.floor(xx),ca=arnCar0(),L=botWeek(b,w).filter(s=>s.t<=now),G=SCH_BG.filter(q=>q.g&&q.g<=60000+x*5000),
  rec=HEROES.filter(h=>!h.guest&&(h.start||h.rc&&typeof h.ch==='number'&&h.ch<x));
 for(let k=Math.max(ARN_W0,w-12);k<=w;k++){const q=k===w?a:botAt(b,k,now);ca.vw+=q.win;ca.vn+=q.vn;ca.rd+=q.raid;ca.rn+=q.rn;if(q.best){const d=botFd(b,k);ca.ft[d]=ca.ft[d]?Math.min(ca.ft[d],q.best):q.best;ca.fo+=q.fn}}
 ca.dw=Math.round(ca.vn*.3);const g=r(),h=Math.max(4,Math.round(rec.length*(.55+.4*r()))),lv=Math.max(3,Math.round(pwI(PW.L,xx)*1.25+(b.sd%9)-3)),bg=ca.vw>=10&&g<.2?'duelli':ca.fo>=5&&g<.35?'pista':G.length&&g>.45?G[Math.floor(r()*G.length)].k:g>.25?'valle':'bottega';
 return{uid:b.uid,nome:b.nome,lv,ch:c,ts:L.length?L[L.length-1].t:now-(1+r()*3)*864e5,e:botTeam(b,w).e,bg,fr:r()<.3?['oro','brace','gelo','bosco'][Math.floor(r()*4)]:'',mo:PF_MOTTI[Math.floor(r()*PF_MOTTI.length)],t,st:Math.round(c*21*(.72+.27*((b.sd%100)/100))),h,
  al:Math.round(18+x*(2.2+2.4*r())),tp:[...t.map(u=>[u.id,u.lv])],tg:Math.min(TG.length*8,Math.round(14+x*(.9+.6*r()))),mb:b.act>.82?['2026-12']:[],to:Math.max(0,Math.min(10,Math.round(x/9+r()*3-1))),ca,wk:{w,r:a.raid,p:a.pts,v:a.win,f:a.best,d:botFd(b,w)},ok:true}}
/* una richiesta a un simulato: esito e ora della risposta sono fissi, la risposta arriva quando di solito gioca */
function frBotAsk(b){const r=botRng(b.sd+4242),yes=r()<.7,d=new Date(Date.now()+(.4+r()*16)*36e5);if(d.getHours()<b.h||d.getHours()>=23)d.setHours(d.getHours()>=23?b.h+24:b.h,Math.floor(r()*60));frS().bot[b.i]={t:Date.now(),at:yes?d.getTime():0,ok:0}}
/* ---- elenco amici e richieste ---- */
let FRC={t:0,L:[],R:[],err:''};const frCards={};
async function frCard(uid,force){const b=frBot(uid);if(b)return botCard(b);if(OLU&&uid===OLU.uid)return schClean(uid,{nome:pfName(),lv:plS().lv,ch:olMeta(S).ch,data:JSON.stringify(schMake()),ts:Date.now()});
 const c=frCards[uid];if(c&&!force&&Date.now()-c.t<3e5)return c.c;let d=await OL.get('schede/'+uid);if(!d)d=await OL.get('profili/'+uid);if(!d)return null;const r=schClean(uid,d);frCards[uid]={t:Date.now(),c:r};return r}
async function frLoad(force){if(!arnOn()||!OL.list)return FRC;if(!force&&Date.now()-FRC.t<6e4)return FRC;const F=frS(),me=OLU.uid,now=Date.now();let L=[],R=[],err='';
 try{[L,R]=await Promise.all([OL.list(`amici/${me}/lista`,FR_MAX+10),OL.list(`amici/${me}/richieste`,40)])}catch(e){err=String(e&&e.code||e);console.warn('amici',e)}
 L=L.map(x=>({uid:x.id,nome:String(x.nome||'?').slice(0,16),ts:frMs(x.ts)}));R=R.map(x=>({uid:x.id,nome:String(x.nome||'?').slice(0,16),e:x.e,lv:frN(x.lv,1,200),ts:frMs(x.ts)})).filter(x=>!L.some(y=>y.uid===x.uid));
 Object.entries(F.bot).forEach(([i,q])=>{if(!BOTS[i])return;if(!q.ok&&q.at&&now>=q.at)q.ok=1;if(q.ok)L.push({uid:'bot'+i,nome:BOTS[i].nome,ts:q.at});else if(!q.at&&now-q.t>FR_DAYS*864e5)delete F.bot[i]});
 if(!err){const nw=L.filter(x=>!F.known[x.uid]);if(nw.length&&F.init)toast(nw.length>1?`${nw.length} nuovi amici nell'Arena`:`${nw[0].nome} è ora tra i tuoi amici`);F.known=Object.fromEntries(L.map(x=>[x.uid,1]));F.init=1;
  Object.entries(F.sent).forEach(([u,q])=>{if(F.known[u]||now-q.t>FR_DAYS*864e5)delete F.sent[u]})}
 FRC={t:now,L,R,err};save0();arnBadge();return FRC}
const frIs=u=>FRC.L.some(x=>x.uid===u),frSent=u=>{const b=frBot(u);return b?!!(frS().bot[b.i]&&!frS().bot[b.i].ok):!!frS().sent[u]};
const frErr=e=>{console.warn('amici',e);toast(/permission/.test(String(e&&e.code||e))?'Il server non accetta ancora le amicizie: riprova più tardi':'Server non raggiungibile, riprova')};
async function frAsk(uid,nome){if(!arnNeed())return false;if(uid===OLU.uid){toast('Questa è la tua scheda');return false}await frLoad();if(frIs(uid)){toast(nome+' è già tra i tuoi amici');return false}if(frSent(uid)){toast('Richiesta già inviata a '+nome);return false}
 if(FRC.L.length>=FR_MAX){toast(`Hai già ${FR_MAX} amici: è il massimo`);return false}const b=frBot(uid);
 try{if(b)frBotAsk(b);else{const r=FRC.R.find(x=>x.uid===uid);if(r)return frAccept(r);await OL.set(`amici/${uid}/richieste/${OLU.uid}`,{nome:olS().nome,e:pfAv(),lv:plS().lv,ts:1});frS().sent[uid]={n:nome,t:Date.now()}}}catch(e){frErr(e);return false}
 save();toast('Richiesta di amicizia inviata a '+nome);return true}
async function frAccept(r){if(FRC.L.length>=FR_MAX){toast(`Hai già ${FR_MAX} amici: è il massimo`);return false}const me=OLU.uid;
 try{await OL.set(`amici/${r.uid}/lista/${me}`,{nome:olS().nome,ts:1});await OL.set(`amici/${me}/lista/${r.uid}`,{nome:r.nome,ts:1});await OL.del(`amici/${me}/richieste/${r.uid}`)}catch(e){frErr(e);return false}
 delete frS().sent[r.uid];await frLoad(1);return true}
async function frRefuse(r){try{await OL.del(`amici/${OLU.uid}/richieste/${r.uid}`)}catch(e){frErr(e);return}FRC.R=FRC.R.filter(x=>x.uid!==r.uid);arnBadge()}
async function frCancel(uid){const b=frBot(uid);if(b)delete frS().bot[b.i];else{try{await OL.del(`amici/${uid}/richieste/${OLU.uid}`)}catch(e){frErr(e);return}delete frS().sent[uid]}save()}
async function frRemove(uid){const b=frBot(uid);if(b)delete frS().bot[b.i];else try{await OL.del(`amici/${uid}/lista/${OLU.uid}`);await OL.del(`amici/${OLU.uid}/lista/${uid}`)}catch(e){frErr(e);return}delete frS().known[uid];save();await frLoad(1)}
/* ricerca per nome esatto o per ID amico */
async function frFind(q){q=q.trim().replace(/\s+/g,' ');const id=q.replace(/[^0-9]/g,'');if(/^[\d\s-]+$/.test(q)&&id.length===16){if(OL.find)for(const x of await OL.find('schede','id',id,5))if(pfIdOf(x.id).replace(/-/g,'')===id)return x.id;const n=await botCount(hellWeek()),b=BOTS.slice(0,n).find(b=>pfIdOf(b.uid).replace(/-/g,'')===id);return b?b.uid:null}
 const lc=q.toLowerCase();if(/^[a-z0-9àèéìòù _]{3,16}$/.test(lc)){const r=await OL.get('nomi/'+lc);if(r&&r.uid)return r.uid}const n=await botCount(hellWeek()),b=BOTS.slice(0,n).find(b=>b.nome.toLowerCase()===lc);return b?b.uid:null}
/* ---- disegno della scheda ---- */
const frAgo=t=>{if(!t)return'';const m=(Date.now()-t)/6e4;return m<30?'attivo ora':m<1440&&new Date(t).getDate()===new Date().getDate()?'attivo oggi':m<2880?'attivo ieri':`attivo ${Math.round(m/1440)} giorni fa`};
const frFace=(e,fr,lv)=>{const f=SPX_FR.find(q=>q[0]===fr);return`<span class="frav${fr==='arc'?' arc':''}" style="--fc:${f&&f[3]||'#e8b85a'}"><i style="background-image:url('${pfImg(e)||pfImg('aurea')}')"></i><em>${lv}</em></span>`};
const frTop=(c,big)=>`<span class="frtop">${frFace(c.e,c.fr,c.lv)}<span class="frin"><b>${esc(c.nome)}</b>${c.mo?`<small>«${esc(c.mo)}»</small>`:''}<small class="fra">Livello ${c.lv} · ${frAgo(c.ts)}</small></span></span><span class="frsp">${c.t.map(u=>`<i style="background-image:url('${vsChibi(u)}')"></i>`).join('')}</span>`;
const frCardHTML=(c,at)=>`<button type="button" class="frc" ${at} style="--bg:url('${schBg(c.bg).f}')" aria-label="Scheda di ${esc(c.nome)}">${frTop(c)}</button>`;
/* scheda completa */
async function frView(uid,nome){if(!arnNeed())return;const bx=$('modalBox');bx.innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${esc(nome||'Giocatore')}</h2><p class="note">Caricamento…</p>`;$('modal').classList.add('on','big');$('cls').onclick=closeModal;const tk=frView.k=(frView.k||0)+1;
 let c=null;try{await frLoad();c=await frCard(uid,1)}catch(e){console.warn('scheda',e)}if(tk!==frView.k||!$('modal').classList.contains('on'))return;
 if(!c){bx.querySelector('.note').textContent='Scheda non raggiungibile in questo momento.';return}
 const me=uid===OLU.uid,A=c.ca,C=CHAPTERS[c.ch]||{},tile=(v,t,i)=>`<div>${i?arnImg(i):''}<b>${v}</b><small>${t}</small></div>`,sameW=c.wk.w===hellWeek(),max=Math.max(...Object.keys(CHAPTERS).map(Number).filter(n=>n>0)),ft=A.ft.map((t,i)=>t?`<li><b>${ARN_FD[i].n}</b><span>${arnTime(t)}</span></li>`:'').join('');
 bx.innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2 class="vh">Scheda di ${esc(c.nome)}</h2><div class="frc big" style="--bg:url('${schBg(c.bg).f}')">${frTop(c,1)}</div>
 ${!c.ok?'<p class="note">Questo giocatore non ha ancora aggiornato il gioco: la scheda completa arriverà al suo prossimo accesso.</p>':`
 <h3 class="arh3">Storia</h3><p class="frch">${c.ch?`Capitolo ${c.ch}${C.n?' · '+esc(chNameOnly(C)):''}`:'All\'inizio del viaggio'}</p><div class="qbar"><i style="width:${Math.min(100,c.ch/max*100)}%"></i><span>${c.ch} / ${max}</span></div>
 <div class="arst frst">${tile(fmt(c.st),'stelle','stella')}${tile(c.to?c.to+'/10':'—','piano degli Inferi','inferi')}</div>
 <h3 class="arh3">Collezione</h3><div class="arst frst">${tile(c.h,'personaggi','amici')}${tile(fmt(c.al),'carte diverse','carta')}${tile(`${c.tg}<u>/${TG.length*8}</u>`,'traguardi','trofeo')}${tile(c.mb.length,'badge del mese','oro')}</div>
 ${c.mb.length?`<div class="frmb">${c.mb.map(k=>tgMFig(k,'on')).join('')}</div>`:''}
 ${c.tp.length?`<p class="frl">I più forti</p><div class="frtp">${c.tp.map(([id,lv])=>`<span>${arnChi(id)}<small>Liv. ${lv}</small></span>`).join('')}</div>`:''}
 <h3 class="arh3">Arena, questa settimana</h3><div class="arst frst">${tile(sameW&&c.wk.r?arnBig(c.wk.r):'—','danni al boss','boss')}${tile(sameW&&c.wk.p?fmt(c.wk.p):'—','punti VS','duello')}${tile(sameW&&c.wk.f?arnTime(c.wk.f):'—',sameW&&c.wk.f&&c.wk.d>=0?ARN_FD[c.wk.d].n:'Fast & Furious','cronometro')}</div>
 <h3 class="arh3">Arena, da sempre</h3><div class="arst frst tre">${tile(`${fmt(A.vw)}<u>/${fmt(A.vn)}</u>`,'sfide VS vinte','duello')}${tile(fmt(A.dw),'difese riuscite','scudo')}${tile(arnBig(A.rd),'danni ai boss','stella')}${tile(fmt(A.kill),'boss abbattuti','boss')}${tile(fmt(A.pod),'podi','podio')}${tile(fmt(A.win),'primi posti','corona')}</div>
 ${ft?`<ul class="frft">${ft}</ul>`:''}`}
 <div class="row2 frbt" id="frBt"></div>`;$('cls').onclick=closeModal;
 const bt=()=>{const e=$('frBt');if(!e)return;const req=FRC.R.find(x=>x.uid===uid);
  if(me){e.innerHTML='<button type="button" class="btn" id="fB">Cambia sfondo</button>';$('fB').onclick=schPick;return}
  if(frIs(uid)){e.innerHTML='<button type="button" class="btn2" id="fD">Rimuovi dagli amici</button>';$('fD').onclick=()=>{e.innerHTML=`<p class="note">Rimuovere ${esc(c.nome)} dagli amici?</p><button type="button" class="btn2" id="fN">Annulla</button><button type="button" class="btn" id="fY">Rimuovi</button>`;$('fN').onclick=bt;$('fY').onclick=async()=>{await frRemove(uid);closeModal();if(arnIs('amici'))frPage()}};return}
  if(req){e.innerHTML='<button type="button" class="btn2" id="fN">Rifiuta</button><button type="button" class="btn" id="fY">Accetta l\'amicizia</button>';$('fN').onclick=async()=>{await frRefuse(req);closeModal();if(arnIs('amici'))frPage()};$('fY').onclick=async()=>{await frAccept(req);bt();if(arnIs('amici'))frPage()};return}
  if(frSent(uid)){e.innerHTML='<button type="button" class="btn2" id="fN">Richiesta inviata · annulla</button>';$('fN').onclick=async()=>{await frCancel(uid);bt();if(arnIs('amici'))frPage()};return}
  e.innerHTML='<button type="button" class="btn" id="fY">Chiedi amicizia</button>';$('fY').onclick=async()=>{$('fY').disabled=true;await frAsk(uid,c.nome);bt();if(arnIs('amici'))frPage()}};bt()}
/* ---- pagina Amici ---- */
let frTab='a';
async function frPage(){schCheck();const on=arnOn(),F=frS();let CC=null;
 const draw=()=>{const old=$('frQ'),q=old?old.value:'',foc=old&&document.activeElement===old,sent=[...Object.entries(F.sent).map(([u,x])=>({uid:u,nome:x.n})),...Object.entries(F.bot).filter(([,x])=>!x.ok).map(([i])=>({uid:'bot'+i,nome:BOTS[i]&&BOTS[i].nome||'?'}))],
   mine=on?schClean(OLU.uid,{nome:pfName(),lv:plS().lv,ch:olMeta(S).ch,data:JSON.stringify(schMake()),ts:Date.now()}):null;
  arnShell('amici','Amici',!on?`<button type="button" class="arlog" id="arIn"><b>Accedi per giocare</b><small>Le amicizie sono legate al tuo account Google</small></button>`:`
   <div class="frme">${frCardHTML(mine,'data-fv="me"')}<div class="frmi"><span><small>Il tuo ID amico</small><b>${pfIdOf(OLU.uid)}</b></span><button type="button" class="btn2" id="frCp">Copia</button><button type="button" class="btn2" id="frBg">Sfondo</button></div></div>
   <form class="frse" id="frF"><input id="frQ" class="olin" maxlength="22" autocomplete="off" autocapitalize="off" enterkeyhint="search" placeholder="Nome o ID amico" aria-label="Nome o ID amico"><button type="submit" class="btn" id="frGo">Cerca</button></form>
   <div class="tabs oltabs frtabs"><button type="button" data-ft="a" aria-pressed="${frTab==='a'}">Amici ${CC?FRC.L.length+'/'+FR_MAX:''}</button><button type="button" data-ft="r" aria-pressed="${frTab==='r'}">Richieste${FRC.R.length?` <em>${FRC.R.length}</em>`:''}</button></div>
   ${FRC.err?`<p class="note arwn">${/permission/.test(FRC.err)?'Il server non accetta ancora le amicizie: tra poco funzioneranno.':'Server non raggiungibile: riprova tra poco.'}</p>`:''}
   ${frTab==='a'?(!CC?'<p class="note">Caricamento…</p>':CC.length?`<div class="frl1">${CC.map(c=>frCardHTML(c,`data-fv="${c.uid}"`)).join('')}</div>`:'<p class="note frno">Ancora nessun amico. Cerca qualcuno per nome o ID, oppure chiedi l\'amicizia a chi hai sfidato in VS.</p>')
    :`<h3 class="arh3">Ricevute</h3>${FRC.R.length?FRC.R.map((r,i)=>`<div class="frr"><button type="button" class="frrn" data-fv="${esc(r.uid)}">${arnAva(r.e)}<span><b>${esc(r.nome)}</b><small>Livello ${r.lv}</small></span></button><button type="button" class="frx" data-no="${i}" aria-label="Rifiuta">${arnImg('croce')||'✖'}</button><button type="button" class="frx" data-si="${i}" aria-label="Accetta">${arnImg('spunta')||'✔'}</button></div>`).join(''):'<p class="note">Nessuna richiesta da leggere.</p>'}
     <h3 class="arh3">Inviate</h3>${sent.length?sent.map(r=>`<div class="frr"><button type="button" class="frrn" data-fv="${esc(r.uid)}"><span><b>${esc(r.nome)}</b><small>in attesa di risposta</small></span></button><button type="button" class="btn2" data-an="${esc(r.uid)}">Annulla</button></div>`).join(''):'<p class="note">Nessuna richiesta in attesa.</p>'}`}`);
  const pk=$('pkov');if($('arIn')){$('arIn').onclick=arnNeed;return}
  $('frQ').value=q;if(foc)$('frQ').focus();
  $('frCp').onclick=async()=>{const t=pfIdOf(OLU.uid);try{await navigator.clipboard.writeText(t);toast('ID amico copiato')}catch(e){toast('ID amico: '+t)}};$('frBg').onclick=schPick;
  $('frF').onsubmit=async e=>{e.preventDefault();const v=$('frQ').value;if(v.trim().length<3){toast('Scrivi almeno 3 caratteri');return}$('frGo').disabled=true;let u=null,er=null;try{u=await frFind(v)}catch(x){er=x}if($('frGo'))$('frGo').disabled=false;if(er){frErr(er);return}if(!u){toast('Nessun giocatore con questo nome o ID');return}$('frQ').blur();frView(u,v.trim())};
  pk.querySelectorAll('[data-ft]').forEach(b=>b.onclick=()=>{frTab=b.dataset.ft;draw()});pk.querySelectorAll('[data-fv]').forEach(b=>b.onclick=()=>frView(b.dataset.fv==='me'?OLU.uid:b.dataset.fv));
  pk.querySelectorAll('[data-si]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=FRC.R[+b.dataset.si];if(r&&await frAccept(r))await load();draw()});pk.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=FRC.R[+b.dataset.no];if(r)await frRefuse(r);draw()});
  pk.querySelectorAll('[data-an]').forEach(b=>b.onclick=async()=>{await frCancel(b.dataset.an);draw()})};
 const load=async()=>{CC=(await Promise.all(FRC.L.map(x=>frCard(x.uid).catch(()=>null).then(c=>c||schClean(x.uid,{nome:x.nome,lv:1,ch:0}))))).sort((a,b)=>b.ts-a.ts)};
 draw();if(!on)return;await frLoad(Date.now()-FRC.t>5000);if(!arnIs('amici'))return;if(FRC.R.length&&!FRC.L.length)frTab='r';await load();if(arnIs('amici'))draw()}
/* ---- agganci: pulsante nella pagina dell'Arena, avvisi, righe delle classifiche, fine sfida, account ---- */
{const h=arnHome;arnHome=function(){const r=h.apply(this,arguments);schCheck();const lb=$('arLb');if(lb&&!$('arFr')){lb.insertAdjacentHTML('beforebegin',`<button type="button" class="btn2" id="arFr">${arnImg('amici')}Amici</button>`);$('arFr').onclick=frPage;$('arFr').classList.toggle('dot',!!FRC.R.length);
  if(arnOn())frLoad().then(()=>{const b=$('arFr');if(b)b.classList.toggle('dot',!!FRC.R.length)})}return r}}
{const f=arnBadge;arnBadge=function(){f.apply(this,arguments);const b=$('orbArena');if(b&&arnOk()&&FRC.R.length)b.classList.add('dot')}}
{const ou=olOnUser;olOnUser=async function(){FRC={t:0,L:[],R:[],err:''};const r=await ou.apply(this,arguments);if(arnOn()&&arnOk())frLoad(1);return r}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('.olrow[data-u]');if(t&&t.dataset.u&&arnOn())frView(t.dataset.u,t.dataset.n)});
{const f=arnFinish;arnFinish=function(){const o=stage&&stage.arena==='vs'&&VS&&!VS.fr&&!VS.op.ghost?VS.op:null,r=f.apply(this,arguments);if(o&&arnOn()&&!frIs(o.uid)&&!frSent(o.uid)){const p=$('arSv');if(p){p.insertAdjacentHTML('beforebegin',`<button type="button" class="btn2 frask" id="frAs">${arnImg('amici')}Chiedi amicizia a ${esc(o.nome)}</button>`);
  $('frAs').onclick=async()=>{const b=$('frAs');b.disabled=true;if(await frAsk(o.uid,o.nome))b.innerHTML=(arnImg('spunta')||'✔ ')+'Richiesta inviata';else b.disabled=false}}}return r}}
{const od=olDelete;olDelete=async function(){if(OLU)await OL.del('schede/'+OLU.uid).catch(()=>{});if(OLU&&OL.list){const u=OLU.uid;try{for(const x of await OL.list(`amici/${u}/lista`,80)){await OL.del(`amici/${x.id}/lista/${u}`).catch(()=>{});await OL.del(`amici/${u}/lista/${x.id}`).catch(()=>{})}
 for(const x of await OL.list(`amici/${u}/richieste`,80))await OL.del(`amici/${u}/richieste/${x.id}`).catch(()=>{});for(const k of Object.keys(frS().sent))await OL.del(`amici/${k}/richieste/${u}`).catch(()=>{})}catch(e){}S.fr={};FRC={t:0,L:[],R:[],err:''}}return od.apply(this,arguments)}}
GUIDE.find(g=>g.k==='arn').rows.push(['🤝','Amici','Cerca un giocatore per nome o ID, oppure chiedi l\'amicizia dopo una sfida VS. Toccando una scheda, anche dalle classifiche, vedi squadra, collezione, storia e risultati. Lo sfondo della tua scheda si sceglie da Arena › Amici o da Bottega › Decori.']);
NEWS.unshift('Arena › Amici: richieste di amicizia, schede dei giocatori e sfondi da collezionare');
