{
const EL={fire:{n:'Fuoco',c:'#ff5a2a',d:'#8f1a08',l:'#ffd0a0'},light:{n:'Luce',c:'#ffc531',d:'#8a5a00',l:'#fff5c4'},earth:{n:'Terra',c:'#4fd16a',d:'#11602a',l:'#d4ffd0'},water:{n:'Acqua',c:'#3aa0ff',d:'#0a3a8a',l:'#cfeaff'}};
const ELS=Object.keys(EL);
/* icone minimal dei menu (Squadra e Bottega): tratto oro sottile, piccole campiture */
const UIC=(()=>{const hx=(x,y,r)=>`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i+Math.PI/6;return(x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1)}).join(' ')}"/>`,sv=b=>`<svg class="uic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`,F='fill="currentColor" fill-opacity=".28"';
 return{form:sv(`<g ${F}>${hx(12,5.2,3.6)}${hx(5.6,12,3.6)}${hx(18.4,12,3.6)}${hx(12,18.8,3.6)}</g>`),
  /* pezzo di puzzle classico: incastri sporgenti in alto e a destra, rientranti a sinistra e in basso (definitivo) */
  ric:sv(`<path d="M4 7h4.2c.4 0 .6-.4.4-.8A2.6 2.6 0 0 1 11 2.6a2.6 2.6 0 0 1 2.4 3.6c-.2.4 0 .8.4.8H18v4.2c0 .4.4.6.8.4a2.6 2.6 0 0 1 3.6 2.4 2.6 2.6 0 0 1-3.6 2.4c-.4-.2-.8 0-.8.4V21h-4.2c-.4 0-.6-.4-.4-.8a2.6 2.6 0 0 0-2.4-3.6 2.6 2.6 0 0 0-2.4 3.6c.2.4 0 .8-.4.8H4v-4.2c0-.4.4-.6.8-.4a2.6 2.6 0 0 0 3.6-2.4 2.6 2.6 0 0 0-3.6-2.4c-.4.2-.8 0-.8-.4z" fill="currentColor" fill-opacity=".45"/>`),
  zaino:sv(`<path d="M8.5 7V5.8a3.5 3.5 0 0 1 7 0V7"/><rect x="4.5" y="7" width="15" height="14" rx="4.5"/><path d="M8 13.5h8v4H8z" ${F}/><path d="M12 13.5v1.6"/>`),
  eroe:sv(`<path d="M12 3.2l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.5l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" ${F}/>`),
  pers:sv(`<circle cx="9" cy="8.3" r="3.3" ${F}/><path d="M3.3 19.5c.6-3.7 2.9-5.7 5.7-5.7s5.1 2 5.7 5.7"/><circle cx="16.8" cy="9.3" r="2.6"/><path d="M15.6 13.9c2.7-.3 4.6 1.5 5.1 4.6"/>`),
  carte:sv(`<rect x="5.5" y="3" width="13" height="18" rx="2.5"/><path d="M12 8.2l1.3 2.6 2.8.4-2 2 .5 2.8-2.6-1.4-2.6 1.4.5-2.8-2-2 2.8-.4z" ${F}/>`),
  ogg:sv(`<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z" ${F}/><path d="M12 7.5v9M8.5 11h7"/>`),
  coll:sv(`<path d="M3 6c3-1.6 6-1.6 9 .6 3-2.2 6-2.2 9-.6v12.2c-3-1.6-6-1.6-9 .6-3-2.2-6-2.2-9-.6z"/><path d="M12 6.6V19.2"/><path d="M5.5 9.5c1.6-.6 3-.6 4.3.1M14.2 9.6c1.3-.7 2.7-.7 4.3-.1" opacity=".7"/>`),
  hgG:`<svg class="hgi" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="hgGg" x1="0" x2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#ffc531"/><stop offset="1" stop-color="#b97a10"/></linearGradient></defs><path d="M6 2.5h12v2.2c0 3-2.4 4.9-4.2 6.3v2c1.8 1.4 4.2 3.3 4.2 6.3v2.2H6v-2.2c0-3 2.4-4.9 4.2-6.3v-2C8.4 9.6 6 7.7 6 4.7z" fill="url(#hgGg)" stroke="#6a4208" stroke-width="1.2" stroke-linejoin="round"/><path d="M8.6 5.5h6.8c-.5 1.6-2 2.7-3.4 3.6-1.4-.9-2.9-2-3.4-3.6zM8.4 19c.5-1.9 2.1-3 3.6-3.8 1.5.8 3.1 1.9 3.6 3.8z" fill="#7a3a00" opacity=".55"/></svg>`,
  hgS:`<svg class="hgi" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="hgSg" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9d3e2"/><stop offset="1" stop-color="#6e7a8e"/></linearGradient></defs><path d="M6 2.5h12v2.2c0 3-2.4 4.9-4.2 6.3v2c1.8 1.4 4.2 3.3 4.2 6.3v2.2H6v-2.2c0-3 2.4-4.9 4.2-6.3v-2C8.4 9.6 6 7.7 6 4.7z" fill="url(#hgSg)" stroke="#3a4250" stroke-width="1.2" stroke-linejoin="round"/><path d="M8.6 5.5h6.8c-.5 1.6-2 2.7-3.4 3.6-1.4-.9-2.9-2-3.4-3.6zM8.4 19c.5-1.9 2.1-3 3.6-3.8 1.5.8 3.1 1.9 3.6 3.8z" fill="#2a3446" opacity=".5"/></svg>`,
  dia:sv(`<path d="M7 4h10l4 5-9 11L3 9z" ${F}/><path d="M3 9h18M12 20 8.5 9 10 4M12 20l3.5-11L14 4"/>`)}})();
/* classi originali: 1 Guerriero (rosso), 2 Mago (blu), 3 Arciere (verde), 4 Ladro (giallo), 0 tutte */
const CLS={0:'Tutte le classi',1:'Guerriero',2:'Mago',3:'Arciere',4:'Ladro'};
/* colore fisso di ogni classe: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo */
const CLSC={0:'#8d96a8',1:'#e0453a',2:'#3a7bff',3:'#3fbf5c',4:'#f2c230'};
/* key = curva originale ATK/HP/EXP (card_atk/card_hp/card_exp.json), una fascia per rarità */
const HEROES=[
 {id:'brace',name:'Brace',el:'fire',cls:1,key:101,r:3,chibi:'warriorChibi',card:'warriorCard',sc:100/243,pos:[118,350],
  sk:{id:'exec',n:'Esecuzione',d:'Colpisce tutti i nemici con ATK ×4.',cd:5}},
 {id:'aurea',name:'Aurea',el:'light',cls:4,key:51,r:2,chibi:'rogueChibi',card:'rogueCard',sc:100/210,pos:[62,302],
  sk:{id:'paint',n:'Cambio colore',d:'Fino a 5 gemme del colore più diffuso diventano gialle.',cd:3}},
 {id:'silvana',name:'Silvana',el:'earth',cls:3,key:51,r:2,chibi:'archerChibi',card:'archerCard',sc:100/210,pos:[226,350],
  sk:{id:'arrows',n:'Frecce ×3',d:'Trasforma 3 gemme in blocchi Freccia.',cd:5}},
 {id:'nerea',name:'Nerea',el:'water',cls:2,key:51,r:2,chibi:'mageChibi',card:'mageCard',sc:100/210,pos:[188,302],
  sk:{id:'heal',n:'Cura',d:'Ripristina il 20% degli HP massimi della squadra.',cd:4}}];
/* personaggi reclutabili: uno per mondo, parodie di figure celebri o di stereotipi di genere.
   join = livello boss del capitolo; need = stelle minime nei livelli 1-5 del capitolo (più alta per i più rari) */
HEROES.forEach(h=>{h.start=1});
/* correzione di scala delle chibi in battaglia, perché abbiano tutte un'altezza simile */
const HSZ={};
/* proporzioni dei chibi in battaglia: fattore per file, così le teste hanno più o meno la stessa grandezza (riferimento: reclute standard).
   Misurato a occhio sul confronto affiancato del 19/12; i chibi delle reclute sono già uniformi */
const CHIBI_SC={'spr_gala_bramante.webp':1.25,'spr_gala_nausicaa.webp':1.1,'spr_gala_brace.webp':1.1,'spr_gala_nerea.webp':1.15,'spr_gala_silvana.webp':1.1,'spr_gala_aurea.webp':1.1,'hero_archerChibi.png':1.1,'hero_bramanteChibi.png':1.05,'hero_cesareChibi.png':1.05,'hero_cleopatraChibi.png':1.05,'hero_elenaChibi.png':0.95,'hero_grifoChibi.png':0.95,'hero_ix9Chibi.png':0.95,'hero_kaoriChibi.png':0.95,'hero_tomoeChibi.png':1.15,'hero_vipraChibi.png':1.05,'hero_warriorChibi.png':1.1,'spr_alt_nerea.webp':1.35,'spr_alt_rubina.webp':1.05,'spr_alt_silvana.webp':1.15,'spr_rc_agnese.webp':1.1,'spr_rc_alessandro.webp':1.1,'spr_rc_alessandro_v1.webp':1.15,'spr_rc_antarah.webp':1.05,'spr_rc_arendt.webp':1.1,'spr_rc_artu.webp':1.05,'spr_rc_artu_v1.webp':1.15,'spr_rc_aurore.webp':1.05,'spr_rc_aurore_v1.webp':1.1,'spr_rc_axotas.webp':1.1,'spr_rc_axotas_v1.webp':1.2,'spr_rc_bradamante.webp':1.05,'spr_rc_catalhoyuk_v1.webp':1.15,'spr_rc_cavour.webp':1.05,'spr_rc_cavour_v1.webp':1.2,'spr_rc_cerulario_v1.webp':1.05,'spr_rc_clelia.webp':1.1,'spr_rc_clelia_v1.webp':1.1,'spr_rc_cole_v1.webp':1.2,'spr_rc_colombo.webp':1.05,'spr_rc_colombo_v1.webp':1.05,'spr_rc_crisanto.webp':1.05,'spr_rc_crisanto_v1.webp':1.1,'spr_rc_cristinabelgiojoso.webp':1.05,'spr_rc_cristinabelgiojoso_v1.webp':1.05,'spr_rc_cromagn.webp':1.05,'spr_rc_cromagn_v1.webp':1.15,'spr_rc_curie.webp':1.15,'spr_rc_dartagnan.webp':1.1,'spr_rc_dartagnan_v1.webp':1.15,'spr_rc_dhuoda.webp':1.1,'spr_rc_dhuoda_v1.webp':1.1,'spr_rc_dihya_v1.webp':1.05,'spr_rc_elenaflavia.webp':1.1,'spr_rc_elenaflavia_v1.webp':1.1,'spr_rc_elizabethfry.webp':1.05,'spr_rc_elizabethfry_v1.webp':1.05,'spr_rc_elizabethlavenza_v1.webp':1.15,'spr_rc_enheduanna.webp':1.15,'spr_rc_enheduanna_v1.webp':1.1,'spr_rc_eracle.webp':1.05,'spr_rc_eracle_v1.webp':1.05,'spr_rc_fioccogiada.webp':1.05,'spr_rc_fioccogiada_v1.webp':1.05,'spr_rc_galileo.webp':1.1,'spr_rc_galileo_v1.webp':1.15,'spr_rc_gandhi.webp':1.1,'spr_rc_gandhi_v1.webp':1.1,'spr_rc_gilgamesh.webp':1.2,'spr_rc_gilgamesh_v1.webp':1.2,'spr_rc_giustiniani.webp':1.1,'spr_rc_giustiniani_v1.webp':1.1,'spr_rc_gorbaciov.webp':1.1,'spr_rc_gorbaciov_v1.webp':1.1,'spr_rc_guanyu.webp':1.05,'spr_rc_guanyu_v1.webp':1.15,'spr_rc_gulliver.webp':1.1,'spr_rc_gulliver_v1.webp':1.1,'spr_rc_harriet.webp':1.1,'spr_rc_harriet_v1.webp':1.1,'spr_rc_hiram.webp':1.3,'spr_rc_hiram_v1.webp':1.25,'spr_rc_ichabod.webp':1.25,'spr_rc_ichabod_v1.webp':1.15,'spr_rc_ida.webp':1.05,'spr_rc_ida_v1.webp':1.2,'spr_rc_ilse.webp':1.05,'spr_rc_ilse_v1.webp':1.05,'spr_rc_ipazia.webp':1.05,'spr_rc_ipazia_v1.webp':1.05,'spr_rc_iska.webp':1.25,'spr_rc_iska_v1.webp':1.2,'spr_rc_jackcalloway.webp':1.15,'spr_rc_jackcalloway_v1.webp':1.15,'spr_rc_jeanvaljean.webp':1.1,'spr_rc_jeanvaljean_v1.webp':1.1,'spr_rc_katharina.webp':1.15,'spr_rc_katharina_v1.webp':1.1,'spr_rc_kennedy.webp':1.1,'spr_rc_kennedy_v1.webp':1.1,'spr_rc_khwarizmi.webp':1.1,'spr_rc_khwarizmi_v1.webp':1.1,'spr_rc_kollontaj.webp':1.1,'spr_rc_kollontaj_v1.webp':1.1,'spr_rc_kweaponxr.webp':1.1,'spr_rc_lagertha.webp':1.1,'spr_rc_lagertha_v1.webp':1.1,'spr_rc_leif.webp':1.05,'spr_rc_leif_v1.webp':1.2,'spr_rc_leonardo.webp':1.25,'spr_rc_leonardo_v1.webp':1.15,'spr_rc_linchong.webp':1.1,'spr_rc_linchong_v1.webp':1.1,'spr_rc_liqingzhao.webp':1.05,'spr_rc_liqingzhao_v1.webp':1.05,'spr_rc_luigixiv.webp':1.15,'spr_rc_luigixiv_v1.webp':1.2,'spr_rc_maitreyi.webp':1.1,'spr_rc_maitreyi_v1.webp':1.1,'spr_rc_malika.webp':1.1,'spr_rc_malika_v1.webp':1.15,'spr_rc_malinche.webp':1.1,'spr_rc_malinche_v1.webp':1.05,'spr_rc_mara.webp':1.1,'spr_rc_mara_v1.webp':1.05,'spr_rc_margot.webp':1.1,'spr_rc_margot_v1.webp':1.05,'spr_rc_matilde.webp':1.2,'spr_rc_matilde_v1.webp':1.15,'spr_rc_munchhausen.webp':1.05,'spr_rc_munchhausen_v1.webp':1.05,'spr_rc_nancywake.webp':1.05,'spr_rc_nancywake_v1.webp':1.05,'spr_rc_nausicaa.webp':1.15,'spr_rc_nausicaa_v1.webp':1.2,'spr_rc_nayeli_v1.webp':1.1,'spr_rc_nemo.webp':1.05,'spr_rc_nemo_v1.webp':1.1,'spr_rc_nia.webp':1.05,'spr_rc_nia_v1.webp':1.05,'spr_rc_odoacre.webp':1.05,'spr_rc_odoacre_v1.webp':1.05,'spr_rc_olympe_v1.webp':1.15,'spr_rc_pericle.webp':1.1,'spr_rc_pericle_v1.webp':1.1,'spr_rc_ramiro.webp':1.1,'spr_rc_ramiro_v1.webp':1.15,'spr_rc_rashid.webp':1.05,'spr_rc_rashid_v1.webp':1.1,'spr_rc_rexvalentine.webp':1.05,'spr_rc_rexvalentine_v1.webp':1.2,'spr_rc_richelieu.webp':1.1,'spr_rc_richelieu_v1.webp':1.15,'spr_rc_rosalia.webp':1.05,'spr_rc_rosalia_v1.webp':1.1,'spr_rc_rubina.webp':1.1,'spr_rc_rubina_v1.webp':1.1,'spr_rc_saladino.webp':1.1,'spr_rc_saladino_v1.webp':1.1,'spr_rc_selvaggia.webp':1.1,'spr_rc_selvaggia_v1.webp':1.1,'spr_rc_simplicius_v1.webp':1.15,'spr_rc_sohayato.webp':1.15,'spr_rc_sohayato_v1.webp':1.05,'spr_rc_sorghaghtani.webp':1.05,'spr_rc_talestri.webp':1.15,'spr_rc_talestri_v1.webp':1.15,'spr_rc_tancredi.webp':1.05,'spr_rc_tancredi_v1.webp':1.05,'spr_rc_tanit.webp':1.05,'spr_rc_teodolinda.webp':1.05,'spr_rc_teodolinda_v1.webp':1.1,'spr_rc_teofano.webp':1.15,'spr_rc_teofano_v1.webp':1.15,'spr_rc_titocallido.webp':1.1,'spr_rc_titocallido_v1.webp':1.1,'spr_rc_vedovaqing.webp':1.05,'spr_rc_vedovaqing_v1.webp':1.05,'spr_rc_vera.webp':1.05,'spr_rc_vera_v1.webp':1.1,'spr_rc_voltaire.webp':1.05,'spr_rc_voltaire_v1.webp':1.1,'spr_rc_washington.webp':1.05,'spr_rc_washington_v1.webp':1.05,'spr_rc_wilson.webp':1.15,'spr_rc_wilson_v1.webp':1.05,'spr_rc_wukong.webp':1.1,'spr_rc_wukong_v1.webp':1.15,'spr_rc_zero.webp':1.1,'spr_rc_zero_v1.webp':1.05,'spr_rc_zhangqian.webp':1.05,'spr_xm_aurea.webp':1.15,'spr_xm_nerea.webp':1.2,'v1_braceChibi.png':1.15,'v1_bramanteChibi.png':1.5,'v1_cesareChibi.png':0.95,'v1_cleopatraChibi.png':1.15,'v1_elenaChibi.png':1.1,'v1_ix9Chibi.png':1.15,'v1_kaoriChibi.png':1.3,'v1_nereaChibi.png':1.25,'v1_rancoreChibi.png':1.1,'v1_tomoeChibi.png':1.15,'v1_vipraChibi.png':1.1};
const chibiSc=im=>{const f=((im&&im.src)||'').split('/').pop().split('?')[0];return CHIBI_SC[f]||1};
HEROES.push(
 {id:'bramante',name:'Sir Bramante',el:'fire',cls:1,key:1,r:1,chibi:'bramanteChibi',card:'bramanteCard',ch:1,need:8,
  sk:{id:'guard',n:'Scudo d\'onore',d:'Per i prossimi 2 attacchi nemici la squadra subisce metà danni.',cd:4},
  ps:{id:'def',d:'Passiva: la squadra subisce il 10% di danni in meno.'},
  bio:'Cavaliere errante convinto di essere il più grande eroe della Valle. Carica i mulini a vento, perde, e riparte più fiero di prima.',
  q:['Avanti, per l\'onore e per la merenda!','Quel mulino mi ha guardato storto. Di nuovo.','Un cavaliere non arretra. Al massimo, avanza all\'indietro.']},
 {id:'cesare',name:'Giulio Cesare',el:'fire',cls:1,key:51,r:2,chibi:'cesareChibi',card:'cesareCard',ch:4,need:10,
  sk:{id:'legion',n:'Veni, vidi, vici',d:'Colpisce il bersaglio con ATK ×6.',cd:5},
  ps:{id:'atkbuf',d:'Passiva: +10% ATK a tutta la squadra.'},
  bio:'Generale vanitoso e geniale, parla di sé in terza persona e detta le proprie memorie anche durante la battaglia.',
  q:['Cesare è arrivato. Cesare ha visto. Ora tocca a voi applaudire.','Scrivete: «la squadra vinse grazie a Cesare».','Il dado è tratto. E l\'ho tratto io.']},
 {id:'cleopatra',name:'Cleopatra',el:'water',cls:2,key:101,r:3,chibi:'cleopatraChibi',card:'cleopatraCard',ch:5,need:11,
  sk:{id:'tide',n:'Piena del Nilo',d:'6 gemme diventano blu.',cd:4},
  ps:{id:'bias',el:'water',d:'Passiva: dalla board cadono più gemme blu.'},
  bio:'Regina, maga e diplomatica: ottiene sempre ciò che vuole, e di solito con un solo sguardo.',
  q:['Inchinatevi. Oppure no: mi piace anche quando resistete.','Le regine non combattono. Le regine decidono chi vince.','Un sorriso, e il Nilo cambia corso.']},
 {id:'elena',name:'Elena',el:'light',cls:4,key:51,r:2,chibi:'elenaChibi',card:'elenaCard',ch:6,need:10,
  sk:{id:'charm',n:'Bellezza fatale',d:'Tutti i nemici ritardano il prossimo attacco di 2 turni.',cd:5},
  ps:{id:'stun',d:'Passiva: ogni attacco ha il 15% di probabilità di ritardare il nemico colpito.'},
  bio:'Il volto che fece salpare mille navi. Stanca di essere contesa, ha deciso di scegliere da sola, con un pugnale sempre a portata di mano.',
  q:['Mille navi per me? Bastava chiedere.','Guardami pure. È l\'ultima cosa che vedrai.','Le guerre le iniziano gli uomini. Le finisco io.']},
 {id:'tomoe',name:'Tomoe Gozen',el:'earth',cls:3,key:101,r:3,chibi:'tomoeChibi',card:'tomoeCard',ch:7,need:11,
  sk:{id:'volley',n:'Pioggia di frecce',d:'5 frecce da ATK ×1,5 su nemici a caso.',cd:4},
  ps:{id:'firstcrit',d:'Passiva: il primo colpo di ogni ondata infligge danno doppio.'},
  bio:'Arciera e samurai leggendaria, di poche parole e di mira infallibile. Considera le chiacchiere uno spreco di frecce.',
  q:['Una freccia. Un nemico.','Parlate meno, mirate meglio.','Il vento è a favore. Il destino, anche.']},
 {id:'kaori',name:'Kaori',el:'fire',cls:1,key:101,r:3,chibi:'kaoriChibi',card:'kaoriCard',ch:8,need:11,
  sk:{id:'aura',n:'Pugno dell\'aura',d:'ATK ×8 sul bersaglio; costa il 10% degli HP della squadra.',cd:5},
  ps:{id:'lowhp',d:'Passiva: sotto il 30% di HP la sua ATK aumenta del 50%.'},
  bio:'Studentessa dell\'Accademia, urla il nome di ogni colpo, si allena sempre e mangia per dieci. Più è nei guai, più diventa forte.',
  q:['Non mi arrendo! È il mio stile di vita!','Aspettate, prima devo urlare il nome della mossa!','Dopo la battaglia: polpette di riso per tutti!']},
 {id:'rancore',name:'Rancore',el:'light',cls:4,key:201,r:4,chibi:'rancoreChibi',card:'rancoreCard',ch:9,need:12,
  sk:{id:'smoke',n:'Fumogeno e lame',d:'Colpisce tutti i nemici con ATK ×3; la squadra recupera il 10% di HP.',cd:5},
  ps:{id:'regen',d:'Passiva, fattore rigenerante: la squadra recupera il 3% degli HP massimi ogni turno.'},
  bio:'Vigilante notturno, ricco, scontroso e quasi immortale: le ferite si chiudono da sole, il cattivo umore mai. Ha un gadget per tutto.',
  q:['Io lavoro da solo. Oggi faccio un\'eccezione.','Le ferite guariscono. Il rancore resta.','Ho un gadget per questo. Ho un gadget per tutto.']},
 {id:'vipra',name:'Vipra',el:'water',cls:2,key:101,r:3,chibi:'vipraChibi',card:'vipraCard',ch:10,need:11,
  sk:{id:'hack',n:'Hackeraggio',d:'Ripulisce la board da blocchi, sigilli e bombe; crea 2 blocchi abilità.',cd:5},
  ps:{id:'clean',d:'Passiva: a ogni turno libera una gemma bloccata, ardente o murata.'},
  bio:'Hacker di strada con un serpente digitale tatuato addosso. Ruba alle corporazioni, flirta con chiunque, non si fida di nessuno.',
  q:['Password? Me la dici tu o me la prendo io?','Sistemi violati: tre. Cuori violati: non li conto.','Il firewall era carino. Peccato.']},
 {id:'ix9',name:'IX-9',el:'earth',cls:3,key:201,r:4,chibi:'ix9Chibi',card:'ix9Card',ch:11,need:12,
  sk:{id:'barrage',n:'Raffica al plasma',d:'3 raffiche su tutti i nemici da ATK ×2.',cd:5},
  ps:{id:'multi',d:'Passiva: i suoi attacchi colpiscono due volte (il secondo colpo al 40%).'},
  bio:'Androide da combattimento venuto dal futuro, programmata per una missione che non ricorda. Impara l\'umorismo, con scarsi risultati.',
  q:['Bersaglio acquisito.','Analisi: probabilità di vittoria 99,7%. Arrotondo per eccesso.','Tornerò. È una promessa, non una minaccia.']},
 /* ---- Ospiti: eroi fuori dalla storia, si ottengono con una sfida speciale (Battaglia) ---- */
 {id:'grifo',name:'Grifo',el:'fire',cls:1,key:201,r:4,chibi:'grifoChibi',card:'grifoCard',ch:3,need:0,guest:1,join:'ev-grifo',
  sk:{id:'volley',n:'Unghiate a raffica',d:'5 tagli da ATK ×1,5 su nemici a caso.',cd:4},
  ps:{id:'multi',d:'Passiva: ogni suo attacco colpisce due volte (il secondo colpo al 40%).'},
  bio:'Uomo-tasso delle montagne, basso, largo e di pessimo umore. Le Pietre Spirituali gli hanno fatto spuntare artigli di cristallo: da allora scava, ringhia e non chiede il permesso a nessuno.',
  q:['Non sono burbero. Sono tasso.','Tre artigli per mano. Fate voi i conti.','Disturbate la mia tana un\'altra volta e vi scavo una fossa. Larga.']});
HEROES.filter(h=>!h.start).forEach(h=>{A[h.chibi]='img/hero_'+h.chibi+'.png?v=3';A[h.card]='img/hero_'+h.card+'.jpg'});
Object.assign(HEROES[0],{ps:null,bio:'Guerriera impulsiva, prima colpisce e poi chiede. Il fuoco le scorre nelle vene, e a volte anche nei capelli.',q:['Chi devo prendere a spadate?','Ancora!','Il fuoco risolve tutto.']});
Object.assign(HEROES[1],{ps:null,bio:'Ladra elegante con un debole per l\'oro e per i piani complicati.',q:['Questo lo aggiungo al conto.','Nessuno guarda in alto. Mai.','Prendere in prestito non è rubare.']});
Object.assign(HEROES[2],{ps:null,bio:'Arciera della foresta, parla con gli alberi e mira al cuore dei problemi.',q:['Il vento è dalla mia.','Silenzio. Ascoltate la foresta.','Una freccia basta.']});
Object.assign(HEROES[3],{ps:null,bio:'Maga studiosa, curiosa e precisa. Ha sempre una risposta, spesso anche due.',q:['Interessante.','Ho letto qualcosa a riguardo.','Brace, no.']});
const HERO=Object.fromEntries(HEROES.map(h=>[h.id,h]));
const owned=h=>!!(S.heroes[h.id]&&S.heroes[h.id].own);
/* il colore (e quindi le gemme che attivano l'eroe) dipende sempre dalla classe: Guerriero rosso, Mago blu, Arciere verde, Ladro giallo */
const CLS_EL={1:'fire',2:'water',3:'earth',4:'light'};HEROES.forEach(h=>h.el=CLS_EL[h.cls]);
const heroByEl=el=>HEROES.find(h=>h.el===el);
/* evoluzione a duplicati (come nei giochi di carte collezionabili): copie + oro; ogni grado aumenta le statistiche e cambia la cornice */
const EVN=[1,2,3,4,5,6,7].map(n=>'Evoluzione '+n),EVC=[5,10,20,30,40,50],EVG=[2500,10000,20000,30000,40000,50000],EVM=[1,1.08,1.17,1.27,1.38,1.5,1.65];
const hev=h=>(S.heroes[h.id]&&S.heroes[h.id].ev)||0;
const VER={h:{r:5,n:'Illustrazione',b:1,v:1,fx:''}},VORD=['h'];
const hver=h=>'h';/* una sola carta per personaggio: le varianti sono costumi (costumi.js) */
const evCls=n=>Array.from({length:n},(_,i)=>' e'+(i+1)).join('')+(n?' ev'+n:'');
/* ===== RARITÀ DELLE CARTE (eroi, reclute, varianti e oggetti) =====
   Tutte partono da Comune. Due carte uguali della stessa rarità si fondono in una della rarità successiva:
   C → NC → R → SR → UR → M → L → LMAX. Ogni rarità alza statistiche e tetto di livello.
   Eroi: le copie Comuni restano in collezione (cards['h:id'] / cards['v:id']), le rarità superiori in S.heroes[id].rk / .rkv.
   Oggetti: x.s è la rarità dell'esemplare (0 = C … 7 = LMAX). */
const RK=[{k:'C',n:'Comune',c:'#d6dde8'},{k:'NC',n:'Non comune',c:'#39ff6a'},{k:'R',n:'Rara',c:'#2fa8ff'},{k:'SR',n:'Super rara',c:'#ff9a1a'},{k:'UR',n:'Ultra rara',c:'#c04bff'},{k:'M',n:'Mitica',c:'#ff2a4a'},{k:'L',n:'Leggendaria',c:'#ffd21a'},{k:'LMAX',n:'Leggendaria MAX',c:'#ffffff'}],RKMAX=7;
const RKM=[1,1.15,1.32,1.52,1.75,2.05,2.45,3.2],RCAP=[30,35,40,45,50,55,60,70],FUSG=[0,500,1500,4000,12000,35000,100000,300000];
const NEON={0:'#e8eef8',1:'#ff3b30',2:'#2f8bff',3:'#34ff6a',4:'#ffe01a'};
/* copie per rarità di una linea ('h' carta base, 'v' variante) */
function rkCounts(h,line){const st=S.heroes[h.id],k=line==='v'?'rkv':'rk',c=S.cs&&S.cs.cards||{};if(!st[k])st[k]=[0,0,0,0,0,0,0,0];const a=st[k].slice();a[0]=c[line+':'+h.id]||0;return a}
function rkOf(h,line){line=line||'h';const a=rkCounts(h,line);for(let r=RKMAX;r>0;r--)if(a[r]>0)return r;return 0}
const hrk=h=>rkOf(h);let lvCap=h=>RCAP[hrk(h)];
/* una recluta entra in squadra come carta Comune: al livello medio della squadra, ma mai oltre il tetto della sua rarità (Comune = 30) */
function joinLv(h){const st=S.heroes[h.id],av=Math.round(S.team.reduce((a,id)=>a+S.heroes[id].lv,0)/S.team.length),cap=RCAP[hrk(h)];if(st.lv<av){st.lv=Math.max(1,Math.min(cap,av));st.exp=0}if(st.lv>cap){st.lv=cap;st.exp=0}}
function rkSet(h,line,r,n){const st=S.heroes[h.id];if(r===0){ensureC().cards[line+':'+h.id]=n}else{const k=line==='v'?'rkv':'rk';if(!st[k])st[k]=[0,0,0,0,0,0,0,0];st[k][r]=n}}
/* carte necessarie per fondere dal rango r: 2, ma 3 per l'ultima fusione (rango 6 → 7) (riequilibrio dic 2026) */
const FUSN=r=>r>=6?3:2;
const canFuse=(h,line,r)=>r<RKMAX&&rkCounts(h,line)[r]>=FUSN(r)&&S.gold>=FUSG[r+1];
function doFuse(h,line,r){if(!canFuse(h,line,r))return false;const a=rkCounts(h,line);rkSet(h,line,r,a[r]-FUSN(r));rkSet(h,line,r+1,a[r+1]+1);S.gold-=FUSG[r+1];save();setGold();return true}
const rkLabel=r=>`<span class="rkb rkb${r}" style="--nc:${RK[r].c}">${RK[r].k}</span>`,rkStars=r=>'★'.repeat(r+1);
const ISTAR=[1,1.3,1.7,2.2,2.8,3.5,4.3,5.2];
/* ===== MODELLO DI POTENZA (dic 2026) =====
   Per ogni punto della storia (capitolo c, anche frazionario: 4.5 = metà del capitolo 4) dice come dovrebbe essere la squadra
   di un giocatore che gioca ogni giorno (storia completa in circa 3 mesi): livello degli eroi, rarità media dei titolari,
   rango medio degli oggetti. I nemici dei capitoli 4-104 e le statistiche dei set dei capitoli si calcolano da qui. */
const pwI=(A,x)=>{if(x<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++)if(x<=A[i][0]){const[a,u]=A[i-1],[b,v]=A[i];return u+(v-u)*(x-a)/(b-a)}return A[A.length-1][1]};
const PW={L:[[3,12],[4,14],[8,26],[15,38],[30,48],[50,54],[75,59],[104,68]],/* livello medio degli eroi (tetti di rarità 30/35/40/45/50/55/60/70) */
 R:[[3,0],[8,1],[11,2],[15,3],[30,4],[50,5],[75,6],[100,7],[104,7]],/* rarità media dei titolari: SR verso il cap. 15, LMAX a fine storia */
 IR:[[4,0],[20,.5],[50,1],[80,1.5],[104,2]],/* rango medio degli oggetti indossati (copie da bottino e Bottega) */
 SH:[[4,.15],[15,.5],[104,.5]],/* quota dell'attacco che viene dagli oggetti: metà e metà dal capitolo 15 */
 BA:72,BH:840,TIER:1.3};
const pwLvM=lv=>1+.06*(lv-1)+.001*(lv-1)*(lv-1);
const pwRk=x=>{const r=pwI(PW.R,x),i=Math.floor(r);return RKM[i]+(RKM[Math.min(7,i+1)]-RKM[i])*(r-i)};
const pwIs=x=>{const r=pwI(PW.IR,x),i=Math.floor(r);return ISTAR[i]+(ISTAR[Math.min(7,i+1)]-ISTAR[i])*(r-i)};
/* oro di riferimento di un livello del capitolo c (crescita moderata: ×7 dal capitolo 4 al 104) */
const pwGold=c=>1500*Math.pow(7,(Math.max(4,c)-4)/100);
/* un eroe tipico: parte eroe e parte oggetti (per eroe) */
function pwHero(x){const m=pwLvM(pwI(PW.L,x))*pwRk(x),ha=PW.BA*m,hh=PW.BH*m,sh=pwI(PW.SH,x);return{ha,hh,ia:ha*sh/(1-sh),ih:hh}}
/* squadra di riferimento (attacco medio e vita totale di 4 eroi) */
/* 31/12/2026: tutti i personaggi hanno la curva più alta; HUP riporta il riferimento (e quindi i nemici) alla squadra tipica di oggi. Gli oggetti (pwSet) non cambiano.
   old: il riferimento di prima, per le partite già giocate dai simulati */
const HUP=1.36;
function pwTeam(x,old){const h=pwHero(x),u=old?1:HUP;return{atk:h.ha*u+h.ia,hp:4*(h.hh*u+h.ih)}}
/* statistiche base del set del capitolo c (pensate per essere usate nel capitolo successivo, al rango medio) */
function pwSet(c){const x=c+1,h=pwHero(x),k=PW.TIER*pwIs(x);return{a:h.ia/1.15/k,h:h.ih/5.7/k}}
const TEAM_POS=['1° · in alto a sinistra','2° · in alto a destra','3° · in basso a sinistra','4° · in basso a destra'];
/* evoluzione: ogni grado usa la fascia di curve originale successiva (card_atk/card_hp) */
const KEYS={1:1,2:51,3:101,4:201,5:301,6:401},EVO_COST={1:3000,2:8000,3:20000,4:60000,5:150000},RNAME={1:'Bronzo',2:'Argento',3:'Oro',4:'Platino',5:'Mitico',6:'Divino'},RMAX=6;
[[301,1.45,1.3],[401,2.1,1.6]].forEach(([k,f,fe])=>{const b=CURVES[201];CURVES[k]={atk:b.atk.map(v=>Math.round(v*f)),hp:b.hp.map(v=>Math.round(v*f)),exp:b.exp.map(v=>Math.round(v*fe))}});
const hr=h=>(S.heroes[h.id]&&S.heroes[h.id].r)||h.r,hkey=h=>KEYS[4];/* 31/12/2026: una sola curva per tutti (prima KEYS[hr(h)]); la varietà la danno le indoli, indole.js */
/* oggetti: valori originali di item.json (grado, classe, ATK, HP, prezzo); nomi riscritti */
/* ---- equipaggiamento per mondo ----
   Ogni mondo ha due set completi con la stessa struttura (22 oggetti, 242 in tutto):
   set base (negozio e tappe) e set raro (boss, forzieri, offerte), ciascuno con
   1 arma (quella della classe del set) + elmo, armatura, guanti, scudo, collana, anello, stivali: ogni set è di una sola classe.
   Statistiche e grado crescono mondo dopo mondo; il set raro vale circa il 30% in più del base.
   Indossare più pezzi dello stesso mondo sullo stesso eroe dà il bonus di set (3 / 5 / 8 pezzi). */
const GSET_SLOTS=['w1','w2','w3','w4','helm','armor','gloves','shield','necklace','ring','boots'];
const GWORLD={
 1:{b:'del Viandante',r:'della Lucciola',wk:['blade','staff','bow','dagger'],
  bn:['Spada','Bastone di salice','Arco di frassino','Pugnale','Cappuccio','Giubba','Guanti','Scudo di quercia','Ciondolo di ghianda','Anello di giunco','Stivali'],
  rn:['Lama','Lanterna','Arco','Pungiglione','Corona di foglie','Corazza','Guanti','Scudo','Collana','Anello','Calzari'],rk:['blade','orb','bow','dagger']},
 2:{b:'del Fabbro',r:'di Brace',wk:['mace','book','bow','dagger'],
  bn:['Martello','Tomo','Balestra','Coltello','Elmo','Corazza','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Lama','Sfera','Arco','Daga','Elmo','Corazza','Manopole','Scudo','Pendente','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 3:{b:'del Vento',r:'della Tempesta',wk:['blade','staff','bow','star'],
  bn:['Spada','Bastone','Arco','Stella','Cappello','Tunica','Guanti','Scudo','Amuleto','Anello','Sandali'],
  rn:['Spadone','Scettro','Arco','Pugnale','Elmo','Corazza','Guanti','Egida','Amuleto','Anello','Calzari'],rk:['blade','staff','bow','dagger']},
 4:{b:'del Legionario',r:"dell'Imperatore",wk:['blade','book','bow','dagger'],
  bn:['Gladio','Codice','Arco','Pugio','Galea','Lorica','Bracciali','Scutum','Torque','Anello','Caligae'],
  rn:['Spatha','Scettro','Arco','Pugnale','Elmo','Corazza','Bracciali','Scudo','Medaglione','Sigillo','Calzari'],rk:['blade','staff','bow','dagger']},
 5:{b:'delle Sabbie',r:'del Faraone',wk:['blade','staff','bow','dagger'],
  bn:['Khopesh','Bastone','Arco','Pugnale','Nemes','Corazza','Guanti','Scudo','Collare','Anello','Sandali'],
  rn:['Khopesh','Scettro ankh','Arco','Pugnale','Corona','Corazza','Bracciali','Scudo','Pettorale','Anello','Sandali'],rk:['blade','staff','bow','dagger']},
 6:{b:"dell'Oplita",r:"dell'Olimpo",wk:['blade','orb','bow','dagger'],
  bn:['Xiphos','Sfera','Arco','Pugnale','Elmo','Corazza','Guanti','Aspis','Collana','Anello','Sandali'],
  rn:['Spada','Folgore','Arco','Pugnale','Elmo','Corazza','Bracciali','Egida','Collana','Anello','Calzari alati'],rk:['blade','staff','bow','dagger']},
 7:{b:'del Ronin',r:'dello Shogun',wk:['blade','book','bow','dagger'],
  bn:['Katana','Rotolo','Yumi','Kunai','Kabuto','Corazza','Guanti','Scudo','Rosario','Anello','Sandali'],
  rn:['Nodachi','Ventaglio','Arco','Wakizashi','Kabuto','Corazza','Guanti','Scudo','Talismano','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 8:{b:'di Hoshizora',r:'della Sakura',wk:['blade','staff','bow','star'],
  bn:['Spada','Bacchetta','Arco','Stella','Cerchietto','Divisa','Guanti','Scudo','Ciondolo','Anello','Stivali'],
  rn:['Katana','Scettro','Arco','Shuriken','Diadema','Abito','Guanti','Scudo','Ciondolo','Anello','Stivali'],rk:['blade','staff','bow','star']},
 9:{b:'del Vigilante',r:'del Campione',wk:['mace','orb','bow','dagger'],
  bn:['Mazza','Sfera','Arco','Lama','Maschera','Tuta','Guanti','Scudo','Medaglione','Anello','Stivali'],
  rn:['Martello','Sfera','Arco','Lama','Elmo','Armatura','Guanti','Scudo','Emblema','Anello','Stivali'],rk:['mace','orb','bow','dagger']},
 10:{b:'di Strada',r:'del Netrunner',wk:['blade','orb','bow','dagger'],
  bn:['Katana','Drone','Arco a impulsi','Lama','Visore','Giacca','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Spada al neon','Sfera','Arco','Lama','Casco','Armatura','Guanti','Scudo','Chip','Anello','Stivali'],rk:['blade','orb','bow','dagger']},
 11:{b:'del Cadetto',r:'di Aurora',wk:['blade','orb','bow','dagger'],
  bn:['Spada','Sfera','Arco','Lama','Casco','Tuta','Guanti','Scudo','Collana','Anello','Stivali'],
  rn:['Spada al plasma','Sfera quantica','Arco','Lama monofilo','Casco','Armatura','Guanti','Scudo','Nucleo','Anello','Stivali'],rk:['blade','orb','bow','dagger']}};
/* grado (1 Comune … 5 Leggendario) del set base e raro per mondo */
const GGRADE={1:[1,2],2:[1,2],3:[2,3],4:[2,3],5:[3,4],6:[3,4],7:[3,4],8:[4,5],9:[4,5],10:[4,5],11:[4,5]};
const gAtk=w=>4+76*Math.pow((w-1)/10,1.3),gHp=w=>200+2300*Math.pow((w-1)/10,1.3);
const GHPF={helm:1,armor:1.1,gloves:.5,shield:.95,necklace:.8,ring:.6,boots:.75};
/* ogni completo (base e raro) di un mondo appartiene a una classe; le classi ruotano di mondo in mondo.
   Le armi restano una per classe. Su un'eroina di un'altra classe un pezzo vale la metà e non attiva poteri né bonus di set. */
const setCls=(w,r)=>r?(w+1)%4+1:(w-1)%4+1;
const itemId=(w,r,i)=>1000+w*100+(r?50:0)+i;
const ITEMS=[];
Object.entries(GWORLD).forEach(([w,d])=>{w=+w;[0,1].forEach(r=>{const g=GGRADE[w][r],m=r?1.3:1;
 GSET_SLOTS.forEach((sl,i)=>{const wp=i<4;if(wp&&i!==setCls(w,r)-1)return;k=wp?(r?d.rk:d.wk)[i]:sl,atk=wp?Math.round(gAtk(w)*m):sl==='gloves'?Math.round(gAtk(w)*m*.15):0,hp=wp?0:Math.round(gHp(w)*m*GHPF[sl]/10)*10;
  ITEMS.push({id:itemId(w,r,i),g,cls:wp?i+1:setCls(w,r),atk,hp,price:Math.max(300,Math.round(150*Math.pow(Math.max(atk,hp/45),1.25)/100)*100)*(r?3:1),n:(r?d.rn:d.bn)[i]+' '+(r?d.r:d.b),k,w,set:'w'+w+'-'+r,rare:r})})})});
/*@SETS*/
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
/* vecchi oggetti (prima dei set per mondo): servono solo a convertire gli zaini dei salvataggi esistenti */
const OLD_ITEMS=[

 [1,1,1,2,0,500,'Spada di legno','blade'],[2,1,1,3,0,1000,'Spada corta','blade'],[3,1,1,5,0,1500,'Spada lunga','blade'],[4,2,1,10,0,2000,'Spadone','blade'],
 [5,1,2,2,0,500,"Tomo dell'apprendista",'book'],[6,1,2,3,0,1000,'Bastone di legno','staff'],[7,1,2,5,0,1500,'Sfera di vetro','orb'],[8,2,2,10,0,2000,'Sfera di cristallo','orb'],
 [9,1,3,2,0,500,'Arco di legno','bow'],[10,1,3,3,0,1000,'Arco corto','bow'],[11,1,3,5,0,1500,'Arco lungo','bow'],[12,2,3,10,0,2000,'Balestra','bow'],
 [13,1,4,2,0,500,'Pugnale di legno','dagger'],[14,1,4,3,0,1000,'Pugnale di bronzo','dagger'],[15,1,4,5,0,1500,'Pugnale da caccia','dagger'],[16,2,4,10,0,2000,'Daga','dagger'],
 [17,1,1,5,0,500,'Lancia alata','blade'],[18,1,1,5,0,1000,'Picca','blade'],[19,1,1,7,0,1500,'Lancia da cavaliere','blade'],[20,2,1,10,0,2000,'Corsesca','blade'],
 [22,1,3,5,0,2000,'Pistola','bow'],[23,1,3,7,0,1800,'Petrinale','bow'],[25,1,4,5,0,2000,'Shuriken','star'],[26,1,4,5,0,2000,'Boomerang','star'],
 [29,1,2,5,0,2000,'Bastone di cristallo','staff'],[31,1,2,7,0,2000,'Sfera di rubino','orb'],
 [33,1,0,3,0,2000,'Grande mazza','mace'],[34,1,0,5,0,2000,'Mazza','mace'],[35,1,0,6,0,2000,'Ascia da battaglia','mace'],
 [37,1,0,0,150,2000,'Scudo di legno','shield'],[38,1,0,0,250,2000,'Scudo maculato','shield'],[39,1,0,0,200,2000,'Cappello di cuoio','helm'],[40,1,0,0,250,2000,'Elmo di latta','helm'],
 [41,1,0,0,280,2000,'Guanti di cuoio','gloves'],[42,1,0,0,320,2000,'Guanti di metallo','gloves'],[43,2,0,0,500,2000,"Collana dell'eroe",'necklace'],[44,3,0,0,700,2000,"Anello dell'eroe",'ring'],
 [45,3,3,18,0,10000,'Arco del guardiaboschi','bow'],[46,3,2,18,0,10000,'Bastone della tempesta','staff'],[47,3,1,18,0,10000,'Spada infernale','blade'],[48,3,4,18,0,10000,"Pugnale dell'agguato",'dagger'],
 [49,3,3,20,0,10000,'Arco del guardiano','bow'],[50,3,2,20,0,10000,'Cuore tribale','orb'],[51,3,1,20,0,10000,'Spada incantata','blade'],[52,3,4,20,0,10000,'Pugnale infinito','dagger'],
 [57,3,0,0,600,10000,'Calice demoniaco','necklace'],[58,2,0,0,450,10000,'Anello demoniaco','ring'],[59,3,0,0,700,10000,'Scudo demoniaco','shield'],[60,3,0,0,750,10000,'Corazza demoniaca','armor'],
 [61,3,1,25,0,10000,'Lancia demoniaca','blade'],[62,3,3,25,0,10000,'Arco demoniaco','bow'],[63,3,2,25,0,10000,'Sfera demoniaca','orb'],[64,3,4,25,0,10000,'Zanna demoniaca','dagger'],
 [80,3,3,32,0,12000,'Arco di ghiaccio','bow'],[81,3,4,32,0,12000,'Tirapugni di ghiaccio','gloves'],[82,3,2,32,0,12000,'Bastone di ghiaccio','staff'],[83,3,1,32,0,12000,'Spada di ghiaccio','blade'],
 [84,3,0,0,800,12000,'Collana di ghiaccio','necklace'],[85,3,0,0,950,12000,'Diadema di ghiaccio','helm'],
 [90,4,3,55,0,22000,'Arco del centurione','bow'],[91,4,4,55,0,22000,'Pugnale del faraone','dagger'],[92,4,2,55,0,22000,"Bastone dell'oracolo",'staff'],[93,4,1,55,0,22000,'Katana del ronin','blade'],
 [94,4,0,0,1500,22000,'Amuleto dello scarabeo','necklace'],[95,4,0,0,1700,22000,'Elmo oplitico','helm'],
 [96,5,3,90,0,40000,'Arco al plasma','bow'],[97,5,4,90,0,40000,'Lama monofilo','dagger'],[98,5,2,90,0,40000,'Sfera quantica','orb'],[99,5,1,90,0,40000,'Spada a energia','blade'],
 [100,5,0,0,2500,40000,'Nucleo di scudo','necklace'],[101,5,0,0,2900,40000,'Casco orbitale','helm'],
 [110,1,0,0,200,800,'Giubba imbottita','armor'],[111,1,0,0,320,1600,'Cotta di maglia','armor'],[112,2,0,0,480,4000,'Corazza di bronzo','armor'],[113,3,0,0,760,10000,'Armatura incantata','armor'],[114,4,0,0,1600,22000,'Lorica della legione','armor'],[115,5,0,0,2700,40000,'Esoscheletro','armor'],
 [120,1,0,0,120,600,'Sandali di cuoio','boots'],[121,1,0,0,200,1400,'Stivali da viaggio','boots'],[122,2,0,0,380,3500,'Stivali rinforzati','boots'],[123,3,0,0,620,10000,'Stivali di vento','boots'],[124,4,0,0,1300,22000,'Calzari alati','boots'],[125,5,0,0,2300,40000,'Stivali gravitazionali','boots']
].map(([id,g,cls,atk,hp,price,n,k])=>({id,g,cls,atk,hp,n,k}));
/* illustrazioni disponibili (le altre usano l'icona del tipo finché non arrivano) */
/*ITEM_ART_IDS*/
const ITEM_ART=new Set(typeof ITEM_ART_IDS!=='undefined'?ITEM_ART_IDS:[]);
/* aspetto alternativo degli oggetti (item_<id>_v.jpg): da Ultra rara in su, ricompensa visiva delle fusioni */
const ITEM_ART_V=new Set(typeof ITEM_ART_V_IDS!=='undefined'?ITEM_ART_V_IDS:[]),ITEM_V_RK=4,itemImg=(id,s)=>'img/item_'+id+((s||0)>=ITEM_V_RK&&ITEM_ART_V.has(id)?'_v':'')+'.jpg';
let worldOpen=w=>w===1||(S.stars[(w-1)+'-7']||0)>0;
/* il set raro di ogni mondo non si compra con l'oro: arriva dai boss, dai forzieri e dalle offerte in diamanti */
let chDone=n=>(S.stars[n+'-7']||0)>0;
/* negozio: il set base dei mondi aperti, dal più recente */
/* negozio: set base dei mondi aperti + il set Comune degli ultimi 3 capitoli raggiunti */
const shopList=()=>{const reach=c=>c===4?worldOpen(4):worldOpen(c),cs=Object.keys(CHAPTERS).map(Number).filter(c=>c>=4&&c<=104&&reach(c)).slice(-3);
 return[...ITEMS.filter(i=>i.c&&!i.rare&&cs.includes(i.c)).sort((a,b)=>b.c-a.c||a.id-b.id),...ITEMS.filter(i=>i.w&&!i.rare&&(i.w<=3?worldOpen(i.w):STAGES.some(x=>x.ch==='B'+i.w&&S.stars[x.id]))).sort((a,b)=>b.w-a.w||a.id-b.id)].map(i=>i.id)};
const ICON_P={blade:'<path d="M28 6l6 2-14 22-5-3z" fill="#e9f1ff"/><path d="M11 25l8 5-2 3-8-5z" fill="#ffcf3a"/><path d="M10 31l3 2-4 6-3-2z" fill="#8a3a12"/>',
 staff:'<path d="M12 38L30 10" stroke="#a0662a" stroke-width="4" stroke-linecap="round"/><circle cx="31" cy="9" r="6" fill="#7de3ff"/><circle cx="29" cy="7" r="2" fill="#fff"/>',
 orb:'<circle cx="22" cy="20" r="11" fill="#b06aff"/><circle cx="18" cy="16" r="4" fill="#fff8"/><path d="M13 32h18l-3 6H16z" fill="#ffcf3a"/>',
 bow:'<path d="M14 6q22 16 0 32" fill="none" stroke="#a0662a" stroke-width="4"/><path d="M14 6v32" stroke="#fff" stroke-width="1.5"/><path d="M10 22h24" stroke="#ddd" stroke-width="2"/><path d="M34 22l-6-4v8z" fill="#4fd16a"/>',
 dagger:'<path d="M30 8l4 4-14 14-4-4z" fill="#e9f1ff"/><path d="M13 21l10 10-2 2-10-10z" fill="#ffcf3a"/><path d="M11 29l4 4-5 5-4-4z" fill="#5a3a1a"/>',
 star:'<path d="M22 4l5 13 13 5-13 5-5 13-5-13L4 22l13-5z" fill="#cfd8e6"/><circle cx="22" cy="22" r="3" fill="#2a1d4f"/>',
 mace:'<path d="M12 38L26 16" stroke="#a0662a" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="13" r="8" fill="#9aa3b5"/><path d="M28 3v4M38 13h-4M28 23v-4M18 13h4" stroke="#9aa3b5" stroke-width="3"/>',
 shield:'<path d="M22 4l14 5v10c0 10-6 16-14 20C14 35 8 29 8 19V9z" fill="#a0662a"/><path d="M22 9l9 3v7c0 7-4 11-9 14-5-3-9-7-9-14v-7z" fill="#ffcf3a"/>',
 helm:'<path d="M8 28c0-12 6-20 14-20s14 8 14 20z" fill="#9aa3b5"/><path d="M6 28h32v5H6z" fill="#6b7385"/><path d="M20 8h4v20h-4z" fill="#ffcf3a"/>',
 gloves:'<path d="M14 38V18q0-4 3-4v-6q3-2 5 0v4q3-2 5 0v4q3-2 5 1v9l-4 12z" fill="#a0662a"/><path d="M14 30h18v4H14z" fill="#5a3a1a"/>',
 necklace:'<path d="M8 8q14 26 28 0" fill="none" stroke="#ffcf3a" stroke-width="2.5"/><path d="M22 26l6 6-6 8-6-8z" fill="#ff5a6a"/>',
 ring:'<circle cx="22" cy="26" r="10" fill="none" stroke="#ffcf3a" stroke-width="4"/><path d="M22 4l6 7-6 7-6-7z" fill="#7de3ff"/>',
 armor:'<path d="M12 8l6-3h8l6 3 6 6-4 6-3-2v20H13V18l-3 2-4-6z" fill="#9aa3b5"/><path d="M18 5q4 6 8 0" fill="none" stroke="#6b7385" stroke-width="2"/><path d="M15 22h14M15 28h14" stroke="#6b7385" stroke-width="2"/>',
 boots:'<path d="M12 6h10v18l12 6q4 2 4 6v2H10z" fill="#a0662a"/><path d="M10 36h28v4H10z" fill="#5a3a1a"/><path d="M12 12h10" stroke="#ffcf3a" stroke-width="3"/>',
 book:'<path d="M8 8h13q2 0 2 2v28q-1-2-3-2H8z" fill="#8a3a8a"/><path d="M36 8H25q-2 0-2 2v28q1-2 3-2h10z" fill="#b06aff"/>'};
const icon=k=>`<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="1" y="1" width="42" height="42" rx="10" fill="#0006" stroke="#e8b85a55"/>${ICON_P[k]||''}</svg>`;
/* nemici: sprite e illustrazioni fornite da Enrico; le varianti dei capitoli 2 e 3 sono ricolorazioni (hue in gradi, sat moltiplicatore).
   I valori di gioco sono progettati ex novo: quelli originali erano sul server */
const EN={
 mudG:{n:'Fango di muschio',img:'mudG',ill:'mudG',col:'#6a9a3a'},mudA:{n:'Fango d\'ambra',img:'mudA',ill:'mudA',col:'#d08a2a'},mudN:{n:'Fango di pece',img:'mudN',col:'#3a3a48'},
 goblin:{n:'Goblin silvano',img:'goblin',ill:'goblin',col:'#5a8a2a'},orc:{n:'Orco guerriero',img:'orc',ill:'orc',col:'#6aa03a',elite:1},orc2:{n:'Orco berserker',img:'orc2',ill:'orc2',col:'#a04a2a',elite:1},
 treant:{n:'Treant antico',img:'treant',ill:'treant',col:'#4fd16a',boss:1},
 mudL:{n:'Fango di lava',img:'mudL',ill:'mudA',hue:-28,sat:1.5,col:'#ff5a2a'},mudB:{n:'Fango di brace',img:'mudB',ill:'mudG',hue:-85,sat:1.3,col:'#c8502a'},
 goblinF:{n:'Goblin delle ceneri',img:'goblinF',ill:'goblin',hue:-95,sat:1.1,col:'#c86a2a'},orcR:{n:'Orco di brace',img:'orcR',ill:'orc',hue:-100,sat:1.2,col:'#d04a2a',elite:1},
 dragon:{n:'Drago elementale',img:'dragon',ill:'dragon',col:'#ff5a2a',boss:1,big:1},
 mudK:{n:'Fango di cristallo',img:'mudK',ill:'mudA',hue:170,sat:1.2,col:'#5ad0ff'},mudS:{n:'Fango astrale',img:'mudS',ill:'mudG',hue:150,sat:1.5,col:'#b06aff'},
 goblinS:{n:'Goblin del cielo',img:'goblinS',ill:'goblin',hue:110,sat:1.2,col:'#4a8aff'},orcS:{n:'Orco delle tempeste',img:'orcS',ill:'orc2',hue:120,sat:1.2,col:'#4a7aff',elite:1},
 treantC:{n:'Treant di cristallo',img:'treantC',ill:'treant',hue:150,sat:1.6,col:'#c86bff',boss:1}};
const IMG={};
const CHAPTERS={1:{n:'Valle delle Lucciole',tint:null},2:{n:'Vulcano di Brace',tint:['#ff4a1a',.38]},3:{n:'Isole del Cielo',tint:['#7a5aff',.34]}};
const e=(k,hp,atk,cd,def=0,weak=null)=>({k,hp,atk,cd,def,weak});
const STAGES=[
 {ch:1,id:'1-1',at:[21.5,91],n:'Porto del Castello',d:'Dal castello sul mare parte la strada per la foresta. Il fango si è messo in cammino, ed è affamato.',par:8,gold:300,exp:40,foe:'mudG',waves:[[e('mudG',900,260,3,0,'fire')],[e('mudG',900,260,3,0,'fire'),e('mudG',900,260,3,0,'fire')]]},
 {ch:1,id:'1-2',at:[35,82.5],n:'Tempietto del Guado',d:'Qualcuno ha rubato le offerte del tempietto. Le impronte sono piccole, verdi e molto sicure di sé.',par:9,gold:400,exp:55,foe:'goblin',waves:[[e('goblin',800,320,2,0,'fire'),e('mudG',1100,280,3,0,'fire')],[e('mudA',1300,300,3,0,'water'),e('goblin',800,320,2,0,'fire')]]},
 {ch:1,id:'1-3',at:[43.5,70],n:'Villaggio del Ponte',d:'Il ponte che porta alla foresta è presidiato. Gli abitanti si sono chiusi in casa e spiano dalle finestre.',par:10,gold:500,exp:70,foe:'orc',waves:[[e('mudA',1300,340,3,0,'water'),e('mudA',1300,340,3,0,'water')],[e('goblin',900,360,2,0,'fire'),e('mudG',1300,300,3,0,'fire'),e('goblin',900,360,2,0,'fire')],[e('orc',2600,440,3,20,'water')]]},
 {ch:1,id:'1-4',at:[30,56.5],n:'Margine della Foresta',d:'Gli alberi si chiudono sopra la strada. Nerea giura che uno di loro si è mosso.',par:11,gold:650,exp:90,foe:'goblin',waves:[[e('goblin',900,380,2,0,'fire'),e('goblin',900,380,2,0,'fire'),e('goblin',900,380,2,0,'fire')],[e('orc',2400,460,3,30,'water'),e('mudN',1500,380,3,0,'light')],[e('mudN',1700,420,2,20,'light'),e('mudN',1700,420,2,20,'light')]]},
 {ch:1,id:'1-5',at:[21.5,42],n:'Ponte di Liane',d:'L\'ultimo ponte prima del cuore della foresta. L\'orco più grosso aspetta dall\'altra parte.',par:12,gold:800,exp:110,foe:'orc2',waves:[[e('mudG',1700,420,3,0,'fire'),e('mudA',1700,420,3,0,'water'),e('mudN',1700,420,3,0,'light')],[e('orc',2600,520,2,30,'water'),e('goblin',1200,420,2,0,'fire')],[e('orc2',3800,600,3,40,'water')]]},
 {ch:1,id:'1-6',at:[28,28],n:'Cuore della Foresta',d:'Il Treant antico ha inghiottito la prima Pietra Spirituale. Le sue radici stringono tutta la valle.',par:14,gold:1500,exp:180,boss:1,foe:'treant',waves:[[e('mudA',1800,450,3,0,'water'),e('mudN',1800,450,3,0,'light')],[e('treant',14000,900,3,60,'fire'),e('goblin',1600,380,2,0,'fire')]]},
 {ch:2,id:'2-1',at:[50,70],n:'Ponte delle Due Terre',d:'Con la prima Pietra in mano, la squadra attraversa il ponte verso est. Dall\'altra parte l\'aria sa di zolfo.',par:10,gold:1100,exp:230,foe:'mudL',waves:[[e('mudL',2000,520,3,0,'water'),e('mudL',2000,520,3,0,'water')],[e('goblinF',1500,600,2,0,'water'),e('mudB',2200,540,3,0,'water'),e('goblinF',1500,600,2,0,'water')]]},
 {ch:2,id:'2-2',at:[60,81],n:'Borgo dei Fabbri',d:'I fabbri sono spariti. Le loro forge, invece, sono ancora accese. E qualcuno ci sta forgiando asce.',par:11,gold:1300,exp:260,foe:'goblinF',waves:[[e('goblinF',1600,620,2,0,'water'),e('goblinF',1600,620,2,0,'water'),e('goblinF',1600,620,2,0,'water')],[e('orc',3600,700,3,40,'water'),e('mudL',2200,560,3,0,'water')],[e('orcR',4400,760,3,50,'water')]]},
 {ch:2,id:'2-3',at:[73,88],n:'Fortezza Annerita',d:'Una fortezza costruita per fermare la lava. Ora la lava è dentro, e gli orchi pure.',par:12,gold:1500,exp:290,foe:'orcR',waves:[[e('mudB',2600,600,3,0,'water'),e('mudB',2600,600,3,0,'water')],[e('orcR',4200,760,3,50,'water'),e('goblinF',1800,640,2,0,'water')],[e('orc2',4800,820,3,60,'water'),e('orc',4000,760,3,40,'water')]]},
 {ch:2,id:'2-4',at:[73,65],n:'Pendici Fumanti',d:'Ogni passo scotta. Silvana tiene le frecce in alto, perché le piume non prendano fuoco.',par:12,gold:1700,exp:320,foe:'mudL',waves:[[e('mudL',2800,640,3,0,'water'),e('mudB',2800,640,3,0,'water'),e('mudL',2800,640,3,0,'water')],[e('goblinF',2000,700,2,0,'water'),e('orcR',4800,820,3,60,'water')],[e('orcR',5200,880,2,60,'water'),e('orcR',5200,880,2,60,'water')]]},
 {ch:2,id:'2-5',at:[77,32],n:'Cresta di Ossidiana',d:'Dalla cresta si vede il cratere. Qualcosa di enorme sta dormendo sopra un letto d\'oro.',par:13,gold:2000,exp:360,foe:'orc2',waves:[[e('goblinF',2200,720,2,0,'water'),e('goblinF',2200,720,2,0,'water'),e('mudL',3000,680,3,0,'water')],[e('orc2',5600,900,3,70,'water'),e('mudB',3000,680,3,0,'water')],[e('orcR',6800,980,2,80,'water')]]},
 {ch:2,id:'2-6',at:[88,48],n:'Cratere del Drago',d:'Il Drago elementale custodisce la seconda Pietra tra le sue monete. Non ha nessuna intenzione di condividerla.',par:15,gold:3000,exp:420,boss:1,foe:'dragon',waves:[[e('orcR',5000,860,3,60,'water'),e('mudL',3200,700,3,0,'water')],[e('dragon',26000,1500,3,120,'water'),e('goblinF',2400,760,2,0,'water')]]},
 {ch:3,id:'3-1',at:[36,58],n:'Isola dei Gradini',d:'Le scale salgono nel vuoto e finiscono su un\'isola che galleggia. Il cielo qui ha colori che non esistono.',par:12,gold:2400,exp:460,foe:'mudK',waves:[[e('mudK',3600,820,3,0,'earth'),e('mudK',3600,820,3,0,'earth')],[e('goblinS',2800,900,2,0,'earth'),e('mudS',3800,860,3,0,'light'),e('goblinS',2800,900,2,0,'earth')]]},
 {ch:3,id:'3-2',at:[60,62],n:'Isola del Vento',d:'Il vento porta voci. Aurea dice che stanno contando i passi della squadra.',par:12,gold:2700,exp:500,foe:'goblinS',waves:[[e('goblinS',3000,940,2,0,'earth'),e('goblinS',3000,940,2,0,'earth'),e('goblinS',3000,940,2,0,'earth')],[e('orcS',6400,1050,3,90,'light'),e('mudK',4000,880,3,0,'earth')],[e('mudS',4400,940,2,40,'light'),e('mudS',4400,940,2,40,'light')]]},
 {ch:3,id:'3-3',at:[64,48],n:'Torre del Faro',d:'Il faro non guida le navi: guida le isole. Qualcuno lo ha spento.',par:13,gold:3000,exp:540,foe:'orcS',waves:[[e('mudK',4200,900,3,0,'earth'),e('mudS',4200,900,3,0,'light'),e('mudK',4200,900,3,0,'earth')],[e('orcS',7000,1120,3,100,'light'),e('goblinS',3200,980,2,0,'earth')],[e('orcS',7600,1180,2,110,'light')]]},
 {ch:3,id:'3-4',at:[30,44],n:'Torre della Campana',d:'Ogni volta che la campana suona, un\'isola si sposta. Nerea vuole sapere chi tira la corda.',par:13,gold:3300,exp:580,foe:'mudS',waves:[[e('goblinS',3400,1000,2,0,'earth'),e('goblinS',3400,1000,2,0,'earth'),e('mudS',4600,960,3,0,'light')],[e('orcS',7400,1160,3,100,'light'),e('orcS',7400,1160,3,100,'light')],[e('mudK',5200,1020,2,60,'earth'),e('mudS',5200,1020,2,60,'light')]]},
 {ch:3,id:'3-5',at:[51,13],n:'Guglia di Cristallo',d:'La guglia canta quando la tocchi. Il canto arriva fino al palazzo al centro del cielo.',par:14,gold:3700,exp:640,foe:'orcS',waves:[[e('mudK',5000,1040,3,0,'earth'),e('goblinS',3600,1060,2,0,'earth'),e('mudS',5000,1040,3,0,'light')],[e('orcS',8200,1240,3,110,'light'),e('mudK',5000,1040,3,0,'earth')],[e('orcS',9600,1320,2,130,'light')]]},
 {ch:3,id:'3-6',at:[48,37],n:'Palazzo Sospeso',d:'Il Treant di cristallo è nato dai semi del primo Treant, portati dal vento fin quassù. Custodisce la terza Pietra.',par:16,gold:6000,exp:720,boss:1,foe:'treantC',waves:[[e('orcS',8000,1200,3,100,'light'),e('mudS',5200,1060,3,0,'light')],[e('treantC',42000,2100,3,200,'light'),e('goblinS',3800,1080,2,0,'earth')]]}];
Object.entries(EN).forEach(([k,f])=>{if(!IMG[f.img]){IMG[f.img]=new Image();IMG[f.img].dataset.src='img/spr_'+f.img+'.webp'}});
/* immagini caricate solo quando servono (prima si scaricavano tutte all'avvio: ~1400 file e schermata bianca lunga) */
function ldI(im){if(im&&!im.getAttribute('src')&&im.dataset&&im.dataset.src)im.src=im.dataset.src;return im}
function spriteOf(f){const b=ldI(IMG[f.img]);return b&&b.complete&&b.naturalWidth?b:null}
/*@STORY*/
/*@RECLUTE*/
/* mondi oltre i portali: ogni mondo è un episodio di 3 livelli con nemici e scenario propri */
const GIM={lock:{d:'non si possono collegare finché il contatore non scade, oppure finché una catena le tocca'},
 burn:{d:'se non le distruggi prima che il contatore arrivi a zero, esplodono e feriscono la squadra'},
 block:{d:'non si collegano: si rompono con catene vicine o con i blocchi abilità'}};
const WCH={
 neon:{n:'Megalopoli di Neon',t:'Cyberpunk',tint:['#ff2a8a',.42],gim:'lock',gn:'Gemme hackerate',ga:'alle gemme hackerate',wk:'water',g:'linear-gradient(135deg,#0a0a2a,#ff2a8a 55%,#2af0ff)',
  d:'Grattacieli, pioggia acida e mega-corporazioni. Il Collezionista ha venduto una scheggia di Pietra a un\'IA che vuole controllare la città.',foes:'droni, gang di cyborg, torrette; boss: l\'IA in un corpo robotico',
  mob:['Drone di pattuglia','Cyborg di strada','Glitch vivente','Torretta corazzata'],boss:'MATRIARCA.exe'},
 heroes:{n:'Metropoli degli Eroi',t:'Supereroi',tint:['#2a5aff',.38],gim:'burn',gn:'Bombe a tempo',ga:'alle bombe a tempo',wk:'light',g:'linear-gradient(135deg,#1a3aff,#ff3a2a 60%,#ffd23a)',
  d:'Una città protetta da vigilanti in mantello. Qui il Collezionista si fa chiamare "il Curatore" e ruba i poteri agli eroi.',foes:'scagnozzi in tuta, robot sentinella, supercriminali originali',
  mob:['Scagnozzo in tuta','Sentinella a molla','Clone di gelatina','Gorilla meccanico'],boss:'Il Curatore'},
 orbit:{n:'Stazione Orbitale Aurora',t:'Futuro',tint:['#2a8aff',.45],gim:'block',gn:'Detriti spaziali',ga:'ai detriti spaziali',wk:'earth',g:'linear-gradient(135deg,#02081a,#2a6aff 50%,#c8f0ff)',
  d:'Una stazione spaziale alla deriva, robot ribelli e creature del vuoto. La Pietra della Luce alimenta il reattore principale.',foes:'robot ribelli, alieni del vuoto, mech da carico',
  mob:['Robot di manutenzione','Medusa del vuoto','Larva stellare','Mech da carico'],boss:'Nucleo Ribelle'},
 roma:{n:'Roma imperiale',t:'Epoche storiche',tint:['#e8a03a',.35],gim:'block',gn:'Cancelli dell\'arena',ga:'ai cancelli dell\'arena',wk:'fire',g:'linear-gradient(135deg,#5a1a10,#c8402a 45%,#e8b85a)',
  d:'Il Corridoio del Tempo si apre sul Colosseo. Il Collezionista vuole la corona d\'alloro dell\'imperatore per la sua teca.',foes:'gladiatori, leoni, legionari; boss: il Centurione',
  mob:['Gladiatore','Leone dell\'arena','Fango delle terme','Legionario'],boss:'Centurione d\'Ombra'},
 egitto:{n:'Egitto dei faraoni',t:'Epoche storiche',tint:['#ffcf3a',.4],gim:'burn',gn:'Sabbie ardenti',ga:'alle sabbie ardenti',wk:'water',g:'linear-gradient(135deg,#5a3a10,#e8b85a 50%,#3ad0c8)',
  d:'Sabbia, piramidi e tombe sigillate. Il Collezionista cerca lo scarabeo d\'oro di un faraone dimenticato.',foes:'mummie, scarabei, sciacalli; boss: la Sfinge',
  mob:['Mummia sbendata','Sciacallo','Scarabeo di sabbia','Guardiano di pietra'],boss:'Sfinge degli Enigmi'},
 anime:{n:'Città di Hoshizora',t:'Anime e manga',tint:['#ff8ad0',.38],gim:'lock',gn:'Sigilli ofuda',ga:'ai sigilli ofuda',wk:'fire',g:'linear-gradient(135deg,#ff8ad0,#8a6aff 55%,#ffe08a)',
  d:'Una metropoli da manga dove ciliegi e grattacieli convivono. Il Collezionista si è iscritto all\'Accademia degli Spiriti per rubarne i talismani.',foes:'yokai, oni, ninja d\'ombra, mecha giganti; boss: il Re degli Oni',
  mob:['Ninja d\'ombra','Kappa','Spirito lanterna','Oni del cancello'],boss:'Re degli Oni'},
 grecia:{n:'Grecia antica',t:'Epoche storiche',tint:['#3ac8ff',.3],gim:'block',gn:'Muri del labirinto',ga:'ai muri del labirinto',wk:'light',g:'linear-gradient(135deg,#0a2a5a,#3ac8ff 50%,#f0f0e0)',
  d:'Templi di marmo e un labirinto sotto l\'isola. Il Collezionista vuole il gomitolo d\'oro che porta sempre all\'uscita.',foes:'opliti, arpie, un ciclope; boss: il Minotauro',
  mob:['Oplita','Arpia','Serpe del tempio','Ciclope'],boss:'Minotauro'},
 sengoku:{n:'Giappone feudale',t:'Epoche storiche',tint:['#c83a3a',.32],gim:'lock',gn:'Sigilli del clan',ga:'ai sigilli del clan',wk:'earth',g:'linear-gradient(135deg,#2a0a0a,#c83a3a 50%,#f0d8a0)',
  d:'Castelli, risaie e clan in guerra. Il Collezionista si è fatto assumere come consigliere di un signore della guerra.',foes:'ashigaru, ronin, tengu; boss: il Signore senza volto',
  mob:['Ashigaru','Ronin','Tengu','Samurai corazzato'],boss:'Signore senza volto'}};
['shadow_orc','shadow_goblin','shadow_mudN','shadow_orc2','shadow_treant'].forEach(k=>{if(!IMG[k]){IMG[k]=new Image();IMG[k].dataset.src='img/spr_'+k+'.webp'}});
const BCH={};/* mondi bonus del menu Battaglia (riempito in epoche.js e guest.js) */
const chInfo=ch=>CHAPTERS[ch]||BCH[ch]||WCH[ch];
Object.keys(WCH).forEach(k=>{const w=WCH[k];w.mob.forEach((n,i)=>EN[k+'_'+i]={n,img:k+'_'+i,col:'#ffd27a',elite:i>=2?1:0});EN[k+'_b']={n:w.boss,img:k+'_b',col:'#ff8a5a',boss:1};[0,1,2,3,'b'].forEach(j=>{const key=k+'_'+j;if(!IMG[key]){IMG[key]=new Image();IMG[key].dataset.src='img/spr_'+key+'.webp'}})});
/* i mondi diventano i capitoli 4-11, in ordine di difficoltà crescente */
Object.assign(SPK,{eco:{n:'Eco del Collezionista',img:'pt_collezionista',cut:1,side:'r'}});
const CH_ORDER=['roma','egitto','grecia','sengoku','anime','heroes','neon','orbit'];
const CH_STAGES={
 roma:[['Via Appia','La strada lastricata entra in città tra cipressi e tombe di marmo. Qualcuno ha spostato le pietre miliari.'],['Acquedotto','Gli archi portano acqua a tutta Roma. Oggi portano anche fango e strani rumori.'],['Foro','Il cuore della città: mercanti, senatori e un gladiatore che chiede ai passanti di sfidarlo.'],['Terme di Caracalla','Vapore ovunque. Le vasche bollono più del solito e il fango cammina da solo.'],['Sotterranei','Sotto l\'arena ci sono gabbie, montacarichi e cancelli che si chiudono alle spalle.'],['Colosseo','Cinquantamila spettatori e un solo duello che conta. Il Centurione d\'Ombra aspetta al centro.']],
 egitto:[['Porto sul Nilo','Le barche arrivano cariche di papiro. Una è carica di sciacalli.'],['Mercato di Tebe','Spezie, gioielli e un venditore che giura di avere lo scarabeo d\'oro. Mente.'],['Valle dei Re','Tombe scavate nella roccia, tutte aperte nella stessa notte.'],['Tempio di Karnak','Colonne alte come palazzi. I guardiani di pietra hanno ripreso a muoversi.'],['Interno della piramide','Corridoi che girano su se stessi e sabbia che scotta sotto i piedi.'],['Camera della Sfinge','Davanti allo scarabeo d\'oro siede la Sfinge. Fa domande, e non accetta risposte sbagliate.']],
 grecia:[['Porto del Pireo','Navi a tre file di remi e un\'arpia che ruba il pesce ai pescatori.'],['Agorà','Filosofi che discutono, opliti che marciano, e nessuno che guarda il cielo.'],['Tempio di Atena','Il gomitolo d\'oro era custodito qui. Ora c\'è solo un serpente di marmo.'],['Isola del Ciclope','Una grotta enorme, un gregge enorme, un pastore ancora più enorme.'],['Ingresso del labirinto','Muri che cambiano posto quando non li guardi.'],['Cuore del labirinto','Al centro di tutto, il Minotauro. E il gomitolo d\'oro stretto nel pugno.']],
 sengoku:[['Risaie del villaggio','I contadini lavorano con la lancia accanto. Gli ashigaru del clan senza volto sono ovunque.'],['Passo di montagna','Un ronin sbarra il ponte di legno. Non chiede pedaggio: chiede un duello.'],['Foresta dei tengu','Gli alberi sono vecchi di mille anni e i corvi parlano.'],['Mura del castello','Pietre enormi senza malta. In cima, samurai in armatura rossa.'],['Torre del castello','Sette piani, ognuno più stretto del precedente. Il consigliere incappucciato è passato di qui.'],['Sala del trono','Il Signore senza volto siede immobile. Ai suoi piedi, la mappa di tutti i mondi.']],
 anime:[['Stazione di Hoshizora','Treni che arrivano al secondo e petali di ciliegio sui binari.'],['Viale dei ciliegi','Il festival è cominciato. Il ninja d\'ombra si nasconde tra le bancarelle.'],['Accademia degli Spiriti','Aule vuote, talismani strappati dalle porte e un kappa nella piscina.'],['Santuario sulla collina','Mille torii rossi in fila. Le lanterne hanno aperto gli occhi.'],['Tetto della scuola','Il vento porta via i fogli degli esami. E porta anche gli oni.'],['Cancello degli Oni','Il sigillo è rotto. Il Re degli Oni è libero e ha fame di talismani.']],
 heroes:[['Centrale di polizia','I telefoni squillano senza sosta: gli eroi non rispondono più.'],['Banca cittadina','Uno scagnozzo in tuta a righe sta svuotando il caveau con un piede di porco.'],['Laboratorio del professore','Provette, robot a molla e una gelatina verde che si è appena svegliata.'],['Ponte sospeso','Un gorilla meccanico tiene in ostaggio il traffico dell\'ora di punta.'],['Museo chiuso per restauro','Le teche sono piene di poteri rubati. Brillano come lucciole.'],['Sala del Curatore','Il Curatore ti aspetta con il monocolo e un barattolo vuoto: per te.']],
 neon:[['Vicoli del mercato nero','Pioggia acida, ramen fumante e droni con l\'occhio rosa.'],['Distretto delle insegne','Pubblicità che ti seguono mentre cammini. E cyborg che fanno lo stesso.'],['Sotterranei dei dati','Cavi come radici e glitch che prendono forma.'],['Grattacielo Matriarca','Cento piani di uffici vuoti e torrette di sicurezza.'],['Server centrale','Il cuore freddo della città. Ogni scheggia di Pietra passa di qui.'],['Attico di MATRIARCA','L\'IA ha costruito un corpo per conoscere finalmente i suoi nemici.']],
 orbit:[['Molo d\'attracco','La navetta si aggancia con un tonfo. Le luci della stazione lampeggiano rosse.'],['Corridoi di manutenzione','I robot di servizio non riparano più niente: ora attaccano.'],['Serra idroponica','Piante giganti e meduse del vuoto che fluttuano tra le foglie.'],['Hangar dei mech','I mech da carico sollevano container. E persone.'],['Anello del reattore','La Pietra della Luce è lì dietro. Il calore è quasi insopportabile.'],['Nucleo Ribelle','Il cervello della stazione ha deciso che gli umani sono un guasto da riparare.']]};
const CH_PATH=[[50,86],[28,70],[64,60],[34,45],[66,32],[50,15]];
const CH_AT={"roma":[[10,46],[34,63],[76,78],[90,59],[60,48],[36,18]],"egitto":[[43,81],[26,67],[54,57],[82,59],[48,35],[64,17]],"grecia":[[58,80],[36,61],[70,51],[54,35],[29,21],[59,12]],"sengoku":[[28,87],[52,78],[48,61],[44,45],[63,32],[74,20]],"anime":[[43,89],[74,78],[58,62],[29,50],[39,30],[24,13]],"heroes":[[11,83],[39,80],[88,83],[56,71],[54,43],[60,16]],"neon":[[60,89],[42,76],[60,64],[46,47],[60,27],[31,11]],"orbit":[[50,83],[23,71],[50,59],[78,71],[74,43],[50,22]]};
const TPL=[[[0,0],[2,0]],[[1,0],[3,1],[0,0]],[[2,0],[2,0],[1,0]],[[3,1],[1,0]],[[3,1],[0,0],[2,0]],[[3,1],[1,0]]];
const NX_EL={fire:'water',water:'earth',earth:'light',light:'fire'};
CH_ORDER.forEach((k,j)=>{const c=4+j,w=WCH[k],m=Math.pow(1.19,c-3),ma=Math.pow(1.15,c-3),wk=w.wk,wk2=NX_EL[wk];
 CHAPTERS[c]={n:w.n,t:w.t,tint:null,bg:k,map:'map_'+k,gim:w.gim,gn:w.gn,d:w.d};
 const mob=(i,s,sc,el)=>{const elite=i>=2;return e(k+'_'+i,Math.round((elite?6400:3800)*m*sc/50)*50,Math.round((elite?1100:950)*ma*sc/10)*10,elite?3:2,elite?Math.round(90*m):0,el)};
 CH_STAGES[k].forEach(([n,d],s)=>{const sc=1+s*.09,boss=s===5,id=c+'-'+(s+1);
  let waves;
  if(!boss)waves=[[mob(0,s,sc,wk),mob(2,s,sc,wk2)],TPL[s].map(([i,x],q)=>mob(i,s,sc*(1+q*.03),q%2?wk2:wk)),[mob(3,s,sc*1.08,wk),mob(1,s,sc,wk2)]].slice(0,s<2?2:3);
  else waves=[[mob(3,s,1.3,wk),mob(2,s,1.2,wk2)],[e(k+'_b',Math.round(44000*m/100)*100,Math.round(2150*ma/10)*10,3,Math.round(200*m),wk),mob(0,s,1.3,wk2)]];
  const gim=s<2?null:{start:[w.gim,w.gim==='burn'?(s<4?1:2):(s<4?2:3)],atk:s<3?null:[w.gim,w.gim==='burn'?1:2]};
  if(gim&&!gim.atk)delete gim.atk;
  STAGES.push({ch:c,id,at:(CH_AT[k]||CH_PATH)[s],n,d,par:[12,12,13,13,14,16][s],gold:Math.round(3000*Math.pow(1.22,c-3)*(1+s*.12)/50)*50,exp:Math.round(640*Math.pow(1.08,c-3)*(1+s*.08)),foe:boss?k+'_b':k+'_'+(s%4),boss:boss?1:0,gim:gim||undefined,waves});
  const P=WSTORY[k];const st=s===0?P[0]:s===2?P[1]:s===5?P[2]:{pre:CH_EXTRA[k][s===1?0:s===3?1:2]};if(st)STORY[id]=st})});
Object.values(STAGES).forEach(s=>{if(s.gim===undefined)delete s.gim});
/*Q*/Object.entries(QUOTES).forEach(([id,q])=>{const st=STORY[id]=STORY[id]||{};if(q.pre)st.pre=[...(st.pre||[]),...q.pre];if(q.post)st.post=[...(st.post||[]),...q.post]});
/* ---- 7 tappe per capitolo: una tappa nuova prima del boss (il boss diventa la 7) ---- */
Object.keys(ST7).map(Number).forEach(c=>{const bi=STAGES.findIndex(s=>s.ch===c&&s.boss);if(bi<1)return;const b=STAGES[bi],p=STAGES[bi-1],oid=b.id,nid=c+'-7',mid=c+'-6';
 const mx=(p.at[0]+b.at[0])/2,my=(p.at[1]+b.at[1])/2,oth=STAGES.filter(s=>s.ch===c).map(s=>s.at);let at=[mx,my],bs=-1e9;
 for(let x=12;x<=88;x+=2)for(let y=10;y<=90;y+=2){const md=Math.min(...oth.map(o=>Math.hypot(o[0]-x,(o[1]-y)*1.3))),dm=Math.hypot(x-mx,(y-my)*1.3),sc=Math.min(md,24)-dm*.55;if(sc>bs){bs=sc;at=[x,y]}}
 const ns={...p,id:mid,n:ST7[c][0],d:ST7[c][1],at,boss:0,waves:p.waves.map(w=>w.map(f=>({...f,hp:Math.round(f.hp*1.12),atk:Math.round(f.atk*1.06)})))};
 b.id=nid;if(STORY[oid]){STORY[nid]=STORY[oid];delete STORY[oid]}STAGES.splice(bi,0,ns)});


Object.entries(GNOCCO).forEach(([id,q])=>{const st=STORY[id]=STORY[id]||{};if(q.pre)st.pre=[...(st.pre||[]),...q.pre];if(q.post)st.post=[...(st.post||[]),...q.post]});

/* nei dialoghi gli eroi parlano con il ritratto dell'illustrazione (pt_<id>.jpg); lo sprite ritagliato solo se il ritratto manca */
Object.assign(SPK,Object.fromEntries(HEROES.filter(h=>!h.start&&!h.rc).map(h=>[h.id,ARTF.has('pt_'+h.id+'.jpg')?{n:h.name,img:'pt_'+h.id,side:'r'}:{n:h.name,img:'dlg_'+h.id,cut:1,side:'r'}])));
Object.entries(RSTORY).forEach(([id,r])=>{const st=STORY[r.meet[0]]=STORY[r.meet[0]]||{};st.pre=[...(st.pre||[]),...r.meet[1]]});
let joinStage=h=>h.join||h.ch+'-7',chStars=ch=>[1,2,3,4,5,6].reduce((a,i)=>a+(S.stars[ch+'-'+i]||0),0);




/* salvataggio */
const KEY='legami-di-pietra-v2'; /* chiave propria della v2: su GitHub Pages v1 e v2 condividono il dominio, così i salvataggi restano separati */
let S;
/* vecchi salvataggi: il boss era la tappa 6, ora è la 7 */
/* zaini dei vecchi salvataggi: ogni oggetto diventa il pezzo dei nuovi set più simile (stesso slot e classe, valore più vicino) */
function migItems(){if(S.it2)return;const pos=it=>['blade','staff','orb','bow','dagger','star','mace','book'].includes(it.k)?Math.max(1,it.cls)-1:GSET_SLOTS.indexOf(it.k);
 (S.inv||[]).forEach(x=>{if(ITEM[x.id])return;const o=OLD_ITEMS.find(q=>q.id===x.id);if(!o){x.id=ITEMS[0].id;return}const p=pos(o),v=Math.max(1,o.atk||o.hp/12);
  let best=null,bd=1e9;ITEMS.forEach(n=>{if(GSET_SLOTS.indexOf(n.k)!==p&&!(p<4&&n.cls===p+1))return;const d=Math.abs(Math.log(Math.max(1,n.k==='gloves'?n.hp/12:n.atk||n.hp/12)/v));if(d<bd){bd=d;best=n}});x.id=(best||ITEMS[0]).id});S.it2=1;save()}
function mig7(){if(S.st7)return;S.st7=1;for(let c=1;c<=11;c++){const o=c+'-6',n=c+'-7';if(S.stars[o]!=null){S.stars[n]=S.stars[o];delete S.stars[o]}['p','o'].forEach(x=>{if(S.seen[o+x]){S.seen[n+x]=1;delete S.seen[o+x]}});if(S.bm&&S.bm[o]){S.bm[n]=S.bm[o];delete S.bm[o]}}save()}
function fresh(){return{v:1,gold:1500,uid:3,heroes:{},inv:[{u:1,id:1100},{u:2,id:1104}],stars:{},seen:{},it2:1,it3:1,it4:1}}
let TEAM0=null;/* squadra salvata con eroine che si aggiungono più avanti (Rubina, Mulinello, Ossidiana, Nave…): si rimette a posto a fine caricamento, in accesso.js */
function migrate(){if(typeof rcSwap==='function')rcSwap();HEROES.forEach(h=>{const st=S.heroes[h.id]=S.heroes[h.id]||{lv:1,exp:0,eq:[null,null]};if(h.start)st.own=1;if(st.dup==null)st.dup=0;if(st.ev==null)st.ev=0});
 if(!Array.isArray(S.team)||S.team.length!==4||S.team.some(id=>!HERO[id]||!owned(HERO[id])))TEAM0=S.team,S.team=['aurea','nerea','brace','silvana']}
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(_){S=null}if(!S||S.v!==1)S=fresh();nascS()}
/* mondi nascosti («Nascosto: sì» in bonus/<nome>/capitolo.txt): il gioco si monta senza di loro; qui i progressi legati a quei mondi si mettono
   da parte in S.nasc (percorso → valore) e tornano al loro posto quando il mondo riappare. Niente viene cancellato. */
const NASC=/*@NASCOSTI*/[];
function nascS(){const hid=k=>NASC.some(p=>String(k).toLowerCase().replace(/^[a-z]:/,'').startsWith(p)),N=S.nasc=S.nasc||{};
 /* rimetti ciò che non è più nascosto */
 Object.keys(N).forEach(p=>{const q=JSON.parse(p);if(q.some(hid)||N[p].l&&N[p].l.some(hid))return;let o=S;for(let i=0;i<(N[p].l?q.length:q.length-1);i++){if(o[q[i]]==null||typeof o[q[i]]!=='object')o[q[i]]={};o=o[q[i]]}
  if(N[p].l){if(Array.isArray(o))N[p].l.forEach(x=>{if(!o.includes(x))o.push(x)})}else if(o[q[q.length-1]]==null||q[0]==='heroes')o[q[q.length-1]]=N[p].v;delete N[p]});
 if(NASC.length)(function w(o,path){if(!o||typeof o!=='object')return;
  if(Array.isArray(o)){const out=o.filter(x=>typeof x==='string'&&hid(x));if(out.length&&path[0]!=='team'){const k=JSON.stringify(path);N[k]={l:[...new Set([...(N[k]&&N[k].l||[]),...out])]};for(let i=o.length-1;i>=0;i--)if(out.includes(o[i]))o.splice(i,1)}o.forEach((x,i)=>w(x,[...path,i]));return}
  Object.keys(o).forEach(k=>{if(!path.length&&(k==='nasc'||k==='diario'))return;if(hid(k)){let v=o[k];if(path[0]==='heroes'&&v&&v.eq)v={...v,eq:v.eq.map(()=>null)};/* gli oggetti che indossava tornano liberi nello zaino */N[JSON.stringify([...path,k])]={v};delete o[k]}else w(o[k],[...path,k])})})(S,[]);
 if(!Object.keys(N).length)delete S.nasc}
/* album degli oggetti: S.iv = {id: rarità più alta mai avuta + 1}. Un oggetto visto resta nell'album anche se si vendono tutte le copie (01/01/2027) */
function ivMark(){const v=S.iv||(S.iv={});for(const x of S.inv||[]){const r=(x.s||0)+1;if(!(v[x.id]>=r))v[x.id]=r}}
let saveHold=0;/* >0: salvataggi sospesi (molte fusioni di fila), se ne fa uno solo alla fine */
function save(){if(saveHold)return;try{ivMark()}catch(_){}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}}
/* set di una sola classe: le armi delle altre classi nei set dei mondi 1-11 non esistono più. Ogni arma tolta diventa
   l'arma della stessa classe più vicina per valore (prima nello stesso mondo, poi tra tutti i set). */
function migSetCls(){if(S.it4)return;const sub=id=>{if(ITEM[id]||id<1100||id>2200)return null;const w=Math.floor((id-1000)/100),r=(id-1000)%100>=50?1:0,i=(id-1000)%50;if(i>3||!GWORLD[w])return null;
  const cls=i+1,a=gAtk(w)*(r?1.3:1);let best=null,bd=1e9;ITEMS.forEach(n=>{if(n.cls!==cls||slotOf0(n)!==0)return;const d=Math.abs(Math.log(n.atk/a))+(n.w===w?0:.3);if(d<bd){bd=d;best=n}});return best&&best.id};
 (S.inv||[]).forEach(x=>{const n=sub(x.id);if(n)x.id=n});
 if(S.cs&&S.cs.cards){const C=S.cs.cards;Object.keys(C).forEach(k=>{if(!k.startsWith("i:"))return;const n=sub(+k.slice(2));if(n){C["i:"+n]=(C["i:"+n]||0)+C[k];delete C[k]}})}
 S.it4=1;save()}
const slotOf0=it=>['blade','staff','orb','bow','dagger','star','mace','book'].includes(it.k)?0:1;
load();if(!S.seen)S.seen={};migrate();mig7();migItems();migSetCls();
const clsM=(it,h)=>!it.cls||it.cls===h.cls?1:.5;
const equippedBy=u=>HEROES.find(h=>S.heroes[h.id]&&S.heroes[h.id].eq.includes(u))||null;
const invItem=u=>{const x=S.inv.find(i=>i.u===u);if(!x)return null;const b=ITEM[x.id],m=ISTAR[x.s||0];return{...b,atk:Math.round(b.atk*m),hp:Math.round(b.hp*m),s:x.s||0,u,rt:x.rt}};
function stats(h){const st=S.heroes[h.id],c=CURVES[hkey(h)],m=RKM[hrk(h)]*(typeof cosM==='function'?cosM(h):1);const im=indM(h);let atk=Math.round(c.atk[st.lv-1]*m*im[0]),hp=Math.round(c.hp[st.lv-1]*m*im[1]),ea=0,eh=0;
 st.eq.forEach(u=>{const it=u&&invItem(u);if(!it)return;const m=clsM(it,h);ea+=Math.round(it.atk*m);eh+=Math.round(it.hp*m)});
 return{atk:atk+ea,hp:hp+eh,ea,eh,g:gearStats(h)}}
function gainExp(h,x){const st=S.heroes[h.id],c=CURVES[hkey(h)];let up=0;st.exp+=x;const cap=lvCap(h);while(st.lv<cap&&st.exp>=c.exp[st.lv-1]){st.exp-=c.exp[st.lv-1];st.lv++;up++}if(st.lv>=cap)st.exp=st.lv>=RCAP[hrk(h)]?0:Math.min(st.exp,(c.exp[st.lv-1]||0)*3);/* fermo al livello giocatore: l'esperienza resta in serbo (fino a 3 livelli) */return up}
const appEl=()=>document.querySelector('.app')||document.scrollingElement;const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
/* errori: invece di bloccare in silenzio, mostra un avviso con il motivo (utile per le segnalazioni) */
function errBar(m){try{let b=document.getElementById('errbar');if(!b){b=document.createElement('div');b.id='errbar';b.onclick=()=>b.remove();document.body.appendChild(b)}b.textContent='⚠ Qualcosa non ha funzionato: '+String(m).slice(0,160)+' (tocca per chiudere)';clearTimeout(errBar.h);errBar.h=setTimeout(()=>b.remove(),12000)}catch(_){}}
addEventListener('error',e=>errBar(e.message||e.error));addEventListener('unhandledrejection',e=>errBar(e.reason&&(e.reason.message||e.reason)));
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
/* vendita: metà del prezzo di Bottega, raddoppiato a ogni rango dell'oggetto */
const sellVal=x=>{const it=ITEM[x.id];return Math.round(it.price*Math.pow(2,x.s||0)*.5/10)*10};
/* cifre compatte nella barra in alto (oltre 100.000: 1,2 Mln / 345 mila), così stanno nelle cornici */
const shortN=v=>v>=1e6?(v/1e6).toLocaleString('it-IT',{maximumFractionDigits:v>=1e8?0:1})+' Mln':v>=1e5?Math.floor(v/1e3)+' mila':v.toLocaleString('it-IT');
function setGold(){const g=S.gold.toLocaleString('it-IT'),d=(S.dia==null?100:S.dia).toLocaleString('it-IT');$('goldv').textContent=shortN(S.gold);if($('diav'))$('diav').textContent=shortN(S.dia==null?100:S.dia);if($('lgold'))$('lgold').textContent=g;if($('ldia'))$('ldia').textContent=d}
/* navigazione */
function show(v){if(v!=='battle')$('over').classList.remove('on');document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(v==='map'?'lobby':v)));/* la mappa si apre da «Missione»: nella barra resta acceso Principale */$('nav').classList.toggle('hide',v==='battle'||v==='home');document.querySelector('.app').classList.toggle('nonav',v==='battle'||v==='home');document.body.classList.toggle('inbattle',v==='battle');document.body.classList.toggle('full',v==='home'||v==='lobby');document.body.classList.toggle('vbg-summon',v==='summon');document.body.classList.toggle('nottl',['squad','summon','shop','team'].includes(v));newsStop();if(v==='home')$('ttl').textContent='';if(v==='lobby'){$('ttl').textContent='Legami di Pietra';renderLobby()}if(v==='summon'){$('ttl').textContent='Buste';renderBuste()}
 if(v==='map'){pickCurrent();renderMap();closeSheet()}if(v==='team')renderTeam();if(v==='squad'){$('ttl').textContent='Squadra';renderSquad()}if(v==='shop'){$('ttl').textContent='Bottega';renderShop()}setGold();appEl().scrollTop=0}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));
/* mappa */
const unlocked=i=>i===0||(STAGES[i].world==='bonus'&&!bonusOk(STAGES[i].ch)?false:(STAGES[i].world?STAGES[i].wi===0:false)||(S.stars[STAGES[i-1].id]||0)>0);
let selStage=0,selCh=1;
/* titolo corto del capitolo (barra in alto) e nome senza l'etichetta (sopra la mappa) */
const chShort=(C,k)=>((C.lab||'Capitolo '+k).split(' · ')[0]),chNameOnly=C=>C.lab&&C.n.includes(' · ')?C.n.split(' · ').slice(1).join(' · '):C.n;
function renderMap(){
 const CM=BCH[selCh]?BCH:CHAPTERS,chs=Object.keys(CM).map(k=>CM===CHAPTERS?+k:k),open=c=>unlocked(STAGES.findIndex(s=>s.ch===c));
 {const i=chs.indexOf(selCh),pv=chs[i-1],nx=chs[i+1],nxo=nx!==undefined&&open(nx),lastOpen=chs.filter(open).length;
  $('maptabs').innerHTML=`<button type="button" class="chn" data-c="${pv}"${pv===undefined?' disabled':''} aria-label="Capitolo precedente">‹</button><span class="chl"><b>${esc(chNameOnly(CM[selCh]))}</b><small>${lastOpen} su ${chs.length} aperti${/Ciclo/.test(CM[selCh].lab||'')?' · '+esc((CM[selCh].lab||'').split(' · ').slice(1).join(' · ')):''}</small></span><button type="button" class="chn" data-c="${nx}"${nxo?'':' disabled'} aria-label="Capitolo successivo">${nx!==undefined&&!nxo?'🔒':'›'}</button>`}
 $('maptabs').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>{selCh=CM===CHAPTERS?+b.dataset.c:b.dataset.c;const f=STAGES.findIndex((s,i)=>s.ch===selCh&&unlocked(i)&&!S.stars[s.id]);selStage=f>=0?f:STAGES.findIndex(s=>s.ch===selCh);renderMap()});
 if(!CM[selCh])selCh=1;
 $('ttl').textContent=chShort(CM[selCh],selCh);/* in alto solo «Capitolo N» / «Epoca N» / «Filler N»: il nome completo sta sopra la mappa */
 $('map').innerHTML='<div class="mapin" id="mapin" style="background-image:url(img/'+(CM[selCh].map||'bg_map')+'.jpg)">'+STAGES.map((s,i)=>{if(s.ch!==selCh)return'';const st=S.stars[s.id]||0,lk=!unlocked(i),nx=!lk&&!st;return`<button type="button" class="node${s.boss?' boss':''}${lk?' lock':''}${nx?' next':''}${i===selStage?' sel':''}" style="left:${s.at[0]}%;top:${s.at[1]}%" data-i="${i}" aria-label="Livello ${s.id} ${esc(s.n)}${lk?' bloccato':''}">${s.boss?'♛':s.id}<span class="nstars">${st?'★'.repeat(st)+'☆'.repeat(3-st):''}</span></button>`}).join('')+'</div>';
 $('map').querySelectorAll('.node').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!unlocked(i)){toast('Completa prima il livello precedente');return}selStage=i;renderMap();openSheet()});
 renderSheet();requestAnimationFrame(()=>{const m=$('map'),ns=[...m.querySelectorAll('.node')],n=m.querySelector('.node.sel')||m.querySelector('.node.next');if(!ns.length)return;
  /* centra tutte le tappe se ci stanno nello schermo, altrimenti la tappa attuale */
  const xs=ns.map(e=>e.offsetLeft),a=Math.min(...xs)-40,b=Math.max(...xs)+40;m.scrollLeft=b-a<=m.clientWidth?(a+b)/2-m.clientWidth/2:(n?n.offsetLeft-m.clientWidth/2:0)})}
function openBonusMap(k){selCh=k;const f=STAGES.findIndex((s,i)=>s.ch===k&&unlocked(i)&&!S.stars[s.id]);selStage=f>=0?f:STAGES.findIndex(s=>s.ch===k);mapKeep=1;show('map')}
function openSheet(){$('sheet').classList.add('open');$('sheetBg').classList.add('open')}
function closeSheet(){$('sheet').classList.remove('open');$('sheetBg').classList.remove('open')}
function renderPortals(){const open=chDone(3);$('ttl').textContent='Portali';const ids=Object.keys(WCH);
 const wst=k=>STAGES.filter(s=>s.ch===k).reduce((a,s)=>a+(S.stars[s.id]||0),0);
 $('map').innerHTML=`<div class="portals">${ids.map(k=>{const w=WCH[k],n=wst(k);return`<button type="button" class="portal" data-w="${k}" style="--g:${w.g}"><span class="lock">${n?'★ '+n+'/9':'Nuovo'}</span><small>${esc(w.t)}</small><b>${esc(w.n)}</b></button>`}).join('')}</div>`;
 const info=k=>{const w=WCH[k],list=STAGES.map((s,i)=>[s,i]).filter(([s])=>s.ch===k);
  $('sheet').innerHTML=`<div class="note">${esc(w.t)} · ${esc(w.gn)}</div><h2>${esc(w.n)}</h2><p>${esc(w.d)}</p><p class="note">${esc(w.gn)}: ${GIM[w.gim].d}. </p>
  <div class="eps">${list.map(([s,i])=>{const st=S.stars[s.id]||0,ok=unlocked(i);return`<button type="button" class="btn ep${ok?'':' off'}" data-i="${i}" ${ok?'':'disabled'}>${s.wi+1}. ${esc(s.n.split(' · ')[0])} <span>${ok?'★'.repeat(st)+'☆'.repeat(3-st):'bloccato'}</span></button>`}).join('')}</div>`;
  $('sheet').querySelectorAll('.ep').forEach(b=>b.onclick=()=>startStage(+b.dataset.i))};
 $('map').querySelectorAll('.portal').forEach(b=>b.onclick=()=>info(b.dataset.w));
 $('sheet').innerHTML=`<h2>Oltre i portali</h2><p>${open?'Il Collezionista è fuggito portando con sé l\'eco delle Pietre. Otto varchi conducono ai mondi dove ha lasciato le sue tracce.':'Nella storia i portali si aprono alla fine del capitolo 3, ma gli episodi si possono già giocare.'}</p><p class="note">Tocca un portale: ogni mondo è un episodio di 3 livelli con una sua meccanica sulla board. ${NEXT_ERAS}</p>`}
/* capitolo da mostrare aprendo la mappa: quello dell'ultimo livello giocato (se è un capitolo della mappa),
   altrimenti il primo livello ancora da fare. I livelli speciali (Ospiti 'G', Inferi 'H') non hanno mappa. */
let mapKeep=0;/* aprendo un mondo bonus dal menu Battaglia la mappa resta su quel mondo */
function pickCurrent(){if(mapKeep){mapKeep=0;return}/* Missione e Mappa portano sempre alla storia: i mondi bonus si aprono solo dal menu Battaglia */
 const main=i=>i>=0&&STAGES[i]&&!STAGES[i].world&&!!CHAPTERS[STAGES[i].ch]&&!BCH[STAGES[i].ch],lp=(()=>{try{return stage&&STAGES[stageIdx]===stage?stageIdx:-1}catch(_){return -1}})();
 if(main(lp)){const c=STAGES[lp].ch,f=STAGES.findIndex((s,i)=>s.ch===c&&unlocked(i)&&!S.stars[s.id]);selCh=c;selStage=f>=0?f:lp;return}
 const f=STAGES.findIndex((s,i)=>!s.world&&unlocked(i)&&!S.stars[s.id]);let last=-1;STAGES.forEach((s,i)=>{if(main(i)&&!STAGES[i].world)last=i});selStage=f<0?last:f;selCh=STAGES[selStage].ch}
const tintCSS=f=>f&&f.hue!=null?` style="filter:hue-rotate(${f.hue}deg) saturate(${f.sat||1})"`:'';
/* resistenza di un nemico vista dalla scheda del livello (prima di giocare) */
function sheetRes(s,f){const e=EN[f.k],o=stage;stage=s;try{return foeRes({...f,n:e.n,boss:e.boss,elite:e.elite,el:e.el})}finally{stage=o}}
function renderSheet(){const s=STAGES[selStage],foes={};s.waves.flat().forEach(f=>{foes[f.k]=f});const F=EN[s.foe];
 $('sheet').innerHTML=`<button type="button" class="x" id="sheetX" aria-label="Chiudi">✕</button><div class="head">${F.ill?`<img src="img/ill_${F.ill}.jpg" alt="${esc(F.n)}"${tintCSS(F)}>`:`<img class="spr" src="img/spr_${F.img}.webp" alt="${esc(F.n)}">`}<div><div class="note">${esc(chInfo(s.ch).n)}</div><h2>${s.id} · ${esc(s.n)}</h2><p>${esc(s.d)}</p></div></div><div class="chips">${Object.values(foes).map(f=>`<span class="chip">${esc(EN[f.k].n)}${f.weak?` · debole a ${EL[f.weak].n}`:''}${(r=>r?` · resiste a ${EL[r].n}`:'')(sheetRes(s,f))}</span>`).join('')}<span class="chip">${s.waves.length} ondate</span><span class="chip">+${S.stars[s.id]?Math.round(s.gold*.6*farmF(s)):s.gold} oro</span>${S.stars[s.id]&&farmF(s)>1?`<span class="chip">Ripetizione: premi ×${farmTx(farmF(s))}</span>`:''}</div>${(()=>{const got=S.stars[s.id]||0;return`<ul class="sobj" data-g="${got}"><li>★ Vinci il livello</li><li>★ Vinci entro ${s.par} mosse</li>${s.obj?`<li>★ ${esc(objText(s))}</li>`:''}</ul>`})()}<div class="acts">${STORY[s.id]&&(S.seen[s.id+'p']||S.seen[s.id+'o'])?'<button class="btn2 story" id="story" type="button" aria-label="Rivedi la storia">📜</button>':''}<button class="btn" id="go" type="button">Combatti · ${typeof enCost==='function'&&enCost(selStage)?enCost(selStage)+' ⚡':'gratis'}</button></div>`;{const C=chInfo(s.ch);$('sheet').style.setProperty('--shbg',`url(img/${C&&C.map||'bg_map'}.jpg)`)}
 $('sheetX').onclick=closeSheet;$('go').onclick=()=>{closeSheet();startStage(selStage)};if($('story'))$('story').onclick=()=>{const st=STORY[s.id];playDialog([...(S.seen[s.id+'p']?st.pre:[]),...(S.seen[s.id+'o']?st.post:[])])}}
/* squadra */
/* carta personaggio: bordo neon della rarità, sigla in alto a sinistra, esagono della classe in basso a sinistra,
   8 pallini degli oggetti sopra l'esagono (pieni col colore della classe dell'oggetto), gemma dell'elemento e stelle della rarità */
const CLS_SYM={1:'<path d="M17 5.5l2.4 3V20h-4.8V8.5z"/><path d="M11.5 20h11v2.6h-11z"/><path d="M15.8 22.6h2.4v3.6h-2.4z"/><circle cx="17" cy="27.6" r="1.7"/>',
 2:'<path d="M17 6.5S10.3 14.6 10.3 19.4a6.7 6.7 0 0 0 13.4 0C23.7 14.6 17 6.5 17 6.5z"/>',
 3:'<path d="M12.3 6.5Q25.5 17 12.3 27.5" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round"/><path d="M12.3 6.5V27.5" stroke="#000" stroke-width="1.1"/><path d="M8.5 17H23" stroke="#000" stroke-width="1.7"/><path d="M26 17l-3.6-2.4v4.8z"/>',
 4:'<path d="M17 7.5q4.6 5.6 1.9 11.6h-3.8Q13.6 13 17 7.5z"/><path d="M12.6 19.1h8.8v2.3h-8.8z"/><path d="M16 21.4h2v3.4h-2z"/><circle cx="17" cy="26.4" r="1.5"/>'};
const EL_SYM={fire:'<path d="M12 3c2 4 5.5 5.2 4.6 9.6A4.7 4.7 0 0 1 7.4 13c0-3 2.3-4 2.3-6.2C11 8.6 12 8.4 12 3z"/>',water:'<path d="M12 3.5S6.6 10 6.6 13.8a5.4 5.4 0 0 0 10.8 0C17.4 10 12 3.5 12 3.5z"/>',
 earth:'<path d="M5.5 18.5C5.5 9.5 12.5 5 19 5c0 7.5-4.5 13.8-13.5 13.5z"/><path d="M5.5 18.5L14 10" stroke="#0006" stroke-width="1.2" fill="none"/>',light:'<path d="M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z"/>'};
const clsHex=(cls,cl='cxh')=>`<svg class="${cl}" viewBox="0 0 34 34" aria-label="${CLS[cls]}"><polygon points="17,1 31,9 31,25 17,33 3,25 3,9" fill="${NEON[cls]}" stroke="#000" stroke-width="1.6"/><g fill="#000">${CLS_SYM[cls]||''}</g></svg>`;
const elGem=el=>`<svg class="elgem" viewBox="0 0 24 24" aria-label="${EL[el].n}"><polygon points="12,1 22,7 22,17 12,23 2,17 2,7" fill="${EL[el].c}" stroke="#fff" stroke-width="1.2"/><polygon points="12,1 22,7 12,11 2,7" fill="#fff" opacity=".35"/><g fill="#fff" opacity=".62">${EL_SYM[el]}</g></svg>`;
function eqDots(h){const st=S.heroes[h.id]||{eq:[]};return`<div class="eqd">${[7,6,5,4,3,2,1,0].map(k=>{const it=st.eq&&st.eq[k]&&invItem(st.eq[k]);return`<i${it?` class="on" style="--dc:${NEON[it.cls||0]}"`:''}></i>`}).join('')}</div>`}
/* nome sulla carta sempre intero: più piccolo se lungo, su due righe (tre per i nomi lunghissimi) se serve (misura in cqw, Metamorphous maiuscolo ≈ 0,8 em a lettera) */
function nmFit(n,w,mx){const W=n.split(' '),one=w/(.8*n.length);if(one>=mx*.78||W.length<2)return Math.min(mx,one);let b=99;for(let i=1;i<W.length;i++)b=Math.min(b,Math.max(W.slice(0,i).join(' ').length,W.slice(i).join(' ').length));const f2=w/(.8*b);return Math.min(mx*.86,f2<5.4&&W.length>2?w/(.8*Math.max(...W.map(x=>x.length))):f2)}
function cardHTML(h,line,rr){line=line||(hver(h)==='v'?'v':'h');const r=rr!=null?rr:rkOf(h,line),art=line==='v'&&typeof v1Card==='function'?v1Card(h):h.card?A[h.card]:null;
 return`<div class="card nk nr${r}${line==='v'?' v-v1':''}" style="--nc:${RK[r].c}" tabindex="0"><div class="frame"></div><div class="art">${art?`<img alt="Illustrazione di ${esc(h.name)}" src="${art}">`:`<div class="soon">Illustrazione in arrivo</div>`}</div><div class="holo"></div>${rkLabel(r)}${eqDots(h)}${clsHex(h.cls)}<div class="plate"><b style="--nf:${nmFit(h.name,56,8.3).toFixed(2)}cqw">${elGem(h.el)}<span>${esc(h.name).replace(/\S+-\S+/g,'<i class="nbr">$&</i>')}</span></b><div class="rst">${rkStars(r)}</div></div></div>`}
/* album delle figurine: categorie per elemento, scheda grande, immagine a schermo intero */
const ALBUM_SLOTS={fire:8,water:6,earth:7,light:6};
/* vocabolario unico delle carte personaggio:
Livello (esperienza e oro) · Rarità (da C a LMAX, si fondono copie: unica progressione della carta) · Costume (aspetto e piccolo bonus)
   · Forza di base (h.r 1-4: curva di crescita, vedi KEYS) · Potenza = il risultato di tutto */
const evBadge=h=>`<span class="evb" style="--gc:${typeof GRADEC!=='undefined'?GRADEC[Math.min(6,hev(h))]:'#fff'}">E${hev(h)+1}</span>`;
function potenza(h){const s=stats(h);return Math.round(s.atk*5+s.hp/8)}
function potLine(h){const p=[],r=hrk(h);if(r)p.push(`${RK[r].n} +${Math.round((RKM[r]-1)*100)}%`);if(typeof cosM==='function'&&cosM(h)>1)p.push(`${cosName(h)} +${Math.round((cosM(h)-1)*100)}%`);return`<div class="potb"><span>Potenza</span><b>${potenza(h).toLocaleString('it-IT')}</b><small>Liv. ${S.heroes[h.id].lv} /${lvCap(h)}${p.length?' · '+p.join(' · '):''}</small></div>${indHTML(h)}`}
function heroArt(h){return h.card?A[h.card]:A[h.chibi]}
function renderTeam(){if(albCat!=='hero'&&albCat!=='guest'){$('team').innerHTML=renderAlbumTabs()+renderAlbumCards(albCat);bindAlb();return}$('team').innerHTML=renderAlbumTabs()+`<p class="note">Tocca una carta per vederla ed evolverla. ×N = copie che hai.</p>`+ELS.filter(el=>albCat!=='guest'||HEROES.some(h=>h.guest&&h.el===el)).map(el=>{const hs=HEROES.filter(h=>h.el===el),own=hs.filter(owned).length;
  return`<div class="alb"><h3 style="--c:${EL[el].c}"><i></i>${EL[el].n}<span>${own} / ${hs.length}</span></h3><div class="albgrid">${hs.map(h=>{const st=S.heroes[h.id];const mr=Math.max(rkOf(h,'h'),rkOf(h,'v'));/* bordo del colore della rarità più alta posseduta (linea base o Variante) */return owned(h)?`<button type="button" class="fig fnk${mr>=7?' fmax':''}${canEvolve(h)?' canev':''}" style="--nc:${RK[mr].c}" data-h="${h.id}" aria-label="${h.name}"><span class="fimg" style="background-image:url(${typeof baseArt==='function'?baseArt(h):heroArt(h)})"></span>${rkLabel(mr)}<span class="ccount" aria-label="copie possedute">×${ensureC().cards[hver(h)+':'+h.id]||0}</span>${canEvolve(h)?'<span class="evready">Evolvi!</span>':''}<b>${h.name}</b><small>Liv. ${st.lv} · ${RK[mr].n}</small></button>`:`<div class="fig empty"><span class="fimg lockimg" style="background-image:url(${A[h.chibi]})"></span><b>Da reclutare</b><small>${h.guest?'Sfida in Battaglia':(typeof h.ch==='string'?'Mondo bonus':'Cap. '+h.ch)}</small></div>`}).join('')}</div></div>`}).join('');
 $('team').querySelectorAll('.fig[data-h]').forEach(b=>b.onclick=()=>openHeroCard(b.dataset.h));bindAlb()}
function bindAlb(){$('team').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{albCat=b.dataset.a;renderTeam()});$('team').querySelectorAll('.cfig[data-c],.icell[data-c]').forEach(b=>b.onclick=()=>openCard(b.dataset.c))}
/* ===== SQUADRA: formazione, livello, evoluzione, equipaggiamento (tutto in una pagina, senza finestre sovrapposte) ===== */
let sqHero='brace',sqSlot=null;
/* riepilogo della squadra: attacco e vita totali, attacco per colore, abilità e bonus attivi */
const PSN={atkbuf:'Comando',def:'Scudo',bias:'Richiamo delle gemme',clean:'Purificazione',firstcrit:'Primo colpo',lowhp:'Furia',multi:'Colpo multiplo',regen:'Rigenerazione',stun:'Stordimento'};
function teamSummary(mode){const us=S.team.map(id=>{const h=HERO[id];return{h,s:stats(h)}}),cs=us.filter(u=>u.h.ps&&u.h.ps.id==='atkbuf'),ds=us.filter(u=>u.h.ps&&u.h.ps.id==='def'),nC=cs.length,nD=ds.length,ab=1+.1*nC;
 const ua=us.map(u=>Math.round(u.s.atk*ab)),atk=ua.reduce((a,b)=>a+b,0),hp=us.reduce((a,u)=>a+u.s.hp,0),num=v=>v.toLocaleString('it-IT');
 /* grafico a barre: una barra per titolare, del colore della sua classe */
 const chart=(tit,tot,vals)=>{const mx=Math.max(1,...vals);return`<div class="tch"><div class="tch-h"><span>${tit}</span><b>${num(tot)}</b></div><div class="tch-st">${us.map((u,i)=>`<em style="--c:${EL[u.h.el].c};flex:${vals[i]||0}"></em>`).join('')}</div>${us.map((u,i)=>`<div class="tel" style="--c:${EL[u.h.el].c}"><span>${esc(u.h.name)}</span><i><em style="width:${Math.max(3,vals[i]/mx*100)}%"></em></i><b>${num(vals[i])}</b></div>`).join('')}</div>`};
 const dots=hs=>`<span class="tdots">${hs.map(h=>`<i style="--c:${EL[h.el].c}" title="${esc(h.name)}"></i>`).join('')}</span>`,nm=hs=>hs.map(h=>h.name).join(', ');
 const bon=[];if(nC)bon.push({who:cs.map(u=>u.h),t:'Comando',d:`ATK di tutta la squadra +${10*nC}%`});if(nD)bon.push({who:ds.map(u=>u.h),t:'Scudo',d:`Danni subiti −${Math.round((1-Math.pow(.9,nD))*100)}%`});
 us.forEach(u=>{if(u.h.ps&&!['atkbuf','def'].includes(u.h.ps.id)){bon.push({who:[u.h],t:PSN[u.h.ps.id]||'Passiva',d:u.h.ps.d.replace(/^Passiva[^:]*: /,''),me:1,ps:1})}
  if(hev(u.h))bon.push({who:[u.h],t:EVN[hev(u.h)],d:`+${Math.round((EVM[hev(u.h)]-1)*100)}% statistiche`,me:1,ic:'⬆'});if(typeof cosM==='function'&&cosM(u.h)>1)bon.push({who:[u.h],t:'Costume '+cosName(u.h),d:`+${Math.round((cosM(u.h)-1)*100)}% statistiche`,me:1,ic:'👗'})});bon.push(...gearTeamItems());
 return mode==='abil'?{us,bon,dots,nm}:`<div class="tsum"><h3 class="sub">Riepilogo squadra</h3>${chart('Attacco',atk,ua)}${chart('Vita',hp,us.map(u=>u.s.hp))}</div>`}
/* scheda Squadra › Abilità: abilità attive, passive, mosse supreme e bonus della squadra in campo */
function abilHTML(){const {us,bon,dots,nm}=teamSummary('abil');
 const card=(u,i)=>{const h=u.h,sk=h.sk,ps=h.ps,sp=typeof SUP!=='undefined'&&SUP[h.id],ok=sp&&supRk(h);
  return`<div class="abc" style="--c:${CLSC[h.cls]};--e:${EL[h.el].c}"><div class="abh"><span class="abav" style="background-image:url(${heroChibi(h)})"></span><span class="abpos">${i+1}°</span>
   <span class="abn"><b>${esc(h.name)}</b><small>${CLS[h.cls]} · ${EL[h.el].n} · ${TEAM_POS[i]}</small></span></div>${indHTML(h)}
   <div class="abs act"><span class="abt">Abilità attiva</span><b>${esc(sk.n)}</b><p>${esc(sk.d)}</p><span class="abcd">⏱ ricarica ${sk.cd} turni</span></div>
   ${ps?`<div class="abs pas"><span class="abt">Passiva</span><b>${esc(PSN[ps.id]||'Passiva')}</b><p>${esc(ps.d.replace(/^Passiva[^:]*: /,''))}</p></div>`:''}
   ${sp?`<div class="abs sup${ok?'':' lk'}"><span class="abt">Mossa suprema${ok?'':' · si sblocca a SR'}</span><b>✦ ${esc(sp.n)}</b><p>${esc(sp.d)}</p></div>`:''}
   ${(()=>{const mine=bon.filter(x=>x.me&&!x.ps&&x.who[0]===h);return mine.length?`<div class="abs own"><span class="abt">Bonus di costume, armi ed evoluzione</span>${mine.map(x=>`<p><b>${x.ic||'⚔'} ${esc(x.t)}</b> · ${esc(x.d)}</p>`).join('')}</div>`:''})()}</div>`};
 return`<p class="note">In battaglia tocca il personaggio quando la sua abilità è pronta. La mossa suprema si carica come indicato e si attiva da sola.</p>
 <div class="abgrid">${us.map(card).join('')}</div>
 <div class="abbon"><h3 class="sub">Bonus comuni della squadra</h3><p class="note">Qui restano i bonus che si sommano tra più eroine e quelli della collezione; costumi, armi ed evoluzioni sono nella scheda di ciascuna.</p>${bon.filter(x=>!x.me).length?bon.filter(x=>!x.me).map(x=>`<div class="tsk">${dots(x.who)}<span><b>${esc(x.t)}</b><small>${esc(x.d)} · ${esc(nm(x.who))}</small></span></div>`).join(''):'<p class="note">Nessun bonus comune per ora: Comando, Scudo e i bonus di difesa, schivata e cure dell\'equipaggiamento compaiono qui.</p>'}</div>`}
/* inventario raggruppato: esemplari uguali e liberi in una riga con il numero di copie */
function invGroups(){const out=[],seen={};S.inv.forEach(x=>{const it=invItem(x.u),by=equippedBy(x.u);if(by){out.push({...it,cnt:1});return}const key=x.id+'.'+(x.s||0);if(seen[key]){seen[key].cnt++;return}seen[key]={...it,cnt:1};out.push(seen[key])});return out}
const itemArt=it=>ITEM_ART.has(it.id)?`<img class="iart" src="img/item_${it.id}.jpg" alt="">`:icon(it.k);
/* ---- formato comune dei negozi degli eventi (Casinò, Natale…): pagina a tutto schermo con sfondo, carte come la Bottega ----
   o={title,cur:html icona valuta,n:valuta posseduta,bg:url sfondo,note,sections:[{h,sub,items:[{id,n,sub,img|ic,col,tag,cls,price,dis,done}]}],back(),buy(id)} */
/* Negozi a moneta propria (Casinò, Natale, Porto) nella cornice dell'Arena: testata, copertina con il protagonista, reparti, merce su tre colonne.
   o.tabs (facoltativo) = [{k,n,ic:url chibi,art:url carta,ac,ac2,h,sub,note,sections}]; senza, ogni sezione diventa un reparto. La nota lunga sta dietro al «?». */
const evTab={};
function evShop(o){const ov=$('pkov'),old=ov.querySelector('.esw .arb'),key=o.title,ac=o.ac||'#ffd36b',ac2=o.ac2||'#fff0c4';
 const T=(o.tabs||o.sections.filter(s=>s.items.length).map((s,i)=>({k:'s'+i,n:s.tab||s.h,h:s.h,sub:s.sub,ac:s.ac,ac2:s.ac2,art:s.art||(s.items.find(x=>x.img)||{}).img,sections:[{items:s.items}]}))).filter(t=>t.sections.some(s=>s.items.length));
 const t=T.find(x=>x.k===evTab[key])||T[0],same=old&&evTab[key+'@']===t.k,sc=same?old.scrollTop:0;evTab[key+'@']=evTab[key]=t.k;
 const card=it=>{const miss=it.price-o.n,no=!it.done&&!it.dis&&miss>0;return`<div class="esc${it.done?' own':''}${no||it.dis?' no':''}" style="--nc:${it.col||RK[0].c}"><span class="esi${/card|carta/i.test(it.img||'')?' tall':''}"${it.img?` style="background-image:url('${it.img}')"`:''}>${!it.img&&it.ic?it.ic:''}${it.tag&&it.tag!=='<span></span>'?`<i class="est">${it.tag}</i>`:''}${it.cls!=null?clsHex(it.cls,'cxh sm'):''}</span><b>${esc(it.n)}</b><small>${it.done?'':esc(it.sub||'')}</small>
  <button type="button" class="esp" data-ev="${it.id}"${it.done||it.dis||no?' disabled':''}${no?` aria-label="${esc(it.n)}: costa ${it.price}, te ne mancano ${miss}"`:''}>${it.done?'Tuo ✔︎':`${o.cur}<span>${it.price.toLocaleString('it-IT')}</span>`}</button></div>`};
 ov.innerHTML=`<div class="arw esw${o.bg?' uibg':''}" style="--ac:${t.ac||ac};--ac2:${t.ac2||ac2}${o.bg?`;--pbg:url(${o.bg})`:''}"><div class="arh"><button type="button" class="arbk" id="evBack" aria-label="Indietro">‹</button><h2>${esc(o.title)}</h2><div class="esm">${o.cur}<b>${o.n.toLocaleString('it-IT')}</b></div></div>
 <div class="esh"${o.bg?` style="--evbg:url('${o.bg}')"`:''}>${t.art?`<span class="esar" style="background-image:url('${t.art}')"></span>`:''}<div class="esht"><h3>${esc(t.h||t.n)}</h3>${t.sub?`<p>${t.sub}</p>`:''}${t.note?`<em>${t.note}</em>`:''}</div>${o.note?'<button type="button" class="esq" id="evInfo" aria-label="Come funziona">?</button>':''}</div>
 ${T.length>1?`<div class="estb" role="tablist">${T.map(x=>`<button type="button" role="tab" data-et="${x.k}" aria-selected="${x===t}" style="--ac:${x.ac||ac}">${x.ic?`<img src="${x.ic}" alt="">`:''}<span>${esc(x.n)}</span></button>`).join('')}</div>`:''}
 <div class="arb">${t.sections.filter(s=>s.items.length).map(s=>`${s.h?`<h3 class="ess">${esc(s.h)}${s.sub?`<small>${s.sub}</small>`:''}</h3>`:''}<div class="esg${s.items.length<3?' few':''}">${s.items.map(card).join('')}</div>`).join('')}</div></div>`;
 ov.classList.add('on');ov.onclick=ov.onpointerdown=ov.onpointerup=null;ov.querySelector('.arb').scrollTop=sc;$('evBack').onclick=o.back;
 if($('evInfo'))$('evInfo').onclick=()=>{$('modalBox').innerHTML=`<button type="button" class="x" id="cls" aria-label="Chiudi">✕</button><h2>${esc(o.title)}</h2><p class="note">${o.note}</p>`;$('modal').classList.add('on');$('cls').onclick=closeModal};
 ov.querySelectorAll('[data-et]').forEach(b=>b.onclick=()=>{evTab[key]=b.dataset.et;evShop(o)});
 ov.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>o.buy(b.dataset.ev))}
$('play').onclick=()=>{/* passaggio alla home: sfuma in bianco, cambia pagina, poi il bianco svanisce */
 if(window.__NODRAGON||matchMedia('(prefers-reduced-motion: reduce)').matches){show('lobby');return}
 if(document.getElementById('wfade'))return;const w=document.createElement('div');w.id='wfade';document.body.appendChild(w);
 requestAnimationFrame(()=>w.classList.add('in'));setTimeout(()=>{show('lobby');requestAnimationFrame(()=>{w.classList.remove('in');w.classList.add('out')});setTimeout(()=>w.remove(),900)},480)};
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
/* dialoghi */
const OWL='<svg viewBox="0 0 80 80"><ellipse cx="40" cy="48" rx="24" ry="26" fill="#8a6a4a"/><ellipse cx="40" cy="54" rx="15" ry="17" fill="#e8d3a0"/><path d="M18 30l6-14 10 10M62 30l-6-14-10 10" fill="#8a6a4a"/><circle cx="30" cy="36" r="10" fill="#fff"/><circle cx="50" cy="36" r="10" fill="#fff"/><circle cx="30" cy="37" r="5" fill="#1a1030"/><circle cx="50" cy="37" r="5" fill="#1a1030"/><path d="M24 27h12M44 27h12" stroke="#4a3a2a" stroke-width="3"/><path d="M37 44l3 6 3-6z" fill="#e8a03a"/><path d="M28 60q-4 6 0 10M52 60q4 6 0 10" stroke="#6a4a2a" stroke-width="2" fill="none"/><circle cx="54" cy="37" r="11" fill="none" stroke="#e8b85a" stroke-width="2"/></svg>';
const HOOD='<svg viewBox="0 0 80 80"><path d="M40 6C22 6 12 24 12 44v30h56V44C68 24 58 6 40 6z" fill="#2a1a3a"/><path d="M40 14c-11 0-18 12-18 26 0 10 6 16 18 16s18-6 18-16c0-14-7-26-18-26z" fill="#0a0612"/><ellipse cx="33" cy="38" rx="4" ry="2" fill="#c86bff"/><ellipse cx="47" cy="38" rx="4" ry="2" fill="#c86bff"/><path d="M26 66l14-8 14 8" stroke="#e8b85a" stroke-width="2" fill="none"/><circle cx="40" cy="62" r="4" fill="#7de3ff"/></svg>';
function portrait(k){const s=SPK[k];if(s.cut)return`<div class="pt cut" style="background-image:url(img/${s.img}.png?v=3)"></div>`;if(s.img)return`<div class="pt ill" style="background-image:url(img/${s.img}.jpg)"></div>`;if(s.hero)return`<div class="pt" style="background-image:url(${A[s.hero]})"></div>`;if(s.ill)return`<div class="pt ill" style="background-image:url(img/ill_${s.ill}.jpg)${s.hue!=null?`;filter:hue-rotate(${s.hue}deg) saturate(${s.sat})`:''}"></div>`;return`<div class="pt svg">${s.svg==='owl'?OWL:HOOD}</div>`}
function playDialog(lines){return new Promise(res=>{let i=0;const d=$('dlg');
 const step=()=>{if(i>=lines.length){d.classList.remove('on');d.innerHTML='';res();return}const[k,tx]=lines[i++],s=SPK[k];
  const ps=String(tx).split(/\n\n+/).map(x=>`<p>${esc(x).replace(/«([^»]+)»/g,'<q class="cit">$1</q>').replace(/\*([^*]+)\*/g,'<i>$1</i>')}</p>`).join('');
  d.innerHTML=`<div class="box ${s.side}${String(tx).length>360?' long':''}">${portrait(k)}<div class="tx"><b>${esc(s.n)}</b><div class="txs">${ps}</div><span class="nx">${i<lines.length?'Tocca per continuare ▸':'Tocca per chiudere'}</span></div><button type="button" class="skip">Salta</button></div>`;
  d.querySelector('.skip').onclick=ev=>{ev.stopPropagation();i=lines.length;step()}};
 d.onclick=step;d.classList.add('on');step()})}
/* menu principale */
/* barra «Novità»: prima le notizie del momento (calcolate a ogni giro), poi le ultime novità del gioco, dalla più recente.
   Quando si aggiunge una funzione importante, metterla in cima a NEWS e togliere in fondo le più vecchie (restano ~10) */
const NEWS=['🎆 Il Brindisi delle Epoche: il regalo di Capodanno ti aspetta nella schermata principale per tutto gennaio','Ripetere i livelli della storia rende di più: fino a ×4 di oro e molte più carte, se la squadra è indietro','Porta degli Inferi: Virgilio e Dante vi guidano nei nove cerchi','Bottega › Decorazioni: cornici e sfondi per la Squadra, con l\'oro','Forziere mitico in Bottega: un oggetto già potenziato (R, SR o UR) e una carta eroe SR o UR','Clessidre d\'argento: ognuna toglie 3 ore alla ricarica dei cuori della Scelta del Destino','Energia fino a 150: quella in più dei premi dura un\'ora','Bottega, sezione Diamanti: fulmini, clessidre, oro e diamanti ogni giorno','Oggetti con una sola rarità, da C a LMAX, come le carte eroe','Mondi bonus rinnovati: si aprono avanzando nella storia','Gli eroi salgono di livello con l\'oro, fino al livello del giocatore','Torre degli Inferi: tre difficoltà e nemici nuovi ogni settimana','Nuove reclute nella storia: due volti inediti nel Filler 4 e nell\'Epoca 9','Bottega settimanale: carte di ogni rarità ed equipaggiamento a rotazione'];
function newsNow(){const out=[],days=7-((new Date().getDay()+6)%7),dd=days===1?'domani':'tra '+days+' giorni';
 try{if(typeof dshop==='function'&&!dshop().silver)out.push('Forziere d\'argento gratis oggi in Bottega')}catch(e){}
 try{if(typeof hellOpen==='function'&&hellOpen())out.push('Torre degli Inferi: nemici di '+chInfo(hellWeekCh()).n+', cambiano '+dd)}catch(e){}
 out.push('Merce nuova in Bottega '+dd);
 try{if(typeof enOxLeft==='function'&&enOxLeft())out.push('Hai energia oltre il massimo: usala entro '+enOxLeft()+' minuti')}catch(e){}
 return[...out,...NEWS]}
/* barra delle novità: scorre via script (l'animazione CSS si ferma su alcuni iPhone) */
/* regola: la scritta scorre solo nella schermata principale; uscendo si ferma, tornando riparte sempre dall'inizio */
let newsAn=null,newsK='';function newsStop(){if(newsAn){newsAn.cancel();newsAn=null}newsK=''}
function newsTick(){const sp=$('newsTxt');if(!sp)return;const lob=$('v-lobby');if(!lob||!lob.classList.contains('on')){newsStop();return}const tx=newsNow().join('   ·   ');if(sp.textContent!==tx)sp.textContent=tx;const box=sp.parentNode,lab=box.querySelector('b'),bw=box.clientWidth-(lab?lab.offsetWidth:0),sw=sp.scrollWidth,k=tx+'|'+bw;
 if(!bw||!sw)return;if(newsAn&&newsK===k&&newsAn.playState==='running')return;
 /* se cambia solo il testo riparte dal punto in cui era, così non salta */
 const t0=newsAn&&newsAn.currentTime!=null&&newsK.split('|')[1]===String(bw)?newsAn.currentTime:0;if(newsAn)newsAn.cancel();newsK=k;
 /* animazione sul compositor: niente calcoli a ogni fotogramma */
 const dur=(bw+sw)/45*1000;newsAn=sp.animate([{transform:`translate3d(${bw}px,0,0)`},{transform:`translate3d(${-sw}px,0,0)`}],{duration:dur,iterations:Infinity});newsAn.currentTime=t0%dur}
/* controllo continuo: la barra non deve fermarsi mai (iPhone mette in pausa le animazioni quando l'app va in secondo piano, si blocca lo schermo o cambia la vista) */
setInterval(newsTick,2000);['visibilitychange','pageshow','focus','orientationchange','resize'].forEach(ev=>window.addEventListener(ev,()=>setTimeout(newsTick,60)));document.addEventListener('visibilitychange',()=>setTimeout(newsTick,60));
function renderLobby(){const MAIN=STAGES.filter(s=>!s.world),tot=MAIN.reduce((a,s)=>a+(S.stars[s.id]||0),0),lv=Math.round(S.team.reduce((a,id)=>a+S.heroes[id].lv,0)/4),CHS=Object.keys(CHAPTERS).map(Number).filter(n=>n>0),stones=CHS.filter(chDone).length;/* un frammento della Pietra Madre per ogni capitolo completato */
 /* in alto: prima le risorse da spendere (energia, oro, diamanti), poi i progressi (squadra, stelle, frammenti) */
 $('res').innerHTML=`<div class="rrow rcur"><span class="ren" title="Energia"><i>⚡</i><b id="len">${typeof enS==='function'?enS().v+'/'+EN_MAX:''}</b></span><span class="rgo" title="Oro"><i class="coin"></i><b id="lgold">${S.gold.toLocaleString('it-IT')}</b></span><span class="rdi" title="Diamanti"><i class="dia"></i><b id="ldia">${(S.dia==null?100:S.dia).toLocaleString('it-IT')}</b></span></div>
 <div class="rrow rprog"><span title="Livello della squadra"><i class="hic" style="--k:0"></i>Squadra ${lv}</span><span title="Stelle"><i class="hic" style="--k:1"></i>${tot}/${MAIN.length*3}</span><span title="Frammenti della Pietra Madre: uno per ogni capitolo completato"><i class="hic" style="--k:2"></i>${stones}/${CHS.length}</span></div>`;
 newsTick();requestAnimationFrame(()=>{document.querySelector('.lob').style.setProperty('--st',($('topbar').offsetHeight+18)+'px')})}
$('oQuest').onclick=()=>show('map');
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>toast('Prossimamente: nel gioco originale era una modalità online'));
document.querySelectorAll('[data-side=missions]').forEach(b=>b.onclick=()=>{const rows=Object.entries(CHAPTERS).map(([c,ch])=>{const ss=STAGES.filter(s=>s.ch==c&&!s.world),st=ss.reduce((a,s)=>a+(S.stars[s.id]||0),0);return`<li>${esc(ch.n)}<b>${st} / ${ss.length*3} ★</b></li>`}).join('');
 $('modalBox').innerHTML=`<h2>Missioni</h2><ul class="rew" style="max-width:none">${rows}<li>Personaggi reclutati<b>${HEROES.filter(owned).length} / ${HEROES.length}</b></li><li>Personaggi almeno Super rari<b>${HEROES.filter(h=>owned(h)&&hrk(h)>=3).length}</b></li><li>Oggetti posseduti<b>${S.inv.length}</b></li></ul><div class="row2"><button type="button" class="btn" id="cls">Chiudi</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal});
document.querySelectorAll('[data-side=notice]').forEach(b=>b.onclick=()=>{$('modalBox').innerHTML=`<h2>Avvisi</h2><ul class="rew" style="max-width:none">${newsNow().map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div class="row2"><button type="button" class="btn" id="cls">Chiudi</button></div>`;$('modal').classList.add('on');$('cls').onclick=closeModal});
function closeModal(){$('modal').classList.remove('on','big','itemd')}
$('fs').onclick=()=>$('fs').classList.remove('on');$('sheetBg').onclick=closeSheet;
$('modal').onclick=ev=>{if(ev.target.id==='modal')closeModal()};
let shopTab='h',shopMore=40;
document.querySelectorAll('.shtabs button').forEach(b=>{const k={h:'carte',i:'ogg',c:'coll',inv:'zaino',dia:'dia'}[b.dataset.t],i=b.querySelector('i');if(k&&i)i.innerHTML=UIC[k]});document.querySelectorAll('.shtabs button').forEach(b=>b.onclick=()=>{shopTab=b.dataset.t;shopMore=40;appEl().scrollTop=0;document.querySelectorAll('.shtabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderShop()});
function renderShop(){
 if(shopTab==='dia'){$('shop').innerHTML=renderDiaShop();bindDiaShop();return}
 if(['h','i','c'].includes(shopTab)){$('shop').innerHTML=shopHTML(shopTab);$('shop').querySelectorAll('[data-sb]').forEach(b=>b.onclick=()=>shopBuy(+b.dataset.sb));return}
 /* zaino: ricerca e filtri restano fermi, si ridisegna solo l'elenco (così la tastiera non si chiude).
    Filtri a scelta multipla: dentro lo stesso gruppo si sommano (Ladro o Mago), tra gruppi diversi si incrociano (Mago e Rara). */
 const F=bagF,chip=(g,v,h,st)=>`<button type="button" data-f="${g}" data-v="${v}" aria-pressed="${F[g].has(v)}"${st?` style="${st}"`:''}>${h}</button>`;
 $('shop').innerHTML=`<div class="shfind"><label class="shq2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="shQ" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Cerca per nome" aria-label="Cerca un oggetto per nome" value="${esc(F.q).replace(/"/g,'&quot;')}"><button type="button" id="shQx" aria-label="Cancella la ricerca"${F.q?'':' hidden'}>✕</button></label>
  <div class="shbar"><button type="button" id="shFo" aria-expanded="${F.open}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8.500V20l-4-2.500v-4z"/></svg>Filtri<em id="shFn"></em></button><label class="shso"><small>Ordina per</small><select id="shSo" aria-label="Ordina per">${Object.entries(BAG_SO).map(([k,x])=>`<option value="${k}"${F.so===k?' selected':''}>${x.n}</option>`).join('')}</select></label><button type="button" id="shRv" aria-pressed="${F.rev}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4"/></svg></button></div><div class="shact" id="shAct"></div>
  <div class="shpan" id="shPan"${F.open?'':' hidden'}><h4>Tipo</h4><div class="shslot" role="group" aria-label="Tipo di oggetto">${GSLOT.map((g,k)=>chip('slot',k,`${slotIc(k)}<small>${esc(g.n)}</small>`)).join('')}</div>
   <h4>Classe</h4><div class="shch c4" role="group" aria-label="Classe">${[1,2,3,4].map(c=>chip('cls',c,clsHex(c,'cxh sm')+`<small>${CLS[c]}</small>`,`--c:${NEON[c]}`)).join('')}</div>
   <h4>Rarità</h4><div class="shch rkf" role="group" aria-label="Rarità">${RK.slice(0,8).map((r,k)=>chip('rk',k,`<b>${r.k}</b><small>${r.n.replace('Leggendaria MAX','Legg. MAX')}</small>`,`--c:${r.c}`)).join('')}</div>
   <h4>Stato</h4><div class="shch c3" role="group" aria-label="Stato">${[['dup','Doppioni'],['free','Non indossati'],['on','Indossati']].map(([k,n])=>chip('st',k,n)).join('')}</div>
   <div class="shend"><button type="button" class="btn2" id="shCl">Azzera</button><button type="button" class="btn" id="shOk"></button></div></div><small class="shn2" id="shN" aria-live="polite"></small></div>`;
 const q=$('shQ'),go=()=>{shopMore=40;bagList()};q.oninput=()=>{F.q=q.value;$('shQx').hidden=!F.q;go()};q.onkeydown=e=>{if(e.key==='Enter')q.blur()};$('shQx').onclick=()=>{q.value=F.q='';$('shQx').hidden=true;go()};
 $('shFo').onclick=()=>{F.open=!F.open;$('shPan').hidden=!F.open;$('shFo').setAttribute('aria-expanded',F.open)};$('shOk').onclick=()=>$('shFo').click();$('shSo').onchange=e=>{F.so=e.target.value;go()};$('shRv').onclick=()=>{F.rev=!F.rev;$('shRv').setAttribute('aria-pressed',F.rev);go()};
 $('shop').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const S0=F[b.dataset.f],v=b.dataset.f==='st'?b.dataset.v:+b.dataset.v;S0.has(v)?S0.delete(v):S0.add(v);b.setAttribute('aria-pressed',S0.has(v));go()});
 $('shCl').onclick=()=>{BAG_G.forEach(g=>F[g].clear());$('shop').querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',false));go()};bagList()}
/* ordini possibili: n = nome, f = confronto crescente, t = [crescente, decrescente] per il pulsante che capovolge */
const BAG_G=['slot','cls','rk','st'],BAG_ST={dup:'Doppioni',free:'Non indossati',on:'Indossati'},nmC=(a,b)=>a.n.localeCompare(b.n,'it'),
 /* g = gruppo che non si capovolge (armi prima degli altri), f = confronto crescente, poi sempre rarità e nome, così l'ordine è stabile e leggibile */
 BAG_SO={rk:{n:'Rarità',f:(a,b)=>(a.s||0)-(b.s||0),t:['dalla più comune','dalla più rara']},val:{n:'Valore',f:(a,b)=>a.val-b.val,t:['dal meno caro','dal più caro']},st:{n:'Statistica',g:(a,b)=>!!b.atk-!!a.atk,f:(a,b)=>(a.atk||a.hp)-(b.atk||b.hp),t:['dalla più bassa','dalla più alta']},cnt:{n:'Copie',f:(a,b)=>a.cnt-b.cnt,t:['da chi ne ha meno','da chi ne ha di più']},nome:{n:'Nome',f:nmC,t:['dalla A alla Z','dalla Z alla A']},u:{n:'Arrivo',f:(a,b)=>a.last-b.last,t:['dai più vecchi','dai più nuovi']}};
/* righe dello zaino dopo ricerca, filtri e ordine. Gruppi diversi si incrociano; «Doppioni» = ne hai almeno due della stessa rarità, anche se una è indossata */
function bagRows(F){const w=plain(F.q).split(/[\s']+/).filter(Boolean),has=(g,v)=>!F[g].size||F[g].has(v),so=BAG_SO[F.so],k=F.rev?-1:1,tot={},last={},wear=F.st.has('free')!==F.st.has('on')?(F.st.has('on')?1:-1):0;
 S.inv.forEach(x=>{const q=x.id+'.'+(x.s||0);tot[q]=(tot[q]||0)+1;if(!equippedBy(x.u))last[q]=Math.max(last[q]||0,x.u)});
 return invGroups().filter(g=>has('slot',slotOf(g))&&has('cls',g.cls)&&has('rk',g.s||0)&&w.every(x=>plain(g.n).includes(x))&&(!F.st.has('dup')||tot[g.id+'.'+(g.s||0)]>1)).map(g=>{const by=equippedBy(g.u);return{...g,by,val:sellVal({id:g.id,s:g.s}),last:by?g.u:last[g.id+'.'+(g.s||0)]}}).filter(g=>!wear||(wear>0?!!g.by:!g.by))
  .sort((a,b)=>(so.g?so.g(a,b):0)||k*so.f(a,b)||(b.s||0)-(a.s||0)||nmC(a,b)||!!a.by-!!b.by||a.u-b.u)}
const bagF={q:'',slot:new Set(),cls:new Set(),rk:new Set(),st:new Set(),so:'rk',rev:false,open:false},plain=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");
/* copie libere uguali in una riga sola (×N), 40 righe alla volta: con centinaia di oggetti l'elenco intero faceva chiudere Safari (01/01/2027) */
function bagList(){const R=$('shop'),F=bagF,so=BAG_SO[F.so],vis=BAG_G.reduce((a,g)=>a+F[g].size,0),L=bagRows(F),n=L.reduce((a,g)=>a+g.cnt,0),secs=F.so==='rk'&&L.reduce((m,g)=>{m[g.s||0]=(m[g.s||0]||0)+g.cnt;return m},{});
 $('shAct').innerHTML=[...[...F.slot].map(v=>['slot',v,GSLOT[v].n]),...[...F.cls].map(v=>['cls',v,CLS[v],NEON[v]]),...[...F.rk].sort().map(v=>['rk',v,RK[v].n,RK[v].c]),...[...F.st].map(v=>['st',v,BAG_ST[v]])].map(([g,v,t,c])=>`<button type="button" data-rm="${g}:${v}" style="--c:${c||'#ffd36b'}" aria-label="Togli il filtro ${t}">${t} ✕</button>`).join('');
 $('shAct').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const[g,v]=b.dataset.rm.split(':'),q=R.querySelector(`[data-f="${g}"][data-v="${v}"]`);if(q)q.click()});
 $('shFn').textContent=vis||'';$('shOk').textContent=n?'Mostra '+n.toLocaleString('it-IT')+(n===1?' oggetto':' oggetti'):'Nessun oggetto';$('shFo').classList.toggle('on',!!vis);$('shRv').setAttribute('aria-label','Capovolgi l\'ordine: ora '+so.t[F.rev?1:0]);
 R.querySelectorAll(':scope>.item,:scope>.shmore,:scope>.note,:scope>.shsec').forEach(x=>x.remove());$('shN').textContent=n?n.toLocaleString('it-IT')+(n===1?' oggetto':' oggetti')+' · '+so.t[F.rev?1:0]:'';
 R.insertAdjacentHTML('beforeend',L.length?L.slice(0,shopMore).map((it,i)=>`${secs&&(!i||(L[i-1].s||0)!==(it.s||0))?`<h3 class="shsec" style="--c:${RK[it.s||0].c}">${RK[it.s||0].n}<small>${secs[it.s||0].toLocaleString('it-IT')}</small></h3>`:''}<div class="item${it.by?' eqp':''}"><div class="ico">${itemTile(it.id,{u:it.u})}<span><b>${esc(it.n)}${it.cnt>1?' ×'+it.cnt:''}</b><em><u style="--c:${RK[it.s||0].c}">${RK[it.s||0].n}</u> · ${CLS[it.cls]}</em>${it.by?`<em class="shby"><img src="${heroChibi(it.by)}" alt="">indossato da ${esc(it.by.name)}</em>`:''}</span></div><span class="val">${[it.atk&&'ATK +'+it.atk,it.hp&&'HP +'+it.hp].filter(Boolean).join('<br>')}</span><button type="button" class="btn2" data-sell="${it.u}">Vendi ${it.val.toLocaleString('it-IT')} oro</button></div>`).join('')+(L.length>shopMore?`<button type="button" class="btn2 shmore" id="shMore">Mostra altri (${L.length-shopMore})</button>`:''):`<p class="note">${S.inv.length?'Nessun oggetto trovato: prova un altro nome o togli qualche filtro.':'Ancora nessun oggetto.'}</p>`);
 const keep=()=>{const y=appEl().scrollTop;bagList();appEl().scrollTop=y};if($('shMore'))$('shMore').onclick=()=>{shopMore+=40;keep()};
 /* gli oggetti indossati e quelli dalla Super rara in su chiedono conferma: la vendita non si annulla */
 R.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const u=+b.dataset.sell,x=S.inv.find(i=>i.u===u);if(!x)return;const by=equippedBy(u),go=()=>{ivMark();HEROES.forEach(o=>{const e=S.heroes[o.id].eq;e.forEach((y,i)=>{if(y===u)e[i]=null})});S.inv=S.inv.filter(i=>i.u!==u);S.gold+=sellVal(x);save();setGold();keep();toast('Venduto')};
  if(!by&&(x.s||0)<3)return go();
  $('modalBox').innerHTML=`<h2>Vendere?</h2><p class="inp"><b>${esc(ITEM[x.id].n)}</b>, ${RK[x.s||0].n.toLowerCase()}, per ${sellVal(x).toLocaleString('it-IT')} oro.${by?` Lo indossa <b>${esc(by.name)}</b>.`:''}</p><div class="row2"><button type="button" class="btn2" id="seNo">Annulla</button><button type="button" class="btn" id="seSi">Vendi</button></div>`;
  $('modal').classList.remove('big','itemd');$('modal').classList.add('on');$('seNo').onclick=closeModal;$('seSi').onclick=()=>{closeModal();go()}})}
/* azzeramento: salvataggio nuovo e ricarica della pagina, così ogni sistema riparte pulito */
function tilt(root){root.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',ev=>{const b=c.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width,y=(ev.clientY-b.top)/b.height;c.style.setProperty('--ry',(x-.5)*22+'deg');c.style.setProperty('--rx',(.5-y)*22+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.classList.add('tilt')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.classList.remove('tilt')})})}
