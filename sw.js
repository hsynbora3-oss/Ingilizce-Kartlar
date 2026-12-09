const V='kk-v3';
const SHELL=['./','index.html','vendor/supabase.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const put=(req,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp))}return res};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>put('index.html',res)).catch(()=>caches.match('index.html')));return}
    e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>put(r,res))));return;
  }
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>put(r,res))));
  }
});
