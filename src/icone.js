/* ================= ICONE DISEGNATE AL POSTO DELLE EMOJI (in tutto il gioco) =================
   ⚡ energia, 💎 diamanti, ⌛ clessidre (argento, sabbia blu), ⏳ clessidra d'oro, trofei, doni, lucchetti e altre: se l'immagine docs/img/nt_ico_<nome>.webp
   esiste, ogni emoji scritta nell'interfaccia (testi, pulsanti, popup) viene sostituita da un'icona alta come il testo.
   I testi disegnati sul canvas della battaglia restano emoji. Per escludere un elemento: classe "noemo". */
/* 🗲 = abilità attiva, 💠 = abilità passiva (equipaggiamento, schede, guida); ⚡ è solo l'energia */
const EMO_ICO=Object.entries({'🗲':['eq_attiva.webp'],'💠':['eq_passiva.webp'],'⚡':['nt_ico_energia.webp'],'💎':['nt_ico_diamanti.webp'],'⌛':['nt_ico_clessidra.webp'],'⏳':['nt_ico_clessidra_oro.webp'],
 /* le altre: prima il pacchetto ic_<nome>.webp, poi un'immagine già presente nel gioco */
 '🏆':['ic_trofeo.webp','orb_arena.png'],'🎁':['ic_dono.webp'],'👹':['ic_boss.webp'],'⚔':['ic_duello.webp','orb_battle.png'],'⏱':['ic_cronometro.webp','nt_ico_tempo.webp'],'📜':['nt_ico_regole.webp'],
 '🔒':['ic_lucchetto.webp','nave_ico_bloccato.webp'],'🔐':['ic_lucchetto.webp','nave_ico_bloccato.webp'],'🛡':['ic_scudo.webp'],'🤝':['nave_ico_alleato.webp'],'🏛':['orb_arena.png'],'🎲':['nt_ico_lanci.webp'],'🪙':['nt_ico_oro.webp'],'💰':['nt_ico_oro.webp'],
 '🥇':['ic_oro.webp'],'🥈':['ic_argento.webp'],'🥉':['ic_bronzo.webp'],'👑':['ic_corona.webp']}).map(([e,L])=>[e,L.find(f=>ARTF.has(f))]).filter(([,f])=>f);
/* anche le parole delle valute dopo un numero diventano icone («4600 oro» → 4600 + monete): il numero può stare in un nodo prima («<b>50</b> oro») */
const VAL_ICO=Object.entries({oro:'nt_ico_oro.webp',diamanti:'nt_ico_diamanti.webp',energia:'nt_ico_energia.webp',fiches:'nt_ico_fiche.webp'}).filter(([,f])=>ARTF.has(f)),VAL_F=Object.fromEntries(VAL_ICO);
const VAL_W=VAL_ICO.map(([w])=>w).join('|')||'§§';
const EMO_RE=EMO_ICO.length?new RegExp('('+EMO_ICO.map(([e])=>e).join('|')+')\uFE0F?|([+−-]?\\d[\\d.,]*(?: mila| mln| mld)?)[ \u00a0]('+VAL_W+')(?![\\wàèéìòù\'’])','gi'):null,VAL_0=new RegExp('^[ \u00a0]('+VAL_W+')(?![\\wàèéìòù\'’])','i');
const valPrev=t=>{const p=t.previousSibling;return!!p&&VAL_0.test(t.nodeValue)&&/\d( mila| mln| mld)?$/i.test(p.textContent)};
const EMO_SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','OPTION','SELECT','TITLE','CANVAS']);
function emoSwap(root){if(!EMO_RE||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentNode;
  if(!p||EMO_SKIP.has(p.nodeName)||p.closest&&p.closest('.noemo,svg'))return NodeFilter.FILTER_REJECT;EMO_RE.lastIndex=0;return EMO_RE.test(t.nodeValue)||valPrev(t)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(t=>{const f=document.createDocumentFragment();let last=0;const s=t.nodeValue;EMO_RE.lastIndex=0;let m;
  const put=(src,alt,val)=>{const im=document.createElement('img');im.className='emo'+(val?' val':'');im.src='img/'+src;im.alt=alt;im.draggable=false;if(val&&typeof val==='string'){const b=document.createElement('span');b.style.whiteSpace='nowrap';b.append(val+'\u00a0',im);f.appendChild(b)}else f.appendChild(im)};/* numero e icona sempre nella stessa riga */
  if(valPrev(t)){const z=VAL_0.exec(s);f.appendChild(document.createTextNode('\u00a0'));put(VAL_F[z[1].toLowerCase()],z[1],1);last=EMO_RE.lastIndex=z[0].length}
  while((m=EMO_RE.exec(s))){const pre=s.slice(last,m.index);if(pre)f.appendChild(document.createTextNode(pre));
   if(m[3])put(VAL_F[m[3].toLowerCase()],m[3],m[2]);else put(EMO_ICO.find(([e])=>e===m[1])[1],m[1]);last=m.index+m[0].length}
  if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)})}
if(EMO_RE&&typeof MutationObserver!=='undefined'){let q=new Set(),sch=false;
 const run=()=>{sch=false;const L=[...q];q.clear();L.forEach(n=>{if(n.isConnected)emoSwap(n.nodeType===3?n.parentNode:n)})};
 new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData')q.add(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)q.add(n)})});
  if(q.size&&!sch){sch=true;requestAnimationFrame(run)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 emoSwap(document.body)}
/* icone dell'interfaccia (UIC): clessidre d'oro e d'argento disegnate; icona della scheda Squadra › Abilità */
if(ARTF.has('nt_ico_clessidra_oro.webp'))UIC.hgG='<img class="emo" src="img/nt_ico_clessidra_oro.webp" alt="">';
if(ARTF.has('nt_ico_clessidra.webp'))UIC.hgS='<img class="emo" src="img/nt_ico_clessidra.webp" alt="">';
UIC.abil=UIC.abil||'<svg class="uic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.6 6.2 6.6.5-5 4.3 1.6 6.5L12 16.5 6.2 20l1.6-6.5-5-4.3 6.6-.5z"/><path d="M12 8.5v4M10 10.5h4"/></svg>';
