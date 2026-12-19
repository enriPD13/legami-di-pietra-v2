/* ================= ICONE DISEGNATE AL POSTO DELLE EMOJI (in tutto il gioco) =================
   ⚡ energia, 💎 diamanti, ⌛ clessidre (argento, sabbia blu), ⏳ clessidra d'oro: se l'immagine docs/img/nt_ico_<nome>.webp
   esiste, ogni emoji scritta nell'interfaccia (testi, pulsanti, popup) viene sostituita da un'icona alta come il testo.
   I testi disegnati sul canvas della battaglia restano emoji. Per escludere un elemento: classe "noemo". */
const EMO_ICO=Object.entries({'⚡':'energia','💎':'diamanti','⌛':'clessidra','⏳':'clessidra_oro'}).filter(([,n])=>ARTF.has('nt_ico_'+n+'.webp'));
const EMO_RE=EMO_ICO.length?new RegExp('('+EMO_ICO.map(([e])=>e).join('|')+')\uFE0F?','g'):null;
const EMO_SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','OPTION','SELECT','TITLE','CANVAS']);
function emoSwap(root){if(!EMO_RE||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentNode;
  if(!p||EMO_SKIP.has(p.nodeName)||p.closest&&p.closest('.noemo,svg'))return NodeFilter.FILTER_REJECT;EMO_RE.lastIndex=0;return EMO_RE.test(t.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(t=>{const f=document.createDocumentFragment();let last=0;const s=t.nodeValue;EMO_RE.lastIndex=0;let m;
  while((m=EMO_RE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));const im=document.createElement('img');
   im.className='emo';im.src='img/nt_ico_'+EMO_ICO.find(([e])=>e===m[1])[1]+'.webp';im.alt=m[1];im.draggable=false;f.appendChild(im);last=m.index+m[0].length}
  if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)})}
if(EMO_RE&&typeof MutationObserver!=='undefined'){let q=new Set(),sch=false;
 const run=()=>{sch=false;const L=[...q];q.clear();L.forEach(n=>{if(n.isConnected)emoSwap(n.nodeType===3?n.parentNode:n)})};
 new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData')q.add(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)q.add(n)})});
  if(q.size&&!sch){sch=true;requestAnimationFrame(run)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 emoSwap(document.body)}
