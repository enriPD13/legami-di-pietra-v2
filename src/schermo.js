/* ================= SCHERMO SU IPHONE (dic 2026) =================
   Due difetti di Safari quando il gioco è aperto dall'icona sulla schermata Home (modalità standalone):
   1. Dopo aver usato la tastiera (es. il nome nel profilo) la pagina si accorcia e resta una fascia vuota sotto la barra delle icone
      fino alla chiusura dell'app (WebKit non ricalcola l'altezza). Rimedio: si tiene il massimo di innerHeight e, quando un campo
      di testo perde il fuoco, se l'altezza è rimasta più bassa si nasconde e rimostra la pagina per un istante: WebKit la rimisura.
   2. In alcune installazioni iOS riserva in fondo una striscia in cui la pagina non può disegnare (bug WebKit 313800): lì sta già la
      barretta Home, quindi la barra delle icone non deve lasciarle altro spazio (classe sastrip → --sb 0). */
{const sa=()=>window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let mx=window.innerHeight;
 const strip=()=>{if(!sa())return;const port=screen.height>screen.width,sh=port?screen.height:screen.width,gap=sh-Math.max(window.innerHeight,mx);
  document.documentElement.classList.toggle('sastrip',port&&gap>=40);document.documentElement.style.setProperty('--gapb',Math.max(0,gap)+'px')};
 /* prova da confermare sul telefono: tre tocchi sulla versione attivano/disattivano la barra dentro la striscia riservata */
 const EXK='ldp-prova-striscia';try{if(localStorage.getItem(EXK)==='1')document.documentElement.classList.add('saexp')}catch(e){}
 {let n=0,t=0;document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#verTag'))return;clearTimeout(t);t=setTimeout(()=>n=0,700);if(++n<3)return;n=0;
  const on=!document.documentElement.classList.contains('saexp');document.documentElement.classList.toggle('saexp',on);try{localStorage.setItem(EXK,on?'1':'0')}catch(e){}
  toast(on?'Prova attiva: barra nella striscia in fondo (striscia '+(getComputedStyle(document.documentElement).getPropertyValue('--gapb')||'?').trim()+')':'Prova disattivata')})}
 const refit=()=>{if(!sa()||window.innerHeight>=mx-4)return;const app=document.querySelector('.app'),nav=document.getElementById('nav');if(!app)return;
  const st=app.scrollTop;app.style.display='none';void app.offsetHeight;app.style.display='';if(nav){nav.style.display='none';void nav.offsetHeight;nav.style.display=''}app.scrollTop=st;
  setTimeout(()=>{mx=Math.max(mx,window.innerHeight);strip()},60)};
 window.addEventListener('resize',()=>{if(window.innerHeight>mx&&!document.querySelector('input:focus,textarea:focus'))mx=window.innerHeight;strip()});
 document.addEventListener('focusout',e=>{if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))setTimeout(refit,140)});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(refit,140)});
 strip()}
