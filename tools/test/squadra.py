import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.on('console',lambda x:x.type=='error' and e.append(x.text))
        await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../build/test.html')));await pg.wait_for_timeout(800)
        # simula un inventario ricco e una squadra
        await pg.evaluate("""()=>{const S=__g().S;S.inv=[];S.uid=S.uid||1000;[1750,1804,1655,2160,2158,1559,1356,1752,2053,2051,1760,1105,1110,1150,1107,1104,1356,1358,1405,1460,1407,20169,20174,20193].filter(id=>__g().ITEM?__g().ITEM[id]:true).forEach(id=>S.inv.push({u:S.uid++,id,s:id%3===0?1:0}));
          const add=(h,ids)=>ids.forEach(id=>__equip(h,S.inv.find(x=>x.id===id).u));add('brace',[1750,1804,1655,2160,2158,1559,1356]);add(S.team[1],[1105,1110,1107]);__save();__show("squad")}""")
        await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/sq1.png',full_page=False)
        await pg.evaluate("window.scrollTo(0,700)");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/sq2.png')
        await pg.click('.gsl.full >> nth=0');await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/sq3.png')
        await pg.evaluate("__close()");await pg.click('.garr.r');await pg.wait_for_timeout(300)
        print('schede:',await pg.evaluate("[...document.querySelectorAll('.gtabs [data-t]')].map(b=>b.dataset.t).join(',')"))
        # indoli: tutti ne hanno una, forza pareggiata (stesso livello e rarità, radice di ATK×Vita entro il 12%, il resto lo danno i vantaggi), doppioni con indoli diverse, resistenze solo a élite e boss e fuori dall'Arena
        q=await pg.evaluate("__ev(\"(()=>{const f=HEROES.map(h=>{const m=indM(h),s=CURVES[hkey(h)];return Math.sqrt(m[0]*m[1])*s.atk[9]}),g={};HEROES.forEach(h=>{const k=h.cls+h.sk.id.slice(0,9)+(h.ps&&h.ps.id)+IND_OF[h.id];(g[k]=g[k]||[]).push(h.id)});const o=stage,F=x=>({k:'z',n:'Prova',weak:'fire',...x});stage={ch:20};const r=[foeRes(F({})),foeRes(F({boss:1}))!=null&&foeRes(F({boss:1}))!=='fire'];stage={ch:20,arena:'raid'};r.push(foeRes(F({boss:1})));stage={ch:3};r.push(foeRes(F({boss:1})));stage=o;return JSON.stringify([Object.values(IND_L).join(' ').split(' ').every(i=>HERO[i]),Math.max(...f)/Math.min(...f)<1.12,Math.max(...Object.values(g).map(l=>l.length))<=3,r])})()\")")
        if q!='[true,true,true,[null,true,null,null]]':e.append('indoli: '+q)
        # memoria su iPhone: le caselle lontane dallo schermo non devono caricare immagini (crash del 31/12/2026)
        await pg.click('.gtabs [data-t=pers]');await pg.wait_for_timeout(500);o=await pg.evaluate("[document.querySelectorAll('.gro').length,document.querySelectorAll('.gro:not(.offv)').length]")
        if o[0]<100 or o[1]>30 or o[1]<3:e.append('griglia dei personaggi tutta caricata: %s'%o)
        # tutte le schede, anche con un legame d'epoca attivo (il 28/12 rompeva Abilità)
        tb=await pg.evaluate("[...document.querySelectorAll('.gtabs [data-t]')].map(b=>b.dataset.t)")
        for bond in (0,1):
            if bond:await pg.evaluate("__ev(\"bondGroups=()=>[{ids:S.team.slice(0,2),ep:'Prova'}];0\")")
            for t in tb+['form','pers']:
                await pg.click(f'.gtabs [data-t={t}]');await pg.wait_for_timeout(250)
                if t=='abil':
                    n=await pg.evaluate("[document.querySelectorAll('.abc').length,document.querySelector('.abbon').textContent.includes('Legame')]")
                    if n[0]!=4 or n[1]!=bool(bond):e.append('scheda Abilità: %s'%n)
                    await pg.screenshot(path='/tmp/sqab.png',full_page=True)
        await pg.screenshot(path='/tmp/sq4.png',full_page=True)
        # Personaggi: toccando un personaggio si apre la sua scheda (livello, costumi, fusione, ricordi)
        await pg.click('.gro[data-h] >> nth=0');await pg.wait_for_timeout(400)
        print('scheda:',await pg.evaluate("[!!document.querySelector('#modal.on .hclv'),!!document.querySelector('#modal.on .fuse,#modal.on [data-fuse],#modal.on .fus'),!document.querySelector('#tosq')]"))
        if await pg.evaluate("!!document.querySelector('#hcTrain:not([disabled])')"):
            l0=await pg.evaluate("__ev('S.heroes[sqHero].lv')");await pg.click('#hcTrain');await pg.wait_for_timeout(300);print('livello:',l0,'->',await pg.evaluate("__ev('S.heroes[sqHero].lv')"))
        await pg.screenshot(path='/tmp/sq6.png',full_page=True);await pg.evaluate("__close()")
        # Bottega › Zaino: filtro, ricerca e vendita; l'oggetto venduto resta nell'album
        z=await pg.evaluate('''__ev("(()=>{const it=ITEMS.find(i=>ITEM_ART.has(i.id)&&!itemCopies(i.id)&&!(S.iv||{})[i.id]),c=CARD['i:'+it.id],a=hasCard(c);S.inv.push({u:S.uid++,id:it.id,s:2});show('shop');shopTab='inv';bagF.slot.add(slotOf(it));bagF.cls.add(it.cls);bagF.rk.add(2);bagF.q=it.n.toUpperCase();renderShop();const n=document.querySelectorAll('#shop>.item').length,b=document.querySelector('#shop [data-sell=\\"'+(S.uid-1)+'\\"]');b.click();bagF.q='';BAG_G.forEach(g=>bagF[g].clear());return[a,n>0,itemCopies(it.id),hasCard(c),S.iv[it.id]].join()})()")''')
        if z!='false,true,0,true,3':e.append('zaino in Bottega: '+str(z))
        z=await pg.evaluate('''__ev("(()=>{renderShop();const rk=()=>[...document.querySelectorAll('#shop>.item:not(.eqp) [data-sell]')].map(b=>invItem(+b.dataset.sell).s||0),a=rk();$('shRv').click();const b=rk();$('shRv').click();const c=document.querySelector('[data-f=cls][data-v=\\"1\\"]'),d=document.querySelector('[data-f=cls][data-v=\\"3\\"]');c.click();d.click();const k=new Set([...document.querySelectorAll('#shop [data-sell]')].map(b=>invItem(+b.dataset.sell).cls)),f=$('shFn').textContent;$('shCl').click();return[a.every((x,i)=>!i||a[i-1]<=x),b.every((x,i)=>!i||b[i-1]>=x),[...k].every(x=>x===1||x===3),f,$('shFn').textContent===''].join()})()")''')
        if z!='true,true,true,2,true':e.append('filtri dello zaino: '+str(z))
        z=await pg.evaluate('''__ev("(()=>{S.gold=1e7;const it=ITEMS.find(i=>ITEM_ART.has(i.id)&&!itemCopies(i.id)&&itemMaxRk(i.id)>4),h=HERO[S.team[0]],o=S.heroes[h.id].eq.slice();for(let k=0;k<9;k++)S.inv.push({u:S.uid++,id:it.id,s:0});const u=S.uid-1;S.heroes[h.id].eq[slotOf(it)]=u;openItemCard('i:'+it.id);const A=document.querySelectorAll('.icop .eq').length,P=itemAllPlan(it.id),r=itemFuseAll(it.id),L=S.inv.filter(x=>x.id===it.id).map(x=>(x.u===u?'e':'')+(x.s||0)).sort().join('');closeModal();S.heroes[h.id].eq=o;S.inv=S.inv.filter(x=>x.id!==it.id);return[A,P.n,r.n,r.hi,L].join()})()")''')
        if z!='1,7,7,3,3e0':e.append('fondi tutte: '+str(z))
        # ricerca dello zaino: 400 combinazioni a caso confrontate con un conto fatto a parte
        z=await pg.evaluate('''__ev("(()=>{const keepI=S.inv,A=ITEMS.filter(i=>ITEM_ART.has(i.id));S.inv=S.inv.slice();for(let k=0;k<500;k++)S.inv.push({u:S.uid++,id:A[k*37%A.length].id,s:k*7%8});for(let k=0;k<60;k++)S.inv.push({u:S.uid++,id:A[k*37%A.length].id,s:k*7%8});const P=a=>a[Math.random()*a.length|0],bad=[]; for(let t=0;t<400;t++){const F={q:P(['','del','spada','ELMO','dell olimpo','xyz']),slot:new Set(),cls:new Set(),rk:new Set(),st:new Set(),so:P(Object.keys(BAG_SO)),rev:Math.random()<.5}; if(t%2)F.cls.add(1+t%4);if(t%3===0){F.rk.add(t%8);F.rk.add((t+3)%8)}if(t%5===0)F.slot.add(t%8);if(t%4===0)F.st.add(P(['dup','free','on']));const L=bagRows(F),n=L.reduce((a,g)=>a+g.cnt,0); const E=S.inv.filter(x=>{const it=invItem(x.u),by=equippedBy(x.u),nm=plain(it.n);return(!F.cls.size||F.cls.has(it.cls))&&(!F.rk.size||F.rk.has(x.s||0))&&(!F.slot.size||F.slot.has(slotOf(it)))&&plain(F.q).split(' ').every(w=>nm.includes(w))&&(!F.st.has('on')||by)&&(!F.st.has('free')||!by)&&(!F.st.has('dup')||S.inv.filter(y=>y.id===x.id&&(y.s||0)===(x.s||0)).length>1)}).length; const V={rk:g=>g.s||0,val:g=>g.val,cnt:g=>g.cnt,u:g=>g.last}[F.so];let o=true;if(V)o=L.every((g,i)=>!i||(F.rev?V(L[i-1])>=V(g):V(L[i-1])<=V(g)));if(n!==E||!o)bad.push([t,F.so,F.rev,n,E,o])} S.inv=keepI;return JSON.stringify(bad.slice(0,3))})()")''')
        if z!='[]':e.append('ricerca dello zaino: '+str(z))
        # dopo la fusione le pagine sotto si aggiornano subito
        z=await pg.evaluate('''__ev("(()=>{S.gold=1e7;const it=ITEMS.find(i=>ITEM_ART.has(i.id)&&i.cls===HERO[S.team[0]].cls&&!itemCopies(i.id)),h=S.team[0],o=S.heroes[h].eq.slice();S.inv.push({u:S.uid++,id:it.id,s:0});S.heroes[h].eq[slotOf(it)]=S.uid-1;S.inv.push({u:S.uid++,id:it.id,s:0});gTab='form';sqHero=h;show('squad');const q=()=>document.querySelectorAll('.gsl')[slotOf(it)>3?slotOf(it):slotOf(it)].querySelector('.rkb').textContent,a=q();openItemCard('i:'+it.id);$('evgo').click();const b=q();document.querySelector('.snp').remove();document.body.classList.remove('infus');S.heroes[h].eq=o;S.inv=S.inv.filter(x=>x.id!==it.id);return[a,b].join()})()")''')
        if z!='C,NC':e.append('squadra non aggiornata dopo la fusione: '+str(z))
        # battaglia con l'equipaggiamento
        await pg.evaluate("__start(__idx('1-3'))");await pg.wait_for_timeout(1200)
        for i in range(8):
            await pg.evaluate("(()=>{try{__play(__best())}catch(x){}})()");await pg.wait_for_timeout(2600)
            for _ in range(20):
                if not await pg.evaluate("!!document.querySelector('.dlg.on,#dlg.on')"):break
                await pg.mouse.click(195,700);await pg.wait_for_timeout(120)
            if await pg.evaluate("document.getElementById('over').classList.contains('on')"):print('fine battaglia');break
        await pg.screenshot(path='/tmp/sq5.png');print('err',e[:6]);await b.close()
asyncio.run(m())
