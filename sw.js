/* Saurabh Eduverse app — service worker.
   Pages and the games list: network first (always fresh when online), saved copy when offline.
   Games, pictures and other site files: saved the first time they open, so a game played once also works offline.
   Google Sheet data and other outside sites always go to the network. */
const V='eduverse-v252';let old=false;
const CORE=['./','./index.html','./manifest.webmanifest','./app/icons/icon-192.png','./app/icons/icon-512.png','./app/icons/logo.webp','./school/start.webp','./school/start-m.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>{old=ks.some(k=>k!==V&&k.startsWith('eduverse-'));return ks}).then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.registration.navigationPreload&&self.registration.navigationPreload.enable().catch(()=>{})).then(()=>self.clients.claim())
  /* a new version just replaced an old one: show it at once on the home page the visitor is looking at */
  .then(()=>{if(old)self.clients.matchAll({type:'window'}).then(cs=>cs.forEach(c=>{if(c.visibilityState==='visible'&&/^\/(index\.html)?$/.test(new URL(c.url).pathname))c.navigate(c.url).catch(()=>{})}))}))});
/* Speed 2026-12-22: on a slow network, use the saved copy after a few seconds instead of a long white wait; the fresh copy is still saved for next time. */
const slow=(net,r,ms,o)=>new Promise(ok=>{let d=0;const f=x=>{if(!d&&x){d=1;ok(x)}};const t=setTimeout(()=>caches.match(r,o).then(f),ms);
  net.then(res=>{if(res.ok){clearTimeout(t);f(res)}else caches.match(r,{ignoreSearch:true}).then(m=>f(m||res))}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>{clearTimeout(t);f(m||caches.match('./index.html'))}))});
/* Fresh-update check 2026-12-22: files opened from the phone's saved copy are fetched again in the background.
   If the new copy is different, it is saved and a page opened in the last 12 s reloads itself once, so a site update
   shows on the first open. At most one automatic reload per page every 60 s. */
const opened=new Map();
function refresh(r,cid,net){return Promise.all([caches.match(r,{ignoreSearch:/^\/(index\.html)?$/.test(new URL(r.url).pathname)}),net]).then(async([old,p])=>{
  const res=p&&p[0];if(!res||!res.ok)return;const nt=await res.clone().text();const c=await caches.open(V);await c.put(r,res);
  if(!old)return;const ot=await old.text();if(ot===nt)return;
  const now=Date.now(),q=encodeURIComponent(r.url),dk='./__se_dyn?'+q,rk='./__se_chg?'+q;
  const dm=await c.match(dk);if(dm&&now-(+(await dm.text()))<864e5)return; /* this file changes on every load: no auto-reload for it for a day */
  const rm=await c.match(rk),rl=rm?+(await rm.text()):0;await c.put(rk,new Response(String(now)));
  if(now-rl<30000){await c.put(dk,new Response(String(now)));return}
  let L=[];for(let i=0;i<15;i++){L=(await self.clients.matchAll({type:'window'})).filter(w=>{const t=opened.get(w.id);return t&&now-t<12000});
    if(L.length)break;await new Promise(z=>setTimeout(z,300))} /* the page may not exist yet when the check is very fast */
  for(const w of L){
    const k='./__se_rl?'+encodeURIComponent(w.url),lm=await c.match(k);if(lm&&now-(+(await lm.text()))<60000)continue;
    await c.put(k,new Response(String(now)));try{w.navigate(w.url)}catch(err){}}}).catch(()=>{})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'&&e.resultingClientId)opened.set(e.resultingClientId,Date.now());
  if(u.origin!==location.origin){
    if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));
    return}
  if(u.pathname.includes('/api/')||u.pathname.endsWith('.php'))return; /* server data (results, counter): never cached */
  if(/\.(mp4|webm)$/.test(u.pathname))return; /* films: the browser asks for them in pieces, straight from the network */
  if(u.pathname.endsWith('/eclass/config.js'))return; /* E-Class settings: always fresh from the network */
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('/games/catalog.js')||u.pathname.includes('/assets/app/')){
    const nav=r.mode==='navigate',go=nav?(e.preloadResponse?e.preloadResponse.then(p=>p||fetch(r)):fetch(r)):fetch(new Request(r,{cache:'no-cache'}));
    /* Instant open 2026-12-22: the home page and app files with ?v= open from the copy saved on the phone at once;
       the fresh copy is fetched in the background (see refresh above). First visit and pages never seen use the network. */
    const home=nav&&/^\/(index\.html)?$/.test(u.pathname),quick=home||(!nav&&u.pathname.includes('/assets/app/')&&u.search.includes('v='));
    if(quick){const net=go.then(x=>[x,x.clone()],()=>null);e.waitUntil(refresh(r,nav?e.resultingClientId:e.clientId,net));
      e.respondWith(caches.match(r,home?{ignoreSearch:true}:undefined).then(m=>m||net.then(p=>p?p[1]:caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html')))));return}
    const net=go.then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(slow(net,r,nav?3000:2500,nav?{ignoreSearch:true}:undefined));return}
  /* Style and script files without ?v= (e.g. ncert.css): fresh from the network (a quick check), saved copy if the network is slow or off */
  if(/\.(css|js)$/.test(u.pathname)&&!u.search.includes('v=')){const net=fetch(new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
    e.waitUntil(net.catch(()=>{}));e.respondWith(slow(net,r,1500));return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});return m||net}))});
