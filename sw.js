const C='neige-v1',A=['./','index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>e.respondWith(
  caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
