/* ================= CASINÒ: IL TAVOLO VERDE (02/01/2027) =================
   Scelta di Enrico: il tavolo visto dall'alto. Tre grandi carte coperte vengono distribuite all'ingresso; quella al centro si gira e mostra il luogo del gioco e il suo titolo-logo (Enrico: niente disegni dei personaggi, niente titolo scritto).
   - un tocco su una carta di lato (o un dito che scorre) la porta al centro e la gira; un tocco su quella al centro, o il pulsante, e si gioca;
   - il gettone rosso sulla carta sono i tentativi pronti (casTodo in mulinello.js);
   - le pile sul bordo sono il saldo VERO di fiches: oro 1.000, verde 100, rosso 10.
   Immagini: cs_* da tools/grafica/importa_casino.py (emblemi e fiches sono strisce: emblema n. = posizione in CAS_G).
   Bordo della carta (c): 0 giallo dorato, 1 rosso dorato, 2 verde dorato, 3 BLU dorato, riservato al prossimo gioco (Enrico).
   Gioco nuovo = una riga in CAS_G. Regole, timer e prezzi restano nei file dei giochi. */
const CAS_G=[
 {k:'nt',c:0,id:'casNt',bg:'cas_sfondo.jpg',n:'Non t\'arrabbiare',d:'Dadi e pedine: porta tutte a casa',run:()=>ntS().g,left:g=>ntLeftTxt(g),next:()=>ntNext(),open:()=>openDadi(),rules:()=>{ntRules();const b=$('ntBack');if(b)b.onclick=casOpen}},
 {k:'ml',c:1,id:'casMl',bg:'ml_monte.jpg',n:'La Scalata del Mulinello',d:'Carte e cordate: arriva in vetta',run:()=>mlS().g,left:g=>mlLeftTxt(g),next:()=>mlNext(),open:()=>openMl(),rules:()=>{mlRules();const b=$('mlBack');if(b){b.onclick=casOpen;b.querySelector('b').textContent='Torna al Casinò'}}},
 {k:'pr',c:2,id:'casPr',bg:'cr_sfondo.jpg',n:'La Cripta dei Golem',d:()=>prDayOk()?'La Cripta del giorno ti aspetta, ed è gratis':'Logica pura: non svegliare i golem',run:()=>prS().g||prS().gd,left:g=>prLeftTxt(g),next:()=>prNext(),open:()=>openPr(),rules:()=>prRules(casOpen)}];
let casK=null;
/* pile di fiches: una pila ogni 10 dello stesso taglio, al massimo due pile d'oro */
function casStacks(fi){const L=[];let o=Math.min(20,Math.floor(fi/1000));while(o>0){L.push(['o',Math.min(10,o)]);o-=10}const v=Math.floor(fi/100)%10,r=Math.floor(fi/10)%10;if(v)L.push(['v',v]);if(r)L.push(['r',r]);if(!L.length&&fi>0)L.push(['r',1]);
 return L.map(([k,n])=>`<span class="k${k}">${Array.from({length:n},(_,i)=>`<i style="--n:${i+1}"></i>`).join('')}</span>`).join('')}
function casHTML(){const T=casTodo(),fi=ntS().fi||0;
 return`<div class="arw uibg csw" style="--ac:#ffb648;--ac2:#ffe9bf;--pbg:none"><div class="arh"><button type="button" class="arbk" id="casX" aria-label="Chiudi">‹</button><h2>Casinò</h2><div class="esm">${ntI('fic')}<b>${fmt(fi)}</b></div></div>
 <div class="arb"><div class="cst" id="casT">${CAS_G.map((g,i)=>{const t=T[g.k];return`<button type="button" class="ccd" id="${g.id}" data-i="${i}" style="--i:${i};--f:${g.c};--a:url(img/${g.bg})"><span class="ccf"><span class="ccb"><span class="ccm"></span></span><span class="cca"><span class="ccn"><img src="img/${g.k==='pr'?'cr':g.k}_titolo.webp" alt="${g.n}"></span></span></span>${t?`<span class="csp" title="${t.t}">${t.n}</span>`:''}</button>`}).join('')}</div>
 <div class="csn" aria-live="polite"><div id="casI"></div><button type="button" class="esq" id="casR" aria-label="Regole"></button></div></div>
 <div class="csr"><div class="csk" aria-hidden="true">${casStacks(fi)||'<em>Nessuna fiche, per ora</em>'}</div><button type="button" class="csb" id="casShop"><b>La cassa</b><small>negozio delle fiches</small></button></div>
 <div class="arf"><button type="button" class="csgo" id="casGo"></button></div></div>`}
function casOpen(){casSeen=true;ntBadge();const ov=$('pkov');ov.innerHTML=casHTML();ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 const T=casTodo(),N=CAS_G.length,tb=$('casT'),C=[...tb.querySelectorAll('.ccd')],calm=infOff()||window.__NTFAST||matchMedia('(prefers-reduced-motion:reduce)').matches;
 let cur=CAS_G.findIndex(g=>g.k===casK);if(cur<0||!T[CAS_G[cur].k]&&!CAS_G[cur].run())cur=Math.max(0,[CAS_G.findIndex(g=>g.run()),CAS_G.findIndex(g=>T[g.k]),cur].find(i=>i>=0)??0);
 /* misura: la carta al centro entra intera, di quelle di lato si vede tutto il medaglione */
 {const W=tb.clientWidth,H=tb.clientHeight,pg=ov.querySelector('.csw'),k=pg.clientWidth/1044;pg.style.setProperty('--tt',Math.round(870*k)+'px');pg.style.setProperty('--tb',Math.round(360*k)+'px');const m=Math.round(Math.min(W*.65,(H-30)/1.333));tb.style.setProperty('--m',m+'px');tb.style.setProperty('--dx',Math.round(W/2-m*.6*.23-3)+'px');tb.style.setProperty('--up','2px')}
 const info=()=>{const g=CAS_G[cur],r=g.run(),t=T[g.k],d=typeof g.d==='function'?g.d():g.d,nx=g.next();$('casI').innerHTML=`<p>${d}</p><p>${r?`<b>Partita in corso</b>: ${g.left(r)} alla fine`:t?`<b>${t.t}</b>${/^\d/.test(t.t)?' a disposizione':''}`:esc(nx)}</p>`;
  $('casGo').innerHTML=`<small>${g.n}</small><b>${r?'Continua':t?'Siediti al tavolo':'Guarda il tavolo'}</b>`;casK=g.k};
 const flip=(c,up,ms)=>{const f=c.firstElementChild;if(!ms||!f.animate){c.classList.toggle('up',up);return}f.animate([{transform:'scaleX(1)'},{transform:'scaleX(.02)'}],{duration:ms/2,easing:'ease-in'}).onfinish=()=>{c.classList.toggle('up',up);f.animate([{transform:'scaleX(.02)'},{transform:'scaleX(1)'}],{duration:ms/2,easing:'ease-out'})}};
 const lay=()=>C.forEach((c,i)=>{const p=(i-cur+N)%N;c.classList.remove('p0','p1','p2');c.classList.add('p'+p);c.setAttribute('aria-label',`${CAS_G[i].n}${T[CAS_G[i].k]?', '+T[CAS_G[i].k].t:''}${p?', scegli':', gioca'}`)});
 const pick=i=>{i=(i+N)%N;if(i===cur)return;const a=C[cur];cur=i;lay();flip(a,false,calm?0:260);C.forEach((c,j)=>{if(j!==i&&c!==a)c.classList.remove('up')});flip(C[i],true,calm?0:340);info()};
 const play=()=>CAS_G[cur].open();
 lay();info();
 if(calm)C[cur].classList.add('up');
 else{/* il mazziere distribuisce dall'alto, poi gira quella al centro */const H=tb.clientHeight;[1,2,0].forEach((p,n)=>{const c=C[(cur+p)%N],to=getComputedStyle(c).transform;c.animate([{transform:`translate(0,${-H}px) rotate(${p===1?-70:70}deg) scale(.7)`,opacity:0},{opacity:1,offset:.25},{transform:to==='none'?'translate(0,0)':to}],{duration:420,delay:n*130,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})});
  const c0=C[cur];setTimeout(()=>{if(c0.isConnected&&c0.classList.contains('p0')&&!c0.classList.contains('up'))flip(c0,true,340)},720)}
 let x0=null,sw=0;tb.onpointerdown=e=>{x0=e.clientX;sw=0};tb.onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>36){sw=Date.now();pick(cur+(d<0?1:-1))}};tb.onpointercancel=()=>{x0=null};
 C.forEach((c,i)=>c.onclick=()=>{if(Date.now()-sw<350)return;i===cur?play():pick(i)});
 $('casX').onclick=()=>{ov.classList.remove('on');ov.innerHTML='';ntBadge()};$('casGo').onclick=play;$('casR').onclick=()=>CAS_G[cur].rules();$('casShop').onclick=()=>{ntShopBack=casOpen;ntShop()}}
