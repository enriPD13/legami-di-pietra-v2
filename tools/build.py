"""Monta il gioco: unisce i sorgenti di src/ in docs/index.html (la versione giocabile).
Uso:  python tools/build.py          -> docs/index.html
      python tools/build.py --test   -> build/test.html con gli agganci per i test automatici"""
import json,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
import glob,re
sys.path.insert(0,os.path.join(ROOT,'tools','grafica'));import bonus_fai as BF   # capitoli bonus fai da te (bonus/<nome>/capitolo.txt)
_IT=[re.match(r'item_(\d+)(_v)?\.jpg$',os.path.basename(f)) for f in glob.glob(os.path.join(ROOT,'docs','img','item_*.jpg'))]
ART=sorted(int(m.group(1)) for m in _IT if m and not m.group(2) and int(m.group(1))>=1000)
ARTV=sorted(int(m.group(1)) for m in _IT if m and m.group(2))   # oggetti con l'aspetto alternativo (da Ultra rara in su)
# immagini presenti (per attivare da sole i capitoli e le reclute caricati a mano) e nomi dei nemici di ogni capitolo
ARTF=sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT,'docs','img','*')) if re.match(r'(blk_\w+\.webp|cr_\w+\.(?:webp|jpg)|ov_\w+\.webp|nb_\w+\.webp|sk_\w+\.webp|spr_nv\d_[0-2b]\.webp|ill_nv\d_[0-2b]\.jpg|nave_\w+\.(?:webp|jpg)|nfx_\w+\.webp|vic_\w+\.webp|fr_\w+\.webp|spr_c\d+_[0-3b]\.webp|spr_rc_\w+\.webp|hero_\w+Card\.jpg|sup_\w+\.jpg|v1_\w+Card\.jpg|bg_c\d+\.jpg|map_c\d+\.jpg|ill_c\d+_[0-3b]\.jpg|bg_xm\.jpg|map_xm\.jpg|spr_xm_\w+\.webp|ill_xm_\w+\.jpg|xm_\w+Card\.jpg|pt_\w+\.jpg|\w+_v\.jpg|\w+_v\.webp|alt_\w+Card\.jpg|gala_\w+Card\.jpg|spr_gala_\w+\.webp|spr_alt_\w+\.webp|bg_k\w+\.jpg|map_k\w+\.jpg|spr_k\w+\.webp|ill_k\w+\.jpg|nt_\w+\.(jpg|webp)|ml_\w+\.(jpg|webp)|cas_\w+\.jpg|inf_\w+\.(?:jpg|webp)|logo_titolo\.webp|via_\w+\.jpg|gm_\w+\.(?:jpg|webp)|evt_\w+\.jpg|arena_\w+\.jpg|orb_\w+\.png|ic_\w+\.webp|eq_\w+\.webp|bg_arn_\w+\.jpg|bg_inf_\d+\.jpg|pt_(?:dante|virgilio|caronte|fogg|passepartout|kairos|kronos|milone|cinisca)\.png|tg_\w+\.webp|pk_\w+\.jpg|mp_\w+\.webp)$',os.path.basename(f)))
HID=BF.nascosti();_h=lambda t:any(x in t.lower() for x in HID)   # mondi nascosti: niente immagini, testi o nomi nel gioco montato
ARTF=[f for f in ARTF if not _h(f)]
EPN={}
for l in open(os.path.join(ROOT,'tools','grafica','guida_dati.txt'),encoding='utf-8'):
    if l[:1].isdigit():
        c,_,mobs=l.rstrip('\n').split('|')[:3];EPN[int(c)]=[x.split('=')[0] for x in mobs.split(';')][:4]
import subprocess,datetime
from zoneinfo import ZoneInfo
NC=int(subprocess.run(['git','-C',ROOT,'rev-list','--count','HEAD'],capture_output=True,text=True).stdout.strip() or 0)+1
NOW=datetime.datetime.now(ZoneInfo('Europe/Rome'))
V2BASE=89  # commit della v1 al momento del passaggio alla v2: la v2 riparte da 2.1
VER='2.%d'%max(0,NC-V2BASE);BUILD=NOW.strftime('%Y%m%d%H%M%S');VDATE=NOW.strftime('%d/%m/%Y %H:%M')
html=S('head.html').replace('/*@STYLE*/',S('style.css'),1).replace('__VER__',VER).replace('__BUILD__',BUILD).replace('__VDATE__',VDATE)+S('game.js').replace('/*ITEM_ART_IDS*/','/*ITEM_ART_IDS*/\nconst ARTF=new Set('+json.dumps(ARTF)+'),EP_NAMES='+json.dumps(EPN,ensure_ascii=False)+';',1).replace('/*@STORY*/',S('story.js'),1).replace('/*@SETS*/',S('sets.js'),1).replace('/*@RECLUTE*/',S('reclute.js'),1).replace('/*ITEM_ART_IDS*/','const ITEM_ART_IDS=%s,ITEM_ART_V_IDS=%s;'%(ART,ARTV),1)+'\n'+S('mappe_dati.js')+S('mappa.js')+'\n'+S('cards.js')+'\n'+S('evo.js')+'\n'+S('diamonds.js')+'\n'+S('gems.js')+S('icons.js')+'\n'+S('gear.js')+'\n'+S('balance.js')+'\n'+S('fx.js')+'\n'+S('daily.js')+'\n'+S('energy.js')+'\n'+S('variant.js')+'\n'+S('supreme.js')+'\n'+S('dragon.js')+'\n'+S('guest.js')+'\n'+S('hell.js')+'\n'+S('scelte.js')+'\n'+S('epoche.js')+'\n'+S('eventi.js')+'\n'+S('bonusfai.js').replace('/*@BONUS_FAI*/[]',json.dumps([b for b in BF.tutti() if b['pre'] not in HID],ensure_ascii=False).replace('</','<\\/'),1)+'\n'+(lambda b:b[:b.rindex("show('home');")]+S('missioni.js')+'\n'+S('giocatore.js')+'\n'+S('traguardi.js')+'\n'+S('varianti.js')+'\n'+S('dadi.js')+'\n'+S('costumi.js')+'\n'+S('icone.js')+'\n'+S('speciali.js')+'\n'+S('buste2.js')+'\n'+S('attacchi.js')+'\n'+S('nemici_fx.js')+'\n'+S('nave_testi.js')+'\n'+S('nave.js')+'\n'+S('mulinello.js')+'\n'+S('casino_ui.js')+'\n'+S('cripta.js')+'\n'+S('supreme2.js')+'\n'+S('diario.js')+'\n'+S('legami.js')+'\n'+S('affinita.js')+'\n'+S('indole.js')+'\n'+S('nave_ordini.js')+'\n'+S('nave_deco.js')+'\n'+S('nave_legno.js')+'\n'+S('reclute_voci.js')+'\n'+S('coppie.js')+'\n'+S('oro.js')+'\n'+S('inferi.js')+'\n'+S('inferi_ui.js')+'\n'+S('viaggi.js')+'\n'+S('giro.js')+'\n'+S('orologio.js')+'\n'+S('tempo.js')+'\n'+S('cloud.js')+'\n'+S('profilo.js')+'\n'+S('carica.js')+'\n'+S('schermo.js')+'\n'+S('arena_dati.js')+'\n'+S('arena.js')+'\n'+S('arena_vs.js')+'\n'+S('arena_bot.js')+'\n'+S('arena_ui.js')+'\n'+S('amici.js')+'\n'+S('classifiche.js')+'\n'+S('premi.js')+'\n'+S('inferi_classifiche.js')+'\n'+S('capodanno.js')+'\n'+S('varianti_mosse.js')+'\n'+S('cornice.js')+'\n'+S('illustrazioni.js')+'\n'+S('albumlv.js')+'\n'+S('accesso.js')+'\n'+b[b.rindex("show('home');"):])(S('battle.js'))+'\n</script>\n</body>\n</html>\n'
# versione delle immagini degli sprite e dei chibi: aumentarla quando si modificano (es. specchiate), così i browser non usano la copia vecchia
IMGV='21'
html=html.replace('/*@NASCOSTI*/[]',json.dumps(HID),1)
import re as _re
for _x in HID:
    html=_re.sub(r"'spr_rc_%s\w*\.webp':[\d.]+,"%_x,'',html);html=_re.sub(r",\s*%s:\[(?:'(?:[^'\\]|\\.)*',?)+\]"%_x,'',html,flags=_re.I)
    for _b in BF.tutti():
        if _b['pre']==_x: html=_re.sub(r',?"%s": \[[^\]]*\]'%_re.escape(_b['boss']),'',html)
html=_re.sub(r"(img/spr_[^'\"`<>]*?\.webp)(?!\?)",r"\1?v="+IMGV,html)
html=_re.sub(r"(img/spr_[a-z_]*'\+[^+;]{1,40}\+'[_a-z0-9]*\.webp)'",r"\1?v="+IMGV+"'",html)
html=html.replace("+'Chibi.png'","+'Chibi.png?v="+IMGV+"'")
html=html.replace('/*ASSETS*/{}',json.dumps(json.loads(S('assets.json'))).replace('Chibi.png?v=3','Chibi.png?v='+IMGV)).replace('/*CURVES*/{}',json.dumps(json.loads(S('curves.json'))))
if '--test' in sys.argv:
    hooks="""window.__NODAILY=1;window.__NODRAGON=1;window.__NOENERGY=1;window.__ev=s=>eval(s);show('home');window.__daily=()=>{openDaily()};window.__dayOff=n=>{dayOff=n};window.__dState=()=>({...dState(),d:S.daily});
window.__g=()=>({grid,foes,team,wave,busy,moves,stage,S,ITEM});window.__start=startStage;window.__boss=()=>{wave=1;loadWave()};window.__finish=finish;window.__idx=id=>STAGES.findIndex(s=>s.id===id);window.__skill=i=>useSkill(TEAM[i]);window.__defeat=()=>defeat();window.__equip=(h,u)=>equipOn(HERO[h],u);window.__show=v=>show(v);window.__close=()=>closeModal();window.__save=()=>save();window.__card=id=>CARD[id];window.__H12=()=>H12;window.__play=ch=>resolve(ch.map(p=>[p[0],p[1]]));
window.__best=()=>{let best=[],bs=-1;const sc=c=>c.length+(c.some(p=>G(p).t==='s')?10:0)+(c.some(p=>G(p).t==='r')?3:0);
const rec=()=>{if(validChain(chain)&&sc(chain)>bs){bs=sc(chain);best=chain.slice()}if(chain.length>=6)return;const L=chain[chain.length-1];for(const q of nb(...L)){if(canAdd(q)){chain.push(q);rec();chain.pop()}}};
for(const[c,r]of CELLS){const g=grid[c][r];if(!g||g.t==='x'||g.lk>0)continue;chain=[[c,r]];rec()}chain=[];return best.map(p=>[p[0],p[1],G(p).t,G(p).k||G(p).el])};
}"""
    assert "show('home');\n}" in html
    os.makedirs(os.path.join(ROOT,'build'),exist_ok=True)
    out=os.path.join(ROOT,'build','test.html');open(out,'w',encoding='utf-8').write(html.replace("show('home');\n}",hooks).replace('src="img/','src="../docs/img/').replace("'img/","'../docs/img/").replace('url(img/','url(../docs/img/').replace('"img/','"../docs/img/'))
else:
    out=os.path.join(ROOT,'docs','index.html');open(out,'w',encoding='utf-8').write(html)
    st=S('statistiche.html');cl=S('cloud.js');cf=re.search(r'const FB_CFG=(\{.*?\});',cl,re.S).group(1);fv=re.search(r"FB_VER='([\d.]+)'",cl).group(1)
    open(os.path.join(ROOT,'docs','statistiche.html'),'w',encoding='utf-8').write(st.replace('/*@FBCFG*/{}',cf).replace('/*@FBVER*/',fv).replace('/*@CHN*/{}',json.dumps(json.load(open(os.path.join(ROOT,'tools','nomi_capitoli.json'),encoding='utf-8')),ensure_ascii=False)))  # pagina privata dei dati
    open(os.path.join(ROOT,'docs','sw.js'),'w',encoding='utf-8').write(open(os.path.join(ROOT,'src','sw.js'),encoding='utf-8').read())  # memoria delle immagini
print('scritto',out,len(html)//1024,'KB')
