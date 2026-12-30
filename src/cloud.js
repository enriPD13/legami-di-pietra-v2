/* ================= ONLINE: account Google, salvataggio nel cloud, classifiche (dic 2026) =================
   Progetto completo in design/online.md, regole in firebase/firestore.rules.
   Spento finché FB_CFG è vuoto: niente pulsanti, niente rete. Il salvataggio vero resta in localStorage, il cloud è una copia.
   - accesso: Google con popup (Firebase Authentication); nome pubblico scelto dal giocatore, unico (raccolta «nomi»)
   - salvataggio: salvataggi/{uid}, sale al massimo ogni 2 minuti di gioco e quando l'app va in secondo piano;
     al primo accesso, se telefono e cloud sono diversi, il giocatore sceglie quale tenere
   - classifiche: classifiche/{tabella}/voci/{uid} (torre della settimana per difficoltà, storia, livello giocatore)
   Per i test: window.__CLMOCK sostituisce Firebase con un finto server in memoria (stessa interfaccia di olReal). */
/* progetto Firebase «legami-di-pietra» (piano Spark). Non è un segreto: i dati sono protetti dalle regole (firebase/firestore.rules) */
const FB_CFG={apiKey:'AIzaSyAm92FJGI_06W-bBLGtQJ7fZ78JV59hUqg',authDomain:'legami-di-pietra.firebaseapp.com',projectId:'legami-di-pietra',
 storageBucket:'legami-di-pietra.firebasestorage.app',messagingSenderId:'287292688903',appId:'1:287292688903:web:e926b77307706c6d1e78a2'};
const FB_VER='13.5.1',OL_UP_MS=120000,OL_LB_MS=300000;
const olOn=()=>!!(window.__CLMOCK||FB_CFG.apiKey);
/* hid: raccolte dal server ma non mostrate ai giocatori (decisione di Enrico, 30/12/2026): si vedono solo le classifiche dell'Arena */
const OL_BOARDS={
 torre:{hid:1,n:'Porta degli Inferi',sub:'record della settimana',id:d=>`torre-${hellWeek()}-${d}`,ds:['Facile','Intermedio','Difficile']},
 storia:{hid:1,n:'Storia',sub:'capitolo più avanzato e stelle',id:()=>'storia'},
 livello:{hid:1,n:'Livello giocatore',sub:'livello e punti esperienza',id:()=>'livello'}};
const olS=()=>{if(!S.cloud)S.cloud={};return S.cloud};
let OL=null,OLU=null,olDirty=false,olTimer=0,olLb={};
/* ---- adattatore Firebase (caricato solo se serve) ---- */
async function olReal(){const b=`https://www.gstatic.com/firebasejs/${FB_VER}/`;
 const [A,U,F]=await Promise.all([import(b+'firebase-app.js'),import(b+'firebase-auth.js'),import(b+'firebase-firestore.js')]);
 const app=A.initializeApp(FB_CFG),auth=U.getAuth(app),db=F.getFirestore(app),R=p=>F.doc(db,...p.split('/'));
 return{onUser:cb=>U.onAuthStateChanged(auth,u=>cb(u&&{uid:u.uid})),
  signIn:()=>U.signInWithPopup(auth,new U.GoogleAuthProvider()),signOut:()=>U.signOut(auth),
  delUser:()=>auth.currentUser&&auth.currentUser.delete(),
  get:async p=>{const s=await F.getDoc(R(p));return s.exists()?s.data():null},
  set:(p,d)=>F.setDoc(R(p),{...d,...('ts' in d?{ts:F.serverTimestamp()}:{})}),
  del:p=>F.deleteDoc(R(p)),
  claim:(nameLc,uid,old)=>F.runTransaction(db,async t=>{const r=R('nomi/'+nameLc),s=await t.get(r);if(s.exists()&&s.data().uid!==uid)throw new Error('preso');
   if(!s.exists())t.set(r,{uid});if(old&&old!==nameLc)t.delete(R('nomi/'+old))}),
  top:async(tab,n)=>{const q=F.query(F.collection(db,'classifiche',tab,'voci'),F.orderBy('score','desc'),F.limit(n));return(await F.getDocs(q)).docs.map(d=>({uid:d.id,...d.data()}))},
  /* Arena: somma e numero dei punteggi (vita del boss in comune), squadre vicine per potenza, elenco di una raccolta */
  agg:async tab=>{const r=(await F.getAggregateFromServer(F.collection(db,'classifiche',tab,'voci'),{n:F.count(),s:F.sum('score')})).data();return{n:r.n||0,s:r.s||0}},
  near:async(path,pow)=>{const c=F.collection(db,...path.split('/')),q=[F.query(c,F.where('pow','>=',pow),F.orderBy('pow'),F.limit(12)),F.query(c,F.where('pow','<',pow),F.orderBy('pow','desc'),F.limit(12))];return(await Promise.all(q.map(x=>F.getDocs(x)))).flatMap(s=>s.docs.map(d=>({uid:d.id,...d.data()})))},
  list:async(path,n)=>(await F.getDocs(F.query(F.collection(db,...path.split('/')),F.limit(n)))).docs.map(d=>({id:d.id,...d.data()})),
  find:async(path,k,v,n)=>(await F.getDocs(F.query(F.collection(db,...path.split('/')),F.where(k,'==',v),F.limit(n)))).docs.map(d=>({...d.data(),id:d.id})),
  rank:async(tab,score)=>{const q=F.query(F.collection(db,'classifiche',tab,'voci'),F.where('score','>',score));return(await F.getCountFromServer(q)).data().count+1}}}
async function olInit(){if(OL||!olOn())return OL;try{OL=window.__CLMOCK||await olReal();OL.onUser(u=>{OLU=u;olOnUser()})}catch(e){OL=null;console.warn('cloud',e)}return OL}
/* ---- salvataggio ---- */
const olMeta=s=>({ch:Math.max(0,...STAGES.filter(x=>typeof x.ch==='number'&&s.stars&&s.stars[x.id]).map(x=>x.ch)),lv:(s.pl&&s.pl.lv)||1});
const olVer=()=>((document.getElementById('verTag')||{}).textContent||'').trim();
/* Caricamento: il segno «up» (ora del caricamento) va nella copia del cloud, ma qui si registra solo a caricamento riuscito.
   Prima di partire si annota «pu» (caricamento in corso): se l'app viene chiusa a metà (iPhone in secondo piano), alla riapertura
   si capisce comunque se quella copia è arrivata. Così il cloud non sembra mai «cambiato altrove» per colpa nostra. */
async function olUpload(){if(!OL||!OLU||!olS().nome)return;olDirty=false;const m=olMeta(S),C=olS(),u=Date.now();C.pu=u;save0();
 try{const data=JSON.stringify({...S,cloud:{...C,up:u,pu:0}});await OL.set('salvataggi/'+OLU.uid,{data,ts:1,ver:olVer(),ch:m.ch,lv:m.lv});
  C.up=u;C.pu=0;C.ok=Date.now();save0();olProfile();olScores()}catch(e){olDirty=true;console.warn('cloud up',e)}}
const save0=save;save=function(){save0();if(OLU&&olS().nome){olDirty=true;if(!olTimer)olTimer=setTimeout(()=>{olTimer=0;if(olDirty)olUpload()},OL_UP_MS)}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&olDirty)olUpload()});
/* copia di riserva: quando una copia viene sostituita, resta qui (sul telefono) e si può ripristinare dal profilo */
const OL_BK='legami-di-pietra-v2-riserva';
function olBackup(obj,from){try{localStorage.setItem(OL_BK,JSON.stringify({ts:Date.now(),from,m:olMeta(obj),data:JSON.stringify(obj)}))}catch(e){}}
const olBackupInfo=()=>{try{return JSON.parse(localStorage.getItem(OL_BK)||'null')}catch(e){return null}};
function olRestore(){const b=olBackupInfo();if(!b)return;const cur=S;let o;try{o=JSON.parse(b.data)}catch(e){return}
 olBackup(cur,'prima del ripristino');o.cloud={...(o.cloud||{}),...olS(),pu:0};S=o;save0();olUpload().then(()=>{toast('Copia di riserva ripristinata');setTimeout(()=>location.reload(),600)})}
/* All'avvio: di norma il cloud è la nostra ultima copia e non si chiede niente.
   Se è cambiato altrove (altro dispositivo) si prende il cloud: qui al massimo mancano gli ultimi 2 minuti, che restano nella copia di riserva.
   Si chiede solo una volta, collegando un telefono che ha già progressi suoi a un account che ne ha altri. */
async function olOnUser(){olRender();if(!OLU)return;const C=olS();
 if(C.uid&&C.uid!==OLU.uid){C.nome='';C.up=0;C.pu=0}C.uid=OLU.uid;
 let cl=null;try{cl=await OL.get('salvataggi/'+OLU.uid)}catch(e){toast('Cloud non raggiungibile: si continua sul telefono');return}
 const pr=await OL.get('profili/'+OLU.uid).catch(()=>null);if(pr&&pr.nome)C.nome=pr.nome;save0();
 if(!C.nome){olRender();olName();return}
 if(!cl){olUpload();return}
 const lm=olMeta(S),cs=(()=>{try{return JSON.parse(cl.data)}catch(e){return null}})();if(!cs)return;
 const cts=+(cs.cloud&&cs.cloud.up)||0,mine=+C.up||0,pend=+C.pu||0;
 if(cts&&(cts===mine||cts===pend)){if(cts===pend){C.up=cts;C.pu=0;save0()}olUpload();return}/* il cloud è la nostra ultima copia: si aggiorna */
 if(mine||lm.lv<=1&&lm.ch<=1){olBackup(S,'questo telefono');olTake(cs);return}/* cambiato su un altro dispositivo, o telefono senza progressi */
 olChoose(lm,{ch:cl.ch,lv:cl.lv,ts:cts},cs)}
function olTake(cs){const C=olS();cs.cloud={...(cs.cloud||{}),uid:C.uid,nome:C.nome,pu:0};S=cs;save0();toast('Progressi caricati dal cloud');setTimeout(()=>location.reload(),600)}
function olChoose(lm,cm,cs){const d=t=>t?new Date(t).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'—';
 $('modalBox').innerHTML=`<h2>Due salvataggi diversi</h2><p class="note">Su questo telefono e nel tuo account ci sono progressi diversi. Quale vuoi tenere? L'altro verrà sostituito.</p>
 <div class="olch"><button type="button" class="olopt" id="olL"><b>Questo telefono</b><span>Capitolo ${lm.ch} · livello ${lm.lv}</span><small>adesso</small></button>
 <button type="button" class="olopt" id="olC"><b>Account Google</b><span>Capitolo ${cm.ch} · livello ${cm.lv}</span><small>salvato il ${d(cm.ts)}</small></button></div>`;
 $('modal').classList.add('on');$('olL').onclick=()=>{closeModal();olBackup(cs,'account Google');olUpload();toast('Tenuti i progressi del telefono')};$('olC').onclick=()=>{closeModal();olBackup(S,'questo telefono');olTake(cs)}}
/* ---- nome pubblico ---- */
const OL_ERR={'auth/unauthorized-domain':'dominio del gioco non autorizzato in Firebase','auth/operation-not-allowed':'accesso con Google non attivato in Firebase',
 'auth/popup-blocked':'finestra bloccata dal browser, riprova','auth/network-request-failed':'nessuna connessione','auth/internal-error':'errore di Google, riprova'};
const OL_BAD=['cazz','merd','stronz','puttan','troia','fanculo','vaffan','negr','frocio','nazi','hitler','fuck','shit','bitch','porco dio','porcodio','dio cane','diocane'];
const olNameOk=n=>/^[A-Za-z0-9àèéìòùÀÈÉÌÒÙ _]{3,16}$/.test(n)&&!OL_BAD.some(w=>n.toLowerCase().replace(/[ _]/g,'').includes(w.replace(/ /g,'')));
function olName(){const C=olS();$('modalBox').innerHTML=`<h2>Il tuo nome nel gioco</h2><p class="note">Lo vedranno gli altri giocatori nelle classifiche. Da 3 a 16 caratteri: lettere, numeri, spazi. Il tuo nome e la tua email di Google restano privati.</p>
 <input id="olN" class="olin" maxlength="16" value="${esc(C.nome||'')}" autocomplete="off" placeholder="Nome"><p class="note" id="olNe"></p>
 <div class="row2"><button type="button" class="btn2" id="olNx">Più tardi</button><button type="button" class="btn" id="olNo">Conferma</button></div>`;
 $('modal').classList.add('on');$('olNx').onclick=closeModal;
 $('olNo').onclick=async()=>{const n=$('olN').value.trim().replace(/\s+/g,' ');if(!olNameOk(n)){$('olNe').textContent='Nome non valido: 3-16 caratteri tra lettere, numeri e spazi, senza parolacce.';return}
  $('olNo').disabled=true;try{await OL.claim(n.toLowerCase(),OLU.uid,C.nome&&C.nome.toLowerCase());C.nome=n;save0();await olProfile();closeModal();toast('Benvenuto, '+n+'!');olOnUser()}
  catch(e){$('olNo').disabled=false;$('olNe').textContent=String(e.message).includes('preso')?'Questo nome è già usato da un altro giocatore.':'Errore di rete, riprova.'}}}
async function olProfile(){if(!OLU||!olS().nome)return;const m=olMeta(S);try{await OL.set('profili/'+OLU.uid,{nome:olS().nome,nomeLc:olS().nome.toLowerCase(),lv:m.lv,ch:m.ch,eroe:(typeof pfAv==='function'&&pfAv())||S.team&&S.team[0]||'',ts:1})}catch(e){}}
/* ---- classifiche ---- */
function olMyScores(){const out=[],m=olMeta(S),stars=Object.values(S.stars||{}).reduce((a,b)=>a+(+b||0),0),p=S.pl||{lv:1,xp:0};
 out.push(['storia',m.ch*100000+Math.min(99999,stars),`Capitolo ${m.ch} · ${stars} ★`]);
 out.push(['livello',p.lv*10000000+Math.min(9999999,p.xp|0),`Livello ${p.lv}`]);
 if(typeof hellAll==='function'){const H=hellAll();H.d.forEach((h,d)=>{if(h.best>0){const t=h.bt||Date.now(),sec=Math.max(0,Math.min(604799,Math.round((t/1e3)-(hellWeek()*7-3)*86400)));
  out.push([OL_BOARDS.torre.id(d),h.best*1000000+(604800-sec),`Piano ${h.best}`])}})}
 return out}
async function olScores(){if(!OL||!OLU||!olS().nome)return;const C=olS();C.sc=C.sc||{};
 for(const[tab,score,v]of olMyScores()){if((C.sc[tab]||0)>=score)continue;try{await OL.set(`classifiche/${tab}/voci/${OLU.uid}`,{nome:C.nome,score,v,ts:1,ver:olVer()});C.sc[tab]=score;delete olLb[tab]}catch(e){}}save0()}
/* momento del record della torre, per lo spareggio a parità di piano */
if(typeof hellPay==='function'){const hp=hellPay;hellPay=function(f){const H=hellS(),was=H.best,r=hp.apply(this,arguments);if(H.best>was)H.bt=Date.now();return r}}
async function olBoard(tab){const c=olLb[tab];if(c&&Date.now()-c.t<OL_LB_MS)return c;const top=await OL.top(tab,50);let me=null;const C=olS();
 if(OLU&&C.sc&&C.sc[tab]){const i=top.findIndex(x=>x.uid===OLU.uid);me=i>=0?i+1:await OL.rank(tab,C.sc[tab]).catch(()=>null)}
 return olLb[tab]={t:Date.now(),top,me}}
async function olBoards(k,d){k=k||'raid';d=d!=null?d:(typeof hellDsel==='function'?hellDsel():0);const B=OL_BOARDS[k],tab=B.id(d);
 const box=$('modalBox');box.innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Classifiche</h2>
 <div class="tabs oltabs">${Object.entries(OL_BOARDS).filter(([,b])=>!b.hid).map(([q,b])=>`<button type="button" data-k="${q}" aria-pressed="${q===k}">${esc(b.n)}</button>`).join('')}</div>
 ${B.ds?`<div class="tabs oltabs old">${B.ds.map((n,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===d}">${n}</button>`).join('')}</div>`:''}
 <p class="note">${esc(B.sub)}${B.arn||k==='torre'?' · si azzera ogni lunedì':''}</p><div id="olList" class="ollist"><p class="note">Caricamento…</p></div>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;
 box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>olBoards(b.dataset.k,0));box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>olBoards(k,+b.dataset.d));
 if(!OLU||!olS().nome){$('olList').innerHTML='<p class="note">Accedi con Google e scegli un nome per vedere le classifiche e comparirci.</p>';return}
 olScores();/* i propri punteggi salgono in parallelo: la lettura non li aspetta */
 const put=h=>{const el=$('olList');if(el&&el.dataset.tab===tab)el.innerHTML=h};$('olList').dataset.tab=tab;/* la finestra può essere stata chiusa o cambiata nel frattempo */
 try{const L=await olBoard(tab),me=OLU.uid;
  put(L.top.length?L.top.map((x,i)=>`<div class="olrow${x.uid===me?' me':''}" data-u="${esc(x.uid)}" data-n="${esc(x.nome)}"><b class="${i<3?'md m'+(i+1):''}">${i+1}</b>${B.arn&&typeof arnAva==='function'?arnAva(x.e):''}<span>${esc(x.nome)}</span><em>${esc(x.v)}</em></div>`).join('')
   +(L.me&&L.me>L.top.length?`<div class="olrow me"><b>${L.me}</b><span>${esc(olS().nome)}</span><em>tu</em></div>`:''):'<p class="note">Ancora nessuno in questa classifica: sii il primo!</p>')}
 catch(e){console.warn('classifica',e);put('<p class="note">Classifica non raggiungibile in questo momento ('+esc(String(e&&e.code||e))+').</p>')}}
/* ---- account ---- */
async function olDelete(){if(!OLU)return;const uid=OLU.uid,C=olS();
 const ps=['salvataggi/'+uid,'profili/'+uid,...Object.keys(C.sc||{}).map(t=>`classifiche/${t}/voci/${uid}`),...(C.nome?['nomi/'+C.nome.toLowerCase()]:[])];
 for(const p of ps)await OL.del(p).catch(()=>{});
 try{await OL.delUser()}catch(e){toast('Per eliminare l\'account Google dal gioco serve un nuovo accesso: esci, rientra e riprova');return}
 S.cloud={};save0();toast('Account e dati online eliminati: i progressi restano su questo telefono');olRender()}
function olHTML(){if(!olOn())return'';const C=olS();
 if(!OLU)return`<div class="olbox"><b>Gioca online</b><p class="note">Accedi con Google per salvare i progressi nel tuo account, ritrovarli su un altro dispositivo e comparire nelle classifiche. Salveremo il tuo salvataggio, il nome che sceglierai, i tuoi punteggi e i progressi, che ci aiutano a migliorare il gioco; gli altri giocatori possono vedere la tua scheda (nome, squadra, collezione, risultati); l'email di Google non viene mostrata a nessuno.</p><button type="button" class="gsi-btn" id="olIn" aria-label="Accedi con Google"><svg class="gsi-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>Accedi con Google</span></button></div>`;
 const ok=C.ok?new Date(C.ok).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'non ancora';
 return`<div class="olbox"><b>Account: ${esc(C.nome||'(scegli un nome)')}</b><p class="note">Ultimo salvataggio nel cloud: ${ok}</p>
  <div class="row2"><button type="button" class="btn2" id="olLb">Classifiche</button><button type="button" class="btn2" id="olUp">Salva ora</button></div>
  <div class="row2"><button type="button" class="btn2" id="olNm">Cambia nome</button><button type="button" class="btn2" id="olOut">Esci</button></div>
  ${(()=>{const b=olBackupInfo();return b?`<button type="button" class="linkb" id="olRs">Ripristina la copia di riserva (${esc(b.from)}, ${new Date(b.ts).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})}: capitolo ${b.m.ch}, livello ${b.m.lv})</button>`:''})()}
  <button type="button" class="linkb" id="olDel">Elimina account e dati online</button></div>`}
function olBind(){const on=(id,f)=>{const b=$(id);if(b)b.onclick=f};
 on('olIn',async()=>{/* Safari blocca il popup se prima c'è un'attesa: si apre subito, solo se Firebase è già caricato */
  if(!OL){toast('Collegamento in corso, riprova tra un attimo');olInit();return}try{await OL.signIn()}catch(e){if(!/cancel|closed/i.test(String(e&&e.code||e))){const c=String(e&&e.code||e&&e.message||e);console.warn('accesso',e);toast('Accesso non riuscito: '+(OL_ERR[c]||c))}}});
 on('olLb',()=>olBoards());on('olUp',async()=>{await olUpload();toast('Salvato nel cloud');olRender()});on('olNm',olName);
 on('olOut',async()=>{if(olDirty)await olUpload();await OL.signOut();toast('Disconnesso: i progressi restano su questo telefono')});
 on('olRs',()=>{const b=olBackupInfo();if(b&&confirm(`Ripristinare la copia di riserva (capitolo ${b.m.ch}, livello ${b.m.lv})? I progressi attuali diventano la nuova copia di riserva.`))olRestore()});
 on('olDel',()=>{if(confirm('Eliminare account, salvataggio online, nome e punteggi? I progressi su questo telefono restano.'))olDelete()})}
function olRender(){const b=document.querySelector('.olbox');if(b){b.outerHTML=olHTML();olBind()}}
{const po=plOpen;plOpen=function(){const r=po.apply(this,arguments);const h=olHTML();if(h){const c=$('modalBox').querySelector('h2');c.insertAdjacentHTML('afterend',h);olBind()}/* in cima, sotto il titolo */return r}}
if(olOn())setTimeout(()=>{if(!window.__NODRAGON||window.__CLMOCK)olInit()},1500);/* nella build di test (__NODRAGON) Firebase non si carica: si usa __CLMOCK */
