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
let BF={};
const nfxHash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
function nfxEl(f){return f.el&&EL[f.el]?f.el:NFX_OPP[f.weak]||'light'}
function nfxAssign(f){if(!stage||!(f.boss||f.elite))return;if(!f.boss&&+stage.ch<2)return;
 const nm=(' '+(f.n||'')+' ').toLowerCase(),key=NFX_KEY.find(([re])=>re.test(nm)),el=nfxEl(f),h=nfxHash(f.k||f.n);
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
 const k=f.nx;if(!k)return;const E=NFX[k];float(240,440,E.ic+' '+E.n+'!','#ffcf7a',1);burst(f.x,f.y-f.h*.5,'#c9a0ff',24,6);
 nfxDo(k,f);if(f.boss&&f.ph2)nfxMark('crys',1);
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
 else if(k==='sabot'){const s=nfxGems(g=>g.t==='s')[0]||nfxGems()[0];if(s){const g=G(s);g.t='n';delete g.k;delete g.sup;g.el=g.el||ELS[Math.random()*4|0];g.bn=3}}
 else if(k==='quake'){const L=nfxGems(g=>g.t==='n'),cols=shuffle2(L.map(p=>G(p).el));L.forEach((p,i)=>G(p).el=cols[i]);shake=18}
 else if(k==='vortex'){const ok=CELLS.filter(p=>nb(...p).filter(q=>CELLS.some(z=>same(z,q))).length===6),c0=ok[Math.random()*ok.length|0];if(c0){const ring=nb(...c0).map(q=>[q,Math.atan2(cy(...q)-cy(...c0),cx(q[0])-cx(c0[0]))]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]),gs=ring.map(G);ring.forEach((q,i)=>{grid[q[0]][q[1]]=gs[(i+5)%6]})}}
 else if(k==='flip'){for(let c=0;c<COLS;c++)grid[c].reverse();shake=10}
 else if(k==='wind'){const c=Math.random()*COLS|0;grid[c].unshift(grid[c].pop())}
 else if(k==='longc')BF.min={v:4,n:2};
 else if(k==='shortc')BF.max={v:6,n:2};
 else if(k==='silence'){const el=tE[Math.random()*tE.length|0];BF.sil={el,n:1};float(240,470,'Silenzio: '+EL[el].n,'#bbb',1)}
 else if(k==='drain')TEAM.forEach(u=>{if(u.sp<1){u.spc=Math.floor((u.spc||0)*.6);u.sp=Math.max(0,(u.sp||0)*.6)}});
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
 foes.forEach(f=>{if(f.dead||!f.nx||!f.in)return;const x=Math.min(W-20,f.x+f.h*.34),y=f.y-f.h+22,p=1+.08*Math.sin(t/7);ctx.fillStyle='#1a0f2ee6';ctx.strokeStyle=NFX[f.nx].h?'#ff7a4a':'#c9a0ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,15*p,0,7);ctx.fill();ctx.stroke();ctx.font='17px sans-serif';ctx.fillText(NFX[f.nx].ic,x,y+6);
  if(f.shd&&nfxHas('shield')){ctx.strokeStyle='#7fd4ffaa';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y-f.h*.5,f.h*.42,f.h*.55,0,0,7);ctx.stroke()}});
 const tags=[];if(BF.ecl)tags.push('🌑 '+EL[BF.ecl.el].n+' oscurato ('+BF.ecl.n+')');if(BF.min)tags.push('➕ catene da 4+ ('+BF.min.n+')');if(BF.max)tags.push('➖ catene max 6 ('+BF.max.n+')');if(BF.sil)tags.push('🤐 '+EL[BF.sil.el].n+' in silenzio');
 if(tags.length){ctx.font='800 12px Nunito';const s=tags.join('  ·  '),w=Math.min(W-12,ctx.measureText(s).width+20);ctx.fillStyle='#120a22e0';ctx.beginPath();ctx.roundRect(W/2-w/2,352,w,22,11);ctx.fill();ctx.fillStyle='#ffcf7a';ctx.fillText(s,W/2,367,W-24)}
 ctx.restore()}}
/* tocca un nemico per leggere il suo prossimo effetto */
cv.addEventListener('pointerdown',ev=>{if(typeof foes==='undefined')return;const[x,y]=pos(ev);if(y>=400)return;const f=foes.find(f=>!f.dead&&f.nx&&Math.abs(x-f.x)<f.h*.35&&y>f.y-f.h&&y<f.y+10);
 if(f){const E=NFX[f.nx];float(240,215,E.ic+' Prossimo attacco · '+E.n,'#ffcf7a',1);float(240,240,E.d,'#fff',0)}});
