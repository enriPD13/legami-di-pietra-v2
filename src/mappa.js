/* ================= PAGINA MISSIONE (02/01/2027) =================
   Una schermata ferma: nome del capitolo con periodo e tipo, mappa nella cornice del suo periodo, stelle raccolte in fondo. Toccando il nome si apre l'indice.
   Tappe, taglio e sentiero di ogni mappa: src/mappe_dati.js, generato da tools/grafica/tappe_mappe.py (posizioni scelte a mano in tappe_mano.json).
   Cornici: tools/grafica/cornici_mappa.py. In gioco si dice sempre «Capitolo N»: epoca e filler restano solo nei documenti. */
const MAP_PER=('Prima del viaggio|Prima del viaggio|Prima del viaggio|Fino al 10.000 a.C.|Fino al 10.000 a.C.|10.000 – 3500 a.C.|10.000 – 3500 a.C.|3500 – 1200 a.C.|3500 – 1200 a.C.|2000 – 1100 a.C.|2000 – 1100 a.C.|1200 – 600 a.C.|1200 – 600 a.C.|800 – 200 a.C.|800 – 200 a.C.|'
 +'V secolo a.C.|V secolo a.C.|336 – 31 a.C.|336 – 31 a.C.|509 – 27 a.C.|509 – 27 a.C.|221 – 206 a.C.|221 – 206 a.C.|27 a.C. – 180 d.C.|27 a.C. – 180 d.C.|220 – 280 d.C.|206 a.C. – 220 d.C.|III – IV secolo|III – IV secolo|V secolo|V secolo|VI secolo|VI secolo|VII secolo|VII secolo|'
 +'VIII – IX secolo|VIII – IX secolo|793 – 1066|793 – 1066|VIII – XIII secolo|960 – 1279|VIII – XIII secolo|960 – 1279|XI secolo|XI secolo|1096 – 1291|1096 – 1291|XI – XIII secolo|XI – XIII secolo|1206 – 1368|1206 – 1368|1347 – 1352|1347 – 1352|'
 +'XV – XVI secolo|XV – XVI secolo|1453|1453|1492 – 1522|1492 – 1522|1519 – 1572|1519 – 1572|XVI secolo|XVI secolo|1543 – 1687|1543 – 1687|1603 – 1868|1603 – 1868|1618 – 1648|1618 – 1648|1643 – 1715|1643 – 1715|XVIII secolo|XVIII secolo|'
 +'1760 – 1840|1760 – 1840|1775 – 1783|1775 – 1783|1789 – 1815|1789 – 1815|1815 – 1848|1815 – 1848|1848 – 1871|1848 – 1871|1861 – 1865|1861 – 1865|1870 – 1914|1870 – 1914|1914 – 1918|1914 – 1918|1917 – 1922|1917 – 1922|1929 – 1939|1929 – 1939|1939 – 1945|1939 – 1945|'
 +'1947 – 1991|1947 – 1991|1945 – 1975|1945 – 1975|1961 – 1989|1961 – 1989|Dal 1990 a oggi|Futuro prossimo|Fuori dal tempo').split('|');
/* periodi: [ultimo capitolo, cornice, nome nell'indice] */
const MAP_ERE=[[3,'fiaba','Il prologo'],[7,'pietra','Età della Pietra'],[13,'bronzo','Età dei Metalli'],[33,'marmo','Mondo antico'],[53,'quercia','Medioevo'],[73,'oro','Età moderna'],[87,'rame','Età del vapore'],[101,'acciaio','Novecento'],[103,'neon','Oggi e domani'],[999,'vespero','Vespero']];
const MAP_TB={G:'fiaba',B4:'marmo',B5:'marmo',B6:'marmo',B7:'quercia',B8:'fiaba',B9:'acciaio',B10:'neon',B11:'neon'};
const mapTh=c=>typeof c==='number'?MAP_ERE.find(e=>c<=e[0])[1]:MAP_TB[c]||(String(c).slice(0,2)==='XN'?'gelo':'vespero');
const mapTipo=c=>typeof c!=='number'?(BCH[c]&&BCH[c].lab)||'Mondo bonus':c<=3?'Prologo':c>=104?'Finale':EPOCHE[c-4]&&EPOCHE[c-4].kind==='filler'?'Racconto fantastico':'Storia';
const mapPer=c=>typeof c==='number'?MAP_PER[c-1]||'':'';
/* mappe proprie dei capitoli del prologo (02/01/2027) */
[1,2,3].forEach(c=>{const m='map_c0'+c;if(ARTF.has(m+'.jpg'))CHAPTERS[c].map=m});
/* solo «Capitolo N» e nome senza etichetta */
const chShort=(C,k)=>((C.lab||'Capitolo '+k).split(' · ')[0]),chNameOnly=C=>C.lab&&C.n.includes(' · ')?C.n.split(' · ').slice(1).join(' · '):C.n;
const mapTit=c=>typeof c==='number'?'Capitolo '+c:chShort(BCH[c],c);
const mapCiclo=C=>/Ciclo/.test(C.lab||'')?(C.lab||'').split(' · ').slice(1).join(' · '):'';
const mapStars=c=>{const a=STAGES.filter(s=>s.ch===c);return[a.reduce((t,s)=>t+Math.min(3,S.stars[s.id]||0),0),a.length*3]};
const mapOpen=c=>{const i=STAGES.findIndex(s=>s.ch===c);return i>=0&&unlocked(i)};
/* il boss resta in ombra finché non lo si è incontrato almeno una volta */
const mapMet=s=>!!(S.stars[s.id]||S.seen[s.id+'p']||S.seen['b:'+s.id]);
/* punti della mappa: quelli posati sulle strade, altrimenti quelli del capitolo (le mappe larghe si stringono per stare nello schermo) */
function mapPts(c,L){const C=chInfo(c),D=MAP_DT[(C.map||'bg_map')+'_'+c]||MAP_DT[C.map];if(D&&D.p.length===L.length)return D;
 const xs=L.map(s=>s.at[0]),a=Math.min(...xs),b=Math.max(...xs),m=(a+b)/2,k=Math.min(1,46/Math.max(1,b-a));return{c:Math.max(30.5,Math.min(69.5,m)),p:L.map(s=>[m+(s.at[0]-m)*k,Math.max(10,Math.min(87.5,s.at[1]))]),r:L.slice(1).map(()=>[])}}
/* curva morbida per i punti */
const mapCur=P=>P.map((p,i)=>{if(!i)return`M${p[0]} ${p[1]}`;const a=P[i-2]||P[i-1],b=P[i-1],d=P[i+1]||p,f=v=>+v.toFixed(1);return`C${f(b[0]+(p[0]-a[0])/6)} ${f(b[1]+(p[1]-a[1])/6)} ${f(p[0]-(d[0]-b[0])/6)} ${f(p[1]-(d[1]-b[1])/6)} ${p[0]} ${p[1]}`}).join('');
function mapGo(c){selCh=c;const f=STAGES.findIndex((s,i)=>s.ch===c&&unlocked(i)&&!S.stars[s.id]);selStage=f>=0?f:STAGES.findIndex(s=>s.ch===c);renderMap()}
function renderMap(){
 const CM=BCH[selCh]?BCH:CHAPTERS;if(!CM[selCh])selCh=1;const chs=Object.keys(CM).map(k=>CM===CHAPTERS?+k:k).filter(k=>CM===CHAPTERS||String(k).slice(0,2)!=='XN'),C=CM[selCh],main=CM===CHAPTERS,th=mapTh(selCh),i0=chs.indexOf(selCh),pv=chs[i0-1],nx=chs[i0+1],nxo=nx!==undefined&&mapOpen(nx),pvo=pv!==undefined&&mapOpen(pv);
 const sub=[mapPer(selCh),mapTipo(selCh),mapCiclo(C)].filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i&&x!==mapTit(selCh)).join(' · ');
 $('v-map').dataset.th=th;$('ttl').textContent=main?'Mappa':'Bonus';
 $('maptabs').innerHTML=`<button type="button" class="chn" data-c="${pv}"${pvo?'':' disabled'} aria-label="Capitolo precedente">‹</button><button type="button" class="chl" id="mapIdx" aria-label="Indice dei capitoli"><small class="cht">${main?mapTit(selCh):'Mondi bonus'}<i>▾</i></small><b>${esc(chNameOnly(C))}</b>${sub?`<small>${esc(sub)}</small>`:''}</button><button type="button" class="chn" data-c="${nx}"${nxo?'':' disabled'} aria-label="Capitolo successivo">${nx!==undefined&&!nxo?'🔒':'›'}</button>`;
 $('maptabs').querySelectorAll('.chn:not([disabled])').forEach(b=>b.onclick=()=>mapGo(main?+b.dataset.c:b.dataset.c));$('mapIdx').onclick=()=>mapIndex();
 const L=STAGES.map((s,i)=>[s,i]).filter(([s])=>s.ch===selCh),D=mapPts(selCh,L.map(x=>x[0]));
 const seg=D.r.map((r,k)=>{const on=(S.stars[L[k][0].id]||0)>0,d=mapCur([D.p[k],...r,D.p[k+1]]);return`<path class="sh" d="${d}"/><path class="${on?'on':''}" d="${d}"/>`}).join('');
 $('map').innerHTML=`<div class="mapv"><div class="mapin" id="mapin" style="--c:${D.c/100};${D.a?`--ar:${D.a};`:''}background-image:url(img/${C.map||'bg_map'}.jpg)"><svg class="mapr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${seg}</svg>`+L.map(([s,i],k)=>{const st=S.stars[s.id]||0,lk=!unlocked(i),nx=!lk&&!st,F=EN[s.foe]||{},met=s.boss&&mapMet(s);
  return`<button type="button" class="node${s.boss?' boss':''}${lk?' lock':''}${nx?' next':''}${st?' ok':''}" style="left:${D.p[k][0]}%;top:${s.boss?`max(${D.p[k][1]}%,var(--bt,64px))`:`min(${D.p[k][1]}%,100% - var(--bb,56px))`}" data-i="${i}" aria-label="Livello ${s.id} ${esc(s.n)}${lk?' bloccato':''}">${s.boss?`<span class="nbs${met?'':' dk'}"><img src="img/spr_${F.img}.webp" alt=""${met?tintCSS(F):''}></span>`:k+1}<span class="nstars">${st?'★'.repeat(st)+'☆'.repeat(3-st):''}</span></button>`}).join('')+'</div></div><i class="mapf" aria-hidden="true"></i>';
 $('map').querySelectorAll('.node').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!unlocked(i)){toast('Completa prima il livello precedente');return}selStage=i;renderSheet();openSheet()});
 const[a,b]=mapStars(selCh),got=main&&S.wish&&S.wish[selCh];
 $('mapfoot').innerHTML=`<button type="button" class="mpst" id="mapStar" aria-label="Stelle del capitolo: ${a} su ${b}"><span class="noemo mps">★</span><b>${a}/${b}</b><i class="mpb"><i style="width:${Math.round(a/b*100)}%"></i></i>${main?`<span class="mpd${got?' got':a>=b?' rdy':''}">🐉</span>`:''}</button>`;
 $('mapStar').onclick=()=>toast(!main?a+' stelle su '+b:got?'Il drago ha già esaudito il desiderio di questo capitolo':'Con tutte le '+b+' stelle del capitolo arriva il drago, che esaudisce un desiderio');
 renderSheet()}
/* indice dei capitoli, diviso per periodo: si vedono i nomi dei capitoli aperti, gli altri restano da scoprire */
function mapIndex(){const ov=$('pkov'),main=!BCH[selCh],row=c=>{const C=chInfo(c),[a,b]=mapStars(c);return`<button type="button" class="mxr${c===selCh?' cur':''}" data-c="${c}"><i>${typeof c==='number'?c:'✦'}</i><span><b>${esc(chNameOnly(C))}</b><small>${esc([mapPer(c),mapTipo(c)].filter(Boolean).join(' · '))}</small></span><em class="noemo${a>=b?' full':''}">★ ${a}/${b}</em></button>`};
 let h='';if(main){const all=Object.keys(CHAPTERS).map(Number).sort((x,y)=>x-y);let p=0;MAP_ERE.forEach(([to,th,n])=>{const L=all.filter(c=>c>p&&c<=to),O=L.filter(mapOpen);p=to;const no=L.length-O.length;h+=`<div class="mxg" data-th="${th}"><h3>${n}<small>${L[0]===L[L.length-1]?'capitolo '+L[0]:'capitoli '+L[0]+' – '+L[L.length-1]}</small></h3>${O.map(row).join('')}${no?`<p>🔒 ${no===1?'1 capitolo':no+' capitoli'} da scoprire</p>`:''}</div>`})}
 else h=`<div class="mxg" data-th="${mapTh(selCh)}">${Object.keys(BCH).filter(k=>k.slice(0,2)!=='XN'&&mapOpen(k)).map(row).join('')}</div>`;
 ov.innerHTML=`<div class="arw uibg mxw" style="--ac:#e8b85a;--ac2:#ffe9bf;--pbg:url(img/bg_menu.jpg)"><div class="arh"><button type="button" class="arbk" id="mxX" aria-label="Chiudi">‹</button><h2>${main?'I capitoli':'Mondi bonus'}</h2><div class="arr"></div></div><div class="arb">${h}</div></div>`;ov.classList.add('on');
 const cl=()=>{ov.classList.remove('on');ov.innerHTML=''};$('mxX').onclick=cl;ov.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cl();mapGo(main?+b.dataset.c:b.dataset.c)});
 const cu=ov.querySelector('.cur');if(cu)cu.scrollIntoView({block:'center'})}
