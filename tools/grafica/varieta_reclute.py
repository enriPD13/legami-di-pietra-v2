#!/usr/bin/env python3
"""Lista Perchance «varieta»: rigenera 12 reclute maschili di fantasia con 1-3 tratti cambiati (capelli/barba, occhi, tonalità dell'abito
dentro il colore della classe). Parte dai prompt originali in design/prompt/cNN_lotto*.txt. Scrive design/prompt-varieta-perchance.txt."""
import os,re,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
# id, capitolo, nuovi tratti: h = capelli/barba, e = occhi, o = tonalità dell'abito (sempre del colore della classe)
V=[('axotas',10,dict(h='curly chestnut-brown hair and short beard',e='amber eyes')),
 ('titocallido',25,dict(h='close-cropped ash-grey hair, braided at the back',o='outfit in deep burgundy and oxblood leather with crimson accents')),
 ('crisanto',33,dict(e='pale grey-green eyes',o='outfit in midnight blue and slate with silver-blue accents')),
 ('rashid',47,dict(h='short black hair with a white streak and a trimmed silver beard',e='honey-amber eyes',o='outfit in ochre, saffron and old gold')),
 ('tancredi',55,dict(h='wavy dark-blond hair tied back',o='outfit in forest green and moss with olive leather')),
 ('ramiro',59,dict(e='light hazel eyes',o='outfit in mustard and burnt amber with brass details')),
 ('simplicius',69,dict(h='messy copper-red hair and freckles',e='bright green eyes',o='outfit in lemon yellow patched with ochre')),
 ('ichabod',77,dict(h='straw-blond hair in a low ponytail',e='pale blue eyes')),
 ('cole',85,dict(h='sandy-blond hair and stubble',o='outfit in sage green and faded khaki')),
 ('jackcalloway',93,dict(h='salt-and-pepper hair and a neat goatee',e='steel-grey eyes',o='outfit in tan and mustard with honey-gold accents')),
 ('rexvalentine',97,dict(h='slicked-back auburn hair',o='outfit in emerald and bottle green')),
 ('zero',103,dict(e='ice-blue glowing eyes',o='outfit in teal-green and dark jade'))]
HAIR_M=['long hair tied back','shaved head','short cropped hair','wild shaggy mane','topknot','braided hair','slicked back hair','curly hair']
BEARD=['clean shaven with a scar on the chin','full thick beard','short stubble','clean shaven','braided beard','long goatee','thick mustache','sideburns and stubble']
PARTS=[('carta','recluta carta'),('chibi','recluta chibi'),('suprema','recluta suprema'),('v1_carta','recluta v1 carta'),('v1_chibi','recluta v1 chibi')]
out=[]
for i,c,t in V:
  src={}
  for f in glob.glob(os.path.join(R,'design/prompt/c%02d_lotto*.txt'%c if c<100 else 'design/prompt/c%d_lotto*.txt'%c)):
    for l in open(f).read().splitlines():
      m=re.match(r'^\d+\. c\d+ (recluta[\w ]*?), (.*)$',l)
      if m:src[m.group(1)]=m.group(2)
  for k,lab in PARTS:
    p=src.get(lab)
    if not p:continue
    if 'o' in t:p=re.sub(r'outfit dominated by (\w+)',t['o'],p);p=re.sub(r'still mostly \w+','still in the same color family',p)
    if 'h' in t:
      p=re.sub(r'(dark|black|brown|blond|red|grey|gray|long black|straight black|dark curly|light brown or blond|brown or blond|blond or red)( wavy| curly| straight)? hair','',p,count=1)
      for x in HAIR_M+BEARD:p=p.replace(', '+x+',',',')
      p=p.replace(', mature man with grey streaks,',', mature man,')
      p=p.replace('adult man, ','adult man, '+t['h']+', ',1)
    if 'e' in t:
      p=re.sub(r'(dark|blue|grey|blue or grey|dark kohl-lined|light|brown|hazel|green|sometimes light) eyes',t['e'],p,count=1)
      if t['e'] not in p:p=p.replace('adult man, ','adult man, '+t['e']+', ',1)
    p=re.sub(r',\s*,',',',p);out.append('var_%s_%s, %s'%(i,k,p))
open(os.path.join(R,'design/prompt-varieta-perchance.txt'),'w').write('\n\n'.join(out)+'\n');print(len(out),'prompt')
