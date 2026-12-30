/* ================= PROFILO GIOCATORE (dic 2026) =================
   Toccando il badge del livello si apre il profilo: immagine scelta tra le eroine e le reclute sbloccate (anello = avanzamento del livello),
   livello e PE, nome (quello online se c'è un account, altrimenti locale), motto scelto da una lista, ID amico (solo con account),
   risultati, prossimi premi, classifiche e account. La spiegazione dei PE è nella Guida › Premi e progressi (niente pulsante nel profilo).
   Il badge della pagina principale mostra la stessa immagine accanto al livello. Dati: S.prof = {av, nome, motto}. */
const PF_MOTTI=['Piacere!','Pronta all\'avventura','Una gemma alla volta','Collezionista di pietre','Nessun boss mi spaventa','Amo le catene lunghe',
 'Anello chiuso o niente','Cerco compagni di viaggio','Squadra che vince non si cambia','Viaggio nel tempo per hobby','Oggi si scende agli Inferi','Fusione dopo fusione'];
/* i titoli vinti nell'Arena (S.arn.tit) si aggiungono ai motti */
const pfMotti=()=>[...(S.arn&&S.arn.tit||[]),...PF_MOTTI];
const pfS=()=>{if(!S.prof)S.prof={av:'',nome:'',motto:PF_MOTTI[0]};return S.prof};
/* immagine di un'eroina o recluta: ritratto dei dialoghi se c'è, altrimenti la carta */
function pfImg(id){const s=SPK[id];if(s){if(s.cut)return`img/${s.img}.png?v=3`;if(s.img)return`img/${s.img}.jpg`;if(s.hero&&A[s.hero])return A[s.hero]}
 const h=HERO[id];return h&&A[h.id]||''}
const pfAvList=()=>HEROES.filter(h=>owned(h)&&pfImg(h.id));
const pfAv=()=>{const P=pfS(),L=pfAvList();return L.some(h=>h.id===P.av)?P.av:(S.team&&S.team.find(id=>L.some(h=>h.id===id)))||(L[0]&&L[0].id)||''};
const pfName=()=>(S.cloud&&S.cloud.nome)||pfS().nome||'Viaggiatore';
const pfId=()=>{const u=typeof OLU!=='undefined'&&OLU&&OLU.uid;if(!u)return'';let h=0n;for(const c of u)h=(h*131n+BigInt(c.charCodeAt(0)))%10000000000000000n;return String(h).padStart(16,'0').replace(/(\d{4})(?=\d)/g,'$1-')};
/* badge della pagina principale: immagine scelta accanto al livello */
{const pd=plDraw;plDraw=function(){const r=pd.apply(this,arguments);const b=document.getElementById('plbadge'),av=pfAv();
 if(b&&av&&!b.querySelector('.plav'))b.insertAdjacentHTML('afterbegin',`<span class="plav" style="background-image:url('${pfImg(av)}')"></span>`);return r}}
plOpen=function(){const p=plS(),need=PLXP(p.lv),pc=p.lv>=PL_MAX?100:Math.round(p.xp/need*100),av=pfAv(),id=pfId(),P=pfS();
 const nx=[p.lv+1,p.lv+2,p.lv+3].filter(L=>L<=PL_MAX),stars=Object.values(S.stars||{}).reduce((a,b)=>a+(+b||0),0),H=hellAll(),tor=Math.max(...H.d.map(d=>d.best||0));
 const st=[['Capitolo',maxCh()],['Stelle',stars],['Eroine',HEROES.filter(owned).length],['Torre',tor?`piano ${tor}`:'—']];
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button>
 <div class="pfp">${id?`<div class="pfid"><small>ID amico</small><b>${id}</b></div>`:''}
  <h2 class="vh">Profilo</h2>
  <button type="button" class="pfav" id="pfAv" style="--pc:${pc}%" aria-label="Cambia immagine"><i style="background-image:url('${pfImg(av)}')"></i><span class="pfed">✎</span></button>
  <div class="pflv">L. ${p.lv}</div><div class="pfxp">${p.lv>=PL_MAX?'livello massimo':`${dfmt(p.xp)} / ${dfmt(need)} PE`}</div>
  <button type="button" class="pfpill pfname" id="pfNm"><span>${esc(pfName())}</span><span class="pfed">✎</span></button>
  <button type="button" class="pfpill pfmot" id="pfMo">${esc(P.motto||PF_MOTTI[0])}</button>
  <div class="pfst">${st.map(([n,v])=>`<div><b>${esc(String(v))}</b><small>${n}</small></div>`).join('')}</div>
  <div class="pfbtns">${typeof olOn==='function'&&olOn()?`<button type="button" class="pfbtn" id="pfLb"><span>🏆</span>Classifiche</button>`:''}</div>
  <details class="pfnext"><summary>Prossimi premi di livello</summary>${nx.map(L=>`<p class="note"><b>Livello ${L}</b>: ${plRw(L).map(r=>esc(r.t)).join(' · ')}</p>`).join('')}</details>
  ${typeof olHTML==='function'?olHTML():''}</div>`;
 $('modal').classList.add('on');$('cls').onclick=closeModal;if(typeof olBind==='function')olBind();
 $('pfAv').onclick=pfPickAv;$('pfMo').onclick=pfPickMotto;
 $('pfNm').onclick=()=>{if(typeof OLU!=='undefined'&&OLU)olName();else pfLocalName()};
 if($('pfLb'))$('pfLb').onclick=()=>olBoards();}
function pfPickAv(){const L=pfAvList(),av=pfAv();
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Immagine del profilo</h2><p class="note">Scegli tra le eroine e le reclute che hai sbloccato.</p>
 <div class="pfgrid">${L.map(h=>`<button type="button" class="pfch${h.id===av?' on':''}" data-av="${h.id}" style="--cc:${CLSC[h.cls]||'#e8b85a'}"><i style="background-image:url('${pfImg(h.id)}')"></i><small>${esc(h.name)}</small></button>`).join('')}</div>`;
 $('modal').classList.add('on');$('cls').onclick=plOpen;
 $('modalBox').querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{pfS().av=b.dataset.av;save();const o=document.querySelector('#plbadge .plav');if(o)o.remove();plDraw();if(typeof olProfile==='function')olProfile();plOpen()})}
function pfPickMotto(){const P=pfS();
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Il tuo motto</h2>
 <div class="pfmots">${pfMotti().map((m,i)=>`<button type="button" class="pfpill${m===P.motto?' on':''}${S.arn&&S.arn.tit&&S.arn.tit.includes(m)?' tit':''}" data-m="${i}">${esc(m)}</button>`).join('')}</div>`;
 $('modal').classList.add('on');$('cls').onclick=plOpen;
 $('modalBox').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{P.motto=pfMotti()[+b.dataset.m];save();plOpen()})}
function pfLocalName(){const P=pfS();
 $('modalBox').innerHTML=`<h2>Il tuo nome</h2><p class="note">Da 3 a 16 caratteri. Per comparire nelle classifiche serve l'accesso con Google: lì sceglierai il nome pubblico.</p>
 <input id="pfN" class="olin" maxlength="16" value="${esc(P.nome||'')}" autocomplete="off" placeholder="Nome"><p class="note" id="pfNe"></p>
 <div class="row2"><button type="button" class="btn2" id="pfNx">Annulla</button><button type="button" class="btn" id="pfNo">Conferma</button></div>`;
 $('modal').classList.add('on');$('pfNx').onclick=plOpen;
 $('pfNo').onclick=()=>{const n=$('pfN').value.trim().replace(/\s+/g,' ');if(!olNameOk(n)){$('pfNe').textContent='Nome non valido: 3-16 caratteri tra lettere, numeri e spazi, senza parolacce.';return}P.nome=n;save();plOpen()}}
/* la spiegazione dei PE passa nella Guida */
{const G=GUIDE.find(g=>g.k==='pre');if(G&&!G.rows.some(r=>r[1]==='Esperienza (PE)')){const i=G.rows.findIndex(r=>r[1]==='Livello giocatore');
 G.rows.splice(i+1,0,['✨','Esperienza (PE)','Le eroine non possono superare il livello giocatore. Si sale con tutto quello che fai, e più è raro più conta: nemico 2 PE, nemico élite 6, boss 20, livello vinto 10, piano degli Inferi 5 + 2 × piano, missione 3, busta 5, premio di accesso 10, forzieri delle missioni da 10 a 50, fusione da 5 (NC) a 320 (LMAX), oggetti la metà.'])}}
