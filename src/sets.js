/* ---- SET DEI CAPITOLI DELLA STORIA (capitoli 4-104: epoche, filler, Vespero) ----
   Ogni capitolo ha 4 set completi, uno per classe (Guerriero rosso, Mago blu, Arciere verde, Ladro giallo).
   Un set = 8 pezzi: 1 arma (della classe del set) + elmo, armatura, guanti, scudo, collana, anello, stivali.
   Rarità per capitolo: un set Comune, uno Raro, uno Epico (super raro), uno Leggendario; la classe che riceve
   ciascuna rarità ruota di capitolo in capitolo, così ogni classe ha lo stesso numero di set per rarità.
   Riga della tabella: capitolo|Guerriero|Mago|Arciere|Ladro, ogni set "nome del set;arma;tipo d'icona".
   La lista per la grafica (design/set-armature.md) si genera da qui con tools/gear/lista_set.py. */
const SETS_TXT=`4|del Cacciatore di mammut;Lancia di selce;blade|della Sciamana delle grotte;Bastone d'osso;staff|del Cacciatore di renne;Propulsore e dardi;bow|del Lupo grigio;Lama d'ossidiana;dagger
5|del Domatore di triceratopi;Clava a zanna;mace|della Veggente del vulcano;Sfera d'ambra;orb|del Cavaliere di pterodattilo;Arco a tendine;bow|del Raptor;Artigli di raptor;dagger
6|del Guardiano del villaggio;Ascia levigata;mace|della Madre del grano;Bastone di spighe;staff|del Pastore errante;Fionda di lana;bow|del Ladro di sementi;Falcetto di selce;dagger
7|della Custode del santuario;Labrys d'oro;mace|della Dea Madre;Sfera di luna;orb|della Cacciatrice dell'età dell'oro;Arco di corno;bow|dell'Ombra del bosco sacro;Pugnale lunare;dagger
8|del Soldato di Lagash;Lancia di bronzo;blade|della Sacerdotessa di Ur;Tavoletta della luna;book|dell'Arciere sumero;Arco composito;bow|dello Scriba furtivo;Stilo affilato;dagger
9|di Uruk;Ascia a mezzaluna;mace|dell'Oracolo di Babilonia;Tavole del destino;book|del Carro alato;Balestra a ingranaggi;bow|del Cedro di Humbaba;Lame di cedro;dagger
10|di Micene;Spada a lingua di bue;blade|della Sacerdotessa dei serpenti;Bastone a doppia ascia;staff|del Saltatore di tori;Arco di Creta;bow|del Labirinto;Pugnale d'oro;dagger
11|di Troia;Lancia troiana;blade|della Sibilla;Sfera della profezia;orb|della Cacciatrice di Artemide;Arco d'argento;bow|del Cavallo di legno;Pugnale acheo;dagger
12|di Tiro;Spada di ferro;blade|della Porpora;Sfera di vetro fenicio;orb|del Navigatore fenicio;Arco di cedro;bow|del Mercante di Sidone;Coltello ricurvo;dagger
13|dell'Ammiraglio di Cartagine;Ancora da guerra;mace|di Tanit;Scettro delle maree;staff|della Vedetta del faro;Arpione;bow|del Corsaro del Mare di Mezzo;Stelle di conchiglia;star
14|del Kshatriya;Spada khanda;blade|del Saggio della foresta;Rotolo delle Upanishad;book|dell'Arciere del Gange;Arco di bambù;bow|del Monaco errante;Lama nel bastone;dagger
15|del Generale celeste;Alabarda a mezzaluna;blade|dell'Immortale della nuvola;Ventaglio di piume;orb|dei Dieci Soli;Arco dei dieci soli;bow|della Scimmia di pietra;Aghi di giada;star
16|dell'Oplita ateniese;Dory;blade|della Filosofa dell'Agorà;Pergamena di Atene;book|dello Scita di guardia;Arco scitico;bow|dell'Ostracismo;Coccio affilato;dagger
17|delle Dodici Fatiche;Clava d'olivo;mace|del Coro tragico;Lira dell'oracolo;orb|del Centauro;Arco del centauro;bow|del Messaggero alato;Caduceo affilato;dagger
18|della Falange macedone;Sarissa;blade|della Biblioteca di Alessandria;Codice di papiro;book|dell'Arciere cretese;Arco di corno di capra;bow|del Nodo di Gordio;Lama di Gordio;dagger
19|della Regina delle Amazzoni;Ascia bipenne;mace|del Grifone volante;Sfera del cielo;orb|dell'Amazzone;Arco lunato;bow|dell'Acqua di vita;Pugnale di cristallo;dagger
20|del Legionario;Gladio;blade|dell'Aruspice;Lituo;staff|del Velite;Fionda balearica;bow|della Congiura;Pugio;dagger
21|di Cartagine;Falcata;blade|della Regina di Numidia;Sfera numidica;orb|del Cavaliere numida;Giavellotti numidi;bow|del Veleno di Cirta;Stiletto di Cirta;dagger
22|dell'Esercito di terracotta;Spada di bronzo Qin;blade|dell'Alchimista dell'immortalità;Elisir di cinabro;orb|della Balestra imperiale;Balestra a grilletto;bow|della Vedova del cinabro;Lame di cinabro;dagger
23|del Drago di giada;Guandao di giada;blade|del Coltivatore celeste;Bastone delle nuvole;staff|della Fenice;Arco di fiamma;bow|del Loto nero;Aghi di loto;star
24|del Pretoriano;Spatha;blade|del Pontefice massimo;Scettro d'avorio;staff|della Coorte ausiliaria;Arco ausiliario;bow|dei Vicoli della Suburra;Coltello della Suburra;dagger
25|del Mirmillone;Gladio d'arena;blade|della Sacerdotessa di Nemesi;Sfera di Nemesi;orb|del Sagittario d'arena;Arco d'arena;bow|del Reziario;Tridente corto;dagger
26|del Generale dalla barba lunga;Falce della luna verde;blade|dello Stratega del ventaglio;Ventaglio di piume di gru;orb|della Carovana della seta;Arco della steppa;bow|del Mercante di seta;Lame di seta;dagger
27|del Generale delle frontiere;Alabarda ji;blade|dell'Ambasciatore d'Occidente;Bastone da ambasciatore;staff|dei Cavalli celesti;Arco di Ferghana;bow|della Carta segreta;Taglierino di bambù;dagger
28|del Catafratto;Kontos;blade|della Croce di Elena;Reliquiario;orb|del Limes renano;Arco di frontiera;bow|del Mercato di Nicomedia;Pugnale di Nicomedia;dagger
29|del Serapeo;Mazza del Serapeo;mace|dell'Astrolabio d'Alessandria;Astrolabio;orb|del Faro di Alessandria;Arco del faro;bow|della Biblioteca in fiamme;Lama di brace;dagger
30|del Federato;Spatha germanica;blade|dell'Ultimo Augure;Libro sibillino;book|dell'Arciere unno;Arco unno;bow|del Saccheggio;Asce da lancio;star
31|della Tavola Rotonda;Spada della roccia;blade|del Mago di Avalon;Bastone di quercia sacra;staff|della Foresta di Broceliande;Arco di tasso;bow|della Dama del Lago;Pugnale d'acqua;dagger
32|della Guardia scolaria;Spada bizantina;blade|dell'Imperatrice del Codice;Codice di Giustiniano;book|del Catafratto arciere;Arco bizantino;bow|dell'Ippodromo;Lame dei Verdi;dagger
33|del Fuoco greco;Sifone di fuoco greco;mace|del Mosaico vivente;Sfera d'oro bizantina;orb|del Leone meccanico;Balestra automatica;bow|dell'Eunuco di palazzo;Stiletto d'avorio;dagger
34|della Kahina;Scimitarra berbera;blade|del Calligrafo;Codice miniato;book|del Deserto;Arco dei beduini;bow|del Carovaniere;Jambiya;dagger
35|del Poeta guerriero;Sciabola del poeta;blade|dello Jinn;Lampada dello jinn;orb|del Falco del deserto;Arco del falco;bow|della Duna che cammina;Lame di sabbia;dagger
36|del Paladino franco;Spada franca;blade|della Scuola Palatina;Salterio miniato;book|della Marca di frontiera;Arco di Aquisgrana;bow|dello Scrittorio;Temperino del copista;dagger
37|di Roncisvalle;Spada di Roncisvalle;blade|del Mago Atlante;Grimorio di Atlante;book|dell'Ippogrifo;Arco dell'ippogrifo;bow|del Saraceno furtivo;Pugnale saraceno;dagger
38|dello Jarl;Ascia danese;mace|della Völva;Bastone runico;staff|del Navigatore di Vinland;Arco di tasso norreno;bow|del Razziatore;Seax;dagger
39|della Valchiria;Lancia del Valhalla;blade|dei Corvi di Odino;Rune di frassino;orb|di Skadi;Arco di ghiaccio;bow|del Serpente del mondo;Zanne di serpente;dagger
40|della Guardia di Baghdad;Scimitarra di Damasco;blade|della Casa della Saggezza;Tavole dell'algebra;book|dell'Osservatorio;Balestra di Baghdad;bow|del Bazar di Baghdad;Pugnale damascato;dagger
41|della Guardia imperiale Song;Dao;blade|della Poetessa;Pennello di giada;staff|della Polvere nera;Frecce di fuoco;bow|del Mercato di Kaifeng;Coltelli da lancio;star
42|del Sultano;Scimitarra d'oro;blade|della Narratrice;Lampada delle storie;orb|del Tappeto volante;Arco di Bassora;bow|dei Quaranta ladroni;Pugnale dei ladroni;dagger
43|di Liangshan;Lancia a serpente;blade|dello Stratega della palude;Ventaglio di bambù;orb|dei Centootto;Arco dei briganti;bow|del Topo delle tegole;Freccette di ferro;star
44|del Varangiano;Ascia varangiana;mace|del Patriarca;Incensiere d'oro;orb|di Santa Sofia;Arco del patriarca;bow|della Scomunica;Sigillo affilato;dagger
45|del Monaco guerriero;Bastone ferrato;mace|del Manoscritto proibito;Codice avvelenato;book|del Campanile;Arco del campanile;bow|dell'Abate in nero;Coltello del refettorio;dagger
46|del Crociato;Spada crociata;blade|di Gerusalemme;Rosario di luce;orb|del Mamelucco;Arco mamelucco;bow|dell'Assedio di Acri;Lame di Acri;dagger
47|del Templare;Spada del Tempio;blade|del Graal nascosto;Calice d'argento;orb|della Rocca di Alamut;Balestra di Alamut;bow|del Vecchio della Montagna;Pugnale del Vecchio;dagger
48|del Carroccio;Spada comunale;blade|della Gran Contessa;Bastone pastorale;staff|del Balestriere genovese;Balestra genovese;bow|della Serenissima;Stiletto veneziano;dagger
49|della Regina longobarda;Spada di Monza;blade|del Giullare;Sfera da giocoliere;orb|del Palio;Arco del palio;bow|del Cantastorie;Coltelli da giocoliere;star
50|del Khan;Sciabola della steppa;blade|della Madre dei Khan;Bastone dello sciamano;staff|dell'Orda;Arco mongolo;bow|del Messaggero della steppa;Lame da lancio;star
51|di Tsushima;Tachi;blade|di Xanadu;Sfera della cupola;orb|del Vento divino;Yumi della tempesta;bow|del Palazzo di bambù;Tantō;dagger
52|della Compagnia di ventura;Mazza ferrata;mace|della Mistica di Siena;Breviario;book|del Medico della peste;Balestra del lazzaretto;bow|del Becchino;Falcetto del becchino;dagger
53|della Danza macabra;Falce macabra;blade|della Badessa nera;Lanterna dei morti;orb|del Cacciatore di topi;Balestra a dardi d'argento;bow|del Mantello di corvo;Artigli di corvo;dagger
54|del Condottiero;Spada del condottiero;blade|della Bottega;Codice di macchine;book|del Balestriere fiorentino;Balestra a manovella;bow|della Congiura dei Pazzi;Stiletto dei Pazzi;dagger
55|dell'Automa da guerra;Martello a molla;mace|dell'Ornitottero;Sfera a ingranaggi;orb|dell'Arciere a orologeria;Balestra a ripetizione;bow|della Maschera d'ottone;Lame a scatto;dagger
56|dell'Ultimo Basileus;Spada di porpora;blade|della Principessa serba;Icona d'oro;orb|delle Mura di Teodosio;Arco delle mura;bow|della Cisterna;Pugnale della cisterna;dagger
57|del Giannizzero;Yatağan;blade|del Derviscio;Sfera del derviscio;orb|dei Difensori genovesi;Balestra della catena;bow|del Corno d'Oro;Lame della catena;dagger
58|del Capitano di caravella;Spada di Toledo;blade|del Cartografo;Mappamondo;orb|della Vedetta di coffa;Balestra di bordo;bow|del Mozzo clandestino;Coltello da marinaio;dagger
59|del Conquistador dorato;Spada dorata;blade|del Lago Guatavita;Sfera d'oro muisca;orb|della Giungla;Cerbottana;bow|del Lestofante;Pugnale del truffatore;dagger
60|del Guerriero giaguaro;Macuahuitl;mace|dell'Interprete;Codice azteco;book|del Guerriero aquila;Atlatl;bow|di Tenochtitlan;Lame d'ossidiana;dagger
61|del Figlio del sole;Mazza a stella;mace|della Sacerdotessa del sole;Quipu magico;book|delle Ande;Fionda andina;bow|del Condor;Tumi;dagger
62|del Lanzichenecco;Spadone a due mani;blade|della Monaca fuggitiva;Bibbia a stampa;book|dell'Archibugiere;Archibugio a miccia;bow|della Stamperia;Taglierino da tipografo;dagger
63|del Cacciatore di streghe;Spada dell'inquisitore;blade|della Strega del bosco;Sfera di erbe;orb|del Bosco di Benevento;Arco di noce;bow|della Notte delle streghe;Spilloni da strega;star
64|della Guardia medicea;Spada medicea;blade|del Cannocchiale;Cannocchiale;orb|del Piano inclinato;Balestra a pendolo;bow|dell'Indice;Penna d'oca affilata;dagger
65|della Palla di cannone;Cannone a mano;mace|dell'Orrery;Planetario tascabile;orb|della Luna;Arco lunare;bow|del Barone bugiardo;Coltello del barone;dagger
66|del Samurai;Katana;blade|del Kabuki;Ventaglio del kabuki;orb|del Kyūdō;Yumi;bow|del Ninja di Iga;Shuriken;star
67|dell'Oni;Kanabō;mace|della Kitsune;Sfera di volpe;orb|del Tengu;Arco del tengu;bow|del Kappa;Kunai;dagger
68|del Corazziere;Spada da cavalleria;blade|dell'Eminenza rossa;Breviario del cardinale;book|del Moschettiere svedese;Moschetto;bow|della Ragion di Stato;Pugnale del sicario;dagger
69|del Soldato di ventura;Alabarda;blade|dell'Eremita;Bastone dell'eremita;staff|del Cacciatore di Soest;Archibugio a ruota;bow|del Picaro;Coltello del picaro;dagger
70|della Guardia svizzera;Spada di corte;blade|del Re Sole;Scettro solare;staff|della Caccia reale;Fucile da caccia reale;bow|degli Specchi;Stiletto di Versailles;dagger
71|del Moschettiere;Stocco;blade|della Regina di Francia;Sfera di diamante;orb|della Guardia del Cardinale;Pistola a pietra focaia;bow|di Milady;Pugnale avvelenato;dagger
72|del Granatiere;Sciabola;blade|dell'Enciclopedia;Enciclopedia;book|del Cacciatore di Ferney;Fucile di Ferney;bow|del Pamphlet;Penna satirica;dagger
73|del Gigante di Brobdingnag;Mazza gigante;mace|dell'Isola volante;Sfera di Laputa;orb|di Lilliput;Arco di Lilliput;bow|degli Yahoo;Coltellino da viaggio;dagger
74|della Fonderia;Martello a vapore;mace|della Riformatrice;Registro di Newgate;book|del Telaio meccanico;Balestra a navetta;bow|dello Spazzacamino;Raschietto da camino;dagger
75|della Creatura;Mazza galvanica;mace|della Sposa di Ginevra;Sfera galvanica;orb|del Ghiacciaio artico;Fucile artico;bow|del Castello in rovina;Stiletto gotico;dagger
76|del Continentale;Baionetta;blade|della Dichiarazione;Pergamena della libertà;book|del Minuteman;Fucile Kentucky;bow|del Tè di Boston;Accette da lancio;star
77|del Cavaliere senza testa;Sciabola dell'Assia;blade|del Maestro di Sleepy Hollow;Almanacco stregato;book|del Bosco di Sleepy Hollow;Fucile coloniale;bow|della Zucca;Falcetto da zucca;dagger
78|della Vecchia Guardia;Sciabola napoleonica;blade|dei Diritti della Donna;Dichiarazione della cittadina;book|del Tirailleur;Carabina;bow|della Ghigliottina;Lama della ghigliottina;dagger
79|dei Dragoni di Valmont;Sciabola del drago;blade|dell'Aquila imperiale;Sfera dell'aquila;orb|dell'Ussaro alato;Carabina incantata;bow|della Spia dell'Imperatore;Pugnale del cifrario;dagger
80|del Carbonaro;Sciabola del carbonaro;blade|della Principessa rivoluzionaria;Gazzetta clandestina;book|dei Moti;Fucile dei moti;bow|della Vendita segreta;Pugnale carbonaro;dagger
81|della Barricata;Asta della bandiera;blade|del Vescovo di Digne;Candelabro d'argento;orb|del Monello di Parigi;Fionda di Parigi;bow|delle Fogne di Parigi;Coltello della fogna;dagger
82|della Camicia rossa;Sciabola garibaldina;blade|del Tessitore;Trattato di Plombières;book|del Bersagliere;Carabina da bersagliere;bow|della Spedizione;Pugnale di Calatafimi;dagger
83|del Principe siciliano;Spada da parata;blade|del Ballo di palazzo;Ventaglio di pizzo;orb|della Caccia nobile;Fucile da caccia nobile;bow|della Villa in rovina;Stiletto d'argento;dagger
84|dell'Unione;Sciabola da cavalleria;blade|della Ferrovia sotterranea;Lanterna della fuga;orb|del Tiratore scelto;Fucile Springfield;bow|della Fuga notturna;Coltello Bowie;dagger
85|del Pioniere;Accetta del pioniere;mace|dello Sciamano del canyon;Bastone del canyon;staff|del Pistolero;Revolver d'argento;bow|del Bandito senza volto;Coltello del bandito;dagger
86|dell'Acciaieria;Maglio d'acciaio;mace|del Radio;Sfera di radio;orb|dell'Esposizione universale;Carabina elettrica;bow|del Gasometro;Coltello del gasometro;dagger
87|del Palombaro;Arpione del palombaro;blade|del Nautilus;Sfera dell'abisso;orb|del Pallone aerostatico;Fucile elettrico;bow|del Giro del mondo;Pugnale del giramondo;dagger
88|della Trincea;Baionetta da trincea;blade|dei Quattordici Punti;Trattato di pace;book|dell'Asso del cielo;Fucile da trincea;bow|della Terra di nessuno;Coltello da trincea;dagger
89|del Corazzato;Pugno idraulico;mace|dello Zeppelin;Sfera a diesel;orb|dell'Ardito;Moschetto a pistoni;bow|della Maschera antigas;Lame dentate;dagger
90|della Guardia rossa;Sciabola cosacca;blade|della Commissaria;Manifesto;book|dell'Incrociatore Aurora;Fucile Mosin;bow|del Palazzo d'Inverno;Coltello dello zar;dagger
91|dell'Orso di ferro;Martello stellato;mace|della Strega della neve;Sfera di ghiaccio;orb|della Steppa bianca;Arco di betulla;bow|della Strega della foresta;Artigli della strega;dagger
92|della Brigata internazionale;Baionetta di Spagna;blade|della Pensatrice esule;Taccuino dell'esule;book|della Resistenza;Fucile della resistenza;bow|del Visto falso;Taglierino del falsario;dagger
93|dell'Esploratore;Machete;blade|dell'Idolo d'oro;Idolo d'oro;orb|del Pilota d'idrovolante;Pistola da segnalazione;bow|del Tempio perduto;Coltello del tempio;dagger
94|del Commando;Machete da giungla;blade|della Radio clandestina;Radio da campo;orb|del Cecchino;Fucile da cecchino;bow|del Topo bianco;Pugnale della resistenza;dagger
95|dell'Esoscheletro;Pugno corazzato;mace|dell'Occultista;Tomo occulto;book|della Contraerea;Fucile a raggi;bow|dell'Agente doppio;Penna pugnale;dagger
96|della Cortina di ferro;Manganello d'acciaio;mace|della Corsa allo spazio;Sfera orbitale;orb|di Berlino Ovest;Fucile di precisione;bow|del Telefono rosso;Coltello a scatto;dagger
97|dell'Atomo;Martello atomico;mace|del Laboratorio segreto;Sfera all'uranio;orb|del Raggio della morte;Pistola a raggi;bow|della Spia in smoking;Lama nell'ombrello;dagger
98|della Marcia del sale;Lathi;mace|dell'Arcolaio;Arcolaio;orb|della Liberazione;Fucile della liberazione;bow|della Casbah;Pugnale della Casbah;dagger
99|della Piantagione;Machete fiorito;blade|della Nonna veggente;Sfera di fiori;orb|delle Mangrovie;Arco di mangrovia;bow|del Circo ambulante;Coltelli del circo;star
100|del Checkpoint;Piccone del Muro;mace|della Glasnost;Dossier aperto;book|della Torretta;Fucile della torretta;bow|del Tunnel;Coltello del tunnel;dagger
101|dell'Ispettore in impermeabile;Manganello noir;mace|della Cantante del cabaret;Sfera di fumo;orb|del Tetto bagnato;Pistola col silenziatore;bow|della Donna di ghiaccio;Stiletto di ghiaccio;dagger
102|del Server;Spada in fibra ottica;blade|dell'Algoritmo;Tablet arcano;book|del Drone;Fucile a impulsi;bow|dell'Hacker;Chiavetta affilata;dagger
103|del Samurai cromato;Katana termica;blade|della Simulazione;Sfera olografica;orb|del Cecchino al neon;Fucile a rotaia;bow|del Netrunner;Lame monofilo;dagger
104|del Vespero;Spada del tramonto;blade|della Teca infranta;Sfera dell'ultima luce;orb|dell'Ultima stella;Arco della sera;bow|dell'Ombra del Collezionista;Pugnale del crepuscolo;dagger`;
/* pezzi per classe, nell'ordine degli slot dopo l'arma: elmo, armatura, guanti, scudo, collana, anello, stivali */
const SET_PIECES={1:['Elmo','Corazza','Manopole','Scudo','Medaglione','Sigillo','Schinieri'],
 2:['Diadema','Veste','Guanti','Egida','Amuleto','Anello','Calzari'],
 3:['Elmetto','Casacca','Bracciali','Rotella','Collana','Anello','Stivali'],
 4:['Cappuccio','Giubba','Guanti','Brocchiere','Ciondolo','Anello','Stivali']};
/* rarità: indice 0-3 → grado (Comune 1, Raro 3, Epico 4, Leggendario 5) e moltiplicatore di statistiche e prezzo */
const SET_TIER=[{g:1,n:'Comune',m:1,p:1},{g:3,n:'Raro',m:1.3,p:3},{g:4,n:'Epico',m:1.6,p:6},{g:5,n:'Leggendario',m:1.95,p:12}];
const setTierOf=(c,cls)=>(cls-1+c-4)%4;
const SETS={};
SETS_TXT.trim().split('\n').forEach(l=>{const p=l.split('|'),c=+p[0];p.slice(1).forEach((x,j)=>{const[n,wn,wk]=x.split(';'),cls=j+1,t=setTierOf(c,cls),T=SET_TIER[t],key='c'+c+'-'+cls,we=3+8*(c-4)/100;
 SETS[key]={key,c,cls,t,n,wn,wk};
 GSET_SLOTS.slice(3).forEach((sl,i)=>{const wp=i===0,k=wp?wk:sl,P=pwSet(c),atk=wp?Math.round(P.a*T.m):sl==='gloves'?Math.round(P.a*T.m*.15):0,hp=wp?0:Math.round(P.h*T.m*GHPF[sl]/10)*10;
  ITEMS.push({id:20000+c*40+j*10+i,g:T.g,cls,atk,hp,price:Math.round(pwGold(c)*(wp?2:1)*[1,2.5,5,10][t]/100)*100/* prezzo in Bottega: multipli dell'oro di un livello del capitolo */,n:(wp?wn:SET_PIECES[cls][i-1])+' '+n,k,c,set:key,rare:t?1:0})})})});
