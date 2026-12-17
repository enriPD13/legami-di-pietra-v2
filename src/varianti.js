/* ================= VARIANTI DALLE IMMAGINI DI RISERVA =================
   Perchance crea 2 immagini per prompt: la seconda diventa una variante (file con suffisso _v, vedi tools/grafica/varianti.py).
   - forme «alfa» dei nemici (epoche.js, eventi.js): nei livelli 4-7, +8% di forza, carta a parte nel Bestiario
   - sfondo alternativo nei livelli 4-7 (stage.bgv, battle.js)
   - oggetti: aspetto alternativo da Ultra rara in su (itemImg, game.js)
   - mossa suprema: una delle due illustrazioni a caso (supArt, supreme.js)
   - qui: seconda fase dei boss e costumi alternativi delle reclute */

/* ---- seconda fase dei boss: sotto metà vita il boss cambia aspetto e si infuria (+15% attacco) ---- */
const bossV=f=>f&&f.boss&&!f.ph2&&ARTF.has('spr_'+f.img+'_v.webp');
Object.values(EN).forEach(f=>{if(f.boss&&ARTF.has('spr_'+f.img+'_v.webp')&&!IMG[f.img+'_v']){IMG[f.img+'_v']=new Image();IMG[f.img+'_v'].src='img/spr_'+f.img+'_v.webp'}});
{const hf=hitFoe;hitFoe=function(f,dmg,el,big){hf(f,dmg,el,big);
 if(bossV(f)&&!f.dead&&f.hp>0&&f.hp<=f.max/2){f.ph2=1;f.img=f.img+'_v';f.atk=Math.round(f.atk*1.15);
  if(f.ill&&ARTF.has('ill_'+f.ill+'_v.jpg')){f.ill=f.ill+'_v';const sp=$('splash');sp.innerHTML=`<div><img src="img/ill_${f.ill}.jpg" alt=""><b>${esc(f.n)}</b><div class="note">Seconda fase · attacco +15%</div></div>`;sp.classList.add('on');setTimeout(()=>sp.classList.remove('on'),1600)}
  burst(f.x,f.y-f.h*.5,'#ffffff',46,10);burst(f.x,f.y-f.h*.5,f.col||'#ff8a5a',36,8);float(f.x,f.y-f.h-10,'Seconda fase!','#ffd23a',1);shake=Math.max(shake,18);flash=.6}}}

/* ---- costumi alternativi delle reclute: carta e chibi con lo stesso costume (alt_<id>Card.jpg, spr_alt_<id>.webp) ----
   si sbloccano quando la carta base arriva a Super rara; solo estetici; non valgono per la Variante 1 */
const ALT_RK=3;
const altHas=h=>!!h&&ARTF.has('alt_'+h.id+'Card.jpg')&&ARTF.has('spr_alt_'+h.id+'.webp');
const altOpen=h=>altHas(h)&&rkOf(h,'h')>=ALT_RK;
const altOn=h=>altOpen(h)&&!!(S.alt&&S.alt[h.id])&&hver(h)!=='v'&&!(typeof skinOn==='function'&&skinOn(h));
{const ha=heroArt;heroArt=function(h){return altOn(h)?'img/alt_'+h.id+'Card.jpg':ha(h)}}
{const hc=heroChibi;heroChibi=function(h){return altOn(h)?'img/spr_alt_'+h.id+'.webp':hc(h)}}
{const ss=startStage;startStage=function(i){const r=ss(i);if(Array.isArray(TEAM))TEAM.forEach(u=>{if(altOn(u.h)){const im=new Image();im.src=heroChibi(u.h);u.img=im}});return r}}
{const oh=openHeroCard;openHeroCard=function(id,v){const r=oh(id,v),h=HERO[id];if(!altHas(h))return r;const box=$('modalBox'),to=$('tosq');if(!box||!to)return r;
 const d=document.createElement('div');d.className='altbox';const on=!!(S.alt&&S.alt[id]);
 d.innerHTML=altOpen(h)?`<span class="altpv" style="background-image:url(img/alt_${id}Card.jpg)"></span><span><b>Costume alternativo</b><small>${on?'Indossato: illustrazione e chibi':'Sbloccato'}</small></span><button type="button" class="btn2" id="altgo">${on?'Togli':'Indossa'}</button>`
  :`<span class="altpv lk" style="background-image:url(img/alt_${id}Card.jpg)"></span><span><b>Costume alternativo</b><small>Si sblocca quando la carta base arriva a ${RK[ALT_RK].n}</small></span>`;
 to.before(d);const b=$('altgo');if(b)b.onclick=()=>{S.alt=S.alt||{};S.alt[id]=on?0:1;save();toast(h.name+': '+(on?'costume originale':'costume alternativo'));openHeroCard(id,v);if(typeof renderTeam==='function'&&$('v-team').classList.contains('on'))renderTeam()};return r}}
