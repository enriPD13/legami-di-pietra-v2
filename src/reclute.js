/* ---- RECLUTE DELLA STORIA GIOCABILI (capitoli 4-103) ----
   Ogni recluta delle epoche e dei filler diventa un personaggio giocabile quando la squadra vince il boss del suo capitolo.
   Classe scelta per carattere e bilanciata; colore = classe (Guerriero rosso, Mago blu,
   Arciere verde, Ladro giallo). Rarità per fascia di capitolo: 4-33 Argento, 34-69 Oro, 70-103 Platino.
   Abilità e passive sono quelle già programmate in battle.js, con un nome proprio per ogni personaggio.
   Classi delle epoche: quelle della tabella in design/epoche.md; i filler bilanciano il totale (25/25/25/24).
   Elena di Troia e Giulio Cesare restano solo nei mondi bonus: nella storia al loro posto ci sono Nausicaa (Filler 4) e Orazio Coclite (Epoca 9; id interno clelia).
   Finché non c'è la grafica, carta, chibi e ritratto sono segnaposto disegnati con l'iniziale.
   Riga: id;classe;abilità;nome dell'abilità;passiva */
/* nomi dei personaggi delle epoche (usati anche da epoche.js) */
const EP_SPK={cromagn:'Uomo di Cro-Magnon',lucy:'Lucy',iska:'Iska',brunto:'Brunto Pietraccia',catalhoyuk:'Donna di Çatalhöyük',otzi:'Ötzi',selvaggia:'Selvaggia',ruk:'Ruk',
 enheduanna:'Enheduanna',hammurabi:'Hammurabi',gilgamesh:'Gilgamesh',ishtar:'Ishtar',axotas:'Axotas',eritha:'Eritha',elena:'Elena di Troia',nausicaa:'Nausicaa',ulisse:'Ulisse',
 hiram:'Hiram I',didone:'Didone',tanit:'Tanit',melqart:'Melqart',
 maitreyi:'Maitreyi',ashoka:'Ashoka',wukong:'Sun Wukong',xiwangmu:'Xiwangmu',pericle:'Pericle',aspasia:'Aspasia',eracle:'Eracle',atena:'Atena',
 alessandro:'Alessandro Magno',olimpiade:"Olimpiade d'Epiro",talestri:'Talestri',efestione:'Efestione',cesare:'Giulio Cesare',clelia:'Orazio Coclite',cornelia:'Cornelia',
 sofonisba:'Sofonisba',duro:'Duro di Gergovia',vedovaqing:'Vedova Qing',qin:'Qin Shi Huang',fioccogiada:'Fiocco di Giada',spadavento:'Spada del Vento',
 budai:'Budai, il Monaco Ridente',
 augusto:'Ottaviano Augusto',livia:'Livia Drusilla',titocallido:'Tito Callido',lucilla:'Lucilla',guanyu:'Guan Yu',diaochan:'Diaochan',
 zhangqian:'Zhang Qian',banzhao:'Ban Zhao',elenaflavia:'Elena Flavia Giulia',costantino:'Costantino I',ipazia:'Ipazia',cassiovaro:'Cassio Varo',
 odoacre:'Odoacre',gallaplacidia:'Galla Placidia',artu:'Re Artù',morgana:'Morgana',teodora:'Teodora',giustiniano:'Giustiniano I',crisanto:'Crisanto',teodata:'Teodata',
 dihya:'Dihya «la Kahina»',hassan:"Hassan ibn al-Nu'man",antarah:'Antarah ibn Shaddad',layla:'Layla',dhuoda:'Dhuoda',carlomagno:'Carlo Magno',
 bradamante:'Bradamante',orlando:'Orlando',leif:'Leif Erikson',freydis:'Freydís Eiríksdóttir',lagertha:'Lagertha',ragnar:'Ragnar Lodbrok',
 khwarizmi:'Al-Khwarizmi',fatima:'Fatima al-Fihri',liqingzhao:'Li Qingzhao',bisheng:'Bi Sheng',sherazade:'Sherazade',sindbad:'Sindbad',linchong:'Lin Chong',husanniang:'Hu Sanniang',
 cerulario:'Michele Cerulario',zoe:'Zoe Porfirogenita',teofano:'Teofano',guglielmo:'Guglielmo da Volpiano',saladino:'Saladino',eleonora:"Eleonora d'Aquitania",
 rashid:'Rashid il Silenzioso',sibilla:'Sibilla di Gerusalemme',matilde:'Matilde di Canossa',federico:'Federico Barbarossa',teodolinda:'Teodolinda',smargiasso:'Ser Smargiasso',
 sorghaghtani:'Sorghaghtani Beki',gengiskhan:'Gengis Khan',sohayato:'Sō Hayato',khutulun:'Khutulun',caterina:'Caterina da Siena',boccaccio:'Giovanni Boccaccio',albane:'Albane de Roche',anselmo:'Sire Anselmo',
 leonardo:'Leonardo da Vinci',isabellaeste:"Isabella d'Este",tancredi:'Tancredi Vallombrosa',caterinasforza:'Caterina Sforza',mara:'Mara Branković',maometto:'Maometto II',
 giustiniani:'Giovanni Giustiniani Longo',anna:'Anna Notaras',colombo:'Cristoforo Colombo',isabellacastiglia:'Isabella di Castiglia',ramiro:'Ramiro Lestofante',itzel:'Itzel',
 malinche:'La Malinche',cortes:'Hernán Cortés',nayeli:'Nayeli',kan:'Kan',katharina:'Katharina von Bora',lutero:'Martin Lutero',agnese:'Agnese',faust:'Dottor Faust',
 galileo:'Galileo Galilei',merian:'Maria Sibylla Merian',munchhausen:'Barone di Münchhausen',margaret:'Margaret Cavendish',okuni:'Izumo no Okuni',ieyasu:'Tokugawa Ieyasu',
 hotaru:'Hotaru',musashi:'Miyamoto Musashi',richelieu:'Cardinale Richelieu',cristina:'Cristina di Svezia',simplicius:'Simplicius Simplicissimus',mammapagnotta:'Mamma Pagnotta',
 luigixiv:'Luigi XIV',maintenon:'Madame de Maintenon',dartagnan:"D'Artagnan",milady:'Milady de Winter',voltaire:'Voltaire',emilie:'Émilie du Châtelet',
 gulliver:'Lemuel Gulliver',reginabrobdingnag:'Regina di Brobdingnag',orfeo:'Orfeo, Custode della Valle',talia:'Talia, Custode della Valle',
 elizabethfry:'Elizabeth Fry',watt:'James Watt',elizabethlavenza:'Elizabeth Lavenza',victor:'Victor Frankenstein',washington:'George Washington',abigail:'Abigail Adams',
 ichabod:'Ichabod Crane',katrina:'Katrina Van Tassel',olympe:'Olympe de Gouges',napoleone:'Napoleone Bonaparte',aurore:'Aurore de Valmont',dantes:'Edmond Dantès',
 cristinabelgiojoso:'Cristina di Belgiojoso',metternich:'Klemens von Metternich',jeanvaljean:'Jean Valjean',javert:'Javert',cavour:'Camillo Benso di Cavour',anita:'Anita Garibaldi',
 rosalia:'Rosalia',principe:'Principe di Montefalco',
 harriet:'Harriet Tubman',ferrocatene:'Gen. Cornelius Ferrocatene',cole:'Cole Harlan',rosamunda:'Rosamunda Delacroix',curie:'Marie Curie',edison:'Thomas Edison',
 nemo:'Capitano Nemo',mina:'Mina Harker',wilson:'Woodrow Wilson',kaiserbaffobronzo:'Kaiser Baffobronzo',ida:'Ida Croce',hans:'Hans Lindner',
 kollontaj:'Aleksandra Kollontaj',lenin:'Vladimir Lenin',vera:'Vera Snežnaja',rasputin:'Rasputin',arendt:'Hannah Arendt',grandeoratore:'Il Grande Oratore',
 jackcalloway:'Prof. Jack Calloway',rita:'Rita Malloy',
 nancywake:'Nancy Wake',churchill:'Winston Churchill',margot:'Agente Margot Laine',tomvaliant:'Tom Valiant',kennedy:'John F. Kennedy',cajka:'Comandante Čajka',
 rexvalentine:'Agente Rex Valentine',amarasol:'Amara Sol',gandhi:'Mahatma Gandhi',indiragandhi:'Indira Gandhi',nia:'Nia',ravianand:'Ravi Anand',
 gorbaciov:'Michail Gorbačëv',rautenmutti:'Kanzlerin Rautenmutti',ilse:'Ilse Frost',lukasbrandt:'Lukas Brandt',malika:'Malika Pennadoro',timragnatela:'Sir Tim Ragnatela',
 zero:'Zero',hex:'Hex',teodoro:'Teodoro, il Collezionista'};
const RECLUTE_TXT=`cromagn;3;volley;Dardi del branco;firstcrit
iska;4;smoke;Polvere di brace;stun
catalhoyuk;2;heal;Pane del villaggio;regen
selvaggia;1;aura;Furia selvaggia;lowhp
enheduanna;2;tide;Inno alla luna;bias
gilgamesh;1;legion;Colpo di Uruk;atkbuf
axotas;4;charm;Salto del toro;stun
nausicaa;2;tide;Onda dei Feaci;bias
hiram;4;paint;Oro di Tiro;bias
tanit;2;hack;Marea di Tanit;clean
maitreyi;2;heal;Dialogo dell'anima;regen
wukong;4;charm;Settantadue trasformazioni;stun
pericle;1;guard;Lunghe mura;def
eracle;1;aura;Dodicesima fatica;lowhp
alessandro;1;exec;Carica di Gaugamela;atkbuf
talestri;3;volley;Frecce delle Amazzoni;firstcrit
clelia;1;exec;Il ponte Sublicio;atkbuf
sofonisba;4;smoke;Coppa di Cirta;stun
vedovaqing;4;paint;Vele di cinabro;bias
fioccogiada;3;barrage;Tempesta di neve;firstcrit
augusto;1;legion;Colpo dell'Imperatore;atkbuf
titocallido;1;exec;Furia dell'arena;lowhp
guanyu;1;legion;Lama della luna verde;atkbuf
zhangqian;3;arrows;Via della Seta;multi
elenaflavia;2;heal;Pellegrinaggio;regen
ipazia;2;hack;Teorema di Alessandria;clean
odoacre;1;exec;Fine dell'Impero;def
artu;1;legion;Spada della roccia;atkbuf
teodora;4;charm;Porpora imperiale;stun
crisanto;2;tide;Mosaico d'acqua;bias
dihya;1;aura;Ultima resistenza;lowhp
antarah;3;volley;Versi e frecce;firstcrit
dhuoda;2;heal;Manuale per il figlio;regen
bradamante;1;guard;Lancia d'oro;def
leif;3;barrage;Rotta di Vinland;multi
lagertha;1;guard;Muro di scudi;def
khwarizmi;2;hack;Algoritmo;clean
liqingzhao;3;arrows;Poesia della pioggia;multi
sherazade;2;hack;Mille e una notte;clean
linchong;3;volley;Lancia della palude;firstcrit
cerulario;2;heal;Liturgia di Santa Sofia;regen
teofano;2;tide;Inchiostro proibito;bias
saladino;1;legion;Spada di Hattin;atkbuf
rashid;4;smoke;Il Silenzioso;stun
matilde;1;guard;Rocca di Canossa;def
teodolinda;2;heal;Corona ferrea;regen
sorghaghtani;3;volley;Frecce dell'Orda;multi
sohayato;3;volley;Vento divino;firstcrit
caterina;2;heal;Lettere di fuoco;regen
albane;3;arrows;Fionda di Roche;firstcrit
leonardo;3;barrage;Macchine da guerra;multi
tancredi;3;arrows;Balestra a ripetizione;multi
mara;4;charm;Diplomazia serba;stun
giustiniani;1;guard;Ultime mura;def
colombo;3;volley;Terra in vista;firstcrit
ramiro;4;paint;Oro falso;bias
malinche;4;charm;Lingua di due mondi;stun
nayeli;3;arrows;Raggio del sole;multi
katharina;1;guard;Tesi sulla porta;def
agnese;2;heal;Erbe di Benevento;regen
galileo;3;barrage;Eppur si muove;multi
munchhausen;3;volley;Palla di cannone;firstcrit
okuni;4;charm;Danza kabuki;stun
richelieu;4;smoke;Ragion di Stato;stun
simplicius;4;smoke;Fortuna del picaro;firstcrit
luigixiv;1;aura;Lo Stato sono io;atkbuf
dartagnan;1;legion;Uno per tutti;lowhp
voltaire;4;paint;Candido sarcasmo;bias
gulliver;3;arrows;Gigante tra i lillipuziani;multi
elizabethfry;2;heal;Riforma delle carceri;regen
elizabethlavenza;2;heal;Ombre di Ginevra;regen
washington;1;guard;Traversata del Delaware;def
ichabod;4;smoke;Fuga da Sleepy Hollow;stun
olympe;4;smoke;Diritti della cittadina;firstcrit
aurore;3;barrage;Carabina incantata;firstcrit
cristinabelgiojoso;3;volley;Fucile dei moti;firstcrit
jeanvaljean;1;aura;Forza del forzato;lowhp
cavour;4;paint;Il Tessitore;bias
rosalia;4;charm;Ballo di palazzo;stun
harriet;3;volley;Stella polare;firstcrit
cole;3;barrage;Sei colpi;multi
curie;2;tide;Radiazione;bias
nemo;1;exec;Rostro del Nautilus;def
wilson;1;guard;Quattordici punti;def
ida;2;heal;Corsia da campo;regen
kollontaj;1;exec;Assalto rosso;lowhp
vera;2;heal;Treno ospedale;regen
arendt;2;tide;Vita activa;bias
jackcalloway;4;paint;Idolo d'oro;bias
nancywake;4;smoke;Topo bianco;stun
margot;4;charm;Agente doppio;stun
kennedy;3;volley;Nuova frontiera;firstcrit
rexvalentine;3;barrage;Gadget atomico;multi
gandhi;2;heal;Marcia del sale;regen
nia;2;hack;Farfalle gialle;clean
gorbaciov;4;charm;Glasnost;stun
ilse;4;smoke;Colpo dal tetto;stun
malika;2;hack;Penna d'oro;clean
zero;3;barrage;Codice zero;multi`;
/* testi delle abilità (i valori sono quelli programmati in battle.js) */
const RC_SK={exec:['Colpisce tutti i nemici con ATK ×4.',5],legion:['Colpisce il bersaglio con ATK ×6.',5],aura:['ATK ×8 sul bersaglio; costa il 10% degli HP della squadra.',5],
 guard:['Per i prossimi 2 attacchi nemici la squadra subisce metà danni.',4],heal:['Ripristina il 20% degli HP massimi della squadra.',4],tide:['6 gemme diventano blu.',4],
 hack:['Ripulisce la board da blocchi, sigilli e bombe; crea 2 blocchi abilità.',5],arrows:['Trasforma 3 gemme in blocchi Freccia.',5],volley:['5 colpi da ATK ×1,5 su nemici a caso.',4],
 barrage:['3 raffiche su tutti i nemici da ATK ×2.',5],paint:['Fino a 5 gemme del colore più diffuso diventano gialle.',3],charm:['Tutti i nemici ritardano il prossimo attacco di 2 turni.',5],
 smoke:['Colpisce tutti i nemici con ATK ×3; la squadra recupera il 10% di HP.',5]};
const RC_PS={atkbuf:'Passiva: +10% ATK a tutta la squadra.',lowhp:'Passiva: sotto il 30% di HP la sua ATK aumenta del 50%.',def:'Passiva: la squadra subisce il 10% di danni in meno.',
 regen:'Passiva: la squadra recupera il 3% degli HP massimi ogni turno.',clean:'Passiva: a ogni turno libera una gemma bloccata, ardente o murata.',
 firstcrit:'Passiva: il primo colpo di ogni ondata infligge danno doppio.',multi:'Passiva: i suoi attacchi colpiscono due volte (il secondo colpo al 40%).',
 stun:'Passiva: ogni attacco ha il 15% di probabilità di ritardare il nemico colpito.',bias:'Passiva: dalla board cadono più gemme del suo colore.'};
const RC_EL={1:'fire',2:'water',3:'earth',4:'light'};
/* segnaposto: medaglione con l'iniziale nel colore della classe (carta 480×720, chibi 240×300) */
function rcPh(name,cls,W,H,card){try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),col=CLSC[cls],r=Math.min(W,H)*.36;
 if(card){x.fillStyle='#1c1238';x.fillRect(0,0,W,H)}
 x.beginPath();x.arc(W/2,H*.45,r,0,7);x.fillStyle=col;x.fill();x.lineWidth=r*.08;x.strokeStyle='#ffe7a8';x.stroke();
 x.fillStyle='#fff';x.font=`900 ${r*1.1}px Nunito,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(name.replace(/^(Prof\.|Agente|Re|Capitano) /,'')[0],W/2,H*.47);
 if(card){x.font=`700 ${W*.075}px Nunito,sans-serif`;x.fillText(name,W/2,H*.86,W*.9)}return c.toDataURL('image/png')}catch(_){return''}}
/* reclute con la grafica vera: chibi di battaglia spr_rc_<id>.webp, carta hero_<id>Card.jpg, ritratto pt_<id>.jpg
   sup:1 → Mossa Suprema con scena sup_<id>.jpg (effetto in supreme.js), v1:1 → Variante 1 con v1_<id>Card.jpg e spr_rc_<id>_v1.webp */
const RC_ART={cromagn:{chibi:1,card:1,sup:1,v1:1},iska:{chibi:1,card:1,sup:1,v1:1},catalhoyuk:{chibi:1,card:1,sup:1,v1:1},selvaggia:{chibi:1,card:1,sup:1,v1:1},enheduanna:{chibi:1,card:1,sup:1,v1:1},gilgamesh:{chibi:1,card:1,sup:1,v1:1},axotas:{chibi:1,card:1,sup:1,v1:1},nausicaa:{chibi:1,card:1,sup:1,v1:1},hiram:{chibi:1,card:1,sup:1,v1:1},tanit:{chibi:1,card:1,sup:1,v1:1}};
const RECLUTE=[];
RECLUTE_TXT.trim().split('\n').forEach(l=>{const[rid,cs,sk,skn,ps]=l.split(';'),cls=+cs,j=EPOCHE.findIndex(E=>E.rec&&E.rec.id===rid);if(j<0)return;const c=4+j,E=EPOCHE[j],id=HERO[rid]?rid+'2':rid;
 const r=c<=33?2:c<=69?3:4,name=EP_SPK[rid]||rid;
  const lines=[];E.lv.forEach(L=>['pre','post'].forEach(k=>(L[k]||[]).forEach(x=>{if(x[0]===rid&&x[1].length>=20&&x[1].length<=110&&!x[2])lines.push(x[1])})));
 const q=lines.length>=3?[lines[0],lines[Math.floor(lines.length/2)],lines[lines.length-1]]:lines.length?lines:['Eccomi.'];
 const h={id,rid,name,el:RC_EL[cls],cls,key:KEYS[r],r,chibi:'rc_'+id+'Chibi',card:'rc_'+id+'Card',ch:c,need:0,rc:1,
  sk:{id:sk,n:skn,d:RC_SK[sk][0],cd:RC_SK[sk][1]},ps:{id:ps,d:RC_PS[ps],...(ps==='bias'?{el:RC_EL[cls]}:{})},bio:E.rec.join||'',q};
 if(!RC_ART[id]&&ARTF.has('spr_rc_'+id+'.webp'))RC_ART[id]={chibi:1,card:+ARTF.has('hero_'+id+'Card.jpg'),sup:+ARTF.has('sup_'+id+'.jpg'),v1:+(ARTF.has('v1_'+id+'Card.jpg')&&ARTF.has('spr_rc_'+id+'_v1.webp'))};/* recluta caricata a mano */
 A[h.chibi]=RC_ART[id]&&RC_ART[id].chibi?'img/spr_rc_'+id+'.webp':rcPh(name,cls,240,300);A[h.card]=RC_ART[id]&&RC_ART[id].card?'img/hero_'+id+'Card.jpg':rcPh(name,cls,480,720,1);HEROES.push(h);HERO[id]=h;RECLUTE.push(id)});
