/* ================= EVENTI A TEMPO: le guide Kairos e Kronos (dic 2026) =================
   Kairos (l'attimo da cogliere: giovane, alato, il ciuffo davanti e la nuca rasata) e Kronos (il tempo che scorre: vecchio, brontolone,
   conta i giorni), dalla mitologia greca. Parlano nel menu Eventi, sempre saltabili:
   - primo ingresso: chi sono e come funzionano gli eventi a tempo (una volta);
   - primo ingresso in ogni edizione di un evento: Kairos lo annuncia;
   - ultima settimana di un evento: Kronos avvisa che sta per finire (una volta per edizione).
   Citazione: l'epigramma di Posidippo sulla statua di Kairos (III sec. a.C.), con ironia.
   Ritratti pt_kairos/pt_kronos.png, carte Speciali evt_<k>_carta.jpg (gruppo «Signori del Tempo»): Kairos al primo ingresso,
   Kronos al primo avviso di fine evento. Immagini: art-raw/eventi, tools/grafica/importa_guide.py. */
{const pt=k=>ARTF.has('pt_'+k+'.png')?{img:'pt_'+k,cut:1}:{};SPK.kairos={n:'Kairos',side:'l',...pt('kairos')};SPK.kronos={n:'Kronos',side:'r',...pt('kronos')}}
const tmS=()=>{if(!S.tempo)S.tempo={};return S.tempo};
const TM_INTRO=[
 ['kairos','Eccoti! Sapevo che saresti arrivato proprio adesso. Io sono Kairos, il momento giusto. Quello lì dietro è Kronos.'],
 ['kronos','Il tempo. Tutto il tempo. Quello che passa mentre lui parla.'],
 ['kairos','Qui dentro trovi gli eventi a tempo: livelli, premi e reclute che ci sono solo per qualche settimana. Poi chiudono, e quello che hai ottenuto resta tuo.'],
 ['kronos','Ogni evento ha una data di fine, scritta sotto il suo nome. Io la tengo d\'occhio. Lui no.'],
 ['kairos','Mi hanno chiesto una volta perché porto il ciuffo davanti. «Perché chi mi incontra mi afferri.» E perché la nuca rasata? «Perché, una volta passato, nessuno mi riprenda.»'],
 ['kronos','Te l\'ha detto in versi. È un vizio dei Greci.'],
 ['kairos','Quindi: quando vedi un evento aperto, afferrami per il ciuffo!']];
const TM_START={natale:n=>[['kairos',`È arrivato! ${n} è aperto: livelli nuovi, una recluta e il negozio dell'evento. Questo è il momento!`],['kronos',`E finisce il 31 gennaio. Lo dico adesso, così dopo non si lamenta nessuno.`]]};
const TM_END={natale:(n,d)=>[['kronos',d<=1?`${n} finisce oggi. Oggi. Quello che resta del negozio, ora o mai più.`:`Mancano ${d} giorni alla fine di ${n}. I Fiocchi di neve avanzati spendili nel negozio prima che chiuda.`],['kairos','Ha ragione lui, per una volta. Corri!']]};
const tmTalk=l=>(window.__NODRAGON?Promise.resolve():playDialog(l));
const tmCard=k=>{const T=tmS();if(!T.c)T.c={};if(T.c[k]||typeof CARD==='undefined'||!CARD['evt:'+k]||typeof spxGet!=='function')return;T.c[k]=1;spxGet('evt:'+k,1)};
{const oe=openEvents;openEvents=async function(){const T=tmS();
 if(!T.intro){T.intro=1;if(typeof xmActive==='function'&&xmActive())(T.st=T.st||{}).natale=xmSeason();save();await tmTalk(TM_INTRO);tmCard('kairos')}
 else if(typeof xmActive==='function'&&xmActive()){const s=xmSeason(),n='Natale al Polo Nord',d=xmDays();T.st=T.st||{};T.en=T.en||{};
  if(T.st.natale!==s){T.st.natale=s;save();await tmTalk(TM_START.natale(n))}
  else if(d<=7&&T.en.natale!==s){T.en.natale=s;save();await tmTalk(TM_END.natale(n,d));tmCard('kronos')}}
 return oe.apply(this,arguments)}}
{const b=document.querySelector('.o-guild');if(b)b.onclick=openEvents}
[['kairos','Kairos'],['kronos','Kronos']].forEach(([k,n])=>{if(ARTF.has('evt_'+k+'_carta.jpg'))addCard({id:'evt:'+k,t:'npc',r:6,n,img:'img/evt_'+k+'_carta.jpg',pack:['valle'],cat:'spec',grp:'evt',cap:'Eventi · i signori del tempo'})});
/* dalla torre disegnata da Enrico: si trova solo nelle buste */
if(ARTF.has('evt_ora_carta.jpg'))addCard({id:'evt:ora',t:'npc',r:6,n:'L\'ora che scocca',img:'img/evt_ora_carta.jpg',pack:['valle'],cat:'spec',grp:'evt',cap:'Eventi · la torre'});
if(typeof SPX_G!=='undefined'&&!SPX_G.some(g=>g[0]==='evt'))SPX_G.push(['evt','Signori del Tempo']);
