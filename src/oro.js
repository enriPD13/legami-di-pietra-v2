/* ================= COSE DA COMPRARE CON L'ORO (dic 2026) =================
   1. Ritempra: su ogni oggetto, una statistica secondaria in più scelta a caso (critico, difesa, cure, schivata) fino a 2×grado %;
      ogni nuovo tentativo sullo stesso oggetto costa il 50% in più (dopo 8 tentativi il prezzo smette di salire).
   2. Risveglio: dal capitolo 60 (o da rarità Mitica), un'eroina al tetto della sua rarità può salire fino a 5 livelli oltre; ogni livello costa 6 volte un livello normale e il 60% in più del precedente.
   3. Energia con l'oro: 2 ricariche al giorno, a prezzo crescente.
   4. Decorazioni (Bottega › Decorazioni): cornici e sfondi della scheda Squadra, solo estetici. */
/* ---- 1. Ritempra ---- */
const RT_K=['crit','def','cure','dodge'];
const rtCost=x=>Math.round(goldRef()*2*Math.pow(1.5,Math.min(8,x.rtn||0))/100)*100;
function rtHTML(u){const x=S.inv.find(i=>i.u===u);if(!x)return'';const it=ITEM[x.id],c=rtCost(x);
 return`<div class="rtbox"><div><b>Ritempra</b><small>${x.rt?`Bonus attuale: <b>${SECN[x.rt.k][0]} +${x.rt.v}%</b>`:'Aggiunge una statistica secondaria a caso'} · fino a +${2*it.g}%</small></div>
  <button type="button" class="btn2 sm" id="grt"${S.gold<c?' disabled':''}>${x.rt?'Ritempra di nuovo':'Ritempra'} · ${fmt(c)} oro</button></div>`}
function rtDo(u){const x=S.inv.find(i=>i.u===u);if(!x)return null;const c=rtCost(x);if(S.gold<c)return false;S.gold-=c;x.rtn=(x.rtn||0)+1;
 const g=ITEM[x.id].g,k=RT_K[Math.random()*RT_K.length|0],v=1+(Math.random()*2*g|0);x.rt={k,v};save();setGold();return x.rt}
/* ---- 2. Risveglio ---- */
const AW_MAX=5,awOpen=h=>maxCh()>=60||hrk(h)>=5;/* dal capitolo 60, o subito per le eroine di rarità Mitica e oltre */
{const lc=lvCap;lvCap=h=>{const b=lc(h);return b>=RCAP[hrk(h)]?b+((S.heroes[h.id]&&S.heroes[h.id].aw)||0):b}}
const awCost=h=>{const st=S.heroes[h.id];return Math.round(lvGold(h)*6*Math.pow(1.6,st.aw||0)/100)*100};
function awHTML(h){const st=S.heroes[h.id];if(!owned(h)||st.lv<lvCap(h))return'';const aw=st.aw||0;
 if(aw>=AW_MAX)return`<p class="note">Risveglio completo: +${AW_MAX} livelli oltre il tetto.</p>`;
 if(lvCap(h)-aw<RCAP[hrk(h)])return'';if(!awOpen(h))return`<p class="note">Tetto di livello raggiunto. Dal capitolo 60 (o con rarità Mitica) potrai risvegliarla e superarlo di ${AW_MAX} livelli.</p>`;
 const c=awCost(h);return`<button type="button" class="btn2 wide awb" data-act="awake"${S.gold<c?' disabled':''}>✨ Risveglio ${aw+1}/${AW_MAX} · +1 livello oltre il tetto · ${fmt(c)} oro</button>`}
function awDo(h){const st=S.heroes[h.id];if((st.aw||0)>=AW_MAX||!awOpen(h)||lvCap(h)-(st.aw||0)<RCAP[hrk(h)]||st.lv<lvCap(h))return false;const c=awCost(h);if(S.gold<c)return false;S.gold-=c;st.aw=(st.aw||0)+1;st.lv++;st.exp=0;return true}
/* ---- 3. Energia con l'oro ---- */
const ENG_N=2,engCost=n=>Math.round(goldRef()*4*(1+n)/100)*100;
function engS(){const e=enS(),d=new Date().toDateString();if(e.gd!==d){e.gd=d;e.gn=0}return e}
function enGoldHTML(){const e=engS(),c=engCost(e.gn);return`<p class="note">Con l'oro: ${ENG_N} ricariche al giorno (oggi ${e.gn}/${ENG_N}).</p><button type="button" class="btn2 wide" id="engold"${e.gn>=ENG_N||S.gold<c||e.v>=EN_CAP?' disabled':''}>${e.gn>=ENG_N?'Ricariche con l\'oro finite per oggi':`+${EN_PACK} ⚡ · ${fmt(c)} oro`}</button>`}
function enGoldDo(){const e=engS(),c=engCost(e.gn);if(e.gn>=ENG_N||S.gold<c||e.v>=EN_CAP)return false;S.gold-=c;e.gn++;enAdd(EN_PACK);save();return true}
/* ---- 4. Decorazioni ---- */
const DECO_FR=[['oro','Bordo dorato',150000],['rubino','Bordo di rubino',300000],['smeraldo','Bordo di smeraldo',300000],['zaffiro','Bordo di zaffiro',300000],['ossidiana','Bordo di ossidiana',600000],['arcobaleno','Bordo arcobaleno',1500000]];
const decoS=()=>{if(!S.deco)S.deco={own:{},fr:'',bg:''};return S.deco};
const decoBgs=()=>{const L=[];for(let c=4;c<=Math.min(104,maxCh());c++){const f='bg_c'+String(c).padStart(2,'0')+'.jpg';if(ARTF.has(f))L.push([c,f])}return L};
const decoBgCost=c=>50000+c*5000;
/* icona della scheda, nello stile delle altre (UIC): cornice con un paesaggio */
UIC.deco='<svg class="uic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><rect x="6" y="7" width="12" height="10" rx="1" fill="currentColor" fill-opacity=".28"/><path d="M6.5 16l3.4-3.8 2.6 2.6 2-2 3 3.2"/><circle cx="15" cy="9.8" r="1.1"/></svg>';
const DECO_C={oro:'#ffd21a',rubino:'#ff2a4a',smeraldo:'#39ff6a',zaffiro:'#2fa8ff',ossidiana:'#b06bff',arcobaleno:'#ff9a1a'};
function decoHTML(){const D=decoS(),btn=(id,own,on,c)=>own?`<button type="button" class="btn2" data-dset="${id}">${on?'Togli':'Usa'}</button>`:`<button type="button" class="btn2" data-dbuy="${id}"${S.gold<c?' disabled':''}>${fmt(c)} oro</button>`;
 const fr=([k,n,c])=>{const id='fr:'+k,own=D.own[id],on=D.fr===k;return`<div class="shi spxf" style="--nc:${DECO_C[k]}"><span class="shbg dcofr dfr-${k}"></span><div class="shbot"><b>${esc(n)}</b>${own?`<small>${on?'In uso sulla Squadra':'Tuo'}</small>`:''}${btn(id,own,on,c)}</div></div>`};
 const bg=([c,f])=>{const id='bg:'+c,own=D.own[id],on=D.bg==c;return`<div class="shi" style="--nc:${on?'#39ff6a':'#e8b85a'};--sbg:url(img/${f})"><span class="shbg"></span><div class="shbot"><b>${esc(chShort(CHAPTERS[c]||{},c))}</b>${own?`<small>${on?'In uso sulla Squadra':'Tuo'}</small>`:''}${btn(id,own,on,decoBgCost(c))}</div></div>`};
 return`<p class="note shn">Decorazioni per la scheda della Squadra, da comprare con l'oro: cambiano solo l'aspetto, non la potenza. Gli sfondi si aggiungono man mano che raggiungi nuovi capitoli.</p>
 <h3 class="shh spxh">Bordi</h3>${DECO_FR.map(fr).join('')}
 <h3 class="shh spxh">Sfondi</h3>${decoBgs().map(bg).join('')}`}
function bindDeco(){const D=decoS();$('shop').querySelectorAll('[data-dbuy]').forEach(b=>b.onclick=()=>{const id=b.dataset.dbuy,[t,k]=id.split(':'),c=t==='fr'?DECO_FR.find(x=>x[0]===k)[2]:decoBgCost(+k);if(S.gold<c)return;S.gold-=c;D.own[id]=1;if(t==='fr')D.fr=k;else D.bg=+k;save();setGold();toast('Decorazione acquistata e messa sulla Squadra');renderShop()});
 $('shop').querySelectorAll('[data-dset]').forEach(b=>b.onclick=()=>{const[t,k]=b.dataset.dset.split(':');if(t==='fr')D.fr=D.fr===k?'':k;else D.bg=D.bg==k?'':+k;save();renderShop()})}
{const tb=document.querySelector('.shtabs');if(tb&&!tb.querySelector('[data-t=deco]')){const b=document.createElement('button');b.type='button';b.dataset.t='deco';b.setAttribute('aria-pressed','false');b.innerHTML='<i>'+UIC.deco+'</i>Decori';
 const d=tb.querySelector('[data-t=dia]');tb.insertBefore(b,d);b.onclick=()=>{shopTab='deco';appEl().scrollTop=0;tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderShop()}}}
{const rs=renderShop;renderShop=function(){if(shopTab==='deco'){$('shop').innerHTML=decoHTML();bindDeco();return}return rs()}}
/* applica cornice e sfondo alla scheda della Squadra */
function decoApply(){const D=decoS(),g=document.querySelector('.gstage');if(!g)return;g.dataset.fr=D.fr||'';if(D.bg){const f='bg_c'+String(D.bg).padStart(2,'0')+'.jpg';g.style.backgroundImage=`linear-gradient(#160e2c99,#160e2ccc),url(img/${f})`;g.style.backgroundSize='cover';g.style.backgroundPosition='center'}}
{const rq=renderSquad;renderSquad=function(){const r=rq.apply(this,arguments);try{decoApply()}catch(e){}return r}}
