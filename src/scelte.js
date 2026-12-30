/* ---- Storia ramificata: prologo, scelte, menu Trama, Ricordi ----
   Stato della storia nel salvataggio: S.sto = {f: segnalini sì/no, aff: affinità tra coppie, bil: bilancia Libertà(+)/Custodia(−), done: dilemmi risolti}.
   Regola automatica dei dilemmi: chi sosteneva l'opzione scartata perde 1 di affinità con chi sosteneva quella scelta. */
function stoS(){if(!S.sto)S.sto={f:{},aff:{},bil:0,done:{}};return S.sto}
const affKey=(a,b)=>[a,b].sort().join('|');
function affAdd(a,b,n){const s=stoS(),k=affKey(a,b);s.aff[k]=Math.max(-5,Math.min(5,(s.aff[k]||0)+n))}
function bilAdd(n){const s=stoS();s.bil=Math.max(-10,Math.min(10,s.bil+n))}
let stoIf=c=>!c||(c.all?c.all.every(x=>stoIf(x)):c.any?c.any.some(x=>stoIf(x)):c.aureaIn?!(typeof aureaOut==='function'&&aureaOut()):c.aff?(stoS().aff[affKey(c.aff[0],c.aff[1])]||0)>=c.min:(!!stoS().f[c.f])===c.v);

/* il prologo sostituisce i vecchi testi dei capitoli 1-3 */
Object.entries(PROLOGO.lv).forEach(([id,L])=>{const s=STAGES.find(x=>x.id===id);if(s){s.n=L.t;if(L.sit)s.d=L.sit}STORY[id]={pre:L.pre,post:L.post,choice:L.choice}});
/* ostacoli del tutorial: ogni livello mostra quello che Lumen spiega */
{const G={'2-1':{start:['lock',2]},'2-2':{start:['block',2]},'2-3':{start:['burn',1]},'3-4':{start:['lock',2],atk:['burn',1]},'3-6':{start:['block',2],atk:['lock',2]},'3-7':{start:['lock',1],atk:['burn',1]}};
 Object.entries(G).forEach(([id,g])=>{const s=STAGES.find(x=>x.id===id);if(s)s.gim=g})}

/* le battute con condizione compaiono solo se il segnalino corrisponde */
{const pd=playDialog;playDialog=lines=>pd((lines||[]).filter(l=>stoIf(l[2])))}

/* dilemma: due o tre posizioni sostenute da personaggi diversi */
function askChoice(id,ch){return new Promise(res=>{const box=document.createElement('div');box.className='choice on';box.setAttribute('role','dialog');box.setAttribute('aria-label','Scelta della squadra');
 box.innerHTML=`<div class="chbox"><small>La squadra deve decidere</small><p>${esc(ch.sit||'')}</p>${ch.opts.map((o,i)=>`<button type="button" class="chopt" data-i="${i}">${portrait(o.spk)}<span><b>${esc(o.lab)}</b><i>${esc(SPK[o.spk].n)}: «${esc(o.say)}»</i></span></button>`).join('')}<em>La scelta è definitiva.</em></div>`;
 document.body.appendChild(box);
 box.querySelectorAll('.chopt').forEach(b=>b.onclick=()=>{const o=ch.opts[+b.dataset.i],s=stoS();s.f[o.f]=o.v;if(o.set)Object.assign(s.f,o.set);s.done[id]=1;
  ch.opts.forEach(x=>{if(x!==o&&x.spk!==o.spk)affAdd(x.spk,o.spk,-1)});if(o.aff)o.aff.forEach(([a,c,n])=>affAdd(a,c,n));if(o.bil)bilAdd(o.bil);save();
  box.remove();playDialog([[o.spk,o.say],...(ch.after||[])]).then(res)})})}

/* menu Trama: una scena per capitolo, sbloccata finendo il capitolo */
let chDoneT=c=>(S.stars[c+'-7']||0)>0;
/* menu Trama: per ogni capitolo raggiunto, la scena di trama (se c'è, sbloccata finendo il capitolo) e le narrazioni già viste
   (dialoghi prima e dopo ogni livello), da rivedere quando si vuole. I capitoli non ancora raggiunti restano nascosti. */
function openTrama(){const ov=$('pkov'),T=PROLOGO.trama||{};
 const chs=Object.keys(CHAPTERS).map(Number).sort((a,b)=>a-b).filter(c=>STAGES.some(x=>x.ch===c&&!x.world&&(S.stars[x.id]||S.seen[x.id+'p'])));
 const nx=Object.keys(CHAPTERS).map(Number).sort((a,b)=>a-b).find(c=>!chs.includes(c));
 const chRow=c=>{const C=CHAPTERS[c],done=chDoneT(c),t=T[c],lv=STAGES.filter(x=>x.ch===c&&!x.world),st=lv.map(x=>{const S2=STORY[x.id]||{},a=S.seen[x.id+'p']&&S2.pre&&S2.pre.length,b=S.seen[x.id+'o']&&S2.post&&S2.post.length;return a||b?`<div class="trl"><span><b>${x.id}</b> ${esc(x.n)}</span>${a?`<button type="button" class="btn2" data-tp="${x.id}|pre">Prima ▶</button>`:''}${b?`<button type="button" class="btn2" data-tp="${x.id}|post">Dopo ▶</button>`:''}</div>`:''}).join(''),wi=!!(S.wish&&S.wish[c]),n=(st.match(/data-tp/g)||[]).length+(wi?1:0),[ds,dt]=dragonStars(c),
   dr=wi?`<div class="trl trdr"><span><img src="img/dlg_splendore.png" alt="" loading="lazy"><b>Splendore</b> Le sette stelle</span><button type="button" class="btn2" data-wi="${c}">Rivedi ▶</button></div>`:done?`<p class="note trdn">Le sette stelle di Splendore: ${ds} su ${dt}</p>`:'';
  return`<details class="tram" data-c="${c}"${c===(chs.includes(openTrama.c)?openTrama.c:chs[chs.length-1])?' open':''}><summary><b>${esc(chShort(C,c))} · ${esc(chNameOnly(C))}</b><small>${done?'Capitolo completato':'In corso'} · ${n} ${n===1?'scena':'scene'}</small></summary>
   ${t?(done?`<div class="trs"><h4>Racconta ${esc(SPK[t.pov]?SPK[t.pov].n:'')}</h4><p>${esc(t.t)}</p></div>`:'<p class="note">🔒 Il racconto del capitolo si sblocca completandolo.</p>'):(C.d?(done?`<p class="trd">${esc(C.d)}</p>`:'<p class="note">🔒 La sinossi del capitolo si svela completandolo.</p>'):'')}
   ${st||'<p class="note">Nessuna scena vista finora.</p>'}${dr}</details>`};
 ov.innerHTML=`<div class="dlw trw"><div class="clh dlh"><b>Trama</b><button type="button" class="clx" id="trx" aria-label="Chiudi">✕</button></div><div class="dlb"><p class="note">Le scene si sbloccano giocando la storia: tocca ▶ per rivederle.</p>${chs.length?chs.map(chRow).join(''):'<p class="note">Gioca il primo livello per iniziare la storia.</p>'}${nx?`<div class="tram lock"><b>🔒 ${esc(chShort(CHAPTERS[nx],nx))}</b><small>Si apre avanzando nella storia</small></div>`:''}</div></div>`;
 ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;$('trx').onclick=()=>{openTrama.c=0;ov.classList.remove('on')};
 ov.querySelectorAll('[data-tp]').forEach(b=>b.onclick=async()=>{const[id,k]=b.dataset.tp.split('|'),L=(STORY[id]||{})[k];if(!L)return;ov.classList.remove('on');openTrama.c=+id.split('-')[0];await playDialog(L);openTrama()});
 ov.querySelectorAll('[data-wi]').forEach(b=>b.onclick=async()=>{const c=+b.dataset.wi;openTrama.c=c;await dragonDivine(c,1);openTrama()});
 const op=ov.querySelector('.tram[open]');if(op)setTimeout(()=>op.scrollIntoView({block:'start'}),50)}
{const side=document.querySelector('.side');if(side&&!side.querySelector('[data-side=trama]')){const b=document.createElement('button');b.type='button';b.dataset.side='trama';
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z" fill="#f3dfb0"/><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z" fill="#ffd36b"/><path d="M6 8h5M6 11h5M14 8h4M14 11h4" stroke="#7a4a10" stroke-width="1.5"/></svg><span>Trama</span>';
 b.onclick=()=>openTrama();side.appendChild(b)}}

/* Ricordi delle eroine nella scheda della carta: il ricordo n si sblocca finendo il capitolo n del prologo */
function ricordiHTML(h){const r=PROLOGO.ric[h.id];if(!r)return'';const lab=['Leggero','Profondo','Intimo'];
 return`<div class="ricordi"><h3>Ricordi</h3>${r.map((t,i)=>chDoneT(i+1)?`<details><summary>Ricordo ${i+1} · ${lab[i]}</summary><p>${esc(t)}</p></details>`:`<div class="rlock">🔒 Ricordo ${i+1}: completa il capitolo ${i+1}</div>`).join('')}</div>`}
