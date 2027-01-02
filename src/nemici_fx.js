/* ================= EFFETTI DEI NEMICI SUL TABELLONE =================
   Élite: 1 effetto leggero · Boss: 2 effetti forti (+1 nella seconda fase, che sparge anche Cristalli del boss).
   L'effetto si annuncia un turno prima con un'icona sopra il nemico (toccalo per leggerlo) e parte quando attacca.
   Scelta per tema: prima il nome del nemico (ragno → ragnatela, polpo → inchiostro…), poi il suo elemento.
   Chi usa effetti fa il 15% di danno in meno (vedi checkWave). Dal capitolo 2.
   Stato sulla gemma: g.fx={k,n}. Stato globale: BF (eclissi, catena minima/massima, silenzio).
   Le catene puliscono le gemme vicine (nfxNear); l'anello chiuso pulisce tutto. */
const NFX={
 seal:{n:'Sigillo',ic:'🔒',d:'Sigilla 3 gemme per 3 turni.'},
 wall:{n:'Muro',ic:'🧱',d:'Alza 2 muri di pietra.'},
 web:{n:'Ragnatela',ic:'🕸️',d:'3 gemme si possono usare solo come ultima della catena.'},
 ice:{n:'Ghiaccio',ic:'🧊',d:'Congela 3 gemme: servono 2 catene vicine per liberarle.'},
 thorn:{n:'Spine',ic:'🌵',d:'4 gemme con spine: se le usi la squadra si punge.'},
 egg:{n:'Uova',ic:'🥚',d:'2 uova: dopo 3 turni diventano muri. Rompile con una catena vicina.'},
 fog:{n:'Nebbia',ic:'🌫️',d:'5 gemme nascondono il colore per 3 turni.'},
 ink:{n:'Inchiostro',ic:'🦑',d:'Una macchia copre un gruppo di gemme per 2 turni.'},
 wind:{n:'Vento',ic:'🌬️',d:'Fa scorrere una colonna.'},
 cham:{n:'Camaleonte',ic:'🦎',d:'5 gemme cambiano colore a ogni turno.'},
 longc:{n:'Catena lunga',ic:'➕',d:'Per 2 turni servono almeno 4 gemme.'},
 slow:{n:'Rallentare',ic:'⏳',d:'Le abilità delle eroine aspettano un turno in più.'},
 bomb:{n:'Bombe',ic:'💣',d:'2 bombe a tempo: se scoppiano feriscono la squadra.',h:1},
 poison:{n:'Veleno',ic:'☠️',d:'3 gemme velenose: finché restano, la squadra perde vita a ogni turno.',h:1},
 cage:{n:'Gabbia',ic:'⛓️',d:'Rinchiude blocchi abilità e arcobaleni: liberali con una catena vicina.',h:1},
 mud:{n:'Fango',ic:'🟤',d:'Infanga 4 gemme di una colonna: una catena vicina le pulisce.',h:1},
 lava:{n:'Lava',ic:'🌋',d:'La lava sale dal fondo e brucia a ogni turno: spegnila con catene che usano gemme blu.',h:1},
 rocks:{n:'Pioggia di massi',ic:'🪨',d:'Fino a 4 gemme diventano muri.',h:1},
 tint:{n:'Tintura',ic:'🎨',d:'Ricolora le gemme del colore che lo ferisce di più.',h:1},
 eclipse:{n:'Eclissi',ic:'🌑',d:'Un colore diventa grigio e inutilizzabile per 2 turni.',h:1},
 theft:{n:'Furto',ic:'💰',d:'Ruba gemme arcobaleno e blocchi abilità.',h:1},
 sabot:{n:'Sabotaggio',ic:'🔧',d:'Un blocco abilità diventa una bomba.',h:1},
 quake:{n:'Terremoto',ic:'💥',d:'Rimescola tutto il tabellone.',h:1},
 vortex:{n:'Vortice',ic:'🌀',d:'Fa ruotare un gruppo di gemme.',h:1},
 flip:{n:'Gravità inversa',ic:'🔃',d:'Capovolge le colonne del tabellone.',h:1},
 shortc:{n:'Catena corta',ic:'➖',d:'Per 2 turni al massimo 6 gemme per catena.',h:1},
 silence:{n:'Silenzio',ic:'🤐',d:'Il colore di un\'eroina non fa danni nella prossima mossa.',h:1},
 drain:{n:'Prosciugare',ic:'🔋',d:'Toglie carica alle Mosse Supreme.',h:1},
 vamp:{n:'Gemme vampiro',ic:'🩸',d:'3 gemme vampiro: se le usi il nemico si cura.',h:1},
 shield:{n:'Gemme scudo',ic:'🛡️',d:'3 gemme scudo: finché restano subisce metà danni. Usale per romperlo.',h:1},
 crys:{n:'Cristallo del boss',ic:'💎',d:'Usa il cristallo in una catena: il boss resta stordito un turno.',h:1}};
const NFX_TIP={"seal": "Si sciolgono da soli, oppure con una catena accanto.", "wall": "Rompili con catene vicine: servono 2 colpi.", "web": "Collegala per ultima, oppure strappala con una catena accanto.", "ice": "Fai 2 catene accanto, oppure chiudi un anello.", "thorn": "Usale quando la vita è alta, oppure toglile con un anello chiuso.", "egg": "Rompile con una catena accanto prima che si schiudano.", "fog": "Puoi collegarle lo stesso; una catena accanto dirada la nebbia.", "ink": "Dura 2 turni; una catena accanto la lava via.", "wind": "Ricontrolla il tabellone prima di muovere.", "cham": "Usale subito, finché sono del colore giusto.", "longc": "Cerca catene da 4 gemme o più.", "slow": "Le abilità tornano pronte un turno dopo: tienine conto.", "bomb": "Usa la gemma con la bomba in una catena prima che arrivi a zero.", "poison": "Collegale o fai catene accanto: finché restano perdi vita.", "cage": "Una catena accanto apre la gabbia.", "mud": "Una catena accanto pulisce il fango.", "lava": "Spegnila con catene vicine che usano gemme blu, oppure con un anello chiuso.", "rocks": "Rompi i massi con catene vicine.", "tint": "Cerca nuove catene con i colori rimasti.", "eclipse": "Per 2 turni punta sugli altri colori.", "theft": "Usa arcobaleni e blocchi abilità appena compaiono.", "sabot": "Usa la bomba in una catena prima che scoppi.", "quake": "Ricontrolla il tabellone: è tutto rimescolato.", "vortex": "Ricontrolla il tabellone: un gruppo di gemme è ruotato.", "flip": "Ricontrolla il tabellone: le colonne sono capovolte.", "shortc": "Per 2 turni niente anelli: catene da 3 a 6 gemme.", "silence": "Nella prossima mossa usa gli altri colori.", "drain": "La Suprema ha perso carica: ricaricala in fretta.", "vamp": "Evita di collegarle, oppure toglile con un anello chiuso.", "shield": "Collegale tutte per rompere lo scudo.", "crys": "Mettilo in una catena: il boss salta un turno!"};
/* prima volta che un effetto compare: lo spiega un'eroina della squadra */
async function nfxTut(k,f){S.nfxSeen=S.nfxSeen||{};if(S.nfxSeen[k]||typeof playDialog!=='function')return;S.nfxSeen[k]=1;save();const sp=S.team.filter(id=>SPK[id]),who=sp[Math.random()*sp.length|0]||'brace',E=NFX[k];
 await playDialog([[who,(f?f.n+' usa «'+E.n+'». ':'«'+E.n+'». ')+E.d+' '+NFX_TIP[k]]])}
/* icone disegnate degli effetti (nfx_<k>.webp); senza file resta l'emoji */
/* caricate solo quando servono (prima battaglia con effetti) */
const NFXI={},nfxImg=k=>{if(!(k in NFXI)){NFXI[k]=null;if(ARTF.has('nfx_'+k+'.webp')){const im=new Image();im.src=`img/nfx_${k}.webp`;NFXI[k]=im}}return NFXI[k]};
const nfxIcH=k=>ARTF.has('nfx_'+k+'.webp')?`<img class="nfxi" src="img/nfx_${k}.webp" alt="">`:NFX[k].ic;
const NFX_LIGHT={fire:['thorn','seal','longc'],water:['ice','ink','wind'],earth:['wall','web','egg'],light:['fog','cham','slow']};
const NFX_HEAVY={fire:['lava','bomb','sabot','drain'],water:['vortex','poison','shortc','vamp'],earth:['mud','rocks','quake','cage'],light:['eclipse','tint','silence','shield','theft','flip']};
/* [parole nel nome, effetto leggero (élite), effetto forte (boss)] */
const NFX_KEY=[
 [/ragn|aracn|tarant|vedova/,'web','cage'],[/serpent|vipera|cobra|scorpion|velen|naga|basilisc|rospo|palud/,'thorn','poison'],
 [/polp|kraken|seppia|calamar|piovra|leviat/,'ink','vortex'],[/drag|fenice|lava|vulcan|magma|salamand|brace|fiamm|fuoco|ardent|infern/,'thorn','lava'],
 [/golem|gigant|titan|ciclop|troll|pietra|roccia|mammut|colosso|statua/,'wall','rocks'],[/ghiacc|gelo|yeti|neve|cristall|brina|inverno/,'ice','eclipse'],
 [/spettr|fantasm|ombra|nebbia|lich|strega|anima|morto|mummia|nottur|oscur/,'fog','eclipse'],[/vampir|succub|pipistrell|sangue|cacciatore di/,'fog','vamp'],
 [/treant|alber|radic|rov|cactus|druid|fung|musch|fango/,'thorn','mud'],[/sciaman|mago|stregon|sacerdot|negromant|oracol|profet|maga/,'seal','silence'],
 [/ladr|bandit|pirat|goblin|gatt|predon|mercant/,'cham','theft'],[/uov|insett|vesp|formic|sciame|larv|cavallett|scarab|ape/,'egg','bomb'],
 [/vento|tempest|aquila|grifon|arpia|uccell|corvo|falco/,'wind','vortex'],[/squal|onda|mare|marin|sirena|triton|abiss/,'ice','vortex'],
 [/orc|guerrier|berserk|barbar|soldat|cavalier|legionar|gladiat|samurai|vichingo|centurion/,'slow','quake'],
 [/robot|androide|cyber|macchin|drone|laser|mech|automa|ingegn/,'longc','sabot'],[/re |regina|imperat|farao|sovran|tiran|signor/,'seal','shield'],
 [/giullar|maschera|illusion|camaleont|mutaform/,'cham','tint']];
const NFX_OPP={water:'fire',fire:'earth',earth:'water',light:'light'};
const NFX_BOSS={"Treant antico": ["mud", "cage"], "Drago elementale": ["lava", "tint"], "Treant di cristallo": ["cage", "shield"], "Lucy": ["quake", "rocks"], "Brunto Pietraccia": ["rocks", "quake"], "Ötzi": ["poison", "rocks"], "Ruk": ["cage", "quake"], "Hammurabi": ["silence", "shortc"], "Ishtar": ["tint", "eclipse"], "Eritha": ["vortex", "poison"], "Ulisse": ["vortex", "theft"], "Didone": ["shield", "lava"], "Melqart": ["lava", "drain"], "Ashoka": ["silence", "shield"], "Xiwangmu": ["vamp", "eclipse"], "Aspasia": ["silence", "tint"], "Atena": ["shield", "silence"], "Olimpiade d'Epiro": ["poison", "cage"], "Efestione": ["shield", "quake"], "Cornelia": ["shield", "silence"], "Duro di Gergovia": ["bomb", "rocks"], "Qin Shi Huang": ["cage", "poison"], "Spada del Vento": ["vortex", "shortc"], "Livia Drusilla": ["poison", "theft"], "Lucilla": ["sabot", "poison"], "Diaochan": ["tint", "theft"], "Ban Zhao": ["silence", "shortc"], "Costantino I": ["eclipse", "shield"], "Cassio Varo": ["drain", "bomb"], "Galla Placidia": ["cage", "drain"], "Morgana": ["tint", "flip"], "Giustiniano I": ["poison", "shield"], "Teodata": ["tint", "eclipse"], "Hassan ibn al-Nu'man": ["bomb", "sabot"], "Layla": ["tint", "silence"], "Carlo Magno": ["shield", "quake"], "Orlando": ["rocks", "quake"], "Freydís Eiríksdóttir": ["vortex", "rocks"], "Ragnar Lodbrok": ["vortex", "theft"], "Fatima al-Fihri": ["silence", "shield"], "Bi Sheng": ["tint", "shortc"], "Sindbad": ["vortex", "theft"], "Hu Sanniang": ["cage", "drain"], "Zoe Porfirogenita": ["poison", "vamp"], "Guglielmo da Volpiano": ["rocks", "silence"], "Eleonora d'Aquitania": ["shield", "tint"], "Sibilla di Gerusalemme": ["shield", "eclipse"], "Federico Barbarossa": ["quake", "shield"], "Ser Smargiasso": ["theft", "flip"], "Gengis Khan": ["quake", "theft"], "Khutulun": ["drain", "quake"], "Giovanni Boccaccio": ["poison", "tint"], "Sire Anselmo": ["shield", "rocks"], "Isabella d'Este": ["theft", "tint"], "Caterina Sforza": ["poison", "vamp"], "Maometto II": ["bomb", "rocks"], "Anna Notaras": ["drain", "vortex"], "Isabella di Castiglia": ["shield", "theft"], "Itzel": ["eclipse", "flip"], "Hernán Cortés": ["theft", "lava"], "Kan": ["rocks", "quake"], "Martin Lutero": ["silence", "cage"], "Dottor Faust": ["eclipse", "vamp"], "Maria Sibylla Merian": ["tint", "poison"], "Margaret Cavendish": ["flip", "tint"], "Tokugawa Ieyasu": ["shield", "quake"], "Miyamoto Musashi": ["shortc", "shield"], "Cristina di Svezia": ["tint", "silence"], "Mamma Pagnotta": ["mud", "vortex"], "Madame de Maintenon": ["silence", "cage"], "Milady de Winter": ["poison", "theft"], "Émilie du Châtelet": ["flip", "drain"], "Regina di Brobdingnag": ["rocks", "quake"], "James Watt": ["sabot", "drain"], "Victor Frankenstein": ["drain", "sabot"], "Abigail Adams": ["silence", "shield"], "Katrina Van Tassel": ["eclipse", "flip"], "Napoleone Bonaparte": ["bomb", "mud"], "Edmond Dantès": ["theft", "vortex"], "Klemens von Metternich": ["cage", "shortc"], "Javert": ["cage", "silence"], "Anita Garibaldi": ["bomb", "sabot"], "Principe di Montefalco": ["shield", "rocks"], "Gen. Cornelius Ferrocatene": ["cage", "sabot"], "Rosamunda Delacroix": ["bomb", "drain"], "Thomas Edison": ["drain", "sabot"], "Mina Harker": ["vamp", "eclipse"], "Kaiser Baffobronzo": ["bomb", "mud"], "Hans Lindner": ["bomb", "sabot"], "Vladimir Lenin": ["quake", "silence"], "Rasputin": ["vamp", "eclipse"], "Il Grande Oratore": ["silence", "tint"], "Rita Malloy": ["theft", "bomb"], "Winston Churchill": ["shield", "bomb"], "Tom Valiant": ["mud", "rocks"], "Comandante Čajka": ["flip", "drain"], "Amara Sol": ["lava", "eclipse"], "Indira Gandhi": ["silence", "shield"], "Ravi Anand": ["sabot", "bomb"], "Kanzlerin Rautenmutti": ["shield", "shortc"], "Lukas Brandt": ["sabot", "drain"], "Sir Tim Ragnatela": ["cage", "sabot"], "Hex": ["sabot", "theft"], "Teodoro, il Collezionista": ["theft", "cage"], "Centurione d'Ombra": ["eclipse", "cage"], "Sfinge degli Enigmi": ["silence", "tint"], "Minotauro": ["cage", "quake"], "Signore senza volto": ["eclipse", "tint"], "Re degli Oni": ["lava", "rocks"], "Il Curatore": ["theft", "cage"], "MATRIARCA.exe": ["sabot", "drain"], "Nucleo Ribelle": ["bomb", "flip"], "Re dei Topi": ["theft", "bomb"], "Babbo Natale": ["cage", "bomb"], "Sabretooth": ["rocks", "quake"]};
/* élite: [parole nel nome, effetto leggero]; " alfa" condivide l'effetto della versione base */
const NFX_ELITE=[[/scriba|tavoletta|enciclopedia|bibliotec|copista|stratega di carta|torchio|stampa|propagand|troll della rete/,'ink'],
 [/spirito della neve|ghiacc|gelo|renna/,'ice'],[/spirito del vento|derviscio|drago di carta|cometa/,'wind'],
 [/grifon|uccell|civetta|aquila|falco|corvo|pappagall|roc\b|gru |gallo|tengu/,'wind'],
 [/marinai|galea|trireme/,'wind'],[/medusa|sirena|pesce|squalo|caiman|sorgente/,'ink'],
 [/insett|formic|scarab|larva|gelatina|ratto/,'egg'],
 [/scorpion|serpe|cobra|serpent|lanciafiamme|brace|fuochist|cannonier|mitraglier|ghigliottina|flagellante|drago bianco|uomo senza testa|locomotiva/,'thorn'],
 [/spettro|fantasma|ombra|lanterna|icona animata|valchiria|zombie|cavaliere della morte|telepate|gas|spia|assassino|sicario|cecchino|oppio|cospirator|cacciatore di weapon/,'fog'],
 [/ladro|bandit|predon|brigant|pirata|saccheggiator|mercante|avaro|maschera|attore|attrice|kabuki|cortigian|gangster|volpe|scienziat|assistente|alchimist|yahoo/,'cham'],
 [/meccanic|ingranagg|automa|molla|robot|drone|cyborg|mech|torretta|server|satellite|glitch|disco volante|treno|carro armato|astrolabio|ufficiale/,'longc'],
 [/leone|tigre|lupo|lupa|orso|cane |elefante|toro|cervo|gorilla|lama da guerra|cavallo/,'slow'],
 [/statua|gargoyle|guardiano|ciclope|gigante|castello|pezzo di muro|scheggia|idolo|terracotta|mammut|triceratop|taglialegna|guardia|sentinella|milite|difensore|pretoriano|picchiere|templare/,'wall'],
 [/sciaman|asceta|monaco|sacerdot|inquisitor|gendarme|poliziott|senator|demone|oni |custode|pellegrin|cardinale/,'seal'],
 [/fango|pan di zenzero/,'web'],
 [/legionari|corazzier|mirmillone|samurai corazzato/,'wall'],[/arciere|bersaglier|cannone|folla|ussaro/,'thorn'],[/lottat|cacciatore della giungla|skraeling/,'web'],[/operaio|cercatore/,'longc'],
 [/soldat|mercenari|guerrier|lanzo|samurai|spahi|conquistador|contadin|pedone/,'slow'],
 [/orco delle tempeste/,'wind'],[/orco di brace/,'thorn']];
let BF={};
const nfxHash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
function nfxEl(f){return f.el&&EL[f.el]?f.el:NFX_OPP[f.weak]||'light'}
function nfxAssign(f){if(!stage||!(f.boss||f.elite))return;if(!f.boss&&+stage.ch<2)return;
 const base=String(f.n||'').replace(/ alfa$/,''),nm=(' '+base+' ').toLowerCase(),key=NFX_KEY.find(([re])=>re.test(nm)),el=nfxEl(f),h=nfxHash(base);
 if(f.boss&&NFX_BOSS[base]){f.nfx=NFX_BOSS[base].slice();f.nxi=0;f.nx=f.nfx[0];return}
 if(!f.boss){const r=NFX_ELITE.find(([re])=>re.test(nm));if(r){f.nfx=[r[1]];f.nxi=0;f.nx=r[1];return}}
 if(f.boss){const H=NFX_HEAVY[el].slice(),a=key?key[2]:H[h%H.length],o=H.filter(x=>x!==a),b=o[(h>>>3)%o.length];f.nfx=[a,b]}
 else{const L=NFX_LIGHT[el];f.nfx=[key?key[1]:L[h%L.length]]}
 f.nxi=0;f.nx=f.nfx[0]}
{const lw=loadWave;loadWave=function(){lw.apply(this,arguments);BF={};foes.forEach(nfxAssign)}}
/* ---- utilità ---- */
const nfxGems=(ok=g=>g.t==='n'&&!g.fx&&!g.lk&&!g.bn&&!g.pend)=>shuffle2(CELLS.filter(p=>{const g=G(p);return g&&g.s>0&&ok(g)}));
function nfxMark(k,n,v,ok){const L=nfxGems(ok).slice(0,n);L.forEach(p=>{G(p).fx={k,n:v||0};burst(cx(p[0]),cy(...p),'#c9a0ff',10,3)});return L.length}
const nfxBlock=g=>!!g&&((g.fx&&['ice','cage','mud','egg'].includes(g.fx.k))||(BF.ecl&&g.t==='n'&&g.el===BF.ecl.el));
const nfxMin=()=>BF.min?BF.min.v:3;
const nfxSilent=el=>!!(BF.sil&&BF.sil.el===el);
const nfxHas=k=>CELLS.some(p=>{const g=G(p);return g&&g.fx&&g.fx.k===k});
const teamEls=()=>[...new Set(TEAM.map(u=>u.el))];
/* ---- selezione delle gemme ---- */
{const ca=canAdd;canAdd=function(p){const g=G(p);if(!g||nfxBlock(g))return false;const L=chain[chain.length-1],lg=L&&G(L);if(lg&&lg.fx&&lg.fx.k==='web'&&chain.length>1)return false;if(BF.max&&chain.length>=BF.max.v)return false;return ca(p)}}
{const em=ensureMove;ensureMove=function(){if(!hasMove()){CELLS.forEach(p=>{const g=G(p);if(g&&g.fx&&['ice','cage','mud','egg','web'].includes(g.fx.k))delete g.fx});BF.ecl=null;BF.min=null}return em.apply(this,arguments)}}
/* ---- danni ai nemici: scudo ---- */
{const hf=hitFoe;hitFoe=function(f,d,el,big){if(f&&f.shd){if(nfxHas('shield'))d=Math.round(d/2);else{f.shd=0;float(f.x,f.y-f.h-30,'Scudo rotto!','#9af0ff',1)}}return hf.call(this,f,d,el,big)}}
/* ---- la catena usa gemme con effetti ---- */
async function nfxChain(ch){BF._w=ch.some(p=>{const g=G(p);return g&&g.t==='n'&&g.el==='water'});let th=0,vp=0,cr=0,sh=0;
 ch.forEach(p=>{const g=G(p);if(!g||!g.fx)return;const k=g.fx.k;if(k==='thorn')th++;if(k==='vamp')vp++;if(k==='crys')cr++;if(k==='shield')sh++});
 if(th){const d=Math.round(team.max*.03*th);team.hp=Math.max(1,team.hp-d);flash=.6;float(200,330,'-'+d+' spine','#ff9a7a',1)}
 if(vp){alive().forEach(f=>{if(!f.nfx||!f.nfx.includes('vamp'))return;const v=Math.round(f.max*.04*vp);f.hp=Math.min(f.max,f.hp+v);float(f.x,f.y-f.h-20,'+'+v,'#ff4a6a',1)})}
 if(cr){alive().filter(f=>f.boss).forEach(f=>{f.turns+=cr;float(f.x,f.y-f.h-40,'Stordito!','#9af0ff',1);burst(f.x,f.y-f.h*.5,'#9af0ff',30,6)});shake=10}
 if(sh&&!CELLS.some(p=>{const g=G(p);return g&&g.fx&&g.fx.k==='shield'&&!ch.some(q=>same(q,p))}))alive().forEach(f=>{if(f.shd){f.shd=0;float(f.x,f.y-f.h-30,'Scudo rotto!','#9af0ff',1)}})}
/* ---- gemme vicine alla catena ---- */
function nfxNear(g,q,ring){if(!g||!g.fx)return;const k=g.fx.k;let off=0;
 if(ring)off=k!=='crys';
 else if(k==='ice'){g.fx.n--;off=g.fx.n<=0;burst(cx(q[0]),cy(...q),'#bfeaff',10,3)}
 else if(['cage','mud','egg','web','poison','fog','ink'].includes(k))off=1;
 else if(k==='lava')off=BF._w;
 if(off){delete g.fx;burst(cx(q[0]),cy(...q),'#e8d8ff',12,4)}}
/* ---- fine mossa: durate, veleno, lava, uova, camaleonte ---- */
async function nfxTick(){let dot=0,hatch=0;
 CELLS.forEach(p=>{const g=G(p);if(!g||!g.fx)return;const k=g.fx.k;
  if(k==='poison'||k==='lava')dot++;
  if(k==='egg'&&--g.fx.n<=0){delete g.fx;g.t='x';g.hp=2;delete g.el;hatch++;burst(cx(p[0]),cy(...p),'#fff3c0',18,5)}
  if(k==='cham'&&g.t==='n'){const o=ELS.filter(e=>e!==g.el);g.el=o[Math.random()*o.length|0]}
  if((k==='fog'||k==='ink')&&--g.fx.n<=0)delete g.fx});
 ['ecl','min','max','sil'].forEach(k=>{if(BF[k]&&--BF[k].n<=0)BF[k]=null});
 if(hatch)float(240,470,hatch>1?'Le uova si schiudono!':'Un uovo si schiude!','#fff3c0',1);
 if(dot){const d=Math.round(team.max*.02*dot);team.hp=Math.max(0,team.hp-d);float(200,340,'-'+d+' veleno e lava','#c98aff',1);if(team.hp<=0&&SUPS.und>0)team.hp=1;if(team.hp<=0)return true}
 return false}
/* ---- il nemico attacca: parte l'effetto annunciato ---- */
async function nfxHit(f){if(!f.nfx||f.dead)return;
 if(f.boss&&f.ph2&&!f.nf2){f.nf2=1;const o=NFX_HEAVY[nfxEl(f)].concat(['shield','vamp','drain','tint']).filter(x=>!f.nfx.includes(x));f.nfx.push(o[nfxHash(f.n)%o.length])}
 const k=f.nx;if(!k)return;const E=NFX[k];await nfxTut(k,f);float(240,440,E.n+'!','#ffcf7a',1);burst(f.x,f.y-f.h*.5,'#c9a0ff',24,6);
 nfxDo(k,f);if(f.boss&&f.ph2){nfxMark('crys',1);await sleep(300);await nfxTut('crys',f)}
 f.nxi=(f.nxi+1)%f.nfx.length;f.nx=f.nfx[f.nxi];await sleep(380);ensureMove()}
function nfxDo(k,f){const tE=teamEls();
 if(k==='seal')applyGim('lock',3);
 else if(k==='bomb')applyGim('burn',2);
 else if(k==='wall')applyGim('block',2);
 else if(k==='rocks'){applyGim('block',4);shake=12}
 else if(k==='web')nfxMark('web',3);
 else if(k==='ice')nfxMark('ice',3,2);
 else if(k==='thorn')nfxMark('thorn',4);
 else if(k==='poison')nfxMark('poison',3);
 else if(k==='egg')nfxMark('egg',2,3);
 else if(k==='fog')nfxMark('fog',5,3);
 else if(k==='cham')nfxMark('cham',5);
 else if(k==='vamp')nfxMark('vamp',3);
 else if(k==='shield'){if(nfxMark('shield',3))f.shd=1}
 else if(k==='crys')nfxMark('crys',1);
 else if(k==='cage'){if(!nfxMark('cage',2,0,g=>(g.t==='s'||g.t==='r')&&!g.fx))nfxMark('cage',2)}
 else if(k==='mud'){const cs=[...Array(COLS).keys()].sort(()=>Math.random()-.5);for(const c of cs){const L=CELLS.filter(p=>p[0]===c&&G(p).t==='n'&&!G(p).fx&&!G(p).lk).slice(-4);if(L.length>=2){L.forEach(p=>G(p).fx={k:'mud',n:0});break}}}
 else if(k==='lava'){const cs=[...Array(COLS).keys()].sort(()=>Math.random()-.5).slice(0,4);cs.forEach(c=>{const L=CELLS.filter(p=>p[0]===c&&G(p).t==='n'&&!G(p).fx);const p=L[L.length-1];if(p)G(p).fx={k:'lava',n:0}})}
 else if(k==='ink'){const ok=CELLS.filter(p=>nb(...p).filter(q=>CELLS.some(z=>same(z,q))).length>=5),c0=ok[Math.random()*ok.length|0]||CELLS[0];[c0,...nb(...c0)].forEach(p=>{const g=CELLS.some(z=>same(z,p))&&G(p);if(g&&g.t!=='x'&&!g.fx)g.fx={k:'ink',n:2}})}
 else if(k==='tint'){const w=f.weak||tE[0];const L=nfxGems(g=>g.t==='n'&&g.el===w).slice(0,6);L.forEach(p=>{const o=ELS.filter(e=>e!==w);G(p).el=o[Math.random()*o.length|0];burst(cx(p[0]),cy(...p),'#fff',8,3)})}
 else if(k==='eclipse'){const el=f.weak&&tE.includes(f.weak)?f.weak:tE[Math.random()*tE.length|0];BF.ecl={el,n:2};float(240,470,'Eclissi: '+EL[el].n,'#bbb',1)}
 else if(k==='theft'){nfxGems(g=>(g.t==='r'||g.t==='s')).slice(0,3).forEach(p=>{const g=G(p);g.t='n';delete g.k;delete g.sup;g.el=ELS[Math.random()*4|0];burst(cx(p[0]),cy(...p),'#ffd36a',12,4)})}
 else if(k==='sabot'){const s=nfxGems(g=>g.t==='s')[0]||nfxGems()[0];if(s){const g=G(s);g.t='n';delete g.k;delete g.sup;g.el=g.el||ELS[Math.random()*4|0];g.bn=4}}
 else if(k==='quake'){const L=nfxGems(g=>g.t==='n'),cols=shuffle2(L.map(p=>G(p).el));L.forEach((p,i)=>G(p).el=cols[i]);shake=18}
 else if(k==='vortex'){const ok=CELLS.filter(p=>nb(...p).filter(q=>CELLS.some(z=>same(z,q))).length===6),c0=ok[Math.random()*ok.length|0];if(c0){const ring=nb(...c0).map(q=>[q,Math.atan2(cy(...q)-cy(...c0),cx(q[0])-cx(c0[0]))]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]),gs=ring.map(G);ring.forEach((q,i)=>{grid[q[0]][q[1]]=gs[(i+5)%6]})}}
 else if(k==='flip'){for(let c=0;c<COLS;c++)grid[c].reverse();shake=10}
 else if(k==='wind'){const c=Math.random()*COLS|0;grid[c].unshift(grid[c].pop())}
 else if(k==='longc')BF.min={v:4,n:2};
 else if(k==='shortc')BF.max={v:6,n:2};
 else if(k==='silence'){const el=tE[Math.random()*tE.length|0];BF.sil={el,n:1};float(240,470,'Silenzio: '+EL[el].n,'#bbb',1)}
 else if(k==='drain')TEAM.forEach(u=>{if(u.sp<1){u.spc=Math.floor((u.spc||0)*.8);u.sp=Math.max(0,(u.sp||0)*.8)}});
 else if(k==='slow')TEAM.forEach(u=>{u.cd=(u.cd||0)+1;(u.ab||[]).forEach(a=>a.c++)})}
/* ---- disegno sulle gemme (ctx già al centro della gemma) ---- */
function nfxDraw(g){const f=g.fx;
 if(BF.ecl&&g.t==='n'&&g.el===BF.ecl.el){ctx.fillStyle='#1a1a22d0';hexPath(ctx,0,0,R-4);ctx.fill();ctx.fillStyle='#777';ctx.font='900 18px Nunito';ctx.textAlign='center';ctx.fillText('🌑',0,6)}
 if(!f)return;const k=f.k;ctx.save();ctx.textAlign='center';
 const badge=(txt,col)=>{ctx.fillStyle='#000c';ctx.beginPath();ctx.arc(R*.5,-R*.5,11,0,7);ctx.fill();ctx.fillStyle=col;ctx.font='900 14px Nunito';ctx.fillText(txt,R*.5,-R*.5+5)};
 if(k==='web'){ctx.strokeStyle='#ffffffd0';ctx.lineWidth=1.6;for(let a=0;a<6;a++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a*1.047)*R*.9,Math.sin(a*1.047)*R*.9);ctx.stroke()}[.35,.65].forEach(s=>{hexPath(ctx,0,0,R*s);ctx.stroke()})}
 else if(k==='ice'){ctx.fillStyle='#bfeaffb0';hexPath(ctx,0,0,R-4);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-R*.4,-R*.3);ctx.lineTo(0,0);ctx.lineTo(R*.3,-R*.4);ctx.moveTo(0,0);ctx.lineTo(R*.1,R*.45);ctx.stroke();badge(f.n,'#bfeaff')}
 else if(k==='mud'){ctx.fillStyle='#5a3a1ee8';ctx.beginPath();ctx.ellipse(0,R*.15,R*.78,R*.62,0,0,7);ctx.fill();ctx.fillStyle='#7a5230';[[-.3,-.1],[.25,.2],[0,.45]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*R,b*R,R*.12,0,7);ctx.fill()})}
 else if(k==='thorn'){ctx.fillStyle='#2e6a2a';for(let a=0;a<8;a++){const an=a*.785;ctx.beginPath();ctx.moveTo(Math.cos(an)*R*.62,Math.sin(an)*R*.62);ctx.lineTo(Math.cos(an+.18)*R*.95,Math.sin(an+.18)*R*.95);ctx.lineTo(Math.cos(an+.36)*R*.62,Math.sin(an+.36)*R*.62);ctx.fill()}}
 else if(k==='poison'){ctx.fillStyle='#8a2acc88';hexPath(ctx,0,0,R-5);ctx.fill();ctx.fillStyle='#e0b0ff';[[-.3,.2,.12],[.2,-.2,.16],[.25,.35,.09]].forEach(([a,b,s])=>{ctx.beginPath();ctx.arc(a*R,b*R+Math.sin(t/8+a*5)*2,s*R,0,7);ctx.fill()});ctx.font='15px sans-serif';ctx.fillText('☠️',R*.45,-R*.38)}
 else if(k==='cage'){ctx.strokeStyle='#c9ced8';ctx.lineWidth=3;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*R*.3,-R*.75);ctx.lineTo(i*R*.3,R*.75);ctx.stroke()}ctx.lineWidth=2.5;[-.55,.55].forEach(y=>{ctx.beginPath();ctx.moveTo(-R*.7,y*R);ctx.lineTo(R*.7,y*R);ctx.stroke()})}
 else if(k==='egg'){ctx.fillStyle='#f6ecd2';ctx.beginPath();ctx.ellipse(0,R*.05,R*.5,R*.66,0,0,7);ctx.fill();ctx.fillStyle='#8aa86a';[[-.2,-.2],[.18,.1],[-.05,.35]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*R,b*R,R*.1,0,7);ctx.fill()});badge(f.n,f.n<=1?'#ff6a4a':'#fff3c0')}
 else if(k==='lava'){const gl=.55+.25*Math.sin(t/6);ctx.fillStyle=`rgba(255,90,20,${gl})`;ctx.beginPath();ctx.ellipse(0,R*.35,R*.85,R*.45,0,0,7);ctx.fill();ctx.fillStyle='#ffd34d';ctx.beginPath();ctx.arc(Math.sin(t/9)*R*.3,R*.25-((t/3)%20)*.8,3,0,7);ctx.fill()}
 else if(k==='cham'){ctx.strokeStyle=`hsl(${(t*4)%360},90%,65%)`;ctx.lineWidth=3;ctx.setLineDash([5,4]);hexPath(ctx,0,0,R*.9);ctx.stroke();ctx.setLineDash([])}
 else if(k==='fog'){ctx.fillStyle='#9a9ab0f0';hexPath(ctx,0,0,R-3);ctx.fill();ctx.fillStyle='#d8d8e8';[[-.25,-.1,.3],[.2,0,.34],[0,.25,.28]].forEach(([a,b,s])=>{ctx.beginPath();ctx.arc(a*R+Math.sin(t/20)*2,b*R,s*R,0,7);ctx.fill()});ctx.fillStyle='#555';ctx.font='900 18px Nunito';ctx.fillText('?',0,7)}
 else if(k==='ink'){ctx.fillStyle='#0a0a14f2';ctx.beginPath();for(let a=0;a<10;a++){const r2=R*(.8+.12*Math.sin(a*2.3)),an=a*.628;ctx.lineTo(Math.cos(an)*r2,Math.sin(an)*r2)}ctx.closePath();ctx.fill()}
 else if(k==='vamp'){ctx.strokeStyle='#c0102a';ctx.lineWidth=3;hexPath(ctx,0,0,R*.86);ctx.stroke();ctx.font='16px sans-serif';ctx.fillText('🩸',R*.45,-R*.35)}
 else if(k==='shield'){ctx.strokeStyle='#7fd4ff';ctx.lineWidth=3;hexPath(ctx,0,0,R*.86);ctx.stroke();ctx.font='16px sans-serif';ctx.fillText('🛡️',R*.45,-R*.35)}
 else if(k==='crys'){const s=1+.12*Math.sin(t/5);ctx.shadowColor='#9af0ff';ctx.shadowBlur=14;ctx.fillStyle='#bff6ffdd';ctx.beginPath();ctx.moveTo(0,-R*.6*s);ctx.lineTo(R*.42*s,0);ctx.lineTo(0,R*.6*s);ctx.lineTo(-R*.42*s,0);ctx.closePath();ctx.fill();ctx.shadowBlur=0}
 ctx.restore()}
/* ---- annunci sopra i nemici e regole attive sopra il tabellone ---- */
{const d=drawAtkFx;drawAtkFx=function(){d.apply(this,arguments);if(typeof foes==='undefined')return;ctx.save();ctx.textAlign='center';
 foes.forEach(f=>{if(f.dead||!f.nx||!f.in)return;const x=Math.min(W-20,f.x+f.h*.34),y=f.y-f.h+22,p=1+.08*Math.sin(t/7);ctx.fillStyle='#1a0f2ee6';ctx.strokeStyle=NFX[f.nx].h?'#ff7a4a':'#c9a0ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,15*p,0,7);ctx.fill();ctx.stroke();{const im=nfxImg(f.nx);if(im&&im.complete&&im.naturalWidth){const z=30*p;ctx.drawImage(im,x-z/2,y-z/2,z,z)}else{ctx.font='17px sans-serif';ctx.fillText(NFX[f.nx].ic,x,y+6)}}
  if(f.shd&&nfxHas('shield')){ctx.strokeStyle='#7fd4ffaa';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y-f.h*.5,f.h*.42,f.h*.55,0,0,7);ctx.stroke()}});
 const tags=[];if(BF.ecl)tags.push('🌑 '+EL[BF.ecl.el].n+' oscurato ('+BF.ecl.n+')');if(BF.min)tags.push('➕ catene da 4+ ('+BF.min.n+')');if(BF.max)tags.push('➖ catene max 6 ('+BF.max.n+')');if(BF.sil)tags.push('🤐 '+EL[BF.sil.el].n+' in silenzio');
 if(tags.length){ctx.font='800 12px Nunito';const s=tags.join('  ·  '),w=Math.min(W-12,ctx.measureText(s).width+20);ctx.fillStyle='#120a22e0';ctx.beginPath();ctx.roundRect(W/2-w/2,352,w,22,11);ctx.fill();ctx.fillStyle='#ffcf7a';ctx.fillText(s,W/2,367,W-24)}
 ctx.restore()}}
/* tocca un nemico per leggere il suo prossimo effetto */
cv.addEventListener('pointerdown',ev=>{if(typeof foes==='undefined')return;const[x,y]=pos(ev);if(y>=400)return;const f=foes.find(f=>!f.dead&&f.nx&&Math.abs(x-f.x)<f.h*.35&&y>f.y-f.h&&y<f.y+10);
 if(f){const E=NFX[f.nx];float(240,215,E.ic+' Prossimo attacco · '+E.n,'#ffcf7a',1);float(240,240,E.d,'#fff',0)}});

/* ---- GUIDA DEL GIOCO: pulsante «Guida» nella pagina principale, divisa per categoria ----
   Ogni voce: [icona, titolo, testo]. Tenere allineata con le regole vere quando si cambia una meccanica. */
const GUIDE=[
 {k:'tab',n:'Tabellone',ic:'⬡',rows:[
  ['🔗','Catena','Trascina il dito su almeno 3 gemme vicine dello stesso colore. Ogni eroina attacca con le gemme del suo colore: più gemme, più danno. I colori senza un\'eroina in squadra non fanno danni.'],
  ['🌈','Gemma arcobaleno','Si collega a qualsiasi colore e permette di cambiare colore a metà catena: così una catena può far attaccare più eroine.'],
  ['⭕','Anello chiuso','Una catena di 8 o più gemme la cui ultima gemma tocca la prima. Mentre trascini l\'anello si illumina. Le eroine dei colori usati attaccano insieme: ×1,5 da 8 gemme, ×2 da 12, ×3 da 16, sul danno finale. Pulisce anche tutti gli effetti dei nemici sulle gemme vicine.'],
  ['⚔️','Blocco Spada','Collegalo in una catena: distrugge una diagonale di gemme. Super: due diagonali.'],
  ['💣','Blocco Bomba','Distrugge le gemme intorno. Super: tre colonne intere.'],
  ['🏹','Blocco Freccia','Colpisce 6 gemme a caso. Super: 12.'],
  ['🧪','Blocco Pozione','Cura la squadra del 20%. Super: 40%.'],
  ['✨','Combo','Le gemme che cadono possono attivare altri blocchi: ogni ondata conta come combo e aggiunge danno (+10% alla prima, fino a +48% alla decima). Da Combo 3 compare un blocco Super, da Combo 5 due.'],
  ['🔒','Ostacoli dei capitoli','Sigilli (gemme bloccate per qualche turno), bombe a tempo (se arrivano a zero feriscono la squadra) e muri di pietra (servono 2 catene vicine). Una catena pulisce i sigilli accanto.'],
  ['🔀','Rimescolamento','Se non resta nessuna mossa possibile il tabellone si rimescola da solo.']]},
 {k:'bat',n:'Battaglia',ic:'⚔️',rows:[
  ['❤️','Vita della squadra','Le quattro eroine condividono una sola barra di vita. Se arriva a zero la battaglia è persa.'],
  ['🎯','Bersaglio','Tocca un nemico per scegliere chi colpire. Gli attacchi normali vanno sul bersaglio.'],
  ['🧭','Ordine d\'attacco','Attaccano in ordine di formazione: in alto a sinistra, in alto a destra, in basso a sinistra, in basso a destra. Si cambia in Squadra › Formazione.'],
  ['⏱️','Turni dei nemici','Il numero accanto a ogni nemico è il conto alla rovescia: scende a ogni tua mossa e a zero il nemico attacca.'],
  ['🎨','Debolezze','Ogni nemico ha un colore debole: le gemme di quel colore fanno ×1,5 di danno. L\'esagono accanto al nome lo indica. Élite e boss, dal capitolo 5, resistono anche a un colore (lo scudo): lì il danno è ×0,7.'],
  ['💥','Critici, difesa e schivata','Critico: un colpo più forte a caso. Difesa: riduce i danni subiti. Schivata: possibilità di evitare un attacco. Arrivano soprattutto dall\'equipaggiamento.'],
  ['🗲','Abilità attiva','Ogni eroina ha un\'abilità: quando è pronta toccala in battaglia per usarla. Poi si ricarica in qualche turno.'],
  ['💠','Passiva','Alcune eroine hanno un effetto sempre attivo (per esempio più attacco a tutta la squadra o meno danni subiti).'],
  ['✦','Mossa Suprema','Si sblocca quando la carta dell\'eroina arriva a Super rara (SR). L\'anello ai suoi piedi si riempie con una condizione sua (gemme di un colore, abilità usate, colpi subiti…); quando è pieno parte da sola a fine mossa, una per ondata. Contro il Boss settimanale non c\'è limite e ce l\'hanno tutti: partono appena sono cariche, si danno carica a vicenda e formano la Catena Suprema.'],
  ['⭐','Stelle','1 stella per la vittoria, 1 se vinci entro il numero di mosse indicato, 1 se completi l\'obiettivo del livello (vita, catena, combo, abilità o debolezze). Contro i boss l\'obiettivo è finire con abbastanza vita.'],
  ['🏳️','Sconfitta e ritirata','Se perdi consumi solo 1 energia, il resto torna indietro. Se ti ritiri prima della prima mossa riavrai tutta l\'energia.']]},
 {k:'nem',n:'Nemici',ic:'👹',rows:[
  ['👤','Nemici comuni','Attaccano a turni e basta.'],
  ['🛡️','Élite','Più forti e più grandi. Dal capitolo 2 usano un effetto leggero sul tabellone quando attaccano.'],
  ['👑','Boss','L\'ultimo livello di ogni capitolo. Usano due effetti forti. La prima vittoria su un boss dà una busta del capitolo nella Borsa premi.'],
  ['🔥','Seconda fase dei boss','Sotto metà vita molti boss cambiano aspetto, si infuriano (+15% attacco), cambiano debolezza e aggiungono un terzo effetto. In questa fase spargono anche i Cristalli del boss, che ti aiutano.'],
  ['α','Forme alfa','Nei livelli 4-7 di ogni capitolo compaiono versioni più forti dei nemici (+8%), con una carta a parte nel Bestiario.'],
  ['🔔','Annunci','Sopra ogni élite e boss un\'icona mostra l\'effetto del prossimo attacco: toccalo per leggerlo. Chi usa effetti fa un po\' meno danno (−15%). La prima volta che un effetto compare, un\'eroina lo spiega.']]},
 {k:'fx',n:'Effetti dei nemici',ic:'🕸️',fx:1},
 {k:'ero',n:'Eroine',ic:'🃏',rows:[
  ['🎨','Classi e colori','Guerriero rosso (fuoco), Mago blu (acqua), Arciere verde (terra), Ladro giallo (luce). Il colore della classe decide quali gemme fanno attaccare l\'eroina.'],
  ['🎭','Indole','È il carattere dell\'eroina: a parità di rarità e livello sono tutte ugualmente forti, ma ognuna a modo suo. La leggi sotto il nome in Squadra e nella sua scheda. Le indoli sono sei:'],
  ['🤝','Reclute','In ogni capitolo della storia c\'è una recluta: si unisce alla squadra quando hai battuto il boss e raccolto almeno 18 stelle (su 21) nel suo capitolo. Se te ne mancano, rigioca i livelli: il conto si aggiorna a ogni vittoria. Alcuni ospiti si sfidano nei Mondi bonus.'],
  ['⬆️','Rarità','8 rarità: C, NC, R, SR, UR, M, L, LMAX. Ogni rarità alza le statistiche (da ×1 fino a ×3,2) e il livello massimo (da 30 a 70).'],
  ['🔁','Fusione','Due copie uguali della stessa rarità più un po\' d\'oro diventano una copia della rarità successiva. Le copie arrivano da buste, premi e Bottega. «Evolvi!» indica che una fusione è pronta.'],
  ['📈','Livello','Si allena con l\'oro dalla scheda dell\'eroina. Il tetto è il più basso tra quello della rarità e il tuo livello giocatore.'],
  ['👗','Costumi','Variante 1, Variante Veneziana e Natalizia: cambiano illustrazione e chibi e danno un bonus alle statistiche (fino a +18%, secondo il fascino dell\'eroina). Si indossano dalla scheda del personaggio. Ogni carta costume vale anche come copia per la fusione.'],
  ['📋','Squadra','4 titolari in formazione. In Squadra › Abilità trovi abilità, passive e Suprema di ognuna, con i bonus di costume, armi ed evoluzione; sotto, i bonus comuni della squadra e della collezione.']]},
 {k:'eq',n:'Equipaggiamento',ic:'🛡️',rows:[
  ['🎒','8 posti','Arma, Elmo, Armatura, Guanti, Scudo, Collana, Anello, Stivali.'],
  ['🗡️','Arma','Dà Attacco, pieno se è della classe dell\'eroina. Pugnali e archi aggiungono critico, bastoni e tomi aggiungono cure.'],
  ['🧱','Difesa','Elmo, Armatura e Scudo danno Vita e Difesa. Collana: Vita e cure. Anello: Vita e critico. Guanti: critico. Stivali: Vita e schivata; dal grado Raro accorciano la prima ricarica dell\'abilità.'],
  ['⚠️','Altra classe','Un pezzo di un\'altra classe vale la metà e non attiva poteri né bonus del set.'],
  ['🧩','Set','Ogni capitolo ha 4 set, uno per classe e uno per rarità. Pezzi dello stesso set: 3 = Difesa +3%, 5 = Critico +6%, 8 = abilità del set.'],
  ['🗲','Poteri degli oggetti','Gli oggetti speciali, Leggendari e Mitici hanno un\'abilità: passiva (sempre attiva) o attiva (scatta da sola ogni tot turni).'],
  ['🔁','Fusione degli oggetti','Due esemplari uguali della stessa rarità si fondono nella rarità successiva, con l\'oro. Se uno era indossato, il risultato resta addosso alla stessa eroina.']]},
 {k:'car',n:'Carte e buste',ic:'📦',rows:[
  ['🎁','Buste gratis','Una busta ogni 12 ore, se ne accumulano al massimo 2. Ogni Clessidra d\'oro toglie 1 ora di attesa.'],
  ['📦','Espansioni','Ogni mondo e ogni capitolo ha la sua busta da 10 carte: personaggi, nemici, equipaggiamento e carte speciali. Le probabilità sono nel pulsante «Probabilità».'],
  ['🃏','Busta Jolly','Pesca da tutte le espansioni (solo eroine già reclutate). Costa 8 Clessidre d\'oro e arriva anche da forzieri, scrigni e traguardi.'],
  ['🔟','Sbusto ×10','10 buste insieme per 120 Clessidre d\'oro (Jolly: 80): almeno un\'eroina o una carta speciale garantita.'],
  ['👜','Borsa premi','In Premi trovi le buste vinte (forzieri, capitoli, scrigni, traguardi, Dadi): aprile una alla volta o tutte insieme.'],
  ['💫','Scelta del Destino','Buste aperte da altri collezionisti: le carte si coprono e ne scegli una. Costa cuori (fino a 5, uno ogni 12 ore); ogni Clessidra d\'argento toglie 3 ore.'],
  ['🧩','Frammenti di ricordo','5 a ogni busta aperta, 3 da ogni Speciale doppia, e dai doppioni del Bestiario venduti (comune 2, variante 4, boss 10). Servono per «Scambia carte» (nemici e boss mancanti) e per Bottega › Ricordi (Speciali mancanti e cornici).'],
  ['📚','Album','Eroine, Speciali, Varianti, Bestiario ed Equipaggiamento, divisi per mondo e capitolo. Ogni carta nuova fa salire il Livello Collezione, che dà premi.'],
  ['✨','Carte speciali','Seconda fase dei boss (vincendola), Suprema alternativa (usando la Suprema o l\'abilità della recluta), Paesaggi (livelli 4-7) e personaggi come Splendore e Budai. Ogni 10 Boss furiosi: +1% danni ai boss; ogni 10 Paesaggi: +1% oro; ogni Suprema alternativa: carica +5% più veloce per quell\'eroina.'],
  ['💰','Vendi doppioni','In Album › Bestiario vendi le copie in più dei nemici per Frammenti: di ognuno resta sempre una copia.']]},
 {k:'val',n:'Valute',ic:'💰',rows:[
  ['⚡','Energia','Serve per giocare: 5 per un livello nuovo, 3 per uno già superato (capitolo 1 gratis). Massimo 150, 1 ogni 5 minuti; quella sopra 150 dura 1 ora.'],
  ['🪙','Oro','Da ogni vittoria: allena le eroine, fonde carte e oggetti, compra in Bottega.'],
  ['💎','Diamanti','La valuta rara, solo giocando (missioni, traguardi, Inferi, livelli giocatore): energia, clessidre, forziere mitico e offerte speciali.'],
  ['⏳','Clessidre d\'oro','Accorciano l\'attesa delle buste e pagano Jolly e Sbusto ×10. La prima vittoria di ogni livello ne dà una.'],
  ['⌛','Clessidre d\'argento','Ricaricano i cuori della Scelta del Destino.'],
  ['🧩','Frammenti di ricordo','Per scambiare carte e comprare Speciali e cornici.'],
  ['🎲','Fiches e Fiocchi di neve','Valute degli eventi: le fiches del Casinò di Rubina (Non t\'arrabbiare) e i fiocchi di neve di Natale, da spendere nei loro negozi.'],
  ['🏅','Esperienza giocatore','Arriva da quasi tutto (nemici, livelli, buste, missioni, fusioni) e fa salire il livello giocatore.']]},
 {k:'mod',n:'Modalità',ic:'🗺️',rows:[
  ['📖','Storia','104 capitoli: il prologo (1-3), poi epoche storiche e capitoli fantastici alternati, ognuno di 7 livelli con il boss alla fine. Alcuni dialoghi chiedono una scelta che cambia la storia; nel menu Trama rivedi capitoli e ricordi.'],
  ['♻️','Nuovo ciclo','Finita la storia si può ricominciare: nemici +15% a ogni ciclo, oro ed esperienza +25%.'],
  ['🌍','Mondi bonus','In Battaglia: i mondi del primo gioco, gli ospiti da sfidare e i capitoli «fai da te».'],
  ['🔥','Porta degli Inferi','Torre settimanale di 10 piani in 3 difficoltà, 6 energia per corsa. La vita resta tra un piano e l\'altro (+10% di cura); se perdi ricominci dal piano 1. Oro a ogni piano, premi del record ai piani 3, 5, 7 e 9, e una ricompensa speciale in cima. Cambia ogni lunedì.'],
  ['🐉','Il drago Splendore','Fai 3 stelle in tutti i 7 livelli di un capitolo (le sette stelle del dragone): Splendore appare e ti fa scegliere una carta tra tre coperte.'],
  ['🎲','Non t\'arrabbiare','Il tavolo di Rubina, la Dama dei Dadi (pulsante «Dadi»): porta le 4 pedine all\'arrivo prima dei suoi 3 avversari. Lanci: 1 ogni 2 ore e dai forzieri delle missioni. Ogni vittoria dà un premio a caso; le fiches si spendono nel suo negozio.'],
  ['🎄','Eventi','Eventi a tempo dal pulsante «Eventi», come Natale al Polo Nord (dicembre-gennaio): livelli propri, valuta, negozio e premi esclusivi.']]},
 {k:'pre',n:'Premi e progressi',ic:'🏆',rows:[
  ['📅','Premi di accesso','Calendario di 7 giorni: ogni settimana completata alza i premi (fino alla 4ª). Saltare un giorno fa ricominciare dal Giorno 1.'],
  ['📝','Missioni giornaliere','30 missioni al giorno, più quelle speciali di Nave, Casinò e Arena (una si può cambiare). Contano le battaglie di ogni modalità. Ogni missione dà un piccolo premio; i forzieri si aprono a 6, 9, 15, 18 e 24 missioni. A mezzanotte tutto si rinnova.'],
  ['🏅','Livello giocatore','Sale con l\'esperienza; ogni livello dà premi e alza il tetto di allenamento delle eroine. Ogni 10 livelli, un premio grande.'],
  ['🏆','Traguardi','23 traguardi con 8 gradi colorati come le rarità: ogni grado dà un premio. La Sfida del mese, fatta di missioni giornaliere, regala il badge del mese.'],
  ['🏪','Bottega','Carte eroe e oggetti in vendita con l\'oro, Zaino, offerte in diamanti (energia, clessidre, forziere mitico) e il negozio dei Ricordi.']]}];
/* icone della guida: per ogni voce la prima immagine esistente (ic_* = pacchetti di Gemini, poi quelle già nel gioco); se manca tutto resta l'emoji */
const GUI_IMG={'@tab':['ic_catena','sk_bomb'],'@bat':['ic_duello'],'@nem':['ic_boss'],'@fx':['nb_web'],'@ero':['nt_ico_carta'],'@eq':['ic_scudo'],'@car':['ic_espansioni','ml_ico_carte'],'@val':['nt_ico_oro'],'@mod':['nave_ico_mappa'],'@arn':['orb_arena.png'],'@pre':['ic_trofeo'],
 'Catena':['ic_catena'],'Gemma arcobaleno':['ic_arcobaleno'],'Anello chiuso':['ic_anello'],'Blocco Spada':['sk_sword'],'Blocco Bomba':['sk_bomb'],'Blocco Freccia':['sk_arrow'],'Blocco Pozione':['sk_potion'],'Combo':['ic_combo'],'Ostacoli dei capitoli':['ov_lock'],'Rimescolamento':['nt_ico_scambio'],
 'Vita della squadra':['ic_cuore'],'Bersaglio':['ic_bersaglio'],'Ordine d\'attacco':['nave_ico_rotte'],'Debolezze':['ic_colori'],'Classi e colori':['ic_colori'],'Critici, difesa e schivata':['ic_critico'],'Abilità attiva':['eq_attiva'],'Passiva':['eq_passiva'],'Indole':['ic_squadra'],'Mossa Suprema':['ic_suprema'],'Stelle':['ic_stella'],'Sconfitta e ritirata':['ic_bandiera'],
 'Nemici comuni':['ic_goblin'],'Seconda fase dei boss':['ic_fiamma'],'Forme alfa':['ic_alfa'],'Annunci':['ic_campana'],'Rarità':['ic_rarita'],'Fusione':['ic_ricambio'],'Fusione degli oggetti':['ic_ricambio'],'Livello':['ic_allenamento'],'Costumi':['ic_costume'],'Squadra':['ic_squadra'],
 '8 posti':['ic_zaino','nave_ico_stiva'],'Arma':['ic_spada'],'Difesa':['ic_armatura'],'Altra classe':['ic_attenzione'],'Set':['ic_frammento'],'Frammenti di ricordo':['ic_frammento'],'Poteri degli oggetti':['nt_ico_oggetto'],
 'Espansioni':['ic_espansioni','ml_ico_carte'],'Busta Jolly':['ic_jolly','nt_ico_carta'],'Sbusto ×10':['ic_x10'],'Borsa premi':['ic_borsa'],'Scelta del Destino':['ic_destino'],'Album':['ic_album'],'Carte speciali':['ic_speciale'],
 'Fiches e Fiocchi di neve':['nt_ico_fiche'],'Esperienza giocatore':['ic_esperienza'],'Esperienza (PE)':['ic_esperienza'],'Livello giocatore':['ic_oro'],'Storia':['orb_quest.png'],'Nuovo ciclo':['ic_ricambio'],'Mondi bonus':['ic_mondo','orb_battle.png'],'Porta degli Inferi':['orb_hell.png'],
 'Il drago Splendore':['dlg_splendore.png'],'Eventi':['orb_guild.png'],'Premi di accesso':['ic_calendario'],'Missioni giornaliere':['ic_missioni'],'Bottega':['ic_bottega','nave_ico_mercante'],'Account':['ic_lucchetto']};
const guiIc=(n,ic)=>{const L=(GUI_IMG[n]||[]).map(f=>/\./.test(f)?f:f+'.webp'),f=L.find(f=>ARTF.has(f)||f==='dlg_splendore.png');return f?`<img class="gui" src="img/${f}" alt="" loading="lazy">`:ic};
function nfxGuide(cat){cat=cat||nfxGuide.k||'tab';nfxGuide.k=cat;const seen=S.nfxSeen||{},row=([ic,n,d,t,c,im])=>`<div class="ngr${c?' ngind':''}"${c?` style="--c:${c}"`:''}><span class="ngi">${im&&ARTF.has(im+'.webp')?`<img class="gui" src="img/${im}.webp" alt="">`:guiIc(n,ic)}</span><div><b>${esc(n)}</b><p>${esc(d)}${t?` <em>${esc(t)}</em>`:''}</p></div></div>`;
 const C=GUIDE.find(g=>g.k===cat)||GUIDE[0];let body;
 if(C.fx){const L=Object.keys(NFX).filter(k=>!NFX[k].h&&k!=='crys'),H=Object.keys(NFX).filter(k=>NFX[k].h&&k!=='crys'),r=k=>row([nfxIcH(k),NFX[k].n+(seen[k]?'':' · non ancora incontrato'),NFX[k].d,NFX_TIP[k]]);
  body=`<p class="note">Le catene puliscono ghiaccio (2 colpi), gabbie, fango, uova, ragnatele, veleno, nebbia e inchiostro sulle gemme vicine; la lava si spegne con catene che usano gemme blu. L'anello chiuso pulisce tutto.</p><h3 class="sub">Effetti leggeri (élite)</h3>${L.map(r).join('')}<h3 class="sub">Effetti forti (boss)</h3>${H.map(r).join('')}<h3 class="sub">Ti aiuta</h3>${row([nfxIcH('crys'),NFX.crys.n,NFX.crys.d,'Compare nella seconda fase dei boss.'])}`}
 else body=C.rows.map(row).join('');
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Guida</h2>
 <div class="ngtabs" role="tablist">${GUIDE.map(g=>`<button type="button" role="tab" aria-selected="${g.k===cat}" data-g="${g.k}"><i>${guiIc('@'+g.k,g.ic)}</i>${esc(g.n)}</button>`).join('')}</div>
 <div class="ngbody">${body}</div>`;
 $('modal').classList.add('on','big');$('cls').onclick=closeModal;
 $('modalBox').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{nfxGuide(b.dataset.g);const bx=$('modalBox');bx.scrollTop=0});
 const sel=$('modalBox').querySelector('[aria-selected=true]');if(sel)sel.scrollIntoView({inline:'center',block:'nearest'})}
{const side=document.querySelector('.side');if(side&&!side.querySelector('[data-side=guida]')){const b=document.createElement('button');b.type='button';b.dataset.side='guida';
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z" fill="#f3dfb0" stroke="#7a4a10" stroke-width="1.5"/><path d="M12 8v5M12 16v.5" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round"/></svg><span>Guida</span>';
 b.onclick=()=>nfxGuide();side.appendChild(b)}}
/* ---- immagini illustrate di blocchi ed effetti sul tabellone (Gemini, ritagliate a esagono con la base appoggiata) ----
   blk_wall.webp = muro; ov_lock / ov_burn = sigillo e bruciatura; nb_<effetto>.webp = effetti dei nemici sopra le gemme.
   Immagini 160×140 con l'esagono largo 148 e alto 128: si disegnano con l'esagono largo quanto la gemma (2·(R-3)).
   Modo: 'in' = solo l'interno dell'esagono, semitrasparente, così si vede il colore della gemma sotto; 'full' = tessera intera. */
const OVI={},OVM={ov_lock:['in',.72],ov_burn:['in',.62],nb_web:['scr',1],nb_ice:['in',.72],nb_mud:['in',.9],nb_fog:['in',.96],nb_ink:['in',.95],nb_cage:['in',.78],
 nb_poison:['in',.6],nb_thorn:['in',1],nb_lava:['in',.8],nb_egg:['full',1],nb_vamp:['in',.85],nb_shield:['in',.85],nb_crys:['full',.88]};
Object.keys(OVM).concat(['blk_wall']).forEach(k=>{if(!ARTF.has(k+'.webp'))return;const im=new Image();im.onload=()=>{OVI[k]=im;
 if(k==='blk_wall'&&typeof BLOCK_ICON!=='undefined'){const c=BLOCK_ICON,g=c.getContext('2d'),r=R-3,w=im.width*2*r/148,h=im.height*1.732*r/128;g.clearRect(0,0,c.width,c.height);g.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h)}};im.src='img/'+k+'.webp'});
function ovDraw(k){const im=OVI[k],M=OVM[k];if(!im||!M)return false;const r=R-3,w=im.width*2*r/148,h=im.height*1.732*r/128;ctx.save();
 if(M[0]!=='full'){hexPath(ctx,0,0,r*.84);ctx.clip()}if(M[0]==='scr')ctx.globalCompositeOperation='screen';ctx.globalAlpha=M[1];ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();return true}
{const nd=nfxDraw;nfxDraw=function(g){const f=g&&g.fx;if(!f||!OVI['nb_'+f.k])return nd(g);g.fx=null;nd(g);g.fx=f;ovDraw('nb_'+f.k);
 if(f.n!=null&&(f.k==='ice'||f.k==='egg')){ctx.save();ctx.textAlign='center';ctx.fillStyle='#000c';ctx.beginPath();ctx.arc(R*.5,-R*.5,11,0,7);ctx.fill();ctx.fillStyle=f.k==='ice'?'#bfeaff':f.n<=1?'#ff6a4a':'#fff3c0';ctx.font='900 14px Nunito';ctx.fillText(f.n,R*.5,-R*.5+5);ctx.restore()}}}
