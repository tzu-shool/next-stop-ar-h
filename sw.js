/* 離線快取：第一次打開時先把素材存在手機上，現場網路不穩也能繼續。改版時把版本號加 1。 */
const V='nsm-v4';
const FILES=['./','index.html','config.js','edit.js','story.js','img/stationmaster.png','img/chen-fuzhi.png','img/pan-muzhi.png','img/chen-chengpo.png','img/station-line.png','img/chiayi-1933.jpg'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.pathname.endsWith('config.js')||u.pathname.endsWith('edit.js')||u.pathname.endsWith('story.js')||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    /* 設定與主頁：先上網拿最新，失敗才用快取 */
    e.respondWith(fetch(e.request).then(r=>{ const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); return r; }).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{ if(r.status===200&&(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u.host))){ const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); } return r; })));
});
