/* ================= VARIANTI CON CARATTERE PROPRIO (Enrico, 02/01/2027) =================
   Ogni variante indossata cambia indole, abilità e Mossa Suprema del personaggio; elemento, classe, passiva, livello e bonus del costume restano.
   Assegnazione fissa (stessa per tutti i giocatori), a caso ma con una logica:
   - indole: due o tre preferite per tipo di variante (la Variante 1 va verso l'opposto della carta base), mai una già usata da un'altra forma della stessa carta;
   - abilità: tra quelle della classe, prima quelle adatte all'indole, mai una già usata; lo Stratega non prende mai abilità da 3 turni;
   - Suprema: uno dei 6 modelli della classe (SUP_GEN + SUP_GEN2), mai uguale a un'altra forma. Se la carta base ha una Suprema scritta a mano, quella della variante
     vale ovunque (o:1); altrimenti, come la base, solo contro il boss settimanale.
   Si assegnano nell'ordine VAR_ORD, solo tra le varianti che esistono: aggiungere a un personaggio una variante che viene prima nell'ordine può cambiare le successive. Nel VS la copia della squadra porta la variante (vk). */
const VAR_ORD=['v','a','x','k','g'];
const VAR_IND={v:{A:'CB',B:'AP',P:'CE',S:'AE',C:'PS',E:'AS'},a:{1:'PS',2:'SC',3:'PS',4:'SA'},x:{1:'BE',2:'CE',3:'EB',4:'ES'},k:{1:'AB',2:'BS',3:'PA',4:'PA'},g:{1:'EA',2:'CS',3:'PE',4:'EP'}};
/* il Mago resta il sostegno della squadra in ogni forma: mai Assalto come prima scelta, e prima le abilità che curano o rallentano (prova con i bot: una squadra tutta Corsara senza cure perdeva sempre) */
const VAR_AFM={A:'smoke barrage',B:'heal smoke charm',P:'smoke charm barrage',S:'heal charm tide',C:'heal smoke',E:'heal smoke barrage'};
const VAR_CLS={1:['exec','legion','aura','barrage','volley','guard'],2:['heal','tide','charm','hack','smoke','barrage'],3:['arrows','volley','barrage','legion','smoke','charm'],4:['paint','smoke','charm','aura','hack','volley']};
const VAR_AFF={A:'exec legion aura barrage volley',B:'guard heal smoke charm barrage',P:'volley legion arrows paint hack aura',S:'charm hack tide arrows smoke exec',C:'heal smoke guard tide charm',E:'barrage tide volley exec hack legion'};
const VAR_SKN={exec:['Falciata','Danza delle lame','Lame di ghiaccio','All\'arrembaggio','Giro di valzer'],legion:['Colpo decisivo','Affondo mascherato','Stalattite','Bordata','Inchino fatale'],aura:['Furia senza freni','Maschera infranta','Cuore di brace','Colpo di timone','Brindisi esplosivo'],
 guard:['Muro di scudi','Mantello del Doge','Scudo di brina','Murata di quercia','Guanti di velluto'],heal:['Mani che curano','Balsamo d\'Oriente','Cioccolata calda','Razione di bordo','Coppa della salute'],tide:['Onda lunga','Acqua alta','Disgelo','Alta marea','Fontana di cristallo'],
 hack:['Colpo di mano','Passepartout','Soffio del nord','Grimaldello','Parola d\'ordine'],arrows:['Faretra piena','Stelle filanti','Ghiaccioli','Arpioni','Frecce d\'argento'],volley:['Raffica','Coriandoli taglienti','Palle di neve','Cannonata','Tappi di bottiglia'],
 barrage:['Tempesta','Fuochi sul canale','Bufera','Fuoco di fila','Fuochi di mezzanotte'],paint:['Tocco d\'oro','Foglia d\'oro','Luci di festa','Doblone fortunato','Pioggia d\'oro'],charm:['Sguardo magnetico','Gioco di maschere','Silenzio di neve','Canto di sirena','Invito a ballare'],
 smoke:['Cortina di fumo','Nebbia in laguna','Nevicata','Nebbia di mare','Velo di seta']};
const SUP_GEN2={1:[{k:'low',v:.4,one:8,heal:.12},{k:'combo',need:2,all:4.5,crit:2}],2:[{k:'clean',need:4,all:3.5,heal:.08},{k:'combo',need:2,all:3,dot:[1,3,'Gelo']}],3:[{k:'weak',need:5,all:4.5,crit:1},{k:'hit',need:4,all:3,guard:2}],4:[{k:'weak',need:5,one:7,atk:2},{k:'low',v:.4,all:4,heal:.1}]};
const SUP_GENN={1:['Incendio Cremisi','Bastione Rosso','Lancia del Tramonto','Grido di Guerra','Ultimo Respiro','Doppio Assalto'],2:['Pioggia Guaritrice','Gelo del Tempo','Specchio del Lago','Marea Gentile','Acqua Pura','Inverno Improvviso'],
 3:['Rovo Velenoso','Freccia del Crepuscolo','Radici d\'Ombra','Occhio del Falco','Stagione di Caccia','Scudo di Foglie'],4:['Lama del Sole','Colpo di Scena','Bottino d\'Oro','Ferita di Luce','Punto Debole','Ultima Mossa']};
const supGenD=(g,C)=>{const num=v=>String(v).replace('.',','),e=[];if(g.heal)e.push('cura '+(g.heal===.08?'l\'':'il ')+Math.round(g.heal*100)+'%');if(g.hot)e.push('rigenera il '+Math.round(g.hot[0]*100)+'% a turno per '+g.hot[1]+' turni');if(g.dot)e.push(g.dot[2]+' per '+g.dot[1]+' turni');
 if(g.atk)e.push('la squadra fa +30% danni per '+g.atk+' turni');if(g.crit)e.push('critici garantiti per '+g.crit+(g.crit===1?' turno':' turni'));if(g.turns)e.push('i nemici aspettano 1 turno in più');if(g.clean)e.push('libera la board');if(g.guard)e.push('dimezza i '+g.guard+' attacchi successivi');
 return({el:`Riempi con ${g.need} gemme ${C[3]}.`,hit:`Riempi subendo ${g.need} attacchi.`,long:`Riempi con ${g.need} catene da 6 gemme o più.`,skill:`Riempi usando ${g.need} abilità.`,low:`Si carica quando la squadra scende sotto il ${Math.round((g.v||0)*100)}% di vita.`,
  combo:`Riempi facendo ${g.need} volte una Combo 2.`,clean:`Riempi rimuovendo ${g.need} sigilli, muri o bombe.`,weak:`Riempi colpendo ${g.need} volte una debolezza.`})[g.k]+' '+(g.all?`Colpisce tutti (ATK ×${num(g.all)})`:`Colpo al bersaglio (ATK ×${num(g.one)})`)+(e.length?'; '+e.join(', '):'')+'.'};
const varC={};
/* tutte le varianti possibili di un personaggio: {v:{ind,sk,sup}, a:…} */
function varAll(h){if(varC[h.id])return varC[h.id];const b=h.sk0||h.sk,bi=IND_OF[h.id]||'E',bs=SUP[h.id],M=[...(SUP_GEN[h.cls]||[]),...(SUP_GEN2[h.cls]||[])],C=SUP_COL[h.cls],uI=new Set([bi]),uS=new Set([b.id]),uM=new Set(),O={};
 if(bs&&bs.g)uM.add(M.indexOf(bs.g));else if(bs)M.forEach((g,i)=>{if(g.k===bs.k)uM.add(i)});/* base scritta a mano: almeno un'altra ricarica */
 VAR_ORD.forEach((k,n)=>{if(!CARD[COS[k].card(h.id)])return;/* solo le varianti che esistono: le altre non tolgono scelte */const r=s=>indHash(h.id+k+s),pick=(L,s)=>L[r(s)%L.length],all=Object.keys(IND);
  const mg=h.cls===2,no=x=>!uI.has(x)&&!(mg&&x==='A');let P=[...(k==='v'?VAR_IND.v[bi]:VAR_IND[k][h.cls])].filter(no);if(!P.length)P=all.filter(no);if(!P.length)P=all.filter(x=>!uI.has(x));const ind=pick(P.length?P:all,'i');uI.add(ind);
  const ok=x=>!uS.has(x)&&!(IND[ind].cd&&RC_SK[x][1]<=3);let Q=VAR_CLS[h.cls].filter(x=>ok(x)&&(mg?VAR_AFM:VAR_AFF)[ind].split(' ').includes(x));if(!Q.length)Q=VAR_CLS[h.cls].filter(ok);if(!Q.length)Q=Object.keys(RC_SK).filter(x=>ok(x)&&!['tide','paint','arrows'].includes(x));
  const sk=pick(Q,'s');uS.add(sk);let R=M.map((_,i)=>i).filter(i=>!uM.has(i));if(!R.length)R=M.map((_,i)=>i).filter(i=>!(bs&&bs.g===M[i]));const m=pick(R,'m'),g=M[m];uM.add(m);
  O[k]={ind,sk:{id:sk,n:VAR_SKN[sk][n],d:RC_SK[sk][0],cd:IND[ind].cd?Math.max(3,RC_SK[sk][1]-1):RC_SK[sk][1]},sup:bs?{n:SUP_GENN[h.cls][m],k:g.k,el:h.el,need:g.need,v:g.v,c:[C[0],C[1]],p:C[2],g,o:bs.g?0:1,d:supGenD(g,C)}:null}});
 return varC[h.id]=O}
let VFORCE=null;/* solo per le prove (tools/sim/varianti.py): forma uguale per tutti, senza toccare le immagini */
const varOn=(h,k)=>{k=k===undefined?VFORCE===null?cosOf(h):VFORCE:k==='h'?'':k;return k&&VAR_ORD.includes(k)&&!h.guest&&RC_SK&&SUP_GEN[h.cls]?varAll(h)[k]||(VFORCE?varAll(h).v:null)||null:null};
/* valori della forma indossata (o di quella chiesta con k) */
function supH(h,k){const V=varOn(h,k);return V?V.sup:SUP[h.id]}
function supU(u){return supH(u.h||HERO[u.id],u.opp?u.vk||'':undefined)}
function skH(h,k){const V=varOn(h,k);return V?V.sk:h.sk0||h.sk}
indOf=(h,k)=>{const V=varOn(h,k);return IND[V?V.ind:IND_OF[h.id]]||IND.E};
HEROES.forEach(h=>{if(h.sk0)return;h.sk0=h.sk;Object.defineProperty(h,'sk',{configurable:true,enumerable:true,get(){return skH(this)},set(v){this.sk0=v}})});
/* riquadro della scheda: che cosa cambia con la forma mostrata */
function varInfo(h,k){const s=skH(h,k);return`<div class="vrinf"><div class="supinfo"><b>🗲 ${esc(s.n)}</b><small>${esc(s.d)} Ricarica ${s.cd} turni.</small></div>${supInfo(h,k)}</div>`}
NEWS.unshift('Le varianti cambiano gioco: ogni variante indossata ha indole, abilità e Mossa Suprema proprie. Confrontale nella scheda del personaggio');
{const G=GUIDE.find(g=>g.k==='ero'),i=G.rows.findIndex(r=>r[1]==='Indole');G.rows.splice(i,0,['','Varianti','Ogni variante indossata ha indole, abilità e Mossa Suprema diverse dalla carta base e dalle altre varianti. Cambia forma in base al nemico.','Si confrontano toccando le forme nella scheda del personaggio.'])}
