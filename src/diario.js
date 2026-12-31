/* ================= DIARIO DI GIOCO ed ESPORTAZIONE DEL SALVATAGGIO =================
   S.diario = {b:[...ultime 500 battaglie], d:{numero del giorno (dToday): istantanea}}
   battaglia: t (secondi), s (livello), ch (capitolo), w vinta, r ritirata, rv rianimata, mv mosse, wv ondate superate/totali,
              hp vita rimasta %, pw potenza squadra (ATK+Vita/10), lv livello medio, tm squadra, cb combo max, sk abilità usate, ch2 catena max
              (dalla v2.1192, solo storia) q forza della squadra in % di quella prevista per il capitolo, rp livello già vinto prima, fx moltiplicatore dei premi delle ripetizioni
   I resoconti si leggono con tools/sim/report.py (prima e dopo i cambi di bilanciamento)
   giorno: g oro, dia diamanti, en energia, inv oggetti nello zaino, lv livello medio squadra, pw potenza, st livelli completati, min minuti giocati, bw/bl battaglie vinte/perse
   Serve a Claude per analizzare giocabilità e difficoltà: Album › «Esporta salvataggio» (condividi file o copia). */
const DIA_MAX=500;
function diaS(){if(!S.diario)S.diario={b:[],d:{}};return S.diario}
function diaPow(ids){return Math.round((ids||S.team).reduce((a,id)=>{const h=HERO[id];if(!h)return a;const s=stats(h);return a+s.atk+s.hp/10},0))}
function diaLv(){const t=S.team.filter(id=>S.heroes[id]);return t.length?Math.round(t.reduce((a,id)=>a+S.heroes[id].lv,0)/t.length*10)/10:0}
function diaDay(){const D=diaS(),k=dToday(),o=D.d[k]||(D.d[k]={min:0,bw:0,bl:0});
 Object.assign(o,{g:S.gold||0,dia:S.dia||0,en:S.en?S.en.v:0,inv:(S.inv||[]).length,lv:diaLv(),pw:diaPow(),st:Object.keys(S.stars||S.done||{}).length});
 const ks=Object.keys(D.d).sort();while(ks.length>90)delete D.d[ks.shift()];return o}
{const f=finish;finish=function(win,retired){try{const D=diaS(),n=stage&&stage.waves?stage.waves.length:0;
  D.b.push({t:Math.round(Date.now()/1000),s:stage&&stage.id,ch:stage&&stage.ch,w:win?1:0,r:retired?1:0,rv:typeof revived!=='undefined'&&revived?1:0,mv:moves,wv:(win?n:wave)+'/'+n,
   hp:team&&team.max?Math.round(100*Math.max(0,team.hp)/team.max):0,pw:diaPow(),lv:diaLv(),tm:S.team.join(','),cb:BS.combo||0,sk:BS.skill||0,ch2:BS.chain||0});
  if(farmOk(stage)){const x=D.b[D.b.length-1];x.q=Math.round(farmQ(stage.ch)*100);if(S.stars[stage.id]){x.rp=1;x.fx=farmF(stage)}}
  if(D.b.length>DIA_MAX)D.b.splice(0,D.b.length-DIA_MAX);const o=diaDay();o[win?'bw':'bl']++}catch(e){}return f(win,retired)}}
/* minuti di gioco: un minuto ogni 60 secondi con la pagina visibile */
setInterval(()=>{try{if(document.visibilityState!=='visible'||!S)return;diaDay().min++;save()}catch(e){}},6e4);
try{diaDay()}catch(e){}
async function diaExport(){diaDay();save();const txt=JSON.stringify({gioco:'legami-di-pietra-v2',versione:(document.getElementById('verTag')||{}).textContent||'',esportato:new Date().toISOString(),salvataggio:S}),
 nm='legami-salvataggio-'+dToday()+'.json',kb=Math.round(txt.length/1024);
 try{const file=new File([txt],nm,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Salvataggio Legami di Pietra'});toast('Salvataggio esportato ('+kb+' KB)');return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(txt);toast('Salvataggio copiato negli appunti ('+kb+' KB): incollalo a Claude');return}catch(e){}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=nm;document.body.appendChild(a);a.click();a.remove();toast('Salvataggio scaricato ('+kb+' KB)')}
{const sec=$('v-team');if(sec&&!$('diaExp')){const b=document.createElement('button');b.className='btn2';b.id='diaExp';b.type='button';b.textContent='Esporta salvataggio';b.onclick=diaExport;
 const p=document.createElement('p');p.className='note';p.textContent='Per un\'analisi della partita: esporta il salvataggio (contiene anche il diario delle ultime battaglie) e mandalo a Claude.';sec.appendChild(b);sec.appendChild(p)}}
