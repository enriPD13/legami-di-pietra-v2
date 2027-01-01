/* ================= COPPIE FISSE (Enrico, 01/01/2027) =================
   Personaggi legati dalla storia. Prima coppia: Sir Bramante e Nausicaa. Lui si incontra nel capitolo 1, lei nell'11; si innamorano e dal 18 sono coppia fissa.
   Fasi (cpLv): 0 non ancora · 1 innamorati (finito «m») · 2 coppia fissa (finito «c»).
   Affinità (affinita.js): partono da 2 cuori, poi da 3; crescono il doppio come chi è della stessa epoca; scene 3 e 5 tutte loro; il bonus in squadra vale anche senza Nave.
   CP_STO: battute aggiunte ai livelli della storia (in coda a quelle che ci sono). Chi ha già superato quei livelli le rivede dalla scheda dei due personaggi
   («La loro storia») o dal menu Trama. Dopo il capitolo 18 si danno del tu. REGOLA per i testi nuovi: se c'è uno dei due, di solito c'è anche l'altro. */
var COPPIE=[{a:'bramante',b:'nausicaa',m:'11-7',c:'18-5',sc:{
 3:['b:Hai dormito con l\'armatura addosso. In mare.','a:Un cavaliere è sempre pronto.','b:A fare che cosa?','a:… Ad affondare con dignità.','b:Toglila. Ti tengo io a galla.'],
 5:['a:Ho inciso due nomi sotto lo spallaccio, accanto a quello di mio padre.','b:Due?','a:Il mio non c\'era mai stato.','b:(passa il dito sul metallo) L\'altro è scritto male.','a:L\'ho scritto col cuore. Il cuore non sa l\'ortografia.']},
 q:{bramante:['Dietro di me, amore mio! Anzi, accanto: da dietro non ti vedo.','Per Nausicaa! E poi per la merenda!'],nausicaa:['Bramante, il nemico è dall\'altra parte.','Carica pure, caro. L\'onda arriva subito dietro.']}}];
var CP_STO={
 '1-3':{post:[['bramante','Alt! Questo ponte è sotto la protezione di Sir Bramante della Valle, cavaliere senza macchia e quasi senza ruggine!'],['brace','Lo proteggi da lassù? Appeso a un ramo?'],['bramante','Lo proteggevo da terra. Poi l\'orco ha avuto da ridire. Una mano, gentili signore?']]},
 '11-3':{pre:[['bramante','(arriva ansimando dalla duna) Fermi tutti! Ho sentito «ospite» e «nemico» nella stessa frase! Dov\'è il nemico?'],['brace','Bramante? E tu da dove spunti?',{own:'bramante',v:false}],['bramante','Vi seguo dal ponte della Valle. A distanza di sicurezza. La vostra.',{own:'bramante',v:false}],
   ['nausicaa','Di nemici qui non ne vedo, cavaliere. C\'è del pane, però.'],['bramante','(si toglie l\'elmo) Signora. In trent\'anni nessuno mi aveva mai offerto del pane prima di chiedermi di andare via.'],['brace','Bramante, sei diventato rosso.'],['bramante','È la ruggine.']],
  post:[['nausicaa','Cavaliere, avete perso un guanto sulla riva.'],['bramante','Non l\'ho perso. L\'ho lasciato lì, nel caso servisse una scusa per tornare.'],['brace','Questa non era male.']]},
 '11-7':{post:[['nausicaa','Ulisse torna a casa. Io la mia la conosco a memoria: vorrei vedere il resto.'],['bramante','Il resto è pieno di mulini. Vi farei strada io, se permettete.'],['nausicaa','E se vi perdete?'],['bramante','Allora ci perdiamo in due. È già un progresso.'],['silvana','(piano) Guarda che lui si perde sempre.'],['nausicaa','(sorride) L\'ho capito. Vengo lo stesso.']]},
 '12-1':{post:[['bramante','(rigido sul molo) Donna Nausicaa, questa nave dondola.'],['nausicaa','Le navi dondolano, cavaliere.'],['bramante','Anche in porto?'],['nausicaa','(gli prende il braccio) Soprattutto in porto. Respirate.']]},
 '12-4':{post:[['nausicaa','Stanotte avete fatto la guardia davanti alla mia tenda. Fino all\'alba.'],['bramante','C\'era una minaccia.'],['nausicaa','Quale?'],['bramante','Un gabbiano. Molto insistente.']]},
 '14-6':{post:[['bramante','Devo confessarvi una cosa. L\'armatura era di mio padre. Nessuno mi ha mai nominato cavaliere.'],['nausicaa','Lo so. C\'è il suo nome inciso sotto lo spallaccio.'],['bramante','E non avete detto niente?'],['nausicaa','Aspettavo che vi pesasse un po\' meno.']]},
 '18-5':{post:[['nausicaa','Sir Bramante. In ginocchio.'],['bramante','Ho perso qualcosa?'],['nausicaa','(solleva la spada piegata) Sono figlia di re, e questo mi è concesso. Alzatevi, cavaliere. Stavolta per davvero.'],['bramante','(con la voce rotta) … Non si vede niente, con quest\'elmo.'],['nausicaa','Allora toglietelo.'],['bramante','(si toglie l\'elmo) Ecco. Adesso vedo benissimo.'],['brace','Si sono baciati! L\'ho visto io! Fuori i soldi della scommessa!'],['lumen','Annotato nel diario: da oggi, dove va uno va anche l\'altra.']]},
 '20-4':{post:[['bramante','Ho ispezionato le mura, cara. Solidissime.'],['nausicaa','Ci hai sbattuto contro.'],['bramante','Ispezione approfondita.']]},
 '31-2':{post:[['bramante','Una tavola rotonda! Senza capotavola! E dove mi siedo per fare bella figura?'],['nausicaa','Accanto a me.'],['bramante','(si siede) Ecco fatto. Artù, potete cominciare.']]},
 '37-4':{post:[['bramante','Un paladino che perde il senno per amore. Che esagerazione.'],['nausicaa','Ieri hai sfidato un mulino perché mi aveva spettinata.'],['bramante','Era recidivo.']]},
 '42-4':{post:[['nausicaa','Raccontami una storia, come fa Sherazade.'],['bramante','C\'era una volta un cavaliere bellissimo…'],['nausicaa','Quella vera.'],['bramante','… C\'era una volta un uomo che aveva paura di non servire a niente. Poi qualcuno gli offrì del pane.']]},
 '54-4':{post:[['bramante','(davanti a un dipinto) Potrei farmi ritrarre. A cavallo.'],['nausicaa','Non hai un cavallo.'],['bramante','Per questo serve un pittore bravo.']]},
 '57-4':{post:[['bramante','Dietro il mio scudo, amore mio!'],['nausicaa','Vieni tu dentro la mia onda.'],['bramante','… Facciamo tutte e due le cose.']]},
 '65-4':{post:[['munchhausen','Una volta ho attraversato il cielo a cavallo di una palla di cannone.'],['bramante','Io una volta ho offerto il braccio a una principessa. E lei è rimasta.'],['munchhausen','(ci pensa su) Questa non la crederà nessuno.'],['nausicaa','Eppure, tra le due, è quella vera.']]},
 '71-2':{post:[['dartagnan','Uno per tutti…'],['bramante','… e tutti per la merenda!'],['nausicaa','Ha fame. Quando ha fame cita male.']]},
 '87-4':{post:[['bramante','Una nave che affonda apposta. Chi l\'ha pensata era molto confuso.'],['nausicaa','(gli stringe la mano) Guarda fuori, non in basso.'],['bramante','(guarda dall\'oblò) … È casa tua, vista da sotto.']]},
 '100-4':{post:[['nausicaa','A Scheria le porte si lasciavano accostate. Nel caso arrivasse qualcuno.'],['bramante','Un muro così lo caricherei volentieri.'],['nausicaa','A testa bassa?'],['bramante','Con te accanto, a testa alta.']]},
 '104-4':{post:[['nausicaa','Scheria è a una porta di distanza. Potrei tornare.'],['bramante','(raddrizza le spalle) Ti porto i bagagli. Poi resto sulla riva e saluto. Sono bravo a salutare.'],['nausicaa','Ho detto che potrei. Casa mia, però, adesso ha i baffi.'],['bramante','(si soffia il naso nel pennacchio) … È la ruggine.']]}};
function cpDone(id){return(S.stars[id]||0)>0}
function cpOf(a,b){return COPPIE.find(c=>c.a===a&&(!b||c.b===b)||c.b===a&&(!b||c.a===b))}
/* fase della coppia a-b (0 se non lo sono) */
function cpLv(a,b){const c=cpOf(a,b);return c?cpDone(c.c)?2:cpDone(c.m)?1:0:0}
/* in squadra insieme e già innamorati */
function cpIn(ids){return COPPIE.find(c=>ids.includes(c.a)&&ids.includes(c.b)&&cpLv(c.a,c.b)>0)}
/* condizioni nuove per le battute: {own:id,v} = reclutato o no; {cp:n} = la prima coppia è almeno alla fase n */
{const f=stoIf;stoIf=c=>c&&c.own?!!(HERO[c.own]&&owned(HERO[c.own]))===c.v:c&&c.cp?cpLv(COPPIE[0].a)>=c.cp:f(c)}
Object.entries(CP_STO).forEach(([id,x])=>{const st=STORY[id]=STORY[id]||{};['pre','post'].forEach(k=>{if(x[k])st[k]=[...(st[k]||[]),...x[k]]})});
/* in battaglia, se sono in squadra insieme, si aggiungono le loro frasi; nella biografia compare il legame */
COPPIE.forEach(c=>[[c.a,c.b],[c.b,c.a]].forEach(([id,o])=>{const h=HERO[id],q=h.q,b=h.bio;
 Object.defineProperty(h,'q',{configurable:true,enumerable:true,get(){return cpIn(typeof TEAM!=='undefined'?TEAM.map(u=>u.id):[])===c?[...q,...c.q[id],...c.q[id]]:q}});
 Object.defineProperty(h,'bio',{configurable:true,enumerable:true,get(){return cpLv(id,o)>1?b+' Fa coppia fissa con '+HERO[o].name+'.':b}})}));
/* scheda del personaggio: la coppia e la loro storia da rivedere */
{const f=indHTML;indHTML=h=>{const c=cpOf(h.id),r=f(h);if(!c)return r;const o=c.a===h.id?c.b:c.a,l=cpLv(h.id,o);if(!l)return r;
 return r+`<div class="cpb"><img src="${heroChibi(HERO[o])}" alt=""><span><b>${l>1?'In coppia con':'Ha un debole per'} ${esc(HERO[o].name)}</b>${afH(afV(afPts(h.id,o)))}</span><button type="button" class="btn2" data-cpst="${c.a}">La loro storia</button></div>`}}
const cpStory=c=>Object.entries(CP_STO).filter(([id])=>cpDone(id)).flatMap(([,x])=>[...(x.pre||[]),...(x.post||[])]).filter(l=>!(l[2]&&l[2].own));
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cpst]');if(b){e.stopPropagation();playDialog(cpStory(cpOf(b.dataset.cpst)))}},true);
NEWS.unshift('❤️ Sir Bramante e Nausicaa: una storia d\'amore nata sulla spiaggia dei Feaci. Insieme in squadra sono più forti');
