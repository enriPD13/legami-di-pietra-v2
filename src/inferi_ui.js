/* ================= PORTA DEGLI INFERI: LA PAGINA (02/01/2027) =================
   Scelte di Enrico: voragine che si stringe (si scende: Antinferno in alto, Cocito sul fondo), pietra nera e brace, luce dal fuoco al ghiaccio,
   porta che si apre, braci e cenere, crepe che pulsano, nebbia, guide con una battuta, scheda del girone.
   Regole e premi restano in hell.js, dialoghi in inferi.js. Materiali: tools/grafica/importa_inferi.py (inf_m_*).
   Le animazioni muovono solo opacity e transform, senza filtri (iPhone). */
const INF_TX=['Chi non scelse mai da che parte stare corre per sempre dietro a una bandiera.','Un castello silenzioso per i grandi spiriti nati troppo presto.','Una bufera che non si ferma mai trascina chi si lasciò trascinare.','Pioggia, fango e Cerbero, che ha fame con tre teste.','Spingono massi enormi l\'uno contro l\'altro, e si danno la colpa.',
 'Nella palude gli iracondi si azzuffano; sotto, i tristi fanno le bolle.','Mura di ferro rovente e tombe aperte che bruciano dall\'interno.','Un fiume che bolle, un bosco che si lamenta e una pioggia di fuoco.','Dieci fossati, uno per ogni modo di ingannare qualcuno.','Il lago di ghiaccio dei traditori. Più giù non si può andare.'];
const infKs=(d,f)=>{const st=STAGES.find(s=>s.id==='hell-'+d+'-'+f);return st?[...new Map(st.waves.flat().filter(q=>EN[q.k]).map(q=>[q.k,q])).values()]:[]};
/* premio di un piano: testo e se è un premio con la stella (una volta a settimana) */
function infRw(f,d){const ms=HELL_MS[f];return ms?{star:1,t:ms.t.replace(/(\d+) 💎/g,(_,n)=>n*HELL_D[d].rw+' 💎')}:{t:dfmt(hellGold(d,f))+' oro'+(f>=6?' + '+5*(d+1)+' 💎':'')}}
/* le clessidre d'argento come immagine: sta su una riga */
const infTx=t=>esc(t).replace('Carta eroina','Eroina').replace(/clessidre d&#39;argento/,'<img class="nvi" src="img/nt_ico_clessidra.webp" alt="clessidre d\'argento">');
const infFr=f=>f<=3?1:f<=6?2:f<=9?3:4;/* cornice: brace, sangue, livida, ghiaccio */
const infCerN=f=>HELL_CER[f-1],infIn=f=>['nell\'Antinferno','nel Limbo','tra i Lussuriosi','tra i Golosi','tra gli Avari','nello Stige','a Dite','tra i Violenti','a Malebolge','a Cocito'][f-1];
/* una guida commenta: record, boss, prossimo premio, tempo che resta */
function infSay(d,H,p,days){const b=infBoss(),L=[],nx=Object.keys(HELL_MS).map(Number).find(f=>!H.got[f]);
 if(H.best>=HELL_N)L.push(['dante','Anche questa è fatta. Maestro, per tornare su c\'è un\'altra scala, vero?'],['virgilio','Il fondo l\'avete già visto. Chi ci torna, ora, lo fa per allenarsi o per vantarsi.']);
 else{if(!H.best)L.push(['virgilio','Dieci cerchi in una sola discesa. Il primo passo è il più facile: gli altri vengono da soli.'],['dante','Prima volta questa settimana? Io intanto affilo la penna. E chiudo un occhio.']);
  else L.push(['dante',`Siamo arrivati fino ${infIn(H.best)}. L'ho segnato sul taccuino, accanto a una macchia di paura.`],['virgilio',`Da ${infCerN(H.best)} in giù è terra nuova. Scendiamo con calma.`]);
  L.push(p<.35?['virgilio',`${b} ci aspetta sul fondo, e oggi è più forte di noi. Allenatevi: la porta non scappa.`]:p>=.85?['dante',`${b} sta tremando. O forse sono io. Comunque andiamo, prima che passi.`]:['virgilio',`In fondo c'è ${b}. Ce la possiamo fare, se nessuno fa l'eroe.`]);
  if(nx&&nx>H.best)L.push(['virgilio',`Il prossimo premio con la stella è ${infIn(nx)}. Vale la discesa.`])}
 if(days<=1)L.push(['dante','Domani i dannati fanno il cambio turno. Se volete i premi di questa settimana, è oggi.']);
 if(infOff())return L[0];return infPick(L)}
/* un cerchio della voragine */
function infCer(f,H,d){const last=f===HELL_N,ks=infKs(d,f),bk=ks.find(q=>EN[q.k].boss),sh=last&&bk?[bk]:ks.filter(q=>!EN[q.k].boss).slice(0,f>=4?2:3),ok=H.best>=f,rw=infRw(f,d),got=H.got[f];
 return`${f>1?`<i class="ifog" style="--i:${f}" aria-hidden="true"></i>`:''}<button type="button" class="icr fr${infFr(f)}${ok?' ok':''}${last?' coc':''}" data-cer="${f}" style="--w:${last?100:100-(f-1)*3}%;--bp:${last?34:HELL_BP[f-1]}%;--i:${f}" aria-label="${last?'Piano finale: ':'Piano '+f+': '}${infCerN(f)}${ok?', superato':''}">
  <span class="icb" style="background-image:linear-gradient(90deg,#070304e8,#070304a6 38%,#07030422 68%),url(img/bg_inf_${f}.jpg)"></span><span class="ich">${sh.map(q=>`<i style="background-image:url(img/spr_${EN[q.k].img}.webp)"></i>`).join('')}</span><span class="icf" aria-hidden="true"></span>
  <span class="ics${ok?' on':''}"><b>${f}</b></span><span class="icn"><b>${infCerN(f)}</b>${last&&bk?`<small>${esc(EN[bk.k].n)}</small>`:''}<span class="icw${rw.star?' st':''}${got?' got':''}">${rw.star?`<u class="noemo">${got?'✓':'★'}</u>`:''}<span>${infTx(rw.t)}</span></span></span>${H.best===f&&!last?'<em class="icrc">record</em>':''}</button>`}
/* la porta: due battenti con la scritta, si aprono sulla voragine; un tocco la salta */
let infDoor=0;
function infGate(box){if(window.__NTFAST||infOff()||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const q=infDoor++?' quick':'',e=document.createElement('div');e.className='igate'+q;
 e.innerHTML='<i class="igl"></i><div class="l"><p>Lasciate ogne speranza,</p></div><div class="r"><p>voi ch\'intrate</p></div>';const end=()=>{if(e.isConnected)e.remove()};e.onclick=end;box.appendChild(e);setTimeout(end,q?1150:2700)}
function infPage(gate){const ov=$('pkov'),d=hellDsel(),H=hellS(d),days=7-((new Date().getDay()+6)%7),p=hellChance(d,HELL_N),[gk,gt]=infSay(d,H,p,days),sc=!gate&&ov.querySelector('.infp .arb')?ov.querySelector('.infp .arb').scrollTop:0;
 ov.innerHTML=`<div class="arw uibg infp" style="--ac:#ff7a3a;--ac2:#ffe0c8;--pbg:url(img/inf_banner.jpg)"><div class="arh"><button type="button" class="arbk" id="hClose" aria-label="Chiudi">‹</button><h2>Inferi</h2><button type="button" class="esq" id="infQ" aria-label="Regole della Porta degli Inferi"></button><div class="infd"><small>cambia tra</small><b>${days} ${days===1?'giorno':'giorni'}</b></div></div>
 <div class="arb"><div class="infdf" role="tablist">${HELL_D.map((D,k)=>`<button type="button" role="tab" data-hd="${k}" aria-selected="${k===d}"><b>${D.n}</b><small>${hellS(k).best>=HELL_N?'completata':'record '+hellS(k).best+'/10'}</small></button>`).join('')}</div>
 <div class="infg">${portrait(gk)}<p><b>${esc(SPK[gk].n)}</b>${esc(gt)}</p></div>
 <div class="infv"><i class="ichn l"></i><i class="ichn r"></i>${Array.from({length:HELL_N},(_,k)=>infCer(k+1,H,d)).join('')}<div class="ismk" aria-hidden="true">${[...Array(10)].map((_,i)=>`<i style="--x:${(i*37+11)%97}%;--d:${6+i%5}s;--l:${-(i*1.3).toFixed(1)}s"></i>`).join('')}</div></div></div>
 <div class="iemb" aria-hidden="true">${[...Array(12)].map((_,i)=>`<i style="--x:${(i*29+7)%98}%;--d:${5+(i*7)%6}s;--l:${-(i*.9).toFixed(1)}s;--s:${2+i%3}px"></i>`).join('')}</div>
 <div class="arf"><p>Probabilità di arrivare in fondo: <b>${hellChanceTxt(p)}</b></p><button type="button" class="ifer" id="hGo" aria-label="Scendi, difficoltà ${HELL_D[d].n}, ${HELL_COST} energia"><b>Scendi</b><small>${HELL_COST} ⚡</small></button></div></div>`;
 ov.classList.add('on');if(sc)ov.querySelector('.arb').scrollTop=sc;$('hClose').onclick=()=>{ov.classList.remove('on');ov.innerHTML=''};$('hGo').onclick=hellStartRun;$('infQ').onclick=infHelp;
 ov.querySelectorAll('[data-hd]').forEach(b=>b.onclick=async()=>{const I=infS();if(+b.dataset.hd===2&&!I.hard&&!infOff()){I.hard=1;save();await infTalk(INF_HARD)}S.hellD=+b.dataset.hd;save();infPage()});
 ov.querySelectorAll('[data-cer]').forEach(b=>b.onclick=()=>infSheet(+b.dataset.cer));if(gate)infGate(ov.querySelector('.infp'))}
/* finestra di pietra dentro la pagina */
function infBox(html,cls){const w=document.querySelector('.infp');if(!w)return;const e=document.createElement('div');e.className='ibox '+(cls||'');e.innerHTML=`<div class="ibx">${html}<button type="button" class="ifer" data-x><b>Chiudi</b></button></div>`;const cl=()=>e.remove();e.onclick=v=>{if(v.target===e||v.target.closest('[data-x]'))cl()};w.appendChild(e)}
function infSheet(f){const d=hellDsel(),H=hellS(d),ks=infKs(d,f),rw=infRw(f,d),n=HELL_W(f),hp=hellChance(d,f),old=[HELL_MS[f]&&H.got[f]?'premio con la stella già preso questa settimana':''].filter(Boolean);
 infBox(`<div class="ish" style="background-image:linear-gradient(#07030400 30%,#0a0506),url(img/bg_inf_${f}.jpg)"><span class="ics"><b>${f}</b></span><h3>${infCerN(f)}</h3></div><p class="itx">${INF_TX[f-1]}</p>
 <h4>Chi vi aspetta<small>${n} ${n>1?'ondate':'ondata'}</small></h4><ul class="ien">${ks.map(q=>{const E=EN[q.k];return`<li${E.boss?' class="bs"':''}><i style="background-image:url(img/spr_${E.img}.webp)"></i><span><b>${esc(E.n)}</b><small>${E.boss?'Boss':E.elite?'Élite':'Nemico'}${q.weak?` · debole a <u style="color:${EL[q.weak].c}">${EL[q.weak].n}</u>`:''}</small></span></li>`}).join('')}</ul>
 <h4>Premi</h4><p class="itx irw">${rw.star?`<b>★ ${esc(rw.t)}</b><small>${old[0]||'una volta a settimana per difficoltà'}</small><span>più ${dfmt(hellGold(d,f))} oro${f>=6?' e '+5*(d+1)+' 💎':''} a ogni vittoria</span>`:`<b>${esc(rw.t)}</b><small>a ogni vittoria</small>`}</p><p class="itx ich2">Probabilità di superarlo: <b>${hellChanceTxt(hp)}</b></p>`,'fr'+infFr(f))}
function infHelp(){const H=hellS();infBox(`<h3>La discesa</h3><ul class="irl"><li>Dieci piani di fila: l'Antinferno e i nove cerchi. In fondo, a Cocito, c'è il boss della settimana.</li><li>La vita resta quella tra un piano e l'altro, con il 10% di cura.</li><li>Se perdi, ti ritiri o chiudi il gioco, riparti dall'Antinferno. Ogni discesa costa ${HELL_COST} ⚡.</li><li>Ogni piano paga subito. I premi con la ★ si prendono una volta a settimana per difficoltà.</li><li>Ogni lunedì cambiano nemici, boss e premi. Questa settimana: ${esc(chNameOnly(chInfo(hellWeekCh())))} e dintorni.</li>${H.clears?`<li>Discese completate questa settimana: ${H.clears}.</li>`:''}</ul>`)}
/* ---- schermate di fine piano ---- */
const infOv=f=>{const o=$('over');o.classList.add('infov');o.style.setProperty('--ibg',`url(img/bg_inf_${f}.jpg)`)};
{const ss=startStage;startStage=function(){$('over').classList.remove('infov');return ss.apply(this,arguments)}}
{const sh=show;show=function(v){if(v!=='battle')$('over').classList.remove('infov');return sh.apply(this,arguments)}}
function infEndHTML(k,o){const f=o.f;if(k==='lose')return`<h2>${o.ret?'Ritirata':'Sconfitta'}</h2><p class="ifw">${o.ret?'Vi siete fermati':'Siete caduti'} ${infIn(f)}</p><p class="note">Negli Inferi non si torna indietro: la prossima discesa riparte dall'Antinferno.</p><p class="irec">Record della settimana <b>${o.best?infCerN(o.best)+' · '+o.best+'/10':'ancora nessuno'}</b></p>
  <div class="row2"><button class="ifer sec" type="button" id="hOut"><b>Esci</b></button><button class="ifer" type="button" id="hAgain"><b>Riprova</b><small>${HELL_COST} ⚡</small></button></div>`;
 const hp=Math.round(o.hp*100),p=o.p,end=f===HELL_N,rw=`<ul class="iprz">${p.out.map(t=>`<li>${esc(t)}</li>`).join('')}${p.ms.map(m=>`<li class="st">★ ${esc(m.o.card?m.o.card.n:m.o.t)}</li>`).join('')}</ul>${p.ms.length?`<div class="hcards">${p.ms.map(m=>wishFace(m.o)).join('')}</div>`:''}`;
 if(end)return`<h2>Inferi conquistati!</h2><p class="ifw">Dall'Antinferno a Cocito, tutti e dieci</p>${rw}<div class="row2"><button class="ifer" type="button" id="hOut"><b>A riveder le stelle</b></button></div>`;
 return`<h2>${infCerN(f)}</h2><p class="ifw">Piano ${f} superato</p><div class="ihp" role="img" aria-label="Vita della squadra ${hp}%, più 10% al prossimo piano"><b>♥ ${hp}%</b><i><i style="width:${hp}%"></i><u style="left:${hp}%;width:${Math.min(10,100-hp)}%"></u></i><small>+${Math.min(10,100-hp)}%</small></div>${rw}
  <div class="inx" style="background-image:linear-gradient(90deg,#070304e0,#07030433),url(img/bg_inf_${f+1}.jpg)"><span class="ics"><b>${f+1}</b></span><span><small>Più in basso</small><b>${infCerN(f+1)}</b></span></div>
  <div class="row2"><button class="ifer sec" type="button" id="hQuit"><b>Abbandona</b></button><button class="ifer" type="button" id="hNext"><b>Scendi</b></button></div>`}
NEWS.unshift('La Porta degli Inferi ha un volto nuovo: una voragine da scendere cerchio dopo cerchio. Tocca un cerchio per vedere chi ti aspetta');
