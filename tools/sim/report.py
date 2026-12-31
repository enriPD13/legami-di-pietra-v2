"""Legge i resoconti delle partite e confronta prima/dopo i cambi di bilanciamento.
uso: python3 tools/sim/report.py file.json [altri.json]
Accetta «Esporta salvataggio» (un giocatore) e «Esporta per Claude» di statistiche.html (tutti, senza nomi).
FASI: aggiungere una riga a ogni cambio importante di difficoltà o premi. Obiettivi in design/meccaniche.md, «Lettura dei report»."""
import json,sys,math
FASI=[(0,'prima della v2.1189'),(1189,'boss tarati'),(1191,'boss tarati + farmare')]
def fase(v):return max(i for i,(a,_) in enumerate(FASI) if (v or 0)>=a)
# forza prevista (copia di pwTeam in src/game.js): serve per le partite senza il campo q
L=[[3,12],[4,14],[8,26],[15,38],[30,48],[50,54],[75,59],[104,68]];R=[[3,0],[8,1],[11,2],[15,3],[30,4],[50,5],[75,6],[100,7],[104,7]];SH=[[4,.15],[15,.5],[104,.5]];RKM=[1,1.15,1.32,1.52,1.75,2.05,2.45,3.2]
def I(A,x):
    if x<=A[0][0]:return A[0][1]
    for (a,u),(b,v) in zip(A,A[1:]):
        if x<=b:return u+(v-u)*(x-a)/(b-a)
    return A[-1][1]
def ref(c):
    l=I(L,c);r=I(R,c);i=int(r);m=(1+.06*(l-1)+.001*(l-1)**2)*(RKM[i]+(RKM[min(7,i+1)]-RKM[i])*(r-i));s=I(SH,c)
    return 4*(72*m*1.36+72*m*s/(1-s))+4*(840*m*1.36+840*m)/10
def main(files):
    G=[]
    for f in files:
        d=json.load(open(f))
        if 'giocatori' in d:G+=[(f"g{p['g']}",p.get('b',[]),p.get('d',{}),p.get('e',[])) for p in d['giocatori']]
        else:
            D=d.get('salvataggio',d).get('diario',{});G.append(('tu' if len(files)==1 else f,D.get('b',[]),D.get('d',{}),D.get('e',[])))
    T={i:dict(bp=0,bw=0,b1=0,b1w=0,rp=0,n=0,ab=0,nl=0,nlw=0,tent=[],far=[],Q={},ch={},gioc=set()) for i in range(len(FASI))};bloc=[]
    for g,B,D,E in G:
        vinti=set();tent={};far={}
        for b in sorted(B,key=lambda b:b.get('t',0)):
            c=b.get('ch');s=str(b.get('s'))
            if not isinstance(c,(int,float)) or c<4 or b.get('ar') or not s.startswith(f'{c}-'):continue
            t=T[fase(b.get('vr'))];t['gioc'].add(g)
            if b.get('ab') or b.get('r'):t['ab']+=1;continue
            t['n']+=1;w=b.get('w',0);rp=b.get('rp') or s in vinti
            if rp:
                t['rp']+=1
                for k in tent:far[k]=far.get(k,0)+1
            elif s.endswith('-7'):
                q=b.get('q') or round(100*b.get('pw',0)/ref(c));t['bp']+=1;t['bw']+=w;k=tent[s]=tent.get(s,0)+1
                if k==1:t['b1']+=1;t['b1w']+=w
                a='<90' if q<90 else '90-109' if q<110 else '110-129' if q<130 else '130+';x=t['Q'].setdefault(a,[0,0]);x[0]+=1;x[1]+=w
                x=t['ch'].setdefault(int(c),[0,0]);x[0]+=1;x[1]+=w
                if w:t['tent'].append(k);t['far'].append(far.pop(s,0));tent.pop(s)
            else:t['nl']+=1;t['nlw']+=w
            if w:vinti.add(s)
        for s,k in tent.items():bloc.append((g,s,k,far.get(s,0)))
        for e in E:print('errore',g,e.get('v'),e.get('n'),e.get('m'))
    P=lambda a,b:f'{100*a/b:.0f}% ({a}/{b})' if b else '-';M=lambda l:f'{sum(l)/len(l):.1f}' if l else '-'
    for i,(v,n) in enumerate(FASI):
        t=T[i]
        if not t['n']+t['ab']:print(f'\n== {n}: nessuna partita');continue
        print(f"\n== {n} · {len(t['gioc'])} giocatori · {t['n']} partite di storia (cap. 4+)")
        print(' boss vinti al primo tentativo',P(t['b1w'],t['b1']),'· a ogni tentativo',P(t['bw'],t['bp']))
        print(' tentativi per superare un boss',M(t['tent']),'· ripetizioni fatte dopo una sconfitta, prima di superarlo',M(t['far']))
        print(' livelli normali nuovi vinti',P(t['nlw'],t['nl']),'· ripetizioni',P(t['rp'],t['n']),'· abbandoni e ritirate',t['ab'])
        print(' boss vinti per forza squadra:',' · '.join(f'{a}%: {P(x[1],x[0])}' for a,x in sorted(t['Q'].items(),key=lambda z:['<90','90-109','110-129','130+'].index(z[0]))))
        print(' boss con più sconfitte:',', '.join(f'{c} ({x[1]}/{x[0]})' for c,x in sorted(t['ch'].items(),key=lambda z:z[1][1]-z[1][0])[:8]))
    if bloc:print('\nboss provati e non ancora superati (giocatore, livello, tentativi, ripetizioni):',bloc)
if __name__=='__main__':main(sys.argv[1:])
