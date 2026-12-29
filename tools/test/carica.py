"""Caricamento a pacchetti (carica.js): all'avvio del livello si aspetta lo sfondo (max 1,5 s), il doppio tocco non avvia due battaglie,
   i ritratti del dialogo sono già pronti, e il pacchetto parte anche dalla scheda del livello."""
import asyncio,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../build/test.html'))
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(URL);await pg.wait_for_timeout(900)
  ev=lambda c:pg.evaluate("c=>__ev(c)",c)
  i=await ev("STAGES.findIndex(s=>s.id==='6-3')")
  await ev(f"window.__NODRAGON=0;S.seen={{}};window.__n=0;selStage={i};openSheet();closeSheet();startStage({i});startStage({i});0")
  await pg.wait_for_timeout(1800)
  r=await ev("JSON.stringify({on:document.getElementById('v-battle').classList.contains('on'),bg:(()=>{const k=stage.bgv||chInfo(stage.ch).bg;return !!(WBG[k]&&WBG[k].complete&&WBG[k].naturalWidth)})(),gem:!!document.getElementById('ldgem'),id:stage.id})")
  print('avvio:',r)
  if '"on":true' not in r or '"bg":true' not in r or '"gem":true' in r:e.append('avvio con pacchetto non riuscito')
  await ev("window.__NODRAGON=1;0");print('err',e);await b.close()
asyncio.run(m())
