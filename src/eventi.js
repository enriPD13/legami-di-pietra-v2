/* ================= EVENTI BONUS A TEMA =================
   Il pulsante «Eventi» della lobby (al posto di Gilda) apre l'elenco degli eventi a tempo.
   Primo evento: «Natale al Polo Nord», ogni anno dal 1° dicembre al 31 gennaio (prima edizione: fino al 31/01/2027).
   - Capitolo speciale di 12 livelli, aperto a tutti, energia normale, tre difficoltà (Facile, Intermedio, Difficile):
     i nemici di ogni difficoltà corrispondono a un tratto della storia (modello PW), come nella Porta degli Inferi.
   - Storia a sé: un falso Babbo Natale (il Krampus travestito) regala solo carbone. Livello 6: il Re dei Topi e l'arrivo
     della Befana, che si unisce alla squadra (recluta esclusiva). Livello 12: il falso Babbo Natale; poi appare quello vero.
   - Premi a parte: Fiocchi di neve (valuta dell'evento) → Negozio natalizio; barra dei premi a soglia; Buste natalizie
     con probabilità dichiarate; premio garantito a ogni vittoria sui due boss.
   - Speciali a tema: set natalizio per le 4 classi (cresce con la storia), costumi natalizi delle 4 eroine iniziali
     (+5% Attacco e Vita mentre lo indossano), gemme innevate nei livelli dell'evento, neve e luci nella lobby.
   - Alla fine dell'evento livelli, negozio e buste si chiudono; tutto ciò che si è ottenuto resta. Torna ogni dicembre:
     barra e limiti del negozio ripartono, Fiocchi, buste e oggetti restano.
   Immagini: file con prefisso xm_ (vedi design/prompt-natale.md); finché mancano si usa la grafica provvisoria. */

/* ---- calendario ---- */
const xmActive=()=>window.__XMAS!=null?!!window.__XMAS:(()=>{const m=new Date().getMonth();return m===11||m===0})();
const xmSeason=()=>{const d=new Date();return d.getMonth()===0?d.getFullYear()-1:d.getFullYear()};
const xmEnd=()=>new Date(xmSeason()+1,0,31,23,59,59);
const xmDays=()=>Math.max(0,Math.ceil((xmEnd()-Date.now())/864e5));
const xmEndTxt=()=>{const d=xmDays();return d<=1?'finisce oggi':'finisce tra '+d+' giorni (31/01)'};
function xmS(){S.ev=S.ev||{};let X=S.ev.natale;if(!X)X=S.ev.natale={fio:0,tk:0,skin:{},on:{},got:{}};X.skin=X.skin||{};X.on=X.on||{};X.got=X.got||{};
 const s=xmSeason();if(X.season!==s){X.season=s;X.bar=0;X.barGot={};X.shop={}}return X}
const XM_D=[{n:'Facile',x0:3,x1:12,c:'#39d06a',f:8},{n:'Intermedio',x0:18,x1:42,c:'#ffb21a',f:16},{n:'Difficile',x0:45,x1:90,c:'#ff3a5a',f:28}];
const xmDsel=()=>Math.max(0,Math.min(2,(S.ev&&S.ev.natale&&S.ev.natale.d)|0));
const xmArt=f=>ARTF.has(f);

/* ---- nemici: grafica dedicata se caricata (spr_xm_*), altrimenti provvisoria ---- */
const XM_EN=[['xm_0','Pupazzo di neve furioso','mudN',0,0],['xm_1','Soldatino schiaccianoci','roma_3',0,0],['xm_2','Omino di pan di zenzero','goblinS',1,0],
 ['xm_3','Renna stregata','egitto_1',1,0],['xm_m','Re dei Topi','orc2',0,1],['xm_b','Babbo Natale','heroes_b',0,1]];
XM_EN.forEach(([k,n,ph,el,bo])=>{const art=xmArt('spr_'+k+'.webp');EN[k]={n,img:art?k:ph,col:bo?'#ff8a5a':'#ffd27a',...(el?{elite:1}:{}),...(bo?{boss:1}:{}),...(xmArt('ill_'+k+'.jpg')?{ill:k}:{})};
 const im=EN[k].img;if(!IMG[im]){IMG[im]=new Image();IMG[im].dataset.src='img/spr_'+im+'.webp'}
 if(art&&xmArt('spr_'+k+'_v.webp')){EN[k+'v']={...EN[k],n:n+(bo?'':' alfa'),img:k+'_v',...(xmArt('ill_'+k+'_v.jpg')?{ill:k+'_v'}:{}),alfa:1};IMG[k+'_v']=new Image();IMG[k+'_v'].dataset.src='img/spr_'+k+'_v.webp'}});

/* ---- personaggi dei dialoghi ---- */
const xmPt=(k,n,ph,col,img)=>{SPK[k]=xmArt(img+'.jpg')?{n,img,side:'r'}:{n,ph,col,side:'r'}};
xmPt('pinolo','Elfo Pinolo','P','#2e8b57','pt_xm_pinolo');xmPt('befana','Befana','B','#2a7ab8','pt_befana');
xmPt('xfalso','Babbo Natale','B','#c0392b','pt_xm_b');xmPt('krampus','Krampus','K','#5a2a1a','pt_xm_krampus');xmPt('babbo','Babbo Natale (quello vero)','B','#e74c3c','pt_xm_babbo');

/* ---- la Befana: recluta esclusiva (Mago, blu), si unisce al livello 6 ---- */
const XM_BEF={id:'befana',name:'Befana',el:'water',cls:2,key:KEYS[3],r:3,chibi:'befanaChibi',card:'befanaCard',ch:'XN0',need:0,ev:'natale',join:'-',
 sk:{id:'barrage',n:'Pioggia di carbone',d:RC_SK.barrage[0],cd:RC_SK.barrage[1]},ps:{id:'clean',d:'Passiva «Colpo di scopa»: '+RC_PS.clean.replace('Passiva: ','')},
 bio:'Vola su una scopa dal 6 gennaio di un secolo che non ricorda più. Porta dolci ai buoni e carbone (di zucchero) ai cattivi, e non sopporta chi le ruba il mestiere.',
 q:['Il carbone si regala con un po\' di zucchero sopra.','Questa scopa ha fatto più camini di voi.','Calze appese? Vediamo chi se le merita.']};
HEROES.push(XM_BEF);HERO.befana=XM_BEF;
A.befanaChibi=xmArt('spr_rc_befana.webp')?'img/spr_rc_befana.webp':rcPh('Befana',2,240,300);A.befanaCard=xmArt('hero_befanaCard.jpg')?'img/hero_befanaCard.jpg':rcPh('Befana',2,480,720,1);
if(!S.heroes.befana)S.heroes.befana={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
addCard({id:'h:befana',t:'hero',r:5,n:'Befana',hero:'befana',img:A.befanaCard,pack:[],cat:'hero'});

/* ---- set natalizio: 4 classi, 8 pezzi, Leggendario; le statistiche seguono il punto della storia raggiunto ---- */
const XM_SET={1:['dello Schiaccianoci','Sciabola','blade'],2:['della Stella Cometa','Palla di neve','orb'],
 3:['della Renna Polare','Arco di vischio','bow'],4:["dell'Elfo Furtivo",'Pugnale di zucchero','dagger']};
const XM_WAB={1:{n:'Carica dei soldatini',t:'a',fx:'nova',cd:3,v:2.4,d:"infligge al bersaglio il 240% dell'ATK del portatore"},
 2:{n:'Bufera gentile',t:'a',fx:'heal',cd:4,v:.15,d:'cura il 15% della vita della squadra'},
 3:{n:'Pioggia di stelle cadenti',t:'a',fx:'volley',cd:4,v:1.4,d:"colpisce tutti i nemici con il 140% dell'ATK del portatore"},
 4:{n:'Sorpresa nella calza',t:'p',fx:'execute',v:.45,d:'+45% di danni ai nemici sotto il 30% di vita'}};
const XM_SAB={1:{n:'Marcia di Natale',t:'p',fx:'guard',v:.15,d:'la squadra subisce il 15% di danni in meno'},
 2:{n:'Neve che cura',t:'p',fx:'regen',v:.03,d:'la squadra recupera il 3% della vita a fine turno'},
 3:{n:'Slitta lanciata',t:'a',fx:'volley',cd:4,v:1.8,d:"colpisce tutti i nemici con il 180% dell'ATK del portatore"},
 4:{n:'Regalo esplosivo',t:'p',fx:'deadly',v:2.5,d:'i colpi critici del portatore fanno ×2,5 invece di ×1,5'}};
/* dic 2026 (riequilibrio): gli oggetti di evento seguono il capitolo raggiunto (prima +6) e valgono quanto un Leggendario della storia (EVSM; il loro vantaggio è il potere del set); rango massimo SR (EVRK) */
const XM_C0=(()=>{let r=3;try{r=hellRef()||3}catch(e){}return Math.min(104,Math.max(8,r))})(),EVSM=1.95,EVRK=3;
const XM_ITEMS=[];
Object.entries(XM_SET).forEach(([cs,[n,wn,wk]])=>{const cls=+cs,key='xm-'+cls,P=pwSet(XM_C0),m=EVSM;SETS[key]={key,c:XM_C0,cls,t:3,n,wn,wk,ev:1,sab:XM_SAB[cls]};
 GSET_SLOTS.slice(3).forEach((sl,i)=>{const wp=i===0,k=wp?wk:sl,id=90000+cls*10+i,it={id,g:5,cls,ev:'natale',rare:0,set:key,k,
  atk:wp?Math.round(P.a*m):sl==='gloves'?Math.round(P.a*m*.15):0,hp:wp?0:Math.round(P.h*m*GHPF[sl]/10)*10,price:Math.round(pwGold(XM_C0)*(wp?2:1)*12/100)*100,
  n:(wp?wn:SET_PIECES[cls][i-1])+' '+n};
  ITEM[id]=it;XM_ITEMS.push(it);if(wp)ABIL[id]=XM_WAB[cls];
  addCard({id:'i:'+id,t:'item',r:4,n:it.n,item:id,img:ITEM_ART.has(id)?'img/item_'+id+'.jpg':null,pack:[],cat:'item'})})});
const xmMissing=()=>XM_ITEMS.filter(it=>!S.inv.some(x=>x.id===it.id));
const xmPiece=()=>{const l=xmMissing(),p=l.length?l:XM_ITEMS;return p[Math.random()*p.length|0]};

/* ---- costumi natalizi delle 4 eroine iniziali ---- */
const XM_SKIN=[['brace','Brace in rosso Natale'],['nerea','Nerea dei ghiacci'],['silvana','Silvana del vischio'],['aurea','Aurea della stella'],['rubina','Rubina dei sonagli']];
const skinOn=h=>!!(h&&S.heroes[h.id]&&S.heroes[h.id].cos==='x'&&S.ev&&S.ev.natale&&S.ev.natale.skin[h.id]);/* costume indossato: S.heroes[id].cos (costumi.js) */
const skinCard=id=>xmArt('xm_'+id+'Card.jpg')?'img/xm_'+id+'Card.jpg':null,skinChibi=id=>xmArt('spr_xm_'+id+'.webp')?'img/spr_xm_'+id+'.webp':null;
{const ha=heroArt;heroArt=function(h){return skinOn(h)&&hver(h)!=='v'&&skinCard(h.id)?skinCard(h.id):ha(h)}}
{const hc=heroChibi;heroChibi=function(h){return skinOn(h)&&hver(h)!=='v'&&skinChibi(h.id)?skinChibi(h.id):hc(h)}}

/* ---- gemme innevate nei livelli dell'evento ---- */
const XGEM={};
function xmGem(el){const b=GEM[el],c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d'),s=c.width,cx=s/2,cy=s/2,R=s/2-8;g.drawImage(b,0,0);
 /* cappello di neve sul bordo alto */
 g.fillStyle='#ffffff';g.shadowColor='#bfe6ff';g.shadowBlur=4;g.beginPath();g.moveTo(cx-R*.55,cy-R*.8);
 [[-.35,-1.02],[-.1,-.94],[.12,-1.04],[.36,-.95],[.55,-.86]].forEach(([x,y])=>g.quadraticCurveTo(cx+(x-.12)*R,cy+(y-.1)*R,cx+x*R,cy+y*R));
 g.lineTo(cx+R*.5,cy-R*.72);g.quadraticCurveTo(cx+R*.3,cy-R*.62,cx+R*.18,cy-R*.72);g.quadraticCurveTo(cx,cy-R*.6,cx-R*.2,cy-R*.72);g.quadraticCurveTo(cx-R*.4,cy-R*.64,cx-R*.55,cy-R*.8);g.fill();g.shadowBlur=0;
 /* agrifoglio in basso a destra */
 const hx=cx+R*.5,hy=cy+R*.55;g.fillStyle='#1f8a3a';[[-1,1],[1,-.2]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(hx+dx*R*.13,hy+dy*R*.1,R*.16,R*.07,dx>0?-.5:.5,0,7);g.fill()});
 g.fillStyle='#e8202a';[[0,0],[.09,.07],[-.06,.09]].forEach(([dx,dy])=>{g.beginPath();g.arc(hx+dx*R,hy+dy*R,R*.06,0,7);g.fill()});return c}
const GEM0=Object.assign({},GEM);
function xmGems(on){ELS.forEach(e=>{if(on){if(!XGEM[e])XGEM[e]=xmGem(e);GEM[e]=XGEM[e]}else GEM[e]=GEM0[e]})}

/* ---- la storia: 12 livelli ---- */
const XM_LV=[
 {n:'Il portale di ghiaccio',d:'Una lettera firmata «B. N.» annuncia che quest\'anno ci sarà solo carbone. Oltre il portale, nella neve del Polo Nord, i pupazzi di neve sbarrano la strada.',
  pre:[['lumen','È arrivata una lettera dal Polo Nord. Dice: «Quest\'anno niente regali. Solo carbone. Firmato: B. N.»'],['aurea','B. N.? Potrebbe essere chiunque. Bruno Nocciola. Beppe Nevischio.'],['brace','O Babbo Natale, che ha deciso di rovinare il Natale a tutti.'],['nerea','Babbo Natale che cancella il Natale? È come il mare che cancella l\'acqua.'],['silvana','Allora andiamo a chiederglielo di persona. Mettetevi qualcosa di pesante.']],
  post:[['brace','Questi pupazzi tirano palle di ghiaccio, non di neve. C\'è una bella differenza.'],['silvana','Le carote puntano tutte verso nord. Qualcuno li ha mandati qui apposta.']]},
 {n:'Il villaggio degli elfi',d:'Le casette sono sbarrate dall\'interno e i soldatini schiaccianoci pattugliano le strade al posto degli elfi.',
  pre:[['nerea','Il villaggio è vuoto. Le finestre sono sbarrate da dentro.'],['aurea','Elfi chiusi in casa a dicembre? È come trovare un pasticcere a dieta.'],['pinolo','Psst! Voi! Siete qui per i regali?'],['pinolo','Da una settimana Babbo Natale non è più lui. Ha messo i soldatini di guardia e ci ha chiusi fuori dal laboratorio.'],['brace','Ai soldatini ci pensiamo noi.']],
  post:[['pinolo','Grazie! Sono Pinolo, terzo assistente a nastri e fiocchi. Il laboratorio è da questa parte.']]},
 {n:'Il forno di pan di zenzero',d:'Profumo di cannella e di guai: gli omini di pan di zenzero sono usciti dal forno e mordono.',
  pre:[['silvana','Che profumo: cannella, miele, zenzero.'],['pinolo','Non fidatevi. Da quando Babbo li ha sgridati, gli omini di pan di zenzero mordono.'],['aurea','Finalmente un nemico che si può mangiare dopo.'],['nerea','Aurea.'],['aurea','Dicevo per dire.']],
  post:[['pinolo','Prima Babbo li chiamava «i miei biscottini». Adesso li chiama «impasto avariato».'],['brace','Babbo Natale che insulta i biscotti. Qualcosa non torna.']]},
 {n:'Le stalle delle renne',d:'Le renne della slitta hanno gli occhi rossi e un campanello nero al collo. Senza di loro non parte nessun regalo.',
  pre:[['pinolo','Le renne! Se le hanno stregate, niente consegne.'],['silvana','Hanno gli occhi rossi. Tutte, non solo quella col naso.'],['brace','(sguaina la spada) Proviamo a calmarle. Con delicatezza.']],
  post:[['silvana','Si stanno calmando. Avevano al collo un campanello nero: era quello a stregarle.'],['nerea','Nero come il carbone della lettera.']]},
 {n:'L\'ufficio delle letterine',d:'Qui arrivano le letterine dei bambini di tutto il mondo. Quest\'anno qualcuno le butta nella stufa.',
  pre:[['pinolo','Babbo di solito le legge una per una, con gli occhiali sulla punta del naso.'],['aurea','E adesso?'],['pinolo','Adesso le butta nella stufa.'],['nerea','(raccoglie una lettera bruciacchiata) «Caro Babbo Natale, quest\'anno sono stato quasi buono…»'],['brace','Basta. Adesso mi arrabbio.']],
  post:[['nerea','Ho salvato quelle che potevo. Le daremo al vero destinatario.'],['silvana','Al vero destinatario? Pensi che quello lassù non sia lui?'],['nerea','Penso che il vero Babbo Natale non brucerebbe mai una letterina.']]},
 {n:'La cantina del Re dei Topi',d:'Sotto il laboratorio regna il Re dei Topi, nemico giurato dei soldatini, seduto su un sacco di carbone. E dal camino arriva qualcuno su una scopa.',
  pre:[['pinolo','In cantina vive il Re dei Topi. Ha sette teste e un pessimo carattere.'],['aurea','Sette teste e un carattere solo. Almeno è coerente.'],['befana','(atterra su una scopa in uno sbuffo di fuliggine) Fermi tutti! Chi è che regala carbone senza il mio permesso?'],['brace','E tu chi saresti?'],['befana','La Befana, cara. Il carbone è roba mia da secoli, e qualcuno qui mi sta rubando il mestiere.'],['silvana','Allora siamo dalla stessa parte. Prima però c\'è un re da sistemare.'],['befana','Un re? Ho pulito camini peggiori.']],
  post:[['befana','Il Re dei Topi aveva un sacco pieno di carbone. E sapete chi gliel\'ha dato? Uno con la barba bianca e la giacca rossa.'],['nerea','Babbo Natale.'],['befana','O qualcuno che ci somiglia. Vengo con voi: questa storia la voglio vedere fino in fondo.'],['aurea','Benvenuta in squadra. Hai una scopa e un pessimo carattere: ti troverai benissimo.']]},
 {n:'Il laboratorio dei giocattoli',d:'Nastri, colla e vernice, ma nessun elfo al lavoro: i giocattoli si muovono da soli e sui banchi ci sono solo pacchi di carbone.',
  pre:[['pinolo','Il laboratorio! E nessun elfo al lavoro.'],['befana','Sui banchi ci sono solo pezzi di carbone incartati come regali. Che spreco di carta.'],['brace','I soldatini si muovono da soli.']],
  post:[['befana','(annusa l\'aria) Questo carbone non è mio. Il mio è di zucchero. Questo è nero, vero e cattivo.'],['aurea','Quindi il finto carbone è vero carbone, e il vero Babbo Natale potrebbe essere finto. Che Natale complicato.']]},
 {n:'Il lago ghiacciato',d:'Il lago davanti alla torre è una lastra di ghiaccio che canta sotto i piedi. Le gemme si congelano.',
  pre:[['silvana','Il ghiaccio canta sotto i piedi. Muoviamoci leggere.'],['brace','Io non sono mai leggera.'],['befana','Allora sali sulla scopa. Ah, no: ha un posto solo, ed è il mio.']],
  post:[['nerea','Sotto il ghiaccio c\'è qualcosa di rosso.'],['aurea','Un cappello di Babbo Natale. Vero, col pon pon consumato. E allora chi indossa quello nuovo?']]},
 {n:'La slitta rubata',d:'La slitta è stata dipinta di nero e ha due corna sul davanti. Qualcuno vuole fare il giro del mondo la notte di Natale.',
  pre:[['pinolo','La slitta! Ma è dipinta di nero e ha le corna sul davanti.'],['befana','Gusti discutibili.'],['silvana','Chi l\'ha presa vuole fare il giro del mondo a Natale. Per portare cosa?'],['nerea','Carbone a tutti. Così nessuno crederà più a niente.']],
  post:[['brace','La slitta è nostra. Senza, il falso Babbo non va da nessuna parte.'],['pinolo','Falso? Allora anche voi pensate che sia falso!'],['befana','Lo penso da quando ho visto la sua firma. Babbo Natale scrive in corsivo. Questo scrive in stampatello. E male.']]},
 {n:'La torre dell\'aurora',d:'L\'aurora boreale cambia colore: verde, poi rossa, poi nera. In cima alla torre ci sono gli uffici di «Babbo Natale».',
  pre:[['nerea','L\'aurora è strana: verde, poi rossa, poi nera.'],['befana','È la sua torre. Lassù tiene gli uffici. E una macchina per fare la barba… voglio dire, per farsi la barba.']],
  post:[['aurea','Ho trovato un registro. «Lista dei buoni: vuota. Lista dei cattivi: tutti.» Che tipo allegro.'],['silvana','Manca un ultimo cancello.']]},
 {n:'Il cancello di zucchero',d:'Il cancello degli appartamenti di Babbo Natale di solito è di zucchero e si apre con un morso. Adesso è di ghiaccio.',
  pre:[['pinolo','Di solito questo cancello lo apriamo con un morso. Adesso è di ghiaccio.'],['brace','Allora lo apriamo con qualcos\'altro.']],
  post:[['befana','Sentite? Da dentro una voce brontola «Bah! Sciocchezze!».'],['nerea','È la battuta di un vecchio racconto di Natale. Chi la dice, di solito, cambia idea entro il terzo fantasma.']]},
 {n:'Babbo Natale',d:'Nella sala dei regali aspetta Babbo Natale in persona. O almeno, qualcuno con la sua giacca, la sua barba e un pessimo umore.',
  pre:[['xfalso','Oh. Oh. Oh. Ecco le ragazze cattive che hanno rovinato il mio Natale.'],['brace','Cattive? Ho una spada più alta di te.'],['xfalso','Quest\'anno niente regali. Il mondo ha avuto troppi Natali felici: ora avrà carbone, freddo e silenzio.'],['befana','Il carbone si regala a chi se lo merita, con un po\' di zucchero sopra. Tu non lo sai nemmeno incartare.'],['aurea','Una curiosità: la barba è attaccata con la colla?'],['xfalso','Basta! Renne, soldatini, a me!']],
  post:[['xfalso','(la barba si stacca e cade nella neve) No… la mia barba!'],['aurea','Lo sapevo. Colla.'],['krampus','Sono il Krampus. Ogni anno lui si prende gli applausi e io le lamentele. Volevo un Natale tutto mio.'],['silvana','E per averlo hai rubato quello di tutti.'],
   ['babbo','Oh-oh… scusate, un po\' di raucedine: mi hanno chiuso nel camino per una settimana.'],['pinolo','Babbo! Quello vero!'],['babbo','Grazie, ragazze. E grazie a te, Befana: senza di te non mi avrebbe trovato nessuno.'],['befana','Ti ho trovato perché il camino profumava di biscotti. Ora tocca a te: hai un giro del mondo da fare.'],
   ['babbo','E il Krampus mi aiuterà a caricare la slitta. Per tutta la notte. Vero, Krampus?'],['krampus','Bah! Sciocchezze…'],['nerea','Ci vorrà più di un fantasma.'],['babbo','Buon Natale, eroine. Al Polo Nord c\'è sempre una tazza di cioccolata per voi.']]}];
const XM_AT=[[50,93],[24,85],[62,78],[82,69],[50,62],[18,55],[44,47],[78,40],[56,32],[24,24],[52,15],[50,6]];
const XM_BOSS=[5,11];

/* ---- i livelli: XN0 Facile, XN1 Intermedio, XN2 Difficile ---- */
XM_D.forEach((D,d)=>{const k='XN'+d,art=xmArt('bg_xm.jpg');
 BCH[k]={n:'Natale al Polo Nord · '+D.n,lab:'Evento',t:'Evento a tema',bg:art?'xm':null,map:xmArt('map_xm.jpg')?'map_xm':'bg_map',tint:art?null:['#bfe6ff',.38],
  d:'Una lettera firmata «B. N.» annuncia che quest\'anno ci sarà solo carbone. Al Polo Nord qualcosa non va.'};
 XM_LV.forEach((V,s)=>{const boss=XM_BOSS.includes(s),cP=Math.round(D.x0+(D.x1-D.x0)*s/11),wk='fire',wk2=NX_EL[wk];
  const mob=(i,sc,el)=>{const el2=i>=2,alfa=s>=3&&EN['xm_'+i+'v']&&(i+s)%2===0;if(alfa)sc*=1.08;return e('xm_'+i+(alfa?'v':''),Math.round((el2?6400:3800)*sc/50)*50,el2?1100:950,el2?3:2,0,el)};
  let waves;
  if(!boss)waves=[[mob(0,1,wk),mob(2,1,wk2)],[mob(1,1,wk),mob(3,1,wk2),mob(0,1,wk)],[mob(3,1.08,wk),mob(1,1,wk2)]].slice(0,s<2?2:3);
  else waves=[[mob(3,1.3,wk),mob(2,1.2,wk2)],[e(s===5?'xm_m':'xm_b',44000,2150,3,200,wk),mob(s===5?1:0,1.3,wk2)]];
  const st={ch:k,id:'xm-'+d+'-'+(s+1),xm:1,xd:d,xs:s+1,world:'event',wi:s,at:XM_AT[s],n:V.n,d:V.d,par:14,gold:0,exp:0,foe:boss?(s===5?'xm_m':'xm_b'):'xm_'+(s%4),boss:boss?1:0,
   dw:Math.min(11,Math.max(1,Math.round(cP/9))),...(s>=3&&xmArt('bg_xm_v.jpg')?{bgv:'xm_v'}:{}),gim:s>=2?{start:['lock',s<6?1:2]}:undefined,waves};
  if(!st.gim)delete st.gim;st.obj=stObj(5+s,s%7,boss);epBal(st,7,cP,Math.min(6,Math.floor(s*6/11)));
  st.gold=Math.round(pwGold(cP)*(1+s*.05)*(boss?2:1)/50)*50;STAGES.push(st);STORY[st.id]={pre:V.pre,post:V.post}})});

/* i dialoghi si vedono una volta sola, qualunque sia la difficoltà */
const xmSeen=(s,x)=>[0,1,2].some(d=>S.seen['xm-'+d+'-'+s+x]);
{const ss=startStage;startStage=function(i){const t=STAGES[i];
 if(t&&t.xm){['p','o'].forEach(x=>{if(xmSeen(t.xs,x))[0,1,2].forEach(d=>S.seen['xm-'+d+'-'+t.xs+x]=1)});
  const bg=chInfo(t.ch).bg;if(bg&&typeof WBG!=='undefined'&&!WBG[bg]){WBG[bg]=new Image();WBG[bg].dataset.src='img/bg_'+bg+'.jpg'}}
 xmGems(!!(t&&t.xm));const r=ss(i);
 if(Array.isArray(TEAM))TEAM.forEach(u=>{if(skinOn(u.h)&&skinChibi(u.id)&&hver(u.h)!=='v'){const im=new Image();im.src=skinChibi(u.id);u.img=im}});return r}}

/* ---- Fiocchi di neve, barra dei premi, premi dei boss ---- */
const XM_BAR=[[50,{k:'tk',v:1}],[120,{k:'dia',v:50}],[220,{k:'item'}],[350,{k:'tk',v:2}],[500,{k:'dia',v:100}],[700,{k:'item'}],[950,{k:'tk',v:3}],[1250,{k:'en',v:30}],[1600,{k:'item'}],[2000,{k:'dia',v:300}]];
const xmRwTxt=r=>r.k==='tk'?r.v+(r.v>1?' Buste natalizie':' Busta natalizia'):r.k==='dia'?r.v+' 💎':r.k==='en'?r.v+' ⚡ energia':r.k==='fio'?r.v+' ❄ Fiocchi':r.k==='gold'?r.v.toLocaleString('it-IT')+' oro':'Pezzo del set natalizio';
/* consegna un premio; restituisce la riga da mostrare e, per gli oggetti, la carta */
function xmGive(r){const X=xmS();if(r.k==='tk')X.tk+=r.v;else if(r.k==='dia')addDia(r.v);else if(r.k==='en')enAdd(r.v);else if(r.k==='fio')X.fio+=r.v;else if(r.k==='gold')S.gold+=r.v;
 else if(r.k==='item'){const it=r.it||xmPiece(),card=CARD['i:'+it.id];const g=grant(card);return{t:it.n,card,isNew:g.isNew}}
 else if(r.k==='bef'){const g=grant(CARD['h:befana']);return{t:'Befana: +1 copia',card:CARD['h:befana'],isNew:g.isNew}}
 return{t:xmRwTxt(r)}}
function xmEarn(n){const X=xmS();X.fio+=n;X.bar=(X.bar||0)+n;const out=[];XM_BAR.forEach(([p,r],i)=>{if(X.bar>=p&&!X.barGot[i]){X.barGot[i]=1;out.push(xmGive(r))}});return out}
let XM_FIRST=false;
{const fi=finish;finish=function(win,retired){if(stage&&stage.xm)XM_FIRST=!(S.stars[stage.id]>0);return fi(win,retired)}}
{const fs=finishShow;finishShow=function(win,retired,rc){const t=stage,r=fs(win,retired,rc);if(!(win&&t&&t.xm))return r;
 const X=xmS(),D=XM_D[t.xd],boss=!!t.boss,n=D.f*(boss?3:1)*(XM_FIRST?2:1),lines=['❄ +'+n+' Fiocchi di neve'+(XM_FIRST?' (prima vittoria ×2)':'')],cards=[];
 xmEarn(n).forEach(o=>{lines.push('🎁 Barra dei premi: '+o.t);if(o.card)cards.push(o)});
 if(t.xs===6){if(!owned(XM_BEF)){const st=S.heroes.befana;st.own=1;joinLv(XM_BEF);
   ensureC().cards['h:befana']=(ensureC().cards['h:befana']||0)+1;lines.push('🧹 La Befana si unisce alla squadra!')}
  if(!X.got['m'+t.xd]){X.got['m'+t.xd]=1;X.tk++;lines.push('🎁 Premio del Re dei Topi: 1 Busta natalizia')}}
 if(t.xs===12){X.tk++;lines.push('🎁 Premio di Babbo Natale: 1 Busta natalizia');
  if(!X.got['b'+t.xd]){X.got['b'+t.xd]=1;const o=xmGive({k:'item'});cards.push(o);lines.push('🎄 Prima vittoria a '+D.n+': '+o.t)}}
 save();setGold();const box=$('overIn'),p=document.createElement('div');p.className='note xmrw';
 p.innerHTML=lines.map(l=>`<div>${esc(l)}</div>`).join('')+(cards.length?`<div class="hcards">${cards.map(o=>cardFace(o.card)).join('')}</div>`:'');box.prepend(p);return r}}

/* ---- Buste natalizie: 3 premi ciascuna, probabilità dichiarate ---- */
const XM_PK_COST=60;
const XM_PK=[[40,'Oggetto della storia (dai capitoli già aperti)'],[22,'15 ❄ Fiocchi di neve'],[18,'Oro'],[15,'Pezzo del set natalizio'],[5,'Befana: 1 copia (se non è ancora in squadra: 40 💎)']];
function xmRoll(){let x=Math.random()*100,i=0;while(i<XM_PK.length-1&&x>=XM_PK[i][0]){x-=XM_PK[i][0];i++}
 if(i===0){const top=Math.max(4,(()=>{try{return hellRef()+1}catch(e){return 4}})()),pool=ITEMS.filter(it=>it.c&&it.c<=top);const it=pool[Math.random()*pool.length|0];const card=CARD['i:'+it.id],g=grant(card);return{t:it.n,card,isNew:g.isNew}}
 if(i===1)return xmGive({k:'fio',v:15});if(i===2)return xmGive({k:'gold',v:Math.round(pwGold(XM_C0-6)*.6/50)*50});if(i===3)return xmGive({k:'item'});
 return owned(XM_BEF)?xmGive({k:'bef'}):xmGive({k:'dia',v:40})}
function xmOpenPack(){const X=xmS();if(X.tk>0)X.tk--;else if(X.fio>=XM_PK_COST)X.fio-=XM_PK_COST;else{toast('Servono una Busta natalizia o '+XM_PK_COST+' ❄');return}
 const res=[0,1,2].map(xmRoll);save();setGold();$('pkov').classList.remove('on');
 $('modalBox').innerHTML=`<h2>Busta natalizia</h2><div class="xmres">${res.map(o=>o.card?`<div>${cardFace(o.card,{isNew:o.isNew})}</div>`:`<div class="xmtile"><b>${esc(o.t)}</b></div>`).join('')}</div>
 <div class="row2"><button type="button" class="btn2" id="cls">Chiudi</button><button type="button" class="btn" id="xmAgain">Apri un'altra</button></div>`;
 $('modal').classList.add('on');$('cls').onclick=()=>{closeModal();openXmas()};$('xmAgain').onclick=()=>{closeModal();xmOpenPack()}}
function xmRates(){$('pkov').classList.remove('on');$('modalBox').innerHTML=`<h2>Probabilità · Busta natalizia</h2><p class="note">Ogni busta contiene 3 premi, estratti uno per uno con queste probabilità.</p><div class="rtab"><table>${XM_PK.map(([p,t])=>`<tr><td>${esc(t)}</td><td>${p}%</td></tr>`).join('')}</table></div><button type="button" class="btn" id="cls" style="width:100%;margin-top:10px">Chiudi</button>`;
 $('modal').classList.add('on');$('cls').onclick=()=>{closeModal();openXmas()}}

/* ---- Negozio natalizio ---- */
const XM_SHOP=[{id:'pk',n:'Busta natalizia',p:XM_PK_COST,lim:10,go:()=>{xmS().tk++}},{id:'dia',n:'30 💎 Diamanti',p:50,lim:5,go:()=>addDia(30)},
 {id:'en',n:'20 ⚡ Energia',p:30,lim:5,go:()=>enAdd(20)},{id:'hg',n:'3 clessidre d\'oro',p:40,lim:5,go:()=>{ensureC().hg+=3}}];
const XM_SKIN_COST=400,XM_PIECE_COST=[180,120];
function xmBuy(cost,go){const X=xmS();if(X.fio<cost){toast('Fiocchi di neve insufficienti');return false}X.fio-=cost;go();save();setGold();return true}
function xmShop(){closeModal();const X=xmS(),SN='<b class="xmfi">❄</b>',OIC={pk:'🎁',dia:'💎',en:'⚡',hg:'⌛'};
 evShop({title:'Negozio natalizio',ac:'#7fd0ff',ac2:'#e4f5ff',cur:SN,n:X.fio,bg:xmArt('bg_xm.jpg')?'img/bg_xm.jpg':'',back:()=>{$('pkov').classList.remove('on');$('pkov').innerHTML='';openXmas()},
  note:'Spendi i Fiocchi di neve dell\'evento. I limiti ripartono a ogni Natale; costumi e oggetti restano tuoi anche dopo.',
  sections:[{h:'Costumi natalizi',sub:'Danno un bonus mentre li indossano',items:XM_SKIN.map(([id,n])=>({id:'s:'+id,n,sub:HERO[id]?HERO[id].name:'',img:skinCard(id)||'',ic:'🎄',col:'#ff3d6e',cls:HERO[id]?HERO[id].cls:null,price:XM_SKIN_COST,done:!!X.skin[id]}))},
   {h:'Set natalizio',sub:'Cresce con la storia',items:XM_ITEMS.map(it=>({id:'i:'+it.id,n:it.n,sub:CLS[it.cls]+(itemCopies(it.id)?' · ne hai '+itemCopies(it.id):''),img:ITEM_ART.has(it.id)?`img/item_${it.id}.jpg`:'',ic:icon(it.k),col:RK[0].c,tag:rkLabel(0),cls:it.cls,price:it.k===XM_SET[it.cls][2]?XM_PIECE_COST[0]:XM_PIECE_COST[1]}))},
   {h:'Altro',items:XM_SHOP.map(o=>{const n=X.shop[o.id]||0;return{id:'o:'+o.id,n:o.n,sub:n+'/'+o.lim+' acquistati',ic:`<b class="evemo">${OIC[o.id]||'🎁'}</b>`,col:'#7fd4ff',price:o.p,dis:n>=o.lim}})}],
  buy:id=>{const [k,v]=[id.slice(0,1),id.slice(2)];
   if(k==='s'){if(X.skin[v])return;if(xmBuy(XM_SKIN_COST,()=>{X.skin[v]=1;S.heroes[v].cos='x';if(typeof cosGrant==='function')cosGrant('n:'+v)})){toast('Costume sbloccato e indossato');xmShop()}}
   else if(k==='i'){const it=ITEM[+v],c=it.k===XM_SET[it.cls][2]?XM_PIECE_COST[0]:XM_PIECE_COST[1];if(xmBuy(c,()=>grant(CARD['i:'+it.id]))){toast(it.n+' nello zaino');xmShop()}}
   else{const o=XM_SHOP.find(q=>q.id===v);if((X.shop[o.id]||0)>=o.lim)return;if(xmBuy(o.p,()=>{o.go();X.shop[o.id]=(X.shop[o.id]||0)+1})){toast(o.n);xmShop()}}}})}

/* ---- Costumi: indossa / togli ---- */
function xmSkins(){$('pkov').classList.remove('on');const X=xmS();
 $('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>Costumi natalizi</h2><p class="note">Le eroine in abito natalizio (Rubina arriva con il Regalo di Natale). Mentre lo indossano: +5% Attacco e Vita. Si comprano nel Negozio natalizio e restano tuoi anche dopo l'evento.</p>
 <div class="xmshop">${XM_SKIN.map(([id,n])=>{const have=X.skin[id],on=S.heroes[id].cos==='x';return`<button type="button" class="xmit" data-w="${id}"${have?'':' disabled'}><span class="xmart"${skinCard(id)?` style="background-image:url(${skinCard(id)})"`:''}>${skinCard(id)?'':'🎄'}</span><b>${esc(n)}</b><small>${!have?'Nel negozio · ❄ '+XM_SKIN_COST:on?'Indossato ✔︎ · tocca per toglierlo':'Tocca per indossarlo'}</small></button>`}).join('')}</div>
 ${XM_SKIN.some(([id])=>!skinCard(id))?'<p class="note">Le illustrazioni dei costumi sono in arrivo: il bonus vale già.</p>':''}`;
 $('modal').classList.add('on','big');$('cls').onclick=()=>{closeModal();openXmas()};
 $('modalBox').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const id=b.dataset.w;S.heroes[id].cos=S.heroes[id].cos==='x'?'':'x';save();xmSkins()})}

/* ---- la schermata dell'evento ---- */
function xmProg(d){const L=STAGES.filter(s=>s.ch==='XN'+d);return[L.filter(s=>S.stars[s.id]).length,L.length]}
function openXmas(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;
 if(!xmActive()){toast('Il Natale al Polo Nord torna il 1° dicembre');return}
 const X=xmS(),d=xmDsel(),D=XM_D[d],nx=XM_BAR.find(([p],i)=>!X.barGot[i]),last=XM_BAR[XM_BAR.length-1][0],[done,tot]=xmProg(d);
 ov.innerHTML=`<div class="pkbox gsf hellp xmp"><h2>🎄 Natale al Polo Nord</h2>
  <p class="sub">${esc(xmEndTxt())} · <b>❄ ${X.fio}</b> Fiocchi · <b>🎁 ${X.tk}</b> ${X.tk===1?'Busta natalizia':'Buste natalizie'}</p>
  <div class="hdiff">${XM_D.map((q,k)=>{const[a,b]=xmProg(k);return`<button type="button" data-xd="${k}" style="--dc:${q.c}"${k===d?' aria-pressed="true"':''}><b>${q.n}</b><small>${a}/${b} livelli</small></button>`}).join('')}</div>
  <p class="note xmi">${esc(BCH['XN0'].d)} 12 livelli, nemici ${d===0?'adatti a chi è all\'inizio':d===1?'da metà storia':'da fine storia'} · ${D.f} ❄ a vittoria (×3 sui boss, ×2 la prima volta).</p>
  <button type="button" class="btn" id="xmGo">Gioca · ${D.n} (${done}/${tot})</button>
  <h3 class="sub">Barra dei premi <small>${X.bar||0} / ${last} ❄ raccolti</small></h3>
  <div class="xmbar"><i style="width:${Math.min(100,(X.bar||0)/last*100)}%"></i>${XM_BAR.map(([p],i)=>`<span class="${X.barGot[i]?'ok':''}" style="left:${p/last*100}%"></span>`).join('')}</div>
  <p class="note">${nx?`Prossimo premio a ${nx[0]} ❄: <b>${esc(xmRwTxt(nx[1]))}</b>`:'Hai sbloccato tutti i premi della barra!'}</p>
  <div class="xmbtn"><button type="button" class="btn2" id="xmShop">Negozio ❄</button><button type="button" class="btn2" id="xmPk">Apri busta${X.tk?' ('+X.tk+')':' · ❄ '+XM_PK_COST}</button><button type="button" class="btn2" id="xmSk">Costumi</button><button type="button" class="btn2" id="xmRt">Probabilità</button></div>
  <p class="note xmi">Boss: Re dei Topi (livello 6, arriva la Befana) e Babbo Natale (livello 12). Ogni vittoria su Babbo Natale dà una Busta natalizia; la prima per difficoltà anche un pezzo del set natalizio.</p>
  <div class="row2"><button class="btn2" type="button" id="xmClose">Chiudi</button></div></div>`;
 ov.classList.add('on');$('xmClose').onclick=openEvents;uiPage({info:'.note.xmi',go:'xmGo',t:'Natale al Polo Nord',close:'xmClose',cls:'xmpg',ac:'#7fd0ff',ac2:'#e4f5ff',bg:'img/bg_xm.jpg',right:`<div class="esm"><b class="xmfi">❄</b><b>${X.fio}</b></div>`});
 $('xmGo').onclick=()=>{ov.classList.remove('on');openBonusMap('XN'+d)};$('xmShop').onclick=xmShop;$('xmPk').onclick=xmOpenPack;$('xmSk').onclick=xmSkins;$('xmRt').onclick=xmRates;
 ov.querySelectorAll('[data-xd]').forEach(b=>b.onclick=()=>{xmS().d=+b.dataset.xd;save();openXmas()})}

/* ---- elenco degli eventi (pulsante della lobby) ---- */
function openEvents(){const ov=$('pkov');ov.onclick=ov.onpointerdown=ov.onpointerup=null;const on=xmActive();
 ov.innerHTML=`<div class="pkbox gsf hellp bonp"><h2>Eventi</h2><p class="sub">Eventi bonus a tema, a tempo: livelli, premi e oggetti speciali. Quello che ottieni resta tuo.</p>
  <div class="hlad xmlist"><button type="button" class="hrow brow${on?'':' lockd'}" data-x="natale" style="--hc:hsla(355,80%,30%,.94);--hc2:#7fd6ff;--bg:url(img/${BCH.XN0.map}.jpg)">
   <span class="hf">🎄</span><span class="hin"><b>Natale al Polo Nord</b><small>${on?esc(xmEndTxt()):'Torna il 1° dicembre'}</small><span class="hr">Boss: Babbo Natale · Recluta: Befana</span></span>
   <span class="hch"><i class="bme" style="background-image:url(${A.befanaChibi})"></i><i style="background-image:url(img/spr_${EN.xm_b.img}.webp)"></i></span></button>
   <div class="hrow brow lockd" style="--hc:#2a2140;--hc2:#6a5a8a"><span class="hf">✦</span><span class="hin"><b>Prossimo evento</b><small>In arrivo</small></span></div></div>
  <div class="row2"><button class="btn2" type="button" id="evClose">Chiudi</button></div></div>`;
 ov.classList.add('on');$('evClose').onclick=()=>ov.classList.remove('on');uiPage({info:'.sub',close:'evClose',cls:'evpg',ac:'#ff7ad0',ac2:'#ffe0f4',bg:'img/bg_menu.jpg'});
 const b=ov.querySelector('[data-x="natale"]');b.onclick=()=>{if(!xmActive()){toast('Il Natale al Polo Nord torna il 1° dicembre');return}openXmas()}}
{const b=document.querySelector('.o-guild');if(b){b.classList.remove('soon');b.removeAttribute('data-soon');b.setAttribute('aria-label','Eventi a tema');const sp=b.querySelector('span');if(sp)sp.textContent='Eventi';b.onclick=openEvents}}

/* ---- mappa dell'evento: le tre difficoltà al posto delle frecce dei capitoli ---- */
{const rm=renderMap;renderMap=function(){const r=rm.apply(this,arguments);if(typeof selCh==='string'&&selCh.slice(0,2)==='XN'){const d=+selCh[2];
  $('maptabs').innerHTML=`<span class="chl"><b>🎄 Natale al Polo Nord</b><small>${XM_D.map((q,k)=>`<button type="button" class="xmtab${k===d?' on':''}" data-xd="${k}" style="--dc:${q.c}">${q.n} ${xmProg(k)[0]}/12</button>`).join('')}</small></span>`;
  $('ttl').textContent='Evento di Natale';
  $('map').querySelectorAll('.node[data-i]').forEach(n=>{const t=STAGES[+n.dataset.i];if(t&&t.xm&&!t.boss&&n.firstChild&&n.firstChild.nodeType===3)n.firstChild.textContent=t.xs});
  $('maptabs').querySelectorAll('[data-xd]').forEach(b=>b.onclick=()=>{xmS().d=+b.dataset.xd;save();openBonusMap('XN'+b.dataset.xd)})}return r}}
/* tornando dalla battaglia la mappa resta sull'evento */
let xmFromBattle=false;
{const sh=show;show=function(v){const cur=document.querySelector('section.on');let st=null;try{st=stage}catch(e){}xmFromBattle=v==='map'&&!!cur&&cur.id==='v-battle'&&!!(st&&st.xm);return sh(v)}}
{const pc=pickCurrent;pickCurrent=function(){if(!mapKeep&&xmFromBattle&&stage&&stage.xm){selCh=stage.ch;const f=STAGES.findIndex((s,i)=>s.ch===selCh&&unlocked(i)&&!S.stars[s.id]);selStage=f>=0?f:STAGES.indexOf(stage);return}return pc()}}

/* ---- lobby: neve, luci, novità ---- */
/* lobby natalizia: neve disegnata su canvas (le animazioni CSS con variabili nei keyframes su iOS restavano ferme)
   e un livello di decorazioni sopra la lobby: ghirlanda con luci, agrifoglio negli angoli, palline appese, stelle, cumuli di neve.
   Tutto pointer-events:none, quindi non copre i pulsanti. Con «Riduci movimento» la neve cade più lenta e più rada. */
const XM_RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function xmDecoSVG(){const bulbs=Array.from({length:15},(_,i)=>{const x=10+i*27.5,y=7+Math.sin(i/14*Math.PI)*9;return`<g class="xb" style="--d:${(i%4)*.45}s"><path d="M${x} ${y}v3" stroke="#2a4a1a" stroke-width="1.6"/><ellipse cx="${x}" cy="${y+7}" rx="3.2" ry="4.8" fill="${['#ff3a3a','#ffd23a','#3aff7a','#3ac8ff'][i%4]}"/></g>`}).join('');
 const garl=`<path d="M0 3 Q100 22 200 12 T400 3" fill="none" stroke="#1f5a2a" stroke-width="7" stroke-linecap="round"/><path d="M0 3 Q100 22 200 12 T400 3" fill="none" stroke="#3a8a44" stroke-width="3.5" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M0 1 Q100 19 200 9 T400 1" fill="none" stroke="#d8202a" stroke-width="1.6" stroke-dasharray="7 6"/>`;
 const holly=(x,f)=>`<g transform="translate(${x} 2) scale(${f*.7} .7)"><path d="M0 0c10-6 22 2 30-6-2 10 6 16 0 24-8-6-20 0-30-6z" fill="#1f6a2a" stroke="#0e3a14" stroke-width="1.5"/><path d="M4 6c12 6 22 0 32 10-10 2-12 12-22 10 0-10-10-12-10-20z" fill="#2a8a38" stroke="#0e3a14" stroke-width="1.5"/><circle cx="8" cy="20" r="5" fill="#e0202a"/><circle cx="16" cy="24" r="5" fill="#ff3a3a"/><circle cx="4" cy="28" r="4.5" fill="#c81822"/></g>`;
 const ball=(x,len,c,r)=>`<g class="xsw" style="transform-origin:${x}px 0px"><path d="M${x} 0v${len}" stroke="#e8c070" stroke-width="1.2"/><rect x="${x-3}" y="${len-1}" width="6" height="4" rx="1" fill="#e8c070"/><circle cx="${x}" cy="${len+3+r}" r="${r}" fill="${c}"/><circle cx="${x-r*.35}" cy="${len+3+r*.6}" r="${r*.32}" fill="#fff9"/></g>`;
 const star=(x,y,r,d)=>`<path class="xst" style="animation-delay:${d}s" d="M${x} ${y-r}l${r*.3} ${r*.7} ${r*.75} .05-${r*.6} ${r*.45} ${r*.25} ${r*.75}-${r*.7}-${r*.45}-${r*.7} ${r*.45} ${r*.25}-${r*.75}-${r*.6}-${r*.45} ${r*.75}-.05z" fill="#ffe9a0"/>`;
 return`<svg class="xtop" viewBox="0 0 400 34" preserveAspectRatio="none">${garl}${bulbs}</svg>
 <svg class="xhol l" viewBox="0 0 30 26">${holly(0,1)}</svg><svg class="xhol r" viewBox="0 0 30 26">${holly(0,1)}</svg>
 <svg class="xhang" viewBox="0 0 220 150">${ball(22,40,'#e0202a',10)}${ball(68,78,'#ffd23a',8)}${ball(112,30,'#3ac8ff',9)}${ball(160,64,'#3aff7a',8)}${ball(204,22,'#e0202a',7)}${star(40,118,7,0)}${star(140,128,5,.6)}${star(190,110,6,1.1)}</svg>
 <svg class="xbot" viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 40V22c30-14 60-12 90 0s60 8 90-2 70-14 110 0 70 10 110-6V40z" fill="#f4f8ff"/><path d="M0 40V30c40-8 80 0 120-4s90-12 140-2 90 6 140-6V40z" fill="#dfe9fb"/></svg>`}
/* le palline pendono dal bordo inferiore della barra «Novità», sul lato sinistro (zona di cielo libera) */
function xmPlace(sn){const nw=document.querySelector('#v-lobby .news'),lob=sn.parentNode;if(!nw||!lob)return;const a=nw.getBoundingClientRect(),b=lob.getBoundingClientRect();const h=sn.querySelector('.xhang');if(h&&a.height)h.style.top=(a.bottom-b.top-2)+'px'}
function xmSnowCanvas(host){const cv=document.createElement('canvas');cv.className='xsnowc';host.appendChild(cv);const c=cv.getContext('2d');let W=0,H=0,dpr=1;
 const N=XM_RM?22:60,sp=XM_RM?.4:1,F=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.6,v:.25+Math.random()*.6,w:Math.random()*6.28,a:.45+Math.random()*.5}));
 const size=()=>{const b=host.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=b.width;H=b.height;cv.width=Math.max(1,W*dpr);cv.height=Math.max(1,H*dpr);c.setTransform(dpr,0,0,dpr,0,0)};
 let last=0;const tick=ts=>{if(!cv.isConnected)return;requestAnimationFrame(tick);if(document.hidden||!host.offsetParent||document.querySelector('#pkov.on,#modal.on'))return;/* coperta da una finestra (casinò ecc.): niente neve */
  if(!W||Math.abs(host.getBoundingClientRect().width-W)>2)size();const dt=Math.min(50,ts-(last||ts));last=ts;c.clearRect(0,0,W,H);
  for(const f of F){f.y+=f.v*sp*dt/1000*60/H*1.6;f.w+=dt/1000*sp;if(f.y>1.03){f.y=-.03;f.x=Math.random()}const x=f.x*W+Math.sin(f.w)*10,y=f.y*H;
   c.globalAlpha=f.a;c.fillStyle='#fff';c.beginPath();c.arc(x,y,f.r,0,6.283);c.fill()}c.globalAlpha=1};
 requestAnimationFrame(tick)}
function xmLobby(){const lob=document.querySelector('#v-lobby .lob');if(!lob)return;let sn=lob.querySelector('.xsnow');
 if(!xmActive()){if(sn)sn.remove();return}
 if(!sn){sn=document.createElement('div');sn.className='xsnow';sn.setAttribute('aria-hidden','true');sn.innerHTML=xmDecoSVG();lob.appendChild(sn);xmSnowCanvas(sn)}xmPlace(sn);setTimeout(()=>xmPlace(sn),300)}
{const rl=renderLobby;renderLobby=function(){const r=rl.apply(this,arguments);try{xmLobby()}catch(e){}return r}}
{const nn=newsNow;newsNow=function(){const l=nn();if(xmActive())l.unshift('🎄 Evento di Natale al Polo Nord: Babbo Natale, la Befana e premi a tema · '+xmEndTxt());return l}}

/* ---- album: il set natalizio ha un gruppo suo ---- */
{const ra=renderAlbumCards;renderAlbumCards=function(cat){const h=ra(cat);if(cat!=='item')return h;const l=XM_ITEMS.map(it=>CARD['i:'+it.id]);
 return h+`<div class="alb"><h3><i style="background:#e8202a"></i>Evento · Set natalizio<span>${l.filter(hasCard).length} / ${l.length}</span></h3>${itemAlbum(l)}</div>`}}



/* ================= Regalo di Natale (25 dicembre 2026, dalle 12:00 ora del telefono, fino all'Epifania) =================
   Un pacchetto gratuito per tutti, una volta sola: costume e carta di Rubina Natalizia + tante sorprese.
   Pulsante regalo nella schermata principale finché non è aperto. Stato in S.ev.natale.gift26. */
const XG_FROM=new Date(2026,11,25,12,0,0).getTime(),XG_TO=new Date(2027,0,7,0,0,0).getTime();
const xgOn=()=>{const n=Date.now();return n>=XG_FROM&&n<XG_TO&&!xmS().gift26};
function xgList(){const g=Math.round(pwGold(Math.max(10,typeof hellRef==='function'?hellRef():10))*6/100)*100,L=[{k:'dia',v:200},{k:'gold',v:g},{k:'en',v:100},{k:'hg',v:3},{k:'dado',v:5},{k:'fic',v:100}];
 if(typeof navOpen==='function'&&navOpen())L.push({k:'nvsh',v:100},{k:'nvpv',v:2});return L}
async function xgOpen(){const X=xmS();if(X.gift26)return;X.gift26=1;X.skin.rubina=1;X.fio=(X.fio||0)+150;save();xgBtn();
 const ov=$('pkov');ov.innerHTML=`<div class="xgbox"><div class="xgsnow"></div><div class="xgin"><h2>Buon Natale!</h2><p>Un regalo per tutte le Custodi delle Pietre.</p><div class="xggift" id="xgGift">🎁</div><small>Tocca il pacco per aprirlo</small></div></div>`;ov.classList.add('on');
 if(typeof xmSnowCanvas==='function')try{xmSnowCanvas(ov.querySelector('.xgsnow'))}catch(e){}
 await new Promise(r=>$('xgGift').onclick=()=>{$('xgGift').classList.add('pop');setTimeout(r,650)});
 const L=xgList(),cards=[];for(const rw of L){const c=await giveRw(rw);if(c)cards.push(c)}
 const shown=L.map(r=>({...r,...qRw(r)})).concat([{k:'x',t:'150 Fiocchi di neve',ic:'snow'}]);
 await rwPop(shown,'Il Regalo di Natale');
 const cd=CARD['n:rubina'];if(cd){const r=grant(cd);cards.unshift(r&&r.card?r:{card:cd,isNew:true,note:'Costume natalizio · indossalo dalla scheda di Rubina'})}
 const xs=XM_ITEMS.filter(it=>!S.inv.some(x=>x.id===it.id)),it=(xs.length?xs:XM_ITEMS)[Math.random()*(xs.length||XM_ITEMS.length)|0];if(it){grant(CARD['i:'+it.id]);cards.push({card:CARD['i:'+it.id],isNew:true,note:'Set natalizio'})}
 for(let i=0;i<3;i++){const c=await giveRw({k:'card',v:[4,6]});if(c)cards.push(c)}
 save();if(cards.length)await cardReveal(cards,{title:'Le sorprese del Regalo',chest:1});ov.classList.remove('on');ov.innerHTML='';
 if(!owned(HERO.rubina))setTimeout(()=>toast('Il costume è tuo: Rubina lo indosserà quando la vinci a Non t\'arrabbiare'),400)}
function xgBtn(){const h=document.querySelector('#v-lobby .lob');if(!h)return;let b=$('xgBtn');if(!xgOn()){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.type='button';b.id='xgBtn';b.className='xgbtn';b.innerHTML='<span>🎁</span><b>Regalo di Natale</b>';b.onclick=xgOpen;h.appendChild(b)}}
xgBtn();setInterval(xgBtn,30000);
{const ri=rwIc;rwIc=rw=>rw.ic==='snow'?'<span class="dic dien" style="font-size:34px;color:#cfefff">❄</span>':ri(rw)}
