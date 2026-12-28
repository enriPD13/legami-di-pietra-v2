/* ================= MENU BATTAGLIA: le guide dei mondi bonus (dic 2026) =================
   Phileas Fogg (gentiluomo preciso, spiega) e Passepartout (allegro, commenta), dal «Giro del mondo in ottanta giorni» di Verne (pubblico dominio).
   Quando parlano (sempre saltabile):
   - primo ingresso nel menu Battaglia: cosa sono i mondi bonus e come si aprono (una volta);
   - prima apertura di ogni mondo: dove siamo e come si recluta l'eroina o l'eroe del mondo (una volta per mondo);
   - mondo completato con tutte le stelle: una battuta di congedo (una volta per mondo).
   Ritratti scontornati pt_fogg/pt_passepartout.png, carte Speciali via_<k>_carta.jpg (gruppo «Viaggiatori»): finché mancano, sagoma incappucciata. */
{const pt=k=>ARTF.has('pt_'+k+'.png')?{img:'pt_'+k,cut:1}:{};
 SPK.fogg={n:'Phileas Fogg',side:'r',...pt('fogg')};SPK.passe={n:'Passepartout',side:'l',...pt('passepartout')}}
const viaS=()=>{if(!S.via)S.via={w:{},d:{}};return S.via};
const VIA_INTRO=[
 ['passe','Monsieur, monsieur! Guardate quante porte! Una dà sul Colosseo, una sulle piramidi, e quella là… quella là fa paura.'],
 ['fogg','Calma, Passepartout. Buongiorno a voi: Phileas Fogg, viaggiatore. Lui è Passepartout, il mio aiutante.'],
 ['fogg','Questi sono i mondi bonus: luoghi fuori dalla storia principale. Ognuno ha sette livelli, un boss in fondo e qualcuno da portare in squadra.'],
 ['fogg','Le porte si aprono avanzando nella storia, in ordine di difficoltà: quella più in basso è la più facile. Le stelle che raccogliete qui servono a convincere la recluta.'],
 ['passe','E se una porta è chiusa, inutile spingere. Ci ho provato. Ho ancora il bernoccolo.'],
 ['fogg','Ho fatto il giro del mondo in ottanta giorni. Voi avete tutto il tempo che volete: andiamo con ordine.']];
/* presentazione di ogni mondo: [Fogg, Passepartout]; la riga sulla recluta si aggiunge da sola */
const VIA_W={
 G:['Sotto le Isole del Cielo, la tana di Grifo, un uomo-tasso con artigli di cristallo. Non ama gli ospiti: andateci piano con i suoi funghi.','Ho sentito russare là sotto. O era una frana?'],
 B4:['Roma imperiale. Il Collezionista è arrivato prima di noi e punta alla corona d\'alloro: si sale dalla Via Appia fino al Colosseo.','Monsieur, qui tutte le strade portano a Roma. Quindi non possiamo perderci, vero?'],
 B5:['L\'Egitto dei faraoni: si risale il Nilo fino alla piramide. Il Collezionista cerca lo scarabeo d\'oro di un faraone.','Io la sabbia ce l\'ho già nelle scarpe e non siamo ancora partiti.'],
 B6:['La Grecia antica: templi di marmo e, sotto l\'isola, un labirinto. Il Collezionista vuole il gomitolo d\'oro che ne indica l\'uscita.','Un labirinto? Lasciate fare a me: io mi perdo anche in cucina, sono allenato.'],
 B7:['Il Giappone feudale: risaie, passi di montagna e un castello. Il Collezionista si è fatto assumere come consigliere di un clan.','Ho imparato a inchinarmi. Ancora non ho imparato a rialzarmi in tempo.'],
 B8:['Hoshizora, una città dove ciliegi e grattacieli convivono. Il Collezionista si è iscritto all\'accademia degli spiriti, figuratevi.','Ciliegi in fiore! Monsieur, fermiamoci un minuto solo, per una foto.'],
 B9:['La Metropoli degli Eroi, protetta da vigilanti in mantello. Qui il Collezionista si fa chiamare «il Curatore» e ha chiuso il museo.','Mantelli dappertutto! Se ne compro uno, divento un eroe anch\'io?'],
 B10:['Una megalopoli di neon e pioggia acida, governata dalle corporazioni. Il Collezionista ha venduto loro una scheggia della Pietra.','Qui le insegne parlano. Una mi ha appena offerto un mutuo.'],
 B11:['La Stazione Orbitale Aurora, alla deriva tra le stelle: robot ribelli e creature del vuoto. Il viaggio più lungo, e il più difficile.','Monsieur, quanti giorni ci vogliono per fare il giro della Terra da quassù? Novanta minuti? Che imbroglio.'],
 Kweaponx:['Un angolo gelido e dimenticato, dove i ricordi cancellati prendono forma. Coprite bene la squadra: tira un vento che taglia.','Io ho messo tre sciarpe. Una era vostra, monsieur. Scusate.']};
const VIA_DONE=[['fogg','Tutte le stelle di questo mondo. Puntuali e precisi: ne sono compiaciuto.'],['passe','Ho preso un souvenir da ogni livello. Monsieur, la borsa non chiude più.']];
const viaTalk=l=>infOff()?Promise.resolve():playDialog(l);
const viaRec=k=>{const h=k==='G'?HERO.grifo:HEROES.find(x=>x.ch===k);if(!h)return null;if(owned(h))return['fogg',`${h.name} è già con voi: qui potete raccogliere copie per le fusioni e le stelle che mancano.`];
 return['fogg',k==='G'||!h.need?`Battete il boss in fondo al settimo livello e ${h.name} si unirà a voi.`:`Raccogliete ${h.need} stelle in questo mondo e ${h.name} si unirà a voi.`]};
{const og=openGuests;openGuests=async function(){const V=viaS();if(!V.intro&&!infOff()){V.intro=1;save();await viaTalk(VIA_INTRO)}return og()}}
{const b=$('orbBattle');if(b)b.onclick=openGuests}
{const ob=openBonusMap;openBonusMap=async function(k){const V=viaS();
 if(!infOff()&&!V.w[k]&&VIA_W[k]){V.w[k]=1;save();const[f,p]=VIA_W[k],r=viaRec(k);await viaTalk([['fogg',f],['passe',p],...(r?[r]:[])])}
 const L=STAGES.filter(s=>s.ch===k);if(!infOff()&&!V.d[k]&&L.length&&L.every(s=>(S.stars[s.id]||0)>=3)){V.d[k]=1;save();await viaTalk(VIA_DONE)}
 return ob(k)}}
/* carte Speciali delle guide (busta della Valle, come le altre Speciali); arrivano anche: Passepartout al primo mondo aperto, Fogg al primo mondo completato */
[['fogg','Phileas Fogg'],['passepartout','Passepartout']].forEach(([k,n])=>{if(ARTF.has('via_'+k+'_carta.jpg'))addCard({id:'via:'+k,t:'npc',r:6,n,img:'img/via_'+k+'_carta.jpg',pack:['valle'],cat:'spec',grp:'via',cap:'Battaglia · le guide dei mondi bonus'})});
if(typeof SPX_G!=='undefined'&&!SPX_G.some(g=>g[0]==='via'))SPX_G.push(['via','Viaggiatori']);
const viaCard=k=>{const V=viaS();if(!V.c)V.c={};if(V.c[k]||!CARD['via:'+k]||typeof spxGet!=='function')return;V.c[k]=1;spxGet('via:'+k,1)};
{const ob=openBonusMap;openBonusMap=async function(k){const r=await ob(k);viaCard('passepartout');if(Object.keys(viaS().d).length)viaCard('fogg');return r}}
