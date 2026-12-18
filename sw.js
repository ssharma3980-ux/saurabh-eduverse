/* Saurabh Eduverse app — service worker.
   Pages and the games list: network first (always fresh when online), saved copy when offline.
   Games, pictures and other site files: saved the first time they open, so a game played once also works offline.
   Google Sheet data and other outside sites always go to the network. */
const V='eduverse-v238';
const CORE=['./','./index.html','./manifest.webmanifest','./app/icons/icon-192.png','./app/icons/icon-512.png','./app/icons/logo.webp','./home/hero-scene.webp','./home/hero-scene-m.webp','./home/hs-globe.webp','./home/hs-text.webp','./home/hs-dna.webp','./home/hs-logo.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin){
    if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));
    return}
  if(u.pathname.includes('/api/')||u.pathname.endsWith('.php'))return; /* server data (results, counter): never cached */
  if(u.pathname.endsWith('/eclass/config.js'))return; /* E-Class settings: always fresh from the network */
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('/games/catalog.js')||u.pathname.includes('/assets/app/')){
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(net.then(res=>res.ok?res:caches.match(r,{ignoreSearch:true}).then(m=>m||res)).catch(()=>caches.match(r,{ignoreSearch:true})).then(x=>x||caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});return m||net}))});
