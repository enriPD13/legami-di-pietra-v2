/* ================= ACCESSO CON GOOGLE OBBLIGATORIO e DATI PER MIGLIORARE IL GIOCO (30/12/2026) =================
   Sul sito pubblico si gioca solo con l'account Google e un nome (decisione di Enrico). Chi è già entrato una volta può giocare anche
   senza rete: il blocco compare solo se non c'è mai stato un accesso o se si esce dall'account.
   Fuori dal sito (anteprima, test) il blocco è spento, salvo window.__GATE.
   I dati non hanno una raccolta a parte: stanno nel diario del salvataggio (diario.js), che sale già su salvataggi/{uid}.
   Qui si aggiungono le partite di Arena e Nave, la durata, le partite abbandonate, gli errori del gioco e gli accessi.
   Si leggono da statistiche.html (solo chi ha un documento admin/{uid} in Firestore). */
const GT_ON=()=>!!window.__GATE||/(^|\.)github\.io$/.test(location.hostname);
const gtOk=()=>!!(S.cloud&&S.cloud.uid&&S.cloud.nome);
const GT_TXT='Salviamo i tuoi progressi, i punteggi, la scheda che vedono gli altri giocatori e come vanno le partite: livelli giocati, esiti, durata, squadra usata, tempo di gioco, errori del gioco. Ci servono per tenere al sicuro il salvataggio e per migliorare il gioco. Nome ed email di Google non vengono mostrati agli altri giocatori. Puoi eliminare tutto quando vuoi dal tuo profilo.';
function gtShow(){if(!GT_ON()||$('gate'))return;const g=document.createElement('div');g.id='gate';g.setAttribute('role','dialog');g.setAttribute('aria-label','Accesso');document.body.appendChild(g);gtDraw()}
const gtHide=()=>{const g=$('gate');if(g)g.remove()};
function gtDraw(err){const g=$('gate');if(!g)return;const b=(/<button type="button" class="gsi-btn"[^]*?<\/button>/.exec(OLU?'':olHTML())||[''])[0].replace('id="olIn"','id="gtIn"');
 g.innerHTML=`<div class="gtin"><img class="gtlogo" src="img/logo_titolo.webp" alt="Legami di Pietra"><div class="gtbox">${OLU?`<h2>Quasi fatto</h2><p>Scegli il nome che vedranno gli altri giocatori.</p><button type="button" class="btn wide" id="gtNm">Scegli il nome</button>`
  :`<h2>Accedi per giocare</h2><p>Ti basta l'account Google. I tuoi progressi restano al sicuro e li ritrovi su ogni dispositivo.</p>${b}`}
  <p class="gterr" id="gtEr" role="status">${err||''}</p><details><summary>Quali dati salviamo e perché</summary><p>${GT_TXT}</p><p>Se hai meno di 14 anni, chiedi a un genitore prima di accedere.</p></details></div></div>`;
 if($('gtNm'))$('gtNm').onclick=olName;
 if($('gtIn'))$('gtIn').onclick=async()=>{/* Safari: la finestra di Google va aperta subito, senza attese prima */const er=t=>{const e=$('gtEr');if(e)e.textContent=t};
  if(!OL){er('Collegamento in corso…');await olInit();er(OL?'Pronto: tocca di nuovo il pulsante.':'Nessuna connessione: controlla la rete e riprova.');return}
  er('');try{await OL.signIn();er('Accesso riuscito, carico i progressi…')}catch(e){const c=String(e&&e.code||e&&e.message||e);if(!/cancel|closed/i.test(c)){console.warn('accesso',e);er('Accesso non riuscito: '+(OL_ERR[c]||c))}}}}
/* al cambio di stato dell'account */
{const ou=olOnUser;olOnUser=async function(){if(GT_ON()&&!OLU){gtShow();gtDraw()}const r=await ou.apply(this,arguments);if(GT_ON()){if(OLU&&gtOk()){gtHide();gtNote()}else if(OLU){gtShow();gtDraw()}}return r}}
/* con l'accesso obbligatorio il nome non si può rimandare */
{const f=olName;olName=function(){f.apply(this,arguments);if(GT_ON()&&!gtOk()){const x=$('olNx');if(x)x.textContent='Indietro'}}}
/* chi giocava già online viene avvisato una volta di che cosa registriamo */
function gtNote(){const C=olS();if(C.inf===1||window.__NODRAGON&&!window.__GATE)return;if($('modal').classList.contains('on')||document.body.classList.contains('inbattle')){setTimeout(gtNote,8000);return}
 $('modalBox').innerHTML=`<h2>I tuoi dati nel gioco</h2><p>${GT_TXT}</p><button type="button" class="btn wide" id="cls">Ho capito</button>`;$('modal').classList.add('on');$('cls').onclick=()=>{C.inf=1;save();closeModal()}}
if(GT_ON()){if(!gtOk())gtShow();if(!window.__CLMOCK)setTimeout(olInit,60)}
/* ---- diario: durata, abbandoni, Arena e Nave, errori, accessi ---- */
let diaT0=0;
const diaVr=()=>+((olVer().match(/\d+\.(\d+)/)||[])[1]||0);
{const D=diaS();if(D.cur){D.b.push({t:D.cur.t,s:D.cur.s,ch:D.cur.ch,w:0,ab:1,tm:D.cur.tm,vr:D.cur.vr});delete D.cur}const o=diaDay();o.op=(o.op||0)+1}
{const ss=startStage;startStage=function(){const r=ss.apply(this,arguments);try{if(stage){diaT0=Date.now();diaS().cur={t:Math.round(diaT0/1000),s:stage.id,ch:stage.ch,tm:S.team.join(','),vr:diaVr()};save0()}}catch(e){}return r}}
{const fi=finish;finish=function(win,retired){const D=diaS(),st=stage,open=!!D.cur,n0=D.b.length?D.b[D.b.length-1]:null,mv=moves,wv=wave,hp=team&&team.max?Math.round(100*Math.max(0,team.hp)/team.max):0,B={...BS};
 const r=fi.apply(this,arguments);try{if(open&&st){let x=D.b[D.b.length-1];if(x===n0||!x){/* Arena e Nave non passano dal «finish» comune */const n=st.waves?st.waves.length:0;
   x={t:Math.round(Date.now()/1000),s:st.id,ch:st.ch,w:win?1:0,r:retired?1:0,mv,wv:(win?n:wv)+'/'+n,hp,pw:diaPow(),lv:diaLv(),tm:(st.ids||S.team).join(','),cb:B.combo||0,sk:B.skill||0,ch2:B.chain||0};if(st.arena){x.ar=st.arena;if(st.fd!=null)x.fd=st.fd}
   D.b.push(x);if(D.b.length>DIA_MAX)D.b.splice(0,D.b.length-DIA_MAX);diaDay()[win?'bw':'bl']++}
  x.du=Math.min(3600,Math.round((Date.now()-diaT0)/1000));x.vr=diaVr();delete D.cur;save()}}catch(e){console.warn('diario',e)}return r}}
{const er=(m,w)=>{try{m=String(m||'').slice(0,160);if(!m||/ResizeObserver|Script error/.test(m))return;const D=diaS();D.e=D.e||[];const o=D.e.find(q=>q.m===m&&q.v===diaVr());if(o){o.n++;o.t=Math.round(Date.now()/1000)}else D.e.push({m,w:String(w||'').slice(0,80),v:diaVr(),n:1,t:Math.round(Date.now()/1000)});D.e=D.e.slice(-20);save0()}catch(e){}};
 addEventListener('error',e=>{if(e.message)er(e.message,(e.filename||'').split('/').pop()+':'+e.lineno)});addEventListener('unhandledrejection',e=>er('Promessa: '+(e.reason&&(e.reason.message||e.reason.code)||e.reason),stage&&stage.id))}
/* tutte le eroine ora esistono: torna la squadra salvata, se è valida (prima, con Rubina o Mulinello in squadra, a ogni apertura tornava quella iniziale) */
if(Array.isArray(TEAM0)&&TEAM0.length===4&&TEAM0.every(id=>HERO[id]&&owned(HERO[id]))){S.team=TEAM0;save()}TEAM0=null;
