/* ================= SCHERMO SU IPHONE (dic 2026) =================
   Due difetti di Safari quando il gioco è aperto dall'icona sulla schermata Home (modalità standalone):
   1. Dopo aver usato la tastiera (es. il nome nel profilo) la pagina si accorcia e resta una fascia vuota sotto la barra delle icone
      fino alla chiusura dell'app (WebKit non ricalcola l'altezza). Rimedio: si tiene il massimo di innerHeight e, quando un campo
      di testo perde il fuoco, se l'altezza è rimasta più bassa si nasconde e rimostra la pagina per un istante: WebKit la rimisura.
   2. In alcune installazioni iOS riserva in fondo una striscia in cui la pagina non può disegnare (bug WebKit 313800): lì sta già la
      barretta Home, quindi la barra delle icone non deve lasciarle altro spazio (classe sastrip → --sb 0).
   Provato il 29/12/2026 su iPhone: spostare la barra dentro quella striscia non funziona (viene tagliata). La striscia sparisce
   solo con la barra di stato non trasparente (meta apple-mobile-web-app-status-bar-style = black in head.html), che iOS legge
   quando l'icona viene aggiunta alla schermata Home: chi ha l'icona vecchia deve toglierla e aggiungerla di nuovo.
   Con la barra scura la barra delle icone arriva in fondo: lì serve spazio per la barretta Home (classe sahome se iOS non lo dà). */
{const sa=()=>window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let mx=window.innerHeight;
 /* margini di sicurezza reali (env() letto con un elemento di prova) */
 const inset=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
  document.body.appendChild(d);const cs=getComputedStyle(d),r={t:parseFloat(cs.paddingTop)||0,b:parseFloat(cs.paddingBottom)||0};d.remove();return r};
 const strip=()=>{const H=document.documentElement;if(!sa())return;const port=screen.height>screen.width,sh=port?screen.height:screen.width,gap=sh-Math.max(window.innerHeight,mx),I=inset();
  /* barra di stato trasparente (icone vecchie): la striscia vuota è in fondo e la barretta Home è lì dentro */
  H.classList.toggle('sastrip',port&&I.t>0&&gap>=40);
  /* barra di stato scura (icone nuove): la pagina arriva in fondo; se iOS non dà il margine della barretta Home, lo mettiamo noi */
  H.classList.toggle('sahome',port&&I.t===0&&I.b<12&&sh>=812)};

 const refit=()=>{if(!sa()||window.innerHeight>=mx-4)return;const app=document.querySelector('.app'),nav=document.getElementById('nav');if(!app)return;
  const st=app.scrollTop;app.style.display='none';void app.offsetHeight;app.style.display='';if(nav){nav.style.display='none';void nav.offsetHeight;nav.style.display=''}app.scrollTop=st;
  setTimeout(()=>{mx=Math.max(mx,window.innerHeight);strip()},60)};
 window.addEventListener('resize',()=>{if(window.innerHeight>mx&&!document.querySelector('input:focus,textarea:focus'))mx=window.innerHeight;strip()});
 document.addEventListener('focusout',e=>{if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))setTimeout(refit,140)});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(refit,140)});
 if(document.body)strip();else addEventListener('DOMContentLoaded',strip)}

/* ================= TESTI DELLE SCHEDINE SEMPRE INTERI (dic 2026) =================
   Nelle schedine di Torre degli Inferi, Mondi bonus ed Eventi (.hrow) i testi non si tagliano più coi tre puntini:
   prima il testo si rimpicciolisce un poco (fino al 74%), se non basta va su due righe; infine, se la schedina non lo contiene
   in altezza, i testi su due righe calano ancora (mai sotto 9px). Si rifà a ogni apertura del pannello, al cambio di
   dimensione dello schermo e quando i caratteri finiscono di caricarsi. */
function fitRow(r){const hin=r.querySelector('.hin');if(!hin||!r.clientHeight)return;
 const els=[...hin.children].filter(e=>e.matches('b,small,.hr'));
 els.forEach(e=>{e.style.fontSize='';e.classList.remove('fit2')});
 const wide=e=>e.scrollWidth>e.clientWidth+1,H=r.clientHeight-4;
 els.forEach(e=>{const f0=parseFloat(getComputedStyle(e).fontSize)||12,lo=Math.max(9,f0*.74);let f=f0;
  while(wide(e)&&f>lo){f-=.5;e.style.fontSize=f+'px'}
  if(wide(e)){e.classList.add('fit2');e.style.fontSize=Math.max(lo,f0*.86)+'px'}});
 const tall=()=>hin.offsetHeight>H||els.some(e=>e.classList.contains('fit2')&&e.scrollHeight>e.clientHeight+1);
 for(let g=0;g<24&&tall();g++){const w=els.filter(e=>(e.classList.contains('fit2')||hin.offsetHeight>H)&&parseFloat(getComputedStyle(e).fontSize)>9);
  if(!w.length)break;w.forEach(e=>e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)-.5)+'px')}}
function fitRows(root){(root||document).querySelectorAll('.hrow').forEach(fitRow)}
{let t=0;const go=()=>{cancelAnimationFrame(t);t=requestAnimationFrame(()=>{const ov=document.getElementById('pkov');if(ov&&ov.classList.contains('on'))fitRows(ov)})};
 const hook=()=>{const ov=document.getElementById('pkov');if(!ov||typeof MutationObserver==='undefined')return;
  new MutationObserver(go).observe(ov,{childList:true,attributes:true,attributeFilter:['class']})};
 if(document.body)hook();else addEventListener('DOMContentLoaded',hook);
 window.addEventListener('resize',go);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go)}

/* ================= GRIGLIE LUNGHE (31/12/2026) =================
   Su iPhone, scorrendo Squadra › Personaggi, Safari chiudeva la pagina: 117 illustrazioni a grandezza piena, più di 100 filtri e
   decine di animazioni attive insieme. Ora le caselle lontane dallo schermo (oltre 500 px) hanno la classe «offv»: restano al loro posto,
   ma senza immagini, filtri e animazioni. Vale da solo per ogni griglia con più di 18 caselle. */
(()=>{if(!('IntersectionObserver'in window))return;const TL='.gro,.fig,.cfig,.icell,.nvpick>button,.spedh,#shop>.item,#shop .shi';
 const io=new IntersectionObserver(L=>L.forEach(x=>x.target.classList.toggle('offv',!x.isIntersecting)),{rootMargin:'500px 0px'});
 new MutationObserver(M=>{const S=new Set();M.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches(TL))S.add(n);n.querySelectorAll(TL).forEach(e=>S.add(e))}));
  if(S.size>18)S.forEach(e=>{e.classList.add('offv');io.observe(e)})}).observe(document.body,{childList:true,subtree:true})})();
