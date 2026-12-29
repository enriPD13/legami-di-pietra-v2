/* Legami di Pietra v2 — memoria permanente delle immagini (vedi src/carica.js).
   Solo le richieste a img/: si risponde subito con la copia in memoria e intanto si controlla in rete se l'immagine è cambiata
   (la volta dopo si vede quella nuova). Tutto il resto (la pagina del gioco, Firebase) passa senza toccarlo, così gli aggiornamenti
   del gioco arrivano come prima. */
const CACHE='ldp-img-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ldp-img-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||!/\/img\//.test(u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(r);
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>hit);
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})())});
