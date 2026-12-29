// Keeps the game's files on the player's device, so the second visit opens in a moment (and works without internet).
// It can't serve a wrong mix of versions:
//  - every picture, model, sound and the engine has its version in its address (online/x.<hash>.webp, people/x.glb?v=<hash>);
//    those never change, so they are taken from here first
//  - the page itself always comes from the internet first; the saved copy is used only when that fails or gives no answer in 4 s,
//    and it asks for exactly the files it was made with
//  - when a visit has loaded everything, files of older versions are thrown away
const BOX='msr-files-1',PAGE=new URL('index.html',registration.scope).href,START=new URL('play.html',registration.scope).href; // START: the small page that holds the game on phones
const right=(t,K)=>/<title>Midtown Street Race<\/title>/.test(t)&&/<\/html>\s*$/.test(t)&&/window\.msrTurn=function/.test(t)===(K===START);
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('msr-')&&k!==BOX)await caches.delete(k);await clients.claim();})()));
const fixed=u=>u.href.startsWith(registration.scope)&&(/\/online\/.+\.[0-9a-f]{10}\.\w+$/.test(u.pathname)||/^\?v=[0-9a-f]{8}$/.test(u.search));
async function first(req){const box=await caches.open(BOX),hit=await box.match(req.url);if(hit)return hit;const r=await fetch(req);if(r.status===200)box.put(req.url,r.clone()).catch(()=>{});return r;}
async function page(e,K){const box=await caches.open(BOX),net=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{
    if(r.status===200&&!r.redirected){const c=r.clone();e.waitUntil(c.clone().text().then(t=>right(t,K)&&box.put(K,new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}))).catch(()=>{}));}
    return r.redirected?Response.redirect(r.url,302):r;});
  net.catch(()=>{});const slow=new Promise(ok=>setTimeout(ok,4000));
  try{const r=await Promise.race([net,slow]);if(r&&r.status<500)return r;}catch(x){}
  return(await box.match(K))||net;}
// videos ask for a piece of a file: cut it out of the saved copy
async function part(q){const hit=await(await caches.open(BOX)).match(q.url),m=/^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range')||'');if(!hit||!m)return fetch(q);const b=await hit.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
  if(a>z)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('content-type')||'video/mp4','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(q.headers.has('range')){if(fixed(u))e.respondWith(part(q));return;}
  if(q.mode==='navigate'){const at=u.href.split(/[?#]/)[0];if(at===START)e.respondWith(page(e,START));else if(at===registration.scope||at===PAGE)e.respondWith(page(e,PAGE));return;}
  if(fixed(u)||u.hostname==='fonts.gstatic.com')e.respondWith(first(q));
  else if(u.hostname==='fonts.googleapis.com')e.respondWith(caches.open(BOX).then(async box=>{const hit=await box.match(q.url),net=fetch(q).then(r=>{if(r.ok)box.put(q.url,r.clone()).catch(()=>{});return r;});if(hit){net.catch(()=>{});return hit;}return net;}));});
// the page says: this is everything I use (keep), and these came in before I was here (have)
self.addEventListener('message',e=>{const{keep,have}=e.data||{};if(!keep)return;e.waitUntil((async()=>{const box=await caches.open(BOX),ok=new Set(keep);
  for(const u of have||[])if(ok.has(u)&&fixed(new URL(u))&&!(await box.match(u)))try{const r=await fetch(u,{cache:'force-cache'});if(r.status===200)await box.put(u,r);}catch(x){}
  for(const K of[PAGE,START])if(!(await box.match(K)))try{const r=await fetch(K,{cache:'force-cache'}),t=await r.text();if(r.status===200&&right(t,K))await box.put(K,new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));}catch(x){}
  for(const r of await box.keys())if(r.url.startsWith(registration.scope)&&r.url!==PAGE&&r.url!==START&&!ok.has(r.url))await box.delete(r);})());});
