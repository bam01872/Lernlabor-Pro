// Lernlabor Pro, Service Worker (wie im Lernlabor). Wird von werkzeug/build.py als sw.js geschrieben, V kommt aus APPV.
const V='__V__',P='lernlabor-pro-v',FILES=__FILES__;
/* Gutachten 20.12.2026: Alle Apps liegen unter derselben Adresse (bam01872.github.io). Deshalb nur EIGENE alte Caches löschen,
   nur im eigenen Cache suchen, nur fehlerfreie Antworten speichern (sonst bleibt die alte Version aktiv) und index.html nur für Seitenaufrufe als Ersatz liefern. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return c.put(f,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith(P)&&/^\d+$/.test(x.slice(P.length))).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(C=>C.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&new URL(e.request.url).origin===location.origin){const c=n.clone();C.put(e.request,c)}return n}).catch(()=>e.request.mode==='navigate'?C.match('index.html').then(x=>x||Response.error()):Response.error()))))});
