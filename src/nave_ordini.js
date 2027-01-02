/* ================= LA NAVE: RINFORZI E BACHECA DEL PORTO (02/01/2027) =================
   Servono a dare sempre un uso a Materiali, Provviste e Conchiglie, anche col Cantiere al massimo (320 materiali in tutto, ~35 al giorno dalle spedizioni).
   1) Rinforzi: prima di ogni viaggio si spendono materiali per quel viaggio soltanto. Tre linee da 0 a 3 gradi, 6 + 10 + 14 materiali l'una (90 in tutto).
   2) Bacheca: ogni lunedì tre ordini dell'equipaggio (uguali per tutta la settimana) e un premio se si consegnano tutti; qui si apre anche la Taglia.
   Salvataggio: N.v.rf = gradi del viaggio in corso; N.ord2 = {w, f (misura fissata a inizio settimana), d:[0,0,0], b (premio finale)}. */
const NAVE_RFC=[6,10,14],NAVE_RFV={sc:.1,ca:.04,st:.08};
const NAVE_RF=[['sc','scafo','Scafo','di vita della nave'],['ca','cannoni','Cannoni','di danno in battaglia'],['st','stiva','Stiva','di Conchiglie e oro']];
const navRfCost=rf=>NAVE_RF.reduce((a,[k])=>a+NAVE_RFC.slice(0,rf[k]||0).reduce((x,y)=>x+y,0),0);
const navRfTxt=rf=>rf?NAVE_RF.filter(([k])=>rf[k]).map(([k,ic,n])=>`<span>${navIco(ic)}+${Math.round(NAVE_RFV[k]*rf[k]*100)}%</span>`).join(''):'';
function navPrep(c,rf){const N=navS();rf=rf||{sc:0,ca:0,st:0};const cost=navRfCost(rf),left=N.mat-cost,yd=20-navLvTot();
 navPage(`${navHead('Prima di salpare')}<div class="nvout nvprt"><h3>${esc(NAVE_CAP[c])}</h3><p>Rinforzate la nave per questo viaggio, se volete. I materiali si consumano e gli effetti finiscono al ritorno.</p></div>
 <div class="nvparts">${NAVE_RF.map(([k,ic,n,d])=>{const l=rf[k],p=NAVE_RFC[l];return`<div class="nvpart">${navIco(ic)}<div><b>${n}</b><p>${l?`<strong>+${Math.round(NAVE_RFV[k]*l*100)}%</strong> ${d}`:`+${Math.round(NAVE_RFV[k]*100)}% ${d} a ogni grado`}</p><div class="nvpips">${[0,1,2].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>
  <div class="nvstp"><button type="button" class="nvmn" data-rf="${k}" data-d="-1" aria-label="Togli un grado: ${n}"${l?'':' disabled'}>−</button><button type="button" class="btn2 nvup" data-rf="${k}" data-d="1"${p&&left>=p?'':' disabled'} aria-label="Aggiungi un grado: ${n}">${p?`<span class="${left<p?'mn':''}">${navIco('materiali')}${p}</span>`:'Max'}</button></div></div>`}).join('')}</div>
 ${yd>0&&cost?`<p class="note shn">Il Cantiere ha ancora ${yd} livelli da costruire: anche quelli chiedono materiali.</p>`:''}<!--piede-->
 <button type="button" class="btn argo" id="nvGo">Salpa<small>1 Provviste${cost?' · '+cost+' materiali':' · senza rinforzi'}</small></button>`,navDiario);
 $('pkov').querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{const k=b.dataset.rf,r={...rf};r[k]=Math.max(0,Math.min(3,r[k]+ +b.dataset.d));if(navRfCost(r)<=N.mat)navPrep(c,r)});
 $('nvGo').onclick=()=>{if(N.pv<1||navRfCost(rf)>N.mat)return;navSail(c,rf)}}
/* ---- ordini della settimana ---- */
const NAVE_ORD_TX=[/* chi chiede, per tipo di ordine: materiali · viveri e Conchiglie · materiali e Conchiglie */
 [['odoardo','Il molo perde un\'asse a ogni marea. Se non lo ripariamo noi, lo ripara il fondo del mare.'],['mirella','Mi servono cime e legno buono. Quello cattivo lo riconosco dal rumore che fa quando mente.'],['tiro','La libreria di bordo è crollata sul registro. Ironia a parte, servono delle assi.'],['teo','Ho promesso un pontile nuovo ai pescatori. L\'ho promesso ad alta voce, purtroppo.']],
 [['teo','Una barca di naufraghi è entrata in porto stanotte. Hanno fame, e qualche debito.'],['soraia','La famiglia del faro aspetta i viveri da un mese. Dalla coffa vedo la loro luce farsi più bassa.'],['corvo','Il mio informatore parla meglio a stomaco pieno. E con le tasche meno vuote.'],['mirella','Le vedove del porto non chiedono mai niente. Per questo lo chiedo io.']],
 [['corvo','Un mercante vende una cosa che non dovrebbe avere. Io non dovrei comprarla. Mi presti qualcosa?'],['odoardo','Con un po\' di legno e di vetro rimetto a nuovo una scialuppa che tutti danno per persa.'],['soraia','Ho visto un relitto oltre la secca. Per arrivarci servono una zattera e qualcuno che tenga la bocca chiusa.'],['tiro','Lo stampatore vuole pubblicare il nostro diario. Vuole anche essere pagato, prima.']]];
const navRng=s=>{let x=(s*48271+11)%2147483647;return()=>(x=x*48271%2147483647)/2147483647};
function navOrS(){const N=navS(),w=hellWeek();if(!N.ord2||N.ord2.w!==w)N.ord2={w,f:navLvTot()<20?.6:1,d:[0,0,0],b:0};return N.ord2}
function navOrders(){const O=navOrS(),r=navRng(O.w),n=(a,b,s)=>Math.max(s,Math.round((a+(b-a)*r())/s)*s),used=[];
 const who=i=>{const L=NAVE_ORD_TX[i].filter(x=>!used.includes(x[0])),t=L[Math.floor(r()*L.length)];used.push(t[0]);return t},q=r()<.5;
 return[{who:who(0),need:{mat:n(40*O.f,60*O.f,5)},rw:[q?{k:'fr',v:25}:{k:'hg',v:5}]},
  {who:who(1),need:{pv:2,sh:n(60,90,10)},rw:[{k:'dia',v:40}]},
  {who:who(2),need:{mat:n(20*O.f,30*O.f,2),sh:n(140,190,10)},rw:O.w%2?[{k:'cors',v:1},{k:'mp',v:1}]:[{k:'bus',p:'jolly',v:1},{k:'mp',v:2}]}]}
const navOrOk=o=>{const N=navS();return(o.need.mat||0)<=N.mat&&(o.need.pv||0)<=N.pv&&(o.need.sh||0)<=N.sh};
const navOrLeft=()=>navOrS().d.filter(x=>!x).length,navOrReady=()=>{const O=navOrS();return navOrders().some((o,i)=>!O.d[i]&&navOrOk(o))||(O.d.every(Boolean)&&!O.b)};
const NAVE_RWT={fr:v=>[typeof UIC!=='undefined'&&UIC.ric||'',v+' Frammenti di ricordo'],hg:v=>['<img class="nvi" src="img/nt_ico_clessidra_oro.webp" alt="">',v+' Clessidre d\'oro'],dia:v=>['<img class="nvi" src="img/nt_ico_diamanti.webp" alt="">',v+' Diamanti'],
 cors:()=>['<img class="nvi" src="img/nave_busta_corsara.jpg" alt="">','Busta Corsara'],mp:v=>[navIco('mappa'),v===1?'1 frammento di mappa':v+' frammenti di mappa'],bus:()=>[`<img class="nvi" src="${BUS_JOLLY_ART}" alt="">`,'Busta Jolly'],set:()=>[navIco('tesoro'),'Pezzo del set del Mare']};
const navRwH=L=>L.map(r=>{const[i,t]=NAVE_RWT[r.k](r.v);return`<span class="noemo">${i}${t}</span>`}).join('');
async function navOrGive(L,title){const C=[];for(const r of L){if(r.k==='fr')spxS().fr+=r.v;else if(r.k==='mp')navS().mp+=r.v;
  else if(r.k==='cors'||r.k==='set'){const own0={...ensureC().cards};if(r.k==='cors'){const cd=navBusta();if(cd)C.push({card:cd,isNew:!(own0[cd.id]>0)})}else{const n0=S.inv.length,it=nvPiece();C.push({card:CARD['i:'+it.id],isNew:S.inv.slice(0,n0).every(x=>x.id!==it.id)})}}
  else await giveRw(r)}
 save();if(C.length){await cardReveal(C,{title,chest:1})}}
function navBach(){const N=navS(),O=navOrS(),L=navOrders(),tg=navTgOpen(),td=tg&&navTgDone(),all=O.d.every(Boolean),dd=Math.ceil(((hellWeek()+1)*7-3)-Date.now()/864e5);
 const nd=(k,ic,v,have)=>v?`<span class="${have<v?'mn':''}">${navIco(ic)}${v}</span>`:'';
 navPage(`${navHead('Bacheca del porto')}<div class="nvords">${L.map((o,i)=>{const s=SPK['nv_'+o.who[0]],d=O.d[i],ok=navOrOk(o);return`<div class="nvord2${d?' done':''}"><div class="nvoh"><i${s.img?` style="background-image:url(img/${s.img}.jpg)"`:''}></i><p><b>${esc(s.n)}</b>${esc(o.who[1])}</p></div>
  <div class="nvob"><div><small>Premio</small>${navRwH(o.rw)}</div>${d?'<em>Consegnato</em>':`<button type="button" class="btn2 nvup" data-or="${i}"${ok?'':' disabled'} aria-label="Consegna">${nd('mat','materiali',o.need.mat,N.mat)}${nd('pv','provviste',o.need.pv,N.pv)}${nd('sh','conchiglia',o.need.sh,N.sh)}</button>`}</div></div>`}).join('')}</div>
 <div class="nvtip nvorb"><p>${O.b?'Tutti gli ordini della settimana sono consegnati. L\'equipaggio brinda a voi!':`Consegnate tutti e tre: ${navRwH([{k:'set'},{k:'dia',v:20}])}`}</p><small>${O.b?'':O.d.filter(Boolean).length+' su 3 · '}nuovi ordini tra ${dd===1?'1 giorno':dd+' giorni'}</small>${all&&!O.b?'<button type="button" class="nvbtn big" id="nvOrB"><span><b>Ritira il premio</b></span></button>':''}</div>
 <div class="nvmenu"><button type="button" class="nvbtn big" id="nvTgO"${tg?'':' disabled'}>${navIco(tg?'taglia':'bloccato')}<span><b>Taglia della settimana</b><small>${tg?(td?'già riscossa: si può rigiocare':'un ricercato vi aspetta'):'dopo il capitolo 3 della Nave'}</small></span></button></div>`,navPorto);
 $('pkov').querySelectorAll('[data-or]').forEach(b=>b.onclick=async()=>{const i=+b.dataset.or,o=L[i],nn=navS();if(O.d[i]||!navOrOk(o))return;O.d[i]=1;if(o.need.pv&&nn.pv>=NAVE_PV_MAX&&nn.pv-o.need.pv<NAVE_PV_MAX)nn.pt=Date.now();nn.mat-=o.need.mat||0;nn.pv-=o.need.pv||0;nn.sh-=o.need.sh||0;save();
  await navOrGive(o.rw,'Ordine consegnato');toast('Consegnato! '+o.rw.map(r=>NAVE_RWT[r.k](r.v)[1]).join(' e '));navBach()});
 if($('nvOrB'))$('nvOrB').onclick=async()=>{if(O.b)return;O.b=1;save();await navOrGive([{k:'set'},{k:'dia',v:20}],'Grazie dall\'equipaggio');toast('Anche 20 Diamanti dall\'equipaggio');navBach()};
 if(tg)$('nvTgO').onclick=()=>{navTaglia();$('nvBack').onclick=navBach}}
/* guida */
{const g=navGuideTxt;navGuideTxt=()=>{const L=g(),i=L.findIndex(x=>x[1]==='Il Cantiere');L.splice(i+1,0,
 ['materiali','Rinforzi prima di salpare',`<p>Prima di ogni viaggio puoi spendere materiali per rinforzare la nave, fino a 3 gradi per linea (${NAVE_RFC.join(', ')} materiali): <b>Scafo</b> +10% di vita a grado, <b>Cannoni</b> +4% di danno, <b>Stiva</b> +8% di Conchiglie e oro. Gli effetti finiscono al ritorno.</p>`],
 ['taglia','La Bacheca del porto',`<p>Ogni lunedì l'equipaggio appende <b>tre ordini</b>: consegna materiali, Provviste o Conchiglie e ricevi buste, Diamanti, Frammenti di ricordo e frammenti di mappa. Con tutti e tre arriva anche un <b>pezzo del set del Mare</b> e 20 Diamanti. Dalla Bacheca si apre la Taglia.</p>`]);return L}}
NEWS.unshift('La Nave: rinforzi prima di salpare e, alla Bacheca del porto, tre ordini dell\'equipaggio ogni settimana');
