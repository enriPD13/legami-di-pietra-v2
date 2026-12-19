/* ================= CAPITOLI BONUS «FAI DA TE» =================
   Scritti da Enrico in bonus/<nome>/capitolo.txt e letti da tools/grafica/bonus_fai.py al momento del build (BONUS_FAI).
   Compaiono in Battaglia → Mondi bonus, dopo quelli esistenti. Da 3 a 12 livelli, l'ultimo è il boss.
   Difficoltà = punto della storia (modello di potenza), si apre dopo il capitolo indicato, recluta facoltativa
   (si unisce al livello scelto), premio finale alla prima vittoria sul boss. Immagini con prefisso k<nome>
   (bg_k…, spr_k…_0-3/b, ill_k…, pt_k…_b, ritratti pt_k…_<nome>); finché mancano, grafica provvisoria. */
const BONUS_FAI=/*@BONUS_FAI*/[];
const BF_PH=['mudG','goblin','orc','mudN'],BF_PHB='treant';
const bfSlug=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,20)||'x';
const bfPath=N=>EP_PATH[N]||Array.from({length:N},(_,s)=>[s%2?30+(s*17)%30:56-(s*13)%22,Math.round(90-s*80/Math.max(1,N-1))]);
BONUS_FAI.forEach(B=>{const k=B.key,p=B.pre,N=B.lv.length,art=f=>ARTF.has(f);
 /* nemici e boss */
 const mob=B.mob.map((n,i)=>{const id=p+'_'+i,a=art('spr_'+id+'.webp');EN[id]={n,img:a?id:BF_PH[i],col:'#ffd27a',elite:i>=2?1:0,...(art('ill_'+id+'.jpg')?{ill:id}:{})};
  if(a&&art('spr_'+id+'_v.webp'))EN[id+'v']={...EN[id],n:n+' alfa',img:id+'_v',...(art('ill_'+id+'_v.jpg')?{ill:id+'_v'}:{}),alfa:1};return id});
 const bid=p+'_b';EN[bid]={n:B.boss,img:art('spr_'+bid+'.webp')?bid:BF_PHB,col:'#ff8a5a',boss:1,...(art('ill_'+bid+'.jpg')?{ill:bid}:{})};
 [...mob,bid].forEach(id=>[EN[id].img,EN[id+'v']&&EN[id+'v'].img].filter(Boolean).forEach(im=>{if(!IMG[im]){IMG[im]=new Image();IMG[im].dataset.src='img/spr_'+im+'.webp'}}));
 /* il mondo */
 BCH[k]={n:B.n,lab:'Mondo bonus',t:'Capitolo bonus',bg:art('bg_'+p+'.jpg')?p:null,map:art('map_'+p+'.jpg')?'map_'+p:'bg_map',tint:art('bg_'+p+'.jpg')?null:['#c08aff',.3],d:B.d||'Un capitolo bonus fuori dalla storia.'};
 BONUS_AT[k]=B.need+1;if(!BONUS_ORDER.includes(k))BONUS_ORDER.push(k);
 /* chi parla: eroine e personaggi conosciuti per nome, poi boss, recluta e ritratti caricati; gli altri con l'iniziale */
 const byName={};Object.entries(SPK).forEach(([id,s])=>{if(s&&s.n)byName[s.n.toLowerCase()]=id});
 const spk=name=>{const l=name.toLowerCase();if(['narratore','narratrice','narrazione','voce narrante'].includes(l)){if(!SPK.bfnar)SPK.bfnar={n:'Narrazione',ph:'✦',col:'#4a3d6a',side:'r'};return'bfnar'}if(byName[l])return byName[l];const id=p+'_'+bfSlug(name);
  if(!SPK[id]){const isB=l===B.boss.toLowerCase(),isR=B.rec&&l===B.rec.name.toLowerCase(),img=isB&&art('pt_'+bid+'.jpg')?'pt_'+bid:isR&&art('pt_'+B.rec.id+'.jpg')?'pt_'+B.rec.id:art('pt_'+id+'.jpg')?'pt_'+id:null;
   SPK[id]=img?{n:name,img,side:'r'}:{n:name,ph:name[0].toUpperCase(),col:isB?'#c0392b':'#7a5ab8',side:'r'}}return id};
 /* la recluta */
 if(B.rec){const R=B.rec,cls=R.cls,h={id:R.id,name:R.name,el:RC_EL[cls],cls,key:KEYS[R.r]||KEYS[2],r:R.r,chibi:R.id+'Chibi',card:R.id+'Card',ch:k,need:0,join:k+'-'+R.lvl,
   sk:{id:R.sk,n:R.skn||'Abilità di '+R.name,d:RC_SK[R.sk][0],cd:RC_SK[R.sk][1]},ps:{id:R.ps,d:RC_PS[R.ps]},bio:R.bio||'Recluta di un capitolo bonus.',q:R.q.length?R.q:['Ci sono anch\'io!']};
  if(!HERO[h.id]){HEROES.push(h);HERO[h.id]=h}
  A[h.chibi]=art('spr_rc_'+h.id+'.webp')?'img/spr_rc_'+h.id+'.webp':rcPh(h.name,cls,240,300);A[h.card]=art('hero_'+h.id+'Card.jpg')?'img/hero_'+h.id+'Card.jpg':rcPh(h.name,cls,480,720,1);
  if(!S.heroes[h.id])S.heroes[h.id]={lv:1,exp:0,eq:[null,null],dup:0,ev:0};
  addCard({id:'h:'+h.id,t:'hero',r:R.r+2,n:h.name,hero:h.id,img:A[h.card],pack:[],cat:'hero'});
  if(!SPK[h.id])SPK[h.id]=art('pt_'+h.id+'.jpg')?{n:h.name,img:'pt_'+h.id,side:'r'}:{n:h.name,ph:h.name[0].toUpperCase(),col:CLSC[cls],side:'r'}}
 /* i livelli */
 const at=bfPath(N),wk=B.wk,wk2=NX_EL[wk],bgv=art('bg_'+p+'_v.jpg')?p+'_v':null;
 B.lv.forEach((V,s)=>{const boss=s===N-1,sc=1+s*.09;
  const m=(i,x)=>{const alfa=s>=Math.floor(N/2)&&EN[mob[i]+'v']&&(i+s)%2===0;const q=x*(alfa?1.08:1);return e(alfa?mob[i]+'v':mob[i],Math.round((i>=2?6400:3800)*q/50)*50,i>=2?1100:950,i>=2?3:2,0,wk)};
  const waves=!boss?[[m(0,sc),m(2,sc)],[m(1,sc),m(3,sc),m(0,sc)],[m(3,sc*1.08),m(1,sc)]].slice(0,s<2?2:3):[[m(3,1.3),m(2,1.2)],[e(bid,44000,2150,3,200,wk),m(0,1.3)]];
  const st={ch:k,id:k+'-'+(s+1),world:'bonus',wi:s,at:at[s]||[50,90-s*7],n:V.t,d:V.sit||B.d||'',par:14,gold:0,exp:0,foe:boss?bid:mob[s%4],boss:boss?1:0,
   dw:Math.min(11,Math.max(1,Math.round(B.c/9))),gim:s>=2?{start:['lock',s<N/2?1:2]}:undefined,waves,bf:1,...(bgv&&s>=Math.floor(N/2)?{bgv}:{})};
  if(!st.gim)delete st.gim;st.obj=stObj(Math.max(4,B.c),s%7,boss);epBal(st,N,B.c,s);
  st.gold=Math.round(1.5*pwGold(B.c)*(1+s*.08)*(boss?2:1)/50)*50;st.exp=Math.round(640*Math.pow(1.07,B.c-3)*(1+s*.08));
  STAGES.push(st);STORY[st.id]={pre:V.pre.map(([n,t])=>[spk(n),t]),post:V.post.map(([n,t])=>[spk(n),t])}})});
/* premio finale: alla prima vittoria sul boss di un capitolo bonus */
{const PRN={dia:'💎 diamanti',gold:'oro',en:'⚡ energia',hg:'⌛ clessidre d\'oro'};let bfFirst=false;
 const fi=finish;finish=function(win,retired){if(stage&&stage.boss&&BCH[stage.ch]&&BONUS_FAI.some(B=>B.key===stage.ch))bfFirst=!(S.stars[stage.id]>0);return fi(win,retired)};
 const fs=finishShow;finishShow=function(win,retired,rc){const t=stage,r=fs(win,retired,rc);const B=win&&t&&t.boss&&bfFirst&&BONUS_FAI.find(b=>b.key===t.ch);bfFirst=false;
  if(B&&B.prize.length){B.prize.forEach(([k,v])=>{if(k==='dia')addDia(v);else if(k==='gold')S.gold+=v;else if(k==='en')enAdd(v);else if(k==='hg')ensureC().hg+=v});save();setGold();
   const p=document.createElement('div');p.className='note xmrw';p.innerHTML=`<div>🏆 Premio del capitolo «${esc(B.n)}»: ${B.prize.map(([k,v])=>v.toLocaleString('it-IT')+' '+PRN[k]).join(', ')}</div>`;$('overIn').prepend(p)}
  return r}}
/* sulla mappa i livelli mostrano il numero, non la sigla del capitolo */
{const rm=renderMap;renderMap=function(){const r=rm.apply(this,arguments);if(BONUS_FAI.some(B=>B.key===selCh))$('map').querySelectorAll('.node[data-i]').forEach(n=>{const t=STAGES[+n.dataset.i];if(t&&t.bf&&!t.boss&&n.firstChild&&n.firstChild.nodeType===3)n.firstChild.textContent=t.wi+1});return r}}
