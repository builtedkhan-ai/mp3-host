// Offline helper: keeps the game on the phone so it runs with no internet.
// The game page always comes from the network when there is one (so a phone can never get stuck on an
// old version); the copy kept for offline play is refreshed every time the page loads online.
<<<<<<< HEAD
<<<<<<< HEAD
const V='measured-en-f8b7e184f8',FILES=["./fonts.css", "./manifest.webmanifest", "./app/icon-180.png", "./app/icon-192.png", "./app/icon-512.png", "../fonts/07c3c732a90e.woff2", "../fonts/1957dea77b23.woff2", "../fonts/4197af6fbbb4.woff2", "../fonts/4230ff7b3da0.woff2", "../fonts/61ebb3b0391d.woff2", "../fonts/6b2267579203.woff2", "../fonts/7a5693062055.woff2", "../fonts/7f529b00a20c.woff2", "../fonts/9eab880d018f.woff2", "../fonts/ac25a2ed8401.woff2", "../fonts/ced6a51bc8c2.woff2", "../fonts/d61f1d49a117.woff2", "../fonts/e05ecec046b8.woff2", "../fonts/eb4f37277612.woff2"];
const TOTAL=12771757;
=======
const V='measured-en-182a187a17',FILES=["./fonts.css", "./manifest.webmanifest", "./app/icon-180.png", "./app/icon-192.png", "./app/icon-512.png", "../fonts/07c3c732a90e.woff2", "../fonts/1957dea77b23.woff2", "../fonts/4197af6fbbb4.woff2", "../fonts/4230ff7b3da0.woff2", "../fonts/61ebb3b0391d.woff2", "../fonts/6b2267579203.woff2", "../fonts/7a5693062055.woff2", "../fonts/7f529b00a20c.woff2", "../fonts/9eab880d018f.woff2", "../fonts/ac25a2ed8401.woff2", "../fonts/ced6a51bc8c2.woff2", "../fonts/d61f1d49a117.woff2", "../fonts/e05ecec046b8.woff2", "../fonts/eb4f37277612.woff2"];
const TOTAL=12385362;
>>>>>>> origin/main
=======
const V='measured-en-12def5059f',FILES=["./fonts.css", "./manifest.webmanifest", "./app/icon-180.png", "./app/icon-192.png", "./app/icon-512.png", "../fonts/07c3c732a90e.woff2", "../fonts/1957dea77b23.woff2", "../fonts/4197af6fbbb4.woff2", "../fonts/4230ff7b3da0.woff2", "../fonts/61ebb3b0391d.woff2", "../fonts/6b2267579203.woff2", "../fonts/7a5693062055.woff2", "../fonts/7f529b00a20c.woff2", "../fonts/9eab880d018f.woff2", "../fonts/ac25a2ed8401.woff2", "../fonts/ced6a51bc8c2.woff2", "../fonts/d61f1d49a117.woff2", "../fonts/e05ecec046b8.woff2", "../fonts/eb4f37277612.woff2"];
const TOTAL=12868074;
>>>>>>> origin/main
function tell(m){self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(cs=>cs.forEach(c=>c.postMessage(m)))}
// install is quick (small files only), so it cannot time out on a slow phone connection
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(res=>{if(res.ok)return c.put(f,res)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('measured-en-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
  // first visit: the page was loaded before this helper existed, so keep a copy for offline now (not awaited, so it can't stall)
  caches.open(V).then(c=>c.match('./index.html').then(h=>h||fetch('./index.html',{cache:'no-cache'}).then(res=>{if(res.ok)return c.put('./index.html',res).then(()=>tell({t:'dl',p:100}))}))).catch(()=>{})});
async function page(r){const c=await caches.open(V);
  try{const res=await fetch('./index.html',{cache:'no-cache'});if(!res.ok)throw 0;c.put('./index.html',res.clone()).then(()=>tell({t:'dl',p:100})).catch(()=>{});return res}
  catch(_){const hit=await c.match('./index.html')||await caches.match('./index.html');if(hit)return hit;throw _}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(page(r));return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))))});
