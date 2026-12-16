// 先联网取最新版，断网时用缓存。只清理自己的缓存，不碰同一域名下的其他应用。
const P='language-study-app-',C=P+'5';
const F=['./','index.html','style.css','app.js','data-es.js','data-fr.js','data-ja.js','gram-es.js','gram-fr.js','gram-ja.js','gram-more.js','more-words.js','dialogs.js','manifest.webmanifest','fonts/500.woff2','fonts/800.woff2','icons/192.png','icons/180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
