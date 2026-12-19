/* ---- v2: filone principale (epoche + filler) al posto dei mondi della v1 ----
   I capitoli 1-3 restano il prologo-tutorial. Dal 4 in poi i capitoli seguono EPOCHE (story.js): Epoca 1, Filler 1, Epoca 2, Filler 2...
   I mondi della v1 (capitoli 4-11) escono dalla storia: restano nel codice per la futura sezione Bonus.
   Grafica provvisoria: sfondi, mappe e nemici riusano quelli esistenti finché non arrivano le illustrazioni dedicate. */

/* ultimo livello (boss) di un capitolo: epoche e filler ne hanno 7 */
const lastOf=c=>{let id=null;STAGES.forEach(s=>{if(s.ch===c&&!s.world)id=s.id});return id};
const doneCh=c=>{const l=lastOf(c);return !!l&&(S.stars[l]||0)>0};

/* toglie i mondi della v1 dalla storia */
const V1_BONUS=STAGES.filter(s=>typeof s.ch==='number'&&s.ch>=4&&!s.world);
for(let i=STAGES.length-1;i>=0;i--)if(V1_BONUS.includes(STAGES[i]))STAGES.splice(i,1);
/* i mondi della v1 tornano come mondi bonus del menu Battaglia: si conservano scheda del capitolo e dialoghi */
const V1_CH={},V1_STORY={};for(let c=4;c<=11;c++)V1_CH[c]=CHAPTERS[c];
V1_BONUS.forEach(s=>{if(STORY[s.id]){V1_STORY[s.id]=STORY[s.id];delete STORY[s.id]}});
for(let c=4;c<=11;c++)delete CHAPTERS[c];
HEROES.forEach(h=>{if(typeof h.ch==='number'&&h.ch>=4&&!h.guest&&!h.rc)h.bonus=1});

/* aspetto provvisorio per capitolo: sfondo/mappa esistenti, tinta, nemici e sprite del boss */
const EP_LOOK={
 e1:{bg:null,map:'bg_map',tint:['#6aa8ff',.30],mob:['mudG','goblin','orc','mudN'],bs:'treant',wk:'fire'},
 f1:{bg:null,map:'bg_map',tint:['#7aff6a',.28],mob:['goblin','orc','orcR','mudA'],bs:'orc2',wk:'water'},
 e2:{bg:null,map:'bg_map',tint:['#c8963a',.30],mob:['mudA','goblin','orcS','mudK'],bs:'orc',wk:'earth'},
 f2:{bg:null,map:'bg_map',tint:['#ffd24a',.30],mob:['goblin','mudL','orcR','mudS'],bs:'orc2',wk:'fire'},
 e3:{bg:'egitto',map:'map_egitto',tint:null,mob:['egitto_0','egitto_1','egitto_2','egitto_3'],bs:'egitto_b',wk:'water'},
 f3:{bg:'egitto',map:'map_egitto',tint:['#ff9a3a',.22],mob:['egitto_1','egitto_0','egitto_3','egitto_2'],bs:'egitto_b',wk:'light'},
 e4:{bg:'grecia',map:'map_grecia',tint:null,mob:['grecia_0','grecia_1','grecia_2','grecia_3'],bs:'grecia_b',wk:'earth'},
 f4:{bg:'grecia',map:'map_grecia',tint:['#7a5aff',.22],mob:['grecia_1','grecia_0','grecia_3','grecia_2'],bs:'grecia_b',wk:'fire'},
 e5:{bg:'roma',map:'map_roma',tint:['#2a8aff',.20],mob:['roma_0','roma_2','roma_1','roma_3'],bs:'roma_b',wk:'light'},
 f5:{bg:'grecia',map:'map_grecia',tint:['#2affd0',.24],mob:['grecia_0','roma_2','grecia_3','roma_3'],bs:'grecia_b',wk:'water'},
 e6:{bg:'sengoku',map:'map_sengoku',tint:['#ffb02a',.26],mob:['sengoku_0','sengoku_1','sengoku_2','sengoku_3'],bs:'sengoku_b',wk:'earth'},
 f6:{bg:'sengoku',map:'map_sengoku',tint:['#ff3a3a',.22],mob:['sengoku_1','anime_0','sengoku_3','anime_2'],bs:'anime_b',wk:'fire'},
 e7:{bg:'grecia',map:'map_grecia',tint:null,mob:['grecia_0','grecia_1','grecia_2','grecia_3'],bs:'grecia_b',wk:'water'},
 f7:{bg:'grecia',map:'map_grecia',tint:['#fff0a0',.22],mob:['grecia_2','grecia_0','grecia_3','grecia_1'],bs:'grecia_b',wk:'light'},
 e8:{bg:'egitto',map:'map_egitto',tint:['#ff7a2a',.20],mob:['egitto_0','grecia_1','egitto_2','grecia_3'],bs:'egitto_b',wk:'earth'},
 f8:{bg:'grecia',map:'map_grecia',tint:['#9a5aff',.24],mob:['grecia_1','egitto_1','grecia_3','egitto_3'],bs:'grecia_b',wk:'fire'},
 e9:{bg:'roma',map:'map_roma',tint:null,mob:['roma_0','roma_1','roma_2','roma_3'],bs:'roma_b',wk:'light'},
 f9:{bg:'roma',map:'map_roma',tint:['#ff2a2a',.20],mob:['roma_1','roma_0','roma_3','roma_2'],bs:'roma_b',wk:'water'},
 e10:{bg:'sengoku',map:'map_sengoku',tint:['#2affa0',.24],mob:['sengoku_0','sengoku_2','sengoku_1','sengoku_3'],bs:'sengoku_b',wk:'fire'},
 f10:{bg:'anime',map:'map_anime',tint:['#2affd0',.26],mob:['anime_0','anime_1','anime_2','anime_3'],bs:'anime_b',wk:'earth'},
 e11:{bg:'roma',map:'map_roma',tint:['#ffd24a',.18],mob:['roma_0','roma_1','roma_2','roma_3'],bs:'roma_b',wk:'water'},
 f11:{bg:'roma',map:'map_roma',tint:['#ff7a2a',.22],mob:['roma_1','roma_3','roma_0','roma_2'],bs:'roma_b',wk:'earth'},
 f12:{bg:'sengoku',map:'map_sengoku',tint:['#ff2a2a',.22],mob:['sengoku_0','sengoku_3','sengoku_1','sengoku_2'],bs:'sengoku_b',wk:'light'},
 e12:{bg:'egitto',map:'map_egitto',tint:['#ffb02a',.22],mob:['egitto_1','sengoku_0','egitto_3','sengoku_2'],bs:'sengoku_b',wk:'fire'},
 e13:{bg:'roma',map:'map_roma',tint:['#9a5aff',.24],mob:['roma_2','roma_0','roma_3','roma_1'],bs:'roma_b',wk:'light'},
 f13:{bg:'roma',map:'map_roma',tint:['#2a2a5a',.40],mob:['roma_3','grecia_0','roma_1','grecia_2'],bs:'roma_b',wk:'water'},
 e14:{bg:'roma',map:'map_roma',tint:['#8a8a9a',.35],mob:['roma_0','roma_3','roma_2','roma_1'],bs:'roma_b',wk:'earth'},
 f14:{bg:null,map:'bg_map',tint:['#3aa05a',.30],mob:['orc','goblin','orcS','mudN'],bs:'treantC',wk:'fire'},
 e15:{bg:'roma',map:'map_roma',tint:['#ffd24a',.28],mob:['roma_1','egitto_2','roma_3','egitto_0'],bs:'egitto_b',wk:'water'},
 f15:{bg:'roma',map:'map_roma',tint:['#2affd0',.24],mob:['roma_2','grecia_1','roma_3','grecia_3'],bs:'grecia_b',wk:'light'},
 e16:{bg:'egitto',map:'map_egitto',tint:['#ff7a2a',.24],mob:['egitto_0','egitto_2','egitto_1','egitto_3'],bs:'egitto_b',wk:'water'},
 f16:{bg:'egitto',map:'map_egitto',tint:['#ffd24a',.30],mob:['egitto_3','egitto_1','egitto_2','egitto_0'],bs:'egitto_b',wk:'light'},
 e17:{bg:'roma',map:'map_roma',tint:['#4a6aff',.24],mob:['roma_0','roma_1','roma_3','roma_2'],bs:'roma_b',wk:'fire'},
 f17:{bg:null,map:'bg_map',tint:['#2aa05a',.26],mob:['goblin','orc','orcS','orcR'],bs:'orc2',wk:'water'},
 e18:{bg:'grecia',map:'map_grecia',tint:['#9ad8ff',.40],mob:['grecia_2','grecia_0','grecia_3','grecia_1'],bs:'grecia_b',wk:'fire'},
 f18:{bg:'grecia',map:'map_grecia',tint:['#cfefff',.45],mob:['grecia_1','grecia_3','grecia_0','grecia_2'],bs:'grecia_b',wk:'earth'},
 e19:{bg:'egitto',map:'map_egitto',tint:['#2affd0',.22],mob:['egitto_2','egitto_0','egitto_3','egitto_1'],bs:'egitto_b',wk:'earth'},
 e20:{bg:'sengoku',map:'map_sengoku',tint:['#9aff8a',.20],mob:['sengoku_1','sengoku_2','sengoku_0','sengoku_3'],bs:'sengoku_b',wk:'light'},
 f19:{bg:'egitto',map:'map_egitto',tint:['#6a2aff',.36],mob:['egitto_1','anime_2','egitto_3','anime_0'],bs:'anime_b',wk:'fire'},
 f20:{bg:'sengoku',map:'map_sengoku',tint:['#3a6a4a',.36],mob:['sengoku_3','sengoku_0','sengoku_2','sengoku_1'],bs:'sengoku_b',wk:'water'},
 e21:{bg:'roma',map:'map_roma',tint:['#b04aff',.24],mob:['roma_1','roma_2','roma_0','roma_3'],bs:'roma_b',wk:'earth'},
 f21:{bg:'roma',map:'map_roma',tint:['#3a2a1a',.42],mob:['roma_3','grecia_2','roma_0','grecia_1'],bs:'roma_b',wk:'light'},
 e22:{bg:'egitto',map:'map_egitto',tint:['#ffb02a',.26],mob:['egitto_1','egitto_3','egitto_0','egitto_2'],bs:'egitto_b',wk:'water'},
 f22:{bg:'egitto',map:'map_egitto',tint:['#2a1a3a',.45],mob:['egitto_2','roma_3','egitto_0','roma_1'],bs:'roma_b',wk:'fire'},
 e23:{bg:'roma',map:'map_roma',tint:['#2a9aff',.20],mob:['roma_0','roma_2','roma_1','roma_3'],bs:'roma_b',wk:'light'},
 f23:{bg:'roma',map:'map_roma',tint:['#ff6ad0',.20],mob:['roma_2','roma_1','roma_3','roma_0'],bs:'roma_b',wk:'earth'},
 e24:{bg:null,map:'bg_map',tint:['#c8d84a',.28],mob:['sengoku_0','orc','sengoku_2','orcS'],bs:'sengoku_b',wk:'fire'},
 f24:{bg:'sengoku',map:'map_sengoku',tint:['#e8e8ff',.30],mob:['sengoku_2','sengoku_3','sengoku_1','sengoku_0'],bs:'sengoku_b',wk:'water'},
 e25:{bg:'roma',map:'map_roma',tint:['#4a5a4a',.45],mob:['roma_3','roma_0','roma_2','roma_1'],bs:'roma_b',wk:'light'},
 f25:{bg:'grecia',map:'map_grecia',tint:['#3a1a4a',.50],mob:['grecia_3','roma_2','grecia_1','roma_0'],bs:'grecia_b',wk:'fire'},
 e26:{bg:'roma',map:'map_roma',tint:['#ffd2a0',.22],mob:['roma_2','grecia_0','roma_1','grecia_3'],bs:'roma_b',wk:'water'},
 f26:{bg:'roma',map:'map_roma',tint:['#c88a2a',.32],mob:['roma_3','roma_0','roma_2','roma_1'],bs:'roma_b',wk:'earth'},
 e27:{bg:'roma',map:'map_roma',tint:['#8a2a2a',.30],mob:['roma_0','egitto_1','roma_3','egitto_2'],bs:'egitto_b',wk:'light'},
 f27:{bg:'grecia',map:'map_grecia',tint:['#5a5a7a',.36],mob:['grecia_0','roma_1','grecia_2','roma_3'],bs:'roma_b',wk:'water'},
 e28:{bg:'grecia',map:'map_grecia',tint:['#2a8aff',.26],mob:['grecia_1','roma_2','grecia_3','roma_0'],bs:'roma_b',wk:'fire'},
 f28:{bg:null,map:'bg_map',tint:['#ffd24a',.30],mob:['goblin','orcR','orc','orcS'],bs:'treantC',wk:'light'},
 e29:{bg:'egitto',map:'map_egitto',tint:['#6a8a3a',.30],mob:['egitto_0','roma_1','egitto_2','roma_3'],bs:'roma_b',wk:'earth'},
 f29:{bg:null,map:'bg_map',tint:['#2aff6a',.26],mob:['goblin','mudN','orc','orcS'],bs:'treant',wk:'fire'},
 e30:{bg:'roma',map:'map_roma',tint:['#5a4a3a',.36],mob:['roma_1','roma_3','roma_0','roma_2'],bs:'roma_b',wk:'water'},
 f30:{bg:'grecia',map:'map_grecia',tint:['#1a1a2a',.55],mob:['grecia_2','roma_3','grecia_0','roma_1'],bs:'grecia_b',wk:'light'},
 e31:{bg:'grecia',map:'map_grecia',tint:['#ffe8a0',.24],mob:['grecia_0','grecia_2','grecia_1','grecia_3'],bs:'grecia_b',wk:'earth'},
 f31:{bg:'anime',map:'map_anime',tint:['#c88a2a',.30],mob:['anime_1','anime_3','anime_0','anime_2'],bs:'anime_b',wk:'water'},
 e32:{bg:'sengoku',map:'map_sengoku',tint:['#ff8ad0',.18],mob:['sengoku_0','sengoku_1','sengoku_3','sengoku_2'],bs:'sengoku_b',wk:'fire'},
 f32:{bg:'sengoku',map:'map_sengoku',tint:['#2a2a6a',.45],mob:['sengoku_2','sengoku_0','sengoku_1','sengoku_3'],bs:'sengoku_b',wk:'light'},
 e33:{bg:'roma',map:'map_roma',tint:['#6a5a4a',.40],mob:['roma_3','roma_1','roma_0','roma_2'],bs:'roma_b',wk:'water'},
 f33:{bg:null,map:'bg_map',tint:['#7a5a3a',.36],mob:['orc','orcS','goblin','orcR'],bs:'orc2',wk:'earth'},
 e34:{bg:'roma',map:'map_roma',tint:['#ffd24a',.32],mob:['roma_2','roma_0','roma_3','roma_1'],bs:'roma_b',wk:'light'},
 f34:{bg:'roma',map:'map_roma',tint:['#3a3a6a',.36],mob:['roma_1','grecia_3','roma_2','grecia_0'],bs:'roma_b',wk:'fire'},
 e35:{bg:'grecia',map:'map_grecia',tint:['#a0c8ff',.26],mob:['grecia_3','grecia_1','grecia_2','grecia_0'],bs:'grecia_b',wk:'water'},
 f35:{bg:null,map:'bg_map',tint:['#8aff8a',.22],mob:['treantC','orc','mudN','goblin'],bs:'treant',wk:'earth'},
 e36:{bg:'roma',map:'map_roma',tint:['#4a4a4a',.45],mob:['anime_0','roma_1','anime_2','roma_3'],bs:'anime_b',wk:'water'},
 f36:{bg:'grecia',map:'map_grecia',tint:['#2a3a5a',.50],mob:['grecia_2','anime_1','grecia_0','anime_3'],bs:'anime_b',wk:'fire'},
 e37:{bg:'roma',map:'map_roma',tint:['#4a6aaa',.26],mob:['roma_0','roma_2','roma_1','roma_3'],bs:'roma_b',wk:'earth'},
 f37:{bg:null,map:'bg_map',tint:['#c86a2a',.34],mob:['mudN','goblin','treantC','orc'],bs:'treant',wk:'light'},
 e38:{bg:'roma',map:'map_roma',tint:['#2a4aff',.22],mob:['roma_3','roma_0','roma_2','roma_1'],bs:'roma_b',wk:'fire'},
 f38:{bg:'grecia',map:'map_grecia',tint:['#cfe0ff',.40],mob:['grecia_1','roma_0','grecia_3','roma_2'],bs:'roma_b',wk:'water'},
 e39:{bg:'roma',map:'map_roma',tint:['#6a7a5a',.30],mob:['roma_1','roma_3','roma_0','roma_2'],bs:'roma_b',wk:'light'},
 f39:{bg:'roma',map:'map_roma',tint:['#1a1a3a',.50],mob:['roma_2','roma_0','roma_3','roma_1'],bs:'roma_b',wk:'earth'},
 e40:{bg:'roma',map:'map_roma',tint:['#3aaa5a',.22],mob:['roma_0','roma_1','roma_2','roma_3'],bs:'roma_b',wk:'water'},
 f40:{bg:'grecia',map:'map_grecia',tint:['#ff9a5a',.32],mob:['grecia_0','grecia_2','grecia_1','grecia_3'],bs:'grecia_b',wk:'fire'},
 e41:{bg:null,map:'bg_map',tint:['#1a2a5a',.40],mob:['orc','orcS','goblin','orcR'],bs:'orc2',wk:'light'},
 f41:{bg:'egitto',map:'map_egitto',tint:['#c84a2a',.30],mob:['egitto_3','orcR','egitto_1','orc'],bs:'orc2',wk:'water'},
 e42:{bg:'anime',map:'map_anime',tint:['#ffe84a',.22],mob:['anime_0','anime_2','anime_1','anime_3'],bs:'anime_b',wk:'earth'},
 f42:{bg:'anime',map:'map_anime',tint:['#0a2a5a',.50],mob:['anime_3','anime_1','anime_0','anime_2'],bs:'anime_b',wk:'light'},
 e43:{bg:'roma',map:'map_roma',tint:['#5a5a4a',.45],mob:['roma_0','anime_1','roma_2','anime_3'],bs:'anime_b',wk:'fire'},
 f43:{bg:'anime',map:'map_anime',tint:['#6a5a2a',.40],mob:['anime_1','anime_0','anime_3','anime_2'],bs:'anime_b',wk:'water'},
 e44:{bg:'roma',map:'map_roma',tint:['#c8e0ff',.40],mob:['roma_3','roma_1','roma_2','roma_0'],bs:'roma_b',wk:'fire'},
 f44:{bg:'anime',map:'map_anime',tint:['#e0f0ff',.45],mob:['anime_2','anime_0','anime_1','anime_3'],bs:'anime_b',wk:'light'},
 e45:{bg:'roma',map:'map_roma',tint:['#3a3a3a',.50],mob:['roma_1','roma_0','roma_3','roma_2'],bs:'roma_b',wk:'light'},
 f45:{bg:'egitto',map:'map_egitto',tint:['#2aa05a',.26],mob:['egitto_0','egitto_2','egitto_3','egitto_1'],bs:'egitto_b',wk:'earth'},
 e46:{bg:'roma',map:'map_roma',tint:['#2a2a3a',.50],mob:['roma_0','anime_1','roma_3','anime_2'],bs:'roma_b',wk:'water'},
 f46:{bg:'anime',map:'map_anime',tint:['#4a3a2a',.40],mob:['anime_3','anime_0','anime_2','anime_1'],bs:'anime_b',wk:'fire'},
 e47:{bg:'anime',map:'map_anime',tint:['#c8e8ff',.30],mob:['anime_0','anime_1','anime_2','anime_3'],bs:'anime_b',wk:'earth'},
 f47:{bg:'anime',map:'map_anime',tint:['#ff8a2a',.26],mob:['anime_2','anime_3','anime_1','anime_0'],bs:'anime_b',wk:'light'},
 e48:{bg:'egitto',map:'map_egitto',tint:['#ff9a2a',.24],mob:['egitto_1','egitto_3','egitto_0','egitto_2'],bs:'egitto_b',wk:'fire'},
 f48:{bg:null,map:'bg_map',tint:['#c84aff',.26],mob:['treantC','mudN','goblin','orc'],bs:'treant',wk:'water'},
 e49:{bg:'roma',map:'map_roma',tint:['#6a6a7a',.40],mob:['roma_2','anime_0','roma_1','anime_3'],bs:'anime_b',wk:'light'},
 f49:{bg:'roma',map:'map_roma',tint:['#3a3a1a',.50],mob:['roma_3','anime_2','roma_0','anime_1'],bs:'anime_b',wk:'earth'},
 e50:{bg:'anime',map:'map_anime',tint:['#2affff',.24],mob:['anime_1','anime_2','anime_0','anime_3'],bs:'anime_b',wk:'water'},
 f50:{bg:'anime',map:'map_anime',tint:['#ff2aff',.26],mob:['anime_3','anime_1','anime_2','anime_0'],bs:'anime_b',wk:'fire'},
 e51:{bg:'grecia',map:'map_grecia',tint:['#e8e0d0',.55],mob:['grecia_3','anime_3','grecia_1','anime_1'],bs:'anime_b',wk:'light'}};
const EP_PATH={7:[[50,88],[26,74],[62,64],[30,50],[66,38],[34,24],[54,10]],5:[[50,86],[26,66],[66,50],[32,32],[56,12]]};
/* EP_SPK (nomi dei personaggi delle epoche) è in reclute.js, che lo usa prima */
const EP_COL=['#c0392b','#2a7ab8','#d4a017','#2e8b57','#8e44ad','#d35400'];
Object.entries(EP_SPK).forEach(([k,n],i)=>{const right=k==='budai'||EPOCHE.some(c=>c.boss===k);
 if(SPK[k]){SPK[k].n=n;return}SPK[k]={n,ph:n.replace(/^(Uomo di |Donna di |Vedova )/,'').charAt(0),col:EP_COL[i%EP_COL.length],side:right?'r':'l'}});
/* ritratto provvisorio: iniziale su medaglione colorato */
{const pt=portrait;portrait=k=>{const s=SPK[k];if(s&&s.ph)return`<div class="pt ph" style="--pc:${s.col}"><span>${esc(s.ph)}</span></div>`;return pt(k)}}

/* grafica vera dei capitoli (design/guida-immagini.md): sfondo bg_cNN, mappa map_cNN, nemici spr_cNN_0-3, boss spr_cNN_b */
const EP_ART={4:['Lupo della brina','Orso delle caverne','Mammut giovane','Sciamano delle zanne'],5:['Raptor da guardia',"Catapulta d'osso",'Triceratopo da soma','Fuochista della tribù'],
 6:['Toro selvatico','Spaventapasseri di spighe','Predone delle colline','Toro dipinto'],
 7:['Cinghiale sacro','Ninfa di corteccia','Spirito della sorgente','Taglialegna di Ruk'],
 8:['Soldato di Lagash','Scorpione del canale','Tavoletta vivente','Leone di Ur'],
 9:['Toro alato meccanico','Guardiano dei cedri','Carro a ingranaggi','Scorpione-uomo'],
 10:['Toro di Creta','Guerriero miceneo','Serpe del santuario','Grifone dipinto'],
 11:['Oplita acheo','Arpia del mare','Sirena degli scogli','Soldato del cavallo'],
 12:['Marinaio di Tiro','Granchio della porpora','Sentinella di cedro','Mercante armato'],
 13:['Ippocampo','Pirata del Mare di Mezzo','Medusa delle maree','Marinaio di Cartagine']};
/* capitoli che non hanno ancora le carte dei nemici comuni nel Bestiario (lotto 2) */
const EP_NOCARD=new Set([]);
/* capitoli con la grafica caricata a mano (cartella art-raw/da-importare su GitHub): si attivano da soli quando ci sono tutti i file */
for(let c=4;c<=104;c++){const p='c'+String(c).padStart(2,'0');if(!EP_ART[c]&&EP_NAMES[c]&&EP_NAMES[c].length===4&&['bg_'+p+'.jpg','map_'+p+'.jpg',...[0,1,2,3,'b'].flatMap(k=>['spr_'+p+'_'+k+'.webp','ill_'+p+'_'+k+'.jpg'])].every(f=>ARTF.has(f)))EP_ART[c]=EP_NAMES[c]}
Object.entries(EP_ART).forEach(([c,mob])=>{const E=EPOCHE[c-4],L=EP_LOOK[E.key],p='c'+String(c).padStart(2,'0');
 Object.assign(L,{bg:p,map:'map_'+p,tint:null,bs:p+'_b',mob:mob.map((n,i)=>{const k=p+'_'+i;EN[k]={n,img:k,...(EP_NOCARD.has(+c)?{}:{ill:k}),col:'#ffd27a',elite:i>=2?1:0};return k})});
 /* forma «alfa» del nemico dall'immagine di riserva (spr_cNN_N_v): compare nei livelli 4-7, un po' più forte */
 L.mob.forEach(k=>{if(ARTF.has('spr_'+k+'_v.webp'))EN[k+'v']={...EN[k],n:EN[k].n+' alfa',img:k+'_v',...(ARTF.has('ill_'+k+'_v.jpg')?{ill:k+'_v'}:{}),alfa:1}});
 [...L.mob,L.bs,...L.mob.filter(k=>EN[k+'v']).map(k=>k+'_v'),...(ARTF.has('spr_'+L.bs+'_v.webp')?[L.bs+'_v']:[])].forEach(k=>{if(!IMG[k]){IMG[k]=new Image();IMG[k].dataset.src='img/spr_'+k+'.webp'}})});
/* i capitoli */
const recruited=id=>!!(stoS().rec||{})[id]&&!stoS().f['morto_'+id];
/* ogni capitolo, anche i filler, ha 7 livelli: ai filler (5 livelli) se ne aggiungono 2 prima del boss.
   Testi provvisori (senza dialoghi) finché l'area Storia non scrive le scene dedicate. */
EPOCHE.forEach(E=>{if(E.kind!=='filler'||E.lv.length!==5)return;const bn=EP_SPK[E.boss]||'il nemico';
 E.lv.splice(4,0,{t:'l\'agguato lungo la strada',sit:`Gli scagnozzi di ${bn} tendono un agguato alla squadra: bisogna aprirsi la strada.`,pre:[],post:[],gen:1},
  {t:'l\'ultima difesa',sit:`Le guardie più fidate di ${bn} sbarrano il passo: dietro di loro c'è lo scontro finale.`,pre:[],post:[],gen:1})});
EPOCHE.forEach((E,j)=>{const c=4+j,L=EP_LOOK[E.key]||EP_LOOK.e1,m=Math.pow(1.09,c-3),ma=Math.pow(1.07,c-3),wk=L.wk,wk2=NX_EL[wk],N=E.lv.length;
 const LB=E.lab||((E.kind==='epoca'?'Epoca ':'Filler ')+E.num);CHAPTERS[c]={n:LB+' · '+E.n,lab:LB,t:E.kind==='epoca'?'Filone storico':'Episodio filler',tint:L.tint,bg:L.bg,map:L.map,d:E.sin};
 if(L.bg&&WCH[L.bg])WCH['ep'+c]=WCH[L.bg];
 EN[E.boss]={n:EP_SPK[E.boss],img:L.bs,col:'#ff8a5a',boss:1,...(EP_ART[c]?{ill:L.bs}:{})};
 if(EP_ART[c]){const pp='c'+String(c).padStart(2,'0');[[E.boss,'pt_'+pp+'_b'],[E.rec&&E.rec.id,'pt_'+(E.rec&&E.rec.id)]].forEach(([k,im])=>{if(k&&SPK[k]&&(k!==(E.rec&&E.rec.id)||(RC_ART[k]||{}).card)){delete SPK[k].ph;SPK[k].img=im}})}
 const mob=(i,s,sc,el)=>{const elite=i>=2,alfa=s>=3&&EN[L.mob[i]+'v']&&(i+s)%2===0;if(alfa)sc*=1.08;return e(alfa?L.mob[i]+'v':L.mob[i],Math.round((elite?6400:3800)*m*sc/50)*50,Math.round((elite?1100:950)*ma*sc/10)*10,elite?3:2,elite?Math.round(90*m):0,el)};
 E.lv.forEach((V,s)=>{const boss=s===N-1,id=c+'-'+(s+1),sc=1+s*.09;let waves;
  if(!boss)waves=[[mob(0,s,sc,wk),mob(2,s,sc,wk2)],[mob(1,s,sc,wk),mob(3,s,sc,wk2),mob(0,s,sc,wk)],[mob(3,s,sc*1.08,wk),mob(1,s,sc,wk2)]].slice(0,s<2?2:3);
  else waves=[[mob(3,s,1.3,wk),mob(2,s,1.2,wk2)],[e(E.boss,Math.round(44000*m/100)*100,Math.round(2150*ma/10)*10,3,Math.round(200*m),wk),mob(0,s,1.3,wk2)]];
  const ins=(()=>{let k=-1;STAGES.forEach((x,q)=>{if(!x.world)k=q});return k+1})();
  STAGES.splice(ins,0,{ch:c,id,at:EP_PATH[N]?EP_PATH[N][s]:[50,90-s*12],n:V.t.charAt(0).toUpperCase()+V.t.slice(1),d:V.sit,par:[12,12,13,13,14,15,16][s]||14,
   gold:Math.round(1.5*pwGold(c)*(1+s*.08)*(s===N-1?2:1)/50)*50,/* ×1,5: oro abbondante dai livelli */exp:Math.round(640*Math.pow(1.07,c-3)*(1+s*.08)),foe:boss?E.boss:L.mob[s%4],boss:boss?1:0,dw:Math.min(11,c),
   gim:s>=2?{start:[['lock','block','burn'][j%3],s<4?1:2]}:undefined,waves,...(s>=3&&L.bg&&ARTF.has('bg_'+L.bg+'_v.jpg')?{bgv:L.bg+'_v'}:{})});
  STAGES[ins].obj=stObj(c,s,boss);epBal(STAGES[ins],N);/* nemici, mosse ed esperienza dal modello di potenza *//* 3 obiettivi per livello: vittoria, mosse, obiettivo del livello */
  if(STAGES[ins].gim===undefined)delete STAGES[ins].gim;
  const pre=[...V.pre],post=[...V.post];
  if(s===0){const P=EPOCHE[j-1];if(P&&P.after)pre.unshift(...P.after);if(E.pres)pre.push(...E.pres)}
  if(boss)post.push(...(E.free||[]));
  STORY[id]={pre,post,choice:boss&&E.choice?E.choice:(s===(E.choice0lv||0)&&E.choice0?E.choice0:undefined)}})});
/* il prologo porta all'epoca 1: la conseguenza del dilemma del prologo è già nel capitolo 2 */

/* condizione «recluta in viaggio con la squadra» nelle battute */
{const old=stoIf;stoIf=c=>c&&c.r?recruited(c.r):old(c)}
/* reclutamento narrativo: finito un capitolo, la sua recluta viaggia con la squadra (carta giocabile quando arriverà l'illustrazione) */
{const fi=finish;finish=function(win,retired){const st=stage;if(win&&st&&typeof st.ch==='number'&&st.ch>=4&&st.id===lastOf(st.ch)){const E=EPOCHE[st.ch-4];const s=stoS();s.rec=s.rec||{};if(E&&E.key==='e51'&&!s.finale){s.finale=finaleKey();s.finaleNew=1;S.finaliVisti=S.finaliVisti||{};S.finaliVisti[s.finale]=(S.finaliVisti[s.finale]||0)+1}if(E&&E.endSet)E.endSet.forEach(o=>{if(stoIf(o.c))Object.assign(s.f,o.set)});if(E&&E.dies)E.dies.forEach(k=>{const id=k.id||k;if((!k.c||stoIf(k.c))&&!s.f['morto_'+id]){s.f['morto_'+id]=st.ch}});save();if(E&&E.rec&&E.rec.id&&!s.rec[E.rec.id]){s.rec[E.rec.id]=1;save();setTimeout(()=>toast(EP_SPK[E.rec.id]+' viaggia con la squadra'),400)}}return fi(win,retired)}}

/* le funzioni che supponevano 7 livelli per capitolo ora usano l'ultimo livello vero */
chDone=n=>doneCh(n);
worldOpen=w=>w===1||doneCh(w-1);
joinStage=h=>h.join||lastOf(h.ch)||h.ch+'-7';
chStars=ch=>STAGES.filter(s=>s.ch===ch&&s.id!==(lastOf(ch)||ch+'-7')).reduce((a,s)=>a+(S.stars[s.id]||0),0);
chDoneT=c=>doneCh(c);
hellRef=()=>{let c=0;Object.keys(CHAPTERS).map(Number).forEach(k=>{if(doneCh(k))c=Math.max(c,k)});return c};

/* menu Trama e Ricordi delle reclute */
/* racconto di trama delle epoche e dei filler: si legge nel capitolo dentro il menu Trama (vedi openTrama in scelte.js) */
EPOCHE.forEach((E,j)=>{if(E.trama){PROLOGO.trama=PROLOGO.trama||{};PROLOGO.trama[4+j]=E.trama}});
/* Compagni di viaggio: le reclute arruolate, con la loro presentazione e i ricordi */
{const ot=openTrama;openTrama=function(){ot();const box=$('pkov').querySelector('.trw .dlb');if(!box)return;
 const comp=EPOCHE.filter(E=>E.rec&&recruited(E.rec.id)).map(E=>`<details class="tram"><summary><b>${esc(EP_SPK[E.rec.id]||E.rec.id)}</b><small>Compagno di viaggio · ${esc(E.kind==='epoca'?'Epoca ':'Filler ')}${E.num}</small></summary>${E.rec.join?`<p class="trd">${esc(E.rec.join)}</p>`:''}${(E.rec.ric||[]).map((t,i)=>`<p class="trd"><b>Ricordo ${i+1}.</b> ${esc(t)}</p>`).join('')}</details>`).join('');
 if(comp)box.insertAdjacentHTML('beforeend',`<h3 class="trh">Compagni di viaggio</h3>${comp}`)}}

/* svolta di Aurea (epoca 12): se viene cacciata non compare più nella storia finché non rientra (segnalino aurea_rientrata, epoca 20) */
const aureaOut=()=>{const f=stoS().f;return !!f.aurea_cacciata&&!f.aurea_rientrata};
/* spariscono solo le battute di Aurea senza condizione; quelle condizionate (ritorno all'epoca 20) restano */
{const pd=playDialog;playDialog=lines=>pd((lines||[]).filter(l=>!(l[0]==='aurea'&&!l[2]&&aureaOut())))}
function teamFilter(T){if(stage&&typeof stage.ch==='number'&&!stage.world&&aureaOut()&&T.length>1){const r=T.filter(u=>u.id!=='aurea');if(r.length<T.length)setTimeout(()=>toast('Aurea non è più in squadra'),900);return r}return T}

/* morti (dal blocco 31-35): il segnalino morto_<id> vale il numero del capitolo in cui muore; dai capitoli successivi
   le sue battute spariscono e la sua carta esce dalla squadra della storia (resta giocabile fuori dalla storia) */
const deadNow=k=>{const v=stoS().f['morto_'+k];return v&&stage&&typeof stage.ch==='number'&&stage.ch>v};
{const pd=playDialog;playDialog=lines=>pd((lines||[]).filter(l=>!deadNow(l[0])))}
{const tf=teamFilter;teamFilter=T=>{T=tf(T);if(stage&&typeof stage.ch==='number'&&!stage.world&&T.length>1){const r=T.filter(u=>!deadNow(u.id));if(r.length)T=r}return T}}

const EP_LUMEN_CH=4+EPOCHE.findIndex(E=>E.key==='e36');
/* Lumen non perdonato (epoca 36): le sue battute senza condizione spariscono dai capitoli successivi */
{const pd=playDialog;playDialog=lines=>pd((lines||[]).filter(l=>!(l[0]==='lumen'&&!l[2]&&stoS().f.lumen_perdonato===false&&stage&&typeof stage.ch==='number'&&stage.ch>EP_LUMEN_CH)))}

/* ---- FASE 3: il finale. Si sceglie alla fine dello scontro con Teodoro (Vespero, ultimo livello).
   Ordine: Frantumi, La nuova Collezionista, La Teca, Il Nuovo Patto, Liberazione (soglie tarate con tools/story/sim_finali.py) */
const EP_FIN=4+EPOCHE.findIndex(E=>E.key==='e51');
function finaleKey(){const s=stoS(),f=s.f,H=['brace','nerea','aurea','silvana'],ao=aureaOut(),a=(x,y)=>s.aff[affKey(x,y)]||0;
 let ha=0;H.forEach((x,i)=>H.slice(i+1).forEach(y=>{if(!(ao&&(x==='aurea'||y==='aurea')))ha+=a(x,y)}));
 const ba=H.filter(x=>x!=='brace'&&!(ao&&x==='aurea')).reduce((t,x)=>t+a('brace',x),0);
 const dead=Object.keys(f).filter(k=>k.indexOf('morto_')===0&&f[k]).length,wounds=(f.lumen_perdonato===false)+(ao?1:0)+(f.gnocco_salvato===false);
 if(ha<=-4&&wounds>=2)return'frantumi';if(dead>=2&&ao&&ba<=0)return'nuovacoll';if(s.bil<=-3)return'teca';
 if(s.bil>=3&&f.lumen_perdonato&&f.gnocco_salvato&&ha>=2)return'nuovopatto';return'liberazione'}
{const id=lastOf(EP_FIN),st=STORY[id],base=st.post||[];Object.defineProperty(st,'post',{configurable:true,get(){const k=stoS().finale;return k&&FINALI[k]?base.concat(FINALI[k].lines):base}})}
function finaleHTML(k){const F=FINALI[k],ep=Array.isArray(F.epi)?F.epi:[[[F.epi]]];return`<p class="fpov">Racconta ${esc(SPK[F.pov]?SPK[F.pov].n:F.pov)}</p>${ep.map(par=>`<p>${par.filter(x=>stoIf(x[1])).map(x=>esc(x[0])).join(' ')}</p>`).join('')}<ul class="fdest">${F.dest.map(([n,t])=>`<li><b>${esc(n)}:</b> ${esc(t)}</li>`).join('')}</ul>`}
function showFinale(){const k=stoS().finale;if(!k)return;const box=document.createElement('div');box.className='choice on';box.setAttribute('role','dialog');box.setAttribute('aria-label','Finale');
 box.innerHTML=`<div class="chbox fin"><small>Finale</small><h2>${esc(FINALI[k].t)}</h2>${finaleHTML(k)}<button type="button" class="btn">Chiudi</button><button type="button" class="btn ghost ncy">Ricomincia la storia · Nuovo ciclo</button><em>Lo ritrovi nel menu Trama.</em></div>`;
 document.body.appendChild(box);box.querySelector('.btn').onclick=()=>box.remove();box.querySelector('.ncy').onclick=()=>{box.remove();askCycle()}}
{const fs=finishShow;finishShow=function(win,retired,rc){const r=fs(win,retired,rc);const s=stoS();if(s.finaleNew){delete s.finaleNew;save();setTimeout(showFinale,700)}return r}}
{const ot=openTrama;openTrama=function(){ot();const k=stoS().finale;if(!k)return;const row2=$('pkov').querySelector('.trw .dlb');if(!row2)return;
 row2.insertAdjacentHTML('beforeend',`<h3 class="trh">Il finale</h3><details class="tram" open><summary><b>${esc(FINALI[k].t)}</b><small>La fine del viaggio</small></summary>${finaleHTML(k)}</details>`)}}

/* ---- NUOVO CICLO: ricominciare la storia dopo un finale.
   Restano: eroi, livelli, carte, oggetti, reclute, Ricordi e scene del menu Trama già lette, finali visti.
   Si azzerano: scelte, affinità, bilancia, stelle e dialoghi dei capitoli della storia (prologo, epoche, filler, Vespero).
   Difficoltà: i nemici della storia si adeguano alla forza della squadra (confronto con la forza registrata quando
   il capitolo è stato vinto la prima volta, S.cpow) e crescono del 15% a ogni ciclo. Bottino: oro ed esperienza +25% a ciclo. */
const CYC=()=>S.ciclo||1,storySt=x=>typeof x.ch==='number'&&!x.world&&!x.hell;
const ROMAN=n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X'][n]||String(n);
const pastCh=c=>!!(S.pastCh&&S.pastCh[c]);
{const ct=chDoneT;chDoneT=c=>ct(c)||pastCh(c)}
{const hr=hellRef;hellRef=()=>{let c=hr();Object.keys(S.pastCh||{}).forEach(k=>{if(CHAPTERS[k])c=Math.max(c,+k)});return c}}
const teamPow=()=>{const L=TEAM.length?TEAM:(S.team||[]).filter(id=>HERO[id]).map(id=>stats(HERO[id]));return L.length?[L.reduce((t,u)=>t+u.atk,0),L.reduce((t,u)=>t+u.hp,0)]:null};
function cycleK(ch){const n=CYC(),b=1+.15*(n-1),P=S.cpow||{},tp=teamPow();let r=P[ch];
 /* senza un dato per questo capitolo si usa il più vicino entro 5 capitoli, corretto con la crescita dei nemici (hp 9%, attacco 7% a capitolo);
    più lontano non si stima: restano solo l'aumento del ciclo e il tetto della difficoltà finale */
 if(!r){const ks=Object.keys(P).map(Number).filter(k=>Math.abs(k-ch)<=5).sort((x,y)=>Math.abs(x-ch)-Math.abs(y-ch));if(ks.length){const k=ks[0],d=ch-k;const A=pwTeam(ch),B=pwTeam(k);r=[P[k][0]*A.atk/B.atk,P[k][1]*A.hp/B.hp]}}
 let kh=1,ka=1;
 if(r&&tp){kh=Math.max(1,tp[0]/r[0]);ka=Math.max(1,tp[1]/r[1])}
 {const top=Math.max(ch,...Object.keys(S.pastCh||{}).map(Number).filter(c=>c<=EP_FIN)),d=Math.max(0,top-Math.max(ch,4));const A=pwTeam(top),B=pwTeam(Math.max(ch,4));kh=Math.min(kh,A.atk/B.atk);ka=Math.min(ka,A.hp/B.hp)}
 return{hp:kh*b,atk:ka*b}}
/* nemici più forti nel nuovo ciclo; oro ed esperienza maggiorati */
{const lw=loadWave;loadWave=function(){lw();if(CYC()<2||!stage||!storySt(stage))return;const k=cycleK(stage.ch);
 foes.forEach(f=>{f.hp=Math.round(f.hp*k.hp);f.max=f.hp;f.atk=Math.round(f.atk*k.atk)})}}
if(CYC()>1){const m=1+.25*(CYC()-1);STAGES.forEach(x=>{if(storySt(x)){x.gold=Math.round(x.gold*m/10)*10;if(x.exp)x.exp=Math.round(x.exp*m)}});
 Object.keys(CHAPTERS).forEach(c=>{const C=CHAPTERS[c];if(+c<=EP_FIN)C.lab=(C.lab||'Capitolo '+c)+' · Ciclo '+ROMAN(CYC())})}
/* forza della squadra quando un capitolo della storia viene vinto la prima volta (solo nel primo ciclo) */
{const fi=finish;finish=function(win,retired){if(win&&stage&&storySt(stage)&&CYC()===1){S.cpow=S.cpow||{};if(!S.cpow[stage.ch]){const tp=teamPow();if(tp)S.cpow[stage.ch]=tp}}return fi(win,retired)}}
function askCycle(){const box=document.createElement('div');box.className='choice on';box.setAttribute('role','dialog');box.setAttribute('aria-label','Nuovo ciclo');
 box.innerHTML=`<div class="chbox"><small>Nuovo ciclo</small><p>Ricominci la storia dal prologo, al ciclo ${ROMAN(CYC()+1)}.</p>
 <p class="ncl"><b>Resta:</b> eroi, livelli, carte, oggetti, reclute, Ricordi, scene della Trama e finali visti.<br><b>Si azzera:</b> scelte, legami, bilancia e progressi dei capitoli della storia.<br><b>Cambia:</b> i nemici si adeguano alla tua squadra e diventano più forti a ogni ciclo; oro ed esperienza crescono; qualcuno ricorderà il viaggio precedente.</p>
 <button type="button" class="btn ok">Ricomincia</button><button type="button" class="btn ghost no">Annulla</button></div>`;
 document.body.appendChild(box);box.querySelector('.no').onclick=()=>box.remove();box.querySelector('.ok').onclick=startCycle}
function startCycle(){const s=stoS();S.finaliVisti=S.finaliVisti||{};if(s.finale)S.finaliVisti[s.finale]=S.finaliVisti[s.finale]||1;S.pastCh=S.pastCh||{};
 Object.keys(CHAPTERS).forEach(c=>{if(+c<=EP_FIN&&(c<=3?chDoneT(+c):doneCh(+c)))S.pastCh[c]=1});
 STAGES.forEach(x=>{if(storySt(x)){delete S.stars[x.id];delete S.seen[x.id+'p'];delete S.seen[x.id+'o']}});
 
 S.ciclo=CYC()+1;S.sto={f:{nuovo_ciclo:true},aff:{},bil:0,done:{},rec:s.rec||{}};save();location.reload()}
/* menu Trama: galleria dei finali e pulsante del nuovo ciclo */
{const ot=openTrama;openTrama=function(){ot();const V=S.finaliVisti||{},ks=Object.keys(FINALI),seen=ks.filter(k=>V[k]);if(!seen.length&&!stoS().finale)return;
 const row2=$('pkov').querySelector('.trw .dlb');if(!row2)return;
 const gal=ks.map(k=>V[k]?`<details class="tram"><summary><b>${esc(FINALI[k].t)}</b><small>Raggiunto${V[k]>1?' '+V[k]+' volte':''}</small></summary>${finaleHTML(k)}</details>`:`<div class="tram lock"><summary><b>???</b><small>Finale non ancora raggiunto</small></summary></div>`).join('');
 row2.insertAdjacentHTML('beforeend',`<h3 class="trh">Finali raggiunti · ${seen.length} su ${ks.length}</h3>${gal}${stoS().finale?'<button type="button" class="btn ncy2">Ricomincia la storia · Nuovo ciclo</button>':''}${CYC()>1?`<p class="note">Stai giocando il ciclo ${ROMAN(CYC())}.</p>`:''}`);
 const b=row2.querySelector('.ncy2');if(b)b.onclick=()=>{$('pkov').classList.remove('on');askCycle()}}}

/* ---- MONDI BONUS (menu Battaglia) ----
   Gli 8 mondi della v1 (Roma, Egitto, Grecia, Giappone feudale, Hoshizora, Metropoli degli Eroi, Neon, Stazione Aurora),
   7 livelli ciascuno, con le loro reclute. Stanno fuori dalla storia: il ciclo nuovo non li azzera.
   Come ci si arriva (strumento magico o tecnologico) è ancora da scrivere: vedi design/storia.md. */
V1_BONUS.forEach(s=>{const c=s.ch,k='B'+c;if(!BCH[k])BCH[k]=Object.assign({},V1_CH[c],{lab:'Mondo bonus'});
 const old=s.id;s.id='B'+old;s.dw=c;s.ch=k;s.world='bonus';s.wi=STAGES.filter(x=>x.ch===k).length;if(V1_STORY[old])STORY[s.id]=V1_STORY[old];STAGES.push(s)});
HEROES.forEach(h=>{if(h.bonus&&typeof h.ch==='number'){h.ch='B'+h.ch;h.join=h.ch+'-7'}});
/* difficoltà e premi dei mondi bonus dal modello di potenza: ogni mondo equivale a un punto della storia (Tana del Tasso ≈ cap. 6, Roma ≈ 8 … Stazione Aurora ≈ 95) */
const BONUS_AT={G:6,B4:8,B5:16,B6:24,B7:34,B8:46,B9:60,B10:76,B11:95};
/* un mondo bonus si apre quando la storia arriva al punto della sua difficoltà: completato il capitolo precedente */
const bonusNeed=k=>Math.max(3,(BONUS_AT[k]||4)-1);
STAGES.forEach(st=>{if(st.world!=='bonus'||!BONUS_AT[st.ch])return;const c=BONUS_AT[st.ch],L=STAGES.filter(x=>x.ch===st.ch),s=st.id==='ev-grifo'?6:L.indexOf(st);
 epBal(st,7,c,s);st.gold=Math.round(pwGold(c)*(1+s*.08)*(st.boss?2:1)/50)*50});


/* salvataggi di prima dei filler a 7 livelli: il boss era il livello 5, ora è il 7 */
if(!S.fl7){EPOCHE.forEach((E,j)=>{if(E.kind!=='filler')return;const c=4+j,o=c+'-5',n=c+'-7';
 if(S.stars[o]!=null&&S.stars[n]==null){S.stars[n]=S.stars[o];delete S.stars[o];['p','o'].forEach(x=>{if(S.seen[o+x]){S.seen[n+x]=1;delete S.seen[o+x]}});if(S.bm&&S.bm[o]){S.bm[n]=S.bm[o];delete S.bm[o]}}});S.fl7=1;save()}

/* ---- BUSTE DI ESPANSIONE: una per capitolo 4-104, si sblocca quando il capitolo è raggiungibile ----
   Contengono le carte del capitolo: nemici, boss, la recluta e i set di equipaggiamento.
   Grafica: due colori propri del capitolo (tonalità distribuite con l'angolo aureo, così capitoli vicini restano distinguibili)
   e tre personaggi rappresentativi: boss, recluta e nemico scelto. */
const EXP_PACKS=[];
EPOCHE.forEach((E,j)=>{const c=4+j,L=EP_LOOK[E.key]||EP_LOOK.e1,id='c'+c,C=CHAPTERS[c];if(!C)return;
 const hu=Math.round(c*137.508)%360,c1=`hsl(${hu},62%,34%)`,c2=`hsl(${(hu+38)%360},92%,62%)`,art=!!EP_ART[c];
 const addTo=(cid,make)=>{if(CARD[cid]){if(!CARD[cid].pack.includes(id))CARD[cid].pack.push(id)}else if(make)addCard(make)};
 L.mob.forEach((k,i)=>{const e=EN[k];if(e)addTo('m:'+k,{id:'m:'+k,t:'mob',r:1,n:e.n,img:'img/spr_'+e.img+'.webp',pack:[id],ch:c,cat:'best'})});
 L.mob.forEach(k=>{const e=EN[k+'v'];if(e)addTo('m:'+k+'v',{id:'m:'+k+'v',t:'mob',r:2,n:e.n,img:'img/spr_'+e.img+'.webp',pack:[id],ch:c,cat:'best'})});
 const eb=EN[E.boss];if(eb)addTo('m:'+E.boss,{id:'m:'+E.boss,t:'boss',r:3,n:eb.n,img:'img/spr_'+L.bs+'.webp',pack:[id],ch:c,cat:'best'});
 const rid=E.rec&&E.rec.id,rh=rid&&HERO[rid];if(rh)addTo('h:'+rid);
 ITEMS.forEach(it=>{if(it.c===c)addTo('i:'+it.id)});
 const elite=L.mob[3]||L.mob[0],spr=k=>'img/spr_'+k+'.webp',rcOk=rh&&RC_ART[rid]&&RC_ART[rid].chibi;
 EXP_PACKS.push({id,c,n:'Espansione · '+(C.lab||'Capitolo '+c),d:C.n,c1,c2,exp:1,bg:'img/bg_'+(L.bg||'map')+'.jpg',
  tri:art?[rcOk&&RC_ART[rid].card&&A[rh.card]?A[rh.card]:`img/ill_${L.mob[0]}.jpg`,`img/ill_${L.bs}.jpg`,`img/ill_${elite}.jpg`]:[rcOk?'img/spr_rc_'+rid+'.webp':spr(L.mob[0]),spr(L.bs),spr(elite)],trs:!art,/* copertina in 3 triangoli: recluta al centro, boss a sinistra, nemico a destra (immagini illustrate; chibi dove la grafica manca) */
  arts:art?[`img/ill_${L.bs}.jpg`,rcOk&&RC_ART[rid].card&&A[rh.card]?A[rh.card]:`img/ill_${L.mob[0]}.jpg`,`img/ill_${elite}.jpg`]:null})});
PACKS.push(...EXP_PACKS);
/* le tre buste base con la stessa copertina a 3 triangoli: Valle = Silvana, Treant, goblin; Portali Antichi = Cleopatra, Cesare, Tomoe; Portali Futuri = Kaori, Ix-9, Vipra */
[['valle',[A.archerCard,'img/ill_treant.jpg','img/ill_goblin.jpg']],['antichi',[A.cleopatraCard,A.cesareCard,A.tomoeCard]],['futuri',[A.kaoriCard,A.ix9Card,A.vipraCard]]].forEach(([id,t])=>{const P=PACKS.find(p=>p.id===id);if(P&&t.every(Boolean))P.tri=t});
const packOpenOk=P=>!P.exp||(P.c===4?chDone(3):chDone(P.c-1));
{const pa=packArts;packArts=function(P){return P.arts?P.arts.slice():pa(P)}}

function bonusOk(k){try{return chDone(bonusNeed(k))}catch(e){return true}}

/* dic 2026: nella storia Elena di Troia e Giulio Cesare sono sostituiti da Nausicaa e Orazio Coclite (id clelia) (quelli dei mondi bonus restano).
   Salvataggi: chi li aveva già arruolati nella storia ritrova Nausicaa e Orazio Coclite (id clelia) con livello, copie, rarità e oggetti. */
function rcSwap(){if(S.rcSwap1)return;const st=stoS();[['elena','nausicaa','elena2'],['cesare','clelia','cesare2']].forEach(([o,n,oid])=>{
  if(st.rec&&st.rec[o]){st.rec[n]=st.rec[o];delete st.rec[o]}
  if(st.f&&st.f['morto_'+o]!=null){st.f['morto_'+n]=st.f['morto_'+o];delete st.f['morto_'+o]}
  if(S.heroes[oid]){S.heroes[n]=Object.assign(S.heroes[n]||{},S.heroes[oid]);delete S.heroes[oid]}
  S.team=(S.team||[]).map(x=>x===oid?n:x);if(S.bench)S.bench=S.bench.map(x=>x===oid?n:x);
  const cc=(S.cs||{}).cards||{};['h:','v:'].forEach(p=>{if(cc[p+oid]!=null){cc[p+n]=(cc[p+n]||0)+cc[p+oid];delete cc[p+oid]}})});
 S.rcSwap1=1;save()}
rcSwap();

/* dic 2026: l'esperienza già accumulata dagli eroi (livello parziale) diventa oro al prezzo nuovo del livello */
function lvgMig(){if(S.lvg1)return;let g=0;HEROES.forEach(h=>{const st=S.heroes[h.id];if(!st||!st.exp)return;const c=CURVES[hkey(h)],need=c&&c.exp[st.lv-1];if(need)g+=Math.round(Math.min(1,st.exp/need)*lvGoldBase(st.lv));st.exp=0});if(g){S.gold+=g;S.lvgRefund=g}S.lvg1=1;save()}
lvgMig();
