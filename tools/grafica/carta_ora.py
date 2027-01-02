"""Carta «L'ora che scocca»: la torre di Enrico (docs/img/or_torre.jpg) con la ruota di orologio.js nel quadrante -> docs/img/evt_ora_carta.jpg. Serve build/test.html."""
import asyncio,os,shutil
from PIL import Image,ImageDraw
from playwright.async_api import async_playwright
async def m():
 shutil.copy('build/test.html','docs/_t.html')
 try:
  async with async_playwright() as p:
   b=await p.chromium.launch();g=await b.new_page(viewport={'width':430,'height':932},device_scale_factor=3)
   await g.goto('file://'+os.path.abspath('docs/_t.html'));await g.wait_for_timeout(900)
   await g.evaluate("()=>{__ev('window.__XMAS=0;window.__NTFAST=1;window.__NODRAGON=1;orPage()')}")
   await g.add_style_tag(content='.orr text,.opt,.oto,.omd>b{display:none!important}.osc{fill:#0b1a5a66!important}.omz i{opacity:1!important}')
   await g.evaluate("()=>{document.querySelector('#orR').style.transform='none';document.querySelector('#orM').innerHTML='<div class=\"omd no\"></div>';document.querySelector('#orL').style.transform='rotate(330deg)'}")
   await g.wait_for_timeout(700);await g.locator('#orC').screenshot(path='/tmp/ruota.png');await b.close()
 finally:os.remove('docs/_t.html')
 t=Image.open('docs/img/or_torre.jpg').convert('RGB');D=462;r=Image.open('/tmp/ruota.png').convert('RGB').resize((D,D),Image.LANCZOS)
 k=Image.new('L',(D*4,D*4));ImageDraw.Draw(k).ellipse((2,2,D*4-3,D*4-3),fill=255);d=ImageDraw.Draw(t);d.ellipse((470-236,834-236,470+236,834+236),fill=(58,40,8));d.ellipse((470-233,834-233,470+233,834+233),fill=(185,149,69));t.paste(r,(470-231,834-231),k.resize((D,D),Image.LANCZOS))
 t.crop((0,12,941,1423)).resize((600,900),Image.LANCZOS).save('docs/img/evt_ora_carta.jpg',quality=86,progressive=True,optimize=True)
asyncio.run(m())
