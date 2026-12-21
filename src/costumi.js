/* ================= COSTUMI (dal 19/12) =================
   Ogni personaggio ha UNA sola carta (linea di rarità 'h'). Le varianti sono costumi:
   - v  Variante 1      (carta 'v:id', album «Variante 1», arte v1_<id>Card.jpg / chibi)
   - a  Variante 2      (carta 'a:id', album «Variante Veneziana», arte alt_<id>Card.jpg / spr_alt_<id>.webp; si sblocca alla carta base Super rara)
   - x  Natalizia       (carta 'n:id', album «Natalizia», si compra nel negozio dell'evento di Natale)
   Ogni carta costume che arriva (busta, premio, acquisto, sblocco) vale 1 copia Comune della carta base: si fonde con e come una carta normale.
   Il costume si indossa dalla scheda del personaggio (S.heroes[id].cos = '' | 'v' | 'a' | 'x'): cambia illustrazione e chibi e dà un bonus
   alle statistiche = base del tipo × fascino del personaggio (massimo +18%).
   Migrazione (S.cosmig): le copie e le rarità della vecchia linea Variante si sommano alla carta base; Variante/costume indossati restano indossati. */
const COS={v:{n:'Variante 1',ic:'✦',b:.12,card:id=>'v:'+id},a:{n:'Veneziana',ic:'🎭',b:.08,card:id=>'a:'+id},x:{n:'Natalizia',ic:'🎄',b:.06,card:id=>'n:'+id}};
const COS_ORD=['v','a','x'];
/* fascino: ×1,5 protagoniste e reclute leggendarie (r 4), ×1,25 reclute r 3, ×1 le altre. Correzioni a mano in COS_FASC */
const COS_FASC={brace:1.5,nerea:1.5,silvana:1.5,aurea:1.5,rubina:1.5,befana:1.25};
const cosFasc=h=>COS_FASC[h.id]||(h.r>=4?1.5:h.r>=3?1.25:1);
const cosStOf=h=>S.heroes[h.id]||{};
/* il personaggio possiede il costume? (carta nell'album) */
function cosHas(h,k){const c=ensureC();if(k==='v')return typeof v1Ok==='function'&&v1Ok(h)&&(c.cards['v:'+h.id]||0)>0;
 if(k==='a')return typeof altHas==='function'&&altHas(h)&&(c.cards['a:'+h.id]||0)>0;
 if(k==='x')return !!(S.ev&&S.ev.natale&&S.ev.natale.skin&&S.ev.natale.skin[h.id]);return false}
function cosOf(h){const k=cosStOf(h).cos;return k&&cosHas(h,k)?k:''}
function cosM(h){const k=cosOf(h);return k?1+Math.round(COS[k].b*cosFasc(h)*100)/100:1}
const cosName=h=>{const k=cosOf(h);return k?COS[k].n:''};
const cosArt=(h,k)=>k==='v'?v1Card(h):k==='a'?'img/alt_'+h.id+'Card.jpg':k==='x'&&typeof skinCard==='function'?skinCard(h.id):null;
/* immagine standard (l'album mostra sempre questa) */
function baseArt(h){const st=S.heroes[h.id];if(!st)return heroArt(h);const c=st.cos;st.cos='';const a=heroArt(h);st.cos=c;return a}
/* carte album dei costumi natalizi e alternativi */
ACAT.splice(ACAT.findIndex(a=>a[0]==='v1')+1,0,['cos','Variante Veneziana'],['xmas','Natalizia']);
if(typeof XM_SKIN!=='undefined')XM_SKIN.forEach(([id])=>{const h=HERO[id];if(h)addCard({id:'n:'+id,t:'hero',r:7,n:h.name+' · Natalizia',hero:id,img:(typeof skinCard==='function'&&skinCard(id))||A[h.card],pack:[],cat:'xmas',fx:'holo'})});
HEROES.filter(h=>typeof altHas==='function'&&altHas(h)).forEach(h=>addCard({id:'a:'+h.id,t:'hero',r:7,n:h.name+' · Veneziana',hero:h.id,img:'img/alt_'+h.id+'Card.jpg',pack:[],cat:'cos',fx:'holo'}));
/* arriva una carta costume: segna il costume come posseduto e aggiunge 1 copia Comune alla carta base */
function cosGrant(cid){const x=CARD[cid],c=ensureC();if(!x)return{card:x,isNew:false};const isNew=!(c.cards[cid]>0);c.cards[cid]=1;c.cards['h:'+x.hero]=(c.cards['h:'+x.hero]||0)+1;save();return{card:x,isNew}}
{const g0=grant;grant=function(x){if(x&&x.t==='hero'&&/^[van]:/.test(x.id))return cosGrant(x.id);return g0.apply(this,arguments)}}
/* il costume alternativo si sblocca quando la carta base arriva a Super rara: la carta entra nell'album */
function cosSync(){let ch=0;HEROES.forEach(h=>{if(owned(h)&&typeof altOpen==='function'&&altOpen(h)&&!(typeof NT_VEN!=='undefined'&&NT_VEN.has(h.id))&&CARD['a:'+h.id]&&!(ensureC().cards['a:'+h.id]>0)){cosGrant('a:'+h.id);ch=1}});if(ch)save()}
/* migrazione dei salvataggi */
(function(){if(!S||S.cosmig)return;const c=ensureC(),X=S.ev&&S.ev.natale;
 HEROES.forEach(h=>{const st=S.heroes[h.id];if(!st)return;
  const nv=c.cards['v:'+h.id]||0,rv=st.rkv||[];const had=nv>0||rv.some(n=>n>0);
  if(had){st.rk=st.rk||[0,0,0,0,0,0,0,0];for(let r=1;r<=7;r++)st.rk[r]=(st.rk[r]||0)+(rv[r]||0);c.cards['h:'+h.id]=(c.cards['h:'+h.id]||0)+nv;c.cards['v:'+h.id]=1}
  delete st.rkv;
  let cos='';if(st.ver==='v'&&had)cos='v';if(X&&X.on&&X.on[h.id]&&X.skin&&X.skin[h.id])cos='x';if(S.alt&&S.alt[h.id])cos='a';st.ver='h';st.cos=cos;
  if(X&&X.skin&&X.skin[h.id]&&CARD['n:'+h.id]&&!(c.cards['n:'+h.id]>0))cosGrant('n:'+h.id)});
 if(X)X.on={};S.alt={};S.cosmig=1;save()})();
cosSync();
