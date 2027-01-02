/* ================= INDOLI (Enrico, 31/12/2026) =================
   Stessa rarità e stesso livello = stessa forza complessiva: tutti usano la curva più alta (KEYS[4]); la vecchia forza di base nascosta (h.r) non conta più.
   Tarate con i bot (tools/sim, squadra con una sola indole, boss 15-7 e 30-7, 36 partite): A 25, B 28, P 24, S 25, C 28, E 27 vittorie; mosse medie A 15, P 17, S 17, C 19, E 18, B 20.
   A cambiare è il carattere: l'indole sposta la forza tra Attacco e Vita (solo la parte del personaggio, non gli oggetti) e aggiunge un vantaggio.
   In più una sfumatura personale fissa (±4%: chi ha più Attacco ha meno Vita), così due personaggi con la stessa indole non sono identici.
   Assegnate leggendo biografia, frasi e abilità; chi ha la stessa classe, abilità e passiva riceve indoli diverse.
   Regola: niente Stratega a chi ha già l'abilità ogni 3 turni (non ci guadagnerebbe). */
var IND={
 A:{n:'Assalto',ic:'ic_spada',c:'#ff6a4a',a:1.22,h:.9,d:'Attacco +22%, Vita −10%.'},
 B:{n:'Baluardo',ic:'ic_scudo',c:'#7ab8ff',a:.84,h:1.2,d:'Vita +20%, Attacco −16%.'},
 P:{n:'Precisione',ic:'ic_bersaglio',c:'#ffd23a',a:1.04,h:.98,crit:14,d:'Critico +14%, Attacco +4%, Vita −2%.'},
 S:{n:'Stratega',ic:'ic_cronometro',c:'#c79aff',a:.92,h:.99,cd:1,d:'L\'abilità si ricarica 1 turno prima, Attacco −8%.'},
 C:{n:'Custode',ic:'ic_cuore',c:'#7dffb0',a:.93,h:1.08,cure:40,d:'Cure della squadra +10%, Vita +8%, Attacco −7%.'},
 E:{n:'Equilibrio',ic:'ic_squadra',c:'#e8e2ff',a:1,h:1,def:8,d:'Attacco e Vita alla pari, Difesa della squadra +2%.'}};
var IND_L={
 A:'brace lagertha gilgamesh axotas wukong talestri antarah kaori malika ix9 iska nancywake caterina ramiro alessandro fioccogiada kollontaj nayeli odoacre olympe dartagnan crisanto agnese',
 B:'bramante giustiniani artu teofano rosalia cromagn linchong eracle tanit rancore leif grifo sofonisba ida gandhi jackcalloway clelia titocallido mulinello',
 P:'silvana bradamante guanyu elena margot tomoe sohayato selvaggia vipra galileo cole rashid ilse vera voltaire aurore tancredi albane rubina curie maitreyi',
 S:'pericle washington cesare cleopatra malinche gorbaciov colombo kennedy dihya khwarizmi leonardo rexvalentine richelieu dhuoda cerulario zhangqian nemo sorghaghtani luigixiv ossidiana arendt',
 C:'nerea katharina saladino nausicaa teodora cristinabelgiojoso harriet jeanvaljean sherazade catalhoyuk elenaflavia elizabethfry vedovaqing liqingzhao befana',
 E:'aurea matilde wilson augusto enheduanna mara okuni munchhausen ipazia nia zero ichabod teodolinda elizabethlavenza hiram cavour gulliver simplicius'};
var IND_OF={};Object.entries(IND_L).forEach(([k,l])=>l.split(' ').forEach(id=>IND_OF[id]=k));
/* mondi bonus e personaggi futuri senza indole scritta: a rotazione dall'id (mai Stratega con ricarica 3) */
HEROES.forEach(h=>{if(!IND_OF[h.id])IND_OF[h.id]=(h.sk.cd>3?'ABPSCE':'ABPCE')[indHash(h.id)%(h.sk.cd>3?6:5)];
 if(IND[IND_OF[h.id]].cd&&!h.skInd){h.sk={...h.sk,cd:Math.max(3,h.sk.cd-1)};h.skInd=1}});
function indHash(s){let h=11;for(const c of s)h=(h*37+c.charCodeAt(0))>>>0;return h}
function indOf(h){return IND&&IND_OF?IND[IND_OF[h.id]]||IND.E:null}
/* moltiplicatori [attacco, vita] della parte del personaggio */
function indM(h){const I=indOf(h);if(!I)return[1,1];const v=(indHash(h.id+'~')%9-4)/100;return[I.a*(1+v),I.h*(1-v)]}
/* critico, cure e difesa entrano come quelli degli oggetti */
{const gs=gearStats;gearStats=function(h){const o=gs(h),I=indOf(h);if(I){o.crit=Math.min(60,o.crit+(I.crit||0));o.cure+=I.cure||0;o.def+=I.def||0}return o}}
function indTag(h,k){const I=indOf(h,k);return`<span class="indt" style="--c:${I.c}">${ARTF.has(I.ic+'.webp')?`<img src="img/${I.ic}.webp" alt="">`:''}${I.n}</span>`}
function indHTML(h,k){const I=indOf(h,k);return`<div class="indb" style="--c:${I.c}"><span>Indole</span>${indTag(h,k)}</div>`}/* solo il nome: la spiegazione sta in Guida › Eroine (Enrico, 01/01/2027) */
/* ---- resistenze dei nemici: solo élite e boss, dal capitolo 5, mai nell'Arena (classifiche alla pari). È il colore dell'elemento del nemico, diverso da quello debole ---- */
var RES_K=.7;
function foeRes(f){if(!f||!(f.boss||f.elite)||!f.weak||!stage||stage.arena)return null;if(typeof stage.ch==='number'&&stage.ch<5)return null;const e=nfxEl(f);return e===f.weak?resOpp(f.weak):e}
function resOpp(w){return{water:'fire',fire:'earth',earth:'light',light:'water'}[w]}
NEWS.unshift('Ogni personaggio ora ha un\'indole: Assalto, Baluardo, Precisione, Stratega, Custode o Equilibrio. A parità di rarità e livello sono tutti ugualmente forti. Attenzione: élite e boss resistono a un colore (lo scudo)');

/* le sei indoli nella Guida, sotto la voce «Indole» di Eroine: cosa vuol dire, poi i numeri */
{const R=GUIDE.find(g=>g.k==='ero').rows,i=R.findIndex(r=>r[1]==='Indole');R.splice(i+1,0,...[['A','Colpisce forte ma regge meno.'],['B','Regge a lungo ma colpisce meno.'],['P','Fa più spesso colpi critici.'],['S','Usa l\'abilità più spesso.'],['C','Cura meglio la squadra.'],['E','Nessun punto debole.']].map(([k,t])=>['',IND[k].n,t,IND[k].d,IND[k].c,IND[k].ic]))}
