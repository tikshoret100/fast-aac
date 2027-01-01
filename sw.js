// שירות עבודה בלי אינטרנט: קודם מנסה את הרשת (כדי לקבל תמיד את הגרסה העדכנית), ואם אין חיבור משתמש במה ששמור.
const CACHE='vs-cache-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  const key=new Request(u.origin+u.pathname);
  e.respondWith(fetch(r).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy))}
    return res;
  }).catch(()=>caches.match(key).then(m=>m||caches.match(new Request(u.origin+u.pathname.replace(/[^/]*$/,'')))||caches.match(new Request(u.origin+u.pathname.replace(/[^/]*$/,'index.html'))))));
});
