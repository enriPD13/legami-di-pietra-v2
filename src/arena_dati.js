/* ================= ARENA ONLINE: dati e testi (30/12/2026) =================
   Tre modalità settimanali (progetto in design/online.md, codice in arena.js, arena_vs.js, arena_ui.js):
     raid  Boss settimanale: 8 personaggi, vita in comune con tutti i giocatori
     vs    Sfide 1 contro 1 su un tabellone in comune, a turni alternati, contro la squadra di un altro giocatore guidata dal computer
     ff    Fast & Furious: un boss contro il tempo, stesso tabellone per tutti
   Guide: Milone di Crotone (lottatore, VI sec. a.C.) e Cinisca di Sparta (prima donna olimpionica, 396 e 392 a.C.). */
const ARN_LIM={raid:5};/* attacchi al boss al giorno; VS e Fast & Furious non hanno limiti, costano energia */
const ARN_EN={vs:5,ff:5};
const ARN_CH=4;/* si apre dopo il boss di questo capitolo */
const ARN_W0=2974;/* settimana di apertura (28/12/2026): da qui partono le rotazioni */
const ARN_M={
 raid:{n:'Boss settimanale',s:'Tutti contro uno',c:'#ff5a3a',c2:'#ffb07a',ic:'👹',d:'Un boss furioso con una vita enorme, in comune tra tutti i giocatori. Ogni colpo resta: insieme si può abbattere.'},
 vs:{n:'VS',s:'Uno contro uno',c:'#a86bff',c2:'#ffd36b',ic:'⚔️',d:'La tua squadra contro quella di un altro giocatore, sullo stesso tabellone, un turno a testa.'},
 ff:{n:'Fast & Furious',s:'Contro il tempo',c:'#22b8ff',c2:'#ffe14a',ic:'⏱️',d:'Un boss, un cronometro e lo stesso tabellone per tutti. Vince chi decide più in fretta.'}};
/* boss settimanale: i più grossi e cattivi, a rotazione (chiave di EN, soprannome) */
const ARN_RB=[['dragon','la Bestia di Brace'],['grecia_b','il Toro del Labirinto'],['lucy','la Furia di Ghiaccio'],['anime_b','il Terrore Rosso'],['egitto_b','la Voce della Sabbia'],['qin','il Fuoco dell\'Impero'],
 ['treantC','la Foresta che Cammina'],['ragnar','la Tempesta del Nord'],['sengoku_b','la Maschera Vuota'],['ashoka','la Montagna in Collera'],['roma_b','l\'Ombra dell\'Arena'],['neon_b','la Macchina Impazzita']];
/* Fast & Furious: boss «normali» a rotazione */
const ARN_FB=['hammurabi','roma_b','ulisse','melqart','sengoku_b','costantino','morgana','treant','carlomagno','grecia_b','orlando','sindbad','eritha','federico','spadavento','ishtar'];
/* difficoltà di Fast & Furious: x = punto della storia (modello PW), T = colpi buoni che servono, rw = premi */
const ARN_FD=[{n:'Facile',x:10,T:6,rw:.6,c:'#39d06a'},{n:'Intermedio',x:35,T:7,rw:1,c:'#ffb21a'},{n:'Difficile',x:70,T:8,rw:1.5,c:'#ff3a5a'}];
const ARN_COST={move:1500,skill:1000};/* ms fissi aggiunti al cronometro */
/* boss settimanale: vita della primissima settimana e minimo di sempre (poi si regola da sola sui danni di tutti: rdInfo), crescita dopo ogni
   uccisione, mosse per partita, fasi di furia. Una partita di una squadra da capitolo 57 fa circa 1 milione di danni. */
const ARN_H0=3e7,ARN_HMIN=5e6,ARN_HK=1.5,ARN_MV=15;
const ARN_FURY=[{n:'Furioso',a:1,cd:3},{n:'Inferocito',a:1.2,cd:3},{n:'Indemoniato',a:1.35,cd:2},{n:'Apocalittico',a:1.6,cd:2}];
/* ---- premi di fine settimana: fascia per posizione (con pochi giocatori conta il posto, con tanti la percentuale) ---- */
const ARN_T=[
 {k:'oro',n:'Primo posto',c:'#ffd21a',ok:(r)=>r===1,rw:[{k:'dia',v:500},{k:'gold',m:14},{k:'copy',m:.35},{k:'item',v:5},{k:'item',v:5},{k:'card',v:[6,7]},{k:'whg',v:8}]},
 {k:'podio',n:'Podio',c:'#d6dde8',ok:(r)=>r<=3,rw:[{k:'dia',v:350},{k:'gold',m:11},{k:'copy',m:.25},{k:'item',v:5},{k:'card',v:[6,7]},{k:'whg',v:6}]},
 {k:'d10',n:'Primo 10%',c:'#c04bff',ok:(r,n)=>r/n<=.1,rw:[{k:'dia',v:260},{k:'gold',m:9},{k:'copy',m:.18},{k:'item',v:4},{k:'card',v:[5,6]},{k:'whg',v:4}]},
 {k:'d25',n:'Primo 25%',c:'#2fa8ff',ok:(r,n)=>r/n<=.25,rw:[{k:'dia',v:180},{k:'gold',m:7},{k:'item',v:4},{k:'card',v:[5,5]},{k:'hg',v:6}]},
 {k:'d50',n:'Prima metà',c:'#39ff6a',ok:(r,n)=>r/n<=.5,rw:[{k:'dia',v:120},{k:'gold',m:5},{k:'item',v:3},{k:'hg',v:4}]},
 {k:'part',n:'Partecipazione',c:'#b6a8d6',ok:()=>true,rw:[{k:'dia',v:60},{k:'gold',m:3},{k:'hg',v:3}]}];
const arnTier=(r,n)=>ARN_T.find(t=>t.ok(r,Math.max(1,n)));
const ARN_KILLX=2.5;/* boss abbattuto: diamanti, oro e copie della classifica ×2,5 */
/* tappe di gruppo: quota di vita tolta al primo boss della settimana */
const ARN_MS=[[.25,[{k:'dia',v:30},{k:'gold',m:1.5}]],[.5,[{k:'dia',v:50},{k:'hg',v:4}]],[.75,[{k:'dia',v:70},{k:'card',v:[5,5]}]],[1,[{k:'dia',v:150},{k:'card',v:[6,7]},{k:'whg',v:6}]]];
const ARN_TIT={raid:'Ammazzagiganti',vs:'Campione dell\'Arena',ff:'Più veloce del vento'},ARN_TITP={raid:'Braccio destro di Milone',vs:'Duellante temibile',ff:'Piede sull\'acceleratore'},ARN_FRM={raid:'titano',vs:'alloro',ff:'fulmine'};
/* ---- guide ---- */
{const pt=k=>ARTF.has('pt_'+k+'.png')?{img:'pt_'+k,cut:1}:{};SPK.milone={n:'Milone di Crotone',side:'l',...pt('milone')};SPK.cinisca={n:'Cinisca di Sparta',side:'r',...pt('cinisca')}}
const ARN_INTRO=[
 ['milone','Ehilà! Benvenuti nell\'Arena! Io sono Milone, da Crotone. Il vitello sulle spalle? È per l\'allenamento. Il mese scorso pesava meno.'],
 ['cinisca','Cinisca di Sparta. La prima donna a vincere a Olimpia, con il carro. L\'ho fatto scrivere sotto la mia statua, così nessuno lo dimentica.'],
 ['cinisca','Qui non combatti da solo: ci sono gli altri giocatori. Tre gare, una settimana di tempo, tre classifiche.'],
 ['milone','Il boss settimanale è mio! Grosso, furioso, e con una vita che non finisce mai. Da soli non ce la fate. Tutti insieme, sì.'],
 ['cinisca','Nel VS sfidi la squadra di un altro giocatore, sullo stesso tabellone, una mossa a testa. In Fast & Furious corri contro il tempo.'],
 ['milone','E ogni lunedì, premi! Chi arriva davanti prende di più, ma chi partecipa non torna mai a mani vuote.'],
 ['lumen','Altre due guide. Ho chiesto al sindacato dei gufi, ma dicono che in Grecia ne siete pieni.']];
const ARN_FIRST={
 raid:b=>[['milone',`Eccolo: ${b}. Guardatelo bene, perché lui sta già guardando voi.`],['milone','Entrate in otto, quindici mosse, e tirate giù tutto quello che potete. I danni restano anche se cadete.'],['cinisca','A ogni quarto di vita perso si arrabbia di più. Ma ogni quarto dà anche un forziere a chi ha partecipato.'],['milone','Io da ragazzo portavo un vitello tutti i giorni. Un giorno era un toro. I boss si battono così: un po\' alla volta, senza saltare un giorno.']],
 vs:()=>[['cinisca','Il VS è un duello di testa. Il tabellone è uno solo: quello che lasci lì, lo usa l\'avversario.'],['cinisca','Ogni gemma che non prendi è una gemma regalata. Pensa a due mosse: la tua e la sua.'],['milone','Io avrei detto «colpite forte».'],['cinisca','Anche.']],
 ff:()=>[['cinisca','Il carro lo vince chi non esita. Qui il cronometro corre solo mentre pensi: le animazioni non contano.'],['cinisca','Però ogni mossa costa un secondo e mezzo, e ogni abilità un secondo. Poche mosse, grosse e veloci.'],['milone','Lo stesso tabellone per tutti! Così nessuno può dire «eh, ma le mie gemme».'],['cinisca','Scegli bene la difficoltà: per questa settimana sarà la tua corsia.']]};
/* frase del giorno nella pagina principale dell'Arena */
const ARN_SAY=[
 ['milone','Avete mangiato? Io dieci chili di carne. Uno di voi me ne ha rubato un pezzo, ma non faccio nomi.'],
 ['cinisca','«Di tutte le donne di Grecia, io sola ho preso questa corona.» La parola che preferisco è «sola». Ma va bene anche la seconda.'],
 ['milone','Una volta ho tenuto su un tetto con la schiena. Il boss, al confronto, è un soffitto basso.'],
 ['cinisca','La classifica si guarda la domenica. Gli altri giorni si corre.'],
 ['milone','Se vi stringo la mano e fa male, è affetto.'],
 ['cinisca','Un avversario battuto oggi domani si allena di più. Fai lo stesso.'],
 ['milone','Il segreto? Alzarsi, combattere, dormire. E il vitello.']];
const ARN_LOSE=[['milone','Si cade, ci si rialza, si riprova. Io alla lotta ho perso una volta sola, e me la ricordo ancora.'],['cinisca','Hai visto dove hai sbagliato? Allora non hai perso tempo.'],['milone','Su, su! Un sorso d\'acqua e si torna dentro.']];
const ARN_WIN=[['cinisca','Pulito. Così si vince.'],['milone','Ahah! Questa la racconto a tavola!'],['cinisca','Bene. Adesso rifallo.']];
const ARN_KILL=[['milone','È GIÙ! È andato giù! L\'abbiamo tirato giù tutti insieme!'],['cinisca','E adesso si rialza più forte. Ma i premi di tutti sono già cresciuti.']];
/* squadre fantasma del VS (finché i giocatori sono pochi) */
const ARN_GH=['Fantasma di Olimpia','Auriga perduto','Eco di Sparta','Ombra di Delfi','Lottatore senza volto','Spirito del Pireo','Atleta dimenticato','Statua di Corinto','Voce di Nemea','Corridore di marmo','Guardia di Micene','Sibilla distratta'];
