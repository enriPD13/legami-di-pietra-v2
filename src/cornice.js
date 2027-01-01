/* ================= CORNICE COMUNE (restyle, 01/01/2027; piano in design/restyle.md) =================
   uiPage: porta una vecchia finestra (.pkbox) nella cornice dell'Arena senza riscriverla. I nodi si spostano, quindi i pulsanti già collegati restano attivi.
   shpCover: copertina dei reparti della Bottega. */
function uiPage(o){const ov=$('pkov'),box=ov.querySelector('.pkbox');if(!box)return;const w=document.createElement('div'),close=$(o.close),h=box.querySelector('h2'),foot=[...box.querySelectorAll(':scope>.row2')].pop();
 w.className='arw uibg uip '+(o.cls||'');w.style.cssText=`--ac:${o.ac};--ac2:${o.ac2};--pbg:url(${o.bg})`;
 w.innerHTML=`<div class="arh"><button type="button" class="arbk" aria-label="Indietro">‹</button><h2>${o.t||esc(h.textContent)}</h2>${o.right||'<span></span>'}</div><div class="arb ${box.className.replace('pkbox','').replace('gsf','')}"></div>`;
 const b=w.querySelector('.arb'),back=close&&close.onclick;w.querySelector('.arbk').onclick=o.back||back||(()=>ov.classList.remove('on'));h.remove();if(close)close.remove();if(o.go&&foot)foot.appendChild($(o.go));/* pulsante principale sempre in basso */
 [...box.childNodes].forEach(n=>{if(n!==foot)b.appendChild(n)});const nn=o.info?[...b.querySelectorAll(o.info)]:[];if(nn.length){const r=document.createElement('div');r.className='arr';r.appendChild(infoB(o.t||h.textContent,nn.map(n=>n.innerHTML)));nn.forEach(n=>n.remove());const g=w.querySelector('.arh').lastElementChild;g.replaceWith(r);if(g.textContent)r.appendChild(g)}if(foot&&foot.children.length){foot.className='arf';w.appendChild(foot)}box.replaceWith(w);return w}

/* ---- Bottega: una copertina per reparto; la spiegazione sta dietro al «?» ---- */
const SHOP_CV={h:{t:'Carte personaggio',s:'Copie per le fusioni, ogni settimana diverse',ac:'#ff9a5a',ac2:'#ffe0cc',art:()=>heroArt(HERO.brace)},i:{t:'Equipaggiamento',s:'Armi e armature della settimana',ac:'#6ab8ff',ac2:'#d8ecff',art:()=>'img/rw_item.jpg'},
 c:{t:'Collezione',s:'Illustrazioni, sprite e personaggi per l\'album',ac:'#c08aff',ac2:'#eadcff',art:()=>'img/rw_card2.jpg'},inv:{t:'Vendi dallo zaino',s:'Gli oggetti che non usi diventano oro',ac:'#ffd36b',ac2:'#fff0c4',art:()=>'img/rw_gold.jpg'},
 ric:{t:'Ricordi',s:'Speciali mancanti e cornici del badge',ac:'#ff8ac0',ac2:'#ffe0ef',art:()=>'img/rw_card.jpg',n:()=>UIC.ric+'<b>'+spxS().fr+'</b> Frammenti'},deco:{t:'Decori',s:'Bordi e sfondi per la Squadra: solo aspetto',ac:'#ffd21a',ac2:'#fff3b8',art:()=>'img/bg_team.jpg'},
 dia:{t:'Diamanti',s:'Costumi, forzieri e risorse',ac:'#7de3ff',ac2:'#dcf6ff',art:()=>'img/rw_dia.jpg'}};
function shopWkTx(){const d=7-((new Date().getDay()+6)%7);return'Cambia '+(d===1?'domani':'tra '+d+' giorni')}
function shpCover(){const C=SHOP_CV[shopTab],R=$('shop');document.body.style.setProperty('--ac',C?C.ac:'#ffb648');document.body.style.setProperty('--ac2',C?C.ac2:'#ffe9bf');R.dataset.t=shopTab;if(!C)return;
 const nt=R.querySelector(shopTab==='dia'?'.dhead':'.note.shn'),tx=nt?nt.textContent.trim():'',ex=C.n?C.n():'hic'.includes(shopTab)&&shopTab!=='inv'?shopWkTx():'';if(nt&&shopTab!=='inv')nt.remove();
 const sp=R.querySelector('.spxban');if(sp)sp.remove();
 R.insertAdjacentHTML('afterbegin',`<div class="esh shcv" style="--evbg:url(img/bg_shop.jpg)"><span class="esar" style="background-image:url('${C.art()}')"></span><div class="esht"><h3>${C.t}</h3><p>${C.s}</p>${ex?`<em>${ex}</em>`:''}</div>${tx&&shopTab!=='inv'?'<button type="button" class="esq" id="shInfo" aria-label="Come funziona"></button>':''}</div>`);
 if($('shInfo'))$('shInfo').onclick=()=>{$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${C.t}</h2><p class="note">${esc(tx)}</p>`;$('modal').classList.add('on');$('cls').onclick=closeModal}}
{const rs=renderShop;renderShop=function(){const r=rs.apply(this,arguments);try{shpCover()}catch(e){console.error(e)}return r}}
/* i reparti scorrono in orizzontale: quello scelto resta in vista */
{const sh=show,cen=()=>{const b=document.querySelector('.shtabs [aria-pressed=true]');if(b)b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})};
 show=function(v){const r=sh.apply(this,arguments);if(v==='shop')setTimeout(cen,30);return r};document.querySelector('.shtabs').addEventListener('click',()=>setTimeout(cen,30))}

/* ---- fine partita: sfondo del capitolo e squadra in festa ---- */
const vcImg=(src,l,v,c)=>`<li class="vct${c?' '+c:''}"><i style="background-image:url('${src}')"></i><small>${l}</small><b>${v}</b></li>`;
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs.apply(this,arguments);try{const C=stage&&chInfo(stage.ch),ov=$('over'),h=$('overIn').querySelector('h2');ov.style.setProperty('--vbg',`url(img/${C&&C.map||'bg_map'}.jpg)`);ov.classList.toggle('lose',!win);
 if(h&&!$('overIn').querySelector('.vcteam'))h.insertAdjacentHTML('afterend',`<div class="vcteam">${S.team.map(id=>`<img src="${heroChibi(HERO[id])}" alt="" style="--c:${EL[HERO[id].el].c}">`).join('')}</div>${stage?`<p class="vcn">${esc(stage.n||'')}</p>`:''}`)}catch(e){}return r}}

{const fi=finish;finish=function(win,retired){try{const ov=$('over'),f=stage&&stage.hell&&'bg_inf_'+stage.hf+'.jpg';ov.classList.toggle('lose',!win&&!!f);f?ov.style.setProperty('--vbg',`url(img/${ARTF.has(f)?f:'inf_banner.jpg'})`):ov.style.removeProperty('--vbg')}catch(e){}return fi.apply(this,arguments)}}
/* spiegazioni dietro a un «?» (Enrico, 01/01/2027: le descrizioni in pagina danno fastidio). infoB(titolo, [testi]) crea il pulsante; i testi si leggono in una finestrella. */
function infoB(t,L){const b=document.createElement('button');b.type='button';b.className='inq';b.textContent='?';b.setAttribute('aria-label','Come funziona: '+t);
 b.onclick=e=>{e.stopPropagation();$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${esc(t)}</h2>${L.map(x=>`<p class="inp">${x}</p>`).join('')}`;$('modal').classList.remove('big','itemd');$('modal').classList.add('on');$('cls').onclick=closeModal};return b}
const infoMv=(n,to,t,pos)=>{if(!n||!to)return;to.insertAdjacentElement(pos||'beforeend',infoB(t,[n.innerHTML]));n.remove()};
/* pagine intere (.dlw: Missioni, Premi, Trama): il «?» sta nella testata. Le note lunghe rimaste altrove: due righe, si aprono al tocco */
new MutationObserver(()=>{const w=document.querySelector('#pkov .dlw');if(w){const N=[...w.querySelectorAll('.dnote,.dlb>.note:first-child')].filter(n=>w.querySelector('.tram,.qlist,.dgrid,.bagl'));if(N.length){const h=w.querySelector('.clh'),o=h.querySelector('.inq');if(o)o.remove();h.appendChild(infoB(h.querySelector('b').textContent,N.map(n=>n.innerHTML)));N.forEach(n=>n.remove())}}
 document.querySelectorAll('#pkov .uip .arb>.note:not([data-nf])').forEach(n=>{n.dataset.nf=1;if(n.textContent.length<130)return;n.classList.add('ntcl');n.innerHTML='<span>'+n.innerHTML+'</span>';n.setAttribute('role','button');n.tabIndex=0;n.onclick=()=>n.classList.toggle('op')})}).observe($('pkov'),{childList:true,subtree:true});
/* Carte: nelle Eroine accanto al primo titolo, in Speciali e Bestiario nella barra dei Frammenti */
{const rt=renderTeam;renderTeam=function(){const r=rt.apply(this,arguments),R=$('team');infoMv(R.querySelector(':scope>.note'),R.querySelector('.spxtop')||R.querySelector('.alb h3'),(ACAT.find(a=>a[0]===albCat)||['','Carte'])[1]);return r}}

/* frecce ai lati di una fila che scorre: compaiono solo dalla parte in cui c'è altro */
function scHint(el,cls){if(!el||el.parentNode.classList.contains('scw'))return;const x=el.scrollLeft,w=document.createElement('div');w.className='scw '+(cls||'');el.before(w);w.appendChild(el);el.scrollLeft=x;
 const mk=(c,t,a,d)=>{const b=document.createElement('button');b.type='button';b.className='sca '+c;b.innerHTML='<i>'+t+'</i>';b.setAttribute('aria-label',a);b.onclick=()=>el.scrollBy({left:d*el.clientWidth*.75,behavior:'smooth'});w.appendChild(b);return b},l=mk('l','‹','Vedi i precedenti',-1),r=mk('r','›','Vedi i successivi',1),
  up=()=>{if(!el.clientWidth)return;l.hidden=el.scrollLeft<12;r.hidden=el.scrollLeft+el.clientWidth>el.scrollWidth-12};
 el.addEventListener('scroll',up,{passive:true});if('ResizeObserver'in window)new ResizeObserver(up).observe(el);up();requestAnimationFrame(up)}
scHint(document.querySelector('.shtabs'),'shw');
let busCen=-1;{const sh=show;show=function(v){if(v==='summon')busCen=-1;return sh.apply(this,arguments)}}
{const rb=renderBuste;renderBuste=function(){const r=rb.apply(this,arguments),el=$('buste').querySelector('.pkrow');if(el){const n=el.children.length,i=[...el.children].findIndex(b=>b.classList.contains('sel'))+1;scHint(el);/* entrando nella pagina la busta scelta sta al centro */if(busCen!==packSel){busCen=packSel;const b=el.children[i-1];if(b)el.scrollLeft=b.offsetLeft-el.offsetLeft-(el.clientWidth-b.offsetWidth)/2}el.parentNode.insertAdjacentHTML('beforebegin',`<div class="pkh"><b>Scegli la busta</b><small>${i} di ${n}</small></div>`);const B=$('buste'),d=B.querySelector('.pkd');infoMv(d,B.querySelector('.pkh small'),'Busta scelta','afterend');const sd=B.querySelector('h3.sub'),p=[...B.querySelectorAll('.note')].find(x=>/altri collezionisti/.test(x.textContent));if(sd&&p){const t=p.querySelector('#bt2');sd.appendChild(infoB('Scelta del Destino',['Buste aperte da altri collezionisti: le 5 carte vengono coperte e mescolate, tu ne scegli una. Ogni scelta costa i cuori ♥ indicati.']));if(t)p.innerHTML='Prossimo cuore tra <b id="bt2">'+t.textContent+'</b>';else p.remove()}}return r}}
{const g=nfxGuide;nfxGuide=function(){const r=g.apply(this,arguments),t=document.querySelector('#modalBox .ngtabs');if(t){const b=t.querySelector('[aria-selected=true]');scHint(t,'ngw');if(b)t.scrollLeft=b.offsetLeft-t.clientWidth/2+b.offsetWidth/2}return r}}
/* Squadra: la spiegazione di ogni scheda sta nel «?» accanto al titolo; restano in pagina gli avvisi (.hint2, .warn) */
{const rs=renderSquad;renderSquad=function(){const r=rs.apply(this,arguments),B=document.querySelector('#squad .gbody');if(!B)return r;const N=[...B.querySelectorAll(':scope>.note:not(.hint2):not(.warn)')];
 if(gTab==='zaino'){const t=B.querySelector('.gtool b'),n=N.pop();if(t&&n&&/▲/.test(n.textContent))infoMv(n,t,'Zaino')}
 else if(N[0]){const t={form:'Formazione',abil:'Abilità',pers:'Personaggi'}[gTab]||'Squadra',h=document.createElement('div');h.className='gtit';h.innerHTML=`<b>${t}</b>`;N[0].before(h);infoMv(N[0],h,t)}return r}}
