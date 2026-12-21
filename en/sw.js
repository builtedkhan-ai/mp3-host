// Offline helper: keeps the game on the phone so it runs with no internet.
// The game page comes from the network when it answers within 4 seconds; otherwise the kept copy opens and the new
// version downloads in the background for the next open. The kept copy is refreshed every time the page loads online.
const V='measured-en-7784024c71',FILES=["./fonts.css", "./manifest.webmanifest", "./app/icon-180.png", "./app/icon-192.png", "./app/icon-512.png", "../fonts/07c3c732a90e.woff2", "../fonts/1957dea77b23.woff2", "../fonts/4197af6fbbb4.woff2", "../fonts/4230ff7b3da0.woff2", "../fonts/61ebb3b0391d.woff2", "../fonts/6b2267579203.woff2", "../fonts/7a5693062055.woff2", "../fonts/7f529b00a20c.woff2", "../fonts/9eab880d018f.woff2", "../fonts/ac25a2ed8401.woff2", "../fonts/ced6a51bc8c2.woff2", "../fonts/d61f1d49a117.woff2", "../fonts/e05ecec046b8.woff2", "../fonts/eb4f37277612.woff2"];
const TOTAL=16936320;
function tell(m){self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(cs=>cs.forEach(c=>c.postMessage(m)))}
// install is quick (small files only), so it cannot time out on a slow phone connection
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(res=>{if(res.ok)return c.put(f,res)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
// activate: carry the last kept copy of the page into the new cache (so the game still opens at once while the new
// version downloads), then drop old caches.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(async ks=>{const c=await caches.open(V);
  if(!(await c.match('./index.html')))for(const k of ks){if(k===V||!k.startsWith('measured-en-'))continue;const h=await (await caches.open(k)).match('./index.html');if(h){await c.put('./index.html',h);break}}
  await Promise.all(ks.filter(k=>k.startsWith('measured-en-')&&k!==V).map(k=>caches.delete(k)));
  // first visit: the page was loaded before this helper existed, so keep a copy for offline now (not awaited, so it can't stall)
  if(!(await c.match('./index.html')))fetch('./index.html',{cache:'no-cache'}).then(res=>{if(res.ok)return c.put('./index.html',res).then(()=>tell({t:'dl',p:100}))}).catch(()=>{})}).then(()=>self.clients.claim()))});
// The page comes from the network, but if a kept copy exists and the network has not answered in 4 seconds,
// the kept copy opens right away and the new version keeps downloading in the background for next time.
// (A new build is a 16 MB download; on a slow connection, waiting for it looked like a frozen game.)
function page(e){const cP=caches.open(V),ready=()=>tell({t:'dl',p:100});
  const work=cP.then(c=>c.match('./index.html')).then(h=>h||caches.match('./index.html')).then(hit=>{
    const raw=fetch('./index.html',{cache:'no-cache'}).then(res=>{if(!res.ok)throw 0;return res});
    // nothing kept yet: hand the download straight to the page, and keep a copy
    if(!hit){const store=raw.then(res=>{const cp=res.clone();return cP.then(c=>c.put('./index.html',cp))}).then(ready).catch(()=>{});return {resp:raw,store}}
    // a kept copy exists: wait for the WHOLE new page (fetch resolves on headers alone), at most 4 seconds
    const full=raw.then(res=>res.blob().then(b=>({b,h:res.headers})));
    const store=full.then(o=>cP.then(c=>c.put('./index.html',new Response(o.b,{headers:o.h})))).then(ready).catch(()=>{});
    const fresh=full.then(o=>new Response(o.b,{headers:o.h}));
    return {resp:Promise.race([fresh.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),4000))]),store}});
  e.waitUntil(work.then(w=>w.store).catch(()=>{}));
  return work.then(w=>w.resp)}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(page(e));return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))))});
